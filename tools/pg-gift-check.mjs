/**
 * tools/pg-gift-check.mjs
 * 15 Dec 2026 v1
 *
 * N8 GIFT-PLAN. Runs docs/accounts/gift.sql, then docs/payments/play.sql, in
 * a real PostgreSQL (PGlite, PostgreSQL in WebAssembly), on stand-ins for
 * Supabase's roles, auth.users and the accounts table as the accounts SQL
 * makes it (row level security on, only reading one's own row, no writes
 * for anyone signed in). Not in the verify-* loop (it needs
 * @electric-sql/pglite), like pg-payments-check:
 *   PGLITE=/path/to/node_modules/@electric-sql/pglite node tools/pg-gift-check.mjs
 */
import { readFileSync } from "node:fs";
const { PGlite } = await import(process.env.PGLITE ? process.env.PGLITE + "/dist/index.js" : "@electric-sql/pglite");
const gift = readFileSync(new URL("../docs/accounts/gift.sql", import.meta.url), "utf8");
const play = readFileSync(new URL("../docs/payments/play.sql", import.meta.url), "utf8");
let fails = 0, passes = 0;
const ok = (n, c, d = "") => { console.log(`  ${c ? "PASS" : "FAIL"}  ${n}`); if (c) passes++; else { fails++; if (d) console.log("        " + d); } };
const db = new PGlite();
await db.exec(`create role anon nologin; create role authenticated nologin; create role service_role nologin;
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated;
  alter default privileges in schema public grant all on functions to anon, authenticated;
  create schema auth; create table auth.users (id uuid primary key);
  create table public.accounts (user_id uuid primary key references auth.users(id) on delete cascade, tier text not null default 'free' check (tier in ('free','personal')));
  alter table public.accounts enable row level security;
  create policy "read own account" on public.accounts for select to authenticated using (true);
  revoke insert, update, delete on public.accounts from anon, authenticated;`);
const A = "00000000-0000-4000-8000-00000000000a", B = "00000000-0000-4000-8000-00000000000b";
await db.exec(`insert into auth.users values ('${A}'), ('${B}'); insert into public.accounts (user_id) values ('${A}'), ('${B}');`);
await db.exec(gift); await db.exec(gift); await db.exec(play); await db.exec(play);
ok("0. gift.sql and play.sql run, in that order, and run again", true);
const row = async u => (await db.query("select tier, gift from public.accounts where user_id = $1", [u])).rows[0];
ok("1. every account starts with no gift", (await row(A)).gift === false && (await row(B)).gift === false);
const as = async (role, q) => { await db.exec(`set role ${role}`); try { return (await db.query(q)).rows; } finally { await db.exec("reset role"); } };
const refused = async (role, q) => { try { await as(role, q); return false; } catch { return true; } };
ok("2. a signed-in person can't give themselves the gift", await refused("authenticated", `update public.accounts set gift = true where user_id = '${A}'`) && (await row(A)).gift === false);
ok("3. nor can the app", await refused("anon", `update public.accounts set gift = true where user_id = '${A}'`));
ok("4. a signed-in person can read the mark (the app reads it on each open)", (await as("authenticated", "select gift from public.accounts")).length === 2);
await db.exec(`update public.accounts set gift = true where user_id = '${A}'`);   // Graeme, in the table view
ok("5. the project owner can set it", (await row(A)).gift === true);
// Both once paid through Google Play; both purchases have run out.
const H1 = "1".repeat(64), H2 = "2".repeat(64);
await db.exec(`set role service_role`);
await db.query(`select play_link('${H1}', '${A}', now() + interval '30 days', 'yearly')`);
await db.query(`select play_link('${H2}', '${B}', now() + interval '30 days', 'monthly')`);
await db.exec("reset role");
await db.exec(`update play_purchases set paid_until = now() - interval '1 day'`);
const n = (await db.query("select play_expire() n")).rows[0].n;
ok("6. play_expire leaves the gift account on the Plan", (await row(A)).tier === "personal");
ok("7. ...and puts the other back on Free, as before", (await row(B)).tier === "free" && n === 1, `n=${n}`);
await db.exec(`update public.accounts set gift = false where user_id = '${A}'`);
ok("8. mark removed: play_expire then treats it as anyone else", (await db.query("select play_expire() n")).rows[0].n === 1 && (await row(A)).tier === "free");

console.log(fails === 0 ? `\nALL PASS (${passes})\n` : `\n${fails} FAILURE(S)\n`);
process.exit(fails === 0 ? 0 : 1);
