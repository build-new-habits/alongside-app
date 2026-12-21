/**
 * tools/verify-pay-button.mjs
 * 21 Dec 2026 v2
 *
 * v2 - APP-ID (21 Dec): the package is uk.co.buildnewhabits.alongside.move.
 *
 * 14 Dec 2026 v1
 *
 * N7d PAY-BUTTON (queue N7d; master schedule row 14; Graeme, 14 Dec: Google
 * Play only for launch, "Yes please"). Keep the Plan with Pay with Google
 * Play, switched off. Drives the real screens (views/upgrade.js render and
 * onMount, Settings › Your plan through SettingsView), with a stand-in
 * Google Play and server, through data/play-billing.js.
 *
 *   A  Switched off (the real setting): Keep the Plan is exactly as before,
 *      Not open yet, in a browser and in the Android app alike
 *   B  Switched on, in the Android app: the price as a real radio group
 *      (yearly first, nothing ticked), Before you pay with the payment
 *      terms, Pay with Google Play, and no website button anywhere
 *   C  During a trial: no button and You can pay from, until its last two
 *      days; then the button and the no gap line
 *   D  The under-18 version: its own line, no button
 *   E  Paying: no choice says so and asks nothing of Google; a choice buys
 *      that plan; the Plan's page then says what, until when, and how paid
 *   F  What goes wrong is said plainly, and cancelling says nothing
 *   G  Settings › Your plan once paid: what, when, Manage in Google Play;
 *      unpaid exactly as before
 *   H  The words: in one file, nothing about health, no pressure
 *
 * Red on alongside-v789 (no pay screen exists).
 */
import { agreed } from "./agreed.mjs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");
const dom = new JSDOM('<!doctype html><body><div id="app"><main id="main-content"></main></div></body>', { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "Blob"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; dom.window.HTMLElement.prototype.scrollIntoView = () => {};
globalThis.history = dom.window.history; globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s) };
globalThis.Audio = class { addEventListener() {} play() { return Promise.resolve(); } pause() {} };
globalThis.fetch = async () => ({ ok: false, json: async () => ({}) });

const fs = await import("node:fs");
const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 300)}`); }
};
async function block(name, fn) { try { await fn(); } catch (e) { ok(`${name}: ran without throwing`, false, e.stack?.split("\n").slice(0, 3).join(" | ")); } }
const wait = ms => new Promise(r => setTimeout(r, ms));

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
window.router = router;
const navs = []; router.navigate = r => { navs.push(r); }; router.back = () => navs.push("back");
const UP = await import(B + "views/upgrade.js");
const TR = await import(B + "data/plan-trial.js");
const PR = await import(B + "data/pricing.js");
const P = await import(B + "data/play-billing.js");
const { SettingsView } = await import(B + "views/settings.js");
const { settingsFind } = await import(new URL("./settings-open.mjs", import.meta.url).href);
let W = null;
try { W = await import(B + "data/pay-words.js"); } catch (e) { ok("loads js/data/pay-words.js", false, e.message); }

const main = document.getElementById("main-content");
const T = el => ((el || main).textContent || "").replace(/\s+/g, " ").trim();
const $ = s => main.querySelector(s);
const tap = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
const submit = () => $("#keep-pay-form")?.dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true }));
const SERVER = { url: "https://abcdefghijklmnop.supabase.co", anonKey: "public-anon-key-" + "x".repeat(24) };

function fakePlay({ reject = null, state = "1" } = {}) {
  const calls = [];
  return {
    calls,
    async getProducts() { calls.push("getProducts"); return { products: [
      { identifier: "yearly", planIdentifier: "alongside_plan", offerId: "early", offerToken: "tok-early" },
      { identifier: "yearly", planIdentifier: "alongside_plan", offerId: null, offerToken: "tok-yearly" },
      { identifier: "monthly", planIdentifier: "alongside_plan", offerId: null, offerToken: "tok-monthly" }] }; },
    async purchaseProduct(o) { calls.push(["buy", o.planIdentifier]); if (reject) throw reject; return { purchaseToken: "play-token-" + "a".repeat(30), purchaseState: state }; },
    async getPurchases() { return { purchases: [] }; },
  };
}
const server = (status = 200, json = { ok: true, period: "yearly", offer: "early", until: "2027-12-14", renewing: true }) =>
  async () => { if (status === 0) throw new TypeError("Failed to fetch"); return { ok: status < 300, status, json: async () => json }; };

function person({ young = false } = {}) {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Sam"); store.set("tier", "free"); store.set("planTrial", {});
  store.set("consent", { ...(store.get("consent") || {}), ageConfirmed: true, ageGroup: young ? "young-16" : "adult" });
  Object.defineProperty(dom.window.navigator, "onLine", { value: true, configurable: true });
}
const shell = plugin => { window.Capacitor = { isNativePlatform: () => true, Plugins: plugin ? { NativePurchases: plugin } : {} }; };
const browser = () => { delete window.Capacitor; };
const on = (plugin, fetchImpl = server()) => P._configureForTest({ payments: { on: true }, config: SERVER, fetchImpl, plugin });
const off = () => P._configureForTest({});
const keep = () => { router.upgradeStage = "keep"; main.innerHTML = UP.render(); UP.onMount(); };
const choose = v => { const r = $(`input[name="keep-period"][value="${v}"]`); if (r) { r.checked = true; } return !!r; };

// ══ A ══
await block("A", async () => {
  console.log("\nA. Switched off: Keep the Plan exactly as before");
  for (const [where, set] of [["a browser", () => browser()], ["the Android app, Play and the server ready", () => shell(fakePlay())]]) {
    person(); set(); P._configureForTest({ config: SERVER, fetchImpl: server() });
    keep();
    ok(`A1. ${where}: Not open yet, nobody can pay yet`, T($("#keep-not-yet-h")) === "Not open yet" && /nobody can pay yet/.test(T($("#keep-not-yet"))));
    ok(`A2. ${where}: no price choice, no pay button, nothing about Google Play`, !$("#keep-pay-form") && !$("#keep-pay-play") && !/Google Play/.test(T()));
  }
  ok("A3. payments are off in the app's own setting", (await import(B + "data/payments-config.js")).PAYMENTS.on === false);
  // Switched on but in a browser: still Not open yet (paying on the website is set aside).
  person(); browser(); on(fakePlay()); keep();
  ok("A4. switched on, but in a browser: Not open yet (no website payment)", !!$("#keep-not-yet") && !$("#keep-pay-play"));
  off(); browser();
});

// ══ B ══
await block("B", async () => {
  console.log("\nB. Switched on, in the Android app");
  person(); const play = fakePlay(); shell(play); on(play); keep();
  const fs_ = $("#keep-choose");
  ok("B1. the price is a real radio group with a visible legend", fs_?.tagName === "FIELDSET" && T(fs_.querySelector("legend")) === "Choose how often");
  const radios = [...main.querySelectorAll('input[name="keep-period"]')];
  ok("B2. yearly first, then monthly; nothing ticked", radios.map(r => r.value).join(",") === "yearly,monthly" && radios.every(r => !r.checked && r.type === "radio"));
  ok("B3. each choice is a whole card to tap, named by its price", radios.every(r => r.closest("label.upgrade-keep__option")) && T(radios[0].closest("label")).includes(`${PR.PRICE_EARLY_ANNUAL} a year`) && T(radios[1].closest("label")).includes(`${PR.PRICE_MONTHLY} a month`));
  ok("B4. Before you pay: three lines and the payment terms, always shown", main.querySelectorAll(".upgrade-keep__terms li").length === 3 && /renews by itself until you cancel/.test(T($(".upgrade-keep__terms"))) && /Cancel any time in Google Play/.test(T($(".upgrade-keep__terms"))) && /Within 14 days of paying/.test(T($(".upgrade-keep__terms"))));
  const a = $(".upgrade-keep__terms a");
  ok("B5. Read the payment terms opens the Terms, safely", T(a) === "Read the payment terms" && a.getAttribute("href") === "https://buildnewhabits.co.uk/terms/" && /noopener/.test(a.rel) && /noreferrer/.test(a.rel));
  const btn = $("#keep-pay-play");
  ok("B6. Pay with Google Play: a real submit button named by its words", btn?.tagName === "BUTTON" && btn.type === "submit" && T(btn) === "Pay with Google Play" && !btn.hasAttribute("aria-label"));
  ok("B7. no website button and no Stripe anywhere", !/website|Stripe|browser/i.test(T()));
  ok("B8. Nothing is lost, and Back to Home", /Nothing is lost\./.test(T()) && T($('[data-action="keep-home"]')) === "Back to Home");
  ok("B9. the error line and the status line are announced", $("#keep-pay-error")?.getAttribute("role") === "alert" && $("#keep-pay-status")?.getAttribute("role") === "status");
  ok("B10. Google Play was not asked anything just by opening the screen", play.calls.length === 0);
  off(); browser();
});

// ══ C ══
await block("C", async () => {
  console.log("\nC. During a trial: from its last two days");
  person(); const play = fakePlay(); shell(play); on(play);
  TR.startTrial(); const t = store.get("planTrial");
  ok("Cpc. the fixture: a trial on its first day", TR.trialActive() && TR.daysLeft() === 14);
  keep();
  ok("C1. 14 days left: no pay button", !$("#keep-pay-play"));
  ok("C2. ...and You can pay from, with both days in words", !!$("#keep-pay-from") && T($("#keep-pay-from")).includes(W.dayWords(t.endsOn)) && /You can pay from .+, so you don.t give up any free days\./.test(T($("#keep-pay-from"))), T($("#keep-pay-from")));
  ok("C3. the prices and the terms still show", main.querySelectorAll('input[name="keep-period"]').length === 2 && !!$(".upgrade-keep__terms"));
  TR.devTwoDaysLeft();
  keep();
  ok("C4. two days left: Pay with Google Play", !!$("#keep-pay-play") && !$("#keep-pay-from"));
  ok("C5. ...with the no gap line, the end day in words", /Your free trial ends on .+\. If you pay now, the Plan carries on with no gap, and the first payment is today\./.test(T($("#keep-no-gap"))) && T($("#keep-no-gap")).includes(W.dayWords(store.get("planTrial").endsOn)));
  off(); browser();
});

// ══ D ══
await block("D", async () => {
  console.log("\nD. The under-18 version");
  person({ young: true }); const play = fakePlay(); shell(play); on(play); keep();
  ok("D1. no pay button, no price choice", !$("#keep-pay-play") && !$("#keep-pay-form"));
  ok("D2. its own line instead", !!$("#upgrade-young") && T($("#upgrade-young")).length > 20);
  off(); browser();
});

// ══ E ══
await block("E", async () => {
  console.log("\nE. Paying");
  person(); let play = fakePlay(); shell(play); on(play); keep();
  submit(); await wait(5);
  ok("E1. no choice: Choose yearly or monthly first, focus to the choice", T($("#keep-pay-error")) === "Choose yearly or monthly first." && document.activeElement === $("#keep-choose"));
  ok("E2. ...and Google Play was asked nothing", play.calls.length === 0);
  choose("yearly"); submit(); await wait(20);
  ok("E3. yearly chosen: Google Play's sheet for the yearly plan", play.calls.some(c => c[0] === "buy" && c[1] === "yearly"));
  ok("E4. the server's yes: the Plan's page, You have a Plan.", T(main.querySelector("h1")) === "You have a Plan." && store.get("tier") === "personal");
  ok("E5. it says what, until when, and how it was paid", T($("#upgrade-paid")) === "The Plan, yearly. Renews on 14 December 2027. Paid through Google Play.", T($("#upgrade-paid")));
  ok("E6. Thank you. The Plan is yours. (announced once)", T($("#upgrade-paid-status")) === "Thank you. The Plan is yours." && $("#upgrade-paid-status").getAttribute("role") === "status");
  ok("E7. and no longer In the beta you pay nothing", !/In the beta you pay nothing/.test(T()));
  person(); play = fakePlay(); shell(play); on(play, server(200, { ok: true, period: "monthly", until: "2027-01-14", renewing: true })); keep();
  choose("monthly"); submit(); await wait(20);
  ok("E8. monthly chosen: the monthly plan, and its page says so", play.calls.some(c => c[0] === "buy" && c[1] === "monthly") && /The Plan, monthly\. Renews on 14 January 2027\./.test(T($("#upgrade-paid"))));
  // Not paid through Play (the beta's own Plan): unchanged.
  person(); store.set("tier", "personal"); browser(); off(); router.upgradeStage = null; main.innerHTML = UP.render(); UP.onMount();
  ok("E9. on the Plan without paying: You have a Plan. In the beta you pay nothing. (as before)", /In the beta you pay nothing\./.test(T()) && !$("#upgrade-paid"));
  off(); browser();
});

// ══ F ══
await block("F", async () => {
  console.log("\nF. What goes wrong");
  const go = async (plugin, fetchImpl, setup = () => {}) => { person(); shell(plugin); on(plugin, fetchImpl); setup(); keep(); choose("yearly"); submit(); await wait(20); return { err: T($("#keep-pay-error")), st: T($("#keep-pay-status")) }; };
  let r = await go(fakePlay({ reject: Object.assign(new Error("USER_CANCELED"), { code: "USER_CANCELED" }) }), server());
  ok("F1. Google's sheet closed without paying: nothing said, still Keep the Plan, still Free", r.err === "" && r.st === "" && T($("h1")) === "Keep the Plan" && store.get("tier") === "free");
  r = await go(fakePlay(), server(402, { ok: false, reason: "notPaid" }));
  ok("F2. not paid: That payment didn't go through, so nothing was taken. You can try again.", r.err === "That payment didn’t go through, so nothing was taken. You can try again." && store.get("tier") === "free");
  r = await go(fakePlay(), server(0));
  ok("F3. paid but the check couldn't reach the server: You've paid. The Plan will turn on as soon as this phone is online.", r.st === "You’ve paid. The Plan will turn on as soon as this phone is online." && r.err === "");
  const p4 = fakePlay();
  r = await go(p4, server(), () => Object.defineProperty(dom.window.navigator, "onLine", { value: false, configurable: true }));
  ok("F4. offline before anything is bought: You're offline. Nothing was taken. (Google not asked)", r.err === "You’re offline. Nothing was taken. Try again when you’re online." && p4.calls.length === 0);
  r = await go(fakePlay({ state: "2" }), server());
  ok("F5. Google still waiting for the payment: said, as a status, not an error", r.st === "Google Play is still waiting for the payment. The Plan turns on when it’s through." && r.err === "");
  const empty = { calls: [], async getProducts() { return { products: [] }; }, async purchaseProduct() { this.calls.push(1); } };
  r = await go(empty, server());
  ok("F6. Google can't show the Plan: said, nothing bought", r.err === "Google Play couldn’t show the Plan just now. Nothing was taken. Try again later." && empty.calls.length === 0);
  ok("F7. the button works again after each (not left disabled)", $("#keep-pay-play")?.disabled === false);
  off(); browser();
});

// ══ G ══
await block("G", async () => {
  console.log("\nG. Settings › Your plan");
  const openPlan = async () => {
    document.querySelectorAll(".pay-settings-host").forEach(n => n.remove());
    const s = document.createElement("div"); s.className = "pay-settings-host"; document.body.appendChild(s);
    SettingsView(router).mount(s); await wait(20);
    tap(settingsFind(s, '[data-open="about-plan"]')); await wait(20);
    return s;
  };
  person(); store.set("tier", "personal"); store.set("planPayment", { via: "play", period: "yearly", offer: "early", until: "2027-12-14", renewing: true });
  let s = await openPlan();
  ok("G1. paid through Google Play: what and when", T(s.querySelector("#settings-play-paid")) === "The Plan, yearly. Renews on 14 December 2027. Paid through Google Play.", T(s.querySelector("#settings-play-paid")));
  const m = s.querySelector("#settings-manage-play");
  ok("G2. Manage in Google Play: Google's own subscriptions page for Alongside, safely", T(m) === "Manage in Google Play" && m.getAttribute("href") === "https://play.google.com/store/account/subscriptions?sku=alongside_plan&package=uk.co.buildnewhabits.alongside.move" && /noopener/.test(m.rel) && /noreferrer/.test(m.rel));
  ok("G3. ...and no beta lines with it", !/In the beta you pay nothing|aren't live yet/.test(T(s)));
  store.set("planPayment", { via: "play", period: "monthly", until: "2027-01-14", renewing: false });
  s = await openPlan();
  ok("G4. cancelled: Ends on, not Renews on", /The Plan, monthly\. Ends on 14 January 2027\./.test(T(s.querySelector("#settings-play-paid"))));
  person(); store.set("tier", "personal");
  s = await openPlan();
  ok("G5. on the Plan without paying: exactly as before", /In the beta you pay nothing\./.test(T(s)) && /Payment and renewals aren't live yet/.test(T(s)) && !s.querySelector("#settings-play-paid"));
});

// ══ H ══
await block("H", async () => {
  console.log("\nH. The words");
  const all = JSON.stringify(W.WORDS) + W.payFromLine("2026-12-27", "2026-12-25") + W.noGapLine("2026-12-27");
  ok("H1. nothing about health (no treat, improve, reduce, heal, cure, condition)", !/\b(treat|improv|reduc|heal|cure|condition|symptom)/i.test(all));
  ok("H2. no pressure: no hurry, last chance, best value, don't miss, only, streak", !/hurry|last chance|best value|don.t miss|limited|streak|\bonly\b/i.test(all));
  const up = read("js/views/upgrade.js");
  ok("H3. Keep the Plan's pay words come from pay-words.js (none typed in the view)", !/Pay with Google Play|Choose how often|Before you pay/.test(up.replace(/\/\*[\s\S]*?\*\//g, "")));
  ok("H4. the price comes from pricing.js", /PRICE_EARLY_ANNUAL\} a year/.test(up) && /PRICE_MONTHLY\} a month/.test(up));
  const css = read("css/components/upgrade-page.css");
  ok("H5. each choice at least 44 px, focus ringed", /\.upgrade-keep__option \{[^}]*min-height: 44px/.test(css) && /\.upgrade-keep__option:has\(input:focus-visible\) \{ outline: 3px solid/.test(css));
  ok("H6. the new file is in the offline list", read("sw.js").includes('"./js/data/pay-words.js"'));
});

console.log(fails === 0 ? `\nALL PASS (${passes})\n` : `\n${fails} FAILURE(S) (${passes} passed)\n`);
process.exit(fails === 0 ? 0 : 1);
