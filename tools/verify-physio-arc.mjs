import { createRequire as __cr } from "node:module";
/**
 * tools/verify-physio-arc.mjs
 * 18 Dec 2026 v2
 *
 * v2 - 5p: the card's lines have their own spacing. On the merged v797, in
 *   Chromium, the aim overlapped What feeds it: share-view's .pr-range pulls
 *   up under a heading. Red on v797.
 *
 * 18 Dec 2026 v1
 *
 * N13 PHYSIO-ARC (spec BNH-Files Product/alongside_physio_arc_spec_17dec2026_v1.md;
 * Graeme, 18 Dec: yes; a fresh arc from week 1; Your arc off by default;
 * say who suggested it). A physio or trainer can suggest an arc.
 *   1  The link (plan-link.js v4): an arc kept when sound; a wrong one
 *      dropped and the link still works.
 *   2  The website's aims are the app's (tools/aims-for-website.mjs).
 *   3  Send a link to change: Your arc, off by default, only with an arc;
 *      on, the link carries the aim, strands and marker, nothing else.
 *   4  The website's page: Their arc; Suggest an arc only while open; an aim
 *      needs something that feeds it; up to 3.
 *   5  What your physio or trainer changed: the card after their changes;
 *      Take it (a fresh arc, week 1, "assigned", who), Leave it, Change it
 *      first (the set-up filled in); never an unknown, foreign, identical or
 *      (young version) adults-only arc.
 *   6  Your arc says who suggested it.
 * Red on alongside-v796 (no arc in the link).
 */
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");

const dom = new JSDOM('<!doctype html><div id="app"><div id="main-content"></div><nav id="bottom-nav"></nav></div><div id="sr-announcer"></div>', { url: "https://x/" });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "SVGElement"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
for (const [k, v] of [["requestAnimationFrame", cb => setTimeout(() => cb(Date.now()), 0)], ["cancelAnimationFrame", id => clearTimeout(id)]]) {
  dom.window[k] = v; Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
}
globalThis.history = dom.window.history;
globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s) };
dom.window.confirm = () => false; globalThis.confirm = () => false;

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");
const SEND = await import(B + "views/plan-link-send.js");
const PL = await import(B + "data/plan-link.js");
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);
const fs = await import("node:fs");
const { fileURLToPath } = await import("node:url");
const path = await import("node:path");

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 500)}`); }
};
const main = document.getElementById("main-content");
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const wait = ms => new Promise(r => setTimeout(r, ms));
const click = async (el, ms = 60) => { el?.dispatchEvent(new el.ownerDocument.defaultView.MouseEvent("click", { bubbles: true, cancelable: true })); await wait(ms); };
const tick = async (el, v) => { el.checked = v; el.dispatchEvent(new el.ownerDocument.defaultView.Event("change", { bubbles: true })); await wait(60); };
const type = async (el, v) => { el.value = v; el.dispatchEvent(new el.ownerDocument.defaultView.Event("input", { bubbles: true })); await wait(10); };
let navs = [];
const rtr = { history: ["x"], navigate: v => navs.push(v), back() {} };
globalThis.window.router = rtr;
let copied = null;
Object.defineProperty(dom.window.navigator, "clipboard", { value: { writeText: async t => { copied = t; } }, configurable: true });

const OWN = [
  { id: "px-1-0", exerciseId: "glute-bridge", name: "Glute bridge", sets: 3, reps: "12", group: "Gym A", notes: "squeeze at the top", active: true },
  { id: "px-1-1", name: "Clamshell", sets: 2, reps: "15 each side", group: "Gym A", active: true },
  { id: "px-2-0", name: "Cat-cow", sets: 1, reps: "10", group: "Evening", active: true },
];
function fixture({ tier = "personal", lists = true, health = true } = {}) {
  localStorage.clear(); store.init(); agreed(store);
  if (!health) store.set("consent.health", { given: false, at: null, version: null, withdrawnAt: new Date().toISOString() });
  store.set("onboardingComplete", true); store.set("name", "Sam"); store.set("tier", tier);
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: new Date().toISOString(), textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  if (lists) store.set("prescribedExercises", OWN.map(x => ({ ...x })));
  navs = []; copied = null;
}
const mountSend = async () => { main.innerHTML = ""; SEND.PlanLinkSendView(rtr).mount(main); await wait(60); };
const q = s => main.querySelector(s);
const ARC = { active: true, aimId: "carry-shopping", strands: ["back-resilience"], marker: "Carry the shopping in one trip", startedAt: "2026-12-01", acceptedAt: "2026-12-01", provenance: "self", zonesWorked: {} };
const AIMS = await import(B + "data/aims.js");
const okStrands = AIMS.aimById("carry-shopping").strands;
ARC.strands = [okStrands[0]];

// ── 1 ──────────────────────────────────────────────────────────────────
console.log("\nTEST 1 - the link carries an arc, safely");
ok("1pc. control: plan-link has cleanArc", typeof PL.cleanArc === "function");
const at = new Date().toISOString();
const base = { t: "back", at, of: at, lists: [{ g: "Gym A", x: [{ n: "Glute bridge", s: 3, r: "15" }] }] };
const good = PL.checkPlan({ ...base, arc: { a: "carry-shopping", s: okStrands.slice(0, 2), m: "One trip", b: "Sam" } });
ok("1a. a sound arc is kept, with who", JSON.stringify(good?.arc) === JSON.stringify({ a: "carry-shopping", s: okStrands.slice(0, 2), m: "One trip", b: "Sam" }), JSON.stringify(good?.arc));
for (const [why, a] of [["four strands", { a: "carry-shopping", s: ["a", "b", "c", "d"] }], ["no strands", { a: "carry-shopping", s: [] }], ["markup in the id", { a: "<x>", s: ["a"] }], ["the same strand twice", { a: "x", s: ["a", "a"] }], ["not an object", "carry"]]) {
  const p = PL.checkPlan({ ...base, arc: a });
  ok(`1b. ${why}: the arc dropped, the link still works`, !!p && !("arc" in p) && p.lists.length === 1);
}
const long = PL.checkPlan({ ...base, arc: { a: "carry-shopping", s: okStrands.slice(0, 1), m: "m".repeat(200), b: "<b>Sam</b>" } });
ok("1c. how you'd know at most 120; no markup in who", long.arc.m.length === 120 && long.arc.b === "bSam/b", JSON.stringify(long.arc));
ok("1d. round trip through the code", (await PL.decodePlan(await PL.encodePlan(good))).plan.arc.b === "Sam");
ok("1e. still v1", PL.VERSION === "v1");

// ── 2 ──────────────────────────────────────────────────────────────────
console.log("\nTEST 2 - the website's aims are the app's");
const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../website");
const wf = f => path.join(WEB, "edit-plan", f);
ok("2pc. the website is beside this repository", fs.existsSync(wf("index.html")), WEB);
const { aimsFile } = await import(new URL("./aims-for-website.mjs", import.meta.url).href);
ok("2a. edit-plan/aims-list.js is the app's aims, as the tool makes it", fs.existsSync(wf("aims-list.js")) && fs.readFileSync(wf("aims-list.js"), "utf8") === await aimsFile());
ok("2b. the page's codec is the app's, byte for byte", fs.readFileSync(wf("plan-link.js"), "utf8") === fs.readFileSync(new URL("../js/data/plan-link.js", import.meta.url), "utf8"));

// ── 3 ──────────────────────────────────────────────────────────────────
console.log("\nTEST 3 - Send a link to change: Your arc");
fixture(); await mountSend();
ok("3a. no arc set: no Your arc switch", !q("#pl-arc"));
fixture(); store.set("arc", { ...ARC }); await mountSend();
ok("3b. with an arc: Your arc, off, naming the aim", !!q("#pl-arc") && q("#pl-arc").checked === false && /Carry the shopping without my back going/.test(txt(q("#pl-arc").closest("label"))), txt(q("#pl-arc")?.closest("label")));
await click(q("#pl-copy"));
const offLink = copied;
ok("3c. off: the link has no arc", !(await PL.decodePlan(offLink)).plan.arc);
await tick(q("#pl-arc"), true); copied = null; await click(q("#pl-copy"));
const onLink = copied;
const outPlan = (await PL.decodePlan(onLink)).plan;
ok("3d. on: the aim, what feeds it, how you'd know; nothing else", JSON.stringify(outPlan.arc) === JSON.stringify({ a: "carry-shopping", s: ARC.strands, m: ARC.marker }), JSON.stringify(outPlan.arc));

// ── 5 (the app, before the page changes the globals) ──────────────────
console.log("\nTEST 5 - What your physio or trainer changed: their suggested arc");
const BACKV = await import(B + "views/plan-link-back.js");
const { ArcSetupView } = await import(B + "views/arc-setup.js");
const OWNX = () => store.get("prescribedExercises");
async function backWith(arc, changes = false) {
  const lists = [{ g: "Gym A", x: OWNX().filter(e => e.group === "Gym A").map(e => ({ i: e.id, n: e.name, s: changes && e.name === "Glute bridge" ? 4 : e.sets, r: e.reps })) }];
  const plan = { t: "back", at: new Date().toISOString(), of: new Date().toISOString(), lists, ...(arc ? { arc } : {}) };
  rtr.planBack = await PL.encodePlan(PL.checkPlan(plan));
  navs = [];
  main.innerHTML = ""; BACKV.PlanLinkBackView(rtr).mount(main); await wait(150);
}
const SUG = { a: "carry-shopping", s: okStrands.slice(0, 2), m: "Shopping in one trip, by spring", b: "Sam" };
fixture(); store.set("arc", { ...ARC });
await backWith(SUG);
ok("5a. no exercise changes: What your physio or trainer suggested, and the card", txt(q("h1")) === "What your physio or trainer suggested" && !!q("#plb-arc"), txt(main).slice(0, 300));
ok("5b. the card: who, the aim, what feeds it, how you'd know", /Sam suggests an arc/.test(txt(q("#plb-arc"))) && /Carry the shopping without my back going/.test(txt(q("#plb-arc"))) && /What feeds it:/.test(txt(q("#plb-arc"))) && /Shopping in one trip, by spring/.test(txt(q("#plb-arc"))));
ok("5c. it says taking it starts fresh, and it's their choice", /Taking it starts a fresh arc, from week 1, in place of the one you have\. It’s your choice\./.test(txt(q("#plb-arc"))));
ok("5p. the card's lines have their own spacing, never .pr-range (it pulls up under a heading)", [...q("#plb-arc").querySelectorAll("p")].filter(x => !x.classList.contains("sp-left")).every(x => x.classList.contains("plb-arc__line")) && !q("#plb-arc").querySelector(".pr-range"));
const cssShare = fs.readFileSync(new URL("../css/components/progress-share.css", import.meta.url), "utf8");
ok("5q. and that spacing is a rule, not none", /\.plb-arc__line \{ margin: 0 0 var\(--space-2\)/.test(cssShare));
ok("5d. nothing changed yet", JSON.stringify(store.get("arc").strands) === JSON.stringify(ARC.strands) && store.get("arc").provenance === "self");
await click(q("#plb-arc-take"));
const today = new Date().toISOString().split("T")[0];
const took = store.get("arc");
ok("5e. Take it: their arc, fresh from today, assigned, with who", took.aimId === "carry-shopping" && JSON.stringify(took.strands) === JSON.stringify(SUG.s) && took.marker === SUG.m && took.startedAt === today && took.provenance === "assigned" && took.suggestedBy === "Sam", JSON.stringify(took));
ok("5f. and it says so", /Your arc is now: Carry the shopping without my back going\. It starts at week 1\./.test(txt(q("#plb-arc-done"))));
fixture(); store.set("arc", { ...ARC });
await backWith(SUG);
await click(q("#plb-arc-leave"));
ok("5g. Leave it: the arc as it was, and said", JSON.stringify(store.get("arc").strands) === JSON.stringify(ARC.strands) && store.get("arc").provenance === "self" && /left/.test(txt(q("#plb-arc-done"))));
fixture(); store.set("arc", { ...ARC });
await backWith(SUG, true);
ok("5h. with exercise changes: those first, the arc said to come next", !!q("[data-change]") && !q("#plb-arc") && /They also suggest an arc\. You’ll see it next\./.test(txt(main)));
await click(q("#plb-use"));
ok("5i. after Use: the card", /Your exercises are changed/.test(txt(q("h1"))) && !!q("#plb-arc"));
fixture(); store.set("arc", { ...ARC });
await backWith(SUG, true);
await click(q("#plb-keep"));
ok("5j. after Keep my list: the card too", /Your list is as it was/.test(txt(q("h1"))) && !!q("#plb-arc"));
await click(q("#plb-arc-change"));
ok("5k. Change it first: the arc's set-up", navs.includes("arc-setup"));
main.innerHTML = ""; ArcSetupView(rtr).mount(main); await wait(60);
ok("5l. filled in: a fresh arc, their aim chosen", /A fresh arc/.test(txt(main)) && main.querySelector('[data-aim="carry-shopping"]')?.getAttribute("aria-pressed") === "true", txt(main).slice(0, 200));
for (let i = 0; i < 4 && main.querySelector("#as-next-btn"); i++) await click(main.querySelector("#as-next-btn"));
ok("5m. through to Is this yours?, with their marker", /Is this yours\?/.test(txt(main)) && /Shopping in one trip, by spring/.test(txt(main)), txt(main).slice(0, 300));
await click(main.querySelector("#as-start-btn"));
const ch = store.get("arc");
ok("5n. Yes, that's mine: assigned, with who, week 1", ch.provenance === "assigned" && ch.suggestedBy === "Sam" && ch.startedAt === today && JSON.stringify(ch.strands) === JSON.stringify(SUG.s), JSON.stringify(ch));
for (const [why, a, young] of [["an aim the app doesn't have", { a: "fly-to-the-moon", s: ["x"] }], ["strands from another aim", { a: "carry-shopping", s: ["not-a-strand"] }], ["the arc they already have", { a: ARC.aimId, s: ARC.strands, m: ARC.marker }], ["adults only, in the 16-17 version", { a: AIMS.AIMS.list.find(x => x.adultOnly)?.id, s: AIMS.AIMS.list.find(x => x.adultOnly)?.strands.slice(0, 1) }, true]]) {
  fixture(); store.set("arc", { ...ARC });
  if (young) store.set("consent", { ...(store.get("consent") || {}), ageConfirmed: true, ageGroup: "young-16" });
  await backWith(a);
  ok(`5o. never offered: ${why}`, !q("#plb-arc") && !/suggest/i.test(txt(main)), txt(main).slice(0, 200));
}

// ── 6 ──────────────────────────────────────────────────────────────────
console.log("\nTEST 6 - Your arc says who suggested it");
const SAmod = await import(B + "views/stretch-arc.js");
const SA = SAmod.StretchArcView;
const rtrNav = async () => { const v = SA(rtr); (v.mount || v)(main); await wait(60); };
const AS = await import(B + "data/arc-suggest.js");
fixture(); store.set("arc", { ...ARC, provenance: "assigned", suggestedBy: "Sam", acceptedAt: "2026-12-18" });
ok("6a. the line", AS.suggestedLine() === "Suggested by Sam, on 18 December.", AS.suggestedLine());
main.innerHTML = ""; await rtrNav("stretch-arc");
ok("6b. on Your arc", /Suggested by Sam, on 18 December\./.test(txt(main)), txt(main).slice(0, 300));
store.set("arc", { ...ARC, provenance: "assigned", acceptedAt: "2026-12-18" });
ok("6c. no name: your physio or trainer", AS.suggestedLine() === "Suggested by your physio or trainer, on 18 December.");
store.set("arc", { ...ARC });
main.innerHTML = ""; await rtrNav("stretch-arc");
ok("6d. their own arc: no line", !/Suggested by/.test(txt(main)) && /Your arc/.test(txt(main)));
localStorage.setItem(store.STORAGE_KEY, JSON.stringify({ ...store.data, arc: { ...ARC, provenance: "boss", suggestedBy: "Sam" } })); store.init();
ok("6e. on load: provenance only self or assigned; who only with assigned", store.get("arc").provenance === "self" && !store.get("arc").suggestedBy);

// ── 4 (the website's page; it takes over the globals) ─────────────────
console.log("\nTEST 4 - the website's page");
const html = fs.readFileSync(wf("index.html"), "utf8");
const page = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ""), { url: onLink, pretendToBeVisual: true });
const W = page.window, D = W.document;
globalThis.document = D; globalThis.location = W.location; globalThis.window = W;
Object.defineProperty(globalThis, "navigator", { value: W.navigator, configurable: true, writable: true });
const EP = await import(new URL("file://" + wf("edit-plan.js")).href);
await wait(150);
const P = s => D.querySelector(s);
ok("4a. Their arc: what they sent", /Their arc/.test(txt(P(".ep-arc"))) && /Carry the shopping without my back going/.test(txt(P(".ep-arc"))) && /Carry the shopping in one trip/.test(txt(P(".ep-arc"))));
ok("4b. Suggest an arc, closed", !!P("#ep-arc-box") && !P("#ep-arc-box").open);
await click(P("#ep-make"), 200);
let bk = (await PL.decodePlan(P("#ep-link").value)).plan;
ok("4c. Send back without opening it: no arc goes back", bk.t === "back" && !bk.arc);
P("#ep-arc-box").open = true; P("#ep-arc-box").dispatchEvent(new W.Event("toggle"));
const sel = P("#ep-arc-aim"); sel.value = "carry-shopping"; sel.dispatchEvent(new W.Event("change", { bubbles: true })); await wait(40);
const boxes = [...D.querySelectorAll("[data-strand]")];
ok("4d. choosing an aim offers its strands, none ticked", boxes.length === okStrands.length && boxes.every(b => !b.checked) && P("#ep-arc-box").open, String(boxes.length));
await click(P("#ep-make"), 150);
ok("4e. an aim with nothing that feeds it: said, and focus there", !P("#ep-arc-s-err").hidden && /Choose at least one thing that feeds it/.test(txt(P("#ep-arc-s-err"))) && D.activeElement === P("#ep-arc-s-0"));
for (const b of boxes.slice(0, 3)) await tick(b, true);
if (boxes[3]) { await tick(boxes[3], true); ok("4f. up to 3: a fourth is refused and said", boxes[3].checked === false && /Up to 3/.test(txt(P("#ep-status")))); }
else ok("4f. up to 3 (this aim has 3 or fewer)", true);
await type(P("#ep-arc-m"), "Shopping in one trip, by spring"); await type(P("#ep-arc-b"), "Sam");
await click(P("#ep-make"), 200);
bk = (await PL.decodePlan(P("#ep-link").value)).plan;
ok("4g. Send back: the suggestion goes back, with who", bk.arc && bk.arc.a === "carry-shopping" && bk.arc.s.length === Math.min(3, okStrands.length) && bk.arc.m === "Shopping in one trip, by spring" && bk.arc.b === "Sam", JSON.stringify(bk.arc));
ok("4h. the exercises still go back as before", bk.lists.length === outPlan.lists.length);

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
