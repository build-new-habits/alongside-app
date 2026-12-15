/**
 * js/data/play-billing.js
 * 15 Dec 2026 v3
 *
 * v3 - N8 GIFT-PLAN. checkPlayPlan: a Play payment that has run out leaves an
 *   account whose Plan is a gift (account.gift) on the Plan.
 *
 * 14 Dec 2026 v2
 *
 * v2 - N7d PAY-BUTTON (Graeme, 14 Dec: Google Play only for launch, "Yes
 *   please"). payChoice(now): Keep the Plan's question, which buttons, put
 *   to pay-buttons.js with this phone's real answers (accounts off: no
 *   website button). buyOnPlay says "noSignal" when the phone is offline
 *   before anything is bought, so the screen never says "you've paid" then.
 *
 * N7b PLAY-BILLING (row 14, route B; spec BNH-Files Product/
 * alongside_pay_screens_spec_13dec2026_v2.md). Paying for the Plan with
 * Google Play, inside the Android app. The only writer of `planPayment`
 * (Schema v1.147).
 *
 * SWITCHED OFF (payments-config.js PAYMENTS.on is false). Off, on the web,
 * or without the server set up, every call here returns at once, asks Google
 * Play for nothing and changes nothing. verify-play-billing proves it.
 *
 * HOW A PURCHASE GOES (once switched on):
 *   1. Google Play's own sheet, for the base plan chosen (monthly or yearly),
 *      with the yearly offer Play says this person may have: early, then the
 *      standard price. The testers' offer is chosen only for someone the app
 *      knows is a closed-test tester (Play can't limit an offer to testers
 *      itself; how the app knows is Graeme's question, for N7d or N8), so
 *      until then it is never chosen.
 *   2. The purchase is NOT acknowledged on the phone. Its token goes to our
 *      server (docs/payments/play-purchase.ts), which asks Google whether it
 *      is real and paid, acknowledges it there, and, for a signed-in account,
 *      sets the account's Plan. If that never happens, Google refunds it
 *      within three days by itself, so nobody pays for a Plan they didn't get.
 *   3. Only the server's yes turns the Plan on here: tier "personal" and
 *      planPayment { via: "play", period, offer, until, renewing, checkedAt }.
 *      A running trial ends then (the Plan carries on, no gap).
 *
 * What leaves the phone: the purchase token and the product id, to our own
 * server, nothing else (a gate reads the body). Never a name, an email, a
 * health answer or anything typed. No token is kept on the phone: on each
 * open, checkPlayPlan() asks Play for this phone's purchases again.
 *
 *   playReady()                   switched on, in the Android app, server set up
 *   pickOffer(products, period, { tester })   which of Play's offers to buy (pure)
 *   buyOnPlay(period, now, { tester })        { ok } or { ok: false, reason: off | choose |
 *                                 unavailable | cancelled | pending | failed |
 *                                 offline | notPaid }
 *   checkPlayPlan(now)            on every open: Play's purchases, checked again
 *                                 "off" | "checked" | "none" | "offline"
 *   playPayment(), paidNow(now)
 *   payChoice(now)                v2: { play, web, line, payFrom } for Keep the Plan
 */

import { store } from "../store.js";
import { ACCOUNTS } from "./account-config.js";
import { PAYMENTS, PLAY } from "./payments-config.js";
import { sanitizePlanPayment, paymentActive, PERIODS } from "./plan-payment-model.js";
import { giftActive } from "./account-model.js";
import { session } from "./account.js";
import { trialActive, endTrial } from "./plan-trial.js";
import { canBuy } from "./age-version.js";
import { localDay } from "./in-step-offer.js";
import { inShell } from "../native-shell.js";
import { payButtons } from "./pay-buttons.js";

let _payments = PAYMENTS;
let _config = ACCOUNTS;
let _fetch;      // undefined: the browser's own
let _plugin;     // undefined: not looked up yet
/** Gates only: point the module at a stand-in switch, server and Play. */
export function _configureForTest({ payments, config, fetchImpl, plugin } = {}) {
  _payments = payments || PAYMENTS; _config = config || ACCOUNTS; _fetch = fetchImpl; _plugin = plugin;
}

const SERVER_RE = /^https:\/\/[a-z0-9-]+\.supabase\.co$/;
const serverUrl = () => (typeof _config?.url === "string" ? _config.url.replace(/\/+$/, "") : "");
const serverReady = () => SERVER_RE.test(serverUrl()) && typeof _config?.anonKey === "string" && _config.anonKey.length > 20;

function play() {
  if (_plugin !== undefined) return _plugin;
  try {
    const C = globalThis.window?.Capacitor;
    return C?.Plugins?.NativePurchases || null;
  } catch { return null; }
}

export const playPayment = () => sanitizePlanPayment(store.get("planPayment"));
export const paidNow = (now = new Date()) => paymentActive(store.get("planPayment"), localDay(now));

/**
 * v2, N7d. Keep the Plan's buttons, from this phone's real answers. The
 * website button stays off: paying on the website is set aside (Graeme,
 * 14 Dec), so accountsOn is false here whatever the accounts' setting.
 */
export function payChoice(now = new Date()) {
  return payButtons({
    paymentsOn: _payments?.on === true, inShell: inShell(), serverReady: serverReady() && !!play(),
    accountsOn: false, young: !canBuy(), trial: store.get("planTrial") || {}, today: localDay(now),
  });
}

/** Switched on, in the Android app, an adult version, and the server set up. */
export function playReady() {
  return _payments?.on === true && inShell() && canBuy() && serverReady() && !!play();
}

/**
 * Which of Play's entries to buy. Play returns one entry per offer this person
 * may have (identifier = base plan, offerId = the offer, or none for the
 * standard price). Yearly: testers (only for a known tester), then early,
 * then standard. Monthly: the standard price only.
 */
export function pickOffer(products, period, { tester = false } = {}) {
  const list = Array.isArray(products) ? products.filter(p => p && p.identifier === PLAY.basePlans[period] && (!p.planIdentifier || p.planIdentifier === PLAY.product) && typeof p.offerToken === "string" && p.offerToken) : [];
  const byOffer = id => list.find(p => (p.offerId || null) === id);
  if (period === "yearly") return (tester === true && byOffer(PLAY.offers.testers)) || byOffer(PLAY.offers.early) || byOffer(null) || null;
  if (period === "monthly") return byOffer(null) || null;
  return null;
}

const offline = () => typeof navigator !== "undefined" && navigator.onLine === false;

/** Our server's check. Sends the token and the product id, nothing else. */
async function check(purchaseToken, now) {
  const s = session();
  const token = s.accessToken && s.expiresAt > now.getTime() ? s.accessToken : _config.anonKey;
  const body = { purchaseToken, productId: PLAY.product };
  const f = _fetch || globalThis.fetch;
  const res = await f(`${serverUrl()}${PLAY.serverPath}`, {
    method: "POST", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
    headers: { apikey: _config.anonKey, "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
  let data = null;
  try { data = await res.json(); } catch { data = null; }
  return { ok: !!res.ok, status: res.status, data };
}

/** The server's yes, kept: the Plan on, and what it is paid up to. */
function keep(data, now) {
  const pp = sanitizePlanPayment({
    via: "play", period: data?.period, offer: data?.offer, until: data?.until,
    renewing: data?.renewing === true, checkedAt: now.toISOString(),
  });
  if (!pp.via || !paymentActive(pp, localDay(now))) return false;
  store.set("planPayment", pp);
  store.set("tier", "personal");
  if (trialActive()) endTrial(now, "ended");   // the Plan carries on, no gap; tier stays (paid)
  return true;
}

export async function buyOnPlay(period, now = new Date(), { tester = false } = {}) {
  if (!playReady()) return { ok: false, reason: "off" };
  if (!PERIODS.includes(period)) return { ok: false, reason: "choose" };
  if (offline()) return { ok: false, reason: "noSignal" };   // v2: nothing bought yet
  const p = play();
  let offer;
  try {
    const { products } = await p.getProducts({ productIdentifiers: [PLAY.product], productType: "subs" });
    offer = pickOffer(products, period, { tester });
  } catch { return { ok: false, reason: "unavailable" }; }
  if (!offer) return { ok: false, reason: "unavailable" };

  let tx;
  try {
    tx = await p.purchaseProduct({
      productIdentifier: PLAY.product, planIdentifier: offer.identifier, offerToken: offer.offerToken,
      productType: "subs", autoAcknowledgePurchases: false,
    });
  } catch (e) {
    const m = `${e?.code || ""} ${e?.message || ""}`;
    return { ok: false, reason: /cancel/i.test(m) ? "cancelled" : "failed" };
  }
  if (String(tx?.purchaseState) === "2") return { ok: false, reason: "pending" };   // Play: waiting for the payment
  if (typeof tx?.purchaseToken !== "string" || !tx.purchaseToken) return { ok: false, reason: "failed" };

  try {
    const r = await check(tx.purchaseToken, now);
    if (!r.ok || r.data?.ok !== true) return { ok: false, reason: r.status >= 500 || r.status === 0 ? "offline" : "notPaid" };
    return keep(r.data, now) ? { ok: true } : { ok: false, reason: "notPaid" };
  } catch { return { ok: false, reason: "offline" }; }   // paid but not yet checked: Play keeps it; the next open tries again
}

/**
 * On every open, in the Android app only: this phone's Play purchases,
 * checked again by the server (a renewal moves `until`; a cancelled one
 * says so). With none, a Play payment whose day has passed goes back to
 * Free, everything kept. Offline, nothing changes.
 */
export async function checkPlayPlan(now = new Date()) {
  if (!playReady()) return "off";
  if (offline()) return "offline";
  let purchases = [];
  try {
    const r = await play().getPurchases({ productType: "subs" });
    purchases = (r?.purchases || []).filter(x => x && x.productIdentifier === PLAY.product && typeof x.purchaseToken === "string" && x.purchaseToken && String(x.purchaseState) !== "2");
  } catch { return "offline"; }
  for (const x of purchases) {
    try {
      const r = await check(x.purchaseToken, now);
      if (r.ok && r.data?.ok === true && keep(r.data, now)) return "checked";
      if (!r.ok && (r.status >= 500 || r.status === 0)) return "offline";
    } catch { return "offline"; }
  }
  const pp = playPayment();
  if (pp.via === "play" && !paymentActive(pp, localDay(now))) {
    store.set("planPayment", {});
    if (!trialActive() && !giftActive(store.get("account")) && store.get("tier") === "personal") store.set("tier", "free");   // v3, N8: a gift stays on the Plan
  }
  return "none";
}
