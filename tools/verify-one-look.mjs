import { createRequire as __cr } from "node:module";
/**
 * tools/verify-one-look.mjs
 * 03 Dec 2026 v26
 *
 * v26 - N1 WORDING FIXES part 1 (overnight queue N1; Graeme's "yes, before
 *   testers", 2 Dec). TEST 4 makes N1's approved word changes
 *   (tools/n1-words.mjs: no thirty days, Free during the beta or five
 *   percent; the privacy summary's two lines; noreferrer) to v688's drawing
 *   of Free's upgrade, privacy and Your impact pages before comparing, after
 *   checking each was there exactly once (4n1). Any other change is still
 *   red. Nothing loosened.
 *
 * 28 Nov 2026 v25
 *
 * v25 - Row 13a ACCOUNTS, S2. The email step (account-step) is new since
 *   v688 and is not a room: TEST 4 checks that, with accounts off, nobody
 *   is kept on it (the router sends them on).
 *
 * 27 Nov 2026 v24
 *
 * v24 - Row 17 Try the Plan (Graeme, 27 Nov). TEST 4: Free's finish may
 *   carry the Plan trial's offer, once at most (4t), and the upgrade page's
 *   beta line and I'm ready become the trial's line and button and nothing
 *   else (4u); each is taken out before the byte comparison.
 *
 * v23 - WB-NAMES. TEST 4 (noticing): the four practice tiles lose their
 *   aria-labels (WCAG 2.5.3) and nothing else changes on Free (4n).
 *
 * 25 Nov 2026 v22
 *
 * v22 - 11a FREE-CHECKIN-HEAD. TEST 4 takes out Free's new check-in heading
 *   and way back (4h: exactly one, and not there before) before comparing;
 *   any other change on Free is still red. TEST 6 unchanged (the way back is
 *   the same control on both tiers).
 *
 * 24 Nov 2026 v21
 *
 * v21 - S4b TIDY. P-46 S4b TIDY. The five pages whose Free drawings were
 *   removed (Free never reaches them) are checked another way: the router
 *   opens Part of the Plan for Free (4m) and the page holds no tier check
 *   (4m2). Every other page still byte for byte.
 *
 * 25 Nov 2026 v20
 *
 * v20 - P-46 Wave 8. 1c reads the rule with the consent screens added
 *   (.hc-view: no house there either; each has its own way on).
 *
 * 24 Nov 2026 v19
 *
 * v19 - P-46 S6 WORDS. TEST 4 makes the approved word changes
 *   (tools/p46-words.mjs) to v688's drawing before comparing, as v7 does
 *   for the one rename; any other change on Free is still red.
 *
 * 24 Nov 2026 v18
 *
 * v18 - P-46 S5 PLAYER. Free's player is one screen per move by Graeme's
 *   decision (both tiers): TEST 4 checks that (4w), not v688's four steps.
 *
 * 24 Nov 2026 v17
 *
 * v17 - P-46 S4, after merge. 5b: Free's Home is drawn by free-home.js and
 *   wired by today.js; Update check-in is opened from those two only. Found
 *   by the fresh-clone run: 5b finds callers with git grep, and the branch
 *   run could not see free-home.js before it was committed (as v11).
 *
 * 24 Nov 2026 v16
 *
 * v16 - P-46 S4 FREE HOME. Free Home is the coach-led Home by Graeme's
 *   decision (24 Nov), so TEST 4 checks Free today is it (4t), not v688's; the
 *   on-the-plan page is new and Free's only (4otp). Nothing else loosened.
 *
 * 24 Nov 2026 v15
 *
 * v15 - P-44: plan-link-send joins NEW_PLAN_ONLY (Free sent to Progress);
 *   plan-link-back, opened from a link, tells Free it is the Plan's and
 *   keeps nothing (4pb). It is found from git only once committed.
 *
 * v14 - P-39 S2. Making my Move is new since v688 and the Plan's only
 *   (Free is sent Home), so it joins NEW_PLAN_ONLY, as Change today did.
 *   Nothing else loosened.
 *
 * 16 Nov 2026 v13
 *
 * v13 - P-36 MY-LIST-PLAYER. My exercises' player is rebuilt on both tiers
 *   by Graeme's decision (16 Nov, on the mock-up: "Where it applies. Yes"):
 *   the list first, one screen an exercise with the timer at the top. So
 *   TEST 4 checks Free's prescribed-session is the new player (the list,
 *   with Start, and no page model), not v688's; every other room unchanged.
 *
 * 15 Nov 2026 v12
 *
 * v12 - P-25 HOW-TO GUIDES. How do I…? is new since v688 and on both tiers
 *   by Graeme's decision (11 Nov: Help on both tiers, an exception to
 *   leaving Free alone, as In Step was): its heading (help-title) is
 *   agreed, and TEST 4 checks Free sees How do I…?, not a redirect. The
 *   guide markers (data-guide-target, read by Guide me through it only)
 *   are taken out of today's Free drawings before the byte comparison, and
 *   Help in Today's plan's panel (checked to be there once); nothing else.
 *
 * v11 - P-33 (15 Nov). Share your plan is new since v688 and the Plan's
 *   only (Free is sent to Progress), so it joins NEW_PLAN_ONLY. Found by
 *   the fresh-clone run after merge: the branch run before it could not
 *   see the new view, because TEST 4 finds views from git and the file
 *   was not yet committed. Nothing else loosened.
 *
 * v10 - P-31 (review, 15 Nov). TEST 4: Change today is new since v688 and
 *   the Plan's only, so it joins Build a session in NEW_PLAN_ONLY: Free is
 *   sent to its own screen. Nothing else loosened.
 *
 * v9 - P-28 S3. In Step is a programme: 3m opens the next episode (it
 *   opened a movement's scenario) and checks it as a practice that runs:
 *   Exit, and nothing else to go back by. TEST 4: P-28 is on both tiers by
 *   Graeme's decision (05 Nov: "Both tiers", an exception to Stage AWARD's
 *   leave-Free-alone rule), so Free's In Step is the programme (checked to
 *   be it, not compared with v688's room), and Free's Wellbeing differs
 *   from v688 only in In Step's tile (4w). Guide me (S4) is new since
 *   v688 and reached only from the Plan's door; opened on Free with no
 *   session it says where Guide me is, with a way back (4gm). The E lines
 *   (S5) on the upgrade page and arc setup are their only change (4e).
 *
 * v8 - P-26 ONE-BUILD-PAGE re-point (Graeme, 02 Nov: one Build a session
 *   page on the Plan, replacing the builder's ways in there). TEST 4: a view
 *   new since v688 (build-session, the Plan's only) has no v688 copy to
 *   compare; Free must be sent away from it, to its own screen.
 *
 * 05 Nov 2026 v8
 *
 * v8 - P-27 TIDY (Graeme, 05 Nov: "One picker", both tiers). TEST 4 makes the
 *   one approved addition to Free's Log what I did (the Mindful and gentle
 *   group: Yoga, Pilates, Stretching, Meditation, Something else) and no
 *   other; 4g holds that it is that block and nothing else. Nothing loosened.
 *
 * 01 Nov 2026 v7
 *
 * v7 - P-20 re-point, as verify-path-outside v3 (Graeme, 01 Nov: rename
 *   "Body Balance", a trademark, to "Yoga or Pilates class", on both
 *   tiers). TEST 4 makes that one approved change to v688's Free Log what I
 *   did, and to no other screen; its count is held at exactly two; any
 *   other difference is still red. Nothing loosened.
 *
 * v6 - P-13 done: Build a session and the Morning programme leave the list,
 *   which is now empty; TEST 2 holds every Plan screen the router opens.
 *   3r and 3s hold their inner screens.
 *
 * v5 - P-13 Classes (mock-up v1 approved 01 Nov): Classes and the class
 *   player leave P-13's list; 3p holds a class's own page, 3q the player in
 *   a class; 5a says two rooms remain.
 *
 * v4 - P-13 rooms: Core and Yoga & Pilates leave P-13's list (TEST 2 holds
 *   them; 3n-3o their inner screens); 5a says four rooms remain.
 *
 * v3 - P-13 rooms (the mind rooms first, Graeme 31 Oct): In Step, Something
 *   quieter and Breathing leave P-13's list, so TEST 2 now holds them; 5a
 *   says six rooms remain. Breathing and Something quieter are Wellbeing
 *   rooms, so they ask planLook for the look, and TEST 6 proves their
 *   controls are the same on both tiers.
 *
 * v2 - P-13 (Graeme, 31 Oct): Mobility & Conditioning is no longer opened on
 *   the Plan (split into the Stretch door), so it moved from P-13's rooms to
 *   the screens not on the Plan; 5a says so. Nothing loosened.
 *
 * STAGE PATH Session 9 (CLOSE; P-12 F2, F3, F4, F5). Graeme, 29 Oct, after
 * trying v684: "the links I discovered don't always have pills … maze of
 * rooms … no description or purpose … rooms look different … There needs to
 * be this consistency applied to all". Decided 31 Oct: "‹ Back, Exit in a
 * session"; "24 px, left"; every Plan screen outside P-13's rooms, now.
 *
 * jsdom draws no layout, so this gate holds the markup and the CSS rules;
 * tools/chromium-one-look.mjs measures the drawn screen (84 screens, the
 * Plan at text 1 and 2, 0 faults on this version). The scope is
 * tools/one-look-scope.mjs, shared by both.
 *
 *   1. The rules: on the Plan the page heading is 24 px (--text-2xl) at the
 *      left; a room's own way back hides the house; .plan-link is a pill.
 *   2. Every screen the router opens on the Plan (P-13's rooms, the gate
 *      screens and Free's only screens aside), through the real router:
 *      one heading; no emoji; every way back says "‹ Back" (or Exit in a
 *      session) and carries plan-back or plan-exit, and there is one;
 *      no bare words for a button (btn-ghost, home-link) or a link without
 *      a look, but a crisis number in a sentence.
 *   3. The screens inside the rooms, reached by their own buttons: the
 *      Library's shelves, Practices' groups, Your week's days, Progress's
 *      pages, the player in a session, Walk before and during, a walk done.
 *   4. Free: every file this session touched draws Free's screens byte for
 *      byte as alongside-v688 did.
 *   5. Scope: P-13's list is P-13's rooms less the two taken in now (My
 *      exercises, the twelve-week shape); Update check-in is Free's only.
 *   6. The look only. Rooms that must never check the tier (Wellbeing, the
 *      check-in, My exercises, sharing your data; verify-tier, -tiergh,
 *      -door1, -decisions, -plan-claims hold that, unchanged) ask
 *      planLook() (js/plan-look.js) for the look: on both tiers each offers
 *      exactly the same controls, the way back aside. No other file uses
 *      planLook, so nothing reaches it without this proof.
 */
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");
import { withP46Words } from "./p46-words.mjs";
import { N1_WORDS, n1Counts, withN1Words } from "./n1-words.mjs";
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";

const dom = new JSDOM(`<!doctype html><body><div id="app"><main id="main-content"></main></div>
  <nav id="bottom-nav"></nav><button id="hidden-nav-home-btn" class="hidden-nav-escape hidden" aria-label="Back to Today"><span aria-hidden="true">🏠</span></button></body>`, { url: "https://x/" });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "SVGElement", "HTMLInputElement"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
globalThis.requestAnimationFrame = cb => setTimeout(() => cb(0), 0);
globalThis.history = dom.window.history;
globalThis.location = dom.window.location;
globalThis.fetch = dom.window.fetch = async () => ({ ok: false, text: async () => "", json: async () => ({}) });
dom.window.confirm = () => false; globalThis.confirm = () => false;
if (!globalThis.CSS) globalThis.CSS = { escape: s => String(s).replace(/[^a-zA-Z0-9_-]/g, c => "\\" + c) };

const ROOT = new URL("..", import.meta.url).pathname;
const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");
const { router } = await import(B + "router.js");
window.router = router;
const { P13_ROOMS, SESSION_SCREENS, NOT_A_ROOM, NOT_ON_THE_PLAN } = await import(new URL("./one-look-scope.mjs", import.meta.url).href);

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};
const wait = ms => new Promise(r => setTimeout(r, ms));
const main = document.getElementById("main-content");
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
const EMOJI = /\p{Extended_Pictographic}/u;
const AT = new Date().toISOString();

function person(tier = "personal") {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Graeme"); store.set("tier", tier); store.set("guidanceShownAt", AT);
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: AT, textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  store.set("gymEquipment", ["dumbbells-medium", "bench-flat", "gym-membership"]);
  store.set("arc", { active: true, aimId: "sport-without-flaring", startedAt: new Date(Date.now() - 15 * 864e5).toISOString(), strands: [] });
  store.set("activityLog", Array.from({ length: 6 }, (_, i) => ({ id: "a" + i, type: "workout", sessionType: "upper", place: "gym", completedAt: new Date(Date.now() - (i + 1) * 864e5).toISOString(), durationMins: 30, completed: true, moodAfter: 7, exerciseIds: ["push-up"] })));
  const k = new Date().toISOString().split("T")[0];
  store.set("checkinHistory", { [k]: { energy: 6, mood: 6 } }); store.set("lastCheckin", { ...store.get("lastCheckin"), energy: 6, mood: 6, timestamp: AT });
  store.set("savedSessions", [{ id: "own1", name: "Tuesday legs", sessionType: "lower", doses: {}, durationMins: 30, equipment: [], exerciseIds: ["push-up", "plank"], createdAt: AT, lastUsedAt: null }]);
  store.set("generatedSession", { session: { id: "fx", name: "Upper body", type: "workout", sessionType: "upper", exercises: [{ id: "push-up", name: "Push-up", sets: 2, reps: 8, section: "main" }, { id: "plank", name: "Plank", sets: 2, duration: 30, section: "main" }] }, builtAt: AT, inputs: {} });
  store.set("prescribedExercises", [{ id: "p1", name: "Bridge", sets: 2, reps: "10" }]);
  store.set("liftLog", { "goblet-squat": [0, 1, 2].map(i => ({ at: new Date(Date.now() - (20 - i * 7) * 864e5).toISOString(), weight: 20 + i * 2.5, reps: 10, unit: "kg" })) });
  router.history = ["today"]; router.pathStart = null;
}
async function open(route, extra = null) {
  if (route === "coach-proposal") store.set("requestedSessionType", "full");
  if (extra) router.pathStart = extra;
  await router.navigate(route);
  await wait(route === "checkin" ? 2600 : 60);
}

// Headings drawn at the page size at the left by their own rule, before
// Session 9 (Home, the doors, Your week, Progress, Settings, Wellbeing, I
// know what I want). TEST 1f reads each rule; any other heading must sit in
// the Plan's look (.is-plan).
const AGREED_H1 = ["path-h1", "path-greeting", "yw-title", "progress-title", "settings-title", "wb-title", "kw-title", "help-title"];
// A ghost button its own CSS gives an edge is a button (TEST 1e holds the edge).
const EDGED = [".prescribed-remove-btn"];

/** The Plan's one look, as markup: what verify-one-look holds on every screen. */
function look(session) {
  const f = [];
  const shown = el => !el.closest("[hidden],.hidden,.sr-only,.visually-hidden,[inert]");
  const h1s = [...main.querySelectorAll("h1")].filter(shown).filter(h => !h.classList.contains("sr-only"));
  if (h1s.length !== 1) f.push(`${h1s.length} headings`);
  else if (!h1s[0].closest(".is-plan") && !AGREED_H1.some(c => h1s[0].classList.contains(c))) f.push(`heading not in the Plan's look (${h1s[0].className || "no class"})`);
  const words = txt(main);
  const em = words.match(/\p{Extended_Pictographic}/gu);
  if (em) f.push(`emoji ${[...new Set(em)].join(" ")}`);
  const acts = [...main.querySelectorAll("button, a[href]")].filter(shown);
  const said = el => txt(el) || el.getAttribute("aria-label") || "";
  const BACKISH = /^(‹|←|<)?\s*(back|home|exit|today|progress|back to [a-z ]+|✕ exit)$/i;
  const backs = acts.filter(el => !el.matches('[role="tab"],[role="radio"],[aria-pressed]') && (BACKISH.test(txt(el)) || el.matches(".plan-back,.plan-exit")));
  const wrong = backs.filter(el => !((txt(el) === "‹ Back" && el.classList.contains("plan-back")) || (session && txt(el) === "Exit" && el.classList.contains("plan-exit"))));
  if (wrong.length) f.push(`back says ${wrong.map(el => JSON.stringify(txt(el)) + (el.className.match(/plan-(back|exit)/) ? "" : " (no plan-back)")).join(", ")}`);
  if (backs.length > 1) f.push(`${backs.length} ways back`);
  const done = acts.some(el => txt(el) === "Done");
  const navHidden = document.getElementById("bottom-nav").classList.contains("hidden");
  if (navHidden && !backs.length && !done) f.push("no way back");
  const bare = acts.filter(el => !el.closest("nav") && !backs.includes(el) && !el.matches(".plan-link" + EDGED.map(e => "," + e).join(""))).filter(el =>
    el.matches(".btn-ghost, .home-link") ||
    (el.matches("a[href]") && !el.matches(".plan-link, .btn, .path-row, [class*='card'], [class*='row'], [class*='tile']") && !(el.matches('a[href^="tel:"],a[href^="sms:"],a[href^="mailto:"]') && el.closest("p,li"))));
  if (bare.length) f.push(`bare ${bare.slice(0, 4).map(el => JSON.stringify(said(el).slice(0, 30))).join(", ")}`);
  return f;
}

// ── 1 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 1 - the rules");
const css = readFileSync(`${ROOT}css/components/path.css`, "utf8");
const vars = readFileSync(`${ROOT}css/base/variables.css`, "utf8");
const rule = sel => { const i = css.indexOf(sel + " {"); return i < 0 ? "" : css.slice(i, css.indexOf("}", i)); };
ok("1a. on the Plan, the page heading is --text-2xl at the left", /font-size:\s*var\(--text-2xl\)/.test(rule(".is-plan h1:not(.sr-only)")) && /text-align:\s*left/.test(rule(".is-plan h1:not(.sr-only)")), rule(".is-plan h1:not(.sr-only)"));
ok("1b. --text-2xl is 24 px (times the person's text size)", /--text-2xl:\s*calc\(1\.5rem \* var\(--user-text-scale\)\)/.test(vars), (vars.match(/--text-2xl:[^;]*/) || [""])[0]);
ok("1c. a room's own way back hides the house (one way back; v20: the consent screens too)", /body:has\(#main-content \.plan-back, #main-content \.plan-exit(, #main-content \.hc-view)?\) #hidden-nav-home-btn\s*\{\s*display:\s*none/.test(css));
const finishCss = readFileSync(`${ROOT}css/components/finish.css`, "utf8");
ok("1e. Remove on My exercises has an edge (a button, not bare words)", /\.prescribed-view \.prescribed-remove-btn \{[^}]*border: 1px solid/.test(finishCss));
const allCss = execSync(`cat ${ROOT}css/*.css ${ROOT}css/*/*.css`, { encoding: "utf8", maxBuffer: 1 << 26 });
for (const c of AGREED_H1) {
  const blocks = [...allCss.matchAll(new RegExp(`\\.${c}\\s*\\{([^}]*)\\}`, "g"))].map(m => m[1]);
  ok(`1f. .${c}: 24 px (--text-2xl), never centred`, blocks.some(b => /font-size:\s*var\(--text-2xl/.test(b)) && !blocks.some(b => /text-align:\s*center/.test(b)), blocks.join(" | ").replace(/\s+/g, " ").slice(0, 200));
}
ok("1d. a plan-link is a pill", /border-radius:\s*999px/.test(rule(".plan-link")) && /min-height:\s*44px/.test(rule(".plan-link")));

// ── 2 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 2 - every Plan screen the router opens");
const table = (() => { const src = readFileSync(`${ROOT}js/router.js`, "utf8"); const b = src.slice(src.indexOf("const VIEW_NAMES = {")); return b.slice(0, b.indexOf("\n};")); })();
const routes = [...table.matchAll(/^\s*'([a-z0-9/-]+)'\s*:\s*\{/gm)].map(m => m[1])
  .filter(r => !r.startsWith("onboarding") && !NOT_A_ROOM.includes(r) && !P13_ROOMS.includes(r) && !NOT_ON_THE_PLAN.includes(r));
ok("2pc. the screens are read from the router (none left out by hand)", routes.length >= 35 && routes.includes("today") && routes.includes("prescribed") && routes.includes("goal-setup"), routes.length + "");
const visits = [...routes.map(r => [r, null]), ...["stronger", "moving", "stretch", "feel"].map(d => ["path", { door: d }])];
for (const [r, start] of visits) {
  person(); await open(r, start);
  const failed = /Something went wrong loading this page/.test(txt(main)) || !txt(main);
  const f = failed ? ["did not open"] : look(SESSION_SCREENS.includes(router.currentView));
  ok(`2. ${r}${start ? ":" + start.door : ""}${router.currentView !== r ? ` (opens ${router.currentView})` : ""}`, !f.length, f.join("; "));
}

// ── 3 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 3 - the screens inside the rooms");
async function inside(name, route, steps, session = false) {
  person(); await open(route);
  for (const s of steps) { const el = typeof s === "function" ? s() : main.querySelector(s); if (!el) { ok(name, false, `could not reach ${s}`); return; } click(el); await wait(60); }
  const f = look(session);
  ok(name, !f.length, f.join("; "));
}
await inside("3a. a Library shelf", "library", [".library-category-card, [data-category]"]);
await inside("3b. a Practices group", "practices", ["[data-group], .practice-group-card, .practices-group"]);
await inside("3c. Your week: which days", "your-week", ['[data-start="build"]']);
await inside("3d. Progress: a page of its own", "progress", ["[data-pr-page]"]);
await inside("3e. Walk: how long, before it starts", "walk-session", [".ws-type-card, [data-walk-type], .walk-type-card"]);
await inside("3f. Plan import: what I read", "plan-import", []);
await inside("3g. Your arc: what feeds it", "stretch-arc", ["[data-arc-change]"]);
await inside("3h. the player, in a session", "workout", [], true);
await inside("3i. Make it up as I go, in a session", "capture", [], true);
// v3: the mind rooms, before and during a practice.
await inside("3j. Breathing: how long, before it starts", "breathing-session", [".bs-type-card"]);
// The room keeps its place between visits (3j left it on How long), so the next tap is the length.
await inside("3k. Breathing, while it runs", "breathing-session", [() => main.querySelector(".bs-type-card") ? (click(main.querySelector(".bs-type-card")), main.querySelector(".bs-duration-btn")) : main.querySelector(".bs-duration-btn")], true);
await inside("3l. Something quieter: a breathing pattern, while it runs", "quiet-session", ['[data-mode="breathing"]', ".quiet-breathing-card"], true);
await inside("3m. In Step: an episode, while it plays", "in-step", [".instep-next"], true);
// v4: Core and Yoga & Pilates, past their first choice.
await inside("3n. Core: how long, before it starts", "core-session", ["[data-focus]"]);
await inside("3o. Yoga & Pilates: past the first choice", "yoga-session", ["[data-type], [data-focus]"]);
// v6: the last two rooms, past their first screen.
await inside("3r. Build a session: a type chosen", "session-builder", ["[data-type], .sb-type-card"]);
await inside("3s. the Morning programme: its overview", "morning-session", ["#ms-start-btn, [data-slot], .ms-slot-btn"]);
// v5: a class's own page, and the player in a class.
await inside("3p. Classes: a class's own page", "classes", ["[data-class]"]);
person(); await open("classes"); click(main.querySelector("[data-class]")); await wait(40); click(main.querySelector("[data-start]")); await wait(120);
{ const f = look(true); ok("3q. the class player, in a class", router.currentView === "class-player" && !f.length, `${router.currentView} ${f.join("; ")}`); }

// ── 4 ───────────────────────────────────────────────────────────────────

// v8 (P-27, Graeme 05 Nov: "One picker"). The one approved addition to Free's
// Log what I did: the Mindful and gentle group, and nothing else. Every other
// byte is still held; the old markup gains exactly that block before comparing.
function onlyMindfulAdded(a, b) {
  let s = 0; while (s < a.length && a[s] === b[s]) s++;
  let e = 0; while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
  const removed = a.slice(s, a.length - e), added = b.slice(s, b.length - e);
  const words = added.replace(/<[^>]+>/g, " ").replace(/\p{Extended_Pictographic}|\uFE0F|\u2754/gu, " ").replace(/\s+/g, " ").trim();
  return removed.trim() === "" && words === "Mindful and gentle Yoga Pilates Stretching Meditation Something else";
}
console.log("\nTEST 4 - Free, as it was on alongside-v688");
const V688 = "79799cb";
const S4B_TIDIED = ["session-builder-ui", "library", "class-list", "class-player", "mobility-conditioning"];   // v21
const NEW_PLAN_ONLY = ["build-session", "change-today", "plan-share", "my-move", "plan-link-send"];   // P-44 S2 (23 Nov): Send a link to change
//   // v8 (P-26); P-31 (15 Nov): Change today; P-33 (15 Nov): Share your plan
const touched = execSync(`git -C "${ROOT}" diff --name-only ${V688} -- js/views`, { encoding: "utf8" }).split("\n").filter(f => /^js\/views\/[a-z-]+\.js$/.test(f));
ok("4pc. the files this session touched are found from git", touched.length >= 20, touched.join(", "));
const fnOf = Object.fromEntries([...table.matchAll(/'([a-z0-9/-]+)'\s*:\s*\{\s*path:\s*'\.\/views\/([a-z-]+)\.js',\s*fn:\s*'(\w+)'/g)].map(m => [m[2], { route: m[1], fn: m[3] }]));
// The same draw for both: the same random numbers, and the clock read as a clock.
let seed = 1;
const realRandom = Math.random;
async function draw(mod, fn) {
  seed = 1; Math.random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  main.innerHTML = "";
  if (typeof mod[fn] === "function") { const v = mod[fn](router); v.mount(main); }
  else if (typeof mod.render === "function") { main.innerHTML = mod.render(); try { mod.onMount?.(); } catch {} }
  await wait(40);
  Math.random = realRandom;
  return main.innerHTML.replace(/(id="fs-clock"[^>]*>)[^<]*</g, "$1·<");
}
let compared = 0;
for (const file of touched) {
  const name = file.split("/").pop().replace(/\.js$/, "");
  const entry = fnOf[name];
  if (!entry) continue;                     // a view the router does not open by itself
  let old = "";
  try { old = execSync(`git -C "${ROOT}" show ${V688}:${file}`, { encoding: "utf8", maxBuffer: 1 << 26 }); } catch {}
  if (!old && name === "account-step") {   // v25
    person("free"); await router.navigate(entry.route); await wait(80);
    ok(`4ac. Free account-step: new since v688 (row 13a), the email step: off, nobody is kept on it`, router.currentView !== "account", router.currentView);
    continue;
  }
  if (!old && NEW_PLAN_ONLY.includes(name)) {
    person("free"); await router.navigate(entry.route); await wait(80);
    ok(`4. Free ${name}: new since v688, the Plan's only: Free is sent to its own screen`, router.currentView !== entry.route, router.currentView);
    continue;
  }
  // v21 (P-46 S4b TIDY): these pages' Free drawings are gone; Free never
  // reaches them (router.js FREE_MOVED). Checked: the router sends Free to
  // the on-the-plan page, and the page holds no tier check.
  if (S4B_TIDIED.includes(name)) {
    person("free"); await router.navigate(entry.route); await wait(80);
    ok(`4m. Free ${name}: the router opens Part of the Plan instead`, router.currentView === "on-the-plan" && router.planOnly === entry.route, router.currentView);
    ok(`4m2. ${name}: no tier check left in it`, !/\bisPremium\b|\blockedFeature\b/.test(readFileSync(`${ROOT}${file}`, "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "")));
    continue;
  }
  // v15 (P-44 S4): What your physio or trainer changed opens from a link, so Free
  // is not sent away: it is told it is the Plan's, and nothing is kept.
  if (!old && name === "plan-link-back") {
    person("free"); main.innerHTML = "";
    const V = await import(new URL(`../${file}`, import.meta.url).href);
    const before = JSON.stringify(store.get("prescribedExercises"));
    router.planBack = "back=v1.abcdefghij"; await V.PlanLinkBackView(router).mount(main); await wait(20);
    compared++;
    ok("4pb. Free plan-link-back: new since v688 (P-44); says it is the Plan's, keeps nothing", /part of the Plan\. Nothing from the link has been kept\./.test(main.textContent) && JSON.stringify(store.get("prescribedExercises")) === before && store.get("ownPrevious") === null);
    continue;
  }
  // v9 (P-28 S4): Guide me is new since v688, behind the Plan's door.
  if (!old && name === "guide-me") {
    person("free"); main.innerHTML = "";
    const G = await import(new URL(`../${file}`, import.meta.url).href);
    main.innerHTML = G.render(); G.onMount?.(); await wait(20);
    compared++;
    ok("4gm. Free guide-me: new since v688 (P-28); with no session it says where Guide me is, with a way back", /Keep moving › Outside/.test(main.textContent) && !!main.querySelector("#gm-home") && !main.querySelector("#gm-start"));
    continue;
  }
  // v12 (P-25, both tiers by Graeme's decision): Free's Help is How do I…?.
  if (!old && name === "help") {
    person("free"); main.innerHTML = "";
    const H = await import(new URL(`../${file}`, import.meta.url).href);
    router.helpFrom = "today";
    H.HelpView(router).mount(main); await wait(20);
    compared++;
    ok("4h. Free help: How do I…? (both tiers by decision), with nothing of the Plan but Part of the Plan", /How do I/.test(main.textContent) && !/upgrade|subscribe|\u00a3/i.test(main.textContent));
    continue;
  }
  // v16 (P-46 S4, Graeme's decision 24 Nov: Free coach-led): the on-the-plan page is new, Free's only.
  if (!old && name === "on-the-plan") {
    person("free"); router.planOnly = "library"; main.innerHTML = "";
    const OTP = await import(new URL(`../${file}`, import.meta.url).href);
    OTP.OnThePlanView(router).mount(main); await wait(20);
    compared++;
    ok("4otp. Free on-the-plan: new (P-46 S4); what it is, Part of the Plan, See what the Plan adds", /The Library/.test(main.textContent) && /Part of the Plan/.test(main.textContent) && !!main.querySelector("#otp-plan"));
    continue;
  }
  if (!old) { ok(`4. Free ${name}: there on v688`, false); continue; }
  // v18 (P-46 S5, by decision: one screen per move, both tiers): Free's player is the one screen, with Swap and What's left.
  if (name === "workout") {
    person("free"); main.innerHTML = "";
    const WO = await import(new URL(`../${file}`, import.meta.url).href);
    main.innerHTML = WO.render(); await wait(20);
    compared++;
    const isPlayer = !!main.querySelector("#wo-exercise-name");
    ok("4w. Free workout: one screen per move (P-46 S5, by decision), not v688's four steps", !main.querySelector(".wo-steps") && (!isPlayer || (!!main.querySelector(".exercise-card--one") && !!main.querySelector("#wo-swap-btn"))), main.textContent.replace(/\s+/g, " ").slice(0, 120));
    continue;
  }
  // v16 (P-46 S4, by decision): Free's Home is the coach-led Home, not v688's.
  if (name === "today") {
    person("free"); main.innerHTML = "";
    const T = await import(new URL(`../${file}`, import.meta.url).href);
    T.TodayView(router).mount(main); await wait(40);
    compared++;
    ok("4t. Free today: the coach-led Home (P-46 S4, by decision), not v688's", !!main.querySelector(".free-home .path-today") && !main.querySelector(".today-door"));
    continue;
  }
  // v9 (P-28, both tiers by Graeme's decision): Free's In Step is the programme.
  if (name === "in-step") {
    person("free"); main.innerHTML = "";
    const NOWIS = await import(new URL(`../${file}`, import.meta.url).href);
    main.innerHTML = NOWIS.render(); NOWIS.onMount?.(); await wait(20);
    compared++;
    ok("4. Free in-step: the P-28 programme (both tiers by decision), not v688's room", !!main.querySelector(".instep-next, .instep-ep") && !main.querySelector(".is-movement-card"));
    continue;
  }
  // v13 (P-36, both tiers by decision): Free's My exercises is the new player.
  if (name === "prescribed-session") {
    person("free"); main.innerHTML = "";
    store.set("prescribedExercises", [{ id: "ol-1", exerciseId: "glute-bridge", name: "Glute bridge", sets: 2, reps: "10", completedToday: false }]);
    const NOWPS = await import(new URL(`../${file}`, import.meta.url).href);
    main.innerHTML = NOWPS.render(); NOWPS.onMount?.(); await wait(20);
    compared++;
    ok("4. Free prescribed-session: the P-36 player (both tiers by decision), the list first, not v688's pages", !!main.querySelector(".ps-rows .ps-row") && !!main.querySelector("#ps-start-btn") && !main.querySelector("[data-xcard-page]"));
    continue;
  }
  // Both drawn from fresh copies, so neither carries a state from TEST 2 or 3.
  const fresh = async (code, tag) => { const t = new URL(`../${file.replace(/\.js$/, "")}__${tag}_look.js`, import.meta.url); writeFileSync(t, code); try { return await import(t.href); } finally { unlinkSync(t); } };
  const OLD = await fresh(old, "v688");
  const NOW = await fresh(readFileSync(`${ROOT}${file}`, "utf8"), "now");
  person("free"); if (entry.route === "coach-proposal") store.set("requestedSessionType", "full");
  const snap = JSON.stringify(store.data);
  let a = "", b = "";
  try { a = await draw(OLD, entry.fn); } catch (e) { a = "THREW " + e.message; }
  store.data = JSON.parse(snap); store.save();
  try { b = await draw(NOW, entry.fn); } catch (e) { b = "THREW " + e.message; }
  // v12: P-25's markers only (an old file can draw a shared piece, such as Free Home, from today's code).
  a = a.replace(/ data-guide-target="[a-z:-]+"/g, ""); b = b.replace(/ data-guide-target="[a-z:-]+"/g, "");
  a = withP46Words(a);   // v19: P-46 S6's approved words (tools/p46-words.mjs), to the old drawing only
  // v26: N1's approved words (tools/n1-words.mjs), to the old drawing only, each found exactly once first.
  if (N1_WORDS[name]) {
    const c = n1Counts(name, a);
    ok(`4n1. N1: v688's Free ${name} had each approved change exactly once`, c.length > 0 && c.every(n => n === 1), JSON.stringify(c));
    a = withN1Words(name, a);
  }
  // v12: and Help, drawn in Today's plan's panel (the panel covers the shell's Help row), both tiers.
  if (name === "coach-proposal") {
    const hp = /\s*<button type="button" class="help-btn help-btn--panel" data-help-open="panel">[\s\S]*?<\/button>/g;
    ok("4hp. P-25: Today's plan gains Help in its panel, once, and nothing else", (b.match(hp) || []).length === 1);
    b = b.replace(hp, "");
  }
  // v7: the one approved rename, made to the old words only, on Log what I did only.
  if (name === "activity-log") {
    const renames = (a.match(/Body Balance/g) || []).length;
    ok("4r. v688's Free Log what I did named Body Balance exactly twice (label and words): the rename is that and no more", renames === 2, String(renames));
    a = a.replace(/Body Balance/g, "Yoga or Pilates class");
  }
  // v9 (P-28): Free's finish may carry In Step's offer or its line, and
  // nothing else changes. Taken out (and checked to be In Step's) before
  // the byte comparison.
  if (name === "reflect") {
    // Row 17 (27 Nov): or the Plan trial's offer, in place of In Step's.
    const trialCard = /<section class="card reflect-section trial-offer" id="rf-trial"[\s\S]*?<\/section>/g;
    const tc = b.match(trialCard) || [];
    ok("4t. Row 17: Free's finish may carry the Plan trial's offer, once at most", tc.length <= 1 && tc.every(c => /Try the Plan for 14 days/.test(c)), String(tc.length));
    b = b.replace(trialCard, "");
    const isCard = /<(section|aside) class="card instep-card instep-(offer|bline)"[\s\S]*?<\/\1>/g;
    const cards = b.match(isCard) || [];
    ok("4x. P-28: anything new on Free's finish is In Step's offer or line, one at most", cards.length <= 1 && cards.every(c => /In Step/.test(c)), String(cards.length));
    b = b.replace(isCard, "");
  }
  // v9 (P-28 S5): the one E line, where the Plan is chosen and where the
  // arc is set, is the only change to those two screens.
  // Row 17 (Graeme, 27 Nov): the beta's free Plan became a 14-day trial. On the
  // upgrade page, the commitment line and the button change, and nothing else.
  if (name === "upgrade") {
    const pairs = [
      [/<p class="upgrade-body upgrade-body--emphasis">\s*The Plan is free while Alongside is in beta\. You won(&rsquo;|\u2019)t be charged\.\s*<\/p>/, ""],
      [/<button class="btn btn-primary btn-full btn-large"\s*id="upgrade-cta"\s*aria-label="I[^"]*">\s*I(&rsquo;|\u2019)m ready\s*<\/button>/, ""],
    ];
    const newPairs = [
      /<p class="upgrade-body upgrade-body--emphasis" id="upg-trial-line">\s*Try the Plan for 14 days\. No card, and nothing is charged, then or after\.\s*<\/p>/,
      /<button class="btn btn-primary btn-full btn-large"\s*id="upgrade-cta">\s*Try the Plan for 14 days\s*<\/button>/,
    ];
    const had = pairs.every(([re]) => re.test(a)), has = newPairs.every(re => re.test(b));
    ok("4u. Row 17: the upgrade page's beta line and I'm ready become the trial's line and button, and nothing else", had && has, `${had} ${has}`);
    pairs.forEach(([re], i) => { a = a.replace(re, "\u0000T" + i); });
    newPairs.forEach((re, i) => { b = b.replace(re, "\u0000T" + i); });
  }
  if (name === "upgrade" || name === "arc-setup") {
    const isE = /\s*<p class="[^"]*instep-purpose"[^>]*>[\s\S]*?<\/p>/g;
    const es = b.match(isE) || [];
    ok(`4e. P-28: ${name} gains In Step's one E line and nothing else`, es.length === 1 && /In Step/.test(es[0]), String(es.length));
    b = b.replace(isE, "");
  }
  // v9 (P-28): Free's Wellbeing differs from v688 only in In Step's tile.
  if (name === "noticing") {
    const was = ['class="wb-practice k-green" id="noticing-in-step-btn"', "In Step \u2014 short scenarios, three ways to respond, no right step", "Short scenarios. Three ways to respond. No right step."];
    const now = ['class="wb-practice k-orchid" id="noticing-in-step-btn"', "In Step \u2014 short moments about the people around you", "Short moments about the people around you."];
    const each = was.every(w => a.split(w).length === 2);
    ok("4w. P-28: v688's Free Wellbeing had In Step's tile once, and the tile is all that changed", each);
    if (each) was.forEach((w, i) => { a = a.replace(w, now[i]); });
    // v23 (WB-NAMES, 26 Nov, WCAG 2.5.3): the four tiles lose their
    // aria-labels, so each is named by its own words; nothing else changes.
    const labelled = /(<button class="wb-practice k-(?:green|orchid)" id="noticing-[a-z-]+-btn")\s+aria-label="[^"]*">/g;
    ok("4n. WB-NAMES: no practice tile carries a name of its own any more", !/class="wb-practice k-[^>]*aria-label/.test(b) && (a.match(labelled) || []).length === 4);
    a = a.replace(labelled, "$1>");
  }
  // v22 (11a FREE-CHECKIN-HEAD, 25 Nov): Free's check-in gains the heading
  // and the way back the Plan's has ("Check in", "‹ Back"), and nothing else.
  if (name === "checkin") {
    const isHead = /\s*<div class="ci-plan-head">\s*<button type="button" class="btn btn-ghost plan-back" id="ci-back">‹ Back<\/button>\s*<h1 tabindex="-1">Check in<\/h1>\s*<\/div>/g;
    const heads = b.match(isHead) || [];
    ok("4h. 11a: Free's check-in gains one heading and one way back, and that is all", heads.length === 1 && !(a.match(isHead) || []).length, String(heads.length));
    b = b.replace(isHead, "");
  }
  if (name === "activity-log") {
    const g = onlyMindfulAdded(a, b);
    ok("4g. P-27: the only change to Free's Log what I did is the Mindful and gentle group", g);
    if (g) a = b;
  }
  let at = 0; while (at < a.length && a[at] === b[at]) at++;
  compared++;
  ok(`4. Free ${name}: the same, byte for byte`, a === b && a.length > 40, `differs at ${at}: ${a.slice(at - 50, at + 50)} | ${b.slice(at - 50, at + 50)}`);
}
ok("4pc2. compared every touched room the router opens", compared >= 20, compared + "");

// ── 5 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 5 - the scope");
// v2 (P-13): Mobility & Conditioning left the Plan (split into the Stretch door); verify-library-shelf proves nothing on the Plan opens it.
ok("5a. P-13 keeps its rooms but My exercises and the twelve-week shape (taken in by Session 9) and Mobility & Conditioning (no longer on the Plan)", P13_ROOMS.length === 0 && !["in-step", "quiet-session", "breathing-session", "core-session", "yoga-session", "classes", "class-player", "session-builder", "morning-session"].some(r => P13_ROOMS.includes(r)) && !P13_ROOMS.includes("prescribed") && !P13_ROOMS.includes("goal-setup") && !P13_ROOMS.includes("mobility-conditioning") && NOT_ON_THE_PLAN.includes("mobility-conditioning") && NOT_ON_THE_PLAN.includes("checkin-mini"), P13_ROOMS.join(", ") || "(none left)");
const callers = execSync(`git -C "${ROOT}" grep -n "navigate('checkin-mini')\\|data-action=\\"checkin-mini\\"" -- js`, { encoding: "utf8" }).trim().split("\n");
// v17 (P-46 S4): Free's Home is drawn by free-home.js and wired by today.js.
ok("5b. Update check-in is opened only from Free's Home (free-home.js draws it, today.js wires it)", callers.some(l => l.startsWith("js/views/free-home.js")) && callers.every(l => l.startsWith("js/views/free-home.js") || l.startsWith("js/views/today.js")), callers.join(" | "));
person(); await open("today");
ok("5c. the Plan's Home does not offer it", !main.querySelector('[data-action="checkin-mini"]') && !!main.querySelector(".path-home, [class*='plan-home']"), txt(main).slice(0, 80));

// ── 6 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 6 - the look only, where the tier is never checked");
const LOOK_ONLY = { "js/views/breathing-session.js": "breathing-session", "js/views/quiet-session.js": "quiet-session", "js/views/noticing.js": "noticing", "js/views/journal-entry.js": "journal-entry", "js/views/checkin.js": "checkin",
  "js/views/prescribed.js": "prescribed", "js/views/prescribed-session.js": "prescribed-session", "js/views/progress-share.js": "progress-share" };
const users = execSync(`git -C "${ROOT}" grep -l "planLook" -- js`, { encoding: "utf8" }).trim().split("\n").filter(f => f !== "js/plan-look.js").sort();
ok("6a. planLook is used only in the rooms this test proves", JSON.stringify(users) === JSON.stringify(Object.keys(LOOK_ONLY).sort()), users.join(", "));
const BACK_IDS = /^(prescribed-back-top|prescribed-back-bottom|sh-back|ci-back|bs-back-btn|quiet-back-btn)$/;
// The share screen's 90 days is the Plan's by the tier table (windowsFor; verify-tier holds it): contents, not the look.
const TABLED = /^sh-w-90$/;
const controls = () => [...document.querySelectorAll("#app button, #app a[href], #app input, #app select, #app textarea, .ci-panel button, .ci-panel input")]
  .filter(el => !el.closest("[hidden]") && !el.classList.contains("plan-back") && !el.matches(".je-back-btn") && !BACK_IDS.test(el.id) && !TABLED.test(el.id))
  .map(el => el.id || [...el.attributes].filter(a => a.name.startsWith("data-")).map(a => `${a.name}=${a.value}`).join(",") || el.getAttribute("href") || `${el.name}=${el.value}` || txt(el))
  .sort();
for (const [file, route] of Object.entries(LOOK_ONLY)) {
  const seen = {};
  for (const tier of ["free", "personal"]) {
    person(tier);
    seed = 7; const keep = Math.random; Math.random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    await open(route);
    Math.random = keep;
    // The check-in's first question arrives as a message does, a few seconds in.
    for (let i = 0; route === "checkin" && i < 40 && !document.querySelector(".ci-panel button"); i++) await wait(250);
    seen[tier] = controls();
  }
  const extra = seen.personal.filter(c => !seen.free.includes(c)), less = seen.free.filter(c => !seen.personal.includes(c));
  ok(`6. ${route}: the same controls on both tiers`, !extra.length && !less.length && seen.free.length > 0, `Plan adds ${JSON.stringify(extra)}; Plan lacks ${JSON.stringify(less)}`);
}

console.log(`\n${"=".repeat(60)}\nVERIFY-ONE-LOOK: ${passes} passed, ${fails} failed\n${"=".repeat(60)}`);
process.exit(fails ? 1 : 0);
