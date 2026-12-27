/**
 * tools/verify-physio-walk.mjs
 * 19 Dec 2026 v4
 *
 * v4 - Graeme, 19 Dec: the account's words as a list, and what it never
 *   keeps. Re-pointed, not loosened: A3 and A4 read the list
 *   (accountListHtml), where the five things and "nothing else" now are;
 *   A5 and A6 also check it on each screen, as a list; A11 the never line
 *   (card or bank details); A12 none of it with accounts off; A13 real bullets; A9 the
 *   agreement summary takes the list too.
 *
 * 17 Dec 2026 v3
 *
 * v3 - N11 DAY-PLUS-LIST (Graeme, 17 Dec: Q5 "A"). Re-pointed, not loosened:
 *   F's line now also says a list for some days can go with those days, in
 *   Your week, and on a day's screen it sits with And a list from My
 *   exercises, on any kind of day, so F3 asserts it there on a session day
 *   (it asserted no line, because a day then held one thing only).
 *
 * 17 Dec 2026 v2
 *
 * v2 - N9's answers (Graeme, 17 Dec: "Yes. Agreed with all above").
 *   G  Q6: on a Quite sore day, a move marked for that area when Bad is
 *      named softly in My exercises' player (and on Home's row); at Bad, as
 *      before; nothing hidden or blocked.
 *   H  Q2: without the yes to health answers, the line saying notes aren't
 *      kept is at the top of Here's what I read, before anything is ticked.
 *
 * 17 Dec 2026 v1
 *
 * N9 PHYSIO-WALK (Graeme, 16 Dec 2026, after resetting the app and adding a
 * plan written by an AI "physio": "Do you have enough to fix over night,
 * scheduled, so it's fixed by morning?"). Found on alongside-v791. Six
 * fixes, each driven through the screen that shows it:
 *
 *   A  NO-ACCOUNT-TRUE (both tiers). noServerCopy() said "There is no
 *      account" whatever the accounts switch said. With accounts on it says
 *      what the account holds; with accounts off it is unchanged. Driven on
 *      the privacy screen and Settings › How your data is kept, with the
 *      developer demo standing in for accounts on (accounts stay off).
 *   B  START-ORDER. Start your Plan: Add exercises from your physio or
 *      trainer comes before Plan your week (the week can only use lists
 *      that exist).
 *   C  HOME-KIT (both tiers). Getting started's "A mix" writes a full gym
 *      and an empty home list; an at-home session borrowed the gym kit.
 *      Home never borrows gym kit: no home kit is bodyweight only, with one
 *      line pointing to Settings › Sessions › Equipment. The gym may still
 *      start from home kit (the safe direction).
 *   D  PASTE-FIRST. On the Plan, My exercises puts Add a plan you already
 *      have first, as the main button; the one-exercise form follows.
 *      Free's page unchanged.
 *   E  LIST-WORDS. Here's what I read counts lists, not days, and asks
 *      for a Name for this list (glossary: a plan's parts are lists).
 *   F  EVERY-DAY-POINTER. A day in Your week holds one thing: on its My
 *      exercises choice, and after adding a plan, one line says a list
 *      done every day goes On Home in My exercises.
 *
 * Red on alongside-v791. Every check has a control showing the fixture
 * reaches the branch it names.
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
dom.window.alert = () => {}; globalThis.alert = () => {};

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
globalThis.window.router = router;
Object.defineProperty(globalThis, "router", { value: router, configurable: true, writable: true });
const gate = await import(B + "safety-gate.js");
const SB = await import(B + "session-builder.js");
const EV = await import(B + "data/evidence.js");
const ACC = await import(B + "data/account.js");
const MM = await import(B + "data/my-move.js");
const { applyPlace } = await import(B + "views/onboarding/start.js");
const { CoachProposalView } = await import(B + "views/coach-proposal.js");
const { settingsFind } = await import("./settings-open.mjs");
const { EXERCISES } = await import(B + "data/exercises/index.js");
const WM = await import(B + "data/week-shape-model.js");

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 400)}`); }
};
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

function fixture(tier = "personal", extra = {}) {
  localStorage.clear(); store.init(); agreed(store);
  gate.endGateSession();
  store.set("onboardingComplete", true); store.set("name", "Graeme"); store.set("tier", tier);
  store.set("conditions", []); store.set("conditionPainScores", {});
  for (let i = 0; i < 5; i++) gate.recordAcknowledgement("fixture");
  gate.endGateSession();
  for (const [k, v] of Object.entries(extra)) store.set(k, v);
  router.history = []; router.currentView = null;
}

// ── A ────────────────────────────────────────────────────────────────────
console.log("\nA - NO-ACCOUNT-TRUE: the words say what is true");
fixture();
ACC.setDemo(false);
ok("Apc. control: accounts are off here", ACC.accountsOn() === false);
ok("A1. accounts off: unchanged, there is no account", /^There is no account/.test(EV.noServerCopy()), EV.noServerCopy());
ACC.setDemo(true);
ok("Apc2. control: the developer demo stands in for accounts on", ACC.accountsOn() === true);
const on = EV.noServerCopy();
ok("A2. accounts on: never says there is no account", !/no account/i.test(on), on);
const list = EV.accountListHtml();
const listTxt = list.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
ok("A3. accounts on: the list names what the account holds (email, Free or the Plan, trial, gift, Google Play), one a line",
  (list.match(/<li>/g) || []).length === 5 && /email address/.test(listTxt) && /Free or the Plan/.test(listTxt) && /free trial/.test(listTxt) && /gift/.test(listTxt) && /Google Play/.test(listTxt), listTxt);
ok("A4. accounts on: nothing else is copied to a server", /Nothing else you tell the app is copied to a server\./.test(listTxt), listTxt);
ok("A13. a real bulleted list: ul.account-keeps, with its bullets in the stylesheet", /<ul class="account-keeps/.test(list) && /ul\.account-keeps \{ list-style: disc;/.test(readFileSync(new URL("../css/base/global.css", import.meta.url), "utf8")));
ok("A11. accounts on: it never keeps card or bank details", /It never keeps your card or bank details: Google Play takes the payment, and we never see them\./.test(listTxt), listTxt);
async function privacyText() {
  main.innerHTML = "";
  await router.navigate("privacy"); await wait(60);
  return txt(main);
}
async function settingsDataText() {
  main.innerHTML = "";
  await router.navigate("settings"); await wait(60);
  await click(settingsFind(main, '[data-open="about-data"]'), 30);
  return txt(main);
}
let pv = await privacyText();
ok("A5. the privacy screen, accounts on: what the account holds, as a list", pv.includes(on) && pv.includes("If you sign in, our server keeps:") && /card or bank details/.test(pv) && document.querySelectorAll("#main-content ul li").length >= 5 && !/There is no account/.test(pv), pv.slice(0, 300));
let sv = await settingsDataText();
ok("A6. Settings › How your data is kept, accounts on: the same, as a list", sv.includes(on) && sv.includes("If you sign in, our server keeps:") && /card or bank details/.test(sv) && [...document.querySelectorAll(".settings-data-about li")].length === 5 && !/There is no account/.test(sv), sv.slice(0, 300));
ACC.setDemo(false);
pv = await privacyText();
ok("A7. the privacy screen, accounts off: unchanged", /There is no account and no copy on a server\./.test(pv), pv.slice(0, 300));
sv = await settingsDataText();
ok("A8. Settings, accounts off: unchanged", /There is no account and no copy on a server\./.test(sv), sv.slice(0, 300));
const thread = readFileSync(new URL("../js/views/onboarding/thread.js", import.meta.url), "utf8");
ok("A9. getting started's agreement summary takes the same sentence, and the list", /Your answers are kept on this phone\. \$\{noServerCopy\(\)\}/.test(thread) && /\$\{accountListHtml\(\)\}<\/li>/.test(thread));
ok("A12. accounts off: no list anywhere", EV.accountListHtml() === "" && !/our server keeps:|card or bank details/.test(pv + sv));
fixture("free"); ACC.setDemo(true);
pv = await privacyText();
ok("A10. on Free too (accounts on)", pv.includes(EV.noServerCopy()) && !/There is no account/.test(pv));
ACC.setDemo(false);

// ── B ────────────────────────────────────────────────────────────────────
console.log("\nB - START-ORDER: your physio's lists before the week");
fixture();
const ids = MM.startItems().map(i => i.id);
ok("Bpc. control: the four things are there", ids.length === 4 && ["my-move", "arc", "week", "own"].every(i => ids.includes(i)), ids.join());
ok("B1. Add exercises from your physio or trainer comes before Plan your week", ids.indexOf("own") < ids.indexOf("week"), ids.join());
ok("B2. Making my Move still first", ids[0] === "my-move", ids.join());

// ── C ────────────────────────────────────────────────────────────────────
console.log("\nC - HOME-KIT: an at-home session never borrows gym kit");
fixture("personal");
applyPlace("mix");
ok("Cpc. control: A mix writes a full gym and an empty home list",
  (store.get("gymEquipment") || []).length > 5 && (store.get("homeEquipment") || []).length === 0 && store.get("sessionLocation") === "home");
const atHome = SB.equipmentForLocation("home");
ok("C1. at home with no home kit: bodyweight, nothing from the gym", atHome.list.length === 0 && atHome.usingFallback === false, JSON.stringify(atHome));
ok("C2. and it says there is gym kit but no home kit (for the line)", atHome.noHomeKit === true, JSON.stringify(atHome));
ok("C3. null is still home: the same", SB.equipmentForLocation(null).list.length === 0);
const built = SB.buildSession({ sessionType: "full", durationMins: 20, equipmentOverride: atHome.list, preset: null });
const needsKit = (built?.exercises || []).filter(ex => (ex.equipment || []).length > 0).map(ex => `${ex.name} [${ex.equipment.join("/")}]`);
ok("Cpc2. control: a session was built", (built?.exercises || []).length > 0);
ok("C4. the built at-home session needs no kit at all", needsKit.length === 0, needsKit.join(", "));
store.set("homeEquipment", []); store.set("gymEquipment", []);
store.set("homeEquipment", ["band-light"]);
const gymFromHome = SB.equipmentForLocation("gym");
ok("C5. the gym with no gym list still starts from home kit (the safe direction)", gymFromHome.list.join() === "band-light" && gymFromHome.usingFallback === true, JSON.stringify(gymFromHome));
ok("C6. home kit saved: home uses it, no line", SB.equipmentForLocation("home").list.join() === "band-light" && !SB.equipmentForLocation("home").noHomeKit);
// The screen the first session opens on (getting started's Show me my session).
async function proposal(tier, place) {
  fixture(tier, { checkinHistory: { [new Date().toISOString().split("T")[0]]: { energy: 6, mood: 6, date: new Date().toDateString() } } });
  applyPlace(place);
  store.set("requestedSessionType", "full");
  main.innerHTML = "";
  CoachProposalView({ navigate() {}, back() {}, history: [] }).mount(main); await wait(60);
  return txt(main);
}
const LINE = /No home kit saved, so this is bodyweight only\. Say what you have at home in Settings › Sessions › Equipment\./;
for (const tier of ["personal", "free"]) {
  const t = await proposal(tier, "mix");
  ok(`Cpc3-${tier}. control: Today's plan is on screen`, /Today’s plan/.test(t), t.slice(0, 200));
  ok(`C7-${tier}. A mix, at home: the one line pointing to Settings`, LINE.test(t), t.slice(0, 600));
  const shownIds = [...new Set($$("[data-exercise-id]").map(e => e.dataset.exerciseId))];
  const kitted = shownIds.map(id => EXERCISES.find(e => e.id === id)).filter(e => e && (e.equipment || []).length > 0).map(e => `${e.name} [${e.equipment.join("/")}]`);
  ok(`Cpc4-${tier}. control: the plan's movements are on screen`, shownIds.length > 0);
  ok(`C8-${tier}. and every movement on it needs no kit`, kitted.length === 0, kitted.join(", "));
}
const tg = await proposal("personal", "gym");
ok("C9. at the gym: no line", /Today’s plan/.test(tg) && !LINE.test(tg));
const th = await proposal("personal", "home");
ok("C10. chose Home (no kit anywhere): no line, nothing to borrow", /Today’s plan/.test(th) && !LINE.test(th));
const sbui = readFileSync(new URL("../js/views/session-builder-ui.js", import.meta.url), "utf8");
ok("C11. the step-by-step builder's own resolver never borrows gym kit at home",
  /const usingFallback = selectedLocation === "gym" && matching\.length === 0 && other\.length > 0;/.test(sbui));
ok("C12. and its bodyweight line points to Settings", /Settings › Sessions › Equipment|Settings \\u203a Sessions \\u203a Equipment/.test(sbui));

// ── D ────────────────────────────────────────────────────────────────────
console.log("\nD - PASTE-FIRST: Add a plan you already have, first");
const pos = (a, b) => a && b && (a.compareDocumentPosition(b) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING);
fixture("personal");
main.innerHTML = ""; await router.navigate("prescribed"); await wait(60);
ok("Dpc. control: My exercises on the Plan, both buttons there", !!$("#px-import-btn") && !!$("#px-toggle-form-btn"));
ok("D1. the Plan: Add a plan you already have comes first", !!pos($("#px-import-btn"), $("#px-toggle-form-btn")));
ok("D2. and is the main button", $("#px-import-btn")?.classList.contains("btn-primary"));
ok("D3. nothing removed: the one-exercise form follows", !!$("#px-add-form-wrap") && !!pos($("#px-import-btn"), $("#px-add-form-wrap")));
fixture("free");
main.innerHTML = ""; await router.navigate("prescribed"); await wait(60);
ok("Dpc2. control: My exercises on Free", !!$("#px-import-btn") && !!$("#px-toggle-form-btn"));
ok("D4. Free's page unchanged: the form's button first, Add a plan you already have quiet and last",
  !!pos($("#px-toggle-form-btn"), $("#px-import-btn")) && $("#px-import-btn").classList.contains("btn-ghost"));

// ── E and F: the test plan Graeme pasted ─────────────────────────────────
console.log("\nE - LIST-WORDS: a plan's parts are lists");
const PLAN = readFileSync(new URL("./fixtures/n9-physio-plan.txt", import.meta.url), "utf8");
fixture("personal", { homeEquipment: ["band-light", "dumbbells-medium"], gymEquipment: ["dumbbells-medium", "cable-machine", "bench-flat", "kettlebell-medium", "band-light", "gym-membership"] });
main.innerHTML = ""; await router.navigate("plan-import"); await wait(60);
await change($("#pi-text"), PLAN);
await click($("#pi-read"));
const rv = txt(main);
ok("Epc. control: Here's what I read", /Here's what I read/.test(rv), rv.slice(0, 200));
ok("E1. counts lists: 56 exercises in 8 lists", /56 exercises in 8 lists\./.test(rv), (rv.match(/\d+ exercises? in \d+ \w+/) || [""])[0]);
ok("E2. never days", !/in 8 days|each day under its own name|Name for this day/.test(rv));
ok("E3. each list's name is asked as Name for this list", $$('label[for^="pi-day-"]').length === 8 && $$('label[for^="pi-day-"]').every(l => txt(l) === "Name for this list"));
ok("E4. each list under its own name", /each list under its own name/.test(rv));
const ticked = $$("[data-take]").filter(c => c.checked).length;
ok("E5. Graeme's result: 55 of 56 ticked", ticked === 55 && $$("[data-take]").length === 56, `${ticked} of ${$$("[data-take]").length}`);
ok("E6. and one Which is it?", $$("fieldset.pi-choose").length === 1, String($$("fieldset.pi-choose").length));

console.log("\nF - EVERY-DAY-POINTER: a day can hold more than one (MANY-A-DAY, 27 Dec)");
const EVERY = /A day can hold more than one: a morning list, a walk and a gym session, say\. Change any day in Your week\./;
ok("Fpc. control: no pointer before adding", !EVERY.test(rv));
await click($("#pi-add"));
const dn = txt(main);
ok("Fpc2. control: Added to My exercises", /Added to My exercises/.test(dn), dn.slice(0, 200));
ok("F1. after adding a plan: the line", EVERY.test(dn), dn.slice(0, 400));
store.set("weekShape", WM.sanitizeWeekShape({ templates: { "t-a": { id: "t-a", name: "Upper day", mix: [{ focus: "upper", level: 2 }], intensity: "steady", mins: 45, place: "gym" } }, days: { mon: "t-a", tue: "rest", wed: "t-a", thu: "rest", fri: "t-a", sat: "rest", sun: "rest" }, setAt: "2026-12-16" }));
main.innerHTML = ""; await router.navigate("your-week"); await wait(60);
await click($('[data-day="mon"]'));
await click($('[data-kind="own"]'));
const yw = txt(main);
ok("Fpc3. control: Monday is My exercises, Which of My exercises shown", /Which of My exercises/.test(yw), yw.slice(0, 300));
ok("F2. a day's My exercises choice: Add to this day, with the other lists and Every day", /Add to this day/.test(yw) && /\+ Session A/.test(yw) && !!$("[data-every]"), yw.slice(0, 500));
await click($('[data-kind="session"]'));
ok("F3. a session day: Add to this day, with every list", /Add to this day/.test(txt(main)) && $$("[data-add-own]").length === 8);

// ── G ────────────────────────────────────────────────────────────────────
console.log("\nG - Q6: a Quite sore day names the moves that work the area, softly");
const SR = await import(B + "data/sore-rule.js");
const own = (id, n) => ({ id: "px-" + id, exerciseId: id, name: n, sets: 2, reps: "8", group: "Daily Hips and Back" });
const LIST = [own("bird-dog", "Bird Dog"), own("goblet-squat", "Goblet Squat")];
function soreDay(score) {
  fixture("personal", { prescribedExercises: LIST, conditions: ["lower-back"], conditionPainScores: score == null ? {} : { "lower-back": score } });
}
const SOFT = /Your lower back is quite sore today\. This one works it, so go by how it feels\./;
const FIRM = /You said your lower back is sore, and this one usually loads it\. You might leave it today\./;
soreDay(6);
const q = SR.soreConditionFor(LIST[0]);
ok("G1. Quite sore: Bird Dog (marked for a Bad lower back) is named, softly", !!q && q.soft === true && /lower back/i.test(q.conditionName), JSON.stringify(q));
ok("G2. Quite sore: Goblet Squat (not marked for the back) is not", SR.soreConditionFor(LIST[1]) === null);
soreDay(8);
const b = SR.soreConditionFor(LIST[0]);
ok("G3. Bad: named as before, not softly", !!b && !b.soft, JSON.stringify(b));
soreDay(null);
ok("Gpc. control: nothing sore, nothing named", SR.soreConditionFor(LIST[0]) === null);
async function playFirst(score) {
  soreDay(score);
  main.innerHTML = ""; await router.navigate("prescribed-session"); await wait(80);
  if (router.currentView === "red-flag") {   // the three safety questions, answered as a person would
    for (const n of ["q1", "q2", "q3"]) await change($(`input[name="${n}"][value="no"]`), true);
    await click([...$$("button")].find(x => txt(x) === "Continue"), 120);
  }
  const ack = $("#ps-ack-box, input[type=checkbox]"); if (ack && !ack.checked) await change(ack, true);
  const go = [...$$("button")].find(x => /Start the session|^Start$/.test(txt(x))); if (go) await click(go, 120);
  return txt(main);
}
let pl = await playFirst(6);
ok("Gpc2. control: the player shows Bird Dog", /Bird Dog/.test(pl), pl.slice(0, 300));
ok("G4. the player, Quite sore: the soft line", SOFT.test(pl) && !FIRM.test(pl), pl.slice(0, 400));
pl = await playFirst(8);
ok("G5. the player, Bad: the line as before", FIRM.test(pl) && !SOFT.test(pl), pl.slice(0, 400));

// ── H ────────────────────────────────────────────────────────────────────
console.log("\nH - Q2: the notes line comes first when health answers are a no");
const HC = await import(B + "data/health-consent.js");
fixture("personal");
HC.declineHealthConsent();
main.innerHTML = ""; await router.navigate("plan-import"); await wait(60);
await change($("#pi-text"), PLAN);
await click($("#pi-read"));
const kept = $("#pi-notes-kept");
ok("Hpc. control: Here's what I read, with health answers a no", /Here's what I read/.test(txt(main)) && HC.healthAllowed() === false);
ok("H1. the line is there", !!kept && /Notes from the plan are kept only if you have said I can keep health answers/.test(txt(kept)));
ok("H2. before the first tick", !!kept && !!$("[data-take]") && !!(kept.compareDocumentPosition($("[data-take]")) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING));
ok("H3. and said once", $$(".yw-hint, .yw-note").filter(e => /Notes from the plan are kept only/.test(txt(e))).length === 1);

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
