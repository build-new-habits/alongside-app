/**
 * tools/verify-quite-sore.mjs
 * 13 Dec 2026 v1
 *
 * S3 SAFE-QUITESORE (Graeme, 13 Dec: "Don't wait for the reviewer. We can do
 * that later if necessary."). Draft: project knowledge
 * claude/alongside_quite_sore_leave_out_draft_07nov2026_v1.md; checked
 * independently 13 Dec (Silbernagel 2007; Smith 2017; NICE NG59; Dubois and
 * Esculier 2020), whose conditions (a) a stop line and (b) when to get it
 * checked are on the halfway check.
 *
 *  1. The tag: Quite sore adds <area>-quite; A little and Bad do not.
 *  2. The rule (conditions.js quiteSoreLeavesOut and getExerciseSafetyTier):
 *     a move marked for Bad is out at Quite sore if impact, loaded,
 *     difficulty 4+ or energy 7+; a gentle bodyweight one stays.
 *  3. The real builder, both tiers: with a Quite sore knee, no built session
 *     holds a move the rule leaves out; with A little, such moves still come
 *     (the rule reaches only Quite sore). Bad is unchanged.
 *  4. The real player: the halfway check says the stop line.
 *
 * Red on alongside-v787.
 */
import { agreed } from "./agreed.mjs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");

const dom = new JSDOM('<!doctype html><div id="app"><div id="main-content"></div><nav id="bottom-nav"></nav></div><div id="sr-announcer"></div>', { url: "https://x/" });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "Blob"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: /prefers-reduced-motion/.test(q), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
for (const [k, v] of [["requestAnimationFrame", cb => setTimeout(() => cb(Date.now()), 0)], ["cancelAnimationFrame", id => clearTimeout(id)]]) {
  dom.window[k] = v; Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
}
globalThis.history = dom.window.history;
globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s) };
dom.window.confirm = () => false; globalThis.confirm = () => false;
dom.window.alert = () => {}; globalThis.alert = () => {};

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
globalThis.window.router = router;
Object.defineProperty(globalThis, "router", { value: router, configurable: true, writable: true });
const gate = await import(B + "safety-gate.js");
const { EXERCISES } = await import(B + "data/exercises/index.js");
const RF = await import(B + "data/red-flag.js");

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};
const wait = ms => new Promise(r => setTimeout(r, ms));
const main = document.getElementById("main-content");
const $ = s => main.querySelector(s), $$ = s => [...main.querySelectorAll(s)];
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true }));
const onView = () => router.currentView;
async function go(view) { await router.navigate(view); await wait(40); }

// Twelve real entries, each with why, watch out, how and cues: reps and sets.
const TWELVE = EXERCISES.filter(e => e.instructions?.length && e.why && e.watchOut?.length && Array.isArray(e.cues) && e.cues.length)
  .slice(0, 12).map((e, i) => ({ ...e, section: i < 2 ? "warmup" : "main", sets: 3, reps: "10", rest: 45, duration: null }));

function fixture(tier, { sore = null, ack = true } = {}) {
  localStorage.clear(); store.init(); agreed(store);
  gate.endGateSession();
  store.set("onboardingComplete", true); store.set("name", "Test"); store.set("tier", tier);
  store.set("equipment", ["dumbbells", "bench"]); store.set("homeEquipment", ["dumbbells", "bench"]);
  store.set("conditions", sore ? Object.keys(sore) : []); store.set("conditionPainScores", sore || {});
  if (sore) store.set("redFlag", { screenedAt: new Date().toISOString(), areas: Object.keys(sore), textVersion: RF.RED_FLAG_VERSION, level: null, flaggedAt: null, clearedAt: null });
  if (ack) for (let i = 0; i < 5; i++) gate.recordAcknowledgement("fixture");
  gate.endGateSession();
  if (!ack) store.set("safetyAckLog", []);
  store.set("generatedSession", { session: { id: "p46-12", title: "Twelve", exercises: TWELVE.map(e => ({ ...e })), door: "stronger" }, builtAt: new Date().toISOString(), inputs: {} });
  store.set("usingGeneratedSession", true);
  router.history = ["today"]; router.currentView = "today";
}
const ackGate = () => { const b = $("[data-gate-ack], #gate-ack, #safety-gate-ack"); if (b) { if (b.type === "checkbox") { b.checked = true; b.dispatchEvent(new dom.window.Event("change", { bubbles: true })); } click(b); } const s = $("#gate-start, [data-gate-start]"); if (s) click(s); };


const C = await import(B + "data/conditions.js");
const SB = await import(B + "session-builder.js");
const W = await import(B + "views/workout.js");
const LIB = new Map(EXERCISES.map(e => [e.id, e]));

console.log("\nTEST 1 - the tag");
const tags = s => C.getActiveConditionIds(["knee"], { knee: s });
ok("1a. Quite sore (6) tags knee-quite, as well as knee-subacute", tags(6).includes("knee-quite") && tags(6).includes("knee-subacute"), JSON.stringify(tags(6)));
ok("1b. A little (4) and Bad (8) do not", !tags(4).includes("knee-quite") && !tags(8).includes("knee-quite"), JSON.stringify([tags(4), tags(8)]));

console.log("\nTEST 2 - the rule");
const Q = tags(6), out = id => C.quiteSoreLeavesOut(LIB.get(id), Q);
ok("2pc. self-check: the fixtures exist and are marked for a Bad knee", ["plyo-jump-squat", "goblet-squat", "sit-to-stand"].every(id => (LIB.get(id)?.contraindications || []).includes("knee-acute")),
   ["plyo-jump-squat", "goblet-squat", "sit-to-stand"].map(id => `${id}:${(LIB.get(id)?.contraindications || []).join("/")}`).join(" "));
ok("2a. impact is out (Jump Squat)", typeof C.quiteSoreLeavesOut === "function" && out("plyo-jump-squat") === true);
ok("2b. an external load is out (Goblet Squat, a weight)", typeof C.quiteSoreLeavesOut === "function" && out("goblet-squat") === true);
ok("2c. a gentle bodyweight move stays (Sit to Stand)", typeof C.quiteSoreLeavesOut === "function" && out("sit-to-stand") === false);
ok("2d. a move not marked for that area stays, whatever it is (a dumbbell curl for a quite sore knee)", typeof C.quiteSoreLeavesOut === "function" && LIB.has("dumbbell-bicep-curl") && C.quiteSoreLeavesOut(LIB.get("dumbbell-bicep-curl"), Q) === false);
ok("2e. getExerciseSafetyTier says avoid for the same (every door that uses it)", C.getExerciseSafetyTier(LIB.get("goblet-squat"), Q) === "avoid" && C.getExerciseSafetyTier(LIB.get("sit-to-stand"), Q) !== "avoid");
const marked = EXERCISES.filter(e => (e.contraindications || []).includes("knee-acute"));
const kept = marked.filter(e => !C.quiteSoreLeavesOut(e, Q));
ok(`2f. a Quite sore knee keeps gentle choices (${kept.length} of ${marked.length} marked moves kept)`, kept.length >= 20 && kept.length < marked.length, kept.length);

console.log("\nTEST 3 - the real builder, both tiers");
const realRandom = Math.random;
const seeded = s => () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
function builds(tier, score, n = 25) {
  fixture(tier, { sore: { knee: score } });
  store.set("conditionPainScores", { knee: score });
  Math.random = seeded(5);
  const out = [];
  try { for (let i = 0; i < n; i++) for (const t of ["lower", "full"]) out.push(SB.buildSession({ sessionType: t, durationMins: 30 })); }
  finally { Math.random = realRandom; }
  return out.flatMap(b => (b?.exercises || []).map(e => LIB.get(e.id) || e));
}
for (const tier of ["free", "personal"]) {
  const quite = builds(tier, 6), little = builds(tier, 4);
  const badQ = quite.filter(e => C.quiteSoreLeavesOut(e, Q));
  const wouldL = little.filter(e => C.quiteSoreLeavesOut(e, Q));
  ok(`3a. ${tier}: sessions were built (control)`, quite.length > 50 && little.length > 50, `${quite.length} / ${little.length}`);
  ok(`3b. ${tier}: Quite sore knee: no move the rule leaves out`, badQ.length === 0, [...new Set(badQ.map(e => e.id))].join(", "));
  ok(`3c. ${tier}: A little: such moves still come (the rule is only Quite sore)`, wouldL.length > 0, wouldL.length);
}

console.log("\nTEST 4 - the halfway check says when to leave a move and when to get it checked");
ok("4a. the stop line, word for word", /If it gets sorer during a move, leave that move for today\. Soreness should settle by the next morning\./.test(W.QUITE_SORE_STOP || "") && /treat it as Bad and get it checked/.test(W.QUITE_SORE_STOP || ""));
for (const tier of ["free", "personal"]) {
  fixture(tier, { sore: { "lower-back": 6 } }); await go("workout");
  for (let i = 0; i < 20 && onView() === "workout" && !$("#wo-half-ok"); i++) { click($("#complete-exercise-btn") || $("#wo-done-btn")); await wait(15); }
  ok(`4b. ${tier}: the halfway check shows it (self-check: it is the halfway check)`, !!$("#wo-half-ok") && txt($("#wo-half-stopline")) === txt(Object.assign(document.createElement("p"), { innerHTML: W.QUITE_SORE_STOP || "x" })), txt($("#wo-half-stopline")));
}

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
