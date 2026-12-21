import { createRequire as __cr } from "node:module";
/**
 * tools/verify-my-move-close.mjs
 * 21 Dec 2026 v4
 *
 * v4 - START-BACK (Graeme, 21 Dec: instructions on the list, and a way back
 *   to it unless it is finished). 1g, 3f, 3g and 4f to 4k are new; 4c, 4d and
 *   4e now include Finish setting up your Plan.
 *
 * 17 Dec 2026 v3
 *
 * v3 - N9 PHYSIO-WALK (b) START-ORDER. Re-pointed, not loosened: 1b still
 *   asserts all four, exactly, in order; the order is now Graeme's (16 Dec:
 *   the week can only use lists that exist), so Add exercises from your
 *   physio or trainer comes before Plan your week; 2c and 2d follow the
 *   same two rows to the same two screens. Nothing else changed.
 *
 * 23 Nov 2026 v2
 *
 * v2 - S6 QUIET HOME: once the list is closed, Home keeps no standing
 *   line (4d); Making my Move is in Settings and Help.
 *
 * P-39 MAKING MY MOVE, S5 CLOSE (views/plan-home.js v15, data/my-move.js
 * v4, views/settings.js v77, data/guides.js A3; spec section 3, P-35
 * folded in). Drives the real Home and the real Settings.
 *
 *   0  Free: no Start your Plan on Home, no Making my Move in Settings.
 *   1  A new Plan: Start your Plan under Today, Making my Move first, then
 *      Set what you're working towards, Plan your week, Add exercises from
 *      your physio or trainer; none done.
 *   2  Each one goes where it says.
 *   3  Done ones: ticked, quieter, said as done, still pressable.
 *   4  Close this list: saved, Home redrawn without it, focus on the doors;
 *      Change what Alongside is for comes back.
 *   5  A hard day: no list, the hard-day Home only.
 *   6  Settings › Your plan: Making my Move, Not done yet until made,
 *      opens it.
 *   7  Help: A3 is the Plan's, and starts from Start your Plan.
 *
 * Red on alongside-v726 (no Start your Plan, no Settings row, no A3).
 */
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

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");
const WM = await import(B + "data/week-shape-model.js");
const ENG = await import(B + "data/path-engine.js");
const { TodayView } = await import(B + "views/today.js");
const { SettingsView } = await import(B + "views/settings.js");
const GD = await import(B + "data/guides.js");
const { router: realRouter } = await import(B + "router.js");
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};
const main = document.getElementById("main-content");
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
let navs = [];
const fakeRouter = { history: ["somewhere"], navigate: v => navs.push(v), back() {} };
globalThis.window.router = fakeRouter;
realRouter.navigate = fakeRouter.navigate;
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
const TODAY = WM.DAY_KEYS[(new Date().getDay() + 6) % 7];
const todayKey = new Date().toISOString().split("T")[0];

function fixture({ tier = "personal", arc = true, choice = undefined, checkin = null, pairs = 0, sore = null, week = null, done = false, carry = false, likes = [] } = {}) {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Test"); store.set("tier", tier);
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: new Date().toISOString(), textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  store.set("activityLog", Array.from({ length: 6 }, (_, i) => ({ id: "a" + i, type: "workout", sessionType: "upper", place: "gym",
    completedAt: new Date(Date.now() - (i + 1) * 864e5).toISOString(), durationMins: 30, completed: true })));
  store.set("guidanceShownAt", new Date().toISOString());
  if (arc) store.set("arc", { active: true, aimId: "sport-without-flaring", startedAt: new Date(Date.now() - 15 * 864e5).toISOString(), strands: [] });
  if (choice !== undefined) store.setDayOpen(choice);
  if (checkin) {
    store.set("checkinHistory", { [todayKey]: { energy: checkin.energy, mood: checkin.mood, date: new Date().toDateString() } });
    store.set("lastCheckin", { ...store.get("lastCheckin"), energy: checkin.energy, mood: checkin.mood, date: new Date().toDateString(), timestamp: new Date().toISOString() });
  }
  if (sore) store.set("conditionPainScores", sore);
  if (week) {
    const days = Object.fromEntries(WM.DAY_KEYS.map(k => [k, null]));
    if (week === "day") days[TODAY] = "upper-day";
    if (week === "rest") days[TODAY] = "rest";
    store.set("weekShape", WM.sanitizeWeekShape({ templates: { "upper-day": { id: "upper-day", name: "Upper day",
      mix: [{ focus: "upper", level: 2 }, { focus: "trunk", level: 1 }], intensity: "steady", mins: 30, place: "gym" } }, days, setAt: "2026-10-05" }));
  }
  if (done) store.set("activityLog", [...store.get("activityLog"), { id: "today1", type: "yoga-session", name: "Calming yoga", door: "feel",
    completedAt: new Date().toISOString(), durationMins: 15, completed: true, moodAfter: 7 }]);
  if (carry) {
    store.set("generatedSession", { builtAt: "b1", session: { id: "s1", title: "Upper body", exercises: [{ id: "push-up", name: "Push-up" }, { id: "childs-pose", name: "Child's Pose" }, { id: "plank", name: "Plank" }] } });
    store.set("activeSessionCheckpoint", { sessionType: "workout", sessionId: "s1|b1", index: 1, startedAt: new Date().toISOString(), checkpointedAt: new Date().toISOString() });
  }
  for (const id of likes) store.likeMovement(id);
  if (pairs) {   // finished sessions with the check-in's mood that day and the mood after
    const hist = { ...(store.get("checkinHistory") || {}) }, log = [...store.get("activityLog")];
    for (let i = 0; i < pairs; i++) { const d = new Date(Date.now() - (i + 2) * 864e5); hist[d.toISOString().split("T")[0]] = { energy: 6, mood: 3 };
      log.push({ id: "p" + i, type: "yoga-session", name: "Calming yoga", completedAt: d.toISOString(), durationMins: 15, completed: true, moodAfter: i === 0 ? 3 : 7 }); }
    store.set("checkinHistory", hist); store.set("activityLog", log);
  }
  navs = []; delete fakeRouter.pathStart;
}
function home() { main.innerHTML = ""; TodayView(fakeRouter).mount(main); }
// P-31 (Graeme, 14 Nov): Change today and its Undo count with the Today card; Little and often is the person's own choice.
const waysIn = () => [...main.querySelectorAll("button, a[href], [role=button]")].filter(b => !b.closest(".scope-notice, .today-hinge, .path-change, .path-lao, .path-mm") && !b.matches(".path-lao__all"));
const card = () => main.querySelector(".path-today");
const lead = () => main.querySelector(".path-coach, .path-today");
const doors = () => [...main.querySelectorAll(".path-doors .path-door[data-door]")];
const engineFor = (checkin, sore = []) => ENG.suggestToday({ checkin, place: "gym", sore, arcDoor: null });


const mmBar = () => main.querySelector(".path-mm");
const doorIds = () => doors().map(d => d.dataset.door).join();
const set = m => store.setMyMove({ made: "2026-11-23T10:00:00.000Z", step: null, ...m });
const MY = { purposes: ["stronger", "stretch", "calm", "instep"], most: "stronger", goodDay: "few", hardDay: ["coach", "walk"] };

const startList = () => main.querySelector(".path-start");
const items = () => [...main.querySelectorAll(".path-start__list li")];
const wait = ms => new Promise(r => setTimeout(r, ms));

console.log("\nTEST 0 - Free");
fixture({ tier: "free" }); home();
ok("0a. Free Home has no Start your Plan", !startList() && !/Start your Plan/.test(txt(main)));
{ const el = document.createElement("div"); SettingsView({ navigate() {}, back() {} }).mount(el); await wait(10);
  click(el.querySelector('[data-section-open="plan"]')); await wait(20);
  ok("0b. Free Settings › Your plan opened, and no Making my Move", !!el.querySelector('.settings-secpage[data-section="plan"]') && !/Making my Move/.test(txt(el))); }

console.log("\nTEST 1 - a new Plan");
fixture({ arc: false }); home();
ok("1a. Start your Plan shows, as a headed section", !!startList() && txt(startList().querySelector("h2")) === "Start your Plan" && startList().getAttribute("aria-labelledby") === "path-start-h");
ok("1b. four things in order, Making my Move first", items().map(li => txt(li.querySelector("button"))).join("|") === "Making my Move|Set what you're working towards|Add exercises from your physio or trainer|Plan your week", items().map(li => txt(li)).join("|"));
ok("1c. none done yet", items().every(li => !li.classList.contains("is-done")) && !/, done/.test(txt(startList())));
ok("1d. it sits under Today, in the Making my Move bar, so it is not a seventh way in", !!startList().closest(".path-mm"));
ok("1e. the list replaces the one-line way in (one way in, not two)", main.querySelectorAll('[data-action="mm-open"]').length === 1);
ok("1f. Close this list is there", !!main.querySelector('[data-action="start-close"]'));

ok("1g. it says what to do with it", txt(startList().querySelector(".path-start__how")) === "Work down this list to set up your Plan. Skip anything you don't need.");

console.log("\nTEST 2 - each goes where it says");
for (const [i, view] of [[0, "my-move"], [1, "arc-setup"], [2, "prescribed"], [3, "your-week"]]) {
  fixture({ arc: false }); home(); click(items()[i].querySelector("button"));
  ok(`2${"abcd"[i]}. ${txt(items()[i].querySelector("button"))} opens ${view}`, navs.at(-1) === view, navs.join());
}

console.log("\nTEST 3 - done ones");
fixture({ arc: true, week: "day" }); set({ purposes: ["stronger"], most: "stronger" });
store.set("prescribedExercises", [{ id: "l1", name: "Morning", exercises: [{ name: "Cat-cow" }] }]); home();
ok("3a. all four done: ticked and said as done", items().length === 4 && items().every(li => li.classList.contains("is-done") && /, done$/.test(txt(li.querySelector("button")))), items().map(li => txt(li)).join("|"));
ok("3b. the tick is hidden from screen readers (the words say it)", items().every(li => li.querySelector(".path-start__mark[aria-hidden=true] svg")));
ok("3f. and says so", txt(startList().querySelector(".path-start__how")) === "Your Plan is set up. You can close this list.");
click(items()[0].querySelector("button"));
ok("3c. a done one can be done again", navs.at(-1) === "my-move");
fixture({ arc: false }); set({ purposes: ["stronger"] }); home();
ok("3d. only what is done is ticked", items().map(li => li.classList.contains("is-done") ? 1 : 0).join("") === "1000");
fixture({ arc: false }); store.set("arc", { active: true, aimId: null, strands: [] }); home();
ok("3e. an arc with no aim is not done", !items()[1].classList.contains("is-done"));

console.log("\nTEST 4 - Close this list");
fixture({ arc: false }); set(MY); home();
ok("4a. while it shows, no second way into Making my Move", main.querySelectorAll('[data-action="mm-open"], [data-action="mm-change"]').length === 1);
const before = Date.now();
click(main.querySelector('[data-action="start-close"]'));
const sc = store.get("myMove").startClosed;
ok("4b. saved, when", typeof sc === "string" && Math.abs(new Date(sc) - before) < 5000, sc);
ok("4c. Home redrawn, focus on the way back to it", navs.at(-1) === "today" && fakeRouter.homeFocus === "again", JSON.stringify({ navs, f: fakeRouter.homeFocus }));
home();
ok("4d. the list is gone; with no arc yet, Set what you're working towards stays, and the way back to the list (S6: no Change what Alongside is for)", !startList() && [...mmBar().querySelectorAll("button")].map(txt).join("|") === "Set what you're working towards|Finish setting up your Plan", txt(mmBar()));
ok("4f. the way back has focus", document.activeElement === main.querySelector('[data-action="start-again"]'));
click(main.querySelector('[data-action="start-again"]'));
ok("4g. pressed: open again, kept, Home redrawn", store.get("myMove").startClosed === null && navs.at(-1) === "today");
home();
ok("4h. the list is back, with what was done still ticked, its heading focused", !!startList() && items()[0].classList.contains("is-done") && document.activeElement === main.querySelector("#path-start-h"));
fixture({ arc: true, week: "day" }); set(MY); home();
ok("4i. set up without a physio's exercises: said as set up", /Your Plan is set up/.test(txt(startList())));
click(main.querySelector('[data-action="start-close"]')); home();
ok("4j. closed once set up: gone, no link left, focus on the doors", !startList() && !main.querySelector('[data-action="start-again"]') && document.activeElement === main.querySelector("#path-doors-h"));
fixture({ arc: false, checkin: { energy: 2, mood: 3 } }); set(MY); store.setMyMove({ startClosed: new Date().toISOString() }); home();
ok("4k. never on a hard day", !main.querySelector('[data-action="start-again"]') && /Show my usual Home/.test(txt(mmBar())));
fixture({ arc: false }); store.setMyMove({ startClosed: new Date().toISOString() }); home();
ok("4e. closed before Making my Move: the one-line way in still shows", !startList() && /Make Home yours, in about a minute/.test(txt(mmBar())) && !!main.querySelector('[data-action="start-again"]'));

console.log("\nTEST 5 - a hard day");
fixture({ arc: false, checkin: { energy: 2, mood: 3 } }); set(MY); home();
ok("5a. no Start your Plan on a hard day", !startList() && /Show my usual Home/.test(txt(mmBar())), txt(mmBar()));
click(main.querySelector('[data-action="mm-usual"]')); home();
ok("5b. Show my usual Home: the list is back", !!startList());

console.log("\nTEST 6 - Settings");
for (const [made, label] of [[false, "not made"], [true, "made"]]) {
  fixture({ arc: false }); if (made) set(MY);
  const el = document.createElement("div"); const go = [];
  SettingsView({ navigate: v => go.push(v), back() {} }).mount(el); await wait(10);
  click(el.querySelector('[data-section-open="plan"]')); await wait(20);
  const row = [...el.querySelectorAll("button, a")].find(b => /Making my Move/.test(txt(b)));
  ok(`6${made ? "b" : "a"}. Your plan has Making my Move (${label})${made ? "" : ", Not done yet"}`, !!row && (made ? !/Not done yet/.test(txt(row)) : /Not done yet/.test(txt(row))), row ? txt(row) : "none");
  click(row);
  ok(`6${made ? "d" : "c"}. it opens Making my Move`, go.includes("my-move") || navs.includes("my-move"), go.join() + "/" + navs.join());
  if (!made) { const all = [...el.querySelectorAll("button, a")].map(b => txt(b)); const mi = all.findIndex(t => /Making my Move/.test(t)), ai = all.findIndex(t => /^Your arc/.test(t));
    ok("6e. above Your arc", mi >= 0 && ai > mi, `${mi} ${ai}`); }
}

console.log("\nTEST 7 - Help");
const A3 = GD.guideById("A3");
ok("7a. A3 is the Plan's", !!A3 && JSON.stringify(A3.tiers) === JSON.stringify(["plan"]));
ok("7b. it starts from Start your Plan's Making my Move", A3?.ways[0].when === "startOpen" && A3.ways[0].parts[0].steps[0].target === "mm-open");
fixture({ arc: false }); home();
ok("7c. that marker is on Start your Plan's Making my Move", main.querySelector('[data-guide-target="mm-open"]')?.closest(".path-start__list") != null);

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
