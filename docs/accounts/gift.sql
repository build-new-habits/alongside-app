-- docs/accounts/gift.sql
-- 15 Dec 2026 v1
--
-- N8 GIFT-PLAN (queue N8; Graeme, 15 Dec 2026: "The free Plans are for me,
-- my family, and perhaps some others forever … I need the correct way. Not
-- a hashed way", then "Yes please" to the account route). Run once in the
-- accounts' Supabase project (Frankfurt), in the SQL editor, as the project
-- owner, straight after the accounts SQL (BNH-Files Admin/alongside_
-- accounts_28nov2026_v1.sql) and before play.sql. Safe to run again.
-- NOT RUN YET: accounts are switched off.
--
-- What it adds: one mark on each account, gift, true or false (false for
-- everyone to begin with). True means Build New Habits gives that account
-- the Plan for good: no card, no code, nothing renews. There is no end
-- date; turning the mark off puts the person back on Free, with everything
-- on their phone kept.
--
-- Who can set it: only Graeme, in Supabase › Table Editor › accounts (the
-- project owner). Nobody can set it from the app: the accounts SQL already
-- takes away insert, update and delete from everyone signed in, and a
-- person can only read their own row (which the app reads on each open, to
-- know whether the Plan is a gift).
--
-- play.sql's play_expire() leaves gift accounts on the Plan, even when a
-- Google Play payment they once made has run out.

alter table public.accounts add column if not exists gift boolean not null default false;

comment on column public.accounts.gift is
  'True: Build New Habits gives this account the Plan for good (set only by the project owner). False: as everyone else.';

-- Belt and braces: still nobody signed in can write the table.
revoke insert, update, delete on public.accounts from anon, authenticated;
