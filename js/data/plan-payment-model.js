/**
 * js/data/plan-payment-model.js
 * 14 Dec 2026 v1
 *
 * N7b PLAY-BILLING (row 14, route B; spec BNH-Files Product/
 * alongside_pay_screens_spec_13dec2026_v2.md, part 5). What someone pays for
 * the Plan with, on this phone (Schema v1.147). Pure: reads nothing, so the
 * store, restore and the trial can all use it.
 *
 *   planPayment { via, period, offer, until, renewing, checkedAt }
 *     via        "play" (Google Play, in the Android app) or "web" (our
 *                website, through the account: N7c and N7d)
 *     period     "monthly" or "yearly"
 *     offer      "early" or "testers" (yearly only), absent for the standard price
 *     until      the local day the Plan is paid up to ("YYYY-MM-DD"), as the
 *                server last confirmed it with Google (or Stripe)
 *     renewing   true while it will renew by itself; false once cancelled
 *     checkedAt  ISO, when the server last confirmed it
 *
 * Never a card number, a purchase token, an order number, a price paid or
 * any other payment detail: those stay with Google or Stripe. Anything else
 * in the record is dropped on load.
 *
 *   paymentActive(pp, today)   paid up to today or later
 */

const ISO = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}T/.test(v) && !Number.isNaN(Date.parse(v));
const DAY = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);

export const VIAS = Object.freeze(["play", "web"]);
export const PERIODS = Object.freeze(["monthly", "yearly"]);
export const OFFERS = Object.freeze(["early", "testers"]);

export function sanitizePlanPayment(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return {};
  if (!VIAS.includes(o.via) || !PERIODS.includes(o.period) || !DAY(o.until)) return {};
  const out = { via: o.via, period: o.period };
  if (o.period === "yearly" && OFFERS.includes(o.offer)) out.offer = o.offer;
  out.until = o.until;
  out.renewing = o.renewing === true;
  if (ISO(o.checkedAt)) out.checkedAt = o.checkedAt;
  return out;
}

/** Paid up to today or later. `today` is the local day, "YYYY-MM-DD". */
export function paymentActive(pp, today) {
  const p = sanitizePlanPayment(pp);
  return !!p.via && DAY(today) && today <= p.until;
}
