/**
 * tools/verify-day-list.mjs
 * 17 Dec 2026 v1
 *
 * N11 DAY-PLUS-LIST (N9 Q5; Graeme, 17 Dec: "A"). A day in Your week holds
 * what the day is and, as well, one list of My exercises.
 *   1  Schema v1.150: weekShape.lists, cleaned on load.
 *   2  Your week's day screen: And a list from My exercises, saved with the
 *      day; the day's row says "And <list>"; None takes it off.
 *   3  Home: that day, the list comes first in Little and often, "In your
 *      week today", On Home or not; another day, not at all.
 * Red on alongside-v793 (weekShape.lists dropped; no list choice).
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

const WM = await import(B + "data/week-shape-model.js");
const LAO = await import(B + "data/little-and-often.js");
const KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const todayKey = KEYS[new Date().getDay()];
const otherKey = KEYS[(new Date().getDay() + 2) % 7];
const ex = (id, group) => ({ id, name: `Move ${id}`, sets: 1, reps: "8", group });
const LISTS = [ex("1", "Daily Hips and Back"), ex("2", "Daily Hips and Back"), ex("3", "Session A"), ex("4", "Coffee Snack")];
const T = (id, name) => ({ id, name, mix: [{ focus: "full", level: 2 }], intensity: "steady", mins: 45, place: "gym" });
const WEEK = () => WM.sanitizeWeekShape({ templates: { "t-a": T("t-a", "Upper day") }, days: { mon: "t-a", tue: "rest", wed: "t-a", thu: "rest", fri: "t-a", sat: "rest", sun: "rest" }, setAt: "2026-12-14" });

console.log("\nTEST 1 - Schema v1.150: weekShape.lists");
const w1 = WM.sanitizeWeekShape({ ...WEEK(), lists: { mon: "Daily Hips and Back", tue: "", xyz: "Coffee Snack", wed: "x".repeat(41), fri: 7 } });
ok("1a. a day's list is kept", w1.lists.mon === "Daily Hips and Back", JSON.stringify(w1.lists));
ok("1b. an empty, too long, wrong-type or unknown-day one is dropped", JSON.stringify(w1.lists) === JSON.stringify({ mon: "Daily Hips and Back" }), JSON.stringify(w1.lists));
localStorage.clear(); store.init();
localStorage.setItem(store.STORAGE_KEY, JSON.stringify({ ...store.data, weekShape: { ...WEEK(), lists: { mon: "Daily Hips and Back" } } }));
store.init();
ok("1c. kept through a load", (store.get("weekShape").lists || {}).mon === "Daily Hips and Back", JSON.stringify(store.get("weekShape")));
const schema = readFileSync(new URL("../docs/Schema.md", import.meta.url), "utf8");
ok("1d. Schema.md v1.150 describes it", /v1\.150/.test(schema) && /\*\*`lists`\*\*/.test(schema));

console.log("\nTEST 2 - Your week: a day and a list");
fixture({ prescribedExercises: LISTS, weekShape: WEEK() });
main.innerHTML = ""; await router.navigate("your-week"); await wait(60);
await click($(`[data-day="${todayKey}"]`));
ok("2pc. control: the day's screen, And a list from My exercises", /And a list from My exercises/.test(txt(main)), txt(main).slice(0, 300));
ok("2a. None chosen to start, and each list offered", $('[data-day-list=""]')?.getAttribute("aria-pressed") === "true" && ["Daily Hips and Back", "Session A", "Coffee Snack"].every(g => !!$$("[data-day-list]").find(b => b.dataset.dayList === g)));
await click($$("[data-day-list]").find(b => b.dataset.dayList === "Daily Hips and Back"));
ok("2b. chosen, pressed", $$("[data-day-list]").find(b => b.dataset.dayList === "Daily Hips and Back")?.getAttribute("aria-pressed") === "true");
ok("2c. nothing stored before Save", !((store.get("weekShape") || {}).lists || {})[todayKey]);
await click($("#yw-save"));
ok("2d. saved with the day", ((store.get("weekShape") || {}).lists || {})[todayKey] === "Daily Hips and Back", JSON.stringify(store.get("weekShape").lists));
const row = $(`[data-day="${todayKey}"]`);
ok("2e. the day's row says And Daily Hips and Back", /And Daily Hips and Back/.test(txt(row)), txt(row));
ok("2f. what the day is, unchanged", store.get("weekShape").days[todayKey] === WEEK().days[todayKey]);
await click($(`[data-day="${todayKey}"]`));
await click($('[data-day-list=""]'));
await click($("#yw-save"));
ok("2g. None takes it off", !((store.get("weekShape") || {}).lists || {})[todayKey]);

console.log("\nTEST 3 - Home on the day");
fixture({ prescribedExercises: LISTS, weekShape: { ...WEEK(), lists: { [todayKey]: "Daily Hips and Back", [otherKey]: "Coffee Snack" } }, myExercisesOnHome: { "Session A": "any" } });
const items = LAO.homeItems();
ok("3a. today's list first, In your week today", items[0]?.group === "Daily Hips and Back" && LAO.homeItemLine(items[0]) === "2 exercises \u00b7 In your week today", JSON.stringify(items[0]));
ok("3b. On Home lists still there", items.some(i => i.group === "Session A"));
ok("3c. another day's list is not", !items.some(i => i.group === "Coffee Snack"));
main.innerHTML = ""; await router.navigate("today"); await wait(120);
const home = txt(main);
ok("3d. Home shows it", /Daily Hips and Back/.test(home) && /In your week today/.test(home), home.slice(0, 400));
fixture({ prescribedExercises: LISTS, weekShape: { ...WEEK(), lists: { [todayKey]: "Gone list" } } });
ok("3e. a list no longer in My exercises is passed over", !LAO.homeItems().some(i => i.group === "Gone list"));

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
