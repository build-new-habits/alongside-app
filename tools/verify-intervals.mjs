/**
 * tools/verify-intervals.mjs
 * 17 Dec 2026 v1
 *
 * N10 INTERVALS (N9 Q4; Graeme, 17 Dec: "A - I think so"). "30s hard, 60s
 * easy, repeat" over an 8-minute finisher is played as intervals.
 *   1  The reader (data/intervals.js): reads it only when sure.
 *   2  Schema v1.149: `intervals` on an entry, cleaned on load; kept by
 *      Delete my health answers, which takes the notes.
 *   3  Add a plan you already have, with health answers a no: the finishers
 *      come in with intervals and without their notes.
 *   4  My exercises' player: the part and its time left under the timer,
 *      and at a change, the next part, a buzz and one spoken line. Driven
 *      through the real screen, with the clock moved on.
 * Red on alongside-v793 (no data/intervals.js).
 */
import { agreed } from "./agreed.mjs";
import { readFileSync } from "node:fs";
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
let buzzes = [];
navigator.vibrate = p => { buzzes.push(p); return true; };

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 400)}`); }
};

const B = new URL("../js/", import.meta.url).href;
let IV;
try { IV = await import(B + "data/intervals.js"); } catch (e) { ok("0. data/intervals.js exists", false, e.message); console.log(`\n${passes} passed, ${fails} failed`); process.exit(1); }
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
globalThis.window.router = router;
Object.defineProperty(globalThis, "router", { value: router, configurable: true, writable: true });
const gate = await import(B + "safety-gate.js");
const HC = await import(B + "data/health-consent.js");

const wait = ms => new Promise(r => setTimeout(r, ms));
const main = document.getElementById("main-content");
const $ = s => main.querySelector(s), $$ = s => [...main.querySelectorAll(s)];
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const click = async (el, ms = 60) => { el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true })); await wait(ms); };
const change = async (el, value) => {
  if (!el) return;
  if (el.type === "checkbox" || el.type === "radio") el.checked = value; else el.value = value;
  el.dispatchEvent(new dom.window.Event(el.type === "checkbox" || el.type === "radio" ? "change" : "input", { bubbles: true }));
  await wait(10);
};
function fixture(extra = {}) {
  localStorage.clear(); store.init(); agreed(store);
  gate.endGateSession();
  store.set("onboardingComplete", true); store.set("name", "Graeme"); store.set("tier", "personal");
  store.set("conditions", []); store.set("conditionPainScores", {});
  for (let i = 0; i < 5; i++) gate.recordAcknowledgement("fixture");
  gate.endGateSession();
  for (const [k, v] of Object.entries(extra)) store.set(k, v);
  router.history = []; router.currentView = null;
}

// ── 1 ──────────────────────────────────────────────────────────────────
console.log("\nTEST 1 - the reader reads intervals only when sure");
const fin = IV.readIntervals("finisher: 30s hard, 60s easy, repeat");
ok("1a. \"finisher: 30s hard, 60s easy, repeat\": 30 hard, 60 easy", JSON.stringify(fin) === JSON.stringify([{ secs: 30, word: "hard" }, { secs: 60, word: "easy" }]), JSON.stringify(fin));
ok("1b. \"1 min fast, 2 minutes recovery x 6\": 60 fast, 120 recover", JSON.stringify(IV.readIntervals("1 min fast, 2 minutes recovery x 6")) === JSON.stringify([{ secs: 60, word: "fast" }, { secs: 120, word: "recover" }]));
for (const n of ["hold 8 seconds, back stays flat", "30s hard", "30s hard, 60s easy", "warm up, you can still talk", "30s hard, 30s hard, repeat", "5 to 8 percent incline, brisk enough to sweat"])
  ok(`1c. not intervals: "${n}"`, IV.readIntervals(n) === null);
ok("1d. sanitize: a word not in the list, or out of range, is nothing", IV.sanitizeIntervals([{ secs: 30, word: "hard" }, { secs: 60, word: "chill" }]) === null && IV.sanitizeIntervals([{ secs: 2, word: "hard" }, { secs: 60, word: "easy" }]) === null && IV.sanitizeIntervals([{ secs: 30, word: "hard" }]) === null);
ok("1e. where the count is: 31 seconds in is easy, 59 left; 95 seconds in is hard again, 25 left",
  JSON.stringify(IV.intervalAt(fin, 31)) === JSON.stringify({ index: 1, word: "easy", left: 59 }) && JSON.stringify(IV.intervalAt(fin, 95)) === JSON.stringify({ index: 0, word: "hard", left: 25 }));
ok("1f. in words", IV.intervalsLine(fin) === "30 seconds hard, then 1 minute easy, over and over.", IV.intervalsLine(fin));

// ── 2 ──────────────────────────────────────────────────────────────────
console.log("\nTEST 2 - Schema v1.149: kept when sound, and not a health answer");
const good = { id: "a", name: "Bike", sets: 1, reps: "480 seconds", notes: "finisher", intervals: [{ secs: 30, word: "hard" }, { secs: 60, word: "easy" }] };
const bad = { id: "b", name: "Row", sets: 1, reps: "300 seconds", intervals: [{ secs: 30, word: "nope" }, { secs: 60, word: "easy" }] };
localStorage.clear(); store.init();
localStorage.setItem(store.STORAGE_KEY, JSON.stringify({ ...store.data, prescribedExercises: [good, bad] }));
store.init();
const px = store.get("prescribedExercises");
ok("2a. sound intervals kept on load", JSON.stringify(px[0].intervals) === JSON.stringify(good.intervals), JSON.stringify(px[0]));
ok("2b. unsound ones dropped, the entry kept", px[1] && !("intervals" in px[1]) && px[1].name === "Row", JSON.stringify(px[1]));
store.deleteHealthAnswers();
const after = store.get("prescribedExercises")[0];
ok("2c. Delete my health answers takes the note and leaves the intervals", !after.notes && JSON.stringify(after.intervals) === JSON.stringify(good.intervals), JSON.stringify(after));
const schema = readFileSync(new URL("../docs/Schema.md", import.meta.url), "utf8");
ok("2d. Schema.md v1.149 describes intervals", /\*\*v1\.149, \d\d \w{3} \d{4} — N10 INTERVALS/.test(schema) && /\*\*`intervals`\*\*/.test(schema));

// ── 3 ──────────────────────────────────────────────────────────────────
console.log("\nTEST 3 - a pasted plan, with health answers a no");
const PLAN = readFileSync(new URL("./fixtures/n9-physio-plan.txt", import.meta.url), "utf8");
fixture();
HC.declineHealthConsent();
main.innerHTML = ""; await router.navigate("plan-import"); await wait(60);
await change($("#pi-text"), PLAN);
await click($("#pi-read"));
await click($("#pi-add"), 120);
const all = store.get("prescribedExercises") || [];
const bikeA = all.find(e => e.group === "Session A" && /Bike/.test(e.name));
const crossB = all.find(e => e.group === "Session B" && /Cross Trainer/.test(e.name) && e.reps === "480 seconds");
ok("3pc. control: the plan was added, 55 exercises", all.length === 55, String(all.length));
ok("3a. Session A's bike finisher: 30s hard, 60s easy, and no note", !!bikeA && JSON.stringify(bikeA.intervals) === JSON.stringify(fin) && !bikeA.notes, JSON.stringify(bikeA));
ok("3b. Session B's cross trainer finisher: the same", !!crossB && JSON.stringify(crossB.intervals) === JSON.stringify(fin), JSON.stringify(crossB));
ok("3c. nothing else has intervals", all.filter(e => e.intervals).length === 2, all.filter(e => e.intervals).map(e => e.group + ": " + e.name).join(", "));

// ── 4 ──────────────────────────────────────────────────────────────────
console.log("\nTEST 4 - the player counts the parts");
fixture({ prescribedExercises: [{ id: "px-bike", exerciseId: null, name: "Stationary Bike Easy Spin", sets: 1, reps: "480 seconds", group: "Session A", intervals: fin }], myExercisesGroup: "Session A" });
main.innerHTML = ""; await router.navigate("prescribed-session"); await wait(80);
const ack = $("input[type=checkbox]"); if (ack && !ack.checked) await change(ack, true);
const go = [...$$("button")].find(x => /Start the session|^Start$/.test(txt(x))); if (go) await click(go, 120);
ok("4pc. control: the bike is on screen with its timer", /Stationary Bike Easy Spin/.test(txt(main)) && !!$("#ps-timer-btn"), txt(main).slice(0, 300));
ok("4a. before starting: Hard, 0:30, and the plan in words", txt($("#ps-int-word")) === "Hard" && txt($("#ps-int-left")) === "0:30" && /30 seconds hard, then 1 minute easy, over and over\./.test(txt(main)), txt($(".ps-interval")));
const realNow = Date.now; let shift = 0; Date.now = () => realNow() + shift;
await click($("#ps-timer-btn"), 50);
buzzes = [];
shift = 31000; await wait(1150);
ok("4b. 31 seconds in: Easy", txt($("#ps-int-word")) === "Easy", txt($(".ps-interval")));
ok("4c. with about a minute left of it", /^0:(5\d|60)$/.test(txt($("#ps-int-left"))), txt($("#ps-int-left")));
ok("4d. the change was buzzed once and said once", buzzes.length === 1 && /^Now easy, 0:\d\d\.$/.test(txt($("#ps-int-status"))), JSON.stringify(buzzes) + " " + txt($("#ps-int-status")));
ok("4e. the whole timer still counts the 8 minutes", /^7:2\d$/.test(txt($("#ps-timer-display"))), txt($("#ps-timer-display")));
shift = 95000; await wait(1150);
ok("4f. 95 seconds in: Hard again", txt($("#ps-int-word")) === "Hard" && buzzes.length === 2, txt($(".ps-interval")) + " " + buzzes.length);
Date.now = realNow;
await click($("#ps-timer-btn"), 30);
fixture({ prescribedExercises: [{ id: "px-plank", exerciseId: null, name: "Side Plank", sets: 2, reps: "20 seconds", notes: "hold 8 seconds, back stays flat" }] });
main.innerHTML = ""; await router.navigate("prescribed-session"); await wait(80);
const go2 = [...$$("button")].find(x => /Start the session|^Start$/.test(txt(x))); if (go2) await click(go2, 120);
ok("4g. a timed move without intervals: no interval line", !!$("#ps-timer-btn") && !$(".ps-interval"));

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
