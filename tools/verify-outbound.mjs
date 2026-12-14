/**
 * tools/verify-outbound.mjs
 * 14 Dec 2026 v8
 *
 * v8 - N7b PLAY-BILLING. A fourth file may send: js/data/play-billing.js,
 *   only inside check(), only while Play is ready (switched on, the Android
 *   app, an adult version, and the account service's Supabase https address
 *   and key), only to its one /functions/v1/play-purchase address, with no
 *   cookies or referrer, and only the purchase token and product id (4m-4p).
 *   4b re-pointed to name it; nothing else may send. Payments start
 *   switched off (4p). What it sends is driven in verify-play-billing.
 *
 * 28 Nov 2026 v7
 *
 * v7 - Row 13a ACCOUNTS, S1. A third file may send: js/data/account-client.js,
 *   only inside call(), only while the account service is set (a Supabase
 *   https address and key), only to its listed /auth/v1/ and /rest/v1/
 *   addresses, with no cookies or referrer, refusing any body field it may
 *   not send; and the account service starts empty (4h-4k). What it sends is
 *   driven in verify-accounts-rules.
 *
 * 24 Nov 2026 v6
 *
 * v6 - P-45 THE LIVE LINK. A second, and only other, file may send:
 *   js/data/live-link.js, only inside rpc(), only while the relay is set
 *   (a Supabase https address and key), only to its /rest/v1/rpc/ address,
 *   with no cookies or referrer; and the relay starts empty (4e-4g). Its
 *   privacy lines are drafted for Foot Anstey before it is switched on.
 *
 * v5 - D-11 PROGRESS-SHARE. 2c reads the font faces per family: Inter keeps
 *   its four weights; Newsreader, the certificate's serif (OFL, served from
 *   the app like Inter), has 500 and 400 italic (2c2); no other family
 *   (2c3). 2e already holds every face file to the offline list.
 *
 * 05 Oct 2026 v4
 *
 * v4 - SW-INCREMENTAL. 3a2: the Sentry loader is async, so it never holds up
 *   opening the app.
 *
 * v3 - B3 DOMAIN: 2e reads the offline list's relative paths (sw.js v624).
 * v3 - B5 EVIDENCE. The app now has exactly one way to send something it
 *   made: js/data/evidence.js, to the survey receiver, only once the person
 *   presses Send, and only while the receiver is set. 4b-4d hold it to that:
 *   one POST in the whole of js/, in that file, inside sendEvidence, behind
 *   enabled(); and the receiver starts empty. Driven in verify-evidence.
 *
 *
 * v2 - SENTRY-SESSIONS. 3s: no release-health sessions, so nothing is sent
 *   when the app opens without an error.
 *
 * PT-1 OUTBOUND. Nothing leaves the phone that the privacy policy does
 * not name.
 *
 * Found preparing 12g (30 Sep): the consent screen says "Your answers stay
 * on your device", and on every open the page fetched the Inter font from
 * Google (the phone's address to Google) and loaded Sentry with its
 * defaults, whose breadcrumbs carry console output -- and store.js logs
 * whole activity entries (a session note, mood after) to the console.
 *
 * Graeme, 30 Sep: keep Sentry, locked down; serve the font from the app.
 *
 *   1. The only third-party address the page loads is the Sentry loader.
 *      No Google Fonts, anywhere in the page, the styles or the code.
 *   2. Inter is served from the app: @font-face on local woff2 files that
 *      exist, and the service worker keeps them for offline use.
 *   3. Sentry is initialised before its loader, errors only: no personal
 *      data, no breadcrumbs, no replay, no tracing; beforeSend removes the
 *      user, breadcrumbs, extra data and request headers from every event.
 *      Driven: the page's own init runs against a stand-in Sentry and a
 *      real-shaped event carrying a session note is passed through it.
 *   4. No code in js/ calls fetch, XMLHttpRequest, sendBeacon or a
 *      WebSocket on an absolute web address.
 */
import fs from "node:fs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");

const ROOT = new URL("../", import.meta.url);
const read = p => fs.readFileSync(new URL(p, ROOT), "utf8");
const exists = p => fs.existsSync(new URL(p, ROOT));

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};

const html = read("index.html");
const live = html.replace(/<!--[\s\S]*?-->/g, "");

// ── 1. THIRD PARTIES ────────────────────────────────────────────────────
console.log("\nTEST 1 - the only third party the page loads is Sentry");
const external = [...live.matchAll(/\b(?:src|href)\s*=\s*"(https?:\/\/[^"]+)"/g)].map(m => m[1]);
ok("1a. every external address in the page is the Sentry loader",
   external.length > 0 && external.every(u => /^https:\/\/js-de\.sentry-cdn\.com\//.test(u)), JSON.stringify(external));
function walk(dir, ext, out = []) {
  for (const e of fs.readdirSync(new URL(dir, ROOT), { withFileTypes: true })) {
    const p = `${dir}${e.name}`;
    if (e.isDirectory()) walk(p + "/", ext, out); else if (p.endsWith(ext)) out.push(p);
  }
  return out;
}
const css = walk("css/", ".css");
const js  = walk("js/", ".js");
const google = [...css, ...js, "index.html", "sw.js"].filter(p => /fonts\.googleapis|fonts\.gstatic/.test(read(p).replace(/\/\*[\s\S]*?\*\//g, "").replace(/<!--[\s\S]*?-->/g, "").split("\n").filter(l => !/^\s*(\/\/|\*)/.test(l)).join("\n")));
ok("1b. no Google Fonts in the page, the styles, the code or the service worker", google.length === 0, google.join(", "));

// ── 2. THE FONT IS THE APP'S OWN ────────────────────────────────────────
console.log("\nTEST 2 - Inter is served from the app");
const faceFile = css.find(p => /@font-face[\s\S]*?Inter/.test(read(p)));
const faceSrc = faceFile ? read(faceFile) : "";
const urls = [...faceSrc.matchAll(/url\(\s*["']?([^"')]+\.woff2)["']?\s*\)/g)].map(m => m[1]);
const resolved = urls.map(u => new URL(u, new URL(faceFile, ROOT)));
ok("2a. an @font-face for Inter on local woff2 files", !!faceFile && urls.length >= 4 && urls.every(u => !/^https?:/.test(u)), `${faceFile} ${JSON.stringify(urls)}`);
ok("2b. the files are there", resolved.length >= 4 && resolved.every(u => fs.existsSync(u)), resolved.map(u => u.pathname).join(", "));
// v5, D-11: the faces are read per family. Inter keeps its four weights;
// Newsreader (the certificate's serif, OFL, served from the app like Inter)
// has two faces: 500 upright and 400 italic.
const faces = [...faceSrc.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(m => m[1]);
const faceOf = f => ({ family: (f.match(/font-family:\s*["']?([^"';]+)/) || [])[1], weight: (f.match(/font-weight:\s*(\d+)/) || [])[1], style: (f.match(/font-style:\s*(\w+)/) || [, "normal"])[1] });
const weightsOf = fam => faces.map(faceOf).filter(f => f.family === fam).map(f => `${f.weight}${f.style === "italic" ? "i" : ""}`).sort().join(",");
const weights = weightsOf("Inter");
ok("2c. the four weights the app uses: 400, 500, 600, 700", weights === "400,500,600,700", weights);
ok("2c2. and the certificate's serif, Newsreader: 500, and 400 italic", weightsOf("Newsreader") === "400i,500", weightsOf("Newsreader"));
ok("2c3. no other family is served", faces.map(faceOf).every(f => f.family === "Inter" || f.family === "Newsreader"), faces.map(faceOf).map(f => f.family).join(","));
ok("2d. the styles load it", /@import\s+(?:url\()?["']?(?:\.\/)?base\/fonts\.css/.test(read("css/main.css")) || live.includes("css/base/fonts.css"),
   "fonts.css is not imported by main.css or linked from the page");
const sw = read("sw.js");
const shell = sw.slice(sw.indexOf("const SHELL_URLS"), sw.indexOf("];", sw.indexOf("const SHELL_URLS")));
const fontPaths = resolved.map(u => u.pathname.replace(new URL(ROOT).pathname, "./"));
ok("2e. the service worker keeps the font and its stylesheet for offline use",
   fontPaths.length >= 4 && fontPaths.every(p => shell.includes(`"${p}"`)) && shell.includes('"./css/base/fonts.css"'),
   fontPaths.filter(p => !shell.includes(`"${p}"`)).join(", ") || "css/base/fonts.css missing");

// ── 3. SENTRY, LOCKED DOWN ──────────────────────────────────────────────
console.log("\nTEST 3 - Sentry sends errors only, with nothing personal");
const loaderAt = live.indexOf("js-de.sentry-cdn.com");
const inline = [...live.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => /sentryOnLoad/.test(m[1]));
ok("3a. Sentry is configured before its loader", !!inline && inline.index < loaderAt);
// SW-INCREMENTAL, 05 Oct. A plain script tag held up every open until Sentry's
// server answered; it is outside the app's own cache.
const loaderTag = (live.match(/<script[^>]*js-de\.sentry-cdn\.com[^>]*>/) || [""])[0];
ok("3a2. the Sentry loader does not hold up the page (async)", /\basync\b/.test(loaderTag), loaderTag);
let opts = null;
if (inline) {
  const dom = new JSDOM("<!doctype html>", { runScripts: "outside-only" });
  dom.window.eval(inline[1]);
  dom.window.Sentry = { init: o => { opts = o; } };
  try { dom.window.sentryOnLoad?.(); } catch (e) { console.log("        sentryOnLoad threw", e.message); }
}
ok("3b. no personal data, no replay, no tracing",
   !!opts && opts.sendDefaultPii === false && opts.tracesSampleRate === 0 && opts.replaysSessionSampleRate === 0 && opts.replaysOnErrorSampleRate === 0,
   JSON.stringify(opts && { pii: opts.sendDefaultPii, t: opts.tracesSampleRate, r: opts.replaysSessionSampleRate, re: opts.replaysOnErrorSampleRate }));
ok("3s. no release-health sessions: nothing sent on an open without an error",
   opts?.autoSessionTracking === false && typeof opts?.integrations === "function" &&
   opts.integrations([{ name: "BrowserSession" }, { name: "GlobalHandlers" }]).map(i => i.name).join() === "GlobalHandlers",
   JSON.stringify(opts && { ast: opts.autoSessionTracking }));
ok("3c. no breadcrumbs: every one is dropped", typeof opts?.beforeBreadcrumb === "function" &&
   opts.beforeBreadcrumb({ category: "console", message: "Duplicate activity entry {note: 'Back flared again'}" }) === null);
const event = {
  message: "boom", tags: { feature: "router", view: "workout" },
  user: { ip_address: "{{auto}}", id: "x" },
  breadcrumbs: [{ category: "console", message: "entry {note: 'Back flared again', moodAfter: 3}" }],
  extra: { trail: ["today", "red-flag", "workout"], entry: { note: "Back flared again" } },
  request: { url: "https://x/#workout", headers: { "User-Agent": "phone" }, cookies: "a=b" },
  contexts: { state: { note: "Back flared again" } },
};
const sent = typeof opts?.beforeSend === "function" ? opts.beforeSend(structuredClone(event), {}) : null;
ok("3d. an event keeps the error and which feature it came from", !!sent && sent.message === "boom" && sent.tags?.feature === "router");
ok("3e. and loses the user, breadcrumbs, extra data, request headers and cookies",
   !!sent && !sent.user && !sent.breadcrumbs && !sent.extra && !sent.request?.headers && !sent.request?.cookies,
   JSON.stringify(sent));
ok("3f. nothing a person wrote survives anywhere in the event", !!sent && !/Back flared|moodAfter/.test(JSON.stringify(sent)), JSON.stringify(sent));

// ── 4. NO OTHER OUTBOUND CALLS ──────────────────────────────────────────
console.log("\nTEST 4 - the code makes no calls to the web");
const calls = [];
for (const p of js) {
  const src = read(p).replace(/\/\*[\s\S]*?\*\//g, "").split("\n").filter(l => !/^\s*\/\//.test(l)).join("\n");
  if (/fetch\(\s*[`'"]https?:/.test(src) || /XMLHttpRequest|sendBeacon|new WebSocket/.test(src)) calls.push(p);
}
ok("4a. no fetch, XMLHttpRequest, sendBeacon or WebSocket to a web address", calls.length === 0, calls.join(", "));
const posts = js.filter(p => /method:\s*["']POST["']/.test(read(p).replace(/\/\*[\s\S]*?\*\//g, "")));
ok("4b. three files in the app can send anything: evidence.js, (v6, P-45) live-link.js and (v8, N7b) play-billing.js", posts.length === 3 && posts.some(f => /data\/evidence\.js$/.test(f)) && posts.some(f => /data\/live-link\.js$/.test(f)) && posts.some(f => /data\/play-billing\.js$/.test(f)), posts.join(", "));
const ev = read("js/data/evidence.js");
const fnBody = ev.slice(ev.indexOf("export async function sendEvidence"), ev.indexOf("export function researchMessages"));
ok("4c. only inside sendEvidence, and only while the receiver is set", /if \(!enabled\(\)/.test(fnBody) && /method: "POST"/.test(fnBody));
ok("4d. the receiver starts empty: nothing is sent until it is set", /export const RECEIVER = \{ url: "", key: ""/.test(ev));
const ll = read("js/data/live-link.js").replace(/\/\*[\s\S]*?\*\//g, "");
const rpcBody = ll.slice(ll.indexOf("async function rpc("), ll.indexOf("return {", ll.indexOf("async function rpc(")));
ok("4e. live-link.js: only inside rpc(), and only while the relay is set", (ll.match(/method:\s*"POST"/g) || []).length === 1 && /method: "POST"/.test(rpcBody) && /if \(!on\) throw/.test(rpcBody));
ok("4f. ... only to a Supabase https address's RPC, with no cookies or referrer", /const on = \/\^https:\\\/\\\/\[a-z0-9-\]\+\\\.supabase\\\.co\$\//.test(ll) && /\$\{url\}\/rest\/v1\/rpc\/\$\{name\}/.test(rpcBody) && /credentials: "omit"/.test(rpcBody) && /referrerPolicy: "no-referrer"/.test(rpcBody));
ok("4g. the relay starts empty: nothing is sent until it is set", /export const RELAY = Object\.freeze\(\{ url: "", anonKey: "" \}\);/.test(read("js/data/relay-config.js")));
const acRaw = read("js/data/account-client.js").replace(/\/\*[\s\S]*?\*\//g, "");
const callBody = acRaw.slice(acRaw.indexOf("async function call("), acRaw.indexOf("return {", acRaw.indexOf("async function call(")));
ok("4h. account-client.js: one fetch, only inside call(), only while set up", (acRaw.match(/fetchImpl\(/g) || []).length === 1 && /fetchImpl\(/.test(callBody) && /if \(!on\) throw/.test(callBody));
ok("4i. ... only to a Supabase https address, to the listed addresses only", /const on = \/\^https:\\\/\\\/\[a-z0-9-\]\+\\\.supabase\\\.co\$\//.test(acRaw) && /if \(!PATHS\.has\(path\.split\("\?"\)\[0\]\)\) throw/.test(callBody) && /const PATHS = new Set\(\[\s*"\/auth\/v1\/otp"/.test(acRaw));
ok("4j. ... with no cookies or referrer, and never a body field it may not send", /credentials: "omit"/.test(callBody) && /referrerPolicy: "no-referrer"/.test(callBody) && /!BODY_KEYS\.has\(k\)\)\) throw/.test(callBody));
ok("4k. the account service starts empty: nothing is sent until it is set", /export const ACCOUNTS = Object\.freeze\(\{ url: "", anonKey: "" \}\);/.test(read("js/data/account-config.js")));
const fetchFiles = js.filter(p => /fetch(Impl)?\(/.test(read(p).replace(/\/\*[\s\S]*?\*\//g, "").split("\n").filter(l => !/^\s*\/\//.test(l)).join("\n")) && /data\/account/.test(p));
ok("4l. of the account files, only account-client.js calls the web", fetchFiles.length === 1 && /account-client\.js$/.test(fetchFiles[0]), fetchFiles.join(", "));

// v8, N7b: Google Play purchases to our server's check.
const pbRaw = read("js/data/play-billing.js").replace(/\/\*[\s\S]*?\*\//g, "").split("\n").filter(l => !/^\s*\/\//.test(l)).join("\n");
const checkBody = pbRaw.slice(pbRaw.indexOf("async function check("), pbRaw.indexOf("\n}\n", pbRaw.indexOf("async function check(")));
ok("4m. play-billing.js: one fetch call, one POST, only inside check()", (pbRaw.match(/\bf\(`/g) || []).length === 1 && (pbRaw.match(/method:\s*"POST"/g) || []).length === 1 && /method: "POST"/.test(checkBody) && /await f\(`\$\{serverUrl\(\)\}\$\{PLAY\.serverPath\}`/.test(checkBody));
ok("4n. ... only after playReady() (switched on, the Android app, adult, a Supabase https address)", /if \(!playReady\(\)\) return \{ ok: false, reason: "off" \}/.test(pbRaw) && /if \(!playReady\(\)\) return "off"/.test(pbRaw) && /const SERVER_RE = \/\^https:\\\/\\\/\[a-z0-9-\]\+\\\.supabase\\\.co\$\//.test(pbRaw) && /serverPath: "\/functions\/v1\/play-purchase"/.test(read("js/data/payments-config.js")));
ok("4o. ... with no cookies or referrer, and only the purchase token and product id", /credentials: "omit"/.test(checkBody) && /referrerPolicy: "no-referrer"/.test(checkBody) && /const body = \{ purchaseToken, productId: PLAY\.product \};/.test(checkBody) && /body: JSON\.stringify\(body\)/.test(checkBody));
ok("4p. payments start switched off: nothing is sent until Graeme switches them on", /export const PAYMENTS = Object\.freeze\(\{ on: false \}\);/.test(read("js/data/payments-config.js")));

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
