/**
 * tools/verify-adult-aims.mjs
 * 13 Dec 2026 v1
 *
 * The weight and shape aims, released 13 Dec (Graeme: "Don't wait for the
 * reviewer"), are adultOnly: an adult who chose Lose weight is offered them
 * in the arc's set-up; the 16-17 version never is, in the suggestions or in
 * None of these, show me everything (CAP Code 13.3, from the independent
 * check). Driven through the real arc set-up screen.
 *
 * Red on alongside-v787 (the aims were held: not offered to anyone).
 */
import { agreed } from "./agreed.mjs";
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
const RF = await import(B + "data/red-flag.js");
const SB = await import(B + "session-builder.js");

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};
const wait = ms => new Promise(r => setTimeout(r, ms));
const main = document.getElementById("main-content");
const $ = s => main.querySelector(s);
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true }));
const AR = await import(B + "data/arc-readback.js");
const A = await import(B + "data/aims.js");
const { CoachProposalView } = await import(B + "views/coach-proposal.js");
const { ArcSetupView } = await import(B + "views/arc-setup.js");

function fixture(extra = {}) {
  localStorage.clear(); store.init(); agreed(store);
  gate.endGateSession();
  store.set("onboardingComplete", true); store.set("name", "Mo"); store.set("tier", "personal");
  store.set("equipment", []); store.set("homeEquipment", []);
  store.set("conditions", []); store.set("conditionPainScores", {});
  for (let i = 0; i < 5; i++) gate.recordAcknowledgement("fixture");
  gate.endGateSession();
  for (const [k, v] of Object.entries(extra)) store.set(k, v);
}

const rtr = { history: ["x"], navigate() {}, back() {} };
const shown = () => [...main.querySelectorAll("[data-aim]")].map(b => b.dataset.aim);
const SHAPE = ["change-shape", "look-feel-stronger"];
function person(group) {
  fixture({ goals: ["lose-weight", "build-muscle"] });
  const c = store.get("consent") || {};
  store.set("consent", { ...c, ageConfirmed: true, ageGroup: group });
}
console.log("\nTEST 1 - an adult who chose Lose weight and Build muscle");
person("adult");
main.innerHTML = ""; ArcSetupView(rtr).mount(main); await wait(30);
const adult = shown();
ok("1pc. control: the arc's aims are on screen", adult.length >= 3, adult.join());
ok("1a. Change shape and Look and feel stronger are offered", SHAPE.every(id => adult.includes(id)), adult.join());
ok("1b. in the checked words: Change shape slowly, and be kind to yourself along the way", /Change shape slowly, and be kind to yourself along the way/.test(txt(main)) && !/without hating it/.test(txt(main)));
console.log("\nTEST 2 - the 16-17 version, same goals");
person("young-16");
main.innerHTML = ""; ArcSetupView(rtr).mount(main); await wait(30);
const young = shown();
ok("2pc. control: aims are on screen", young.length >= 3, young.join());
ok("2a. neither is suggested", !SHAPE.some(id => young.includes(id)), young.join());
click(main.querySelector("#as-all-btn")); await wait(30);
const all = shown();
ok("2b. nor in None of these, show me everything (the rest of the list is there)", all.length > young.length && !SHAPE.some(id => all.includes(id)), all.join());

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
