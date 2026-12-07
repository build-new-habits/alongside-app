/**
 * tools/verify-trial-restore.mjs
 * 07 Dec 2026 v1
 *
 * N3d TRIAL-RESTORE (found 6 Dec by N3a's independent check, on
 * alongside-v772). planTrial is not in store.getDefaults(), so Restore from
 * a file (data/restore.js applyRestore, the function Settings' and getting
 * started's Restore call) dropped this phone's trial while keeping its tier:
 * with a trial running, the tier stayed `personal` and planTrial became {},
 * so checkTrial never ended it and the Plan stayed on for good; and a phone
 * whose trial had ended could start another.
 *
 *   1  Restore with a trial running: the trial is still this phone's, and
 *      on the first open on its end day it ends, back to Free.
 *   2  Restore after a trial ended: no second trial on this phone.
 *   3  The file's trial never comes across (a trial is this phone's, like
 *      the Plan): neither to start one nor to clear one.
 *   4  Reset all data still clears the trial, as Terms v13 and Privacy
 *      Policy v16 say ("once per phone (Reset all data clears this)").
 *   5  The screens call this applyRestore (the path tested is the path used).
 *
 * Every fixture is built with the app's own writers (startTrial, endTrial)
 * and the app's own download file (data/export-file.js exportText), and
 * each test first checks the fixture reached the state it names.
 *
 * Red on alongside-v772.
 */
import { agreed } from "./agreed.mjs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");
const dom = new JSDOM('<!doctype html><div id="app"><div id="main-content"></div><nav id="bottom-nav"></nav></div><div id="sr-announcer"></div>', { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "Blob"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
for (const [k, v] of [["requestAnimationFrame", cb => setTimeout(() => cb(Date.now()), 0)], ["cancelAnimationFrame", id => clearTimeout(id)]]) {
  dom.window[k] = v; Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
}
globalThis.history = dom.window.history; globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s).replace(/"/g, '\\"') };
globalThis.fetch = async () => ({ ok: false });

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const T = await import(B + "data/plan-trial.js");
const R = await import(B + "data/restore.js");
const { exportText } = await import(B + "data/export-file.js");
const fs = await import("node:fs");
const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 300)}`); }
};
async function block(name, fn) { try { await fn(); } catch (e) { ok(`${name}: ran without throwing`, false, e.stack?.split("\n").slice(0, 3).join(" | ")); } }
const at = (y, m, d, h = 9) => new Date(y, m - 1, d, h);
const pt = () => JSON.stringify(store.get("planTrial") || {});

/** An adult on Free, agreed, with one session, as the app would have them. */
function person() {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Sam"); store.set("tier", "free");
  store.set("consent", { ...(store.get("consent") || {}), ageConfirmed: true, ageGroup: "adult" });
  store.set("checkinHistory", {}); store.set("conditionPainScores", {});
}
/** The download file this phone would save now (Settings › Download your data). */
const fileNow = () => exportText();
/** Restore from a file as the screens do, then the app opens again. */
function restoreAndReopen(text) {
  const r = R.readRestoreFile(text);
  if (!r.ok) throw new Error("fixture file refused: " + r.reason);
  R.applyRestore(r.data);
  store.init();
}

await block("TEST 1", async () => {
  console.log("\nTEST 1 - Restore with a trial running: it still ends on its day");
  person();
  const before = fileNow();                       // a file saved before the trial (no trial in it)
  ok("1pc. the fixture file holds no trial", !JSON.parse(before).store.planTrial?.startedAt);
  ok("1pc2. the trial starts (27 Nov, ends 11 Dec)", T.startTrial(at(2026, 11, 27)) === true && T.trialActive() && store.get("tier") === "personal", pt());
  restoreAndReopen(before);
  ok("1a. after Restore the trial is still this phone's (started, ends 11 Dec)", T.trialActive() && T.trialEndsOn() === "2026-12-11", pt());
  ok("1b. and the Plan stays on until then", store.get("tier") === "personal");
  ok("1c. the day before the end, it is still on", T.checkTrial(at(2026, 12, 10)) === false && store.get("tier") === "personal");
  ok("1d. on the first open on its end day it ends, back to Free", T.checkTrial(at(2026, 12, 11)) === true && store.get("tier") === "free" && T.trialEnded(), pt());
  ok("1e. and no second trial follows", T.canStartTrial() === false && T.startTrial(at(2026, 12, 12)) === false && store.get("tier") === "free");
});

await block("TEST 2", async () => {
  console.log("\nTEST 2 - Restore after the trial ended: no second trial");
  person();
  const before = fileNow();
  T.startTrial(at(2026, 11, 1)); T.checkTrial(at(2026, 11, 15));
  ok("2pc. the fixture: the trial ran and ended, on Free", T.trialEnded() && store.get("tier") === "free" && T.canStartTrial() === false, pt());
  restoreAndReopen(before);
  ok("2a. after Restore the ended trial is still recorded", T.trialEnded() && T.trial().endedHow === "ended", pt());
  ok("2b. Try the Plan is not offered again", T.canStartTrial() === false);
  ok("2c. and starting one is refused, Free stays", T.startTrial(at(2026, 12, 7)) === false && store.get("tier") === "free");
  person();
  T.startTrial(at(2026, 11, 20)); T.endTrial(at(2026, 11, 22), "stopped");
  const stoppedFile = fileNow();
  restoreAndReopen(stoppedFile);
  ok("2d. a trial stopped early (Go back to Free now) is kept too", T.trial().endedHow === "stopped" && T.canStartTrial() === false, pt());
});

await block("TEST 3", async () => {
  console.log("\nTEST 3 - The file's trial never comes across");
  // A file from a phone with a trial running, restored on a phone whose trial ended.
  person();
  T.startTrial(at(2026, 12, 5));
  const withTrial = JSON.parse(fileNow());
  ok("3pc. the fixture file holds a running trial", !!withTrial.store.planTrial?.startedAt && !withTrial.store.planTrial.endedAt);
  person();
  T.startTrial(at(2026, 11, 1)); T.checkTrial(at(2026, 11, 15));
  const ended = pt();
  restoreAndReopen(JSON.stringify(withTrial));
  ok("3a. the file cannot start a trial here: this phone's ended one stays", pt() === ended, pt());
  ok("3b. and the phone stays on Free", store.get("tier") === "free");
  // A file with an ended trial, restored on a phone that never had one.
  person();
  T.startTrial(at(2026, 11, 1)); T.checkTrial(at(2026, 11, 15));
  const endedFile = JSON.parse(fileNow());
  ok("3pc2. the fixture file holds an ended trial", !!endedFile.store.planTrial?.endedAt);
  person();
  restoreAndReopen(JSON.stringify(endedFile));
  ok("3c. this phone's own (none) is kept: a file is not this phone's trial", pt() === "{}" && T.canStartTrial() === true, pt());
});

await block("TEST 4", async () => {
  console.log("\nTEST 4 - Reset all data still clears the trial (Terms v13)");
  person();
  T.startTrial(at(2026, 11, 1)); T.checkTrial(at(2026, 11, 15));
  ok("4pc. the fixture: an ended trial", T.trialEnded());
  store.resetEverything(); store.init(); agreed(store);
  store.set("consent", { ...(store.get("consent") || {}), ageConfirmed: true, ageGroup: "adult" });
  ok("4a. after Reset all data the trial is gone, on Free", pt() === "{}" && store.get("tier") === "free", pt());
  ok("4b. and Try the Plan can be offered again, as Terms v13 says", T.canStartTrial() === true);
});

await block("TEST 5", async () => {
  console.log("\nTEST 5 - The path tested is the path used");
  const flow = read("js/views/restore-flow.js");
  ok("5a. restore-flow.js (Settings and getting started) restores through applyRestore", /import\s*\{[^}]*applyRestore[^}]*\}\s*from\s*["']\.\.\/data\/restore\.js["']/.test(flow) && /applyRestore\(\s*read\.data\s*\)/.test(flow));
  ok("5b. app.js checks the trial on every open, after the store loads", /store\.init\(\);\s*checkTrial\(\);/.test(read("js/app.js")));
});

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
