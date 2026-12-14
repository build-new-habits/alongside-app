/**
 * tools/pg-payments-check.mjs
 * 14 Dec 2026 v1
 *
 * N7b PLAY-BILLING. Runs docs/payments/play.sql in a real PostgreSQL (PGlite,
 * PostgreSQL in WebAssembly), on stand-ins for Supabase's auth.users and the
 * accounts table, and drives play_link() and play_expire() as the server
 * would. Not in the verify-* loop (it needs @electric-sql/pglite), like
 * pg-relay-check:
 *   PGLITE=/path/to/node_modules/@electric-sql/pglite node tools/pg-payments-check.mjs
 */
import { readFileSync } from "node:fs";
const { PGlite } = await import(process.env.PGLITE ? process.env.PGLITE + "/dist/index.js" : "@electric-sql/pglite");
const sql = readFileSync(new URL("../docs/payments/play.sql", import.meta.url), "utf8");
let fails = 0, passes = 0;
const ok = (n, c, d = "") => { console.log(`  ${c ? "PASS" : "FAIL"}  ${n}`); if (c) passes++; else { fails++; if (d) console.log("        " + d); } };
const db = new PGlite();
// As Supabase does: anon, authenticated and service_role; new tables and functions granted to anon and authenticated by default.
await db.exec(`create role anon nologin; create role authenticated nologin; create role service_role nologin;
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated;
  alter default privileges in schema public grant all on functions to anon, authenticated;
  create schema auth; create table auth.users (id uuid primary key);
  create table public.accounts (user_id uuid primary key references auth.users(id) on delete cascade, tier text not null default 'free' check (tier in ('free','personal')));`);
await db.exec(sql);
await db.exec(sql);   // again: safe to run twice
ok("0. runs, and runs again", true);
const A = "00000000-0000-4000-8000-00000000000a", B = "00000000-0000-4000-8000-00000000000b";
await db.exec(`insert into auth.users values ('${A}'), ('${B}'); insert into public.accounts (user_id) values ('${A}'), ('${B}');`);
const H1 = "1".repeat(64), H2 = "2".repeat(64);
const as = async (role, q, p = []) => { await db.exec(`set role ${role}`); try { return (await db.query(q, p)).rows; } finally { await db.exec("reset role"); } };
const refused = async (role, q, p = []) => { try { await as(role, q, p); return false; } catch { return true; } };
const tier = async u => (await db.query("select tier from public.accounts where user_id = $1", [u])).rows[0].tier;
const later = "now() + interval '30 days'";

ok("1. the app (anon) can't read or write the purchases", await refused("anon", "select * from play_purchases") && await refused("anon", `insert into play_purchases values ('${H1}', null, 'monthly', now())`));
ok("2. a signed-in person (authenticated) can't either", await refused("authenticated", "select * from play_purchases"));
ok("3. neither can call play_link or play_expire", await refused("anon", `select play_link('${H1}', null, ${later}, 'monthly')`) && await refused("authenticated", `select play_link('${H1}', '${A}', ${later}, 'monthly')`) && await refused("authenticated", "select play_expire()"));
ok("4. the server (service_role) can call play_link", (await as("service_role", `select play_link('${H1}', null, ${later}, 'yearly') r`))[0].r === "ok");
ok("5. a purchase without an account changes no account", await tier(A) === "free" && await tier(B) === "free");
ok("6. the same purchase, signed in as A: linked, and A's Plan on", (await as("service_role", `select play_link('${H1}', '${A}', ${later}, 'yearly') r`))[0].r === "ok" && await tier(A) === "personal");
ok("7. the same purchase for B is refused ('taken'), B stays Free", (await as("service_role", `select play_link('${H1}', '${B}', ${later}, 'yearly') r`))[0].r === "taken" && await tier(B) === "free");
ok("8. checked again signed out: still A's", (await as("service_role", `select play_link('${H1}', null, ${later}, 'yearly') r`))[0].r === "ok" && (await db.query(`select user_id from play_purchases where token_hash='${H1}'`)).rows[0].user_id === A);
ok("9. only a hash is kept: a token-shaped value is refused", await refused("service_role", `select play_link('not-a-hash', null, ${later}, 'monthly')`));
ok("10. a period other than monthly or yearly is refused", await refused("service_role", `select play_link('${H2}', null, ${later}, 'weekly')`));
ok("11. a paid-up day more than 400 days on is refused", await refused("service_role", `select play_link('${H2}', null, now() + interval '500 days', 'yearly')`));
// Expiry: A's purchase runs out.
await db.exec(`update play_purchases set paid_until = now() - interval '1 day' where token_hash = '${H1}'`);
const n = (await db.query("select play_expire() n")).rows[0].n;
ok("12. play_expire puts A back on Free when every purchase has run out", n === 1 && await tier(A) === "free");
await db.exec(`update public.accounts set tier = 'personal' where user_id = '${B}'`);
ok("13. play_expire leaves an account with no Play purchase alone", (await db.query("select play_expire() n")).rows[0].n === 0 && await tier(B) === "personal");
ok("14. a renewal (a later paid-up day) turns A's Plan on again", (await as("service_role", `select play_link('${H1}', '${A}', ${later}, 'yearly') r`))[0].r === "ok" && await tier(A) === "personal");
await db.exec(`delete from auth.users where id = '${A}'`);
ok("15. deleting an account keeps the purchase but not who it was", (await db.query(`select user_id from play_purchases where token_hash='${H1}'`)).rows[0].user_id === null);

console.log(fails === 0 ? `\nALL PASS (${passes})\n` : `\n${fails} FAILURE(S)\n`);
process.exit(fails === 0 ? 0 : 1);
