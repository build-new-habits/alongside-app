/**
 * js/data/pay-words.js
 * 21 Dec 2026 v3
 *
 * v3 - APP-ID (Graeme, 21 Dec): the Android app id is now
 *   uk.co.buildnewhabits.alongside.move, so each Alongside app gets its own
 *   (alongside.home, alongside.learn ...). Changed before any upload to Google
 *   Play, where an id can never change. Nothing on screen changes.
 *
 * 15 Dec 2026 v2
 *
 * v2 - N8 GIFT-PLAN (Graeme, 15 Dec). The two lines for a Plan given by
 *   Build New Habits (account.gift): gift and giftNothing. They show only
 *   to a signed-in account Graeme has marked, so, like the rest, never
 *   while accounts are switched off.
 *
 * 14 Dec 2026 v1
 *
 * N7d PAY-BUTTON (row 14; Graeme, 14 Dec: Google Play only for launch,
 * "Yes please"). The words for paying with Google Play, in one place, so
 * Keep the Plan, the Plan page and Settings say the same thing. Spec BNH-Files
 * Product/alongside_pay_screens_spec_13dec2026_v2.md, Screens 1, 4 and 5,
 * without the website. Pure: reads nothing.
 *
 * These words go to the one legal review with the Terms' payment section
 * (queue N7e). Nothing here shows while payments are switched off.
 *
 * Words: plain, calm, no pressure; no countdown, no "best value"; nothing
 * about health.
 */

import { PLAY } from "./payments-config.js";

export const TERMS_URL = "https://buildnewhabits.co.uk/terms/";
export const REFUND_EMAIL = "hello@buildnewhabits.co.uk";
/** Google Play's own page for this subscription: cancel or change the card there. */
export const MANAGE_PLAY_URL = `https://play.google.com/store/account/subscriptions?sku=${PLAY.product}&package=uk.co.buildnewhabits.alongside.move`;

export const WORDS = Object.freeze({
  chooseLegend: "Choose how often",
  chooseFirst: "Choose yearly or monthly first.",
  beforeHeading: "Before you pay",
  before: Object.freeze([
    "It renews by itself until you cancel.",
    "Cancel any time in Google Play. The Plan carries on to the end of what you’ve paid for.",
    `Changed your mind? Within 14 days of paying, email ${REFUND_EMAIL} for a full refund.`,
  ]),
  termsLink: "Read the payment terms",
  howHeading: "How would you like to pay?",
  payPlay: "Pay with Google Play",
  playNote: "Google Play shows the price and takes the payment. Its Subscribe button is the one that pays.",
  backHome: "Back to Home",
  thanks: "Thank you. The Plan is yours.",
  notThrough: "That payment didn’t go through, so nothing was taken. You can try again.",
  paidOffline: "You’ve paid. The Plan will turn on as soon as this phone is online.",
  noSignal: "You’re offline. Nothing was taken. Try again when you’re online.",
  pending: "Google Play is still waiting for the payment. The Plan turns on when it’s through.",
  unavailable: "Google Play couldn’t show the Plan just now. Nothing was taken. Try again later.",
  paidVia: "Paid through Google Play.",
  managePlay: "Manage in Google Play",
  managePlayNote: "Cancel, or change your card, in Google Play.",
  gift: "Your Plan is a gift from Build New Habits.",
  giftNothing: "There’s nothing to pay, and nothing renews.",
});

/** "Saturday 27 December" for a local day "YYYY-MM-DD". */
export function dayWords(day) {
  if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return "";
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}
const fullDay = day => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

/** During a trial with more than two days left. */
export const payFromLine = (endsOn, payFrom) =>
  `You’re on the free trial until ${dayWords(endsOn)}. You can pay from ${dayWords(payFrom)}, so you don’t give up any free days.`;
/** In a trial's last two days. */
export const noGapLine = endsOn =>
  `Your free trial ends on ${dayWords(endsOn)}. If you pay now, the Plan carries on with no gap, and the first payment is today.`;

/** Paid: "The Plan, yearly." and "Renews on 14 December 2027." (or "Ends on …" once cancelled). */
export function paidLines(pp) {
  if (!pp || !pp.via || !pp.until) return null;
  return {
    what: `The Plan, ${pp.period === "yearly" ? "yearly" : "monthly"}.`,
    when: `${pp.renewing ? "Renews" : "Ends"} on ${fullDay(pp.until)}.`,
  };
}
