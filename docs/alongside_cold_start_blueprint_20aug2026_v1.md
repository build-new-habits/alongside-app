# Alongside: Move — Cold Start Blueprint
## 31 Dec 2026 v412

Build New Habits | Everything a chat with no memory needs to pick this up and build confidently.

**Read this first, then the master schedule in the private BNH-Files repository (`Apps/Alongside Move/Schedule/master_schedule.md`). Do not start work before both.**

**01 Oct 2026: all business, legal, clinical, research and planning documents moved out of this public repository into `build-new-habits/BNH-Files` (private), and this repository's history was cleaned. Clone BNH-Files beside this repository (`../bnh-files`) or set `BNH_FILES`; the schedule checks read it from there.**

**18 Oct 2026: clone the public website (`build-new-habits/website`) beside this repository too (`../website`) or set `WEBSITE`; `tools/verify-website.mjs` checks the site says only what this app does (tier table, coach lines, no detection claims).**

---

## 1. What this is

**Alongside: Move** is a PWA fitness coaching app for people mainstream fitness culture consistently fails — neurodivergent adults, people navigating hormonal change, people in burnout, people with chronic conditions.

**It is a coaching methodology expressed as software, not a fitness app.** The distinction decides most arguments. When a proposal makes sense for a fitness app and not for a coach, it is wrong.

**Founder:** Graeme. Sole trader, **not yet registered with HMRC** — never describe the business as "Ltd".

**North star:** *joy at the gap* — somebody doing something they would not have done without Alongside.

**Beta soft launch December 2026. Public launch 1 January 2027.**

---

## 2. Access — token, repo, verification

**Token:** `/mnt/project/New_Token_-_End_4th_Oct`, first line, strip whitespace. GitHub fine-grained PAT. **Expires 4 October 2026.** The previous token expired 5 September; if a path in this document no longer exists, Graeme has rotated it and the new file is in `/mnt/project/`. If pushes 403, it has expired — ask Graeme, do not work around it.

**Repos:** `build-new-habits/alongside-app` (the app) and `build-new-habits/website`. GitHub Pages.

```bash
TOKEN=$(head -1 /mnt/project/New_Token_-_End_4th_Oct | tr -d '\n\r ')
git clone --depth 1 https://x-access-token:$TOKEN@github.com/build-new-habits/alongside-app.git repo
```

**Always a fresh clone.** `raw.githubusercontent.com` has CDN caching lag and will show you stale files. **Verify every push with a second fresh clone**, never by reading your own working tree.

**Gates need jsdom 28.1.0:** run `npm ci` in the repository root before the suite (W4-0, 02 Oct 2026). The version is pinned in `package.json`; `verify-suite-pin` goes red if the checks load any other copy. On 01 Oct no single version ran every check: 28 and 29 failed five onboarding checks (a harness fault, now `tools/one-screen.mjs`), 24–26 failed two download checks. A check that describes somebody using the app sets them up with `tools/agreed.mjs`: since W4-1 the app sends anybody who has not answered the age question and agreed to the policies back to onboarding.

**Commit messages go in a file** — `git commit -F /tmp/msg.txt`. Never inline with backticks; a force-push incident is on record.

---

## 3. Where everything lives

| Path | What |
|---|---|
| BNH-Files: `Apps/Alongside Move/Schedule/master_schedule.md` | **Canonical plan of record.** Wins over project knowledge on any conflict. Private repository |
| BNH-Files: `Apps/Alongside Move/Schedule/Past MS/` | Every superseded schedule version |
| BNH-Files: `Apps/Alongside Move/` `Legal/`, `Clinical/`, `Business/`, `Product/`, `Research/`, `Testing/`, `Admin/`, `Archive/` | Every other paper, including the governing documents below |
| `docs/Schema.md` | Store fields. **Must match `store.js`** |
| `docs/` | Only what the code and checks need: `Changelog.md`, `exercise_entry_standard.md`, `glossary.md` (one name per thing, A-9), this blueprint, `specs/` (three specs the checks read), `classes/` (guided class scripts), `archive-code/` (retired code) |
| `tools/verify-*.mjs` | 424 gates |
| `js/` | Vanilla ES modules, no framework, no bundler |

**Governing documents, in read order** (BNH-Files, `Apps/Alongside Move/Business/`):

1. `alongside_revenue_architecture_18aug2026_v1.md` **v2** — what people pay for, the R1–R6 build order, the four closed decisions
2. `alongside_tier_boundary_12aug2026_v1.md` **v3** — the track analogy, §4 is the live boundary
3. `alongside_progression_boundary_20aug2026_v1.md` **v2** — goals vs targets, progression without a number, the trial
4. `alongside_gear_change_20aug2026_v1.md` **v1** — how somebody sees they have changed
5. `alongside_destination_architecture_12aug2026_v1.md` — the destination spine

🟠 **Filename date fault:** the revenue architecture is dated 18aug in its filename and was written on the 20th. Referenced by `verify-tier.mjs`, the schedule, the tier document and several commits. **Do not rename casually** — it needs its own scoped task.

---

## 4. Live state, 13 Sep 2026

| | Version |
|---|---|
| `store.js` | v149 |
| `Schema.md` | v1.153 |
| `sw.js` | **v806**, cache `alongside-v806` |
| `router.js` | v48 · `my-programme.js` v8 · `today.js` v49 · `settings.js` v46 · `progress.js` v27 · `onboarding/thread.js` v16 |
| `exercise-card.js` | **v7** — CARD-4, four pages. `workout.css` v16 |
| Gates | **424** on jsdom 28.1.0 (`npm ci`) — from the repo root. See the cwd row in §9. v806 (31 Dec, with Graeme) added `verify-guide-the-move` (the coach talks you through an exercise). v805 (27 Dec, with Graeme) replaced `verify-day-list` with `verify-many-a-day` (a day in Your week holds several sessions; a plan's days are read; Home shows them all). v803 (21 Dec, with Graeme) added `verify-screen-top` (every new screen opens at the top, steps inside a view too; real browser `tools/chromium-screen-top.mjs`) and one new file, `js/screen-top.js`, in the precache; `verify-my-move-close` v4 (the list says what to do, and its way back), `verify-accounts-screens` (the wait for another code counts down), `verify-my-move-home` and `verify-my-move-quiet` re-pointed. 21 Dec: `verify-android-statusbar` v1 (STATUS-BAR), `verify-messages` v3 (MSG-DOT); `verify-android-icon` v1 (ANDROID-ICON: the real icon in the Android app). v799 (19 Dec): `verify-physio-walk` v4 (the account's words as a list and what it never keeps). v798 (18 Dec): `verify-physio-arc` v2 (5p, 5q: the suggested arc's lines have their own spacing). N13 PHYSIO-ARC (v797, 18 Dec, with Graeme) added `verify-physio-arc` (the link's arc, the website's aims copy from `tools/aims-for-website.mjs`, Send a link to change's Your arc, the website's Suggest an arc, the card's Take it / Leave it / Change it first, Your arc's line; it reads `../website`); `verify-arc3` v2 re-pointed; one new file, `js/data/arc-suggest.js`, in the precache. N12 PLAN-INTO-WEEK (v796, 18 Dec, with Graeme) added `verify-plan-into-week` (after adding the plan Graeme pasted: Choose their days, Which days? with no week and with one, one list a day, Not now, Your week's line); no new files. N14 SAFETY-SIGNPOST (v795, 18 Dec, with Graeme): no new gate; `verify-redflag` v5 (one stop for everyone, NHS 111 and 999, a stop kept across a reload), `verify-mhra-wording` v2 and `verify-n2-wording` v2 re-pointed, not loosened; no new files. N10 INTERVALS and N11 DAY-PLUS-LIST (v794, 17 Dec, with Graeme) added `verify-intervals` (the reader, Schema v1.149, a pasted plan's finishers, the player counting the parts with the clock moved on) and `verify-day-list` (Schema v1.150, Your week's And a list from My exercises, Home on the day); `verify-physio-walk` v3 re-pointed (the every-day line); one new file, `js/data/intervals.js`, in the precache. N9's answers (v793, 17 Dec, with Graeme): no new gate; `verify-physio-walk` v2 adds G (a Quite sore day names own moves softly, through the real player) and H (the notes line first without the yes to health answers). N9 PHYSIO-WALK (v792, 17 Dec, overnight run) added `verify-physio-walk` (Graeme's physio walkthrough: the account words with accounts on and off; Start your Plan's order; at home never gym kit, with the line to Settings; Add a plan you already have first on the Plan; a plan's parts called lists; a list done every day goes On Home; driven through the privacy screen, Settings, Today's plan, My exercises, Add a plan and Your week with the plan he pasted); `verify-my-move-close` v3, `verify-location1` v3, `verify-consent1` v2, `verify-equipment-sweep` v4 and `verify-path-trends` v6 re-pointed, not loosened; no new files. N8 GIFT-PLAN (v791, 15 Dec, midday run) added `verify-gift-plan` (a free Plan on the account, switched off with accounts: off, nothing changes; a gift account gets the Plan on sign-in and keeps it with no Play purchase, after a lapsed one and through a trial's end; Settings and the Plan's pages say it is a gift and never ask to pay; the mark removed, back to Free with everything kept; the gift column and play_expire()), and `tools/pg-gift-check.mjs` outside the loop (docs/accounts/gift.sql and docs/payments/play.sql in PGlite); no new files in the precache. N7d PAY-BUTTON (v790, 14 Dec, with Graeme) added `verify-pay-button` (Keep the Plan with Pay with Google Play, switched off: off exactly as before; on, the price as a radio group, Before you pay, the trial's last two days, the under-18 line, paying and what goes wrong, Settings' Manage in Google Play). N7b PLAY-BILLING (v789, 14 Dec, overnight) added `verify-play-billing` (Google Play billing in the Android shell, switched off: no pay button anywhere while off; which buttons show where and a trial's last two days; a purchase only on our server's yes; a paid Plan kept through a trial's end, the account's check, deleting the account and Restore; the server's check against a stand-in Google), and `tools/pg-payments-check.mjs` outside the loop (docs/payments/play.sql in PGlite). RELEASE and S3 (v788, 13 Dec, with Graeme) added `verify-quite-sore` (Quite sore leaves out the harder moves for that area, through the real builder on both tiers, and the halfway check's stop line) and `verify-adult-aims` (the released weight and shape aims, adults only, through the real arc set-up); `verify-held-movements` v2, `verify-session-control` v5, `verify-aims` v5, `verify-p29-recap` v3, `verify-my-move-learn`, `verify-n1-wording` v2 and `verify-guides` v17 re-pointed (released and hidden, not loosened); one new file, `js/data/impact-shown.js`, in the precache. P-9d GAPS, GYM RECOVERY DAYS and WEEK ROTATIONS (v787, 12 Dec, with Graeme) added `verify-p9d-gaps` (the four new moves, the two ready-mades that use them, the three recovery days through Move to feel better › A recovery day, and Your week's five gym weeks); `verify-path-engine` v5 and `verify-your-week` v8 re-pointed, not loosened; two new files, `js/data/recovery-days.js` and `js/data/figures/batch-18.js`, in the precache. N6 WRAP (v786, midday 12 Dec) added `verify-native-shell` (the Android shell: on the web nothing changes; in the shell a countdown books its true end as a phone notification when the screen goes off and cancels it on return, pause or stop; exact alarms only when the phone allows them, its settings never opened; the shell copies the web app byte for byte and builds a debug app only, never signing or uploading) and one new file, `js/native-shell.js`, in the precache; the shell itself is `native/` and `.github/workflows/build-android.yml`. P-38 HOLDS (v785, 12 Dec, with Graeme) added `verify-holds` (the ten new holds, data/holds.js, Get stronger > Holds > How would you like to do them? through the real screens, Steady holds and Seated holds); `verify-figures` v5 and `verify-path-tags` v4 re-pointed to 33 movements and 23 programmes; three new files, `js/data/holds.js`, `js/data/exercises/hold_movements.js` and `js/data/figures/batch-17.js`, in the precache. HEALTH-CLAIMS (v784, 12 Dec, with Graeme) added `verify-session-claims` (no health claim in the walk, swim, run or cycle sessions; Walk's Nature walk opening and Swim's sore lower back note, driven through the real screens); no new files. N4i HOW-TO GUIDES, Progress (v783, midday 11 Dec): no new gate; `verify-guides` v16 walks G2 (am I getting anywhere) and G3 (show someone what I've done) on both tiers and G4 (working towards a date or an event) on the Plan, and proves their words from Progress's tabs and Your year, Share your progress, the arc's aims and Start a fresh arc (TEST 18); no new files. N4h HOW-TO GUIDES, Wellbeing (v782, overnight 11 Dec): no new gate; `verify-guides` v15 walks F4 (wind down before bed), F5 (a lift in the morning), F6 (a few quiet minutes), F7 (write down how I'm doing) and F8 (what is In Step) on both tiers, and F9 (move outside, mindfully) and F10 (does moving help how I feel) on the Plan, and proves their words from Move to feel better, Breathing, Wellbeing, In Step, Outside and Progress's Before and after (TEST 17); no new files. N4g HOW-TO GUIDES, Wellbeing, support first (v781, midday 10 Dec): no new gate; `verify-guides` v14 walks F1 (stressed or wound up), F2 (I feel low) and F3 (anxious, or my head's busy) on both tiers, reads F11 (I need to talk to someone), and proves their words from Move to feel better, Wellbeing, Breathing and Mindful awareness, the support lines drawn and never restated, the ⚕️ words word for word (TEST 16); no new files. N4f HOW-TO GUIDES, Time and energy (v780, overnight 10 Dec): no new gate; `verify-guides` v13 walks E1 (only 10 minutes) and E2 (I'm tired) on both tiers and E4 (an easier or harder day, the Plan), and proves their words from How long have you got?, Today's plan's Length and Something different today, Worn out, the check-in's energy words and Change today (TEST 15); no new files. N4e HOW-TO GUIDES, Your body (v779, midday 9 Dec): no new gate; `verify-guides` v12 walks D2 (something hurts), D3 (stiff or tight, the Plan), D5 (can't get down to the floor) and D6 (a sore area that's better now), D2, D5 and D6 on both tiers, reads D4 (coming back after time off), and proves their words from Sore areas, What your body can do, Stretch and the return question, the ⚕️ words word for word (TEST 14); no new files. N4d HOW-TO GUIDES, Your week (v778, overnight 9 Dec): no new gate; `verify-guides` v11 walks C5 (follow a fitness trend, by Get stronger and by Keep moving) and C6 (join a class), both the Plan's, and proves their words from the trends each door lists, the talk test, Your week, Classes, Not today and Before a class (TEST 13); no new files. N4c HOW-TO GUIDES, Your own exercises (v777, midday 8 Dec): no new gate; `verify-guides` v10 walks B6 (save a session I liked, the Plan) and B7 (log what I did, both tiers) and proves their words from the finish, Saved sessions and Log what I did (TEST 12); no new files. PHYSIO-JOURNEY (v776, 8 Dec, with Graeme): no new gate; `verify-guides` v9 walks B3, B4, C3, C4, G1 and drives a physio's plan through Add a plan, My exercises and Home (TEST 11); no new files. N4b HOW-TO GUIDES, Getting going (v775, overnight 8 Dec): no new gate; `verify-guides` v8 walks A5 to A7 (I don't like this exercise, Free and the Plan, Where do I find…?) on both tiers; no new files. N4a HOW-TO GUIDES, Settings (v774, midday 7 Dec): no new gate; `verify-guides` v7 walks the seven Settings guides H1 to H7 on both tiers; no new files. N3d TRIAL-RESTORE (v773, overnight 7 Dec) added `verify-trial-restore` (Restore from a file keeps this phone's Plan trial: a running trial still ends on its day, an ended one can't start again, the file's trial never comes across, Reset all data still clears it); no new files. N2 WORDING FIXES part 2 (v772, midday 5 Dec) added `verify-n2-wording` (error reports carry no link or typed words, driven through the page's own beforeSend with a physio link, a sign-in link and a broken Restore file; NHS 111 says choose the mental health option); no new files. N0c VOICE-CHOICE (v771, overnight 5 Dec) added `verify-voice-choice` (Turn on the coach's voice on getting started's first screen: the tap turns the voice on in the store and plays the line at once; again, off and quiet; untapped, nothing plays); no new files. N0b ONBOARD-VOICE (v770, midday 4 Dec) added `verify-onboard-voice` (getting started's 11 lines, each once on arrival with the voice on, nothing with it off, Pause the voice only while it plays, leaving stops it) and two new files, `js/screen-voice.js` and `js/data/onboard-voice.js`, in the precache. N0 TIMER-CLOCK (v769, overnight 4 Dec) added `verify-timer-clock` (every session timer, through its real start path: true time after a frozen page, true to the second with late ticks, pause keeps the seconds left) and one new file, `js/session-clock.js`, in the precache. N1 WORDING FIXES part 1 (v768, overnight 3 Dec) added `verify-n1-wording` (no beta, thirty days or five percent promise; the privacy summary; noreferrer on every new-tab link). P-31 (14 Nov) added `verify-p31-change-today`; P-32 (15 Nov) added `verify-p32-stretch-stiffness`; P-33 (15 Nov) added `verify-p33-plan-share`; P-25 (15 Nov) added `verify-guides` (it walks every guide through the real screens); P-36 (16 Nov) added `verify-p36-my-list` (My exercises' list-first player, the timer at the top, the chime); P-9d (c) (19 Nov) added `verify-ready-sessions` (the 24 ready-made sessions and their route); P-39 S1 (23 Nov) added `verify-my-move-schema` (Making my Move's stored record); P-39 S2 (23 Nov) added `verify-my-move-screens` (its four screens, driven through the real view); P-39 S3 (23 Nov) added `verify-my-move-home` (the Plan's Home on good and hard days); P-39 S4 (23 Nov) added `verify-my-move-learn` (what matters most leads the arc's aims; suggestions from use); P-39 S5 (23 Nov) added `verify-my-move-close` (Start your Plan on Home, the Settings row, Help guide A3); P-39 S6 (23 Nov) added `verify-my-move-quiet` (Home asks when it matters; nothing standing); OWN-DONE-TODAY (23 Nov) added `verify-own-today` (My exercises' ticks are today's only; own exercises named in Progress); P-44 S1 (23 Nov) added `verify-plan-link` (the physio link: ownPrevious and the link's codec, rules and changes); P-45 (24 Nov) added `verify-live-link` (the live link, switched off until the relay is set up; `tools/pg-relay-check.mjs` runs `docs/relay/relay.sql` in PGlite, outside the loop); P-44 S4 (24 Nov) added `verify-physio-back` (the link sent back: What your physio or trainer changed, Put back my old list); P-44 S2 and S3 (23 Nov) added `verify-physio-link` (Send a link to change, and the website's edit-plan page, end to end; it reads `../website`). W7-2 (24 Nov) added `verify-w7-warmup` (a warm-up for someone with no ability limit stands; seated warm-ups kept for anyone who needs a chair). P-46 S1 (24 Nov) added `verify-p46-schema` (onboarding.flow, askLater, and a short start with no activity level built as light). P-46 S2 (24 Nov) added `verify-p46-start` (the one-minute start through the real views); the old conversation's checks start part-way (`tools/part-way.mjs`); real browser `tools/chromium-start.mjs`. P-46 S3 (24 Nov) added `verify-p46-ask-later` (Home's one question, asked once, later, both tiers). P-46 S4 (24 Nov) added `verify-p46-free-home` (Free Home coach-led: the Today card, Something gentler, six ready-made sessions, Log what I did; Free routes that moved to the Plan open `on-the-plan`); `verify-path-free-unchanged` now holds the Plan's Home byte for byte against alongside-v740. P-46 S5 (24 Nov) added `verify-p46-player` (one screen per move on both tiers; Swap, Do later and What's left on Free; a 12-move session in 24 taps; the sore line, safety note and halfway check kept). P-46 S6 (24 Nov): no new gate; `tools/chromium-word-budget.mjs` v2 holds 15 words before the first button on every screen (run after any change to words), and `tools/p46-words.mjs` lists the approved word changes for the byte-for-byte Free checks. P-46 S7 (25 Nov): Help guide A4, glossary v15; P-46 complete. Wave 8 fixes (25 Nov): the first session's length and sentence, Done today's name; then `verify-p46-health-reask` (2.12, Graeme's decision: the short ask again at a session door). Then Wave 8's smaller fixes (v747): its clearer last line, one way out of Free's player, no house on the consent screens, 3 of 4 on one line, A walk or a run on Free. P-46 S4b TIDY (v748): the Free-only code no one reaches is gone from the session builder, the Library, Classes and Mobility & Conditioning (Free is sent to `on-the-plan`); thirteen gates that drew those pages on Free now check the route and that no tier check is left. 11a and 11b (v749) added `verify-back-fixes` (Free's check-in heading and way back; Your arc's Back goes where you came from). P-29 (v750) added `verify-p29-recap` (In Step's Last time: the approved recap words read from BNH-Files, lastCarryAt, when in words, the voice script). P-41 S1 (v751) added `verify-p41-schema` (which version suits an age, consent.ageGroup; the young versions closed). S2 (v752) added `verify-p41-rules` (the seven ways the 16-17 version differs, from `js/data/age-version.js`). S3 (v753) added `verify-p41-moveup` (moving up at 18 by itself, said once). S4 (v754) added `verify-p41-words` (the 16-17 words, read from the approved document). S5 (v755) added `verify-p41-close` (the developer panel's age switch; 16-17 still closed). P-37 S1 (v758) added `verify-p37-turns` (Take turns or Choose the days for Mornings and Evenings lists). P-37 S2 (v759) added `verify-p37-sets` (the coach's fresh morning and evening sets, Keep this) and one new file, `js/data/day-sets.js`, in the precache. P-37 S3 (v760) added `verify-p37-week` (Your week's lines and Every day, as well). P-42 S1 (v761) added `verify-p42-adult` (In Step's Part 5 for adults), which reads the approved words through `tools/p42-words.mjs` (a reader, not a gate). P-42 S2 (v762) added `verify-p42-young` (In Step for 14-17, behind the closed gate) and two new files, `js/data/in-step-young.js` and `js/data/in-step-version.js`, in the precache. Row 17 Try the Plan S2 (v764) added `verify-trial-screens` (the trial's screens). Row 17 Try the Plan S1 (v763) added `verify-trial-rules` and two new files, `js/data/plan-trial.js` and `js/data/plan-trial-model.js`, in the precache. MHRA-WORDING (v767) added `verify-mhra-wording` (the app's words that leaned towards a medical purpose, W1 to W14; the weight line at 2 lb; no soreness kept with programme sessions). Row 13a email accounts S2 (v766) added `verify-accounts-screens` (the email step, Settings › Your account, the email's link, the developer demo) and two new files, `js/views/account-step.js` and `js/data/account-demo.js`, in the precache. Row 13a email accounts S1 (v765) added `verify-accounts-rules` (driven against a stand-in Supabase; switched off while `js/data/account-config.js` is empty) and four new files, `js/data/account.js`, `account-client.js`, `account-config.js` and `account-model.js`, in the precache. Run from a shallow clone without `../bnh-files` or the website, 12 fail before and after P-31 for that reason alone (they read the private repository, the website, or older versions from git history) |

🟢 **This table is now GATED.** `tools/verify-blueprint.mjs` compares every version above against the file that carries it and goes red on any drift, naming the row to change.

**It was written because this table went stale three times on 22 Aug alone** — and staleness here is worse than in an ordinary document, because §"Session Start" tells a new session to *stop and reconcile* when versions do not match. A stale table halts work over a discrepancy that exists only on paper. Three hand-fixes later, the fourth approach was to make drifting impossible.

⚠️ It asserts **agreement, not correctness**: it cannot tell whether the prose below is still true, only that the numbers are. The prose still needs a person.

🟢 **GATE-PATH closed 21 Aug.** v1 of this document claimed 75 green on a fresh clone. That was never true: 14 gates hardcoded `/home/claude/repo`, so a clone elsewhere went red — and if that directory existed from an earlier session they read **that** copy and reported green on code nobody was editing. A clean clone actually ran 63 pass, 14 fail.

All 49 affected files now resolve from `import.meta.url` — 14 for the repo path, 35 for jsdom. **Proven by reversal:** with `/home/claude/repo` removed entirely, a clone at another path runs 78 green; and breaking `store.js` in that local copy turns all 49 store-importing gates red.

⚠️ **Still true:** 5 source-text gates stayed green through that break, because `readFileSync` regexes do not care whether the module loads. That is the 43-of-78 problem in §8, not a path problem.


**Stack:** vanilla JS PWA, ES modules, localStorage (pre-Supabase), WCAG 2.2 AA throughout.

---

## 5. How to work — non-negotiable

### Session start
1. Read this document.
2. Read the master schedule from a **fresh clone** of BNH-Files.
3. Confirm live file versions against the schedule. Mismatch → stop and reconcile.
4. List every file you will touch. **Touch-once**: a file appears in one session only.
5. Any new or changed store field → `store.js` **and** `Schema.md` **before** any code reads it.

### Session close
1. Full suite green, from a fresh clone.
2. `sw.js` **last, alone, in its own commit**, with a cache bump. **Then run `node tools/sw-hashes.mjs`** (SW-INCREMENTAL, 05 Oct 2026): it writes each shell file's content hash into `sw.js`, so a phone's update copies unchanged files from its own cache and downloads only what changed. `verify-sw-hashes` fails if a hash is missing or stale; a stale one would keep an old file on phones.
3. Update the master schedule in BNH-Files, archive the old version to `Past MS/`, and push BNH-Files.
4. Verify with a second fresh clone.

### File discipline
- Every file carries `DD Mon YYYY vN`. **Check today's actual date.** Do not copy the date from a prior version or from the conversation — that error was made on 20 Aug and cost a filename.
- Human-readable JS strings use **double quotes**; no apostrophes inside single-quoted strings.
- Python `str.replace` with `assert text.count(old) == 1` before every substitution. It has caught real ambiguity.

### Large text (D-12, 06 Oct 2026)
- The text-size setting is applied **once**, by the `--text-*` tokens; the page root is 100% (`reset.css`). Do not multiply the root by `--user-text-scale` again: that drew 1.45 at 2.1x and pushed screens off the phone.
- A screen's root that centres itself with `margin: 0 auto; max-width` also needs `width: 100%`, or it sizes to its widest content.
- **After any layout change, run `node tools/chromium-text-fit.mjs`** (needs Chromium; not in the verify loop): every screen, both tiers, text 1 / 1.45 / 2, nothing wider than the phone and no word split across lines.

### Sharing progress (D-11, 06 Oct 2026)
- `js/data/progress-report.js` is the one place that turns the log into what a person shares (report, text, CSV, the picture's words). It is the only display reader of `entry.feel` (as `afterwards`), and it never reads a note, `moodAfter`, `painChange`, the journal or weight. Check-in answers only when the person switches them on **and** the health consent covers them. `tools/verify-progress-share.mjs` scans every output for planted secrets.
- `js/data/share-images.js` draws the picture and the certificate with the real logos in `assets/images/brand/`. Brand rule: words and numbers in front on plain ground; nothing behind or across text; shapes only in their own zones; clear space round every logo.
- Each finished session records where it was done (`entry.place`: home, gym or outside, or null), set by `store._placeOf()`.

### Verification — read this twice
- **`node --check` DOES NOT VALIDATE ES MODULES.** It parses `.js` as a script and will pass a file that throws on load. Use `cp file /tmp/x.mjs && node --check /tmp/x.mjs`.
- **A backtick inside a comment inside a template literal closes the template.** Learned twice in ten minutes.
- **Source-text gates pass while behaviour is broken.** This happened **five times on 20 Aug alone**, most severely in BIAS-3. Gates that matter must **execute**.
- **A gate is not proven until its reversal has been confirmed to fail.** Two of nine reversals were not caught on first writing, and one assertion passed for the wrong reason.
- **Touch-once:** bugs found outside scope are logged, not fixed, unless asked.
- **"Code complete" and "confirmed working on device" are different bars.**

---

## 6. The product — what decides arguments

### The boundary

> **Free is today. The Plan is the arc.**

Graeme's anecdote, and it settles most questions. A Tuesday-night drop-in at his daughter's athletics club gets a real coach, real direction, and on a second visit *"same as last time, or something different?"* What he never gets is somebody holding the arc. His daughter's coach holds her history, her injuries, her goals, and the hard conversations. **Two coaching relationships, neither lesser.**

**Free** — choosing what you do today (self-direction is an **accessibility feature**), a real session adapted to today, recognition between sessions, every safety feature permanently, fourteen days of record, personal bests, data export.

**The Plan** — you name a destination and the coach builds the road; it carries the hard truths; sessions follow on; progress that reads rather than records; impact credits.

**Free has goals. The Plan has targets.** A goal is a direction; a target is a destination with a date.

### Absolute constraints

- **NEVER STREAKS. EVER.** Not a preference. No consecutive counting, no chain, no calendar grid, no run of any length, any tier, any copy, forever.
- **Journal Privacy Rule:** no signal detection on journal content. Ever. No exceptions.
- **Safety is never paywalled.** Care mode, condition-aware exclusion, red-flag escalation, prescribed clinical work.
- **P4:** the coach displays but never interprets. Points at what it noticed; attaches no verdict.
- **Coach voice is nurturing only**, permanently. No picker, no alternatives.
- **Billing never speaks in coach voice.** That is the P2 helper layer.
- **No comparison to other people, anywhere.**

### Principles that decide edge cases

- Behaviour is communication. Variability is information. Curiosity before judgement.
- The kerb-cut principle: design for the most marginalised, benefit everyone.
- "Validates and forwards" — the coach contextualises and opens; never mirrors, never prescribes.
- **A decision that lives only in a conversation has not been taken.** It must reach the repository.
- Free must be **complete in itself and limited in horizon**. Never degraded to create pressure.

---

## 7. Pricing — closed, do not re-litigate

| | |
|---|---|
| Monthly | **£7.99** |
| Annual | **£59.99** from launch (1 Jan 2027) |
| Beta annual | **£44.99**, December 2026, beta cohort only, **locked forever**. Stripe coupon — **never in app code** |
| Trial | **30 days**, card at the **upgrade** point (not app signup), no charge until day 30 |
| Refund | Voluntary **14 days from first payment** — Graeme's policy, granted |
| Rate rises | **Never, for anyone** |

Truth lives in `js/data/pricing.js`. `verify-price.mjs` enforces it.

🔴 **Never write "over double the statutory cancellation period."** CCR cooling-off may run from contract formation and expire on day 14, **inside** the trial. Open with Natalie.

**Break-even:** ~£1,974 startup, ~£802/year running. **64 beta users at £44.99 clears year one.** 19 covers running costs.

🟠 The pricing model (20 Jun v2) has **superseded figures, a one-stage funnel that no longer matches reality, and says "Ltd"**. Do not quote its projections until rerun.

---

## 8. Build order — what to do next

| | Task | State |
|---|---|---|
| **1** | **HMRC sole trader registration** | 🔴 **Graeme's.** Blocks bank account → Stripe → all revenue |
| **2** | **Send the finished physio/clinical pack** | 🔴 Graeme's. It is finished and unsent |
| **3** | **Confirm org outreach categories** | 🔴 Graeme's. Year 1 revenue is org referrals, not freemium |
| **4** | **R1-b — the hard conversation's surface** | 🟡 **R1-a shipped 21 Aug** (detection, dark). R1-b is the three options in `my-programme.js`. Authority: `alongside_r1_r2_amendment_21aug2026_v1.md` |
| **5** | **P-1 + P-3 — load progression with reversal** | 🔵 The Plan cannot deliver its own promise without it |
| **6** | **R2-a — targets become Plan-only** | 🟡 Boundary correction, decided 21 Aug. **Decide before October** — after that it takes something back. R2-b (the demonstration) still needs discovery |
| **7** | Gear change | 🔵 After the above |

**R1-a shipped 21 Aug 2026.** `js/data/goal-review.js` — pure, zero imports — now holds detection, suppression and the trailing rate, with 82 executing checks across `verify-hard1.mjs` and `verify-hard1-store.mjs` and 22 confirmed reversals. **Nothing reads it yet.** `strategicGoal.targetSetAt` is written by nothing until R2-a. Both are deliberate one-session orphans, tracked by the gates.

⚠️ **Read `alongside_r1_r2_amendment_21aug2026_v1.md` before touching R1 or R2.** The 18 Aug spec was wrong in eleven places, all found by opening the files it named. Two changed the product: **weight-based targets are excluded from R1 entirely**, and **a dated target can only be recorded on the Plan.**

**Success for R1-b:** three options always present with "leave it where it is" a real unnagged choice, free never sees it, no banned vocabulary in any branch — and the target display tier-gated in the same visit, because `my-programme.js` gets touched once.

---

## 9. Known open faults

| Fault | Note |
|---|---|
| **Progression does not exist** | For any tier. `session-builder.js` builds week 10 like week 1 |
| **43 of 77 gates are source-text only** | They cannot tell live code from dead. **QUICK-BUILD, 08 Sep, is the worst case yet recorded:** `verify-quickbuild` v1 was green while the screen it names had never rendered for anybody, because every assertion about the builder was a `readFileSync` regex |
| 🔴 **70 of 124 gates fail from any cwd but the repo root** | **Measured 08 Sep, not estimated.** `GATE-PATH` (21 Aug) closed the *clone path* problem -- hardcoded `/home/claude/repo`, now resolved from `import.meta.url`. It did NOT close **cwd** dependence: 53 gates still call `readFileSync("js/...")`, which resolves against `process.cwd()`. `cd` into the clone and all 124 are green; run them by full path from anywhere else and 70 go red. **Not a live fault** -- every session so far has run them from the repo root -- **but the trap it sets is the expensive one:** a session that runs the suite from `/home/claude` sees 70 red and reasonably concludes the app is broken. `verify-quickbuild`, `verify-equipment-sweep`, `verify-progress-shapes` and `verify-twoengine` are fixed; the other 49 are a scoped task |
| ~~14 gates hardcode the clone path~~ | **Closed 21 Aug (GATE-PATH).** |
| ~~1 module does not link~~ | **Closed 22 Aug (CHOOSER-1).** `verify-link.mjs` now reports 0 known-broken and guards the class permanently |
| **Source text can contradict runtime** | `goals.js` declares `hasTarget`/`targetType`; the `flatMap` that builds the export drops them. Grep confirms the opposite of the truth. **Execute** |
| **A gate can pass against defaults** | `verify-hard1-store` first wrote to the wrong localStorage key and every assertion passed, having never loaded its own fixture. Put a positive control first |
| 33 gates hardcode `/home/claude/node_modules/jsdom` | "Green on fresh clone" is only true where jsdom exists there |
| `auth.js` `initPaywallListener()` | Calls bare `router.navigate()`; works only via `window.router` |
| Dead CSS: `.progress-export--locked` | Renderer removed 20 Aug |
| `verify-price.mjs` banner excuse | A document that *discusses* the banner exempts itself, silently |
| Orphan fields | `goalHasTarget`, `targetType`, `chaptersDone.measuredLevelAtEnd`, `exerciseFeedback` — written or declared, read by nobody |
| ~~`checkin.js` orphan exports~~ | **Closed 01 Oct (BUNDLE-TRUE).** Deleted with the retired feeling-word list |
| Changelog stale since March | Resume or retire — decision needed |
| ✅ ~~**11 screens have no heading element at all**~~ | **CLOSED 08 Sep, A11Y-HEADER.** All 42 sites across 11 views are real headings; `verify-headings` mounts each one and asserts the OUTLINE, not merely that a heading exists |
| 🟡 **Quick build never passes through the zones step** | A quick build whose coach-chosen type is `stretch` leaves `selectedZones` empty, because the scaffold does not ask and the location step's zones branch is bypassed by the return leg. **Newly reachable on 08 Sep** — the scaffold had never rendered before then, so nothing regressed |

**The orphan pattern is systematic**, not incidental: fields get written for a feature that is then deferred, and nothing tracks the orphan. **Before building anything, grep for whether it already exists.** On 20 Aug three specs were written against files that had not been opened — one described as unbuilt had shipped eight days earlier.

---

## 10. The narratives — use these, they are the product

### The track (settles tier arguments)

Graeme turns up at his daughter's athletics club on a Tuesday. The coach asks what he wants to do and gives him a real session — properly judged, worth having. He comes back and the coach says *"same as last time, or something different?"* Warm, real coaching, **no arc**. His daughter's coach holds her history, her injuries, her goals, and the hard conversations about moving a date. **Neither is lesser.**

### The injury (what the Plan is for)

*Illustrative. R1-a's detection exists as of 21 Aug; the surface below is R1-b and does not.*

> **March.** I told the coach I wanted to walk up a local hill again by September without stopping. It didn't say *great goal*. It asked what walking had felt like before, and whether anything hurt. I mentioned an old knee problem. It wrote it down.
>
> Through spring the sessions came with reasons attached. *Legs today, because Saturday was long and you said your calves were tight — so this is lighter than it looks.* Some weeks three sessions, some weeks one. It never mentioned that.
>
> **Then I went over on my ankle.**
>
> I logged it. The coach didn't tell me to rest and disappear. It asked what I could still do and built around it — upper body, seated work, things I'd never have chosen.
>
> A few weeks later it said the thing I was avoiding: *You set September. On where we are now, September asks more of that ankle than it can give. We can move it to spring, walk it instead of run it, or leave it and see. Your call.*
>
> I moved it. It didn't congratulate me for being sensible. It rebuilt the road.
>
> **Autumn.** At the end of a chapter: *When we started this you were asking me what you could still do. Lately you've been telling me. That's a different question.*
>
> That's the bit I'd pay for. Not the sessions. Something paying attention across nine months, and telling me the truth in the middle of it.

### The refusals — the marketing asset

**No streaks. No shame. No comparison. No before-and-after photos.** Features are not shareable. Refusals are. *"The fitness app that will never show you a streak"* is a sentence a journalist runs and a link worker repeats.

---

## 11. Working with Graeme

- **Delegates implementation entirely.** Makes product and philosophy calls when framed cleanly.
- **One decision at a time.** Bullet points. ADHD-friendly.
- **Corrects framing when it's wrong** — and is usually right. Take the correction seriously and check it in code before agreeing or disagreeing.
- **Expects professionals to receive something finished** needing validation, not crafting.
- **Wants honesty over reassurance.** Report your own errors plainly. Five were reported on 20 Aug and every one improved the work.
- **Do not flatter.** If a proposal is commercially wrong, say so with evidence — the difficulty-line proposal was rejected on library data, not on principle.

**Key people:** Alex (Somerset Innovation Hub, advisor) · Natalie (solicitor, holds the CCR question) · Dr Claire Plumbly (burnout researcher) · Alfie (BANDS CIC). Sarah Brady is an **informal adviser only** — not a safeguarding reviewer, not legal sign-off.

---

*Build New Habits · Alongside: Move · Cold Start Blueprint · 20 Aug 2026 v1*
