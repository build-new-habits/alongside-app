/**
 * tools/verify-many-a-day.mjs
 * 27 Dec 2026 v1
 *
 * MANY-A-DAY (Graeme, 27 Dec: "I can't see the morning routines on the days
 * that I've got the gym"; "I should be able to hold multiple sessions in a
 * day"). Driven through the real screens.
 *   1  Schema v1.153: weekShape.sessions; a week from before comes in whole.
 *   2  A pasted plan that says its days is read with them.
 *   3  Which days?: a day goes to any number of lists; Every day; the plan's
 *      own days chosen already.
 *   4  Home: the next one leads, the others under Also today, done ones ticked.
 *   5  Your week's day screen: add, order, every day, take off.
 *   6  Change today and done, with several on a day; "Wed" on one line.
 * Replaces verify-day-list.mjs (N11: one list beside a day). Red on
 * alongside-v804 (no sessions; Tuesday taken off Morning 15).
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
const WS = await import(B + "data/week-shape.js");
const WC = await import(B + "data/week-changes.js");
const LAO = await import(B + "data/little-and-often.js");
const PR = await import(B + "data/plan-reader.js");
const KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const today = KEYS[new Date().getDay()];
const other = KEYS[(new Date().getDay() + 2) % 7];
const ALL = WM.DAY_KEYS;
const ex = (id, group) => ({ id, name: `Move ${id}`, sets: 1, reps: "8", group });
const LISTS = [ex("1", "Morning 15"), ex("2", "Morning 15"), ex("3", "Gym A"), ex("4", "Gym B"), ex("5", "Gym C")];
const own = (id, g) => ({ id, name: g, own: g });
const TPL = () => ({ m: own("m", "Morning 15"), a: own("a", "Gym A"), b: own("b", "Gym B"), w: { id: "w", name: "Mindful walk", walk: "mindful" }, s: { id: "s", name: "Upper day", mix: [{ focus: "upper", level: 2 }], intensity: "steady", mins: 30, place: "gym" } });
const names = w => d => WM.sessionsOf(w, d).map(id => w.templates[id].name).join(" > ");
const weekOf = sessions => { const w = { templates: TPL(), days: Object.fromEntries(ALL.map(d => [d, "rest"])), sessions: {}, setAt: "2026-12-21" }; for (const [d, ids] of Object.entries(sessions)) WM.setSessions(w, d, ids); return WM.sanitizeWeekShape(w); };
const show = async v => { main.innerHTML = ""; await router.navigate(v); await wait(120); };
const btn = re => $$("button").find(b => re.test(txt(b)));
const tick = g => store.set("prescribedExercises", store.get("prescribedExercises").map(e => e.group === g ? { ...e, completedToday: true, completedAt: new Date().toISOString() } : e));
const log = e => store.set("activityLog", [...(store.get("activityLog") || []), { id: `l${Math.random()}`, status: "completed", completedAt: new Date().toISOString(), durationMins: 20, ...e }]);
const also = () => $$('[aria-labelledby="path-also-h"] > li').map(txt);

console.log("\nTEST 1 - Schema v1.153: weekShape.sessions");
const w1 = weekOf({ [today]: ["m", "w", "a"], [other]: ["m"] });
ok("1a. three sessions on one day, in the person's order", names(w1)(today) === "Morning 15 > Mindful walk > Gym A", names(w1)(today));
ok("1b. the day is mostly for the one on fewest days, a list before a walk", w1.days[today] === "a", w1.days[today]);
ok("1c. a day with one keeps no list of sessions, as before", !(other in w1.sessions) && w1.days[other] === "m");
ok("1d. a session leads a list", weekOf({ [today]: ["m", "s"] }).days[today] === "s");
const bad = WM.sanitizeWeekShape({ ...w1, sessions: { [today]: ["m", "gone", "m", 7, "a"], xyz: ["m", "a"], [other]: "m" } });
ok("1e. unknown, repeated or wrong ones are dropped", JSON.stringify(bad.sessions) === JSON.stringify({ [today]: ["m", "a"] }), JSON.stringify(bad.sessions));
const eight = Object.fromEntries([1,2,3,4,5,6,7,8].map(n => [`t${n}`, own(`t${n}`, `L${n}`)]));
ok("1f. six a day at most", WM.sanitizeWeekShape({ templates: eight, days: { mon: "t1" }, sessions: { mon: Object.keys(eight) } }).sessions.mon.length === 6);
ok("1g. a writer that only knows days wins over an old list of sessions", names(WM.sanitizeWeekShape({ ...w1, days: { ...w1.days, [today]: "b" }, templates: TPL() }))(today) === "Gym B");
const old = WM.sanitizeWeekShape({ templates: { s: TPL().s }, days: { mon: "s", tue: "rest", wed: "s" }, lists: { mon: "Morning 15", tue: "Morning 15", wed: "x".repeat(41) }, setAt: "2026-12-17" });
ok("1h. a week from before (one list beside a day) comes in whole", names(old)("mon") === "Upper day > Morning 15" && old.days.mon === "s" && names(old)("tue") === "Morning 15" && names(old)("wed") === "Upper day" && !("lists" in old), JSON.stringify(old.days));
localStorage.clear(); store.init();
localStorage.setItem(store.STORAGE_KEY, JSON.stringify({ ...store.data, weekShape: w1 })); store.init();
ok("1i. kept through a load, and safe to clean twice", JSON.stringify(store.get("weekShape")) === JSON.stringify(w1));
const schema = readFileSync(new URL("../docs/Schema.md", import.meta.url), "utf8");
ok("1j. Schema.md v1.153 describes it", /v1\.153/.test(schema) && /\*\*`sessions`\*\*/.test(schema) && /a day plan: `walk`\*\*/.test(schema));

console.log("\nTEST 2 - a plan that says its days");
const read = t => PR.readPlan(t).days.map(d => `${d.name}: ${(d.on || []).join(",") || "-"} (${d.items.length})`).join(" | ");
const X = "Glute Bridge | 2 x 12 |\nBird Dog | 2 x 6 each side |\n";
const every = ALL.join(",");
for (const [n, h1, h2] of [["a Days line", "Day: Morning 15\nDays: every day", "Day: Gym A\nDays: Tuesday"], ["in brackets", "Day: Morning 15 (every day)", "Day: Gym A (Tuesday)"], ["after a dash", "Morning 15 - daily", "Gym A - Tuesday"], ["on the next line", "Morning 15\nEvery day", "Gym A\nTuesday"]])
  ok(`2a. ${n}`, read(`${h1}\n${X}\n${h2}\n${X}`) === `Morning 15: ${every} (2) | Gym A: tue (2)`, read(`${h1}\n${X}\n${h2}\n${X}`));
ok("2b. names alone are still lists, with no days said", read(`Morning 15\n${X}\nGym A\n${X}`) === "Morning 15: - (2) | Gym A: - (2)", read(`Morning 15\n${X}\nGym A\n${X}`));
ok("2c. a weekday alone still starts a list, on that day", read(`Monday\n${X}\nTuesday\n${X}`) === "Monday: mon (2) | Tuesday: tue (2)", read(`Monday\n${X}\nTuesday\n${X}`));
ok("2d. days in a sentence are not guessed at", WM.daysIn("Tuesday if your back is fine") === null && WM.daysIn("3 times a week") === null && WM.daysIn("Mon-Fri").length === 5);
ok("2e. the template shows the Days line, and pastes back as nothing", /Days: every day/.test(PR.TEMPLATE) && PR.readPlan(PR.TEMPLATE).days.length === 0);

console.log("\nTEST 3 - Which days?, as Graeme did it (27 Dec)");
const paste = async t => { await show("plan-import"); await change($("#pi-text"), t); await click($("#pi-read")); await click($("#pi-add"), 150); };
const PLAIN = ["Morning 15", "Gym A", "Gym B", "Gym C"].map(n => `Day: ${n}\n${X}`).join("\n");
const chip = (d, g) => $$("[data-pick-day]").find(b => b.dataset.pickDay === d && b.dataset.pickList === g);
const everyBtn = g => $$("[data-pick-every]").find(b => b.dataset.pickEvery === g);
const pressed = b => b?.getAttribute("aria-pressed") === "true";
fixture(); await paste(PLAIN); await click(btn(/^Choose their days$/));
await click(everyBtn("Morning 15"));
ok("3a. Every day chooses all seven", ALL.every(d => pressed(chip(d, "Morning 15"))) && document.activeElement === everyBtn("Morning 15"));
await click(chip("tue", "Gym A")); await click(chip("thu", "Gym B")); await click(chip("sun", "Gym C"));
ok("3b. giving Tuesday to Gym A leaves it with Morning 15 (THE FAULT)", pressed(chip("tue", "Gym A")) && pressed(chip("tue", "Morning 15")));
await click($("#pi-days-save"), 200);
let w = store.get("weekShape");
ok("3c. Tuesday, Thursday and Sunday hold both; the rest hold Morning 15", ["tue", "thu", "sun"].map(names(w)).join("|") === "Morning 15 > Gym A|Morning 15 > Gym B|Morning 15 > Gym C" && ["mon", "wed", "fri", "sat"].every(d => names(w)(d) === "Morning 15"), ALL.map(names(w)).join(" | "));
ok("3d. one Morning 15, shared by the days, not seven", Object.values(w.templates).length === 4);
ok("3e. Your week says so, in the note and on each row", /Morning 15 every day; Gym A on Tuesday/.test(txt($("#yw-week-note"))) && /Morning 15.*Gym A/.test(txt($('[data-day="tue"]'))), txt($("#yw-week-note")) + " / " + txt($('[data-day="tue"]')));
fixture(); await paste(`Day: Morning 15\nDays: every day\n${X}\nDay: Gym A\nDays: Tuesday\n${X}`);
ok("3f. a plan with days goes straight to them, chosen already", /Which days\?/.test(txt($("h1"))) && /These are the days in your plan/.test(txt(main)) && pressed(everyBtn("Morning 15")) && pressed(chip("tue", "Gym A")) && !pressed(chip("mon", "Gym A")));
await click($("#pi-days-save"), 200);
ok("3g. and one tap puts them in the week", names(store.get("weekShape"))("tue") === "Morning 15 > Gym A");
await paste(PLAIN); await click(btn(/^Choose their days$/));
ok("3h. pasted again: the days they have already are shown, not asked for again", pressed(everyBtn("Morning 15")) && pressed(chip("tue", "Gym A")));
await click(chip("mon", "Morning 15")); await click($("#pi-days-save"), 200);
ok("3i. taking a day off takes only that list off that day", names(store.get("weekShape"))("mon") === "" && names(store.get("weekShape"))("tue") === "Morning 15 > Gym A" && store.get("weekShape").days.mon === "rest");

console.log("\nTEST 4 - Home shows all of today's");
const HOME = { prescribedExercises: LISTS, myExercisesOnHome: { "Morning 15": "any" } };
fixture({ ...HOME, weekShape: weekOf({ [today]: ["m", "w", "a"] }) }); await show("today");
ok("4a. the first leads, as the Today card", txt($("#path-today-h")) === "Morning 15" && /2 exercises/.test(txt($(".path-today"))), txt($(".path-today")));
ok("4b. the walk and the gym are under Also today, in order", txt($("#path-also-h")) === "Also today" && /^Mindful walk/.test(also()[0]) && /^Gym A/.test(also()[1]), also().join(" | "));
ok("4c. On Home as well, Morning 15 is there once", $$("h2, .path-door__t").filter(e => txt(e) === "Morning 15").length === 1);
await click($$('[data-action="week-session"]').find(b => /Mindful walk/.test(txt(b))), 200);
ok("4d. the walk opens as a mindful walk, asking only how long", router.currentView === "walk-session" && txt($("h1")) === "Mindful walk" && !!$("[data-mins]"), router.currentView + " " + txt($("h1")));
await show("today"); await click($$('[data-action="week-session"]').find(b => /Gym A/.test(txt(b))), 200);
ok("4e. any of them can be started, in any order", router.currentView === "prescribed-session" && store.get("myExercisesGroup") === "Gym A");
tick("Morning 15"); log({ type: "prescribed-session", exerciseIds: ["1", "2"] }); await show("today");
ok("4f. Morning 15 finished: the walk leads, Morning 15 says Done today, the gym still waits", txt($("#path-today-h")) === "Mindful walk" && /^Morning 15 ?Done today/.test(also()[0]) && /^Gym A/.test(also()[1]) && !/Done/.test(also()[1]), txt($("#path-today-h")) + " / " + also().join(" | "));
log({ type: "walk" }); await show("today");
ok("4g. the walk finished: the gym leads", txt($("#path-today-h")) === "Gym A" && also().filter(x => /Done today/.test(x)).length === 2, txt($("#path-today-h")) + " / " + also().join(" | "));
tick("Gym A"); log({ type: "prescribed-session", exerciseIds: ["3"] }); await show("today");
ok("4h. all finished: nothing asks to be started again", !$('[data-action="week-session"]') && also().length === 3 && also().every(x => /Done today/.test(x)), also().join(" | "));
fixture({ ...HOME, weekShape: weekOf({ [today]: ["m", "s"] }) }); log({ type: "prescribed-session", exerciseIds: ["1"] }); await show("today");
ok("4i. a finished list never ticks the coach's session", !WS.sessionsDone(WS.todayInWeek().sessions).size);
log({ type: "workout" });
ok("4j. a finished workout does", [...WS.sessionsDone(WS.todayInWeek().sessions)].join() === "s");
fixture({ ...HOME, myExercisesOnHome: {}, weekShape: weekOf({ [today]: ["a"] }) }); await show("today");
ok("4k. control: one session today, Home as it was", !!$('[data-action="week-own"]') && !$("#path-also-h"));
fixture({ ...HOME, weekShape: weekOf({ [today]: ["m", "a"], [other]: ["m"] }) });
ok("4l. a hard day keeps the day's list under Little and often", LAO.homeItems(new Date(), { week: true })[0]?.group === "Morning 15" && !LAO.homeItems().length);

console.log("\nTEST 5 - Your week: a day's screen");
fixture({ prescribedExercises: LISTS, weekShape: weekOf({ [today]: ["a"], [other]: ["b"] }) });
await show("your-week"); await click($(`[data-day="${today}"]`));
await click($$("[data-add-own]").find(b => b.dataset.addOwn === "Morning 15"));
ok("5a. Add to this day adds it, beside Gym A", $$("[data-cur]").map(txt).join() === "Gym A,Morning 15", $$("[data-cur]").map(txt).join());
await click($('[data-add="walk"]'));
ok("5b. and a walk, open to say which", $$("[data-cur]").map(txt).join() === "Gym A,Morning 15,Mindful walk" && pressed($('[data-walk="mindful"]')));
await click($$("[data-up]").find(b => /Morning 15/.test(b.getAttribute("aria-label"))));
ok("5c. Move earlier: Morning 15 first, and it is said", $$("[data-cur]").map(txt).join() === "Morning 15,Gym A,Mindful walk" && /Morning 15 is number 1/.test(txt($("#yw-status"))));
await click($$("[data-every]").find(b => /Morning 15/.test(txt(b))));
ok("5d. nothing stored before Save", names(store.get("weekShape"))(today) === "Gym A");
await click($("#yw-save"));
w = store.get("weekShape");
ok("5e. saved: all three today, and Morning 15 on every day, first", names(w)(today) === "Morning 15 > Gym A > Mindful walk" && names(w)(other) === "Morning 15 > Gym B" && ALL.every(d => /^Morning 15/.test(names(w)(d))), ALL.map(names(w)).join(" | "));
await click($(`[data-day="${today}"]`));
await click($$("[data-off]").find(b => /Gym A/.test(b.getAttribute("aria-label")))); await click($("#yw-save"));
ok("5f. Take off takes one off this day only", names(store.get("weekShape"))(today) === "Morning 15 > Mindful walk");
await click($(`[data-day="${today}"]`)); await click($$("[data-cur]")[0]);
await click($$("[data-own]").find(b => b.dataset.own === "Gym C")); await click($("#yw-save"));
ok("5g. changing which list this day has leaves the other days alone", names(store.get("weekShape"))(today) === "Gym C > Mindful walk" && names(store.get("weekShape"))(other) === "Morning 15 > Gym B", names(store.get("weekShape"))(today) + " / " + names(store.get("weekShape"))(other));
fixture({ prescribedExercises: LISTS, weekShape: weekOf({ [today]: ["a"] }) });
await show("your-week"); await click($(`[data-day="${other}"]`));
await click($$("[data-add-own]").find(b => b.dataset.addOwn === "Morning 15")); await click($("[data-every]")); await click($("#yw-save"));
ok("5i. from a rest day too: Morning 15 added there, every day in one more tap, the gym kept", names(store.get("weekShape"))(other) === "Morning 15" && names(store.get("weekShape"))(today) === "Morning 15 > Gym A", names(store.get("weekShape"))(today));
await show("your-week");
ok("5h. every button on the day's screen has a name", (await click($(`[data-day="${today}"]`)), $$("button").every(b => txt(b) || b.getAttribute("aria-label"))));

console.log("\nTEST 6 - Change today, and what counts as done");
const MON = new Date(2026, 11, 21, 9), TUE = new Date(2026, 11, 22, 9), WED = new Date(2026, 11, 23, 9);
const daily = () => weekOf(Object.fromEntries(ALL.map(d => [d, d === "tue" ? ["m", "a"] : d === "thu" ? ["m", "b"] : ["m"]])));
const on = (d, now) => WS.dayInWeek(d, now).sessions.map(s => s.template.name).join(" > ");
fixture({ prescribedExercises: LISTS, weekShape: daily() });
ok("6a. Wednesday shares Morning 15, so Gym A joins it", WC.anotherDayChoices(TUE).find(c => c.day === "wed")?.kind === "join");
WC.doAnotherDay("wed", TUE);
ok("6b. moved: Tuesday keeps Morning 15, Wednesday has both", on("tue", TUE) === "Morning 15" && on("wed", TUE) === "Morning 15 > Gym A", on("tue", TUE) + " / " + on("wed", TUE));
ok("6c. and it survives a load", WM.sanitizeWeekChanges(store.get("weekChanges"), store.get("weekShape"), TUE)?.days.wed.add === true);
WC.undoToday(TUE);
ok("6d. Undo puts it back", on("tue", TUE) === "Morning 15 > Gym A" && on("wed", TUE) === "Morning 15");
WC.setToday("rest", TUE);
ok("6e. Rest today is all of today", on("tue", TUE) === "");
fixture({ prescribedExercises: LISTS, weekShape: daily() });
store.set("activityLog", [{ id: "t", type: "prescribed-session", status: "completed", completedAt: TUE.toISOString(), exerciseIds: ["1", "2"] }]);
ok("6f. Morning 15 done on Tuesday, the gym missed: Tuesday is not Done", WS.doneThisWeek(WED).tue === false);
ok("6g. and on Wednesday the gym can be caught up, beside Morning 15", WC.catchUpChoices(WED).map(c => c.template.name).join() === "Gym A");
WC.doCatchUp("tue", WED);
ok("6h. caught up: Wednesday has both", on("wed", WED) === "Morning 15 > Gym A", on("wed", WED));
const css = readFileSync(new URL("../css/components/your-week.css", import.meta.url), "utf8");
ok("6i. a day's name never breaks in the middle", /\.yw-day__key \{[^}]*white-space: nowrap/.test(css) && !/\.yw-day__key \{[^}]*[^-]width: 2\.5em/.test(css));

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
