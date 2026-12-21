// docs/payments/play-purchase.ts
// 21 Dec 2026 v2
//
// v2 - APP-ID (21 Dec): the package is uk.co.buildnewhabits.alongside.move.
//
// 14 Dec 2026 v1
//
// N7b PLAY-BILLING (row 14, route B). Our server's check of a Google Play
// purchase: a Supabase Edge Function (Deno), in the accounts' project
// (Frankfurt). NOT DEPLOYED: Graeme's steps first (BNH-Files Admin/
// alongside_payments_setup_13dec2026_v1.md), then payments switched on.
//
// To deploy (when the time comes): make a function named play-purchase,
// with this file as index.ts and play-check.mjs beside it; run
// docs/payments/play.sql once in the SQL editor. Secrets, set by Graeme in
// Supabase › Edge Functions › Secrets, never in this repository:
//   GOOGLE_PLAY_KEY   the service account's key file (JSON), Play Developer API
// Supabase gives every function SUPABASE_URL, SUPABASE_ANON_KEY and
// SUPABASE_SERVICE_ROLE_KEY by itself.
//
// The work is done by play-check.mjs (the same file the gate drives); this
// file only fetches Google's access token, finds who is signed in (if
// anyone), and calls the database's play_link().

import { checkPlayPurchase } from "./play-check.mjs";

const PACKAGE = "uk.co.buildnewhabits.alongside.move";   // native/capacitor.config.json appId
const ORIGINS = new Set(["https://localhost"]);    // the Android app (Capacitor's own address)
const env = (k: string) => Deno.env.get(k) ?? "";

function cors(origin: string | null): Record<string, string> {
  return ORIGINS.has(origin ?? "")
    ? { "Access-Control-Allow-Origin": origin as string, "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" }
    : {};
}

const b64url = (b: ArrayBuffer | string) =>
  btoa(typeof b === "string" ? b : String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

let cached: { token: string; until: number } | null = null;
async function googleToken(): Promise<string> {
  if (cached && cached.until > Date.now() + 60_000) return cached.token;
  const key = JSON.parse(env("GOOGLE_PLAY_KEY"));
  const pem = String(key.private_key).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const signer = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${b64url(JSON.stringify({
    iss: key.client_email, scope: "https://www.googleapis.com/auth/androidpublisher",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  }))}`;
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", signer, new TextEncoder().encode(unsigned));
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${b64url(sig)}` }),
  });
  if (!res.ok) throw new Error("google token");
  const j = await res.json();
  cached = { token: j.access_token, until: Date.now() + (j.expires_in ?? 3600) * 1000 };
  return cached.token;
}

async function sha256(text: string): Promise<string> {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("");
}

/** The signed-in account's id, or null for the public key (Play needs no sign-in). */
async function whoIsSignedIn(auth: string): Promise<string | null> {
  const bearer = auth.replace(/^Bearer\s+/i, "");
  if (!bearer || bearer === env("SUPABASE_ANON_KEY")) return null;
  const res = await fetch(`${env("SUPABASE_URL")}/auth/v1/user`, { headers: { apikey: env("SUPABASE_ANON_KEY"), Authorization: `Bearer ${bearer}` } });
  if (!res.ok) return null;
  const u = await res.json();
  return typeof u?.id === "string" ? u.id : null;
}

async function link(hash: string, userId: string | null, until: string, period: string): Promise<string> {
  const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/rpc/play_link`, {
    method: "POST",
    headers: { apikey: env("SUPABASE_SERVICE_ROLE_KEY"), Authorization: `Bearer ${env("SUPABASE_SERVICE_ROLE_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_hash: hash, p_user: userId, p_until: until, p_period: period }),
  });
  if (!res.ok) throw new Error("store");
  return await res.json();
}

Deno.serve(async (req: Request) => {
  const headers = { ...cors(req.headers.get("Origin")), "Content-Type": "application/json", "Cache-Control": "no-store" };
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ ok: false, reason: "bad" }), { status: 405, headers });
  let body: unknown = null;
  try { body = await req.json(); } catch { body = null; }
  const userId = await whoIsSignedIn(req.headers.get("Authorization") ?? "");
  const { status, json } = await checkPlayPurchase(body, { userId, packageName: PACKAGE, googleToken, fetch, link, sha256 });
  return new Response(JSON.stringify(json), { status, headers });
});
