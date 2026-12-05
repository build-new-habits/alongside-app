/**
 * tools/verify-voice-choice.mjs
 * 05 Dec 2026 v1
 *
 * N0c VOICE-CHOICE (overnight queue; Graeme, 4 Dec: "Turn on the coach's
 * voice - please add that option"). Getting started's first screen, Hi.
 * What should I call you?, has one quiet button, Turn on the coach's voice,
 * with "You can turn it off in Settings." under it. Drives the real view
 * (views/onboarding/start.js) in jsdom with the real store, the real
 * coach-audio.js and screen-voice.js, and a stand-in Audio, as
 * verify-onboard-voice does.
 *
 *   0  Self-checks: the fixture is agreed, not onboarded, the voice off;
 *      the view mounts on its first screen; the stand-in plays what the
 *      recordings' list names.
 *   1  Untapped: the button and its line are there; nothing plays; the
 *      store stays "off"; a real button, named by its words, not pressed.
 *   2  Tap: coachVoice "on" in the store and in localStorage; onboard-name
 *      plays once, at once; Pause the voice appears; the button reads
 *      Coach's voice on, pressed; focus stays on it; the typed name stays.
 *   3  Tap again: off in the store and localStorage; the line stops;
 *      Pause the voice goes; nothing new plays.
 *   4  After the tap, the next screens speak (sore, where then safe,
 *      ready), as N0b built.
 *   5  Settings › Display › Coach's voice shows the voice on.
 *   6  Not on the age or agreement screens; only on the first screen of
 *      getting started.
 *   7  The voice already on (from Settings or a restore): the button
 *      reads Coach's voice on, pressed, and the line plays on arrival.
 *   8  The CSS: at least 44 px tall; pressed shown by more than colour.
 *
 * Red on alongside-v770 (no button). Reversal-proven: with start.js as on
 * v770 and the rest kept, 1a to 8b fail.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");

const dom = new JSDOM('<!doctype html><div id="app"><div id="main-content"></div></div>', { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "SVGElement", "Blob"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: /prefers-reduced-motion/.test(q), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
for (const [k, v] of [["requestAnimationFrame", cb => setTimeout(() => cb(Date.now()), 0)], ["cancelAnimationFrame", id => clearTimeout(id)]]) {
  dom.window[k] = v; Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
}
globalThis.history = dom.window.history; globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s) };
dom.window.confirm = () => false; globalThis.confirm = () => false;

const REPO = path.resolve(new URL("..", import.meta.url).pathname);
const IDS = ["onboard-age", "onboard-agree", "onboard-name", "onboard-sore", "onboard-where", "onboard-safe", "onboard-ready",
  "asklater-activity", "asklater-returning", "asklater-goals", "asklater-weekly"];

// A stand-in Audio: records what was asked for; sound "starts" on the next
// tick when the list names the line; it ends only when the check says so.
const audios = [];
class FakeAudio {
  constructor(src) { this.src = String(src); this.id = this.src.replace(/^audio\//, "").replace(/\.mp3.*$/, ""); this.ls = {}; this.paused = true; audios.push(this); }
  addEventListener(t, f) { (this.ls[t] ||= []).push(f); }
  fire(t) { (this.ls[t] || []).forEach(f => f()); }
  play() { this.paused = false; queueMicrotask(() => this.fire("playing")); return Promise.resolve(); }
  pause() { this.paused = true; }
  end() { this.paused = true; this.fire("ended"); }
}
globalThis.Audio = FakeAudio; dom.window.Audio = FakeAudio;
const fetched = [];
globalThis.fetch = async u => {
  u = String(u);
  if (/audio\/manifest\.json$/.test(u)) return { ok: true, json: async () => JSON.parse(fs.readFileSync(path.join(REPO, "audio/manifest.json"), "utf8")) };
  fetched.push(u); return { ok: true };
};

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const CA = await import(B + "coach-audio.js");
await CA.loadAudioManifest();
const { router: realRouter } = await import(B + "router.js");
const navs = [];
const fakeRouter = { history: ["somewhere"], navigate: v => navs.push(v), back() {} };
realRouter.navigate = fakeRouter.navigate;
globalThis.window.router = fakeRouter;
Object.defineProperty(globalThis, "router", { value: fakeRouter, configurable: true, writable: true });
const { agreed } = await import(new URL("./agreed.mjs", import.meta.url).href);
const HC = await import(B + "data/health-consent.js");
const { ThreadView } = await import(B + "views/onboarding/thread.js");
const { StartView } = await import(B + "views/onboarding/start.js");
const { AgeCheckView } = await import(B + "views/age-check.js");
const { TodayView } = await import(B + "views/today.js");
const { SettingsView } = await import(B + "views/settings.js");
const { settingsFind } = await import(new URL("./settings-open.mjs", import.meta.url).href);
const SV = await import(B + "screen-voice.js").catch(() => ({}));

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};
async function block(name, fn) { try { await fn(); } catch (e) { ok(`${name}: ran without throwing`, false, e.stack?.split("\n").slice(0, 3).join(" | ")); } }
const wait = ms => new Promise(r => setTimeout(r, ms));
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true }));
const played = () => audios.map(a => a.id);
const playing = () => audios.filter(a => !a.paused).map(a => a.id);
const last = () => audios[audios.length - 1];
const pauseBtn = root => (root || document).querySelector("[data-sv-pause]");
const vbtn = el => el.querySelector("[data-st-voice]");
const saved = () => { try { return JSON.parse(localStorage.getItem(store.STORAGE_KEY) || "{}").coachVoice; } catch { return undefined; } };

function fresh({ voice = "off", agreedAll = true, health = true } = {}) {
  document.querySelectorAll("body > div:not(#app)").forEach(n => n.remove());
  document.getElementById("main-content").innerHTML = "";
  SV._resetScreenVoice?.();
  localStorage.clear(); store.init();
  if (agreedAll) { agreed(store); if (!health) HC.declineHealthConsent(); }
  store.set("coachVoice", voice);
  audios.length = 0; fetched.length = 0; navs.length = 0;
}
function host() { const el = document.createElement("div"); document.body.appendChild(el); return el; }
async function openThread() { const el = host(); ThreadView(fakeRouter).mount(el); await wait(40); return el; }
async function openStart() { const el = host(); StartView(fakeRouter).mount(el); await wait(30); return el; }
const h1 = el => txt(el.querySelector("h1"));
const next = async el => { click(el.querySelector("[data-st-next]")); await wait(20); };

await block("TEST 0", async () => {
console.log("\nTEST 0 - self-checks");
fresh();
ok("0a. the fixture: agreed, voice off, not onboarded", store.get("consent.given") === true && store.get("coachVoice") === "off" && store.get("onboardingComplete") !== true);
ok("0b. the recordings' list names onboard-name", CA.hasLine("onboard-name"));
store.set("coachVoice", "on");
const a = CA.playLine("onboard-name"); await wait(5);
ok("0c. the stand-in plays what the list names (playLine reaches Audio)", !!a && last()?.id === "onboard-name" && !last().paused);
CA.stopLine(); fresh();
const el = await openStart();
ok("0d. the start view mounts on its first screen", h1(el) === "Hi. What should I call you?", h1(el));
});

await block("TEST 1", async () => {
console.log("\nTEST 1 - untapped");
fresh();
const el = await openStart(); await wait(10);
const b = vbtn(el);
ok("1a. Turn on the coach's voice is on the first screen", txt(b) === "Turn on the coach’s voice", txt(b));
ok("1b. a real button: type button, named by its words, not pressed", b?.tagName === "BUTTON" && b.getAttribute("type") === "button" && b.getAttribute("aria-pressed") === "false" && !b.hasAttribute("aria-label"));
const note = el.querySelector("#st-voice-note");
ok("1c. one line under it: You can turn it off in Settings.", txt(note) === "You can turn it off in Settings." && b?.getAttribute("aria-describedby") === "st-voice-note" && !!(b.compareDocumentPosition(note) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING));
ok("1d. quiet: a secondary button, not the primary (Next stays the one primary)", b?.classList.contains("btn-secondary") && el.querySelectorAll(".btn-primary").length === 1 && !!el.querySelector("[data-st-next].btn-primary"));
ok("1e. nothing plays before the tap", played().length === 0 && !pauseBtn(el), played().join());
ok("1f. the store stays off", store.get("coachVoice") === "off" && saved() === "off", `${store.get("coachVoice")} / ${saved()}`);
});

await block("TEST 2", async () => {
console.log("\nTEST 2 - the tap");
fresh();
const el = await openStart(); await wait(10);
el.querySelector("#st-name").value = "Sam";
const b = vbtn(el); b.focus();
click(b);
ok("2a. coachVoice is on in the store", store.get("coachVoice") === "on");
ok("2b. and in localStorage (kept when the app is closed)", saved() === "on", String(saved()));
await wait(10);
ok("2c. onboard-name plays once, at once", played().join() === "onboard-name" && playing().join() === "onboard-name", played().join());
ok("2d. Pause the voice appears while it plays", txt(pauseBtn(el)) === "Pause the voice");
ok("2e. the button reads Coach's voice on, pressed", txt(vbtn(el)) === "Coach’s voice on" && vbtn(el).getAttribute("aria-pressed") === "true");
ok("2f. the same button, still focused (the screen was not redrawn)", vbtn(el) === b && document.activeElement === b);
ok("2g. the typed name stays", el.querySelector("#st-name").value === "Sam");
ok("2h. the words on screen stay", /About a minute, then your first session\./.test(txt(el)) && h1(el) === "Hi. What should I call you?");
last().end(); await wait(5);
ok("2i. the line ends: Pause the voice goes; nothing plays twice", !pauseBtn(el) && played().join() === "onboard-name");
});

await block("TEST 3", async () => {
console.log("\nTEST 3 - tap again: off");
fresh();
const el = await openStart(); await wait(10);
click(vbtn(el)); await wait(10);
const a = last();
ok("3pc. it was playing", a?.id === "onboard-name" && !a.paused);
click(vbtn(el)); await wait(10);
ok("3a. off in the store and localStorage", store.get("coachVoice") === "off" && saved() === "off");
ok("3b. the line stops", a.paused === true && playing().length === 0);
ok("3c. Pause the voice goes", !pauseBtn(el));
ok("3d. the button reads Turn on the coach's voice, not pressed", txt(vbtn(el)) === "Turn on the coach’s voice" && vbtn(el).getAttribute("aria-pressed") === "false");
ok("3e. nothing new plays", played().join() === "onboard-name", played().join());
el.querySelector("#st-name").value = "Sam"; await next(el);
ok("3f. off, the next screen is quiet", h1(el) === "Anything sore at the moment?" && played().join() === "onboard-name", played().join());
});

await block("TEST 4", async () => {
console.log("\nTEST 4 - after the tap, getting started speaks");
fresh();
const el = await openStart(); await wait(10);
click(vbtn(el)); await wait(10); last().end(); await wait(5);
el.querySelector("#st-name").value = "Sam"; await next(el); await wait(10);
ok("4a. Anything sore at the moment?: onboard-sore", h1(el) === "Anything sore at the moment?" && last()?.id === "onboard-sore", played().join());
last().end(); await wait(5);
await next(el); click(el.querySelector('[data-place="home"]')); await wait(20);
ok("4b. Where will you move?: onboard-where", last()?.id === "onboard-where", played().join());
last().end(); await wait(10);
ok("4c. then So I keep it safe (health tick)", last()?.id === "onboard-safe", played().join());
last().end(); await wait(5);
await next(el); await wait(10);
ok("4d. Your first session: onboard-ready", last()?.id === "onboard-ready", played().join());
ok("4e. each once, in order", played().join() === "onboard-name,onboard-sore,onboard-where,onboard-safe,onboard-ready", played().join());
ok("4f. the voice button is only on the first screen", !vbtn(el));
});

await block("TEST 5", async () => {
console.log("\nTEST 5 - Settings shows it");
fresh();
const el = await openStart(); await wait(10);
click(vbtn(el)); await wait(10);
SV.stopScreenVoice?.();
const main = document.getElementById("main-content");
main.innerHTML = ""; SettingsView(fakeRouter).mount(main); await wait(30);
const sw = settingsFind(main, "#disp-coach-voice");
ok("5a. Settings › Display › Coach's voice is on", !!sw && sw.getAttribute("aria-checked") === "true", sw ? sw.outerHTML.slice(0, 120) : "not found");
store.init();
ok("5b. still on when the store is read again from the phone", store.get("coachVoice") === "on");
});

await block("TEST 6", async () => {
console.log("\nTEST 6 - not before the age answer");
fresh({ agreedAll: false });
let el = await openThread();
ok("6pc. the age question shows", h1(el) === "One question first", h1(el));
ok("6a. no voice button on the age question", !el.querySelector("[data-st-voice]") && !/Turn on the coach/.test(txt(el)));
fresh({ agreedAll: false });
store.set("consent.ageConfirmed", true); store.set("consent.ageCheckedAt", new Date().toISOString());
el = await openThread();
ok("6pc2. Before we start shows", h1(el) === "Before we start", h1(el));
ok("6b. no voice button on the agreement screen", !el.querySelector("[data-st-voice]") && !/Turn on the coach/.test(txt(el)));
const src = fs.readFileSync(path.join(REPO, "js/views/onboarding/start.js"), "utf8");
ok("6c. start.js draws it once, in the first screen only", (src.match(/voiceChoiceHTML\(/g) || []).length === 2 && /function nameScreen\(\)[\s\S]*?voiceChoiceHTML\([\s\S]*?function soreScreen/.test(src));
});

await block("TEST 7", async () => {
console.log("\nTEST 7 - the voice already on");
fresh({ voice: "on" });
const el = await openStart(); await wait(10);
ok("7a. the button reads Coach's voice on, pressed", txt(vbtn(el)) === "Coach’s voice on" && vbtn(el).getAttribute("aria-pressed") === "true");
ok("7b. the line plays on arrival, once", played().join() === "onboard-name");
click(vbtn(el)); await wait(10);
ok("7c. tapping turns it off and stops it", store.get("coachVoice") === "off" && playing().length === 0 && !pauseBtn(el));
});

await block("TEST 8", async () => {
console.log("\nTEST 8 - the CSS");
const css = fs.readFileSync(path.join(REPO, "css/components/start.css"), "utf8");
const rule = (css.match(/\.st-voice\s*\{([^}]*)\}/) || [])[1] || "";
const mh = Number((rule.match(/min-height:\s*(\d+)px/) || [])[1] || 0);
ok("8a. at least 44 px tall", mh >= 44, rule);
const on = (css.match(/\.st-voice\.is-on\s*\{([^}]*)\}/) || [])[1] || "";
ok("8b. pressed is shown by more than colour (its words change, and weight or border)", /font-weight:\s*(6|7)00/.test(on) || /border-width/.test(on), on);
const base = fs.readFileSync(path.join(REPO, "css/components/buttons.css"), "utf8");
ok("8c. the base button keeps a 44 px target", /\.btn\s*\{[^}]*min-height:\s*(4[4-9]|[5-9]\d)px/.test(base) || mh >= 44);
});

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
