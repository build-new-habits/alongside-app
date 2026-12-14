/**
 * js/data/payments-config.js
 * 14 Dec 2026 v1
 *
 * N7b PLAY-BILLING (row 14, route B). The one switch for paying, and Google
 * Play's names for the Plan.
 *
 * SWITCHED OFF. While `on` is false there is no pay button anywhere, nothing
 * asks Google Play for anything, and Keep the Plan still says Not open yet
 * (verify-play-billing proves it). Graeme turns it on only after the bank
 * account, Google's payments profile, the legal review and his yes
 * (BNH-Files Admin/alongside_payments_setup_13dec2026_v1.md).
 *
 * The names below must match Play Console exactly (Graeme makes them there
 * from this list; the product id is permanent once made):
 *   subscription  alongside_plan
 *   base plans    monthly (£7.99 a month), yearly (£59.99 a year)
 *   offers        early (£49.99 a year) and testers (£44.99 a year), on yearly
 * Prices are never read from here: they live in pricing.js, and Google's
 * sheet shows Google's own.
 */
export const PAYMENTS = Object.freeze({ on: false });

export const PLAY = Object.freeze({
  product: "alongside_plan",
  basePlans: Object.freeze({ monthly: "monthly", yearly: "yearly" }),
  offers: Object.freeze({ early: "early", testers: "testers" }),
  // The server's address, under the accounts' Supabase project (account-config.js).
  serverPath: "/functions/v1/play-purchase",
});
