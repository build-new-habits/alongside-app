/**
 * tools/verify-session-claims.mjs
 * 12 Dec 2026 v1
 *
 * HEALTH-CLAIMS (Graeme, 12 Dec 2026: "If you see a health claim like the
 * blood pressure, please adjust. Something like walking outside can be
 * good for us in many ways, and have many health benefits - it's true,
 * helpful, and generic.").
 *
 * Found 12 Dec by the N5 Holds draft: the Nature walk's coach opening
 * claimed "reduced cortisol, improved mood, lower blood pressure" and that
 * "the research is consistent and the effect is quick"; the swim's sore
 * lower back note said "Your lower back benefits from swimming. Backstroke
 * in particular decompresses the spine." Both are claims about health
 * that Alongside can't make (no health claims; MHRA scope). The old words
 * are archived in BNH-Files Archive/health-claims_12dec2026/.
 *
 * TEST 0 proves the scan reaches the files and catches the old words.
 * TEST 1 scans the shipped text of the walk, swim, run and cycle sessions
 * (comments stripped, as verify-wellbeing-claims does, so a note about a
 * removal may name it). TEST 2 drives the real screens: Walk > Nature
 * walk > 20 minutes shows the new opening; Swim with a sore lower back
 * shows the new note.
 *
 * Red on alongside-v783 (1b, 2b, 2c, 3b, 3c fail).
 */
import fs from "node:fs";
import { createRequire as __cr } from "node:module";
const { JSDOM } = __cr(import.meta.url)("jsdom");
const dom = new JSDOM('<!doctype html><html><body><div id="app"><header id="app-header"></header><main id="main-content"></main><nav id="bottom-nav"></nav></div><div id="sr-announcer"></div></body></html>', { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "sessionStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "Blob", "MutationObserver", "getComputedStyle", "DOMParser", "HTMLInputElement", "HTMLTextAreaElement"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: /reduce/.test(q), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
globalThis.matchMedia = dom.window.matchMedia;
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {}; dom.window.scrollBy = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
for (const [k, v] of [["requestAnimationFrame", cb => setTimeout(() => cb(Date.now()), 0)], ["cancelAnimationFrame", id => clearTimeout(id)]]) {
  dom.window[k] = v; Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
}
globalThis.history = dom.window.history; globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s) };
dom.window.confirm = () => false; globalThis.confirm = () => false;
dom.window.alert = () => {}; globalThis.alert = () => {};
globalThis.fetch = async () => ({ ok: false, json: async () => ({}) });
dom.window.speechSynthesis = undefined;
Object.defineProperty(dom.window.navigator, "vibrate", { value: () => true, configurable: true, writable: true });
process.on("unhandledRejection", () => {});


const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);
const RF = await import(B + "data/red-flag.js");
window.router = router; globalThis.router = router;
router.init();

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 300)}`); }
};
const root = new URL("../", import.meta.url);
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
const BANNED = /blood pressure|cortisol|measurabl|research is consistent|the effect is quick|decompress|benefits from swimming|improved mood|boosts? (your )?immun|lowers? (your )?(risk|stress)/i;
const FILES = ["js/views/walk-session.js", "js/views/swim-session.js", "js/views/running-session.js", "js/views/cycle-session.js"];

const NEW_WALK = "Walking outside can be good for you in many ways, and has many health benefits. I'll prompt you to notice what's around you as you go.";
const NEW_SWIM = "Many people find swimming a comfortable way to move with a sore lower back. Backstroke keeps your back long, with the water holding you.";

console.log("\nTEST 0 - the scan reaches real files and would catch a claim");
ok("0a. every file named here exists", FILES.every(f => fs.existsSync(new URL(f, root))));
ok("0b. REVERSAL: the pattern catches the removed words",
   BANNED.test("Being outside has measurable benefits — reduced cortisol, improved mood, lower blood pressure.") &&
   BANNED.test("Backstroke in particular decompresses the spine.") && !BANNED.test(NEW_WALK) && !BANNED.test(NEW_SWIM));
ok("0c. comments are stripped, so a note explaining a removal is allowed", !BANNED.test(strip("/* removed: lower blood pressure */ const a = 1;")));

console.log("\nTEST 1 - no shipped session text makes a health claim");
for (const f of FILES) {
  const lines = strip(fs.readFileSync(new URL(f, root), "utf8")).split("\n");
  const hits = lines.map((l, i) => [i + 1, l]).filter(([, l]) => BANNED.test(l));
  ok(`1. ${f}`, hits.length === 0, hits.slice(0, 3).map(([n, l]) => `line ${n}: ${l.trim().slice(0, 110)}`).join("\n        "));
}

const main = document.getElementById("main-content");
const $ = s => document.querySelector(s);
const txt = () => (main?.textContent || "").replace(/\s+/g, " ").trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
const click = async s => { const el = $(s); el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true })); await sleep(40); return !!el; };
function person(seed) {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Sam"); store.set("tier", "personal");
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: new Date().toISOString(), textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  seed?.(); router.history = []; router.currentView = null;
}
async function go(view) { await router.navigate(view); await sleep(60); }

console.log("\nTEST 2 - Walk > Nature walk > 20 minutes, the real screen");
person(); await go("today"); await go("walk-session");
const t1 = await click('[data-type="nature"]'); const t2 = await click('[data-mins="20"]');
const walk = txt();
ok("2a. the walk reached its overview (self-check: the fixture reaches the Nature walk)", t1 && t2 && /Nature walk/.test(walk) && !!$("#ws-start-btn"), walk.slice(0, 200));
ok("2b. the new opening is shown, word for word", walk.includes(NEW_WALK), walk.slice(0, 300));
ok("2c. no blood pressure, cortisol or research claim on screen", !BANNED.test(walk));

console.log("\nTEST 3 - Swim with a sore lower back, the real screen");
person(() => { store.set("conditions", ["lower-back"]); store.set("conditionPainScores", { "lower-back": 5 });
  store.set("redFlag", { screenedAt: new Date().toISOString(), areas: ["lower-back"], textVersion: RF.RED_FLAG_VERSION, level: null, flaggedAt: null, clearedAt: null }); });
await go("today"); await go("swim-session");
for (let i = 0; i < 6 && !$("#ss-start-btn"); i++) {
  const next = $("#ss-start-swim-btn") || $(".ws-type-card") || $("[data-mins]");
  if (!next) break; next.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true })); await sleep(40);
}
const swim = txt();
ok("3a. the swim reached its screen before Start swim (self-check: not the red-flag questions)", !!$("#ss-start-btn") && !/three quick questions/.test(swim), swim.slice(0, 200));
ok("3b. the new lower back note is shown, word for word", swim.includes(NEW_SWIM), swim.slice(0, 400));
ok("3c. no decompression or benefit claim on screen", !BANNED.test(swim));

console.log(`\n${"=".repeat(60)}\nVERIFY-SESSION-CLAIMS: ${passes} passed, ${fails} failed\n${"=".repeat(60)}`);
process.exit(fails ? 1 : 0);
