/**
 * tools/verify-play-billing.mjs
 * 21 Dec 2026 v3
 *
 * v3 - APP-ID (21 Dec): the package is uk.co.buildnewhabits.alongside.move.
 *
 * 14 Dec 2026 v2
 *
 * v2 - N7d PAY-BUTTON. M1 re-pointed: N7d now draws the button, so the
 *   screens that may use play-billing are exactly Keep the Plan
 *   (upgrade.js) and Settings › Your plan (settings.js), and no other.
 *   That switched off they show exactly what they did is verify-pay-button's
 *   A and G. Nothing loosened: any other screen using it is still red.
 *
 * N7b PLAY-BILLING (queue N7b, master schedule row 14, route B; spec BNH-Files
 * Product/alongside_pay_screens_spec_13dec2026_v2.md, parts 2, 3 and 5).
 * Google Play billing in the Android shell, switched off: the plugin, the
 * purchase sent to our server, which checks it with Google and sets the
 * account's Plan. No key anywhere.
 *
 *   A  Switched off by default: no pay button anywhere, Play never asked
 *   B  Which buttons show where (spec part 2, every row)
 *   C  During a trial (Graeme's B, 13 Dec): 3+ days left no button and
 *      "You can pay from"; the last two days both buttons and "no gap"
 *   D  On the web (not the Android app): nothing, even switched on
 *   E  A purchase, switched on in the shell: the offer Play allows (the
 *      testers' only for a known tester), never
 *      acknowledged on the phone, only the token and product to our server,
 *      and only the server's yes turns the Plan on
 *   F  Everything that can go wrong changes nothing
 *   G  Paying in a trial's last two days: no gap, and the trial's end, the
 *      account's check and deleting the account leave a paid Plan on
 *   H  Every open, the purchases checked again (renewal, run out, offline)
 *   I  Restore keeps this phone's planPayment, never the file's; Reset clears
 *   J  planPayment holds no payment detail (the model)
 *   K  The server's check (docs/payments/play-check.mjs) with a stand-in Google
 *   L  Wiring: the open, the shell's plugin pinned, names agree, no key
 *   M  Nothing on screen yet (N7d draws the buttons); the testers' price
 *
 * Each fixture is made with the app's own writers (startTrial, applyRestore,
 * exportText, store.resetEverything) and each test first checks its fixture
 * reached the state it names. Red on alongside-v788 (none of it exists).
 */
import { agreed } from "./agreed.mjs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");
const dom = new JSDOM('<!doctype html><div id="app"><div id="main-content"></div><nav id="bottom-nav"></nav></div><div id="sr-announcer"></div>', { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "Blob"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {};
globalThis.history = dom.window.history; globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s).replace(/"/g, '\\"') };
globalThis.fetch = async () => { throw new Error("no network in this gate"); };

const fs = await import("node:fs");
const { execFileSync } = await import("node:child_process");
const ROOT = new URL("../", import.meta.url);
const read = f => fs.readFileSync(new URL(f, ROOT), "utf8");
const exists = f => fs.existsSync(new URL(f, ROOT));

let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 300)}`); }
};
async function block(name, fn) { try { await fn(); } catch (e) { ok(`${name}: ran without throwing`, false, e.stack?.split("\n").slice(0, 3).join(" | ")); } }

const B = new URL("../js/", import.meta.url).href;
const load = async p => { try { return await import(B + p); } catch (e) { ok(`loads js/${p}`, false, e.message); return null; } };
const { store } = await import(B + "store.js");
const T = await import(B + "data/plan-trial.js");
const R = await import(B + "data/restore.js");
const ACC = await import(B + "data/account.js");
const { exportText } = await import(B + "data/export-file.js");
const P = await load("data/play-billing.js");
const CFG = await load("data/payments-config.js");
const PB = await load("data/pay-buttons.js");
const PM = await load("data/plan-payment-model.js");
const PRICING = await import(B + "data/pricing.js");
let CHECK = null;
try { CHECK = await import(new URL("docs/payments/play-check.mjs", ROOT).href); } catch (e) { ok("loads docs/payments/play-check.mjs", false, e.message); }
if (!P || !CFG || !PB || !PM || !CHECK) {
  console.log(`\n${fails} FAILURE(S)\n`); process.exit(1);
}

const SERVER = { url: "https://abcdefghijklmnop.supabase.co", anonKey: "public-anon-key-" + "x".repeat(24) };
const ON = Object.freeze({ on: true });
const at = (y, m, d, h = 9) => new Date(y, m - 1, d, h);
const day = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const pp = () => JSON.stringify(store.get("planPayment") || {});

/** An adult on Free, agreed, as the app would have them. */
function person() {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Sam Example"); store.set("tier", "free");
  store.set("consent", { ...(store.get("consent") || {}), ageConfirmed: true, ageGroup: "adult" });
}
const shellOn = plugin => { window.Capacitor = { isNativePlatform: () => true, Plugins: plugin ? { NativePurchases: plugin } : {} }; };
const shellOff = () => { delete window.Capacitor; };

/** A stand-in Google Play (the plugin's own call shapes), counting every call. */
function fakePlay({ offers = ["testers", "early", null], purchase = {}, reject = null, purchases = [] } = {}) {
  const calls = [];
  const products = [
    ...offers.map(o => ({ identifier: "yearly", planIdentifier: "alongside_plan", offerId: o, offerToken: `tok-yearly-${o || "base"}` })),
    { identifier: "monthly", planIdentifier: "alongside_plan", offerId: null, offerToken: "tok-monthly-base" },
  ];
  return {
    calls,
    async getProducts(o) { calls.push(["getProducts", o]); return { products }; },
    async purchaseProduct(o) { calls.push(["purchaseProduct", o]); if (reject) throw reject; return { purchaseToken: "play-token-" + "a".repeat(30), purchaseState: "1", ...purchase }; },
    async getPurchases(o) { calls.push(["getPurchases", o]); return { purchases }; },
  };
}
/** A stand-in for our server, recording what reached it. */
function fakeServer(reply = { status: 200, json: { ok: true, period: "yearly", offer: "testers", until: "2027-12-14", renewing: true } }) {
  const seen = [];
  const f = async (url, init) => { seen.push({ url, init, body: JSON.parse(init.body || "null") }); if (reply instanceof Error) throw reply; return { ok: reply.status >= 200 && reply.status < 300, status: reply.status, json: async () => reply.json }; };
  f.seen = seen; return f;
}
const arm = ({ payments = ON, config = SERVER, fetchImpl, plugin } = {}) => P._configureForTest({ payments, config, fetchImpl, plugin });

// ══ A ══════════════════════════════════════════════════════════════════════
await block("A", async () => {
  console.log("\nA. Switched off by default: no pay button anywhere, Play never asked");
  ok("A1. PAYMENTS.on is false", CFG.PAYMENTS.on === false && Object.isFrozen(CFG.PAYMENTS));
  person(); const play = fakePlay(); shellOn(play); const srv = fakeServer();
  P._configureForTest({ config: SERVER, fetchImpl: srv });   // the real switch, everything else ready
  ok("A2. even in the Android app with the server set up, Play isn't ready", P.playReady() === false);
  const r = await P.buyOnPlay("yearly", at(2026, 12, 14));
  ok("A3. buyOnPlay says off, and nothing changes", r.ok === false && r.reason === "off" && store.get("tier") === "free" && pp() === "{}", JSON.stringify(r));
  ok("A4. checkPlayPlan says off", (await P.checkPlayPlan(at(2026, 12, 14))) === "off");
  ok("A5. Google Play and our server were never asked", play.calls.length === 0 && srv.seen.length === 0, JSON.stringify(play.calls));
  let any = false;
  for (const inShell of [true, false]) for (const serverReady of [true, false]) for (const accountsOn of [true, false]) for (const young of [true, false]) {
    const b = PB.payButtons({ paymentsOn: CFG.PAYMENTS.on, inShell, serverReady, accountsOn, young, trial: {}, today: "2026-12-14" });
    if (b.play || b.web || b.line !== "notOpen") any = true;
  }
  ok("A6. switched off, no combination shows a pay button (all 16 say Not open yet)", !any);
  ok("A7. payButtons with nothing given shows nothing", JSON.stringify(PB.payButtons()) === JSON.stringify({ play: false, web: false, line: "notOpen", payFrom: null }));
  shellOff(); arm({ payments: CFG.PAYMENTS, config: undefined });
});

// ══ B ══════════════════════════════════════════════════════════════════════
await block("B", async () => {
  console.log("\nB. Which buttons show where (spec part 2)");
  const b = o => PB.payButtons({ paymentsOn: true, serverReady: true, today: "2026-12-14", trial: {}, ...o });
  const is = (x, play, web, line) => x.play === play && x.web === web && x.line === line;
  ok("B1. Android app, accounts on: Google Play and our website", is(b({ inShell: true, accountsOn: true }), true, true, null));
  ok("B2. Android app, accounts off: Google Play only", is(b({ inShell: true, accountsOn: false }), true, false, null));
  ok("B3. browser, accounts on: our website only", is(b({ inShell: false, accountsOn: true }), false, true, null));
  ok("B4. browser, accounts off: Not open yet", is(b({ inShell: false, accountsOn: false }), false, false, "notOpen"));
  ok("B5. under-18 version, anywhere: no buttons, the young line", [true, false].every(s => [true, false].every(a => is(b({ inShell: s, accountsOn: a, young: true }), false, false, "young"))));
  ok("B6. payments switched off, either: Not open yet", [true, false].every(a => is(PB.payButtons({ paymentsOn: false, inShell: true, serverReady: true, accountsOn: a }), false, false, "notOpen")));
  ok("B7. Android app without our server set up: no Google Play button (nothing could check it)", is(b({ inShell: true, accountsOn: false, serverReady: false }), false, false, "notOpen"));
});

// ══ C ══════════════════════════════════════════════════════════════════════
await block("C", async () => {
  console.log("\nC. During a trial: pay from its last two days, no free days lost");
  const tr = { startedAt: "2026-12-13T09:00:00.000Z", endsOn: "2026-12-27" };
  const b = today => PB.payButtons({ paymentsOn: true, inShell: true, serverReady: true, accountsOn: true, trial: tr, today });
  const d3 = b("2026-12-24"), d2 = b("2026-12-25"), d1 = b("2026-12-26");
  ok("C1. 3 days left: no pay button, 'You can pay from' 25 Dec", d3.play === false && d3.web === false && d3.line === "payFrom" && d3.payFrom === "2026-12-25", JSON.stringify(d3));
  ok("C2. 13 days left: the same", b("2026-12-14").line === "payFrom" && b("2026-12-14").play === false);
  ok("C3. 2 days left: both buttons, the 'no gap' line", d2.play && d2.web && d2.line === "noGap", JSON.stringify(d2));
  ok("C4. the last day before the end: both buttons, 'no gap'", d1.play && d1.web && d1.line === "noGap");
  ok("C5. a trial that has ended: the buttons, nothing more to say", JSON.stringify(PB.payButtons({ paymentsOn: true, inShell: true, serverReady: true, trial: { ...tr, endedAt: "2026-12-27T08:00:00.000Z", endedHow: "ended" }, today: "2026-12-28" })) === JSON.stringify({ play: true, web: false, line: null, payFrom: null }));
  ok("C6. the two days are the trial notice's two days", PB.PAY_FROM_DAYS_LEFT === T.NOTICE_DAYS_LEFT);
  // The real trial: 12 days left after starting today shows payFrom; two days left (the developer panel's own control) shows the buttons.
  person(); T.startTrial(at(2026, 12, 14)); const t = store.get("planTrial");
  ok("C7pc. the fixture: a trial started today, ends in 14 days", T.trialActive() && t.endsOn === "2026-12-28");
  ok("C7. on the real record, day one: You can pay from 26 Dec", PB.payButtons({ paymentsOn: true, inShell: true, serverReady: true, trial: t, today: day(at(2026, 12, 14)) }).payFrom === "2026-12-26");
  T.devTwoDaysLeft(at(2026, 12, 20));
  ok("C8. on the real record, two days left: both buttons", PB.payButtons({ paymentsOn: true, inShell: true, serverReady: true, accountsOn: true, trial: store.get("planTrial"), today: "2026-12-20" }).line === "noGap");
});

// ══ D ══════════════════════════════════════════════════════════════════════
await block("D", async () => {
  console.log("\nD. On the web: nothing, even switched on");
  person(); shellOff(); const play = fakePlay(); const srv = fakeServer();
  arm({ fetchImpl: srv, plugin: play });
  ok("D1. a browser is not the Android app: Play isn't ready", P.playReady() === false);
  ok("D2. buyOnPlay says off; Play and the server never asked", (await P.buyOnPlay("yearly")).reason === "off" && play.calls.length === 0 && srv.seen.length === 0);
  ok("D3. checkPlayPlan says off", (await P.checkPlayPlan()) === "off" && play.calls.length === 0);
  shellOn(play); arm({ config: { url: "http://evil.example", anonKey: SERVER.anonKey }, fetchImpl: srv, plugin: play });
  ok("D4. a server address that isn't our Supabase project: not ready", P.playReady() === false);
  shellOn(play); arm({ fetchImpl: srv, plugin: play });
  store.set("consent", { ...(store.get("consent") || {}), ageGroup: "young-16" });
  ok("D5. an under-18 version: not ready, even in the shell", P.playReady() === false);
  shellOff();
});

// ══ E ══════════════════════════════════════════════════════════════════════
await block("E", async () => {
  console.log("\nE. A purchase, switched on, in the Android app");
  person(); const play = fakePlay(); shellOn(play); const srv = fakeServer();
  arm({ fetchImpl: srv, plugin: undefined });   // the real lookup: window.Capacitor.Plugins.NativePurchases
  ok("E0pc. the fixture: ready in the shell, adult, server set up, on Free", P.playReady() === true && store.get("tier") === "free");
  const now = at(2026, 12, 14);
  const r = await P.buyOnPlay("yearly", now);
  ok("E1. the purchase went through", r.ok === true, JSON.stringify(r));
  const gp = play.calls.find(c => c[0] === "getProducts")?.[1];
  ok("E2. Play was asked for the Plan's subscription", JSON.stringify(gp) === JSON.stringify({ productIdentifiers: ["alongside_plan"], productType: "subs" }), JSON.stringify(gp));
  const pu = play.calls.find(c => c[0] === "purchaseProduct")?.[1] || {};
  ok("E3. Google's sheet for alongside_plan, base plan yearly, the early offer (the testers' one is listed, but this isn't a known tester)", pu.productIdentifier === "alongside_plan" && pu.planIdentifier === "yearly" && pu.offerToken === "tok-yearly-early" && pu.productType === "subs", JSON.stringify(pu));
  ok("E4. never acknowledged on the phone (the server does it, after checking)", pu.autoAcknowledgePurchases === false);
  const s = srv.seen[0] || {};
  ok("E5. sent to our server's play-purchase address only", srv.seen.length === 1 && s.url === SERVER.url + "/functions/v1/play-purchase" && s.init.method === "POST", s.url);
  ok("E6. only the token and the product id: nothing else leaves the phone", JSON.stringify(Object.keys(s.body || {}).sort()) === '["productId","purchaseToken"]' && s.body.productId === "alongside_plan" && !/Sam|Example|@/.test(s.init.body), s.init?.body);
  ok("E7. no cookies, no referrer, not cached", s.init.credentials === "omit" && s.init.referrerPolicy === "no-referrer" && s.init.cache === "no-store");
  ok("E8. not signed in: the public key, never someone else's", s.init.headers.Authorization === `Bearer ${SERVER.anonKey}` && s.init.headers.apikey === SERVER.anonKey);
  const k = store.get("planPayment");
  ok("E9. the server's yes: the Plan on", store.get("tier") === "personal");
  ok("E10. planPayment kept: Google Play, yearly, testers, paid to 14 Dec 2027, renewing", k.via === "play" && k.period === "yearly" && k.offer === "testers" && k.until === "2027-12-14" && k.renewing === true && k.checkedAt === now.toISOString(), JSON.stringify(k));
  ok("E11. no token kept anywhere on the phone", !JSON.stringify(localStorage).includes("play-token-"));
  // The testers' offer only for a known tester (Play can't limit it to testers; it is "developer determined").
  person(); const p1 = fakePlay(); shellOn(p1); arm({ fetchImpl: fakeServer() });
  await P.buyOnPlay("yearly", now, { tester: true });
  ok("E3b. a known tester: the testers' offer", p1.calls.find(c => c[0] === "purchaseProduct")?.[1].offerToken === "tok-yearly-testers");
  ok("E3c. tester must be exactly true: anything else is the early price", P.pickOffer([{ identifier: "yearly", offerId: "testers", offerToken: "t" }, { identifier: "yearly", offerId: "early", offerToken: "e" }], "yearly", { tester: "yes" })?.offerToken === "e");
  // The offers Play allows decide the price.
  person(); const p2 = fakePlay({ offers: ["early", null] }); shellOn(p2); arm({ fetchImpl: fakeServer() });
  await P.buyOnPlay("yearly", now);
  ok("E12. no testers' offer for this person: the early price", p2.calls.find(c => c[0] === "purchaseProduct")?.[1].offerToken === "tok-yearly-early");
  person(); const p3 = fakePlay({ offers: [null] }); shellOn(p3); arm({ fetchImpl: fakeServer() });
  await P.buyOnPlay("yearly", now);
  ok("E13. no offer at all: the standard yearly price", p3.calls.find(c => c[0] === "purchaseProduct")?.[1].offerToken === "tok-yearly-base");
  person(); const p4 = fakePlay(); shellOn(p4); arm({ fetchImpl: fakeServer({ status: 200, json: { ok: true, period: "monthly", until: "2027-01-14", renewing: true } }) });
  await P.buyOnPlay("monthly", now);
  const m = store.get("planPayment");
  ok("E14. monthly: the monthly base plan, never an offer", p4.calls.find(c => c[0] === "purchaseProduct")?.[1].offerToken === "tok-monthly-base" && m.period === "monthly" && !("offer" in m), JSON.stringify(m));
  ok("E15. pickOffer: a yearly offer named on the monthly plan is never chosen", P.pickOffer([{ identifier: "monthly", offerId: "early", offerToken: "x" }], "monthly") === null);
  // Signed in: the person's own token goes, so the server can set their account's Plan.
  person(); const p5 = fakePlay(); shellOn(p5); const srv5 = fakeServer(); arm({ fetchImpl: srv5 });
  localStorage.setItem("alongside-account-session", JSON.stringify({ accessToken: "user-access-" + "b".repeat(20), refreshToken: "user-refresh-" + "c".repeat(20), expiresAt: now.getTime() + 3600000 }));
  await P.buyOnPlay("yearly", now);
  ok("E16. signed in: the account's own sign-in token, so the server sets that account's Plan", srv5.seen[0]?.init.headers.Authorization === "Bearer user-access-" + "b".repeat(20));
  shellOff();
});

// ══ F ══════════════════════════════════════════════════════════════════════
await block("F", async () => {
  console.log("\nF. What can go wrong changes nothing");
  const now = at(2026, 12, 14);
  const tryIt = async (opts, period = "yearly") => { person(); const play = fakePlay(opts.play || {}); shellOn(play); const srv = fakeServer(opts.reply); arm({ fetchImpl: srv }); const r = await P.buyOnPlay(period, now); return { r, play, srv, same: store.get("tier") === "free" && pp() === "{}" }; };
  let x = await tryIt({ reply: { status: 402, json: { ok: false, reason: "notPaid" } } });
  ok("F1. the server says it isn't paid: still Free, nothing kept", x.r.reason === "notPaid" && x.same, JSON.stringify(x.r));
  x = await tryIt({ reply: { status: 200, json: { ok: false } } });
  ok("F2. a 200 without the server's yes: still Free", x.r.ok === false && x.same);
  x = await tryIt({ reply: { status: 502, json: { ok: false, reason: "google" } } });
  ok("F3. the server can't reach Google: 'offline', still Free (Play keeps the purchase; the next open tries again)", x.r.reason === "offline" && x.same);
  x = await tryIt({ reply: new TypeError("Failed to fetch") });
  ok("F4. no signal: 'offline', still Free", x.r.reason === "offline" && x.same);
  x = await tryIt({ play: { reject: Object.assign(new Error("USER_CANCELED"), { code: "USER_CANCELED" }) } });
  ok("F5. Google's sheet closed without paying: 'cancelled', the server never asked", x.r.reason === "cancelled" && x.srv.seen.length === 0 && x.same);
  x = await tryIt({ play: { reject: new Error("ITEM_UNAVAILABLE") } });
  ok("F6. the payment didn't go through: 'failed', nothing changes", x.r.reason === "failed" && x.srv.seen.length === 0 && x.same);
  x = await tryIt({ play: { purchase: { purchaseState: "2" } } });
  ok("F7. Play still waiting for the payment: 'pending', the server not asked", x.r.reason === "pending" && x.srv.seen.length === 0 && x.same);
  x = await tryIt({}, "weekly");
  ok("F8. no price chosen: 'choose', Play not asked", x.r.reason === "choose" && x.play.calls.length === 0 && x.same);
  x = await tryIt({ play: { offers: [] } }, "monthly");
  ok("F8b. Play offers this person no monthly plan: 'unavailable', nothing bought", (await (async () => { person(); const play = { calls: [], async getProducts() { return { products: [] }; }, async purchaseProduct() { this.calls.push(1); } }; shellOn(play); arm({ fetchImpl: fakeServer() }); const r = await P.buyOnPlay("monthly", now); return r.reason === "unavailable" && play.calls.length === 0; })()));
  x = await tryIt({ reply: { status: 200, json: { ok: true, period: "yearly", until: "2026-12-01", renewing: true } } });
  ok("F9. the server's yes with a paid-up day already past: not kept", x.r.ok === false && x.same);
  x = await tryIt({ reply: { status: 200, json: { ok: true, period: "yearly", until: "2027-12-14", renewing: true, purchaseToken: "leak", card: "4242" } } });
  const kept = store.get("planPayment");
  ok("F10. anything extra in the server's answer is never kept", !("purchaseToken" in kept) && !("card" in kept) && kept.via === "play");
  shellOff();
});

// ══ G ══════════════════════════════════════════════════════════════════════
await block("G", async () => {
  console.log("\nG. Paying in a trial's last two days: no gap, and a paid Plan stays on");
  person(); T.startTrial(at(2026, 12, 1)); T.devTwoDaysLeft(at(2026, 12, 13));
  ok("Gpc. the fixture: a trial running, two days left, on the Plan", T.trialActive() && T.daysLeft(at(2026, 12, 13)) === 2 && store.get("tier") === "personal");
  const play = fakePlay(); shellOn(play); arm({ fetchImpl: fakeServer() });
  const r = await P.buyOnPlay("yearly", at(2026, 12, 13));
  ok("G1. paid: the trial ends there, and the Plan carries on (no gap)", r.ok && T.trialEnded() && store.get("tier") === "personal", JSON.stringify(store.get("planTrial")));
  ok("G2. the trial's own end day comes: still on the Plan", (T.checkTrial(at(2026, 12, 15)), store.get("tier") === "personal"));
  // Unpaid, the trial still goes back to Free exactly as before.
  person(); T.startTrial(at(2026, 12, 1)); T.checkTrial(at(2026, 12, 15));
  ok("G3. unpaid, a trial's end day still goes back to Free (unchanged)", T.trialEnded() && store.get("tier") === "free");
  // A paid trial's end via endTrial directly (Go back to Free now during the last two days, after paying, is not offered, but the rule holds).
  person(); T.startTrial(at(2026, 12, 1)); store.set("planPayment", { via: "play", period: "monthly", until: "2027-01-01", renewing: true });
  T.endTrial(at(2026, 12, 10), "stopped");
  ok("G4. endTrial with a paid-up planPayment leaves the Plan on", store.get("tier") === "personal");
  // The account's check: the server's tier (not yet set, Play wasn't signed in) can't turn a paid Plan off.
  person(); store.set("planPayment", { via: "play", period: "yearly", until: "2027-12-14", renewing: true }); store.set("tier", "personal");
  const uid = "00000000-0000-4000-8000-0000000000aa";
  store.set("account", { email: "sam@example.com", userId: uid, signedInAt: "2026-12-01T09:00:00.000Z" });
  localStorage.setItem("alongside-account-session", JSON.stringify({ accessToken: "acc-" + "d".repeat(20), refreshToken: "ref-" + "e".repeat(20), expiresAt: Date.now() + 3600000 }));
  ACC._configureForTest(SERVER, async () => ({ ok: true, status: 200, json: async () => [{ tier: "free" }] }));
  const c = await ACC.checkAccount(at(2026, 12, 14));
  ok("G5pc. the fixture: the account was checked (server says Free)", c === "checked", c);
  ok("G5. the account's check leaves this phone's paid Play Plan on", store.get("tier") === "personal");
  store.set("planPayment", { via: "play", period: "yearly", until: "2026-12-01", renewing: false });
  await ACC.checkAccount(at(2026, 12, 14));
  ok("G6. a Play payment that has run out doesn't hold the Plan (the account's Free stands)", store.get("tier") === "free");
  store.set("planPayment", { via: "play", period: "yearly", until: "2027-12-14", renewing: true }); store.set("tier", "personal");
  ACC._configureForTest(SERVER, async () => ({ ok: true, status: 200, json: async () => ({}) }));
  const d = await ACC.deleteAccount(at(2026, 12, 14));
  ok("G7. deleting the account leaves a paid Play Plan on (it's Google's, not the account's)", d.ok && store.get("tier") === "personal", JSON.stringify(d));
  ACC._configureForTest(null, null); shellOff();
});

// ══ H ══════════════════════════════════════════════════════════════════════
await block("H", async () => {
  console.log("\nH. Every open, the purchases checked again");
  const now = at(2027, 12, 20);
  person(); store.set("planPayment", { via: "play", period: "yearly", offer: "early", until: "2027-12-14", renewing: true }); store.set("tier", "personal");
  const play = fakePlay({ purchases: [{ productIdentifier: "alongside_plan", purchaseToken: "play-token-" + "f".repeat(30), purchaseState: "1" }] }); shellOn(play);
  const srv = fakeServer({ status: 200, json: { ok: true, period: "yearly", offer: "early", until: "2028-12-14", renewing: true } }); arm({ fetchImpl: srv });
  ok("H1. a renewal: 'checked', paid up to the new day, still on the Plan", (await P.checkPlayPlan(now)) === "checked" && store.get("planPayment").until === "2028-12-14" && store.get("tier") === "personal");
  ok("H2. it sent the token and product only, as a purchase does", JSON.stringify(Object.keys(srv.seen[0]?.body || {}).sort()) === '["productId","purchaseToken"]');
  person(); store.set("planPayment", { via: "play", period: "monthly", until: "2027-01-10", renewing: false }); store.set("tier", "personal");
  shellOn(fakePlay({ purchases: [] })); arm({ fetchImpl: fakeServer() });
  ok("H3. none left on Play and its day has passed: back to Free, everything else kept", (await P.checkPlayPlan(at(2027, 1, 12))) === "none" && store.get("tier") === "free" && pp() === "{}" && store.get("name") === "Sam Example");
  person(); store.set("planPayment", { via: "play", period: "monthly", until: "2027-01-10", renewing: false }); store.set("tier", "personal");
  shellOn(fakePlay({ purchases: [] })); arm({ fetchImpl: fakeServer() });
  ok("H4. cancelled but paid up to a day still to come: the Plan stays to that day", (await P.checkPlayPlan(at(2027, 1, 5))) === "none" && store.get("tier") === "personal");
  person(); store.set("planPayment", { via: "play", period: "monthly", until: "2027-01-10", renewing: true }); store.set("tier", "personal");
  shellOn(fakePlay({ purchases: [{ productIdentifier: "alongside_plan", purchaseToken: "play-token-" + "g".repeat(30), purchaseState: "1" }] })); arm({ fetchImpl: fakeServer(new TypeError("Failed to fetch")) });
  ok("H5. offline: nothing changes", (await P.checkPlayPlan(at(2027, 1, 12))) === "offline" && store.get("tier") === "personal" && store.get("planPayment").until === "2027-01-10");
  person(); store.set("planPayment", { via: "web", period: "monthly", until: "2027-01-10", renewing: true }); store.set("tier", "personal");
  shellOn(fakePlay({ purchases: [] })); arm({ fetchImpl: fakeServer() });
  await P.checkPlayPlan(at(2027, 1, 12));
  ok("H6. a website payment is never touched by the Play check", store.get("planPayment").via === "web" && store.get("tier") === "personal");
  shellOff();
});

// ══ I ══════════════════════════════════════════════════════════════════════
await block("I", async () => {
  console.log("\nI. Restore keeps this phone's payment, never the file's; Reset clears it");
  const restoreFrom = text => { const r = R.readRestoreFile(text); if (!r.ok) throw new Error("file refused: " + r.reason); R.applyRestore(r.data); store.init(); };
  person(); store.set("planPayment", { via: "play", period: "monthly", until: "2099-01-01", renewing: true }); store.set("tier", "personal");
  const paidFile = exportText();
  ok("Ipc. the fixture: the download file carries a planPayment", /"planPayment"/.test(paidFile) && /2099-01-01/.test(paidFile));
  person();
  restoreFrom(paidFile);
  ok("I1. a paid phone's file restored on a Free phone: no payment comes across, still Free", pp() === "{}" && store.get("tier") === "free", pp());
  person(); store.set("planPayment", { via: "play", period: "yearly", until: "2027-12-14", renewing: true }); store.set("tier", "personal");
  const mine = pp();
  restoreFrom(paidFile.replace("2099-01-01", "2098-01-01"));
  ok("I2. restoring any file on a paid phone keeps this phone's own payment", pp() === mine, pp());
  store.resetEverything(); store.init(); agreed(store);
  ok("I3. Reset all data clears it (Google Play still has the purchase; the next open checks it again)", pp() === "{}");
});

// ══ J ══════════════════════════════════════════════════════════════════════
await block("J", async () => {
  console.log("\nJ. planPayment holds no payment detail");
  const s = PM.sanitizePlanPayment;
  ok("J1. a whole record stays", JSON.stringify(s({ via: "play", period: "yearly", offer: "early", until: "2027-12-14", renewing: true, checkedAt: "2026-12-14T09:00:00.000Z" })) === '{"via":"play","period":"yearly","offer":"early","until":"2027-12-14","renewing":true,"checkedAt":"2026-12-14T09:00:00.000Z"}');
  ok("J2. a token, card, order or price is dropped", JSON.stringify(Object.keys(s({ via: "play", period: "monthly", until: "2027-01-01", purchaseToken: "t", card: "4242", orderId: "GPA.1", price: 7.99, email: "a@b.c" }))) === '["via","period","until","renewing"]');
  ok("J3. without where, how often or the day: nothing", [{ via: "card", period: "yearly", until: "2027-01-01" }, { via: "play", period: "weekly", until: "2027-01-01" }, { via: "play", period: "yearly", until: "soon" }, null, [], "x"].every(o => JSON.stringify(s(o)) === "{}"));
  ok("J4. an offer only on yearly", !("offer" in s({ via: "play", period: "monthly", offer: "early", until: "2027-01-01" })) && !("offer" in s({ via: "play", period: "yearly", offer: "half", until: "2027-01-01" })));
  ok("J5. paymentActive: to and including the paid-up day", PM.paymentActive({ via: "play", period: "monthly", until: "2027-01-10" }, "2027-01-10") === true && PM.paymentActive({ via: "play", period: "monthly", until: "2027-01-10" }, "2027-01-11") === false && PM.paymentActive({}, "2027-01-01") === false);
  person(); localStorage.setItem(store.STORAGE_KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(store.STORAGE_KEY)), planPayment: { via: "play", period: "yearly", until: "2027-01-01", purchaseToken: "secret" } })); store.init();
  ok("J6. the store cleans it on every load", !("purchaseToken" in store.get("planPayment")) && store.get("planPayment").via === "play");
  ok("J7. a new phone starts with none", (localStorage.clear(), store.init(), pp() === "{}"));
});

// ══ K ══════════════════════════════════════════════════════════════════════
await block("K", async () => {
  console.log("\nK. Our server's check, with a stand-in Google");
  const PKG = "uk.co.buildnewhabits.alongside.move";
  const TOKEN = "play-token-" + "h".repeat(40);
  const now = new Date("2026-12-14T09:00:00Z");
  function google(sub, { status = 200, ackStatus = 200 } = {}) {
    const calls = [];
    const f = async (url, init) => { calls.push({ url, init }); if (/:acknowledge$/.test(url)) return { ok: ackStatus < 300, status: ackStatus, json: async () => ({}) }; return { ok: status < 300, status, json: async () => sub }; };
    f.calls = calls; return f;
  }
  const sub = (o = {}) => ({ subscriptionState: "SUBSCRIPTION_STATE_ACTIVE", acknowledgementState: "ACKNOWLEDGEMENT_STATE_PENDING", lineItems: [{ productId: "alongside_plan", expiryTime: "2027-12-14T10:00:00Z", autoRenewingPlan: { autoRenewEnabled: true }, offerDetails: { basePlanId: "yearly", offerId: "early" } }], ...o });
  const links = [];
  const deps = (f, link = async (...a) => { links.push(a); return "ok"; }) => ({ packageName: PKG, googleToken: async () => "g-access", fetch: f, link, sha256: async t => (await import("node:crypto")).createHash("sha256").update(t).digest("hex"), now });
  let g = google(sub());
  for (const [name, body] of [["an extra key", { purchaseToken: TOKEN, productId: "alongside_plan", email: "a@b.c" }], ["another product", { purchaseToken: TOKEN, productId: "coins" }], ["a short token", { purchaseToken: "x", productId: "alongside_plan" }], ["nothing", null]]) {
    const r = await CHECK.checkPlayPurchase(body, deps(g));
    ok(`K1. refused before asking Google: ${name}`, r.status === 400 && g.calls.length === 0, JSON.stringify(r));
  }
  links.length = 0; g = google(sub());
  let r = await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g));
  ok("K2. paid: yes, yearly, early, paid to 14 Dec 2027 (UK day), renewing", r.status === 200 && JSON.stringify(r.json) === '{"ok":true,"period":"yearly","until":"2027-12-14","renewing":true,"offer":"early"}', JSON.stringify(r));
  ok("K3. asked Google's subscriptionsv2 for this app's package, with the service account's token", g.calls[0]?.url === `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${PKG}/purchases/subscriptionsv2/tokens/${TOKEN}` && g.calls[0].init.headers.Authorization === "Bearer g-access");
  ok("K4. recorded by a hash of the token, never the token", links.length === 1 && /^[0-9a-f]{64}$/.test(links[0][0]) && !links.flat().includes(TOKEN) && links[0][3] === "yearly");
  ok("K5. acknowledged with Google once, after it was recorded", g.calls.filter(c => /:acknowledge$/.test(c.url)).length === 1 && g.calls[1]?.url.endsWith(`/purchases/subscriptions/alongside_plan/tokens/${TOKEN}:acknowledge`));
  ok("K6. the answer carries no price, order or token", !/price|order|token|GPA/i.test(JSON.stringify(r.json)));
  g = google(sub({ acknowledgementState: "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED" }));
  r = await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g));
  ok("K7. already acknowledged: yes, and not acknowledged again", r.status === 200 && !g.calls.some(c => /:acknowledge$/.test(c.url)));
  for (const state of ["SUBSCRIPTION_STATE_EXPIRED", "SUBSCRIPTION_STATE_ON_HOLD", "SUBSCRIPTION_STATE_PENDING", "SUBSCRIPTION_STATE_PAUSED"]) {
    links.length = 0; g = google(sub({ subscriptionState: state }));
    r = await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g));
    ok(`K8. ${state.replace("SUBSCRIPTION_STATE_", "").toLowerCase()}: not paid, never recorded or acknowledged`, r.status === 402 && links.length === 0 && !g.calls.some(c => /:acknowledge$/.test(c.url)));
  }
  g = google(sub({ subscriptionState: "SUBSCRIPTION_STATE_CANCELED", lineItems: [{ ...sub().lineItems[0], autoRenewingPlan: { autoRenewEnabled: false } }] }));
  r = await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g));
  ok("K9. cancelled but paid up to a day still to come: yes, not renewing", r.status === 200 && r.json.renewing === false);
  g = google(sub({ lineItems: [{ ...sub().lineItems[0], expiryTime: "2026-12-01T00:00:00Z" }] }));
  ok("K10. active but its time has passed: not paid", (await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g))).status === 402);
  g = google(sub({ lineItems: [{ ...sub().lineItems[0], productId: "something_else" }] }));
  ok("K11. a purchase of something else: not paid", (await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g))).status === 402);
  g = google(sub({ lineItems: [{ ...sub().lineItems[0], offerDetails: { basePlanId: "weekly" } }] }));
  ok("K12. a base plan we don't sell: not paid", (await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g))).status === 402);
  g = google(sub({ lineItems: [{ ...sub().lineItems[0], offerDetails: { basePlanId: "monthly", offerId: "early" } }] }));
  r = await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g));
  ok("K13. monthly: never an offer", r.status === 200 && r.json.period === "monthly" && !("offer" in r.json));
  g = google(sub());
  r = await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g, async () => "taken"));
  ok("K14. another account's purchase: refused (409), never acknowledged", r.status === 409 && !g.calls.some(c => /:acknowledge$/.test(c.url)));
  g = google(sub(), { status: 503 });
  ok("K15. Google unavailable: 502, nothing recorded", (await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g))).status === 502);
  g = google(sub(), { status: 410 });
  ok("K16. Google doesn't know the token: not paid", (await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g))).status === 402);
  g = google(sub(), { ackStatus: 500 });
  ok("K17. the acknowledgement fails: 502, so the phone doesn't turn the Plan on (Google refunds an unacknowledged one)", (await CHECK.checkPlayPurchase({ purchaseToken: TOKEN, productId: "alongside_plan" }, deps(g))).status === 502);
  ok("K18. the UK day: winter and summer", CHECK.ukDay("2026-12-13T23:30:00Z") === "2026-12-13" && CHECK.ukDay("2027-06-30T23:30:00Z") === "2027-07-01");
  ok("K19. the server and the app name the same product and base plans", CHECK.PRODUCT === CFG.PLAY.product && JSON.stringify(CHECK.BASE_PLANS) === JSON.stringify(CFG.PLAY.basePlans) && JSON.stringify(CHECK.OFFERS) === JSON.stringify(Object.values(CFG.PLAY.offers)));
});

// ══ L ══════════════════════════════════════════════════════════════════════
await block("L", async () => {
  console.log("\nL. Wiring, the shell's plugin, names, and no key");
  const app = read("js/app.js");
  ok("L1. every open asks checkPlayPlan (off: it returns at once)", /import\s*\{\s*checkPlayPlan\s*\}\s*from\s*['"]\.\/data\/play-billing\.js['"]/.test(app) && /checkPlayPlan\(\)/.test(app));
  const pkg = JSON.parse(read("native/package.json")); const lock = JSON.parse(read("native/package-lock.json"));
  ok("L2. the Play billing plugin is in the shell, pinned exactly, the lockfile agrees", /^\d+\.\d+\.\d+$/.test(pkg.dependencies?.["@capgo/native-purchases"] || "") && lock.packages?.["node_modules/@capgo/native-purchases"]?.version === pkg.dependencies["@capgo/native-purchases"]);
  const appId = JSON.parse(read("native/capacitor.config.json")).appId;
  const ts = read("docs/payments/play-purchase.ts");
  ok("L3. the server checks purchases for the shell's own app id", ts.includes(`const PACKAGE = "${appId}"`));
  ok("L4. the server's entry uses the checked code (play-check.mjs), with the key only from Supabase's secrets", /from "\.\/play-check\.mjs"/.test(ts) && /env\("GOOGLE_PLAY_KEY"\)/.test(ts));
  const tracked = execFileSync("git", ["ls-files"], { cwd: ROOT.pathname, encoding: "utf8" }).split("\n").filter(Boolean);
  const keyish = tracked.filter(f => !/\.(png|jpe?g|webp|mp3|m4a|ogg|ico|woff2?)$/i.test(f) && !f.startsWith("tools/verify-play-billing")).filter(f => { try { return /BEGIN (RSA )?PRIVATE KEY|"private_key"\s*:\s*"-|sk_live_|sk_test_[A-Za-z0-9]{10}|whsec_[A-Za-z0-9]{10}/.test(read(f)); } catch { return false; } });
  ok("L5. no private key, service account key or Stripe secret anywhere in the repository", keyish.length === 0, keyish.join(", "));
  const sw = read("sw.js");
  ok("L6. the new files are in the offline list", ["play-billing.js", "payments-config.js", "plan-payment-model.js", "pay-buttons.js"].every(f => sw.includes(`"./js/data/${f}"`)));
  const allowed = new Set(["js/data/play-billing.js"]);
  const writers = tracked.filter(f => /^js\/.*\.js$/.test(f) && !allowed.has(f) && !f.endsWith("store.js") && !f.endsWith("restore.js")).filter(f => /store\.set\(\s*["']planPayment["']/.test(read(f)));
  ok("L7. play-billing.js is the only writer of planPayment (Restore keeps this phone's)", writers.length === 0, writers.join(", "));
  const schema = read("docs/Schema.md");
  ok("L8. Schema.md has planPayment first (v1.147)", /v1\.147[^\n]*planPayment/.test(schema) && /\|\s*`planPayment`\s*\|/.test(schema));
});

// ══ M ══════════════════════════════════════════════════════════════════════
await block("M", async () => {
  console.log("\nM. Nothing on screen yet; the testers' price");
  const views = fs.readdirSync(new URL("js/views/", ROOT), { recursive: true }).filter(f => f.endsWith(".js"));
  const using = views.filter(f => /play-billing\.js|pay-buttons\.js|buyOnPlay/.test(read("js/views/" + f))).sort();
  ok("M1. (v2, N7d) only Keep the Plan and Settings › Your plan use it (off, unchanged: verify-pay-button A and G)", using.join(",") === "settings.js,upgrade.js", using.join(", "));
  ok("M2. the testers' price is £44.99, in pricing.js", PRICING.PRICE_TESTERS_ANNUAL === "£44.99");
  const words = views.filter(f => /PRICE_TESTERS_ANNUAL|44\.99/.test(read("js/views/" + f)));
  ok("M3. and no screen shows it yet", words.length === 0, words.join(", "));
});

console.log(fails === 0 ? `\nALL PASS (${passes})\n` : `\n${fails} FAILURE(S) (${passes} passed)\n`);
process.exit(fails === 0 ? 0 : 1);
