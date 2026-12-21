import { createRequire as __cr } from "node:module";
/**
 * tools/verify-screen-top.mjs
 * 21 Dec 2026 v1
 *
 * SCREEN-TOP (js/screen-top.js; Graeme, 21 Dec: "It should always take you
 * to the top of the screen"). Drives the real router and the real views.
 *
 *   0  Control: without it, a page of Settings does not go to the top (red on
 *      alongside-v802), and the app starts it.
 *   1  Steps inside a view go to the top: Settings, Your week, a ride's
 *      questions (one heading, three steps), Your email to Check your email.
 *   2  The same screen drawn again does not move.
 *
 * The real-browser half, every button on every screen: chromium-screen-top.
 */
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");
import { readFileSync } from "node:fs";
const dom = new JSDOM('<!doctype html><div id="app"><div id="main-content"></div><nav id="bottom-nav"></nav></div>', { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "SVGElement", "MutationObserver"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
globalThis.history = dom.window.history; globalThis.location = dom.window.location;
let tops = 0;
dom.window.scrollTo = o => { if (o && o.top === 0 && o.behavior === "instant") tops++; };

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);
let T = null;
try { T = await import(B + "screen-top.js"); } catch { /* said below */ }
globalThis.window.router = router;

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => { console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`); if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); } };
const main = document.getElementById("main-content");
const wait = ms => new Promise(r => setTimeout(r, ms));
const h1 = () => (main.querySelector("h1")?.textContent || "").trim();
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
const open = async v => { await router.navigate(v); await wait(30); tops = 0; };
const press = async sel => { const b = typeof sel === "string" ? main.querySelector(sel) : sel; if (!b) return "no button"; tops = 0; click(b); await wait(30); return h1(); };

store.init(); agreed(store);
store.set("onboardingComplete", true); store.set("name", "Test"); store.set("tier", "personal");

console.log("\nTEST 0 - the control");
await open("settings");
const was = h1();
ok("0a. without it, a page of Settings is a new screen that stays where it was", (await press('[data-section-open="plan"]')) !== was && tops === 0, `${h1()} ${tops}`);
ok("0b. the app starts it, once, with the shell", (readFileSync(new URL("../js/app.js", import.meta.url), "utf8").match(/^\s*initScreenTop\(\);/gm) || []).length === 1);
if (!T) { ok("js/screen-top.js exists", false); console.log(`\n${passes} passed, ${fails} failed`); process.exit(1); }
T.initScreenTop();

console.log("\nTEST 1 - steps inside a view");
await open("settings");
ok("1a. Settings to Your plan", (await press('[data-section-open="plan"]')) === "Your plan" && tops === 1, `${h1()} ${tops}`);
await open("your-week");
{ const from = h1(); const to = await press([...main.querySelectorAll("button")].find(b => /Build it with me/.test(b.textContent)));
  ok("1b. Your week to its first question", to !== from && to !== "no button" && tops === 1, `${from} > ${to} ${tops}`); }
await open("cycle-session");
{ const from = h1(); await press("[data-ride]");
  ok("1c. a ride: which ride, to what kind: the same heading, a new step", h1() === from && !!main.querySelector("[data-session-type]") && tops === 1, `${h1()} ${tops}`);
  await press("[data-session-type]");
  ok("1d. ... to how long", h1() === from && !!main.querySelector("[data-mins]") && tops === 1, `${h1()} ${tops}`); }

store.set("quietMode", "breathing");
await open("quiet-session");
{ const from = h1(); await press([...main.querySelectorAll("button")].find(b => /^Start 4-7-8/.test(b.getAttribute("aria-label") || b.textContent.trim())));
  ok("1e. a breathing practice, chosen then started: the heading stays, the step is new", h1() === from && tops === 1, `${h1()} ${tops}`); }

console.log("\nTEST 2 - the same screen drawn again stays put");
await open("my-move"); await press('[data-go="for"]');
ok("2pc. What's it for? went to the top", tops === 1, `${h1()} ${tops}`);
{ const from = h1(), old = main.querySelector("h1"); await press("[data-taste]");
  ok("2a. a taste opened: redrawn, same screen, not moved", h1() === from && main.querySelector("h1") !== old && tops === 0, `${h1()} ${tops}`); }
main.innerHTML = '<h1>Breathe in</h1>'; await wait(10); tops = 0;
main.querySelector("h1").textContent = "Breathe out"; await wait(10);
ok("2b. a heading whose words change in place is not a new screen", tops === 0);
main.innerHTML = '<p>One moment</p>'; await wait(10);
ok("2c. nor is a moment with no heading", tops === 0);

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
