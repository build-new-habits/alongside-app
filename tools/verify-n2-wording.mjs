/**
 * tools/verify-n2-wording.mjs
 * 18 Dec 2026 v2
 *
 * v2 - N14 SAFETY-SIGNPOST: 2e re-pointed, not loosened. The red-flag stop's
 *   111 line is now the one stop's ("Call NHS 111 or speak to your GP."),
 *   still a health worry, never the mental health option.
 *
 * 05 Dec 2026 v1
 *
 * N2 WORDING FIXES, PART 2 (overnight queue; go-to-market v2 step 13,
 * items 7 and 10; Graeme said yes to both before testers, 2 Dec 2026).
 *
 * 1. ERROR REPORTS CAN'T CARRY A LINK OR WHAT SOMEONE TYPED (item 7).
 *    The page's own Sentry settings (index.html) are run against a stand-in
 *    Sentry, and real-shaped error reports are passed through beforeSend:
 *    - the page address carrying a physio's link back (#back=v1....) or a
 *      sign-in link (#access_token=...), as the browser SDK puts it in
 *      request.url and in the stack's file names;
 *    - a query string;
 *    - a deliberately broken Restore file: a note pasted in front of a
 *      saved file. The app's own restore turns it away kindly (driven
 *      here), and the error a JSON.parse of it really throws in this engine
 *      (V8 quotes the start of the text) is what goes into the report, as
 *      it would if any parse of it went unhandled;
 *    - Safari's wording of the same error, a rejected promise carrying a
 *      plain string, and a captured message with typed words in quotes.
 *    Nothing of the link or the words may survive anywhere in the event.
 *    What broke stays: the error's type, the plain part of its message,
 *    the feature tag, and the screen (#settings, #onboarding/thread).
 *
 * 2. THE SUPPORT LINE SAYS TO CHOOSE THE MENTAL HEALTH OPTION (item 10).
 *    "If you need to talk to someone" (Wellbeing, the journal, Help), for
 *    adults and for 16-17: NHS 111, call 111 and choose the mental health
 *    option (the NHS's own words for England; it works for Scotland). Never
 *    "option 2", which is not true for every nation. The red-flag stop's
 *    111 line (a health worry before exercise) is not a mental health line
 *    and stays as it was.
 *
 * Red first on alongside-v771: 14 failed (1a-1e, 1g, 1i-1k, 2a, 2a2, 2b,
 * 2b2, 2c). Reversal-proven: each rule in beforeSend taken out alone turns
 * at least one check red (query_string 1d; the # part 1b, 1d; keeping the
 * screen 1h, 1l; quotes 1g, 1i, 1k; "captured with value" 1j; parameters
 * and the message 1k; the error's value 1g, 1i, 1j; the walk 1a-1e).
 */
import fs from "node:fs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 600)}`); }
};
const ROOT = new URL("../", import.meta.url);
const read = p => fs.readFileSync(new URL(p, ROOT), "utf8");

// ── 1. ERROR REPORTS ────────────────────────────────────────────────────
console.log("\nTEST 1 - error reports carry what broke, never a link or typed words");
const live = read("index.html").replace(/<!--[\s\S]*?-->/g, "");
const inline = [...live.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => /sentryOnLoad/.test(m[1]));
let opts = null;
if (inline) {
  const sdom = new JSDOM("<!doctype html>", { runScripts: "outside-only" });
  sdom.window.eval(inline[1]);
  sdom.window.Sentry = { init: o => { opts = o; } };
  try { sdom.window.sentryOnLoad?.(); } catch (e) { console.log("        sentryOnLoad threw", e.message); }
}
ok("1pc. positive control: the page's own beforeSend is reached", typeof opts?.beforeSend === "function");
const send = ev => { try { return opts.beforeSend(structuredClone(ev), {}); } catch (e) { return { threw: e.message }; } };
const S = ev => JSON.stringify(ev);

const HOST = "https://app.buildnewhabits.co.uk";
const PHYSIO = "#back=v1.eyJsaXN0IjpbIktuZWUgcm9sbHMiXSwibm90ZSI6IkdlbnRsZSBvbiB0aGUga25lZSJ9";
const SIGNIN = "#access_token=eyJhbGciOiJIUzI1NiJ9.c2VjcmV0.c2ln&refresh_token=r3fr35h&type=magiclink";
const shaped = (url, type, value, extra = {}) => ({
  exception: { values: [{ type, value, mechanism: { type: "onerror", handled: false },
    stacktrace: { frames: [
      { filename: url, abs_path: url, function: "?", lineno: 1, colno: 1 },
      { filename: `${HOST}/js/app.js`, function: "init", lineno: 292, colno: 7 },
    ] } }] },
  request: { url, headers: { "User-Agent": "phone", Referer: url } },
  tags: { feature: "router", view: "today" },
  ...extra,
});

// 1a-1b. A physio's link back, on the page address.
let out = send(shaped(`${HOST}/${PHYSIO}`, "TypeError", "Cannot read properties of undefined (reading 'list')"));
ok("1a. a physio's link: nothing of it in the report (address or stack)", !/back=v1|eyJsaXN0|Knee|Gentle/.test(S(out)), S(out));
ok("1b. ... the address itself stays, without the link", out?.request?.url === `${HOST}/`, out?.request?.url);

// 1c. A sign-in link.
out = send(shaped(`${HOST}/${SIGNIN}`, "Error", "boom"));
ok("1c. a sign-in link: no token, of either kind, anywhere", !/access_token|refresh_token|eyJhbGci|r3fr35h|magiclink/.test(S(out)), S(out));

// 1d. A query string, and the SDK's query_string field.
out = send(shaped(`${HOST}/?plan=eyJub3RlIjoiTXkga25lZSJ9&ref=physio`, "Error", "boom",
  { request: { url: `${HOST}/?plan=eyJub3RlIjoiTXkga25lZSJ9&ref=physio`, query_string: "plan=eyJub3RlIjoiTXkga25lZSJ9&ref=physio", fragment: "back=v1.x" } }));
ok("1d. a query string: gone from the address and the SDK's own fields", !/plan=|eyJub3Rl|ref=physio|back=v1/.test(S(out)), S(out));

// 1e. A link written into an error's message, or nested anywhere.
out = send(shaped(`${HOST}/#today`, "Error", `Failed to load ${HOST}/${PHYSIO}`, { contexts: { page: { href: `${HOST}/${SIGNIN}` } } }));
ok("1e. a link inside a message or nested deep in the report: gone", !/back=v1|access_token|eyJ/.test(S(out)), S(out));

// 1f-1g. A deliberately broken Restore file.
const NOTE = "My knee flared on the stairs again and I felt low";
const broken = `${NOTE} {"about":"Alongside: Move backup","store":{"journalEntries":[{"text":"${NOTE}"}]}}`;
let parseError = null;
try { JSON.parse(broken); } catch (e) { parseError = e; }
ok("1fpc. positive control: this engine's parse error quotes the typed words", !!parseError && /My knee/.test(parseError.message), parseError?.message);
{
  const dom = new JSDOM('<!doctype html><div id="main-content"></div>', { url: `${HOST}/` });
  globalThis.window = dom.window; globalThis.document = dom.window.document;
  for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent"])
    Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
  dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  globalThis.history = dom.window.history; globalThis.location = dom.window.location;
  const RF = await import(new URL("js/views/restore-flow.js", ROOT).href);
  let said = null, threw = null;
  try { RF.restoreFromText(broken, { onMessage: m => { said = m; }, onRestored: () => { said = "restored"; } }); } catch (e) { threw = e; }
  ok("1f. the app's own restore turns the broken file away kindly, without throwing", !threw && typeof said === "string" && said !== "restored" && !/My knee/.test(said), threw?.message || said);
}
out = send(shaped(`${HOST}/#settings`, parseError?.name || "SyntaxError", parseError?.message || ""));
ok("1g. the broken file's parse error: none of the typed words reach the report", !!out && !/knee|flared|stairs|felt low|My /.test(S(out)), S(out));
ok("1h. ... and the report still says what broke, and on which screen",
   out?.exception?.values?.[0]?.type === "SyntaxError" && /Unexpected token|not valid JSON/.test(out?.exception?.values?.[0]?.value || "") &&
   out?.request?.url === `${HOST}/#settings` && out?.tags?.feature === "router", S(out));

// 1i. Safari's wording, a plain-string rejection, and a captured message.
out = send(shaped(`${HOST}/#journal-entry`, "SyntaxError", `JSON Parse error: Unexpected identifier "My"`));
ok("1i. Safari's parse error: the quoted word is gone, the kind of error stays", !!out && !/\bMy\b/.test(out.exception?.values?.[0]?.value || "My") &&/JSON Parse error: Unexpected identifier/.test(out.exception.values[0].value), S(out));
out = send(shaped(`${HOST}/#journal-entry`, "UnhandledRejection", `Non-Error promise rejection captured with value: ${NOTE}\nand on a second line, the stairs`));
ok("1j. a rejected promise carrying typed words: they're gone", !!out && !/knee|flared|felt low/.test(S(out)) && /Non-Error promise rejection captured with value/.test(out.exception.values[0].value), S(out));
out = send({ message: `Could not save "${NOTE}"`, logentry: { message: `Could not save %s`, params: [NOTE] }, request: { url: `${HOST}/#journal-entry` } });
ok("1k. a captured message with typed words, in quotes or as a parameter: gone", !!out && !/knee|flared|felt low/.test(S(out)) && /Could not save/.test(out.message || ""), S(out));

// 1l. What a report is for still arrives, and odd shapes never break it.
out = send({ message: "boom", tags: { feature: "router", view: "onboarding/thread" }, request: { url: `${HOST}/#onboarding/thread` } });
ok("1l. a plain error keeps its words, its feature and its screen", out?.message === "boom" && out?.tags?.view === "onboarding/thread" && out?.request?.url === `${HOST}/#onboarding/thread`, S(out));
out = send({});
ok("1m. an empty report passes through without throwing", !!out && !out.threw, S(out));
out = send(shaped(`${HOST}/#today`, "Error", "boom", { user: { id: "x" }, breadcrumbs: [{ message: NOTE }], extra: { note: NOTE } }));
ok("1n. the user, breadcrumbs and extra data are still removed (as before)", !!out && !out.user && !out.breadcrumbs && !out.extra && !out.request?.headers, S(out));

// ── 2. THE SUPPORT LINE ─────────────────────────────────────────────────
console.log("\nTEST 2 - NHS 111: call 111 and choose the mental health option");
{
  const dom = new JSDOM('<!doctype html><div id="main-content"></div>', { url: "https://x/" });
  globalThis.window = dom.window; globalThis.document = dom.window.document;
  for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent"])
    Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
  dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  dom.window.scrollTo = () => {};
  globalThis.history = dom.window.history; globalThis.location = dom.window.location;
  const B = new URL("js/", ROOT).href;
  const { store } = await import(B + "store.js");
  const { supportLinesHTML } = await import(B + "data/support-lines.js");
  const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
  const item111 = html => {
    const box = document.createElement("div"); box.innerHTML = html;
    const a = box.querySelector('a[href="tel:111"]');
    return { li: a?.closest("li"), a, box };
  };
  const each = [
    ["adults", () => { localStorage.clear(); store.init(); store.set("consent", { ...(store.get("consent") || {}), ageConfirmed: true, ageGroup: "adult" }); }],
    ["16-17", () => { localStorage.clear(); store.init(); store.set("consent", { ...(store.get("consent") || {}), ageConfirmed: true, ageGroup: "young-16" }); }],
  ];
  let i = 0;
  for (const [who, setup] of each) {
    setup();
    const { li, a, box } = item111(supportLinesHTML(`sl-${i}`));
    const t = txt(li);
    ok(`2${"ab"[i]}pc. positive control (${who}): the list draws, with its 111 link`, !!a && (who === "16-17" ? /Childline/.test(txt(box)) : !/Childline/.test(txt(box))), txt(box));
    ok(`2${"ab"[i]}. ${who}: NHS 111 says call 111 and choose the mental health option`, /NHS 111/.test(t) && /call 111 and choose the mental health option/.test(t), t);
    ok(`2${"ab"[i]}2. ${who}: said once, the link still reads "call 111", never "option 2"`,
       (t.match(/mental health option/g) || []).length === 1 && txt(a) === "call 111" && !/option 2/i.test(txt(box)), t);
    i++;
  }
  const src = ["js/data/support-lines.js", "js/data/age-version.js"].map(read).join("\n");
  ok("2c. both lists carry the line in their data (adults and the young versions)", (src.match(/choose the mental health option/g) || []).length >= 2);
  ok("2d. no support list says \"option 2\"", !/option 2/i.test(src.replace(/\/\*[\s\S]*?\*\//g, "")));
  const rf = read("js/data/red-flag.js");
  ok("2e. the red-flag stop's 111 line is unchanged (a health worry, not mental health)", /Please get checked before you exercise again\. Call NHS 111 or speak to your GP\./.test(rf) && !/mental health/i.test(rf));
}

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
