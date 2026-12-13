/**
 * tools/verify-n1-wording.mjs
 * 13 Dec 2026 v2
 *
 * v2 - IMPACT-HIDDEN (Graeme, 13 Dec). Re-pointed, not loosened: while
 *   data/impact-shown.js hides Your impact, 2c and 2e hold that the impact
 *   row is absent from the tier table and Settings (nothing about voting is
 *   offered); when it is shown again they hold it is there, as before. The
 *   five percent checks are unchanged, and the Your impact page itself is
 *   still drawn and checked below.
 *
 *
 * N1 WORDING FIXES, PART 1 (overnight queue N1; go-to-market v2, section 7,
 * Graeme's "yes, before testers", 2 Dec 2026; Your steps, step 13, items 4,
 * 5, 6 and 9). Driven through the real screens on jsdom:
 *
 *   1. The upgrade page no longer says "Free during the beta" or "thirty
 *      days" (the offer is Try the Plan for 14 days, no card).
 *   2. No "five percent" promise anywhere a person can read it: the upgrade
 *      page (Free and the Plan), Settings (the Your impact row and Your
 *      plan, both tiers), the tier table and the Your impact page. Charity
 *      agreements don't exist yet, so nothing may promise a share of money.
 *   3. The privacy summary no longer mentions sleep (the check-in stopped
 *      asking, checkin.js v33) and no longer says everything can be changed
 *      (a journal entry can only be deleted).
 *   4. Every link that opens outside the app in a new tab carries
 *      rel="noopener noreferrer": the three that didn't (Read the full
 *      story, How this works, Find a video on YouTube) are driven on their
 *      screens, and every target="_blank" anchor in js/ is read as well.
 *
 * Each part has a control that the screen really drew (so an empty screen
 * can't pass), and was red on alongside-v767 before the change.
 */
import { createRequire as __cr } from "node:module";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { agreed } from "./agreed.mjs";
import { settingsFind } from "./settings-open.mjs";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");

const dom = new JSDOM('<!doctype html><body><div id="app"><main id="main-content"></main></div></body>', { url: "https://x/" });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
globalThis.requestAnimationFrame = cb => setTimeout(() => cb(0), 0);
globalThis.history = dom.window.history;
globalThis.location = dom.window.location;
globalThis.fetch = dom.window.fetch = async () => ({ ok: false, text: async () => "", json: async () => ({}) });

const ROOT = new URL("../", import.meta.url);
const B = new URL("js/", ROOT).href;
const { store } = await import(B + "store.js");

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 400)}`); }
};
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const tap = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
const PERCENT = /five percent|5\s?%|\bpercent\b/i;

function person(tier) {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Pat"); store.set("tier", tier);
  store.set("consent.ageGroup", "adult");
}
const box = document.getElementById("main-content");
const fakeRouter = { navigate() {}, back() {}, history: ["x"] };

// ── 1 and 2. THE UPGRADE PAGE ───────────────────────────────────────────
console.log("\nTEST 1 - the upgrade page: no beta, no thirty days, no five percent");
const U = await import(B + "views/upgrade.js");
person("free");
const free = document.createElement("div"); free.innerHTML = U.render();
const freeT = txt(free);
ok("1pc. control: the Free page drew the offer (Try the Plan for 14 days, no card) and the price",
   /Try the Plan for 14 days/.test(freeT) && /No card/.test(freeT) && /a month/.test(freeT), freeT.slice(0, 300));
ok("1a. no \"Free during the beta\"", !/during the beta/i.test(freeT), freeT);
ok("1b. no \"thirty days\"", !/thirty days|30 days/i.test(freeT), freeT);
ok("1c. it still says the payment terms are shown and agreed first", /payment terms/.test(freeT));
ok("2a. Free: no five percent", !PERCENT.test(freeT), freeT);
person("personal");
const paid = document.createElement("div"); paid.innerHTML = U.render();
const paidT = txt(paid);
ok("2pc. control: the Plan's page drew (You have a Plan)", /You have a Plan/.test(paidT), paidT.slice(0, 200));
ok("2b. the Plan: no five percent", !PERCENT.test(paidT), paidT);

// ── 2. SETTINGS, THE TIER TABLE ─────────────────────────────────────────
console.log("\nTEST 2 - Settings and the tier table: no five percent");
const { SettingsView } = await import(B + "views/settings.js");
const T = await import(B + "data/tier-table.js");
const tableT = txt(Object.assign(document.createElement("div"), { innerHTML: T.tierTableHtml() }));
const { IMPACT_SHOWN } = await import(B + "data/impact-shown.js");
ok(`2c. the tier table drew (control), with the impact row ${IMPACT_SHOWN ? "in it" : "left out while Your impact is hidden"}`, /Wellbeing/.test(tableT) && T.TIER_TABLE.some(r => r.id === "impact") === IMPACT_SHOWN && /Your impact/.test(tableT) === IMPACT_SHOWN, tableT.slice(0, 200));
ok("2d. the tier table: no five percent, in what it shows or what it says", !PERCENT.test(tableT) && T.TIER_TABLE.every(r => !PERCENT.test(JSON.stringify([r.area, r.free, r.plan, r.says || ""]))), tableT);
for (const tier of ["free", "personal"]) {
  person(tier);
  box.innerHTML = ""; SettingsView(fakeRouter).mount(box);
  const impact = settingsFind(box, '[data-action="nav-impact"]');
  ok(`2e. ${tier}: the Your impact row ${IMPACT_SHOWN ? "is there (control), and says no five percent" : "is not offered while Your impact is hidden"}`, IMPACT_SHOWN ? (!!impact && /Your impact/.test(txt(impact)) && !PERCENT.test(txt(impact))) : (!impact && !box.querySelector('[data-action="nav-impact"]')), txt(impact));
  const planRow = settingsFind(box, '[data-open="about-plan"]');
  tap(planRow);
  const planT = txt(box);
  ok(`2f. ${tier}: Your plan opened (control) and promises no five percent`, /You are on/.test(planT) && !PERCENT.test(planT), planT.slice(0, 600));
}

// ── 2. YOUR IMPACT ──────────────────────────────────────────────────────
console.log("\nTEST 2 - the Your impact page: no five percent");
const CI = await import(B + "views/community-impact.js");
for (const tier of ["free", "personal"]) {
  person(tier);
  box.innerHTML = ""; CI.CommunityImpactView(fakeRouter).mount(box);
  const ciT = txt(box);
  ok(`2g. ${tier}: the page drew its credits (control) and promises no five percent`, /Your credits/.test(ciT) && /Credits per session/.test(ciT) && !PERCENT.test(ciT), ciT);
  const how = box.querySelector('a[href*="/impact/"]');
  ok(`4a. ${tier}: How this works carries noopener noreferrer`, !!how && /\bnoopener\b/.test(how.rel) && /\bnoreferrer\b/.test(how.rel), how?.outerHTML);
}

// ── 3. THE PRIVACY SUMMARY ──────────────────────────────────────────────
console.log("\nTEST 3 - the privacy summary: no sleep, and only what can be changed");
const PV = await import(B + "views/privacy.js");
person("free");
const pv = document.createElement("div"); pv.innerHTML = PV.render();
const pvT = txt(pv);
ok("3pc. control: the summary drew What the app keeps and Your rights", /What the app keeps/.test(pvT) && /Your rights/.test(pvT) && /check-ins/.test(pvT), pvT.slice(0, 200));
ok("3a. no sleep", !/sleep/i.test(pvT), pvT);
ok("3b. not \"anything you told me can be changed\"", !/anything you told me can be changed/i.test(pvT), pvT);
const correct = [...pv.querySelectorAll("li")].map(txt).find(t => /^Correct it:/.test(t)) || "";
ok("3c. Correct it says what Settings changes, and that a journal entry can't be changed, only deleted",
   /Settings/.test(correct) && /journal entry can.t be changed, only deleted/i.test(correct), correct);

// ── 4. OUTSIDE LINKS ────────────────────────────────────────────────────
console.log("\nTEST 4 - links that open outside the app carry noreferrer");
person("personal");
box.innerHTML = ""; SettingsView(fakeRouter).mount(box);
tap(settingsFind(box, '[data-open="about-story"]'));
const story = box.querySelector('a[href*="/about/"]');
ok("4b. Why Alongside exists: Read the full story carries noopener noreferrer", !!story && /\bnoopener\b/.test(story.rel) && /\bnoreferrer\b/.test(story.rel), story?.outerHTML || txt(box).slice(0, 200));

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) { const p = d + "/" + f; if (statSync(p).isDirectory()) walk(p); else if (p.endsWith(".js")) files.push(p); }
})(new URL("js", ROOT).pathname);
const missing = [];
let anchors = 0;
for (const f of files) {
  const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/<a\b[^>]*?target=["']_blank["'][^>]*>/g)) {
    anchors++;
    if (!/rel=["'][^"']*\bnoopener\b[^"']*\bnoreferrer\b/.test(m[0])) missing.push(f.replace(new URL("", ROOT).pathname, "") + ": " + m[0].replace(/\s+/g, " ").slice(0, 120));
  }
}
ok("4c. control: the scan found the app's new-tab links (more than ten)", anchors > 10, String(anchors));
ok("4d. every new-tab link in js/ says rel=\"noopener noreferrer\"", missing.length === 0, missing.join("\n        "));

console.log(`\n${"=".repeat(60)}\nVERIFY-N1-WORDING: ${passes} passed, ${fails} failed\n${"=".repeat(60)}`);
process.exit(fails ? 1 : 0);
