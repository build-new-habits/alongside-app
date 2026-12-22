/**
 * tools/verify-native-shell.mjs
 * 22 Dec 2026 v2
 *
 * v2 - TEST-KEY and APP-NAME (Graeme, 22 Dec). C6 now allows exactly one
 *   secret, ANDROID_TEST_KEY, written only to ~/.android/debug.keystore (where
 *   the Android tools read their debug key) and nothing else signed; C6b
 *   proves a release signature or any other secret still fails. C10b: the
 *   name under the icon is "Move" (each Alongside app shows its own word).
 *
 * N6 WRAP (13b): the Android shell, and timers that sound with the screen off.
 *
 * Graeme, 3 Dec 2026, 14:30: "something to ensure that it carries on in the
 * background even though the screen is off ... That's something I want to
 * make sure happens".
 *
 * Every session timer counts down through js/session-clock.js runClock (N0;
 * verify-timer-clock drives each of the 16 screens through its real start
 * path, and K below checks no countdown screen has left it). This drives
 * that same clock, with the shell's two plugins stood in for by recorders:
 *
 *   W. On the web nothing changes. No Capacitor, or Capacitor that says it
 *      isn't the native shell: a countdown hidden and shown again books and
 *      cancels nothing, asks for nothing, and still redraws on return.
 *   S. In the shell. A countdown asks once for the notification permission
 *      while the screen is on, and makes the timers' channel (loud, buzzes).
 *      Hidden: one notification booked for the clock's TRUE end (its start
 *      plus its seconds left, to the millisecond), "Time's up.", allowed
 *      while the phone dozes. Shown again: cancelled. Paused: nothing booked;
 *      carried on after a minute: booked for the new end. A count-up books
 *      nothing. Stopping cancels. The shell's own pause and resume (the App
 *      plugin) do the same as hidden and shown.
 *   X. Exact timing: with Alarms & reminders allowed, an exact alarm; without
 *      it, an inexact one, and the phone's settings screen is NEVER opened
 *      (the plugin opens it, mid-session, when asked for an exact alarm it
 *      may not have). Notifications refused: nothing booked, nothing thrown.
 *   C. The shell builds the web app unchanged and never signs or uploads:
 *      the copy holds the same js files byte for byte and no raw uploads;
 *      versions pinned exactly; the workflow builds a debug app only, reads
 *      no secret, signs nothing, uploads nothing to Google Play; no key file
 *      anywhere in the repository; index.html loads nothing of Capacitor's.
 *   K. Every countdown screen still counts down through runClock.
 *
 * What this cannot prove: what a real phone does with the screen off. That
 * is the device check in Graeme's steps (BNH-Files, overnight LOG, N6).
 *
 * RED FIRST, 12 Dec 2026: on alongside-v785 (main before N6) this fails at
 * once, js/native-shell.js and native/ not existing.
 * REVERSAL, 12 Dec 2026, each put back alone: inShell() ignoring
 * isNativePlatform makes W2 red (W2 runs first, before anything is looked up); the hidden branch not booking makes S3 to S5 red; a held
 * clock still booked makes S8 red; isExactNotification always true makes
 * X1 red; "assembleRelease" added to the workflow makes C5 red; stopClock
 * not cancelling makes S10 red.
 */
import { createRequire as __cr } from "node:module";
import { readFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const { JSDOM } = __cr(import.meta.url)("jsdom");

const ROOT = new URL("../", import.meta.url);
const at = p => new URL(p, ROOT);
const read = p => readFileSync(at(p), "utf8");

let fails = 0;
const ok = (cond, label, extra = "") => {
  if (cond) console.log(`  PASS  ${label}`);
  else { fails++; console.log(`  FAIL  ${label}${extra ? "\n          " + extra : ""}`); }
};

if (!existsSync(at("js/native-shell.js")) || !existsSync(at("native/capacitor.config.json"))) {
  console.log("  FAIL  js/native-shell.js or native/ is missing (N6 not built)");
  process.exit(1);
}

// ── A page, a clock the check moves, ticks by hand ─────────────────────────
const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
let hidden = false;
Object.defineProperty(dom.window.document, "visibilityState", { get: () => (hidden ? "hidden" : "visible"), configurable: true });
const setVis = h => { hidden = h; dom.window.document.dispatchEvent(new dom.window.Event("visibilitychange")); };

let NOW = Date.parse("2026-12-12T13:40:00Z");
Date.now = () => NOW;
const live = new Map(); let nextId = 1;
globalThis.setInterval = (fn, ms) => { const id = nextId++; live.set(id, { fn, ms }); return id; };
globalThis.clearInterval = id => { live.delete(id); };
const tick = id => live.get(id)?.fn();
const flush = async () => { for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r)); };

// ── The shell's plugins, as recorders ─────────────────────────────────────
const calls = [];
let perm = "prompt", grant = "granted", exact = "granted";
const appListeners = {};
const notes = {
  checkPermissions: async () => { calls.push(["check"]); return { display: perm }; },
  requestPermissions: async () => { calls.push(["request"]); perm = grant; return { display: perm }; },
  checkExactNotificationSetting: async () => { calls.push(["exactCheck"]); return { exact_alarm: exact }; },
  changeExactNotificationSetting: async () => { calls.push(["OPENED SETTINGS"]); return { exact_alarm: exact }; },
  createChannel: async c => { calls.push(["channel", c]); },
  schedule: async o => { calls.push(["schedule", o]); return { notifications: o.notifications.map(n => ({ id: n.id })) }; },
  cancel: async o => { calls.push(["cancel", o]); },
};
const app = { addListener: (ev, fn) => { (appListeners[ev] ||= []).push(fn); return { remove() {} }; } };
const count = k => calls.filter(c => c[0] === k).length;
const last = k => [...calls].reverse().find(c => c[0] === k)?.[1];

// ══ W. The web ═══════════════════════════════════════════════════════════
console.log("\nW. On the web nothing changes");
const web = await import(at("js/session-clock.js").href + "?web");
{
  // First, Capacitor present but the web build of it (not the native shell).
  // First on purpose: nothing has been looked up yet, so a wrong "yes, the
  // shell" here reaches the recorders.
  dom.window.Capacitor = { isNativePlatform: () => false, Plugins: { LocalNotifications: notes, App: app } };
  const id2 = web.runClock(60, -1, () => {});
  await flush();
  setVis(true); await flush(); setVis(false); await flush();
  ok(calls.length === 0, "W2 Capacitor that isn't the native shell: nothing asked, booked or cancelled");
  web.stopClock(id2);
  delete dom.window.Capacitor;
  // Then no Capacitor at all, the web as it is today.
  let draws = 0;
  const id = web.runClock(90, -1, () => { draws++; });
  await flush();
  NOW += 10_000; setVis(true); await flush();
  setVis(false); await flush();
  ok(calls.length === 0, "W1 no Capacitor: hidden and shown again, nothing asked, booked or cancelled");
  ok(draws >= 1, "W1b shown again still redraws the clock (as before)");
  web.stopClock(id);
}

// ══ S. In the shell ══════════════════════════════════════════════════════
console.log("\nS. In the shell");
dom.window.Capacitor = { isNativePlatform: () => true, Plugins: { LocalNotifications: notes, App: app } };
const sc = await import(at("js/session-clock.js").href + "?shell");
{
  const t0 = NOW;
  const id = sc.runClock(300, -1, () => {});
  await flush();
  ok(count("request") === 1, "S1 a countdown starting asks once for the notification permission, screen on");
  const ch = last("channel");
  ok(ch && ch.id === "timers" && ch.importance === 5 && ch.vibration === true, "S2 the timers' channel is loud and buzzes", JSON.stringify(ch));
  ok(count("schedule") === 0, "S2b nothing booked while the screen is on");

  for (let i = 0; i < 20; i++) { NOW += 1000; tick(id); }
  setVis(true); await flush();
  const s = last("schedule");
  const n = s?.notifications?.[0];
  ok(s && s.notifications.length === 1, "S3 hidden: one notification booked", JSON.stringify(s));
  ok(n && n.schedule.at instanceof Date && n.schedule.at.getTime() === t0 + 300_000, "S4 booked for the true end, to the millisecond",
    n ? `${n.schedule.at.toISOString()} vs ${new Date(t0 + 300_000).toISOString()}` : "");
  ok(n && n.body === "Time's up." && n.channelId === "timers" && n.schedule.allowWhileIdle === true, "S5 \"Time's up.\", on the timers' channel, allowed while the phone dozes");
  const bookedId = n?.id;

  setVis(false); await flush();
  const c = last("cancel");
  ok(c && c.notifications.some(x => x.id === bookedId), "S6 shown again: that notification cancelled");

  // Paused, then carried on a minute later.
  for (let i = 0; i < 30; i++) { NOW += 1000; tick(id); }
  sc.holdClock(id); await flush();
  const before = count("schedule");
  NOW += 60_000; setVis(true); await flush();
  ok(count("schedule") === before, "S7 paused and hidden: nothing booked");
  setVis(false); await flush();
  sc.resumeClock(id);
  const resumedAt = NOW;
  NOW += 5000; setVis(true); await flush();
  const n2 = last("schedule")?.notifications?.[0];
  ok(count("schedule") === before + 1 && n2 && n2.schedule.at.getTime() === resumedAt + 250_000, "S8 carried on: booked for the new end (the paused minute not counted)",
    n2 ? `${n2.schedule.at.toISOString()} vs ${new Date(resumedAt + 250_000).toISOString()}` : "");
  setVis(false); await flush();

  // A count-up books nothing.
  const up = sc.runClock(0, 1, () => {});
  const b2 = count("schedule");
  setVis(true); await flush();
  const n3 = last("schedule")?.notifications || [];
  ok(count("schedule") === b2 + 1 && n3.length === 1, "S9 a count-up books nothing (only the countdown is booked)", JSON.stringify(n3.map(x => x.id)));
  setVis(false); await flush();
  sc.stopClock(up);

  // Stopping while booked cancels.
  setVis(true); await flush();
  const id3 = last("schedule")?.notifications?.[0]?.id;
  hidden = false;              // the screen comes back on, but the stop comes first
  sc.stopClock(id); await flush();
  ok(last("cancel")?.notifications?.some(x => x.id === id3), "S10 a timer stopped: its notification cancelled");
  setVis(false); await flush();

  // The shell's own pause and resume.
  const id4 = sc.runClock(45, -1, () => {});
  const t4 = NOW;
  const b4 = count("schedule");
  (appListeners.pause || []).forEach(f => f()); await flush();
  const n4 = last("schedule")?.notifications?.[0];
  ok(count("schedule") === b4 + 1 && n4?.schedule.at.getTime() === t4 + 45_000, "S11 the shell's pause books the true end too");
  const c4 = count("cancel");
  (appListeners.resume || []).forEach(f => f()); await flush();
  ok(count("cancel") === c4 + 1, "S12 the shell's resume cancels");
  sc.stopClock(id4); await flush();
}

// ══ X. Exact timing, and permission refused ════════════════════════════════
console.log("\nX. Exact timing and permission");
{
  ok(count("OPENED SETTINGS") === 0, "X0 the phone's settings screen was never opened");
  ok(last("schedule")?.notifications?.every(n => n.isExactNotification === true), "X0b with Alarms & reminders allowed: an exact alarm");
  // Fresh module state: exact denied this time.
  const fresh = async (q, p, g, e) => {
    calls.length = 0; perm = p; grant = g; exact = e;
    const ns = await import(at("js/native-shell.js").href + q);
    await ns.prepareShell();
    await ns.bookEnds([{ key: 1, endsAt: NOW + 30_000 }]);
    return ns;
  };
  await fresh("?inexact", "granted", "granted", "denied");
  const n = last("schedule")?.notifications?.[0];
  ok(n && n.isExactNotification === false && count("OPENED SETTINGS") === 0, "X1 Alarms & reminders not allowed: booked inexact, settings never opened");
  await fresh("?refused", "prompt", "denied", "granted");
  ok(count("request") === 1 && count("schedule") === 0, "X2 notifications refused: asked once, nothing booked, nothing thrown");
}

// ══ C. The shell itself ══════════════════════════════════════════════════
console.log("\nC. The shell builds the web app unchanged, and never signs or uploads");
{
  const cfg = JSON.parse(read("native/capacitor.config.json"));
  ok(cfg.webDir === "www" && /^uk\.co\.buildnewhabits\./.test(cfg.appId) && cfg.android?.webContentsDebuggingEnabled === false,
    "C1 Capacitor config: the web app from www/, our app id, no remote debugging", JSON.stringify(cfg));

  execFileSync(process.execPath, [new URL("native/tools/copy-web.mjs", ROOT).pathname], { stdio: "pipe" });
  const www = p => new URL("native/www/" + p, ROOT);
  const jsFiles = []; const walk = d => { for (const e of readdirSync(at(d), { withFileTypes: true })) { const p = d + "/" + e.name; e.isDirectory() ? walk(p) : jsFiles.push(p); } }; walk("js");
  const same = jsFiles.filter(f => existsSync(www(f)) && readFileSync(www(f)).equals(readFileSync(at(f))));
  ok(same.length === jsFiles.length && jsFiles.length > 100, `C2 the copy holds every js file byte for byte (${same.length} of ${jsFiles.length})`);
  ok(existsSync(www("index.html")) && existsSync(www("sw.js")) && existsSync(www("audio/manifest.json")) && !existsSync(www("audio/raw")) && !existsSync(www("tools")) && !existsSync(www("docs")),
    "C3 the page, the worker and the recordings' list are in; raw uploads, checks and notes are not");
  rmSync(at("native/www"), { recursive: true, force: true });

  const pkg = JSON.parse(read("native/package.json"));
  const all = { ...pkg.dependencies, ...pkg.devDependencies };
  const lock = JSON.parse(read("native/package-lock.json"));
  ok(["@capacitor/core", "@capacitor/android", "@capacitor/cli", "@capacitor/local-notifications", "@capacitor/app"].every(k => /^\d+\.\d+\.\d+$/.test(all[k] || "") && lock.packages?.["node_modules/" + k]?.version === all[k]),
    "C4 every Capacitor part pinned exactly, and the lockfile agrees", JSON.stringify(all));

  const wf = read(".github/workflows/build-android.yml");
  const code = wf.split("\n").filter(l => !/^\s*#/.test(l)).join("\n");
  ok(/assembleDebug/.test(code) && !/assembleRelease|bundleRelease|bundle\b/.test(code), "C5 the workflow builds a debug app only");
  const signsOnlyTestKey = c => {
    const secrets = c.match(/secrets\.[A-Za-z_]+/g) || [];
    const stores = c.match(/[^\s"'>]*\.keystore/g) || [];
    return secrets.length === 1 && secrets[0] === "secrets.ANDROID_TEST_KEY"
      && stores.length > 0 && stores.every(k => k === "~/.android/debug.keystore")
      && !/signingConfig|jarsigner|apksigner|storePassword|keyPassword/i.test(c);
  };
  ok(signsOnlyTestKey(code), "C6 the only secret is the test key, written only where the debug key lives, and nothing else is signed");
  ok(!signsOnlyTestKey(code + "\n  x: ${{ secrets.PLAY_UPLOAD_KEY }}") && !signsOnlyTestKey(code + "\n  jarsigner -keystore release.keystore"),
    "C6b self-check: another secret, or a release signature, fails C6");
  ok(JSON.parse(read("native/capacitor.config.json")).appName === "Move", "C10b the name under the icon is Move (22 Dec: Alongside: Move was cut off)");
  ok(!/upload-google-play|androidpublisher|fastlane|supply\b|play\.google/i.test(code), "C7 the workflow uploads nothing to Google Play");
  ok(/permissions:\s*\n\s*contents:\s*read/.test(code) && /upload-artifact@/.test(code) && /app-debug\.apk/.test(code), "C8 read-only, and the debug app kept as the run's artifact");

  const tracked = execFileSync("git", ["ls-files"], { cwd: ROOT.pathname, encoding: "utf8" }).split("\n");
  const keys = tracked.filter(f => /\.(jks|keystore|p12|pem|pfx)$/i.test(f) || /key\.properties$|keystore\.properties$/i.test(f));
  ok(keys.length === 0, "C9 no signing key file anywhere in the repository", keys.join(", "));

  const html = read("index.html");
  ok(!/capacitor/i.test(html), "C10 index.html loads nothing of Capacitor's (the web page is unchanged)");
  ok(read("sw.js").includes('"./js/native-shell.js"'), "C11 the new file is in the offline list");
}

// ══ K. Every countdown still goes through runClock ═══════════════════════
console.log("\nK. Every countdown screen still uses the clock");
{
  const views = ["workout", "core-session", "yoga-session", "prescribed-session", "gym-programme", "morning-session", "in-step"];
  const missing = views.filter(v => !/runClock\([^)]*,\s*-1\s*,/.test(read(`js/views/${v}.js`)));
  ok(missing.length === 0, "K1 all seven countdown screens count down through runClock", missing.join(", "));
  const stray = views.filter(v => /timeRemaining--|restRemaining--|timerRemaining--/.test(read(`js/views/${v}.js`)));
  ok(stray.length === 0, "K2 none counts down by itself again", stray.join(", "));
}

console.log(fails === 0 ? "\nALL PASS\n" : `\n${fails} FAILURE(S)\n`);
process.exit(fails === 0 ? 0 : 1);
