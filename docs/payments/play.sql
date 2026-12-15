-- docs/payments/play.sql
-- 15 Dec 2026 v2
--
-- v2 - N8 GIFT-PLAN. play_expire() never puts a gift account (accounts.gift,
--   docs/accounts/gift.sql) back on Free, even if that person once paid
--   through Google Play. Run gift.sql first; the gift column is also added
--   here, harmlessly, in case it wasn't.
--
-- 14 Dec 2026 v1
--
-- N7b PLAY-BILLING (row 14, route B). Run once in the accounts' Supabase
-- project (Frankfurt), in the SQL editor, as the project owner, after the
-- accounts SQL (BNH-Files Admin/alongside_accounts_28nov2026_v1.sql). Safe to
-- run again. NOT RUN YET: payments are switched off.
--
-- What it holds, for each Google Play purchase of the Plan: a hash of its
-- purchase token (never the token), which account it belongs to (if the
-- person was signed in), whether monthly or yearly, and the moment it is
-- paid up to. No name, price, card, order number or anything about health.
--
-- Nobody can read or write the table from the app: row level security is on
-- with no policies and every grant is taken away. Only the server's
-- play-purchase function, with the service key, may call play_link().
--   play_link(hash, user, until, period)  'ok', or 'taken' when the purchase
--                                         already belongs to another account;
--                                         sets that account's Plan on
--   play_expire()                         puts accounts whose Play purchases
--                                         have all run out back on Free;
--                                         schedule it daily (step 3)
-- N7c (Stripe) adds the website's payments and must extend play_expire() so
-- a website payment keeps the Plan on too.

create table if not exists public.play_purchases (
  token_hash  text primary key check (token_hash ~ '^[0-9a-f]{64}$'),
  user_id     uuid references auth.users(id) on delete set null,
  period      text not null check (period in ('monthly', 'yearly')),
  paid_until  timestamptz not null,
  updated_at  timestamptz not null default now()
);
create index if not exists play_purchases_user on public.play_purchases (user_id);

alter table public.play_purchases enable row level security;
revoke all on public.play_purchases from public, anon, authenticated;

create or replace function public.play_link(p_hash text, p_user uuid, p_until timestamptz, p_period text)
returns text language plpgsql security definer set search_path = public as $$
declare owner uuid;
begin
  if p_hash is null or p_hash !~ '^[0-9a-f]{64}$' then raise exception 'not a purchase'; end if;
  if p_period not in ('monthly', 'yearly') then raise exception 'not a period'; end if;
  if p_until is null or p_until > now() + interval '400 days' then raise exception 'not a date'; end if;

  select user_id into owner from public.play_purchases where token_hash = p_hash for update;
  if owner is not null and p_user is not null and owner <> p_user then return 'taken'; end if;

  insert into public.play_purchases (token_hash, user_id, period, paid_until)
    values (p_hash, p_user, p_period, p_until)
  on conflict (token_hash) do update
    set user_id = coalesce(public.play_purchases.user_id, excluded.user_id),
        period = excluded.period, paid_until = excluded.paid_until, updated_at = now();

  owner := coalesce(owner, p_user);
  if owner is not null and p_until > now() then
    update public.accounts set tier = 'personal' where user_id = owner;
  end if;
  return 'ok';
end $$;

-- v2, N8: the gift mark (the same line as docs/accounts/gift.sql; safe twice).
alter table public.accounts add column if not exists gift boolean not null default false;

create or replace function public.play_expire() returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  update public.accounts a set tier = 'free'
   where a.tier = 'personal'
     and not a.gift   -- v2, N8: a gift stays on the Plan
     and exists (select 1 from public.play_purchases p where p.user_id = a.user_id)
     and not exists (select 1 from public.play_purchases p where p.user_id = a.user_id and p.paid_until > now());
  get diagnostics n = row_count;
  return n;
end $$;

revoke all on function public.play_link(text, uuid, timestamptz, text) from public, anon, authenticated;
revoke all on function public.play_expire() from public, anon, authenticated;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    execute 'grant execute on function public.play_link(text, uuid, timestamptz, text) to service_role';
  end if;
end $$;

-- Step 3 (once, when switching on): Database › Cron, daily at 03:10 UK time:
--   select public.play_expire();
