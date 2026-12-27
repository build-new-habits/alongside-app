/**
 * tools/verify-plan-into-week.mjs
 * 27 Dec 2026 v2
 *
 * v2 - MANY-A-DAY (27 Dec): a day goes to any number of lists (2f was the
 *   fault: Monday was taken off Session A), a day keeps what it has (3c, 3e),
 *   and a list called Daily starts on every day. More in verify-many-a-day.
 *
 * 18 Dec 2026 v1
 *
 * N12 PLAN-INTO-WEEK (N9 Q3; mock-up 17 Dec; Graeme, 18 Dec: "Like the mock
 * up", and yes to offering it for any plan with 2 or more lists not On
 * Home). Driven through the real screens with the plan Graeme pasted.
 *   1  Added to My exercises: Your plan has 8 lists, Choose their days; one
 *      list only: Put them into your week, as before.
 *   2  Which days?, no week yet: one row a list; a day goes to one list;
 *      Put them in my week makes the week (others rest); Your week says what
 *      went where.
 *   3  With a week: a planned day says what it is and what choosing it
 *      replaces; Not now changes nothing.
 * Red on alongside-v795 (no Choose their days).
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

const PLAN = readFileSync(new URL("./fixtures/n9-physio-plan.txt", import.meta.url), "utf8");
async function addPlan(text) {
  main.innerHTML = ""; await router.navigate("plan-import"); await wait(60);
  await change($("#pi-text"), text); await click($("#pi-read")); await click($("#pi-add"), 120);
}
const btnText = re => $$("button").find(b => re.test(txt(b)));
const day = (d, g) => $$("[data-pick-day]").find(b => b.dataset.pickDay === d && b.dataset.pickList === g);

console.log("\nTEST 1 - the offer");
fixture();
await addPlan(PLAN);
ok("1pc. control: Added to My exercises", /Added to My exercises/.test(txt(main)));
ok("1a. Your plan has 8 lists, with their names", /Your plan has 8 lists/.test(txt(main)) && /Session A, Session B, Session C and Home Session/.test(txt(main)), txt(main).slice(0, 400));
ok("1b. Choose their days is the main button (and the guide's step)", btnText(/^Choose their days$/)?.classList.contains("btn-primary") && btnText(/^Choose their days$/)?.dataset.guideTarget === "into-week");
ok("1c. and Put them into your week isn't there too", !btnText(/^Put them into your week$/));
fixture();
await addPlan("Day: Only list\nGlute Bridge | 2 x 12 | \nBird Dog | 2 x 6 each side |");
ok("1d. one list: Put them into your week, as before", !!btnText(/^Put them into your week$/) && !btnText(/^Choose their days$/), txt(main).slice(0, 300));
fixture({ myExercisesOnHome: {} });
await addPlan("Day: Morning\nOn Home: mornings\nCat-Cow Stretch | 1 x 8 |\n\nDay: Session A\nGlute Bridge | 2 x 12 |");
ok("1e. a list On Home isn't counted: one left, no offer", !btnText(/^Choose their days$/), txt(main).slice(0, 300));

console.log("\nTEST 2 - Which days?, with no week yet");
fixture();
await addPlan(PLAN);
await click(btnText(/^Choose their days$/));
ok("2pc. control: Which days?", /Which days\?/.test(txt($("h1"))));
ok("2a. no week: it says so: chosen where the plan said, empty days are rest", /The days your plan gave are chosen\. Tap the rest\. A day can have more than one\. Days you leave empty are rest\./.test(txt(main)), txt(main).slice(0, 300));
ok("2b. one labelled row of seven days a list", $$('[role="group"]').length === 8 && $$('[role="group"]').every(s => s.querySelectorAll("[data-pick-day]").length === 7 && s.getAttribute("aria-labelledby")));
ok("2c. Daily Hips and Back starts on every day; the seven others say they stay in My exercises", $$("p.yw-hint").filter(p => /Not on a day: it stays in My exercises\./.test(txt(p))).length === 7 && ["mon", "tue", "wed", "thu", "fri", "sat", "sun"].every(d => day(d, "Daily Hips and Back").getAttribute("aria-pressed") === "true"));
await click($$("[data-pick-every]").find(b => b.dataset.pickEvery === "Daily Hips and Back"));
await click($("#pi-days-save"));
ok("2d. saving with nothing chosen says so, and keeps the week empty", /Choose a day for at least one/.test(txt($("#pi-error"))) && !store.get("weekShape"));
await click(day("mon", "Session A")); await click(day("wed", "Session B")); await click(day("fri", "Session C"));
ok("2e. chosen days are pressed", ["mon", "wed", "fri"].every((d, i) => day(d, ["Session A", "Session B", "Session C"][i]).getAttribute("aria-pressed") === "true"));
await click(day("mon", "Session B"));
ok("2f. a day goes to more than one list: Monday is Session B and still Session A", day("mon", "Session B").getAttribute("aria-pressed") === "true" && day("mon", "Session A").getAttribute("aria-pressed") === "true");
await click(day("mon", "Session B"));
ok("2g. nothing stored before Put them in my week", !store.get("weekShape"));
await click($("#pi-days-save"), 150);
const w = store.get("weekShape") || { days: {}, templates: {} };
const ownOn = d => (w.templates[w.days[d]] || {}).own;
ok("2h. Monday, Wednesday, Friday are Session A, B, C", ownOn("mon") === "Session A" && ownOn("wed") === "Session B" && ownOn("fri") === "Session C", JSON.stringify(w.days));
ok("2i. the other days are rest", ["tue", "thu", "sat", "sun"].every(d => w.days[d] === "rest"));
ok("2j. Your week opens and says what went where", router.currentView === "your-week" && txt($("#yw-week-note")) === "Session A on Monday, Session B on Wednesday and Session C on Friday.", txt($("#yw-week-note")));
ok("2k. each day reads as a My exercises day", /Your own list: Session A/.test(txt($('[data-day="mon"]'))));

console.log("\nTEST 3 - with a week already");
const T = (id, name) => ({ id, name, mix: [{ focus: "upper", level: 2 }], intensity: "steady", mins: 45, place: "gym" });
const WM = await import(B + "data/week-shape-model.js");
fixture({ weekShape: WM.sanitizeWeekShape({ templates: { u: T("u", "Upper day") }, days: { mon: "rest", tue: "rest", wed: "u", thu: "rest", fri: "u", sat: "rest", sun: "rest" }, setAt: "2026-12-14" }) });
await addPlan(PLAN);
await click(btnText(/^Choose their days$/));
ok("3a. a week already: Tap a day for each", /A day can have more than one\./.test(txt(main)));
ok("3b. Wednesday is marked planned, and named for a screen reader", day("wed", "Session B").classList.contains("pi-busy") && /has Upper day/.test(txt(day("wed", "Session B"))) && !day("tue", "Session B").classList.contains("pi-busy"));
await click(day("wed", "Session B"));
ok("3c. choosing it says the day keeps what it has", /Wednesday has Upper day already\. It keeps that too\./.test(txt(main)));
const before = JSON.stringify(store.get("weekShape"));
await click(btnText(/^Not now$/));
ok("3d. Not now: back to Added to My exercises, the week unchanged", /Added to My exercises/.test(txt(main)) && JSON.stringify(store.get("weekShape")) === before);
await click(btnText(/^Choose their days$/));
await click($$("[data-pick-every]").find(b => b.dataset.pickEvery === "Daily Hips and Back"));
await click(day("wed", "Session B")); await click($("#pi-days-save"), 150);
const w3 = store.get("weekShape");
ok("3e. saved: Wednesday is Upper day and Session B; Friday still Upper day; Monday still rest", WM.sessionsOf(w3, "wed").map(id => w3.templates[id].name).join() === "Upper day,Session B" && w3.templates[w3.days.fri].name === "Upper day" && w3.days.mon === "rest", JSON.stringify(w3.days));

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
