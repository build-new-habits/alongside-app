/**
 * tools/verify-holds.mjs
 * 12 Dec 2026 v1
 *
 * P-38 HOLDS (Graeme, 22 Nov: "Add holds now, but more than just worn out
 * spaces. It should be a genuine option, especially for those with less
 * mobility."; 12 Dec: "Release them now"). Content: BNH-Files
 * Product/alongside_content_holds_12dec2026_v1.md.
 *
 *  1. The ten new holds are real, to the standard, breathe-normally in
 *     every one, no health claim, the Plan only (not in EXERCISES).
 *  2. data/holds.js: every id real; sitting is sitting, lying is lying;
 *     every part has a sitting way; nothing assumed.
 *  3. The real screens: Get stronger > Home > Lower body > How would you
 *     like it? has Holds; Keep moving does not. Holds asks How would you
 *     like to do them? with the four ways, none chosen for you, the
 *     breathing line and the blood pressure line. Sitting in a chair: the
 *     proposal names the three sitting holds with their amounts and says
 *     to breathe normally; Start plays them in the one player with their
 *     sets and reps. Upper body: no lying-down way, and it says so.
 *  4. Move to feel better: Steady holds under Grounded and Seated holds
 *     under Worn out, each with the breathing and blood pressure words.
 *
 * Red on alongside-v784 (no holds file, no Holds row, no programmes).
 */
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");

const dom = new JSDOM('<!doctype html><div id="app"><div id="main-content"></div></div>', { url: "https://x/" });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "SVGElement"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
globalThis.history = dom.window.history;
globalThis.location = dom.window.location;
if (!globalThis.CSS) globalThis.CSS = { escape: s => String(s).replace(/[^a-zA-Z0-9_-]/g, c => "\\" + c) };


const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");
const { PathView } = await import(B + "views/path.js");
const { router: realRouter } = await import(B + "router.js");
const { EXERCISES } = await import(B + "data/exercises/index.js");
const { PATH_MOVEMENTS } = await import(B + "data/exercises/path_movements.js");
const FP = await import(B + "data/feel-programmes.js");
let H = null, HM = null;
try { H = await import(B + "data/holds.js"); } catch (e) { console.log("  (data/holds.js could not be loaded: " + e.message + ")"); }
try { HM = await import(B + "data/exercises/hold_movements.js"); } catch (e) { console.log("  (hold_movements.js could not be loaded: " + e.message + ")"); }
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 300)}`); }
};
const main = document.getElementById("main-content");
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
let navs = [];
const fakeRouter = { history: ["somewhere"], navigate: v => navs.push(v), back() {} };
globalThis.window.router = fakeRouter;
realRouter.navigate = fakeRouter.navigate;
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
function fixture({ tier = "personal" } = {}) {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Test"); store.set("tier", tier);
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: new Date().toISOString(), textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  store.set("guidanceShownAt", new Date().toISOString());
  store.set("homeEquipment", []);
  navs = []; for (const k of ["pathStart", "knowWhatStart", "savedStart", "planReason", "planKeep"]) fakeRouter[k] = null;
}
let view = null;
function path() { try { view?.onUnmount?.(); } catch {} main.innerHTML = ""; view = PathView(fakeRouter); view.mount(main); }
const step = () => main.querySelector(".path-view")?.dataset.step || null;
const h1 = () => txt(main.querySelector("h1"));
const rows = () => [...main.querySelectorAll(".path-row[data-v]")];
const tapRow = v => click(main.querySelector(`.path-row[data-v="${v}"]`));

const ALLM = [...EXERCISES, ...PATH_MOVEMENTS];
const byId = new Map(ALLM.map(e => [e.id, e]));
const NEW = ["seated-knee-straighten-hold", "lying-thigh-tighten", "seated-cushion-squeeze", "glute-bridge-hold", "supported-squat-hold",
  "supported-heel-raise-hold", "wall-press-hold", "seated-towel-pull-hold", "seated-chair-push-hold", "seated-tall-brace-hold"];
const CLAIM = /blood pressure|tendon|pain relief|reduce(s)? pain|ease(s)? pain|treat|cure|heal|therapy|lower(s)? (your )?blood/i;
const BREATH = "Breathe normally. Never hold your breath.";
const BP = "If you've been told to keep an eye on your blood pressure, or you have a heart condition, check with your GP or practice nurse before doing holds.";

console.log("\nTEST 1 - the ten new holds");
const hm = HM?.HOLD_MOVEMENTS || [];
ok("1a. hold_movements.js gives the ten, by id", hm.length === 10 && NEW.every(id => hm.some(e => e.id === id)), hm.map(e => e.id).join(", "));
ok("1b. each is one of the Plan's own movements (PATH_MOVEMENTS)", NEW.every(id => PATH_MOVEMENTS.some(e => e.id === id)));
ok("1c. none is in EXERCISES, so Free and the session builder are unchanged", NEW.every(id => !EXERCISES.some(e => e.id === id)));
ok("1d. every one says not to hold the breath, in its watchOut", hm.length === 10 && hm.every(e => (e.watchOut || []).some(w => /holding your breath/i.test(w))), hm.filter(e => !(e.watchOut || []).some(w => /holding your breath/i.test(w))).map(e => e.id).join());
ok("1e. every one says you choose how hard", hm.length === 10 && hm.every(e => /You choose how hard/.test(e.load || "")));
ok("1f. no health claim in any why, coaching or watchOut", hm.length === 10 && hm.every(e => !CLAIM.test([e.why, e.coaching, ...(e.watchOut || [])].join(" "))), hm.filter(e => CLAIM.test([e.why, e.coaching, ...(e.watchOut || [])].join(" "))).map(e => e.id).join());
const { FIGURES } = await import(B + "data/figures/index.js");
ok("1g. every one has a figure", hm.length === 10 && hm.every(e => !!FIGURES[e.id]), hm.filter(e => !FIGURES[e.id]).map(e => e.id).join());

console.log("\nTEST 2 - data/holds.js");
ok("2a. data/holds.js loaded with four ways, in order", !!H && H.WAYS.map(w => w.id).join() === "sit,lie,support,stand", H && H.WAYS.map(w => w.id).join());
const PARTS = ["whole", "upper", "lower", "core"];
const allSteps = H ? PARTS.flatMap(p => H.WAYS.flatMap(w => ["home", "gym"].flatMap(pl => H.holdsFor(p, w.id, pl).map(s => ({ p, w: w.id, pl, ...s }))))) : [];
const fake = allSteps.filter(s => !byId.has(s.id));
ok("2b. every hold named is a real movement", allSteps.length > 30 && fake.length === 0, fake.map(s => s.id).join());
const sitBad = allSteps.filter(s => s.w === "sit" && !["seated", "any"].includes(byId.get(s.id)?.position));
ok("2c. Sitting in a chair is sitting throughout", allSteps.length > 0 && sitBad.length === 0, sitBad.map(s => s.id).join());
const lieBad = allSteps.filter(s => s.w === "lie" && byId.get(s.id)?.position !== "floor");
ok("2d. Lying down is on the floor or a bed throughout", allSteps.length > 0 && lieBad.length === 0, lieBad.map(s => s.id).join());
ok("2e. every part has a sitting way of three or more, or two for the core", !!H && PARTS.every(p => H.holdsFor(p, "sit").length >= (p === "core" ? 2 : 3)));
const homeKit = allSteps.filter(s => s.pl === "home" && (byId.get(s.id)?.equipment || []).length);
ok("2f. at home, nothing needs kit", allSteps.length > 0 && homeKit.length === 0, homeKit.map(s => s.id).join());
const gymOnly = allSteps.filter(s => s.id === "dumbbell-suitcase-hold");
ok("2g. the Suitcase Hold only at the gym, standing", gymOnly.length > 0 && gymOnly.every(s => s.pl === "gym" && s.w === "stand"));
ok("2h. the blood pressure and breathing words are the draft's, word for word", !!H && H.HOLD_BP === BP && H.HOLD_BREATH === BREATH);

console.log("\nTEST 3 - the real screens");
fixture(); fakeRouter.pathStart = { door: "stronger" }; path();
tapRow("home"); tapRow("lower");
ok("3a. self-check: Get stronger, Home, Lower body reaches How would you like it?", step() === "how" && /How would you like it/.test(h1()), `${step()} ${h1()}`);
const holdsRow = main.querySelector('.path-row[data-v="holds"]');
ok("3b. Holds is offered, with its line", !!holdsRow && /Holds/.test(txt(holdsRow)) && /Push or hold still\. You choose how hard\./.test(txt(holdsRow)), txt(holdsRow));
tapRow("holds");
ok("3c. Holds asks How would you like to do them?", step() === "hway" && h1() === "How would you like to do them?", `${step()} ${h1()}`);
const wayRows = rows().map(r => r.dataset.v);
ok("3d. the four ways, in order", wayRows.join() === "sit,lie,support,stand", wayRows.join());
ok("3e. none is chosen for you (no way is marked)", rows().every(r => !r.classList.contains("is-tint")) && !main.querySelector(".path-row .path-badge"));
ok("3f. the breathing line and the blood pressure line are on screen", txt(main).includes(BREATH) && txt(main).includes(BP));
tapRow("sit");
const want = H ? H.holdsFor("lower", "sit") : [];
const shown = [...main.querySelectorAll(".path-mv__nm")].map(txt);
ok("3g. Sitting in a chair: the proposal, Holds for your lower body", step() === "prog" && h1() === "Holds for your lower body", `${step()} ${h1()}`);
ok("3h. it names the three sitting holds, in order", want.length === 3 && shown.length === 3 && want.every((s, i) => shown[i].includes(byId.get(s.id).name)), shown.join(" | "));
ok("3i. each with its amount in words", /2 × 5 each side/.test(txt(main.querySelector(".path-mvs"))) && /2 × 10/.test(txt(main.querySelector(".path-mvs"))));
ok("3j. it says to breathe normally before Start", txt(main).includes(BREATH));
navs = []; click(main.querySelector("#path-start"));
const gen = store.get("generatedSession")?.session;
const knee = gen?.exercises?.find(e => e.id === "seated-knee-straighten-hold");
ok("3k. Start: the one player, with the holds' sets and reps kept", navs.includes("workout") && gen?.exercises?.length === 3 && knee?.sets === 2 && knee?.reps === "5 each side" && gen?.door === "stronger" && gen?.programmeId === "holds-lower-sit",
   JSON.stringify(knee && { s: knee.sets, r: knee.reps, d: knee.duration }));
fixture(); fakeRouter.pathStart = { door: "stronger" }; path();
tapRow("home"); tapRow("upper"); tapRow("holds");
ok("3l. Upper body: no lying-down way, and it says so", step() === "hway" && !rows().some(r => r.dataset.v === "lie") && /no lying down holds for your upper body yet/i.test(txt(main)), txt(main.querySelector("#path-hold-none")));
tapRow("stand");
ok("3m. a timed hold says its seconds (Bear Hold, 3 × 20 seconds)", step() === "prog" && /3 × 20 seconds/.test(txt(main.querySelector(".path-mvs"))));
fixture(); fakeRouter.pathStart = { door: "stronger" }; path();
tapRow("gym"); tapRow("core"); tapRow("holds"); tapRow("stand");
ok("3n. at the gym, standing core adds the Suitcase Hold", step() === "prog" && /Suitcase Hold/.test(txt(main.querySelector(".path-mvs"))));
fixture(); fakeRouter.pathStart = { door: "moving" }; path();
tapRow("home"); tapRow("whole");
ok("3o. Keep moving has no Holds (it is Get stronger's)", step() === "how" && !main.querySelector('.path-row[data-v="holds"]'), step());

console.log("\nTEST 4 - Move to feel better: Steady holds and Seated holds");
const g5 = FP.PROGRAMMES.find(p => p.id === "g5"), w5 = FP.PROGRAMMES.find(p => p.id === "w5");
ok("4a. Steady holds under Grounded, 8 minutes, standing with a seated route", g5?.feeling === "ground" && g5.name === "Steady holds" && g5.minutes === 8 && g5.seatedRoute === true);
ok("4b. Seated holds under Worn out, 5 minutes, seated", w5?.feeling === "worn" && w5.name === "Seated holds" && w5.minutes === 5 && w5.position === "seated");
ok("4c. both say to breathe normally and give the blood pressure line", [g5, w5].every(p => p && /Breathe normally\. Never hold your breath\./.test(p.support || "") && /blood pressure/.test(p.support || "")));
ok("4d. every hold they use is one of the new ones", [g5, w5].every(p => p && p.steps.filter(s => /hold|squeeze|tighten/.test(s.id)).every(s => NEW.includes(s.id))));

console.log(`\n${"=".repeat(60)}\nVERIFY-HOLDS: ${passes} passed, ${fails} failed\n${"=".repeat(60)}`);
process.exit(fails ? 1 : 0);
