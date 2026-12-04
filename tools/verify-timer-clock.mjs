/**
 * tools/verify-timer-clock.mjs
 * 04 Dec 2026 v1
 *
 * N0 TIMER-CLOCK. Timers keep true time, in the background too.
 *
 * Graeme, 3 Dec 2026, 06:58: "the timer stops when I come out of the app to
 * change music. It needs to continue in the background. Also it isn't
 * accurate. It was nearly 3 seconds out after 5 minutes."
 *
 * Cause (found 3 Dec, alongside-v768): the timers counted by
 * `timeRemaining--` or `elapsed++`, once per setInterval tick. A phone
 * freezes a page's ticks while another app is in front, and ticks arrive
 * late, so the count stopped and ran slow. The fix is js/session-clock.js:
 * each timer keeps the moment it started, and a tick only redraws.
 *
 * For every timer screen, through its real start path (the router, the
 * buttons a person taps), with a clock the check moves (Date.now) and
 * ticks the check delivers by hand (setInterval):
 *
 *   A. A frozen page. The clock jumps 300 s with no ticks at all, then the
 *      page is shown again (visibilitychange). A countdown shows 0:00 or has
 *      finished (one more tick finishes it, as it does now, and only that
 *      one step); a longer session shows the true time left.
 *   B. Late ticks. Ticks arrive late (10 ms each over 300 ticks where the
 *      timer is long enough; for a short hold, later ticks over fewer, so
 *      the drift is two seconds or more before it ends). It must still
 *      read true to the second.
 *   C. Pause keeps the seconds left, where the screen has a pause: a
 *      minute paused is not counted; time after carrying on is.
 *
 * Each screen first proves its fixture: the timer is on screen and reads
 * its full time after the start tap (the "pc" lines; green on v768 too, as
 * a fixture proof must be). The builders pick at random, so Math.random is
 * seeded: the same sessions every run.
 *
 * REVERSAL, 04 Dec 2026, one file at a time (each view's alongside-v768 file
 * put back alone, the rest left fixed): A1, A2 (where it finishes), B1 and
 * C2 go red for that view's screens, every one of the 16, and K2 goes red.
 * C1 is red on v768 for the workout player (a redraw while paused set the
 * timer back to full); for the others it is proven with a pause that does
 * not stop the clock (stopClock and holdClock made to do nothing): red on
 * all seven screens that pause by stopping. Walk, cycle and swim also check
 * `paused` in the tick itself, so their C1 holds either way; their C2 is
 * red when holdClock does nothing.
 */
import { createRequire as __cr } from "node:module";
const { JSDOM } = __cr(import.meta.url)("jsdom");
const dom = new JSDOM('<!doctype html><html><body><div id="app"><header id="app-header"></header><main id="main-content"></main><nav id="bottom-nav"></nav></div><div id="sr-announcer"></div></body></html>', { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "sessionStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "Blob", "MutationObserver", "getComputedStyle", "DOMParser", "HTMLInputElement", "HTMLTextAreaElement"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: /reduce/.test(q), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
globalThis.matchMedia = dom.window.matchMedia;
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {}; dom.window.scrollBy = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
for (const [k, v] of [["requestAnimationFrame", cb => setTimeout(() => cb(Date.now()), 0)], ["cancelAnimationFrame", id => clearTimeout(id)]]) {
  dom.window[k] = v; Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
}
globalThis.history = dom.window.history; globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s) };
dom.window.confirm = () => false; globalThis.confirm = () => false;
dom.window.alert = () => {}; globalThis.alert = () => {};
globalThis.fetch = async () => ({ ok: false, json: async () => ({}) });
dom.window.speechSynthesis = undefined;
Object.defineProperty(dom.window.navigator, "vibrate", { value: () => true, configurable: true, writable: true });
process.on("unhandledRejection", () => {});

// The same sessions every run (the builders pick at random).
{ let a = 42; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }

// ── The clock and the ticks, moved by hand ────────────────────────────────
let NOW = Date.parse("2026-12-04T07:00:00Z");
const realNow = Date.now;
Date.now = () => NOW;
const live = new Map(); let nextId = 1;
const fakeSet = (fn, ms) => { const id = nextId++; live.set(id, { fn, ms: Number(ms) || 0 }); return id; };
const fakeClear = id => { live.delete(id); };
globalThis.setInterval = fakeSet; globalThis.clearInterval = fakeClear;
dom.window.setInterval = fakeSet; dom.window.clearInterval = fakeClear;
/** One tick of every interval with this period, arriving `late` ms late. */
function tick(period = 1000, late = 0) {
  NOW += period + late;
  for (const [id, t] of [...live]) if (t.ms === period && live.has(id)) t.fn();
}
const ticks = (n, period = 1000, late = 0) => { for (let i = 0; i < n; i++) tick(period, late); };
/** The page is shown again after time away. */
function shown() {
  Object.defineProperty(document, "visibilityState", { value: "visible", configurable: true });
  document.dispatchEvent(new dom.window.Event("visibilitychange"));
}

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);
const SC = await import(B + "session-clock.js").catch(() => null);
window.router = router; globalThis.router = router;
router.init();

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 300)}`); }
};
const main = document.getElementById("main-content");
const $ = s => document.querySelector(s);
const txt = el => ((el || main)?.textContent || "").replace(/\s+/g, " ").trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
const click = async s => { const el = typeof s === "string" ? $(s) : s; el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true })); await sleep(30); return !!el; };
const secs = s => { const m = /(\d+):(\d\d)/.exec(s || ""); return m ? +m[1] * 60 + +m[2] : NaN; };
// The morning programme writes "1m 05s" or "45s".
const msecs = s => { const m = /(?:(\d+)m )?(\d+)s/.exec(s || ""); return m ? (+m[1] || 0) * 60 + +m[2] : NaN; };
const show = n => `${router.currentView} | ${txt().slice(0, 160)}`;

function person() {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Sam"); store.set("tier", "personal");
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: new Date().toISOString(), textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  router.history = []; router.currentView = null;
}
async function go(view) { await router.navigate(view); await sleep(60); }
async function fresh(route, seed) {
  // Nothing left running from the last screen (its clock stopped as well).
  for (const id of [...live.keys()]) { SC?.stopClock?.(id); live.delete(id); }
  person(); seed?.(); await go("today"); await go(route);
}
async function tapUntil(target, steps, max = 16) {
  for (let i = 0; i < max && !$(target); i++) {
    const el = steps.map(q => $(q)).find(Boolean);
    if (!el) break;
    await click(el);
  }
  return !!$(target);
}

const PLANK = { id: "plank", name: "Plank", category: "strength", position: "floor", duration: 45, sets: 1, section: "main", role: "main", equipment: [], instructions: ["Hold"], watchOut: ["Sagging"] };
const session = ex => ({ session: { id: "tc", name: "Core", exercises: [ex] }, builtAt: new Date().toISOString(), inputs: {} });

// ── The screens ───────────────────────────────────────────────────────────
// reach(): the real start path, up to the start tap. start(): the tap.
// read(): the seconds on screen. done(): the timer has finished.
// full: the seconds it starts from. late: [ticks, ms late] for B.
// pause/resume: the screen's own controls, where it has them.
const S = [
  { key: "workout", file: "workout.js", what: "Workout player: a held exercise",
    reach: async () => { await fresh("workout", () => store.set("generatedSession", session(PLANK))); return tapUntil("#timer-toggle-btn", ['[data-step-go="capture"]:not([aria-current])', '[data-step-go="do"]:not([aria-current])'], 4); },
    start: () => click("#timer-toggle-btn"), read: () => secs(txt($("#timer-display"))),
    done: () => router.currentView === "workout" && !$("#timer-toggle-btn") || /time.?s up/i.test(txt()),
    full: 45, pause: () => click("#timer-toggle-btn"), resume: () => click("#timer-toggle-btn") },
  { key: "core-hold", file: "core-session.js", what: "Core session: a hold",
    // An exercise with no hold is done and passed by, to the first one with a hold.
    // An exercise with no hold, or a hold under 20 s (too short to pause and
    // tick through), is done and passed by, to the first with a longer hold.
    reach: async () => { await fresh("core-session");
      for (let i = 0; i < 40; i++) {
        if ($("#cs-timer-btn") && secs(txt($("#cs-timer-display"))) >= 20) return true;
        const el = [".cs-focus-card", "[data-mins]", "#cs-start-btn", "#cs-begin-btn", "#cs-watch-btn", "#cs-done-btn", "#cs-next-btn", "#cs-rest-skip-btn"].map(q => $(q)).find(Boolean);
        if (!el) return false; await click(el);
      }
      return false; },
    start: () => click("#cs-timer-btn"), read: () => secs(txt($("#cs-timer-display"))),
    done: () => !!$("#cs-next-btn"), pause: () => click("#cs-timer-btn"), resume: () => click("#cs-timer-btn") },
  { key: "core-rest", file: "core-session.js", what: "Core session: the rest",
    // Carries on from the hold above, in the same session: its end is the note page.
    reach: async () => { if (!$("#cs-next-btn")) { await fresh("core-session"); await tapUntil("#cs-done-btn", [".cs-focus-card", "[data-mins]", "#cs-start-btn", "#cs-begin-btn", "#cs-watch-btn"]); await click("#cs-done-btn"); } return !!$("#cs-next-btn"); },
    start: () => click("#cs-next-btn"), read: () => secs(txt($("#cs-rest-display"))),
    done: () => !$("#cs-rest-display") && !!$("#cs-begin-btn, #cs-timer-btn, #cs-watch-btn") },
  { key: "yoga-hold", file: "yoga-session.js", what: "Yoga: a held pose",
    reach: async () => { await fresh("yoga-session"); return tapUntil("#ys-timer-btn", [".cs-focus-card:not([disabled])", "[data-mins]", "#ys-start-btn"]); },
    start: () => click("#ys-timer-btn"), read: () => secs(txt($("#ys-timer-display"))),
    done: () => /Hold complete/.test(txt($("#ys-timer-btn"))), pause: () => click("#ys-timer-btn"), resume: () => click("#ys-timer-btn") },
  { key: "yoga-rest", file: "yoga-session.js", what: "Yoga: the rest",
    // Carries on from the held pose above, in the same session.
    reach: async () => { if (!$("#ys-next-btn")) { await fresh("yoga-session"); await tapUntil("#ys-next-btn", [".cs-focus-card:not([disabled])", "[data-mins]", "#ys-start-btn"]); } return !!$("#ys-next-btn"); },
    start: () => click("#ys-next-btn"), read: () => secs(txt($("#ys-rest-display"))),
    done: () => !$("#ys-rest-display") && !!$("#ys-timer-btn, #ys-next-btn") },
  { key: "prescribed", file: "prescribed-session.js", what: "My exercises: a timed exercise",
    reach: async () => { await fresh("prescribed-session", () => { store.set("prescribedExercises", [{ id: "p0", exerciseId: "plank", name: "Plank", sets: 1, reps: "45 seconds", group: "Mine", completedToday: false }]); store.set("myExercisesGroup", "Mine"); }); await click("#ps-start-btn"); return !!$("#ps-timer-btn"); },
    start: () => click("#ps-timer-btn"), read: () => secs(txt($("#ps-timer-display"))),
    done: () => !!$(".ps-timer--done"), full: 45, pause: () => click("#ps-timer-btn"), resume: () => click("#ps-timer-btn") },
  { key: "gym", file: "gym-programme.js", what: "Gym session: a held exercise",
    reach: async () => { await fresh("gym-programme", () => { store.set("generatedSession", session(PLANK)); store.set("usingGeneratedSession", true); }); return tapUntil("#gp-timer-btn", ["#gp-begin-btn", "#gp-watch-btn"]); },
    start: () => click("#gp-timer-btn"), read: () => secs(txt($("#gp-timer-display"))),
    done: () => !!$("#gp-next-btn"), full: 45, pause: () => click("#gp-timer-btn"), resume: () => click("#gp-timer-btn") },
  { key: "morning", file: "morning-session.js", what: "Morning programme: a timed exercise",
    reach: async () => { await fresh("morning-session"); await click("[data-slot]"); await click("#ms-start-btn"); await click("#ms-begin-btn"); return tapUntil("#ms-timer-btn", ["#ms-next-btn"], 14); },
    start: () => click("#ms-timer-btn"), read: () => msecs(txt($("#ms-timer-display"))),
    done: () => /Done/.test(txt($("#ms-timer-display"))), pause: () => click("#ms-timer-btn"), resume: () => click("#ms-timer-btn") },
  { key: "quiet-breathing", file: "quiet-session.js", what: "Something quieter: box breathing (6 rounds of 16 s)",
    reach: async () => { await fresh("quiet-session"); await click('[data-mode="breathing"]'); return !!$('[data-breathing-id="box"]'); },
    start: () => click('[data-breathing-id="box"]'),
    // The breath on screen, as seconds into the practice: rounds done, the phase, and its seconds left.
    read: () => { const r = /Round (\d+) of 6/.exec(txt()); const ph = ["in", "Hold", "out"]; const label = txt($("#quiet-phase-label")); const left = +txt($("#quiet-timer-seconds"));
      const dots = [...document.querySelectorAll(".quiet-phase-dot")]; const i = dots.findIndex(d => d.classList.contains("active"));
      return r ? 96 - ((+r[1] - 1) * 16 + i * 4 + (4 - left)) : NaN; },
    done: () => /complete|well done|finished/i.test(txt()) && !$("#quiet-timer-seconds"), full: 96 },
  { key: "mindful", file: "quiet-session.js", what: "Something quieter: mindful awareness, 5 minutes",
    reach: async () => { await fresh("quiet-session"); for (let i = 0; i < 3 && !$('[data-mode="mindful"]'); i++) await click("#quiet-back-btn"); await click('[data-mode="mindful"]'); await click('.quiet-duration-btn[data-duration="5"]'); return !!$("#quiet-mindful-start-btn"); },
    start: () => click("#quiet-mindful-start-btn"), read: () => secs(txt($("#quiet-mindful-time"))),
    done: () => /Session complete/.test(txt()) && !$("#quiet-mindful-time"), full: 300,
    pause: async () => { await click("#quiet-mindful-stop-btn"); }, resume: async () => { await click("#sg-stay-btn"); } },
  { key: "breathing", file: "breathing-session.js", what: "Breathing: box, 10 minutes",
    reach: async () => { await fresh("breathing-session"); await click('[data-type="box"]'); return !!$('[data-mins="10"]'); },
    start: () => click('[data-mins="10"]'), read: () => secs(txt($("#bs-time-remaining"))),
    done: () => /Breathing done/.test(txt()) && !$("#bs-time-remaining"), full: 600 },
  { key: "in-step", file: "in-step.js", what: "In Step: Hold still (45 s, a quarter-second ring)",
    reach: async () => { await fresh("in-step"); await click(".instep-next"); await click("#is-next"); return !!$("#is-hold-go"); },
    start: () => click("#is-hold-go"), read: () => +txt($("#is-left")),
    done: () => !!$("#is-hold-end #is-next"), full: 45, period: 250 },
  { key: "walk", file: "walk-session.js", what: "Walk: 20 minutes",
    reach: async () => { await fresh("walk-session"); await click('[data-type="gentle"]'); await click('[data-mins="20"]'); return !!$("#ws-start-btn"); },
    start: () => click("#ws-start-btn"), read: () => secs(txt($("#ws-timer-display"))),
    done: () => /Walk done/.test(txt()), full: 1200,
    pause: () => click("#ws-pause-btn"), resume: () => click("#ws-pause-btn") },
  { key: "cycle", file: "cycle-session.js", what: "Cycle: 20 minutes",
    reach: async () => { await fresh("cycle-session"); await click("[data-ride]"); await click("[data-session-type]"); await click('[data-mins="20"]'); await click("#cs-start-ride-btn"); return !!$("#cs-start-btn"); },
    start: () => click("#cs-start-btn"), read: () => secs(txt($("#cy-timer-display"))),
    done: () => router.currentView === "cycle-session" && !$("#cy-timer-display"), full: 1200,
    pause: () => click("#cs-pause-btn"), resume: () => click("#cs-pause-btn") },
  { key: "swim", file: "swim-session.js", what: "Swim: 20 minutes",
    reach: async () => { await fresh("swim-session"); await click("[data-stroke]"); await click("[data-session-type]"); await click('[data-mins="20"]'); await click("#ss-start-swim-btn"); return !!$("#ss-start-btn"); },
    start: () => click("#ss-start-btn"), read: () => secs(txt($("#ss-timer-display"))),
    done: () => router.currentView === "swim-session" && !$("#ss-timer-display"), full: 1200,
    pause: () => click("#ss-pause-btn"), resume: () => click("#ss-pause-btn") },
];

const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null;
console.log("\nN0 TIMER-CLOCK - timers keep true time, in the background too\n");

// Ticks for B: the spec's 300 ticks 10 ms late where the timer outlasts
// them; for a shorter timer, fewer ticks later, so the drift is 2.5 s.
function lateFor(fullSecs, P) {
  if (fullSecs * 1000 > 300 * (P + 10) + 5000) return [300, 10];
  const n = Math.max(2, Math.floor(fullSecs * 1000 / P / 3));
  return [n, Math.ceil(2500 / n)];
}

for (const s of S) {
  if (ONLY && !ONLY.includes(s.key)) continue;
  const P = s.period || 1000, step = P / 1000;
  console.log(`\n${s.key} (${s.file}) - ${s.what}`);

  // ── fixture ──
  let reached = false;
  try { reached = await s.reach(); } catch (e) { ok(`${s.key} pc0. reached without throwing`, false, e.stack?.split("\n").slice(0, 2).join(" | ")); }
  ok(`${s.key} pc1. the start is on screen`, reached, show());
  if (!reached) continue;
  await s.start(); await sleep(10);
  const full = s.read();
  ok(`${s.key} pc2. started: the timer is on screen at its full time${s.full ? ` (${s.full} s)` : ""}`, Number.isFinite(full) && full > 0 && (!s.full || full === s.full), `${full} | ${show()}`);
  ok(`${s.key} pc3. a timer is running`, [...live.values()].some(t => t.ms === P), [...live.values()].map(t => t.ms).join(","));
  if (!Number.isFinite(full)) continue;

  // True time, as a model: what is left, from the last start or carry-on.
  let base = full, since = NOW, running = true;
  const truth = () => running ? Math.max(0, base - Math.floor((NOW - since) / P) * step) : base;
  const shows = v => s.period ? Math.ceil(v) : v;

  // ── C. pause keeps the seconds left ──
  if (s.pause) {
    ticks(5, P); await sleep(10);
    await s.pause(); await sleep(10); base = truth(); running = false;
    NOW += 60000; shown(); await sleep(10);
    const held = s.read();
    ok(`${s.key} C1. paused: a minute away is not counted (${shows(base)} s)`, held === shows(base), `${held} | ${show()}`);
    await s.resume(); await sleep(10); since = NOW; running = true;
    NOW += 3000; shown(); await sleep(10);
    const after = s.read();
    ok(`${s.key} C2. carried on: three seconds later, true time again (${shows(truth())} s)`, after === shows(truth()), `${after} | ${show()}`);
  }

  // ── B. late ticks ──
  {
    const [n, late] = lateFor(truth(), P);
    const before = truth();
    ticks(n, P, late); await sleep(10);
    const want = shows(truth()), got = s.read();
    ok(`${s.key} B1. ${n} ticks, each ${late} ms late: reads true to the second (${want} s; counting ticks gives ${shows(Math.max(0, before - n * step))})`, got === want, `${got} | ${show()}`);
  }

  // ── A. a frozen page ──
  {
    NOW += 300000; shown(); await sleep(20);
    const want = truth(), got = s.read();
    if (want > 0) {
      ok(`${s.key} A1. after 300 s with no ticks, coming back shows the true time left (${shows(want)} s)`, got === shows(want), `${got} | ${show()}`);
    } else {
      ok(`${s.key} A1. after 300 s with no ticks, coming back shows 0:00 or has finished`, s.done() || got === 0, `${got} | ${show()}`);
      let k = 0; while (!s.done() && k < 2) { tick(P); k++; await sleep(10); }
      ok(`${s.key} A2. and it finishes (within one more tick)`, s.done(), `${k} ticks | ${show()}`);
    }
  }
}

// ── the clock itself ──
console.log("\nthe clock itself (js/session-clock.js)");
{
  const fs = await import("node:fs");
  const src = fs.readFileSync(new URL("../js/session-clock.js", import.meta.url), "utf8");
  ok("K1. it reads Date.now and listens for the page being shown again", /Date\.now\(\)/.test(src) && /visibilitychange/.test(src));
  const views = ["workout", "core-session", "yoga-session", "prescribed-session", "gym-programme", "morning-session", "quiet-session", "breathing-session", "in-step", "walk-session", "cycle-session", "swim-session"];
  const counting = views.filter(v => {
    const t = fs.readFileSync(new URL(`../js/views/${v}.js`, import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    return /(timeRemaining|timerRemaining|restRemaining|elapsed|mindfulElapsed)\s*(--|\+\+)/.test(t) || /left\s*=\s*Math\.max\(0,\s*left\s*-/.test(t);
  });
  ok("K2. no timer screen counts by ticks any more", counting.length === 0, counting.join(", "));
}

Date.now = realNow;
console.log("");
if (fails) { console.log(`TIMER-CLOCK: ${fails} FAILED, ${passes} passed`); process.exit(1); }
console.log(`TIMER-CLOCK: all ${passes} assertions pass\n`);
process.exit(0);
