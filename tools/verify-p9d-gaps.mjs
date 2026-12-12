/**
 * tools/verify-p9d-gaps.mjs
 * 12 Dec 2026 v1
 *
 * P-9d GAPS and GYM RECOVERY DAYS (ready-made draft, project knowledge
 * claude/alongside_content_ready-made-sessions_19nov2026_v1.md sections 6
 * and 7; Graeme, 24 Nov: recovery days in Move to feel better; 12 Dec:
 * "Let's fill in the gaps now").
 *
 *  1. The four new library entries: Bodyweight Squat, Walking in the Pool,
 *     Ski Erg, Steady, Treadmill Run, Steady; real, drawn, to the
 *     standard, behind the right door, with the right kit.
 *  2. The ready-made sessions use them where the draft said: GS-H1's
 *     squat, KM-G1's treadmill run and steady ski erg.
 *  3. The three recovery days: every step real, Easy, minutes adding up,
 *     the sauna and steam room left to Log what I did.
 *  4. The real screens: Move to feel better > A recovery day > Pool or
 *     hydro pool > its proposal with the water safety line > Start plays
 *     Walking in the Pool for twenty minutes in the one player.
 *
 *  5. Week rotations in Your week: a gym week by how many days you go
 *     (two, three, four, five, every day), as the draft's section 3.
 *
 * Red on alongside-v786.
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
let RD = null;
try { RD = await import(B + "data/recovery-days.js"); } catch (e) { console.log("  (data/recovery-days.js could not be loaded: " + e.message + ")"); }
const RS = await import(B + "data/ready-sessions.js");
const { FIGURES } = await import(B + "data/figures/index.js");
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


const byId = new Map(EXERCISES.map(e => [e.id, e]));
const NEW = ["bodyweight-squat", "water-walking", "gym-ski-erg-steady", "gym-treadmill-run"];
const STD = ["id", "name", "category", "instructions", "why", "coaching", "watchOut", "youtube", "equipment", "contraindications", "energyRequired", "difficultyLevel", "doors", "feelings", "style"];

console.log("\nTEST 1 - the four new library entries");
ok("1a. all four are in the library", NEW.every(id => byId.has(id)), NEW.filter(id => !byId.has(id)).join());
ok("1b. each has every required field", NEW.every(id => byId.has(id) && STD.every(f => byId.get(id)[f] !== undefined)));
ok("1c. each is drawn", NEW.every(id => !!FIGURES[id]), NEW.filter(id => !FIGURES[id]).join());
const e = id => byId.get(id) || {};
ok("1d. Bodyweight Squat: Get stronger, no kit, with a box squat to a chair if going down is unsteady", e("bodyweight-squat").doors?.includes("stronger") && (e("bodyweight-squat").equipment || [1]).length === 0 && /box squat/.test((e("bodyweight-squat").watchOut || []).join(" ")));
ok("1e. Walking in the Pool: Keep moving, needs a pool, easy, no impact", e("water-walking").doors?.includes("moving") && (e("water-walking").equipment || []).includes("swimming-pool") && e("water-walking").impact === false);
ok("1f. Ski Erg, Steady: needs a ski erg, Steady by the talk test, gentler than the intervals", (e("gym-ski-erg-steady").equipment || []).includes("ski-erg") && /talk test/.test(e("gym-ski-erg-steady").load || "") && e("gym-ski-erg-steady").difficultyLevel < e("gym-ski-erg-intervals").difficultyLevel);
ok("1g. Treadmill Run, Steady: needs a treadmill, marked impact, safety cord and slowing to a walk before stopping", (e("gym-treadmill-run").equipment || []).includes("treadmill") && e("gym-treadmill-run").impact === true && /safety cord/.test(e("gym-treadmill-run").instructions.join(" ")) && /slow to a walk/.test(e("gym-treadmill-run").watchOut.join(" ")));

console.log("\nTEST 2 - the ready-made sessions use them");
const gsh1 = RS.readyById("rm-gs-h1"), g1 = RS.readyById("rm-km-g1");
ok("2a. GS-H1 Whole body at home squats with the Bodyweight Squat (not Sit to Stand)", gsh1?.main.some(s => s.id === "bodyweight-squat") && !gsh1.main.some(s => s.id === "sit-to-stand"));
ok("2b. KM-G1 runs on the Treadmill Run, Steady (not the outdoor easy run)", g1?.main.some(s => s.id === "gym-treadmill-run") && !g1.main.some(s => s.id === "run-easy-20"));
ok("2c. KM-G1's ski erg is Ski Erg, Steady (not the intervals)", g1?.main.some(s => s.id === "gym-ski-erg-steady") && !g1.main.some(s => s.id === "gym-ski-erg-intervals"));

console.log("\nTEST 3 - the three recovery days");
const R = RD?.RECOVERY_DAYS || [];
const steps = R.flatMap(r => r.steps.map(s => ({ r: r.id, ...s })));
ok("3a. three, by name", R.map(r => r.name).join("|") === "Stretch in the gym|Easy swim|Pool or hydro pool", R.map(r => r.name).join("|"));
ok("3b. every step is a real movement", steps.length > 10 && steps.every(s => byId.has(s.id)), steps.filter(s => !byId.has(s.id)).map(s => s.id).join());
ok("3c. Easy only, at the gym, behind Move to feel better", R.length === 3 && R.every(r => r.effort === "easy" && r.place === "gym" && r.door === "feel"));
ok("3d. minutes add up", R.length === 3 && R.every(r => r.minutes === r.steps.reduce((n, s) => n + s.mins, 0)));
ok("3e. nothing guided in a sauna or steam room (logged, not coached)", !steps.some(s => /sauna|steam/.test(s.id)) && /Log what I did/.test(RD?.RECOVERY_LINE || ""));
ok("3f. the pool day uses Walking in the Pool and says what to do if dizzy or too warm", R[2]?.steps[0]?.id === "water-walking" && /dizzy or too warm/.test(R[2]?.support || ""));

console.log("\nTEST 4 - the real screens");
fixture(); fakeRouter.pathStart = { door: "feel" }; path();
ok("4a. self-check: Move to feel better opens on How are you feeling?", step() === "feel", `${step()} ${h1()}`);
const rr = main.querySelector('.path-row[data-v="recovery"]');
ok("4b. A recovery day is offered, with its line", !!rr && /A recovery day/.test(txt(rr)) && /a stretch, a swim or the pool/.test(txt(rr)));
tapRow("recovery");
ok("4c. it lists the three, each Easy, with its minutes", step() === "recov" && rows().length === 3 && rows().every(r => /About \d+ min/.test(txt(r)) && /Easy/.test(txt(r))), rows().map(txt).join(" | "));
tapRow("r3");
ok("4d. Pool or hydro pool: the proposal, with the water safety line", step() === "prog" && h1() === "Pool or hydro pool" && /dizzy or too warm/.test(txt(main)), `${step()} ${h1()}`);
ok("4e. it lists Walking in the Pool first", /Walking in the Pool/.test(txt(main.querySelector(".path-mvs li"))));
navs = []; click(main.querySelector("#path-start"));
const gen = store.get("generatedSession")?.session;
ok("4f. Start: the one player, Walking in the Pool for twenty minutes, from Move to feel better", navs.includes("workout") && gen?.exercises?.[0]?.id === "water-walking" && gen.exercises[0].duration === 1200 && gen.door === "feel" && gen.programmeId === "r3",
   JSON.stringify(gen && { id: gen.exercises?.[0]?.id, d: gen.exercises?.[0]?.duration, door: gen.door }));

console.log("\nTEST 5 - week rotations: a gym week, by how many days you go");
const WM = await import(B + "data/week-shape-model.js");
const GW = WM.READY_WEEKS.filter(w => w.group === "gym");
ok("5a. five gym weeks: two, three, four, five and every day", GW.map(w => w.id).join() === "gym-2,gym-3,gym-4,gym-5,gym-7", GW.map(w => w.id).join());
const focusOf = (w, d) => { const id = w.days[d]; if (!id || id === "rest") return null; return w.templates.find(t => t.id === id)?.mix[0]?.focus; };
const twoRunning = GW.filter(w => WM.DAY_KEYS.some((d, i) => i < 6 && focusOf(w, d) && ["upper", "legs"].includes(focusOf(w, d)) && focusOf(w, d) === focusOf(w, WM.DAY_KEYS[i + 1])));
ok("5b. never the same focus on two days running", GW.length === 5 && twoRunning.length === 0, twoRunning.map(w => w.id).join());
const g3 = GW.find(w => w.id === "gym-3");
ok("5c. three days: a day between the two strength days", !!g3 && g3.days.mon === "upper-focus" && g3.days.fri === "lower-focus" && !g3.days.tue && !g3.days.thu);
ok("5d. upper and lower focus days still touch the whole body (upper, legs and core in each)", GW.flatMap(w => w.templates).filter(t => /focus/.test(t.id)).every(t => ["upper", "legs", "trunk"].every(f => t.mix.some(m => m.focus === f))));
const g7 = GW.find(w => w.id === "gym-7"), rec = g7?.templates.find(t => t.id === "recovery-day");
ok("5e. every day: two recovery days, gentle, with a swim, the hydro pool or the sauna", g7?.days.sat === "recovery-day" && g7?.days.sun === "recovery-day" && rec?.intensity === "gentle" && ["swim", "hydro-pool", "sauna"].every(x => rec.extras.includes(x)));
ok("5f. each is a valid week", GW.every(w => !!WM.weekFromReady(w.id)?.days.mon));
const { YourWeekView } = await import(B + "views/your-week.js");
const wait = ms => new Promise(r => setTimeout(r, ms));
fixture();
main.innerHTML = ""; let yv = null;
try { yv = YourWeekView(fakeRouter); yv.mount(main); } catch (e) { console.log("  (Your week did not mount: " + e.message + ")"); }
const gymH = main.querySelector("#yw-gym-h");
ok("5g. Your week offers Or a gym week, by how many days you go, with the five", !!gymH && /by how many days you go/.test(txt(gymH)) && main.querySelectorAll('[aria-labelledby="yw-gym-h"] [data-ready]').length === 5, txt(gymH));
click(main.querySelector('[data-ready="gym-3"]')); await wait(60);
const ws = store.get("weekShape");
ok("5h. choosing Three gym days makes it your week", ws?.days.mon === "upper-focus" && ws?.days.wed === "cardio-core" && ws?.days.fri === "lower-focus", JSON.stringify(ws?.days));

console.log(`\n${"=".repeat(60)}\nVERIFY-P9D-GAPS: ${passes} passed, ${fails} failed\n${"=".repeat(60)}`);
process.exit(fails ? 1 : 0);
