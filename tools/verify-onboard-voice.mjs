/**
 * tools/verify-onboard-voice.mjs
 * 05 Dec 2026 v2
 *
 * v2 - N0c VOICE-CHOICE re-points 9b, and only 9b. Graeme (4 Dec) asked
 *   for a Turn on the coach's voice button on the first screen of getting
 *   started; its own words say whether the voice is on (Turn on the
 *   coach's voice / Coach's voice on), so on that one screen the words
 *   differ with the voice on, by design. 9b now compares every screen's
 *   words without that one button, exactly as before for everything else;
 *   new 9d checks the button's words are those two and nothing more. The
 *   button itself is checked in tools/verify-voice-choice.mjs.
 *
 * N0b ONBOARD-VOICE (overnight queue; Graeme, 3 Dec, 17:10). Getting
 * started speaks: each screen plays its own clip once on arrival, with the
 * coach's voice on, exactly as In Step does. Drives the real views in
 * jsdom with the real store, the real coach-audio.js and a stand-in Audio.
 *
 *   0  Self-checks: the fixture reaches the store and the views mount; the
 *      stand-in Audio plays only what the list names.
 *   1  The data: the 11 clips named in js/data/onboard-voice.js, found by
 *      tools/build-audio.mjs, word for word as the approved script
 *      (BNH-Files), and in audio/manifest.json with each file here.
 *   2  One question first (onboarding/thread.js): onboard-age once; the
 *      words stay; Pause the voice only once sound has started.
 *   3  Before we start: onboard-agree once; it never ticks anything and
 *      records no agreement.
 *   4  Getting started (onboarding/start.js), health tick: name, sore,
 *      where then safe, ready, each once; a redraw does not restart; Back
 *      and Next again is quiet; Pause stops the line and the one after.
 *   5  Without the health tick: where, never safe.
 *   6  Leaving stops it: another view mounting; an answer.
 *   7  The age question for an older install (views/age-check.js).
 *   8  Home's ask-later card: activity, returning, goals, weekly, once;
 *      an answer or Not now stops it.
 *   9  The voice off: nothing is asked for and nothing plays, anywhere;
 *      every screen's words are exactly as with the voice on.
 *
 * Red on alongside-v769: 26 failing (no screen names the 11; nothing
 * plays). Reversal-proven, each file put back as on v769 with the rest
 * kept: onboarding/start.js 8 red, onboarding/thread.js 8, age-check.js 3,
 * data/ask-later.js 5, tools/build-audio.mjs 1, audio/manifest.json 23. In
 * js/screen-voice.js: without the once-only list, 4k red; without the
 * same-screen check, 4g and 4h; without the stop on leaving, 6a and 8i.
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
const { HURT_AND_ACHE_VERSION } = await import(B + "exercise-card.js");
const SV = await import(B + "screen-voice.js").catch(() => ({}));
const OV = await import(B + "data/onboard-voice.js").catch(() => ({}));
const { clipIds, fingerprint } = await import(new URL("./build-audio.mjs", import.meta.url).href);
const { schedulePath } = await import(new URL("./bnh-files.mjs", import.meta.url).href);

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};
async function block(name, fn) { try { await fn(); } catch (e) { ok(`${name}: ran without throwing`, false, e.stack?.split("\n").slice(0, 3).join(" | ")); } }
const wait = ms => new Promise(r => setTimeout(r, ms));
const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
const click = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true }));
const main = document.getElementById("main-content");
const played = () => audios.map(a => a.id);
const playing = () => audios.filter(a => !a.paused).map(a => a.id);
const last = () => audios[audios.length - 1];
const pauseBtn = root => (root || document).querySelector("[data-sv-pause]");
const mounted = view => document.dispatchEvent(new dom.window.CustomEvent("alongside:mounted", { detail: { view } }));

function fresh({ voice = "on", agreedAll = true, health = true } = {}) {
  document.querySelectorAll("body > div:not(#app)").forEach(n => n.remove());
  main.innerHTML = "";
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
function homeFixture({ sessions = 1, startedDaysAgo = 1, health = true, voice = "on" } = {}) {
  fresh({ voice, health });
  store.set("onboardingComplete", true); store.set("name", "Sam"); store.set("tier", "free");
  store.set("onboarding.flow", "short");
  store.set("onboarding.threadCompletedAt", new Date(Date.now() - startedDaysAgo * 864e5).toISOString());
  store.set("safetyAckLog", Array.from({ length: 5 }, () => ({ at: new Date().toISOString(), textVersion: HURT_AND_ACHE_VERSION, surface: "fixture" })));
  store.set("guidanceShownAt", new Date().toISOString());
  store.set("activityLog", Array.from({ length: sessions }, (_, i) => ({ id: "a" + i, type: "workout", sessionType: "full", completedAt: new Date(Date.now() - (i + 1) * 3600e3).toISOString(), durationMins: 15, completed: true })));
}
async function home() { main.innerHTML = ""; TodayView(fakeRouter).mount(main); await wait(30); }

await block("TEST 0", async () => {
console.log("\nTEST 0 - self-checks");
fresh();
ok("0a. the fixture: agreed, voice on, not onboarded", store.get("consent.given") === true && store.get("coachVoice") === "on" && store.get("onboardingComplete") !== true);
ok("0b. the recordings' list is read, and names a line the app already plays (hold-plank)", CA.hasLine("hold-plank"));
const a = CA.playLine("hold-plank"); await wait(5);
ok("0c. the stand-in plays what the list names (playLine reaches Audio)", !!a && last()?.id === "hold-plank" && !last().paused);
CA.stopLine(); audios.length = 0;
const el = await openStart();
ok("0d. the start view mounts on its first screen", h1(el) === "Hi. What should I call you?", h1(el));
});

await block("TEST 1", async () => {
console.log("\nTEST 1 - the data, the build and the list");
const L = OV.ONBOARD_LINES || {};
const named = Object.values(L).map(x => x.audio);
ok("1a. js/data/onboard-voice.js names the 11 clips", IDS.every(id => named.includes(id)) && named.length === 11, named.join(","));
const src = fs.existsSync(path.join(REPO, "js/data/onboard-voice.js")) ? fs.readFileSync(path.join(REPO, "js/data/onboard-voice.js"), "utf8") : "";
ok("1b. each as audio: \"<id>\", the form build-audio reads", IDS.every(id => src.includes(`audio: "${id}"`)));
const ids = clipIds();
ok("1c. tools/build-audio.mjs accepts all 11 as clips", IDS.every(id => ids.includes(id)), IDS.filter(id => !ids.includes(id)).join(","));
const M = JSON.parse(fs.readFileSync(path.join(REPO, "audio/manifest.json"), "utf8")).files || {};
ok("1d. audio/manifest.json lists all 11", IDS.every(id => M[id]), IDS.filter(id => !M[id]).join(","));
ok("1e. each file is here, with its own fingerprint", IDS.every(id => fs.existsSync(path.join(REPO, "audio", id + ".mp3")) && M[id] === fingerprint(path.join(REPO, "audio", id + ".mp3"))));
ok("1f. each recording Graeme approved is in audio/raw/", IDS.every(id => fs.existsSync(path.join(REPO, "audio/raw", id + ".mp3"))));
const sched = schedulePath();
const scriptP = sched ? path.join(path.dirname(sched), "..", "Product/alongside_voice_script_onboarding_03dec2026_v1.md") : null;
const script = scriptP && fs.existsSync(scriptP) ? fs.readFileSync(scriptP, "utf8") : null;
ok("1g. the approved script is reachable (BNH-Files beside this repository)", !!script);
if (script) {
  const norm = s => String(s).replace(/\*\*new:\*\*\s*/, "").replace(/[’]/g, "'").replace(/\s+/g, " ").trim();
  const rows = Object.fromEntries([...script.matchAll(/^\|\s*\d+\s*\|\s*`([a-z-]+)\.mp3`\s*\|[^|]*\|\s*(.+?)\s*\|\s*$/gm)].map(m => [m[1], norm(m[2])]));
  const off = Object.values(L).filter(x => rows[x.audio] !== norm(x.text)).map(x => x.audio);
  ok("1h. every line word for word as the approved script", Object.keys(rows).length === 11 && off.length === 0, off.join(",") + " " + Object.keys(rows).length);
}
});

await block("TEST 2", async () => {
console.log("\nTEST 2 - One question first");
fresh({ agreedAll: false });
const el = await openThread(); await wait(10);
ok("2pc. the thread opens on the age question", h1(el) === "One question first", h1(el));
ok("2a. onboard-age plays once on arrival", played().join() === "onboard-age", played().join());
ok("2b. the words stay on screen (heading and question)", /When were you born\?/.test(txt(el)));
ok("2c. Pause the voice shows once sound has started", txt(pauseBtn(el)) === "Pause the voice", txt(pauseBtn(el)));
last().end(); await wait(5);
ok("2d. the line ends: Pause the voice goes", !pauseBtn(el));
});

await block("TEST 3", async () => {
console.log("\nTEST 3 - Before we start");
fresh({ agreedAll: false });
store.set("consent.ageConfirmed", true); store.set("consent.ageCheckedAt", new Date().toISOString());
const el = await openThread(); await wait(10);
ok("3pc. the thread opens on Before we start", h1(el) === "Before we start", h1(el));
ok("3a. onboard-agree plays once on arrival", played().join() === "onboard-agree", played().join());
last().end(); await wait(5);
ok("3b. it ticks nothing and records no agreement", !el.querySelector("#ob-consent-check").checked && !el.querySelector("#ob-consent-health").checked && store.get("consent.given") !== true);
ok("3c. the agreement is on screen as words, not replaced", /What you are agreeing to/.test(txt(el)) && /I have read and agree/.test(txt(el)));
el.querySelector("#ob-consent-check").checked = true;
el.querySelector("#ob-consent-check").dispatchEvent(new dom.window.Event("change", { bubbles: true }));
audios.length = 0;
click(el.querySelector("#ob-consent-continue")); await wait(30);
ok("3d. Continue: nothing more from the thread (the next screen speaks for itself)", !played().includes("onboard-agree"));
});

await block("TEST 4", async () => {
console.log("\nTEST 4 - getting started, with the health tick");
fresh();
const el = await openStart();
ok("4a. Hi. What should I call you?: onboard-name once", played().join() === "onboard-name", played().join());
ok("4b. Pause the voice while it plays; the words stay", !!pauseBtn(el) && /About a minute, then your first session\./.test(txt(el)));
el.querySelector("#st-name").value = "Sam"; await next(el);
ok("4c. Next: the name's line stops, onboard-sore plays (the name never spoken)", audios[0].paused && played().join() === "onboard-name,onboard-sore" && !played().some(id => /sam/i.test(id)), played().join());
last().end(); await next(el);
ok("4d. Where will you move?: onboard-where", h1(el) === "Where will you move?" && last().id === "onboard-where", played().join());
click(el.querySelector('[data-place="home"]')); await wait(20);
ok("4e. a choice redraws the screen: the line keeps playing, nothing restarts", played().filter(x => x === "onboard-where").length === 1 && !last().paused && !!pauseBtn(el));
last().end(); await wait(20);
ok("4f. then So I keep it safe (the safety questions are showing): onboard-safe", last().id === "onboard-safe" && /So I keep it safe/.test(txt(el)), played().join());
click(pauseBtn(el)); await wait(5);
ok("4g. Pause the voice stops it; the button says Voice paused and cannot be pressed again", last().paused && txt(pauseBtn(el)) === "Voice paused" && pauseBtn(el).disabled);
const n = audios.length;
click(el.querySelector('[data-place="gym"]')); await wait(20);
ok("4h. paused stays paused through a redraw", audios.length === n && txt(pauseBtn(el)) === "Voice paused");
await next(el);
ok("4i. Your first session: onboard-ready", /^Your first session/.test(h1(el)) && last().id === "onboard-ready", played().join());
ok("4j. the button is fresh on the new screen", txt(pauseBtn(el)) === "Pause the voice");
last().end(); await wait(5);
const before = audios.length;
click(el.querySelector("[data-st-back]")); await wait(20); click(el.querySelector("[data-st-back]")); await wait(20);
await next(el); await next(el);
ok("4k. Back and Next again: nothing plays twice", audios.length === before && /^Your first session/.test(h1(el)), played().slice(before).join());
});

await block("TEST 5", async () => {
console.log("\nTEST 5 - without the health tick");
fresh({ health: false });
const el = await openStart();
last()?.end(); await next(el);
ok("5pc. no sore screen: name, then where", h1(el) === "Where will you move?", h1(el));
last()?.end(); await wait(20);
ok("5a. onboard-where plays; onboard-safe never (no safety questions show)", played().includes("onboard-where") && !played().includes("onboard-safe") && !/So I keep it safe/.test(txt(el)), played().join());
});

await block("TEST 6", async () => {
console.log("\nTEST 6 - leaving stops it");
fresh();
const el = await openStart();
ok("6pc. onboard-name is playing", playing().join() === "onboard-name");
mounted("settings"); await wait(5);
ok("6a. another screen mounts: the line stops, the button goes", playing().length === 0 && !pauseBtn(el));
fresh(); const el2 = await openStart(); mounted("onboarding/start"); await wait(5);
ok("6b. its own view mounting does not stop it", playing().join() === "onboard-name");
fresh({ agreedAll: false }); const el3 = await openThread(); await wait(10);
ok("6c. One question first is playing", playing().join() === "onboard-age");
el3.querySelector('#ob-age-month') && (el3.querySelector('#ob-age-month').value = "1");
const yr = el3.querySelector('#ob-age-year'); if (yr) yr.value = "1980";
click(el3.querySelector("#ob-age-continue")); await wait(20);
ok("6d. an answer stops it (then Before we start speaks)", audios.find(a => a.id === "onboard-age")?.paused === true && h1(el3) === "Before we start" && last().id === "onboard-agree", played().join() + " " + h1(el3));
fresh(); const el4 = await openStart();
el4.querySelector("#st-name").value = "Sam"; await next(el4); last().end(); await next(el4);
click(el4.querySelector('[data-place="home"]')); await wait(20); last().end(); await wait(20); last().end(); await next(el4);
ok("6pc2. on the last screen, onboard-ready playing", playing().join() === "onboard-ready", playing().join());
click(el4.querySelector("[data-st-home]")); await wait(10);
ok("6e. Not now, take me Home: it stops", playing().length === 0 && store.get("onboardingComplete") === true);
});

await block("TEST 7", async () => {
console.log("\nTEST 7 - the age question for an older install");
fresh(); store.set("consent.ageConfirmed", null);
main.innerHTML = ""; AgeCheckView(fakeRouter).mount(main); await wait(30);
ok("7a. One question first (age-check view): onboard-age once", h1(main) === "One question first" && played().join() === "onboard-age", played().join());
ok("7b. Pause the voice while it plays", !!pauseBtn(main));
});

await block("TEST 8", async () => {
console.log("\nTEST 8 - Home's ask-later card");
homeFixture({ sessions: 1 }); await home();
const card = () => main.querySelector("[data-al]");
ok("8pc. Home shows How active have you been lately?", card()?.dataset.al === "activity", txt(main).slice(0, 80));
ok("8a. asklater-activity plays once", played().join() === "asklater-activity", played().join());
ok("8b. Pause the voice in the card while it plays; the question stays", !!pauseBtn(card()) && /How active have you been lately\?/.test(txt(card())));
await home();
ok("8c. Home drawn again the same day: not again", played().filter(x => x === "asklater-activity").length === 1, played().join());
click(main.querySelector('[data-al-pick="returning"]')); await wait(20);
ok("8d. Coming back after a break: asklater-returning (the first stops)", last().id === "asklater-returning" && audios.find(a => a.id === "asklater-activity").paused, played().join());
click(main.querySelector('[data-al-pick="injury"]')); await wait(10);
ok("8e. an answer stops it", playing().length === 0);
homeFixture({ sessions: 1 }); await home();
click(main.querySelector("[data-al-not]")); await wait(10);
ok("8f. Not now stops it", playing().length === 0 && played().join() === "asklater-activity");
homeFixture({ sessions: 3 }); store.set("lifestyle.activityLevel", "light"); await home();
ok("8g. What do you most want from this?: asklater-goals", card()?.dataset.al === "goals" && played().join() === "asklater-goals", played().join());
homeFixture({ sessions: 0, startedDaysAgo: 8 }); await home();
ok("8h. How many times a week feels realistic?: asklater-weekly", card()?.dataset.al === "weekly" && played().join() === "asklater-weekly", played().join());
mounted("settings"); await wait(5);
ok("8i. leaving Home stops it", playing().length === 0);
});

await block("TEST 9", async () => {
console.log("\nTEST 9 - the voice off");
const words = {};
// v2 (N0c): the voice button's words say on or off; everything else must match.
const said = el => { const c = el.cloneNode(true); c.querySelectorAll("[data-st-voice]").forEach(b => b.remove()); return txt(c); };
const btnWords = [];
async function walk(voice) {
  const seen = [];
  fresh({ voice, agreedAll: false }); let el = await openThread(); seen.push(txt(el));
  fresh({ voice, agreedAll: false }); store.set("consent.ageConfirmed", true); el = await openThread(); seen.push(txt(el));
  fresh({ voice }); el = await openStart(); seen.push(said(el)); btnWords.push(txt(el.querySelector("[data-st-voice]")));
  el.querySelector("#st-name").value = "Sam"; await next(el); seen.push(txt(el));
  await next(el); click(el.querySelector('[data-place="home"]')); await wait(20); seen.push(txt(el));
  await next(el); seen.push(txt(el));
  fresh({ voice }); store.set("consent.ageConfirmed", null); main.innerHTML = ""; AgeCheckView(fakeRouter).mount(main); await wait(30); seen.push(txt(main));
  homeFixture({ sessions: 1, voice }); await home(); seen.push(txt(main.querySelector("[data-al]")));
  return seen;
}
const off = await walk("off");
ok("9a. voice off: nothing plays and nothing is asked for, on every screen", audios.length === 0 && fetched.length === 0, played().join());
// The words, with the voice on, once every line has ended (the button gone).
const on = [], spoke = []; {
  const endAll = async () => { audios.forEach(a => { if (!spoke.includes(a)) spoke.push(a); }); audios.forEach(a => { if (!a.paused) a.end(); }); await wait(30); audios.forEach(a => { if (!a.paused) a.end(); }); await wait(30); };
  fresh({ agreedAll: false }); let el = await openThread(); await endAll(); on.push(txt(el));
  fresh({ agreedAll: false }); store.set("consent.ageConfirmed", true); el = await openThread(); await endAll(); on.push(txt(el));
  fresh(); el = await openStart(); await endAll(); on.push(said(el)); btnWords.push(txt(el.querySelector("[data-st-voice]")));
  el.querySelector("#st-name").value = "Sam"; await next(el); await endAll(); on.push(txt(el));
  await next(el); click(el.querySelector('[data-place="home"]')); await wait(20); await endAll(); on.push(txt(el));
  await next(el); await endAll(); on.push(txt(el));
  fresh(); store.set("consent.ageConfirmed", null); main.innerHTML = ""; AgeCheckView(fakeRouter).mount(main); await wait(30); await endAll(); on.push(txt(main));
  homeFixture({ sessions: 1 }); await home(); await endAll(); on.push(txt(main.querySelector("[data-al]")));
}
const diff = off.map((t, i) => t === on[i] ? null : i).filter(i => i !== null);
ok("9b. every screen's words are the same with the voice on (once it has spoken) as off", off.length === 8 && diff.length === 0, diff.map(i => `${i}: ${off[i].slice(0, 60)} | ${on[i].slice(0, 60)}`).join(" || "));
ok("9d. the one difference: the voice button reads Turn on the coach's voice (off), Coach's voice on (on)", btnWords.join("|") === "Turn on the coach\u2019s voice|Coach\u2019s voice on", btnWords.join("|"));
ok("9c. with the voice on, every screen walked spoke (8 screens, 9 lines: where then safe)", spoke.length === 9 && new Set(spoke.map(a => a.id)).size === 8, spoke.map(a => a.id).join(","));
});

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
