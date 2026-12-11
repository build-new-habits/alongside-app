import { createRequire as __cr } from "node:module";
import { N1_WORDS, n1Counts, withN1Words } from "./n1-words.mjs";
/**
 * tools/verify-path-progress.mjs
 * 11 Dec 2026 v5
 *   N4i HOW-TO GUIDES (overnight queue N4i), re-pointed, not loosened: TEST 5 compares Free's drawings with P-25's guide markers (data-guide-target, letters, colons and hyphens only) taken out of both, as verify-one-look (v12) and verify-path-outside (v7) do. G2 and G3 put markers on Free's Progress (the tabs, Your year, Share your progress); nothing on screen changes. Any other change is still red, and 5m checks the markers are there, so this is about them alone.
 *   N1 WORDING FIXES part 1 (overnight queue N1; Graeme's "yes, before testers", 2 Dec), re-pointed, not loosened: TEST 5 makes N1's approved changes to v686's Free Your impact (tools/n1-words.mjs: no five percent; noreferrer) to the old drawing only, after checking each was there exactly once (5n1). Any other change is still red.
 * 29 Nov 2026 v3
 *   MHRA-WORDING (29 Nov 2026), re-pointed, not loosened: "You tend to feel better after" (W4).
 *
 * v2 - P-34 HOME-CALM (Graeme, 15 Nov: "lately in progress"). Home has no
 *   Lately now, so TEST 4 checks that, and that Progress shows Before and
 *   after near the top: straight after the window's numbers, before the
 *   coach's line and the chart. What-helps is read here (4c).
 *
 * STAGE PATH Session 7 (P-7 PROGRESS-STORY; blueprint D6; P-12's Plan look,
 * Graeme 29 Oct: "I basically want a paying user to look at the app and see
 * it differently"). Drives the real views.
 *
 *   1. Progress, on the Plan, with three or more sessions rated before and
 *      after in the window: Before and after, the bars said in words to a
 *      screen reader, "Better after n of the m sessions you rated", and what
 *      seems to help (a better mood after it twice or more).
 *   2. Two pairs: nothing (two is not a pattern). Outside the window: not
 *      counted.
 *   3. Never a streak, days in a row, "down", a score or "best".
 *   4. v2 (P-34): Home has no Lately; on Progress, Before and after comes
 *      straight after the window's numbers, with what seems to help.
 *   5. Free's Progress, Your year and Your impact: byte for byte as they were
 *      on alongside-v686.
 *   6. On the Plan, Your year and Your impact take the new look: "‹ Back",
 *      one heading, is-plan.
 */
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");
import { execSync } from "node:child_process";
import { writeFileSync, unlinkSync } from "node:fs";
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
const ROOT = new URL("..", import.meta.url).pathname;
const { store } = await import(B + "store.js");
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);
const PR = await import(B + "data/progress-report.js");
const { ProgressView } = await import(B + "views/progress.js");
const { TodayView } = await import(B + "views/today.js");
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};
const main = document.getElementById("main-content");
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const fakeRouter = { history: ["today"], navigate() {}, back() {} };
globalThis.window.router = fakeRouter;
const day = n => new Date(Date.now() - n * 864e5);
const key = d => d.toISOString().split("T")[0];

/** pairs: [[daysAgo, before, after, name]] */
function fixture({ tier = "personal", pairs = [] } = {}) {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Test"); store.set("tier", tier);
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: new Date().toISOString(), textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  store.set("guidanceShownAt", new Date().toISOString());
  const hist = {}, log = [];
  pairs.forEach(([n, before, after, name], i) => {
    const d = day(n); d.setHours(12, 0, 0, 0);
    hist[key(d)] = { energy: 6, mood: before };
    log.push({ id: "p" + i, type: "yoga-session", name, completedAt: d.toISOString(), durationMins: 15, completed: true, moodAfter: after });
  });
  store.set("checkinHistory", hist); store.set("activityLog", log);
}
const progress = () => { main.innerHTML = ""; ProgressView(fakeRouter).mount(main); };
const section = () => main.querySelector(".pr-mood");

// ── 1 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 1 - Before and after, on the Plan");
const FOUR = [[1, 3, 7, "Calming yoga"], [3, 3, 7, "Calming yoga"], [5, 6, 6, "Upper body"], [8, 6, 7, "Upper body"]];
fixture({ pairs: FOUR }); progress();
ok("1a. the section is there, named Before and after", !!section() && txt(section().querySelector("h2")) === "Before and after", txt(main).slice(0, 160));
const svg = section()?.querySelector("svg[role=img]");
ok("1b. the bars are said in words", /^Mood before and after your last 4 sessions: better after 3, the same or lower after 1\.$/.test(svg?.getAttribute("aria-label") || ""), svg?.getAttribute("aria-label"));
ok("1c. Better after 3 of the 4 sessions you rated, in this window", /Better after 3 of the 4 sessions you rated before and after, in the last 30 days\./.test(txt(section())), txt(section()));
ok("1d. what seems to help: a better mood after it twice", /You tend to feel better after Calming yoga\./.test(txt(section())));
ok("1e. a key says which bar is which, in words", /Before\s*After/.test(txt(section().querySelector(".path-lately__key"))));

// ── 2 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 2 - from three, and inside the window");
fixture({ pairs: FOUR.slice(0, 2) }); progress();
ok("2a. two pairs: nothing shown", !section());
fixture({ pairs: [[1, 3, 7, "A"], [3, 3, 7, "B"], [40, 3, 7, "C"], [50, 3, 7, "D"]] }); progress();
ok("2b. sessions outside the 30 days are not counted (two inside: nothing)", !section());
fixture({ pairs: [[1, 3, 7, "A"], [3, 3, 7, "A"], [5, 3, 3, "B"]] }); progress();
ok("2c. control: three inside: shown", !!section() && /Better after 2 of the 3/.test(txt(section())));

// ── 3 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 3 - no streak, no down, no score");
fixture({ pairs: FOUR }); progress();
const words = txt(section()) + " " + (svg?.getAttribute("aria-label") || "");
ok("3a. no streak, days in a row, down, score, best, worst or record", !/streak|in a row|\bdown\b|score|\bbest\b|worst|record|\d+%/i.test(words), words);

// ── 4 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 4 - Lately lives on Progress (P-34)");
fixture({ pairs: FOUR }); main.innerHTML = ""; TodayView(fakeRouter).mount(main);
ok("4a. Home: no Lately, with four sessions rated before and after", !main.querySelector(".path-lately, #path-lately-h"));
fixture({ pairs: FOUR }); progress();
const body = main.querySelector(".progress-body");
const kids = body ? [...body.children] : [];
const at = sel => kids.findIndex(k => k.matches(sel) || k.querySelector?.(sel));
ok("4b. Progress: Before and after comes straight after the window's numbers, before the coach's line and the chart",
  !!section() && at(".pr-mood") > -1 && at(".pr-mood") < kids.length && kids.slice(0, at(".pr-mood")).length <= 1, kids.map(k => k.className || k.tagName).join(" > "));
ok("4c. and says what seems to help", /You tend to feel better after Calming yoga/.test(txt(section())));

// ── 5 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 5 - Free, as it was on v686");
async function asWas(file) {
  let old = "";
  try { old = execSync(`git -C "${ROOT}" show 88fb565:${file}`, { encoding: "utf8", maxBuffer: 1 << 26 }); } catch {}
  if (!old) return null;
  const tmp = new URL(`../${file.replace(/\.js$/, "")}__v686_check.js`, import.meta.url);
  writeFileSync(tmp, old);
  try { return await import(tmp.href); } finally { unlinkSync(tmp); }
}
const draws = {
  "js/views/progress.js": mod => { main.innerHTML = ""; mod.ProgressView(fakeRouter).mount(main); return main.innerHTML; },
  "js/views/annual-reflection.js": mod => { main.innerHTML = ""; const v = mod.AnnualReflectionView(fakeRouter); (v.mount ? v.mount(main) : v.render?.(main)); return main.innerHTML; },
  "js/views/community-impact.js": mod => { main.innerHTML = ""; const v = mod.CommunityImpactView(fakeRouter); (v.mount ? v.mount(main) : v.render?.(main)); return main.innerHTML; },
};
for (const [file, draw] of Object.entries(draws)) {
  const OLD = await asWas(file);
  const NOW = await import(B + file.slice(3));
  fixture({ tier: "free", pairs: FOUR });
  const snap = JSON.stringify(store.data);
  let a = OLD ? (store.data = JSON.parse(snap), store.save(), draw(OLD)) : "";
  const screen = file.split("/").pop().replace(/\.js$/, "");
  if (N1_WORDS[screen]) {   // v4: N1's approved words, to the old drawing only
    const c = n1Counts(screen, a);
    ok(`5n1. N1: v686's Free ${screen} had each approved change exactly once`, c.length > 0 && c.every(n => n === 1), JSON.stringify(c));
    a = withN1Words(screen, a);
  }
  store.data = JSON.parse(snap); store.save();
  let b = draw(NOW);
  // v5: P-25's guide markers only, out of both drawings (as verify-one-look and verify-path-outside).
  if (screen === "progress") ok("5m. Free progress.js now: G2's and G3's markers are there (so only they are set aside)", ["pr-tabs", "pr-year", "share-progress"].every(m => b.includes(` data-guide-target="${m}"`)));
  a = a.replace(/ data-guide-target="[a-z:-]+"/g, ""); b = b.replace(/ data-guide-target="[a-z:-]+"/g, "");
  let at = 0; while (at < a.length && a[at] === b[at]) at++;
  ok(`5. Free ${file.split("/").pop()}: the same, byte for byte`, !!OLD && a === b && a.length > 200, `differs at ${at}: ${a.slice(at - 40, at + 40)} | ${b.slice(at - 40, at + 40)}`);
}

// ── 6 ───────────────────────────────────────────────────────────────────
console.log("\nTEST 6 - the Plan's look, Your year and Your impact");
for (const file of ["js/views/annual-reflection.js", "js/views/community-impact.js"]) {
  fixture({ pairs: FOUR });
  draws[file](await import(B + file.slice(3)));
  const root = main.firstElementChild;
  ok(`6. ${file.split("/").pop()}: is-plan, "‹ Back", one heading`, root?.classList.contains("is-plan") && /^‹ Back$/.test(txt(main.querySelector(".workout-header .btn"))) && main.querySelectorAll("h1").length === 1,
     `${root?.className} | ${txt(main.querySelector(".workout-header .btn"))}`);
}

console.log(`\n${"=".repeat(60)}\nVERIFY-PATH-PROGRESS: ${passes} passed, ${fails} failed\n${"=".repeat(60)}`);
process.exit(fails ? 1 : 0);
