/**
 * docs/payments/play-check.mjs
 * 14 Dec 2026 v1
 *
 * N7b PLAY-BILLING (row 14, route B). The heart of our server's check of a
 * Google Play purchase. Plain JavaScript with nothing to import, so the same
 * file runs in Supabase's Edge Function (play-purchase.ts, Deno) and in the
 * gate (verify-play-billing, Node), which drives it with a stand-in Google.
 *
 * NOT RUNNING ANYWHERE YET. It runs only once Graeme has made the Supabase
 * project, the Play subscription and the checking key (his steps: BNH-Files
 * Admin/alongside_payments_setup_13dec2026_v1.md), and payments are switched
 * on in the app. No key is in this repository, ever.
 *
 *   checkPlayPurchase(body, { userId, packageName, googleToken, fetch, link, now })
 *     -> { status, json }
 *
 *   body         what the app sent: { purchaseToken, productId } and nothing else
 *   userId       the signed-in account's id, or null (Play needs no sign-in)
 *   googleToken  () => an access token for the Play Developer API (the
 *                service account's, made from the GOOGLE_PLAY_KEY secret)
 *   link         (tokenHash, userId, untilIso, period) => "ok" | "taken":
 *                the database's play_link() (docs/payments/play.sql); a
 *                purchase belongs to one account at most
 *   sha256       (text) => hex: a hash of the token is kept, never the token
 *
 * What it does, in order: refuses anything but a well-formed token for
 * alongside_plan; asks Google (subscriptionsv2) whether it is paid; only if
 * it is, acknowledges it with Google (unacknowledged purchases are refunded
 * by Google after three days) and records it; answers with what the app
 * keeps: { ok, period, offer, until, renewing }. Never a price, an order
 * number or anything about the person.
 */

export const PRODUCT = "alongside_plan";
export const BASE_PLANS = Object.freeze({ monthly: "monthly", yearly: "yearly" });
export const OFFERS = Object.freeze(["early", "testers"]);
const API = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications";
const TOKEN_RE = /^[A-Za-z0-9._:-]{20,1000}$/;
const PKG_RE = /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/;
// Paid for now: active, in Google's grace period, or cancelled but paid up to its end.
const ENTITLED = new Set(["SUBSCRIPTION_STATE_ACTIVE", "SUBSCRIPTION_STATE_IN_GRACE_PERIOD", "SUBSCRIPTION_STATE_CANCELED"]);

const answer = (status, json) => ({ status, json });

/** The UK day an instant falls on, "YYYY-MM-DD". */
export function ukDay(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(d);
  const get = t => parts.find(p => p.type === t)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export async function checkPlayPurchase(body, { userId = null, packageName, googleToken, fetch: f, link, sha256, now = new Date() } = {}) {
  // 1. Only the two things the app may send, and only for the Plan.
  if (!body || typeof body !== "object" || Array.isArray(body)) return answer(400, { ok: false, reason: "bad" });
  const keys = Object.keys(body).sort().join(",");
  if (keys !== "productId,purchaseToken") return answer(400, { ok: false, reason: "bad" });
  if (body.productId !== PRODUCT || typeof body.purchaseToken !== "string" || !TOKEN_RE.test(body.purchaseToken)) return answer(400, { ok: false, reason: "bad" });
  if (typeof packageName !== "string" || !PKG_RE.test(packageName)) return answer(500, { ok: false, reason: "setup" });

  // 2. Google says whether it is paid.
  const token = body.purchaseToken;
  let g;
  try {
    const bearer = await googleToken();
    const res = await f(`${API}/${packageName}/purchases/subscriptionsv2/tokens/${encodeURIComponent(token)}`, {
      method: "GET", headers: { Authorization: `Bearer ${bearer}` },
    });
    if (res.status === 404 || res.status === 410 || res.status === 400) return answer(402, { ok: false, reason: "notPaid" });
    if (!res.ok) return answer(502, { ok: false, reason: "google" });
    g = await res.json();
  } catch { return answer(502, { ok: false, reason: "google" }); }

  const item = (Array.isArray(g?.lineItems) ? g.lineItems : []).find(li => li?.productId === PRODUCT);
  const expiry = item?.expiryTime ? new Date(item.expiryTime) : null;
  const paid = ENTITLED.has(g?.subscriptionState) && !!item && !!expiry && !Number.isNaN(expiry.getTime()) && expiry > now;
  if (!paid) return answer(402, { ok: false, reason: "notPaid" });

  const basePlan = item.offerDetails?.basePlanId;
  const period = Object.keys(BASE_PLANS).find(k => BASE_PLANS[k] === basePlan);
  if (!period) return answer(402, { ok: false, reason: "notPaid" });
  const offer = period === "yearly" && OFFERS.includes(item.offerDetails?.offerId) ? item.offerDetails.offerId : undefined;

  // 3. One account at most per purchase. Recorded by its hash, never the token.
  let linked;
  try { linked = await link(await sha256(token), userId || null, expiry.toISOString(), period); }
  catch { return answer(502, { ok: false, reason: "store" }); }
  if (linked !== "ok") return answer(409, { ok: false, reason: "taken" });

  // 4. Acknowledged only now, when it is paid and recorded.
  if (g.acknowledgementState === "ACKNOWLEDGEMENT_STATE_PENDING") {
    try {
      const bearer = await googleToken();
      const res = await f(`${API}/${packageName}/purchases/subscriptions/${PRODUCT}/tokens/${encodeURIComponent(token)}:acknowledge`, {
        method: "POST", headers: { Authorization: `Bearer ${bearer}`, "Content-Type": "application/json" }, body: "{}",
      });
      if (!res.ok) return answer(502, { ok: false, reason: "google" });
    } catch { return answer(502, { ok: false, reason: "google" }); }
  }

  const out = { ok: true, period, until: ukDay(expiry.toISOString()), renewing: item.autoRenewingPlan?.autoRenewEnabled === true };
  if (offer) out.offer = offer;
  return answer(200, out);
}
