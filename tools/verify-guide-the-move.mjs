/**
 * tools/verify-guide-the-move.mjs
 * 31 Dec 2026 v1
 *
 * GUIDE-THE-MOVE (row 13t; Graeme, 31 Dec: "happy to add these to the app
 * now"; "If the coach repeats herself during reps then let's not have
 * them"; "Definitely the Plan"). Drives the two real players with the real
 * store, coach-audio.js and the recordings' list, and a stand-in Audio.
 *
 *   1  The lines: every exercise is in the library, every line has a file
 *      on the list, no line is said twice, nothing for "during", and the
 *      words follow the rules (no "you should feel", no bare "go shallower").
 *   2  My exercises, the Plan, voice on: the set-up, then the note line; the
 *      words on the card; a set counter; between sets; quiet, then ready
 *      once; the ending, then the next one's set-up; the end screen's words.
 *   3  Stopping: a set, Next, Skip, Pause the voice and leaving all stop it,
 *      and no "ready" comes after leaving.
 *   4  Off: Free, the voice off, or an exercise with no lines: no card, no
 *      set counter, nothing played.
 *   5  The coach's sessions (workout.js): set-up, between, the full "How did
 *      it feel?" once, last one, and the timer stops the set-up.
 *   6  A hold in My exercises: where you may have felt it when time's up.
 *
 *   node tools/verify-guide-the-move.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");

const ROOT = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", ROOT), "utf8");
const navHTML = html.match(/<nav id="bottom-nav"[\s\S]*?<\/nav>/)[0];
const dom = new JSDOM(`<!doctype html><body><div id="app" class="app-container">
  <div id="sr-announcer"></div><div id="help-row" class="help-row" hidden></div>
  <main id="main-content" class="main-content"></main>${navHTML}<div id="toast-container"></div><div id="modal-container" class="hidden"></div></div>
  <button id="hidden-nav-home-btn" class="hidden-nav-escape hidden" type="button" aria-label="Back to Today"></button>
  <div id="guide-overlay"></div><p id="guide-live" class="sr-only" role="status" aria-live="polite"></p></body>`, { url: "https://app.test/", pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "sessionStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "Blob", "MutationObserver", "getComputedStyle", "DOMParser", "HTMLInputElement", "HTMLTextAreaElement"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
// Reduce motion: the check-in's pauses are nothing (prefersReducedMotion), so the walk is quick.
dom.window.matchMedia = q => ({ matches: /reduce/.test(q), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
globalThis.matchMedia = dom.window.matchMedia;
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {}; dom.window.scrollBy = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
for (const [k, v] of [["requestAnimationFrame", cb => setTimeout(() => cb(Date.now()), 0)], ["cancelAnimationFrame", id => clearTimeout(id)]]) {
  dom.window[k] = v; Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
}
globalThis.history = dom.window.history;
globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s) };
dom.window.confirm = () => false; globalThis.confirm = () => false;
dom.window.speechSynthesis = undefined;
process.on("unhandledRejection", e => { if (process.env.DEBUG) console.log("  (unhandled)", e?.message || e); });

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
const GD = await import(B + "data/guides.js");
const GE = await import(B + "guide.js");
const WM = await import(B + "data/week-shape-model.js");
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);
window.router = router; globalThis.router = router;
router.init();
GE.initGuides(router);

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 500)}`); }
};
const main = document.getElementById("main-content");
// What is read out: aria-hidden parts (the small figures) left out.
const txt = el => { if (!el) return ""; const c = el.cloneNode(true); c.querySelectorAll?.('[aria-hidden="true"]').forEach(n => n.remove()); return (c.textContent || "").replace(/\s+/g, " ").trim(); };
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true }));
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 4000) { const t = Date.now(); while (Date.now() - t < ms) { try { if (fn()) return true; } catch { /* not yet */ } await sleep(25); } return false; }
const $ = s => document.querySelector(s);


const audios = [];
class FakeAudio {
  constructor(src) { this.src = String(src); this.id = this.src.replace(/^audio\//, "").replace(/\.mp3.*$/, ""); this.ls = {}; this.paused = true; audios.push(this); }
  addEventListener(t, f) { (this.ls[t] ||= []).push(f); }
  fire(t) { (this.ls[t] || []).forEach(f => f()); }
  play() { this.paused = false; queueMicrotask(() => this.fire("playing")); return Promise.resolve(); }
  pause() { this.paused = true; }
  end() { this.paused = true; this.fire("ended"); }
}
globalThis.Audio = FakeAudio; dom.window.Audio = FakeAudio;
globalThis.fetch = async u => /audio\/manifest\.json$/.test(String(u))
  ? { ok: true, json: async () => JSON.parse(readFileSync(new URL("audio/manifest.json", ROOT), "utf8")) } : { ok: true, json: async () => ({}) };
const CA = await import(B + "coach-audio.js"); await CA.loadAudioManifest();
const D = await import(B + "data/move-voice.js");
const { EXERCISES } = await import(B + "data/exercises/index.js");
const played = () => audios.map(a => a.id);
const playing = () => audios.filter(a => !a.paused).map(a => a.id);
const endNow = () => audios.filter(a => !a.paused).forEach(a => a.end());
const words = () => txt($("#mv-words"));
// The rest is run at speed: a second is 10 ms.
const _st = globalThis.setTimeout;
const quick = on => { globalThis.setTimeout = on ? (f, ms, ...a) => _st(f, ms >= 5000 ? ms / 100 : ms, ...a) : _st; };

function base(tier, voice) {
  quietAll(); localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Sam"); store.set("tier", tier); store.set("coachVoice", voice);
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: new Date().toISOString(), textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  router.history = []; router.currentView = null; audios.length = 0;
}
const quietAll = () => { audios.forEach(a => { a.paused = true; }); };
const go = async v => { await router.navigate(v); await sleep(80); };
const G = "Gym B";
async function own(list, { tier = "personal", voice = "on" } = {}) {
  await go("today"); base(tier, voice);
  store.set("prescribedExercises", list.map(([id, n, sets, reps, notes], i) => ({ id: "p" + i, exerciseId: id, name: n, sets, reps, notes, group: G, completedToday: false })));
  store.set("myExercisesGroup", G);
  await go("prescribed-session"); click($("#ps-start-btn")); await until(() => $("#ps-complete-btn"));
}
async function coach(list, { tier = "personal", voice = "on" } = {}) {
  await go("today"); base(tier, voice);
  store.set("generatedSession", { session: { id: "t" + Math.random(), name: "T", title: "T", type: "workout", exercises: list.map(([id, x]) => ({ ...EXERCISES.find(e => e.id === id), ...x })) }, builtAt: new Date().toISOString() + Math.random(), inputs: {} });
  await go("workout"); await until(() => $("#wo-done-btn"));
}
const SQ = ["goblet-squat", "Goblet Squat", 3, "8", "light, sit back to a box"], BR = ["glute-bridge", "Glute Bridge", 2, "10", ""], CC = ["cat-cow", "Cat-Cow", 2, "10", ""], PL = ["side-plank-modified", "Side Plank", 2, "20s", ""];

console.log("\nTEST 1 - the lines");
{
  const L = Object.entries(D.MOVE_LINES), all = [...L.flatMap(([, v]) => [v.setup, ...v.after]), ...Object.values(D.MOVE_ANY)];
  ok("1a. every exercise is in the library", L.length >= 7 && L.every(([id]) => EXERCISES.some(e => e.id === id)));
  ok("1b. every line is on the recordings' list, and its file is there", all.every(l => CA.hasLine(l.audio) && existsSync(new URL(`audio/${l.audio}.mp3`, ROOT))), all.filter(l => !CA.hasLine(l.audio)).map(l => l.audio));
  const said = L.map(([id, v]) => [id, [v.setup, ...v.after].flatMap(l => l.text.split(/(?<=[.?!])\s+/).slice(0))]);
  ok("1c. no exercise says the same sentence twice, and none has a line for during the reps", said.every(([, s]) => new Set(s).size === s.length) && L.every(([, v]) => Object.keys(v).sort().join() === "after,setup"));
  ok("1d. the words follow the rules", all.every(l => !/should feel|go (a little )?shallower|between your knees/i.test(l.text)));
}

console.log("\nTEST 2 - My exercises, the Plan, voice on");
await own([SQ, BR]);
{
  ok("2a. the set-up plays on arriving, its words on the card", playing().join() === "move-squat-setup" && words().startsWith("Goblet squat. Hold the weight"), played());
  endNow(); await sleep(5);
  ok("2b. then: go by your own note first", playing().join() === "move-any-note" && /given a note/.test(words()));
  endNow(); await sleep(5);
  ok("2c. then quiet, with Hear it again", !playing().length && txt($("#mv-btn")) === "Hear it again");
  ok("2d. a set counter", txt($("#ps-set-btn")) === "Set 1 done" && txt($(".ps-sets")) === "Set 1 of 3");
  quick(true); click($("#ps-set-btn")); await sleep(60);
  ok("2e. after set 1: where you may have felt it", playing().join() === "move-squat-after1" && /^You may have felt that in your thighs/.test(words()));
  ok("2f. the counter moves; focus is on the next set's button", txt($("#ps-set-btn")) === "Set 2 done" && document.activeElement?.id === "ps-set-btn");
  endNow(); await sleep(5); const n0 = audios.length;
  ok("2g. then quiet for the rest", !playing().length);
  await until(() => audios.length > n0, 3000);
  ok("2h. then ready, once", playing().join() === "move-any-ready"); endNow(); await sleep(700);
  ok("2i. and not again", audios.length === n0 + 1, played());
  click($("#ps-set-btn")); await sleep(60); endNow(); await until(() => playing().length, 3000);
  ok("2j. before the last set: one more set", played().includes("move-squat-after2") && playing().join() === "move-any-onemore"); endNow();
  quick(false);
  click($("#ps-set-btn")); await sleep(60);
  ok("2k. all sets done: no more set button; Done, next has the focus", !$("#ps-set-btn") && document.activeElement?.id === "ps-complete-btn");
  audios.length = 0; click($("#ps-complete-btn")); await until(() => txt(main.querySelector("h1")) === "Glute Bridge");
  ok("2l. the next exercise: the last one's ending first, its words shown", /^move-any-done-/.test(playing().join()) && /Glute bridge\. Lie on your back/.test(words()), played());
  endNow(); await sleep(5);
  ok("2m. then its set-up, with no note line (it has no note)", playing().join() === "move-bridge-setup"); endNow(); await sleep(5);
  ok("2n. quiet", !playing().length);
  audios.length = 0; click($("#ps-complete-btn")); await until(() => $("#ps-finish-btn"));
  ok("2o. the last one done: its own line if not said, then the end, words on the screen", playing().join() === "move-bridge-after1" && /Ready to look back on it\?/.test(txt($(".mv-card"))), played() + " " + txt($(".mv-card")));
  endNow(); await sleep(5); ok("2p. then the end line", playing().join() === "move-any-finished"); endNow();
}

console.log("\nTEST 3 - it stops when you move on");
await own([SQ, BR, CC]);
{
  click($("#mv-btn")); await sleep(10);
  ok("3a. Pause the voice stops it, and nothing follows", !playing().length && audios.length === 1 && txt($("#mv-btn")) === "Hear it again");
  click($("#mv-btn")); await sleep(10);
  ok("3b. Hear it again plays it", playing().join() === "move-squat-setup");
  click($("#ps-set-btn")); await sleep(60);
  ok("3c. Set 1 done while she is talking: only the new line plays", playing().join() === "move-squat-after1");
  click($("#ps-skip-btn")); await until(() => txt(main.querySelector("h1")) === "Glute Bridge");
  ok("3d. Skip: straight to the next set-up, no ending", playing().join() === "move-bridge-setup" && !played().some(i => /done|feel/.test(i)), played());
  quick(true); click($("#ps-set-btn")); await sleep(60); const n = audios.length;
  await go("today"); quick(false); await sleep(900);
  ok("3e. leaving: quiet, and no ready afterwards", !playing().length && audios.length === n, played());
}

console.log("\nTEST 4 - unchanged without it");
for (const [name, list, o] of [["Free", [SQ, BR], { tier: "free" }], ["the voice off", [SQ, BR], { voice: "off" }], ["an exercise with no lines", [CC, SQ], {}]]) {
  await own(list, o);
  ok(`4. ${name}: no card, no set counter, nothing played`, !$("#mv-card") && !$("#ps-set-btn") && !$(".ps-sets") && !audios.length, played());
}

console.log("\nTEST 5 - the coach's sessions");
await coach([["goblet-squat", { sets: 2, reps: "8", rest: 20 }], ["glute-bridge", { sets: 2, reps: "10", rest: 20 }]]);
{
  ok("5a. the set-up on arriving, the words on the card", playing().join() === "move-squat-setup" && !!$("#mv-card"), played());
  quick(true); click($("#wo-set-done-btn")); await sleep(80);
  ok("5b. after set 1", playing().join() === "move-squat-after1"); endNow(); await until(() => playing().length, 3000); quick(false);
  ok("5c. after the rest: one more set", playing().join() === "move-any-onemore"); endNow();
  click($("#wo-set-done-btn")); await until(() => $("#complete-exercise-btn"));
  ok("5d. done: the full How did it feel?, with the level buttons there", playing().join() === "move-any-feel" && !!$("[data-feedback='too-hard']") && /How did it feel\?/.test(words())); endNow();
  click($("#complete-exercise-btn")); await until(() => /Glute/.test(txt($("#wo-exercise-name"))));
  ok("5e. the next set-up", playing().join() === "move-bridge-setup");
  audios.length = 0; click($("#wo-done-btn")); await until(() => $("#complete-exercise-btn"));
  endNow(); await sleep(5);
  ok("5f. the last one: ready to look back, and the full question isn't asked again", playing().join() === "move-any-finished" && !played().includes("move-any-feel"), played()); endNow();
}
await coach([["goblet-squat", { sets: 2 }], ["monster-walk", { sets: 2, reps: "10" }], ["glute-bridge", { sets: 2 }]]);
{
  for (let i = 0; i < 2; i++) { click($("#wo-done-btn")); await until(() => $("#complete-exercise-btn")); endNow(); await sleep(5); endNow(); click($("#complete-exercise-btn")); await until(() => $("#wo-done-btn")); }
  ok("5f2. the full question once a session; the next one gets a short ending", played().filter(i => i === "move-any-feel").length === 1 && played().some(i => /done-[ab]/.test(i)), played());
}
await coach([["glute-bridge", { sets: 2, reps: "10" }]], { tier: "free" });
ok("5g. Free: nothing", !$("#mv-card") && !audios.length);
await coach([["hip-flexor-stretch", {}], ["glute-bridge", { sets: 2, reps: "10" }]]);
{
  ok("5h. a timed one: the set-up", playing().join() === "move-hip-setup", played());
  click($("#timer-toggle-btn")); await sleep(60);
  ok("5i. starting the timer stops the set-up", !playing().includes("move-hip-setup"), playing());
}

console.log("\nTEST 6 - a hold in My exercises");
await own([["side-plank-modified", "Side Plank", 1, "1s", ""], BR]);
{
  ok("6a. the set-up", playing().join() === "move-plank-setup");
  click($("#ps-timer-btn")); await sleep(40);
  ok("6b. the timer stops it", !playing().length);
  await until(() => $(".ps-timesup"), 4000); await sleep(40);
  ok("6c. time's up: where you may have felt it", playing().join() === "move-plank-after1" && /side of your waist/.test(words()), played());
}

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
