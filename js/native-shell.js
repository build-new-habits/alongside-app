/**
 * js/native-shell.js
 * 12 Dec 2026 v1
 *
 * N6 WRAP (13b): the Android shell. When the app runs inside the Capacitor
 * shell (native/), a running countdown still ends with a sound and a buzz
 * with the screen off or another app in front.
 *
 * Graeme, 3 Dec 2026, 14:30: "something to ensure that it carries on in the
 * background even though the screen is off ... That's something I want to
 * make sure happens".
 *
 * HOW. A page can't sound anything while the phone holds it back. So when
 * the page is hidden (or the shell says it paused), each running countdown
 * books one phone notification for the moment it ends: the true end from
 * N0's clock (its start plus its seconds left). Coming back cancels them,
 * and the screen carries on as it always has. A paused timer books nothing.
 *
 * ON THE WEB NOTHING CHANGES. Every call here returns at once unless
 * window.Capacitor says it is the native shell. verify-native-shell proves it.
 *
 * Permission. The notification permission is asked once, while the screen is
 * on, when a countdown first starts in the shell. Exact timing on Android 12
 * and later also needs "Alarms & reminders", which is the phone's setting:
 * this file only reads it, and never opens the phone's settings (the plugin
 * would, mid-session, if asked for an exact alarm it may not have). Without
 * it the notice still comes, but the phone may deliver it a little late.
 *
 * Words: "Time's up." (the timers' own words). No health claims.
 */

const CHANNEL = "timers";
const _booked = new Map();   // clock key -> notification id
let _plugin;                 // undefined: not looked up yet
let _ready = null;           // Promise<boolean>: permission and channel
let _exact = false;          // Alarms & reminders allowed
let _nextId = 7001;

/** True only inside the native shell (never on the web). */
export function inShell() {
  try {
    const C = globalThis.window?.Capacitor;
    return !!(C && typeof C.isNativePlatform === "function" && C.isNativePlatform() === true);
  } catch { return false; }
}

function notes() {
  if (_plugin !== undefined) return _plugin;
  _plugin = null;
  try {
    const C = globalThis.window?.Capacitor;
    _plugin = C?.Plugins?.LocalNotifications
      || (typeof C?.registerPlugin === "function" ? C.registerPlugin("LocalNotifications") : null)
      || null;
  } catch { _plugin = null; }
  return _plugin;
}

/**
 * Called when a countdown starts, while the screen is on. In the shell, asks
 * once for the notification permission and makes the timers' channel.
 */
export function prepareShell() {
  if (!inShell()) return Promise.resolve(false);
  if (_ready) return _ready;
  const p = notes();
  if (!p) return (_ready = Promise.resolve(false));
  _ready = (async () => {
    try {
      let s = await p.checkPermissions();
      if (s?.display !== "granted") s = await p.requestPermissions();
      if (s?.display !== "granted") return false;
      try { _exact = (await p.checkExactNotificationSetting?.())?.exact_alarm === "granted"; } catch { _exact = false; }
      await p.createChannel?.({
        id: CHANNEL, name: "Session timers", description: "Time's up, when the screen is off",
        importance: 5, visibility: 1, vibration: true,
      });
      return true;
    } catch { return false; }
  })();
  return _ready;
}

/**
 * Book the end of each running countdown: [{ key, endsAt }] (endsAt in ms).
 * In the shell only; anything already booked for a key is replaced.
 */
export async function bookEnds(ends) {
  if (!inShell() || !ends || !ends.length) return;
  const p = notes(); if (!p) return;
  if (!(await prepareShell())) return;
  const now = Date.now();
  const list = [];
  for (const { key, endsAt } of ends) {
    if (!(endsAt > now)) continue;
    let id = _booked.get(key);
    if (id == null) { id = _nextId++; _booked.set(key, id); }
    list.push({
      id, title: "Alongside", body: "Time's up.", channelId: CHANNEL,
      schedule: { at: new Date(endsAt), allowWhileIdle: true },
      isExactNotification: _exact,
    });
  }
  if (!list.length) return;
  try { await p.schedule({ notifications: list }); } catch { /* the screen still shows the true time on return */ }
}

/**
 * The shell's own pause and resume (the App plugin), as well as the page's
 * visibilitychange: whichever comes first books, and booking twice replaces.
 */
export function whenShellPauses(onPause, onResume) {
  if (!inShell()) return false;
  try {
    const C = globalThis.window.Capacitor;
    const app = C?.Plugins?.App || (typeof C?.registerPlugin === "function" ? C.registerPlugin("App") : null);
    if (!app?.addListener) return false;
    app.addListener("pause", () => onPause());
    app.addListener("resume", () => onResume());
    return true;
  } catch { return false; }
}

/** Cancel what was booked (coming back, or a clock stopped or paused). */
export async function cancelEnds(keys) {
  if (!inShell()) return;
  const p = notes(); if (!p) return;
  const ids = [];
  for (const k of keys ?? [..._booked.keys()]) {
    const id = _booked.get(k);
    if (id != null) { ids.push({ id }); _booked.delete(k); }
  }
  if (!ids.length) return;
  try { await p.cancel({ notifications: ids }); } catch { /* */ }
}
