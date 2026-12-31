/**
 * sw.js - Alongside Service Worker
 *
 * 31 Dec 2026 v806
 *
 * v806 - Graeme, 31 Dec: GUIDE-THE-MOVE (the Plan, with the coach's voice on; Free unchanged). The coach talks you through an exercise: the set-up, then between sets, then when it's done, in the coach's sessions and My exercises. First seven exercises. New files: js/move-voice.js, js/data/move-voice.js.
 *
 * 27 Dec 2026 v805
 *
 * v805 - Graeme, 27 Dec: MANY-A-DAY (the Plan; Free unchanged). A day in Your week holds several sessions, in order (up to six): Home shows the next one and the rest under Also today; Which days? gives a day to any number of lists, has Every day, and starts from the days the plan said; a walk can be put on a day. "Wed" stays on one line. No new files.
 *
 * 22 Dec 2026 v804
 *
 * v804 - Graeme, 22 Dec: MSG-LIVE, inside the Android app messages come from the live website, so they arrive without an app update (messages.js v6). The web app is unchanged. No new files.
 *
 * 21 Dec 2026 v803
 *
 * v803 - Graeme, 21 Dec, testing on his phone. SCREEN-TOP (both tiers): every new screen opens at the top, the steps inside Settings, Your week, practices, classes and sessions too. COUNTDOWN: the wait for another code counts down on screen. START-BACK (the Plan): Start your Plan says what to do with it, and if closed before it is finished Home keeps Finish setting up your Plan. NEW FILE precached: js/screen-top.js.
 *
 * 21 Dec 2026 v802
 *
 * v802 - Graeme, 21 Dec: the Messages card's dot moves to the right, before the arrow (settings.js v94, settings.css v21). No new files.
 *
 * 21 Dec 2026 v801
 *
 * v801 - Graeme, 21 Dec, on his phone: MSG-DOT, the unread dot on the Messages card in Settings (settings.js v93, settings.css v20). Also STATUS-BAR in the Android shell only (native/), which leaves the web page unchanged. No new files.
 *
 * 21 Dec 2026 v800
 *
 * v800 - Graeme, 21 Dec: the Android app id is now uk.co.buildnewhabits.alongside.move, so each Alongside app can have its own. Changed before any Google Play upload; nothing on screen changes. No new files.
 *
 * 19 Dec 2026 v799
 *
 * v799 - Graeme, 19 Dec: once accounts are on, the privacy words list what the account keeps, one a line, and say it never keeps card or bank details. Accounts are off, so nothing on screen changes yet. No new files.
 *
 * 18 Dec 2026 v798
 *
 * v798 - N13 fix: on What your physio or trainer changed, a suggested arc's name no longer overlaps What feeds it. No new files.
 *
 * 18 Dec 2026 v797
 *
 * v797 - N13 (Graeme, 18 Dec): a physio or trainer can suggest an arc through the link they send back; you see it after their changes and choose Take it (a fresh arc, week 1), Change it first or Leave it. Send a link to change gains Your arc (off unless ticked). Your arc says who suggested it. One new file in the precache: js/data/arc-suggest.js.
 *
 * 18 Dec 2026 v796
 *
 * v796 - N12 (Graeme, 18 Dec: "Like the mock up"): after adding a plan with 2 or more lists, Choose their days puts them on days in Your week in one place, saying what a planned day it replaces; Your week then says what went where. No new files.
 *
 * 18 Dec 2026 v795
 *
 * v795 - N14 SAFETY-SIGNPOST (Graeme, 18 Dec): the safety questions give one stop for everyone, whatever the answer: get checked, Call NHS 111 and Call 999, and the emergency line. No new files.
 *
 * 17 Dec 2026 v794
 *
 * v794 - N10 and N11 (Graeme, 17 Dec): My exercises' player counts intervals ("30s hard, 60s easy, repeat": the part and its time left, a chime and a buzz at each change); a day in Your week can hold a list of My exercises as well, and Home shows it that day. One new file in the precache: js/data/intervals.js.
 *
 * 17 Dec 2026 v793
 *
 * v793 - N9's answers (Graeme, 17 Dec): on a Quite sore day, My exercises says which of your own moves work that area, gently ("go by how it feels"); without the yes to health answers, the line about a plan's notes comes first on Here's what I read. No new files.
 *
 * 17 Dec 2026 v792
 *
 * v792 - N9 PHYSIO-WALK (Graeme, 16 Dec, after his own walkthrough with a physio's plan): a session at home never uses gym kit (with no home kit it's bodyweight, and one line says where to add what's at home); Start your Plan asks for your physio's lists before your week; on the Plan, My exercises puts Add a plan you already have first; a pasted plan's parts are called lists; a list done every day goes On Home, and the app now says so; with accounts on (still off), the privacy words say what the account keeps. No new files.
 *
 * 15 Dec 2026 v791
 *
 * v791 - N8 GIFT-PLAN (Graeme, 15 Dec: a free Plan on the account, for good): an account Graeme marks in Supabase gets the Plan with no card, no code and nothing renewing; Settings and the Plan's pages say "Your Plan is a gift from Build New Habits." Switched off with accounts: nothing on screen changes. No new files.
 *
 * 14 Dec 2026 v790
 *
 * v790 - N7d PAY-BUTTON (Graeme, 14 Dec: Google Play only for launch): Keep the Plan with Pay with Google Play, in the Android app, switched off. Nothing on screen changes until payments are switched on: Keep the Plan still says Not open yet. One new file in the precache: js/data/pay-words.js.
 *
 * 14 Dec 2026 v789
 *
 * v789 - N7b PLAY-BILLING (overnight queue; row 14, route B): Google Play billing in the Android shell, switched off. Nothing on screen changes: no pay button anywhere until Graeme switches payments on. A paid Plan stays on through a trial's end, the account's check and deleting the account. Four new files in the precache: js/data/play-billing.js, js/data/payments-config.js, js/data/plan-payment-model.js, js/data/pay-buttons.js.
 *
 * 13 Dec 2026 v788
 *
 * v788 - With Graeme, 13 Dec: Your impact is hidden until voting is live; the ten trend movements, the two weight and shape aims (adults only) and In Step Part 4's recaps are released after an independent check; Quite sore now leaves out the harder moves for that area, and the halfway check says when to stop and get it checked; the treadmill run clips its safety cord first. One new file in the precache: js/data/impact-shown.js.
 *
 * 12 Dec 2026 v787
 *
 * v787 - P-9d GAPS, GYM RECOVERY DAYS and WEEK ROTATIONS (Graeme, 12 Dec): four new moves (Bodyweight Squat, Walking in the Pool, Ski Erg, Steady, Treadmill Run, Steady), used in two ready-made sessions; Move to feel better gains A recovery day (Stretch in the gym, Easy swim, Pool or hydro pool); Your week gains five gym weeks by how many days you go. Two new files in the precache: js/data/recovery-days.js, js/data/figures/batch-18.js.
 *
 * 12 Dec 2026 v786
 *
 * v786 - N6 WRAP (overnight queue, midday run; Graeme, 3 Dec): the Android shell (native/, built as a debug app by GitHub Actions). Inside it, a running countdown books a phone notification for its true end when the screen goes off, so the end still sounds and buzzes; on the web nothing changes. One new file in the precache: js/native-shell.js.
 *
 * 12 Dec 2026 v785
 *
 * v785 - P-38 HOLDS (Graeme, 12 Dec): Get stronger > Holds, with four ways to do them (sitting, lying, standing with a wall or chair, standing or on the floor), ten new holds, and Steady holds (Grounded) and Seated holds (Worn out). Three new files in the precache: js/data/holds.js, js/data/exercises/hold_movements.js, js/data/figures/batch-17.js.
 *
 * 12 Dec 2026 v784
 *
 * v784 - HEALTH-CLAIMS (Graeme, 12 Dec): the Nature walk's opening and the swim's sore lower back note lose their health claims (blood pressure, cortisol, decompressing the spine). No new files.
 *
 * 11 Dec 2026 v783
 *
 * v783 - N4i HOW-TO GUIDES, Progress (overnight queue, item N4): three How do I…? guides in Your progress and your arc (am I getting anywhere; show someone what I've done; working towards a date or an event). Nothing else on screen changes. No new files.
 *
 * 11 Dec 2026 v782
 *
 * v782 - N4h HOW-TO GUIDES, Wellbeing (overnight queue, item N4): seven How do I…? guides in How you feel (wind down before bed; a lift in the morning; a few quiet minutes; write down how I'm doing; what is In Step; move outside, mindfully; does moving help how I feel), and Breathing opens on its types again after leaving a type's lengths. No new files.
 *
 * 10 Dec 2026 v781
 *
 * v781 - N4g HOW-TO GUIDES, Wellbeing, support first (overnight queue, item N4): four How do I…? guides in a new group, How you feel (I need to talk to someone; I feel low; I feel stressed or wound up; I feel anxious, or my head's busy), each with the support lines. No new files.
 *
 * 10 Dec 2026 v780
 *
 * v780 - N4f HOW-TO GUIDES, Time and energy (overnight queue, item N4): three How do I…? guides (I've only got 10 minutes; I'm tired; an easier or harder day, the Plan). No new files.
 *
 * 09 Dec 2026 v779
 *
 * v779 - N4e HOW-TO GUIDES, Your body (overnight queue, item N4): five How do I…? guides (something hurts; stiff or tight, the Plan; coming back after time off; can't get down to the floor; a sore area that's better now). No new files.
 *
 * 09 Dec 2026 v778
 *
 * v778 - N4d HOW-TO GUIDES, Your week (overnight queue, item N4): two How do I…? guides, the Plan's (I want to follow a fitness trend; I want to join a class). No new files.
 *
 * 08 Dec 2026 v777
 *
 * v777 - N4c HOW-TO GUIDES, Your own exercises (overnight queue, item N4): two How do I…? guides (I want to save a session I liked, the Plan; I just want to log what I did, both tiers). No new files.
 *
 * 08 Dec 2026 v776
 *
 * v776 - PHYSIO-JOURNEY (Graeme, 8 Dec, ahead of the queue): a physio's plan added without being told how. Six new How do I…? guides, B1's words, Morning and Evening lists read as two, and a Free Plan guide says how to try the Plan. No new files.
 *
 * 08 Dec 2026 v775
 *
 * v775 - N4b HOW-TO GUIDES, Getting going (overnight queue, item N4): three How do I…? guides on both tiers (I don't like this exercise; Free and the Plan; Where do I find…?). No new files.
 *
 * 07 Dec 2026 v774
 *
 * v774 - N4a HOW-TO GUIDES, Settings (overnight queue, item N4): seven How do I…? guides walked in Settings on both tiers (text and calm, the coach's voice, your kit, how much sessions change, a new phone, delete, your information). No new files.
 *
 * 07 Dec 2026 v773
 *
 * v773 - N3d TRIAL-RESTORE (overnight queue; found 6 Dec by N3a's check): Restore from a file keeps this phone's Plan trial, so a running trial still ends on its day and an ended one can't start again. No new files.
 *
 * 05 Dec 2026 v772
 *
 * v772 - N2 WORDING FIXES part 2 (overnight queue; go-to-market v2 step 13, items 7 and 10): error reports carry no link or typed words; NHS 111, call 111 and choose the mental health option. No new files.
 *
 * 05 Dec 2026 v771
 *
 * v771 - N0c VOICE-CHOICE (overnight queue; Graeme, 4 Dec): Turn on the coach's voice, on getting started's first screen. No new files.
 *
 * 04 Dec 2026 v770
 *
 * v770 - N0b ONBOARD-VOICE (overnight queue; Graeme, 3 Dec): getting started speaks, with the coach's voice on: each screen its own line, once on arrival. New files: js/screen-voice.js, js/data/onboard-voice.js.
 *
 * 04 Dec 2026 v769
 *
 * v769 - N0 TIMER-CLOCK (overnight queue; Graeme, 3 Dec): every session timer keeps true time, in the background too, and pause keeps the seconds left. New file: js/session-clock.js.
 *
 * 03 Dec 2026 v768
 *
 * v768 - N1 WORDING FIXES, part 1 (overnight queue; Graeme's "yes, before testers", 2 Dec): no "Free during the beta", thirty days or five percent promise (upgrade page, Settings, tier table, Your impact); the privacy summary without sleep or "anything can be changed"; rel="noopener noreferrer" on three outside links. No new files.
 *
 * 29 Nov 2026 v767
 *
 * v767 - MHRA-WORDING: the app's words that leaned towards a medical purpose (W1 to W14 in the intended purpose statement, BNH-Files 29 Nov 2026 v2): the scope sentence, area names as places, Sore areas, feedback after Stretch for stiffness, You tend to feel better after, no outcome lines, the weight line at 2 lb a week, no soreness kept with programme sessions (Schema v1.146), no condition names as search words. No new files.
 *
 * v766 - Row 13a email accounts S2: the email step and Settings › Your account (switched off until set up). New files: js/views/account-step.js, js/data/account-demo.js.
 *
 * v765 - Row 13a email accounts S1: the account's record and rules, switched off. New files: js/data/account.js, js/data/account-client.js, js/data/account-config.js, js/data/account-model.js.
 *
 * v764 - Row 17 Try the Plan S2: the trial's screens (the finish's offer, Upgrade, Your plan, Home's notice, Free Home's line). No new files.
 *
 * v763 - Row 17 Try the Plan S1: the trial's record and rules. New files: js/data/plan-trial.js, js/data/plan-trial-model.js.
 *
 * v762 - P-42 S2. In Step for 14-17 (closed to real people) and the 14-15 developer switch. New files: js/data/in-step-young.js, js/data/in-step-version.js.
 *
 * v761 - P-42 S1. In Step's Part 5 for adults, The world on your phone. No new files.
 *
 * v760 - P-37 S3. Your week shows the morning and evening lists; a day's button named by its own words. No new files.
 *
 * v759 - P-37 S2. The coach's fresh morning and evening sets (Home's Little and often), Keep this. New file: js/data/day-sets.js.
 *
 * v758 - P-37 S1. Mornings and Evenings lists take turns (one each morning, the next when it's done) or have their own days; My exercises asks which. No new files.
 *
 * v757 - P-25: today.js's unreached Plan Home cards removed (archived). Nothing on screen changes. No new files.
 *
 * v756 - WB-NAMES. Wellbeing's four practice tiles are named by their own words for screen readers (WCAG 2.5.3). No new files.
 *
 * v755 - P-41 S5. The developer panel can switch the age version, to try the 16-17 version on a phone before it opens. Still closed. No new files.
 *
 * v754 - P-41 S4. The 16-17 version's words (approved 26 Nov): a welcome once, the health answers line, what the app keeps at 16 and 17, and the age line and under-16 screen for when it opens. Still closed. No new files.
 *
 * v753 - P-41 S3. A 16-17 phone moves up to the adult version by itself the month they turn 18, and Home says so once. Still closed to new 16-17 year olds, so nothing changes for anyone yet. No new files.
 *
 * v752 - P-41 S2. How the 16-17 version differs, in one new file (js/data/age-version.js, precached): no weight, Childline first, the GP or physio line for knee and heel pain, two hard days a week, In Step coming soon, no messages, no buying. The version stays closed, so nothing changes for anyone yet.
 *
 * v751 - P-41 S1 (approved 25 Nov). The age question now works out which version of the app suits the age and keeps that (never the date); the 16-17 and 14-15 versions are closed until built, so nothing on screen changes. No new files.
 *
 * v750 - P-29 In Step's Last time (approved 19 Nov). Before an episode: when, which episode, what it was about and its Carry it, then Did you get to try it? with I tried it, I forgot and the episode's own third answer; voiced when the voice is on. Part 4's recaps wait for their read. No new files.
 *
 * v749 - 11a and 11b (held for the phone test's fixes; Graeme, 25 Nov). Free's check-in has a heading and a way back, as the Plan's does; Your arc's Back goes where you came from (Progress), not always Home. No new files.
 *
 * v748 - P-46 S4b TIDY. The Free-only code no one reaches is removed from the session builder, the Library, Classes and Mobility & Conditioning (Free is sent to Part of the Plan). Nobody sees a change. No new files.
 *
 * v747 - P-46 Wave 8 fixes (Graeme, 25 Nov). The ask again's last line says why: without the answers I won't know if something is sore or you're having a hard day, so please listen to your body. Free's player has one way out, Exit (the house sat on 1 of 7); no house on the consent screens; 3 of 4 on one line at the largest text; Free's ready-made sessions end with A walk or a run. No new files.
 *
 * v746 - P-46 Wave 8, persona 2.12 (Graeme's decision, 25 Nov). Someone who said no to health answers is asked again before a session on one short screen: a gentle routine without them, but it can't fit how they are on the day; that's fine, change it in Settings; if you go without, listen to your body. Yes, keep my answers, or Carry on without them. No new files.
 *
 * v745 - P-46 Wave 8 fixes (both tiers). The first session from Getting started keeps the card's promise: about 20 minutes, and Today's plan says Your first session: whole body, gentle (not You asked for strength, 30 minutes); Outside asks for outside. Free's Done today names the session. No new files.
 *
 * v744 - P-46 S7 CLOSE (both tiers). Help gains I want to change a move while I'm doing it (Swap, Do this one later, What's left, Skip, More about this move, If it hurts), and, on Free, Something gentler for a day not up to a full session. P-46 Free and first is complete. No new files.
 *
 * v743 - P-46 S6 WORDS (both tiers). About 15 words before the first button on every screen: Wellbeing, Log what I did, In Step, Breathing, Quiet, the morning session, Practices, My exercises, Privacy's lead-in, Making my Move, Plan your week, Share your plan, a physio's link, Classes, the programme page, the session builder say less, and mean the same. Nothing about safety changed. Saved sessions on Free opens the Plan page. No new files.
 *
 * v742 - P-46 S5 PLAYER (both tiers). One screen per move: the name, the dose, Swap, Do this one later and What's left (now on Free too), the figure and one cue line, then the sets and the main button. Why, Watch out, How and Easier or harder are folded under More about this move; a sore area's line stays on screen. The four steps are gone: a 12-move session in about 24 taps. No new files.
 *
 * v741 - P-46 S4 FREE HOME (Free; the Plan's Home unchanged). Free Home is the coach, today: How are you today? and Check in, then today's session; Something gentler; six ready-made sessions; Log what I did; Your exercises with a list; See what the Plan adds. Choosing any kind of session, Classes, the Library, the arc and the programme are the Plan's: a Free route to one opens a page that says so. NEW FILES precached: js/views/free-home.js, js/views/on-the-plan.js.
 *
 * v740 - P-46 S3 ASK LATER (both tiers). After the one-minute start, Home asks three things once, later: how active you've been (after a first session), what you want from it (Free, after three), how often a week (after a week). Never on a hard day; Not now is final. NEW FILE precached: js/data/ask-later.js.
 *
 * v739 - P-46 S2 GETTING STARTED (both tiers). After the age question and the agreements, someone new answers four short screens: your name; anything sore; where you move and what's easy; your first session (Today's plan, gentle). Anyone part-way through the old conversation carries on there. NEW FILES precached: js/views/onboarding/start.js, css/components/start.css.
 *
 * v738 - P-46 S1 SCHEMA (both tiers). onboarding.flow and askLater; a short start with no activity level is built gentle. Nothing changes on screen yet. New file: none.
 *
 * v737 - W7-1 and W7-2 (Wave 7). A first plan says "A balanced first session"; a warm-up for someone with no ability limit stands. No new files.
 *
 * v736 - OUT-LINK-ROBUST (the Plan). Send a link to change: one odd exercise never stops the link being made. No new files.
 *
 * 24 Nov 2026 v735
 *
 * v735 - SHARE-NOW (the Plan). Send a link to change: Share opens the phone's share sheet (the link is ready before the tap); if it can't, the link is copied and it says so. No new files.
 *
 * 24 Nov 2026 v734
 *
 * v734 - P-45 THE LIVE LINK (the Plan; switched off until the relay is set up, so nothing changes on screen yet). NEW FILES precached: js/data/live-link.js, js/data/live-check.js, js/data/relay-config.js.
 *
 * 24 Nov 2026 v733
 *
 * v733 - P-44 PHYSIO LINK S5 CLOSE (the Plan). Help guide B2, I want my physio or trainer to change my exercises. No new files.
 *
 * 24 Nov 2026 v732
 *
 * v732 - P-44 PHYSIO LINK S4 (the Plan; Free told it is the Plan's). The link sent back opens What your physio or trainer changed; Put back my old list in My exercises. NEW FILE precached: js/views/plan-link-back.js.
 *
 * 23 Nov 2026 v731
 *
 * v731 - P-44 PHYSIO LINK S2 (the Plan; Free unchanged). Share your plan › Send a link to change, with a QR code. NEW FILES precached: js/views/plan-link-send.js, js/data/qr.js.
 *
 * 23 Nov 2026 v730
 *
 * v730 - P-44 PHYSIO LINK S1 (nothing on screen yet). ownPrevious in the store; the link codec. NEW FILE precached: js/data/plan-link.js.
 *
 * 23 Nov 2026 v729
 *
 * v729 - OWN-DONE-TODAY and OWN-NAMES (both tiers). My exercises' ticks count for the day they were made; Progress names your own exercises. No new files.
 *
 * 23 Nov 2026 v728
 *
 * v728 - P-39 S6 QUIET HOME (the Plan; Free unchanged). It's a hard day and Change what Alongside is for leave Home; Home asks once when it matters (an in-between day; twelve weeks into an arc); It's a hard day in Change today. No new files.
 *
 * 23 Nov 2026 v727
 *
 * v727 - P-39 S5 CLOSE (the Plan; Free unchanged). Start your Plan under Today until closed; Settings › Your plan › Making my Move; Help guide A3. No new files.
 *
 * 23 Nov 2026 v726
 *
 * v726 - P-39 S4 (the Plan; Free unchanged). What matters most leads the arc's aims (Set what you're working towards under Today); Making my Move, opened again, offers one door used often to put on Home. No new files.
 *
 * 23 Nov 2026 v725
 *
 * v725 - P-39 S3 HOME (the Plan; Free unchanged). Home follows Making my Move: only the chosen doors on a good day, the hard-day choices on a hard day, It's a hard day and Change what Alongside is for under Today. store.js v126 (myMove.day). No new files.
 *
 * 23 Nov 2026 v724
 *
 * v724 - P-39 S2 SCREENS (the Plan; Free unchanged). Making my Move: What's it for? (eight purposes, Try it first, which matters most), On a good day, how much choice?, and On a hard day, what would help? (up to two; Rest alone), with a live preview of Home; every choice kept as made, so it resumes. Not yet reached from Home (S3). NEW FILES precached: js/views/my-move.js, js/data/my-move.js.
 *
 * 23 Nov 2026 v723
 *
 * v723 - P-39 S1 SCHEMA (the Plan; Free unchanged; nothing changes on screen). store.js v125 keeps Making my Move's record (myMove), made safe on every load. Schema v1.127.
 *
 * 19 Nov 2026 v722
 *
 * v722 - P-9d (c) (the Plan; Free unchanged). Ready-made sessions: in Get stronger and Keep moving, at Home or the Gym, How would you like it? gains Ready-made sessions, six for each door and place (Home: body weight only), the part you chose first. Each starts by warming you up and ends with an approved stretch routine; choose Shorter, As written or Longer, each with its minutes, then the plan screen as any programme (pictures, Swap, YouTube, the sore check, Make it mine) and the one player. Strength moves now keep their sets, reps and rest in the player and in Make it mine. NEW FILE precached: js/data/ready-sessions.js.
 * v721 - P-36 (both tiers). My exercises, rebuilt: each list opens on the list itself, every exercise with its picture and how much, about how long, and Start (Carry on if you have begun). Then one screen an exercise: the timer or the count at the top, Start the timer under it, then the picture, How, and Watch out folded beneath. When a timer ends: a soft chime, a longer buzz, a tick and "Time's up."; it never moves on by itself, and the button names what's next. "n of N · The list" shows what's done and what's left, and any one can be done next. Notes come at the end, then Finish. Settings › Display › Sound › Timer sound (on unless you turn it off; your phone's volume and silent switch still apply). NEW FILES: none.
 * v720 - P-25 fix (both tiers). "I've just opened the app" now starts from whatever Home leads with today: Let me choose for you, Today, from your week, or Start your list (on a day set in your week there was nothing to ring). The check-in on the way says "Answer the questions. The guide picks up after." and never counts as leaving the guide; already checked in, the guide carries on from the next screen. Make this smaller keeps its words at ordinary text sizes. NEW FILES: none.
 * v719 - P-25 (both tiers). Help: one button, top right, on every screen but a running session. It opens How do I…?: the guides for the screen you were on, search, the guides by what you want to do, and Still stuck? (an email address to copy and the support lines). Each guide says what you'll end up with and its steps, then Guide me through it: a ring on the real button and a box with the step, moving on as you tap; Back a step, Stop the guide, Make this smaller; tap something else and it says you've left the guide, with Carry on from here. It ends with Did that work?. Seven guides: starting, today's session, adding a plan from a physio or a sheet, setting days, a daily routine, missed days, and your arc. Nothing about using them is stored or sent. NEW FILES precached: js/guide.js, js/data/guides.js, js/views/help.js, css/components/help.css.
 * v718 - P-34 (the Plan; Free unchanged). Home is for what to do: Lately (how you felt before and after your sessions, and what seems to help) has moved off Home. The same reading is Before and after, now near the top of Progress, straight after the numbers for the days you are looking at. NEW FILES: none.
 * v717 - P-33 (the Plan; Free unchanged). Share your plan, on Progress: your arc and what works towards it, your week, your lists with amounts and what is on Home, and saved sessions, on one page for a physio or trainer, made on your phone as a PDF (Share… or Save as a file) or as text to copy. The text comes back in through Add a plan you already have, with its On Home choices; a name with a dash in it now matches. The journal, check-in answers and weight are never in it; the last 30 days, anything sore, notes and your name only if you switch them on. NEW FILES precached: js/data/plan-share.js, js/data/pdf-lite.js, js/views/plan-share.js.
 * v716 - P-32 (the Plan; Free unchanged). Stretch for stiffness: in Stretch, after the area, How does it feel today? (Fine, just a stretch, A little, Quite or Very stiff) and Anywhere in particular? (routines that work the spot say so and come first). Very stiff starts each routine with two minutes of gentle movement and shorter holds. It hurts sends you to the check-in, never to a stretch. Every Stretch routine says to ease into a gentle pull. After a stiff stretch, How do your … feel now?, and Put this on Home when it helped. Nothing new is stored. NEW FILE precached: js/data/stretch-stiffness.js.
 * v715 - P-31 (the Plan; Free unchanged). Little and often: in My exercises, each list has On Home (Not on Home, Any time, Mornings, Evenings); up to three show on Home under the Today card, one tap each, with "Done today" once a list is ticked and, on a sore day, which area a list works (its player still asks). Change today, a link under the Today card: Do it another day (each later day says whether it swaps or the session moves there), Catch up (on a day with no session, an earlier one this week not done; never a reminder), Little and often instead, Rest today and Something else. Every change is this week's only; Your week stays as planned, a session moves once, and Home says what changed with Undo beside it. Lately shows once today's session is done, or on a day without one. Undo never puts a session back on a day that has passed, and a session moved to a later day stays there if today becomes something else. store.js v124, Schema v1.125. NEW FILES precached: js/views/change-today.js, js/data/week-changes.js, js/data/little-and-often.js, js/data/sore-rule.js (one sore rule for the player and Home).
 * v714 - The coach's recordings: added while the app is open, they are now found when you open Guide me or come back to the app, without closing it first.
 * v713 - Safety on both tiers. With an area quite sore this morning, Free now gets the same halfway check as the Plan: "still okay?", carry on or stop and save. On the Plan, a programme now leaves out any movement your sore areas rule out today (as a kept session already did), and What I've adjusted says what was really left out, or that nothing was. NEW FILES: none.
 * v712 - The coach's recordings: the list of which recordings exist is read when the app opens and kept for offline use; each recording is kept in its newest version only, so a line recorded again reaches your phone. Nothing changes on screen until the recordings are added.
 * v711 - P-28 finished. On a low day In Step's offer says "This one's about you today." The old In Step's stored choices and counters are removed from your phone (nothing used them). With the coach's voice on, opening an episode fetches that part's recordings, so it plays offline. Both tiers, a fault fixed: leaving getting started before its next line arrived could throw an error. NEW FILES: none.
 * v710 - P-28 S6 (close). The coach's recordings, when they arrive, are kept on your phone after the first time each plays, in their own store, so a walk can be guided offline and an app update never downloads them again. They are never downloaded before you play one. A recording that isn't there yet is never an error: the words are on the screen.
 * v709 - P-28 S5. One light sentence about In Step where the Plan is chosen, and one where you set your arc. Nothing else changes. Also a check, not the app: v708's own fresh-clone check found one gate that had not been told Guide me was new; fixed here.
 * v708 - P-28 S4 (Guide me). On the Plan, Keep moving › Outside › Walk, Run or Bike ride asks how you'd like it: Just go, Guide me (a mindful walk, a walk in any weather, an easy run, or an indoor ride: what will happen is told first, then one recording with its words on screen at their times, pause and stop from the lock screen) or Take three with you (three things to notice, read before you set off). On a road ride nothing talks to you. Both tiers: Settings › Display › Coach's voice (off unless you turn it on); with it on, a timed hold's line starts with its timer, with one big Pause the voice. With no recordings yet, everything is words on the screen. NEW FILES precached: js/views/guide-me.js, js/hold-voice.js.
 * v707 - P-28 S3 (both tiers). In Step is a programme: four parts of six short episodes (Listen, Hold still, Choose, Carry it), the next in order and any you've done open in Wellbeing, and offered now and then after a finished session, with Start and Not today (never part-way or on a Bad day; on a low day, Part 1's Adjusting). On a finish without an episode, now and then, a line about the people around you, only when it is true. In Step has its own look: orchid, with two figures. The coach's voice is ready for its recordings: with none yet, everything is words on the screen. NEW FILES precached: js/coach-audio.js, js/data/in-step-offer.js, css/components/in-step.css. RETIRED: js/data/in-step-scenarios.js.
 * v706 - P-28 S2 (content only; nothing on screen changes). In Step's programme (four parts of six episodes), Guide me's walks, run and indoor ride, and the coach's lines while you hold are in place, word for word as approved, ready for the screens that show them. The reflection after a session can now reach the people around you sooner: people close to you from about session 8, people you pass from about session 20. NEW FILES precached: js/data/in-step-programme.js, js/data/guide-me.js.
 * v705 - P-28 S1 (schema only; nothing on screen changes). The app can now remember where you are in In Step as a programme (part, episode, and the one tap after Carry it), whether the coach's recorded voice is on (off unless you turn it on), and how an outdoor session was taken (Just go, Guide me or Take three). store.js v122, Schema v1.123.
 * v704 - P-27 tidy (Graeme, 05 Nov). Nothing is hidden under the bottom bar any more: every screen leaves room for the last card's edge. The check-in no longer has the easy-to-miss sleep link (both tiers). On the Plan: My programme is gone from Get stronger > Gym; the twelve-week programme is retired (no chapter-end card on Home, no programme row on Progress or in Settings); every session, a walk, run, ride, swim, yoga or class too, ends on the Plan's finish with How do you feel now? in the open; Settings > Your plan is Your arc, Your week and one Goals and activity level row; Let me choose for you builds the length and kind Home says and never says You asked for; Back on Today's plan returns to the door's steps with your choices kept; the arc's Start today's session is Home's choice; a lighter plan says why. Both tiers: Log what I did is one picker (now with Yoga, Pilates, Stretching, Meditation, Something else); Library > Rest day opens a rest, not the last session's finish; Library > Breathing opens the same player as Wellbeing; Settings' Activity log is called Log what I did.
 * v703 - P-26 (the Plan; Free unchanged). One Build a session page: where, what it's for, then warm-up, main and cool-down; add moves yourself, or Help me fill this for any one part (your favourites first, then the coach's picks, nothing added until you tick it); a heart on every move (the same as Loved it) and Swap; Lately, what you've worked in the last 7 days, as a suggestion you can leave; one Save with When's it for? (a date, every week on a day in Your week, or just keep it). On that day Home's row names it and one tap opens it; on a sore day, what the sore area rules out is left out with a Swap offered. Opened from Build my own behind Get stronger and Keep moving, from Saved sessions, and from Edit. Long names and headings wrap rather than split a word at the largest text (Home's row, a heading beside its tile). NEW FILES precached: js/views/build-session.js, js/data/build-lately.js.
 * v702 - P-22 to P-24 (the Plan; Free unchanged but for two faults). In a session, under each exercise's name: Swap (moves like it, then Search for something else, by name or muscle, only what your kit there allows, never a Not again or one today's sore areas rule out), Do this one later (to the end of its part of the session) and What's left (the rest, each with Do now, and Add an exercise, which goes next and is saved with the session). A proposal's Swap and Today's plan's swap list have the same search. Make it up as I go is behind Get stronger and Keep moving. Faults fixed on both tiers: Skip this one is 44 px tall, and the player's step strip and Today's plan's names no longer split a word at the largest text. NEW FILE precached: js/data/swap-search.js.
 * v701 - P-21 (the Plan; Free unchanged). Your week can follow a fitness trend: Plan your week > Follow a fitness trend > which trend, the activity (Zone 2) or what you do most (Mix it up), then which days; the week is filled by the trend's own rules (HILIT and Hybrid training two days at most, reformer-style three, never side by side; Zone 2 one harder day mid-week; Mix it up one day; a week of snacks), the other days ordinary sessions you can change. Home's row then names today's trend day with the talk test's word, and one tap opens it. Fixed: on Your week's day screen, at larger text, the A little / Some / Mostly choices and the day's name no longer break mid-word.
 * v700 - P-20, the held entries: nothing you can see changes. The ten new movements the fitness trends were written for (Uphill Walk; Slider Reverse Lunge, Slider Lateral Lunge, Slider Mountain Climber; Sled Pull, Burpee Broad Jump, Walking Lunge with a Load, Wall Ball; Footwork with a Band, Feet in Straps with a Band) are written and drawn but offered nowhere until the clinical read; each recipe keeps playing its approved substitute. NEW FILES precached: js/data/exercises/held_movements.js, js/data/figures/batch-16.js.
 * v699 - P-20, fitness trends, part 4 (the Plan). Follow a fitness trend in Get stronger adds reformer-style Pilates with a band (a reformer class's order, a long band where the springs would be, slow and steady, with or without the floor, up to three days a week), the library's Mat Adaptation, and from week 9 Dynamic Pilates once a week. Log what I did: Body Balance is now Yoga or Pilates class on both tiers (the old name is a trademark), and the Plan's list adds Reformer class. A step under two minutes is said in seconds (it said 0.5 min). The Mat Adaptation card's steps are written out, with a bolster as optional kit.
 * v698 - P-20, fitness trends, parts 2 and 3 (Free unchanged). On the Plan, Follow a fitness trend adds HILIT: hard work, no jumping (five short bursts a round with a rest after each, nothing leaves the floor, standing or seated; two days a week at most, with a day off between) and, in Get stronger, Hybrid training (eight stations in order, each the version your kit allows; an easy walk between them in the first weeks, then a run, walk, ride, row or the cross trainer, your choice; stations that do not fit your time are left for another day and said; from week 11, the full eight at your own pace; no time kept). Two styles that had no rule now have one.
 * v697 - P-20, fitness trends, part 1 (Free unchanged). On the Plan, How would you like it? (behind Get stronger and Keep moving) offers Follow a fitness trend: Zone 2, mostly easy (one activity kept easy, with one harder day a week from week 5, its week said on Progress in words), a 10-minute snack (legs, a pull, your middle, balance or getting out of breath, standing or seated, from the kit you have) and Mix it up (two or three easy swaps for what you do most; you choose). Each says its effort by the talk test, with a safety line on a hard one. After a snack, Count this as a session; otherwise snacks on one day count as one day moved. NEW FILE precached: js/data/trend-recipes.js.
 * v696 - P-19 TRENDS-SCHEMA: Your week offers a fourth level, Hard (you can only say a few words at a time); the app can now remember which fitness trend you follow and when it started, and mark a short snack and whether you counted it as a session, ready for Follow a fitness trend. Nothing else changes on screen. store.js v119, Schema v1.117.
 * v695 - P-13 finished (Free unchanged). On the Plan, Build a session and the Morning programme take the one look too: the heading at the left, ‹ Back before a session and Exit during it, no house button beside either, line icons and no emoji. Every room on the Plan now looks the same.
 * v694 - P-13, Classes (Free unchanged). On the Plan, Classes is one row per class (how long, where you'll be, what it's for); tap one to see it first: full or shorter, what to know before you start, its parts with their stick figures, then Start. In the class, Exit, and each part's figure.
 * v693 - P-13, Core and Yoga & Pilates (Free unchanged). On the Plan both take the one look: the heading at the left, ‹ Back before a session and Exit during it, no house button beside either, line icons in place of emoji, and Done to finish.
 * v692 - P-13, the mind rooms (Free unchanged). On the Plan, Breathing, Something quieter and In Step take the one look: the heading at the left, ‹ Back before a practice and Exit while it runs, no house button beside it, line icons in place of emoji, and Done to finish.
 * v691 - P-13, the Library (Free unchanged). On the Plan the Library now holds only what no door does: Classes, Practices, Mindful practice, My exercises, Saved sessions, Your week and Log what I did, each saying what it is for. Everything else is behind Home's doors: a guided run, ride, walk or swim under Keep moving › Outside; Yoga & Pilates and a mobility session under Stretch; My programme under Get stronger › Gym.
 * v690 - P-15 (both tiers' arc). Five new things your arc can be about: Find something I actually enjoy; Stay well as I get older; Ride or swim further, comfortably; Get ready for something I've signed up for; Have something to do with other people. A goal you chose when you started (enjoying exercise, a 10K, cycling or swimming) puts its aim near the top.
 * v689 - STAGE PATH Session 9, the close (Free unchanged). On the Plan, every screen outside the rooms still to come (Classes, In Step, Build a session, Mobility & Conditioning, the Morning programme, Core, Yoga & Pilates, Something quieter, Breathing) now has one look: one heading at the left at the same size, ‹ Back to go back (Exit once a session has started) and no house button beside it, no emoji, and every link a pill, a button or a row that says what it is for. Both tiers: Today's plan keeps long names whole at large text, and two pieces of text that were too faint now read clearly. NEW FILE precached: js/plan-look.js.
 * v688 - STAGE PATH Session 8. On the Plan, Outside (behind Get stronger or Keep moving) offers a warm-up before and a cool-down after for each activity, from the library or an approved routine, then Log it, which opens Log what I did with the activity chosen; Log what I did, Walk, Run, Cycle and Swim take the Plan's look. Both tiers: Log what I did's choices wrap at the largest text instead of running off the page. NEW FILE precached: js/data/outside.js.
 * v687 - STAGE PATH Session 7 (Free unchanged). On the Plan, Progress shows Before and after: how you felt before and after each session you rated, for the time you are looking at, how many were followed by a better mood, and what seems to help you most (from three sessions; never a streak or a score); Home's Lately reads the same. Your year and Your impact take the Plan's look.
 * v686 - STAGE PATH Session 6 (Free unchanged). On the Plan: a new finish after every session (how you feel now beside how you felt this morning, Loved it / Less often / Not again for each movement, Keep to repeat, and, as before, the pain check when something is sore, the occasional reflection, Your arc today and Add a note); on a low-mood day the player shows no countdown; when something is quite sore it checks halfway, still okay?; swapping a movement out means less of it. Every way to a session now shows the same proposal first: each movement's stick figure and Swap, then Start; Make it mine keeps your version; a saved session opens that way too. NEW FILE precached: js/views/plan-finish.js.
 * v685 - P-12 fix-now, from the consistency trace (both tiers): Mobility & Conditioning, Morning Programme and My programme (before a session is built) now say their name as the page heading, so a screen reader announces where you are; on Mobility & Conditioning, Log an event opens Log an activity, as it says (it opened the Library).
 * v684 - STAGE PATH Sessions 4 and 5, together (mock-up v10, Graeme 29 Oct: "Yep. I like v10"). Free is unchanged. On the Plan, Home is purpose first: your arc as a line, Lately (mood before and after your sessions, and what seems to help), one row (Let me choose for you, or your week's day, Carry on, Done today), then four doors: Get stronger, Keep moving, Stretch, Move to feel better, and the Library. The check-in is asked inside whichever way in you choose, once a day, with Not today. Behind each door, its own steps: where you are, which part, then built for you, built by you or one you saved; outside, what you're doing and Log it; Stretch by area, with ready-made routines and the floor question; Move to feel better by feeling, with programmes, a fresh one, Surprise me and Help me choose, each played in the usual player. Today's plan says why the coach chose it, what it adjusted and Change my check-in. I know what I want and Make it up as I go are in the Library. NEW FILES precached: js/views/plan-home.js, js/views/path.js, js/data/path-context.js, css/components/path.css.
 * v683 - STAGE PATH Session 3: nothing new on screen yet; the Plan's coach can now suggest today's session from the check-in, say what it adjusted, put movements you loved first (at most two a session, not if done in the last two sessions), and put together a fresh Move to feel better sequence inside each feeling's gentle rules. NEW FILE precached: js/data/path-engine.js.
 * v682 - STAGE PATH content: nothing new on Free; the Plan's Move to feel better now has 21 programmes (four or more for every feeling) and its Stretch door has 16 ready-made routines across four areas, with three new Pilates stretches and their figures, ready for the door screens. NEW FILE precached: js/data/stretch-routines.js.
 * v681 - STAGE PATH Session 2 (P-2, P-9, P-9a, P-9b): nothing new on Free's screens except truer card words; every exercise is tagged by purpose, feeling and style, and the Plan's twenty new tai chi, qigong, yoga and gentle movements and its sixteen Move to feel better programmes are in place, each movement with its figure, ready for the door screens; exercise cards that overstated a benefit, or said something works that has not been shown, now say what is true (223 changes, every one sourced). NEW FILES precached: js/data/feel-programmes.js, js/data/exercises/path_movements.js, js/data/figures/batch-15.js.
 * v680 - STAGE PATH P-1 SCHEMA: nothing you can see changes; the app can now remember which movements you loved and whether today's first-open screen has been shown, ready for the Plan's new Home. store.js v118, Schema v1.116, restore.js v7.
 * v679 - A-6, Graeme's third marks (27 Oct): in the band exercises seen from the front, the band is drawn coming towards you, thick dashes near the waist thinning to the hands ("dashes curve out towards hands from central point near waist"); at the end of a face pull the elbows are above the hands; the seated chest fly shows the band in its last picture; the Mermaid says "feel it along your side". figures.js v3 (bandq), global.css v4.
 * v678 - LIFT-UNIT and A-6 second marks (Graeme, 27 Oct: "these exercises hold stone as the gym weight. They need to be kg or pounds"): weights lifted are in kg or lb, never stone: Settings › Equipment › Weights you lift, in (both tiers); unchosen, lb for a body weight in lb or a phone set to the United States, else kg; lifts saved as st become kg. store.js v117, Schema v1.115 (liftUnit). Reverse fly, both face pulls and the seated chest fly open with a set-up picture showing where the band goes; the Mermaid "feel it" sits on the body; the towel curl's towel is visible.
 * v677 - A-6 FIGURE-PASS (Graeme marked 25 drawings on the Figure Review page, 19 Oct): every swim has a light wavy water line instead of a grey line through the body, a high-elbow arm and a tidier kick, and Bilateral Breathing shows the breath; every "feel it" circle says so; the "keep this line" guide is grey and dotted, not green; face pulls, reverse fly and chest fly stay in one view; Achilles drops, Pallof press, Thread the Needle, Side Plank, the bike, knee drive, lateral step-over, towel curl, frog, mermaid, Shoulder Bridge (the peel) and the Quiet Cardio squat redrawn; Compassionate Self-Talk has a speech bubble; no exercise says it burns calories.
 * v676 - A-8b/A-4/A-6 (Graeme, 18 Oct: "You do those things and these"; "I remember cross trainer being one"): every stylesheet starts downloading at once, so the first screen draws sooner; In step's "What this is" and the stretch arc's "How it works" are folded behind a tap, so no ordinary screen opens with more than about 60 words before its first button; the cross trainer is redrawn with the hands on the handles, the feet on the pedals and the machine joined up.
 * v675 - GS-EDIT/WEIGHT-RECHECK/OLD-CREDITS-TIDY (Graeme, 18 Oct): Settings › Your body › What you told me at the start changes what made exercise hard before, what you are coming back from and how your energy has been; a target weight is checked again whenever the weight, the date or the target changes, and set aside, with My programme saying why, if it has become faster than 3 lb a week; the older per-session credit count is no longer written.
 * v674 - SHORT-BARBELL: a session of 15 minutes or less chooses moves without barbell warm-up sets when it can, so a 10-minute plan is about 10 minutes again (since v670 about 1 in 9 came to 13 or more).
 * v673 - W6-14/W6-15/W6-16: when the three safety questions come back, one line says why (a new area, changed wording, or a month); the sore-area list names body areas (Front of the Shin, Outside of the Thigh / Knee, Heel / Arch of the Foot, Pain Running Down the Leg) and no line claims healing; the birth month no longer counts, so nobody is let in at 17; under 18 also forgets which research questions were answered; the privacy summary names the app's own address and the home-screen step, and its heading takes focus; one Back after the age answer; a late messages download keeps nothing after an under-18 answer; links that open a new tab say so; the run's Bad-day line matches every other door.
 * v672 - W6-17/W6-18: a busy few days (three sessions in the three days before today) still makes the plan lighter, and nothing counts days in a row; Weight tracking and Show your best read their description with the switch; the 30 minutes choice says Recommended to a screen reader; the update banner sits above the bottom bar instead of pushing the page down.
 * v671 - W6-13/W6-19: someone whose goals are less stress or better sleep sees the winding-down aims first when setting an arc; a Struggling or Low mood this morning is answered in their word, on Home with Wellbeing and on Today's plan with Something gentler and Wellbeing.
 * v670 - W6-11/W6-12: a gym session's main part runs heavy lifts first and carries, holds and core last (power cleans and snatches no longer come after carries and throws), and a barbell lift's minutes include its warm-up sets; Yoga & Pilates offers the practice once, twice or three times through, each card saying its real minutes, and the finish records those minutes.
 * v669 - W6-9 SMALL-6: a breathing practice left part-way is saved as what was done; the update check-in changes the plan; the finish screen's first answers work; declining from the journal or Settings goes back, not to a workout; a yes from Settings returns to the same page; Log what I did keeps your choice; a half-written journal entry survives the phone's Back; no stale Stretch preselect; skipping sore areas says which are kept; the quiet practice says when it ends and when nothing was saved; no buzz promised where the phone cannot; research messages dated when due; the News hint follows the switch.
 * v668 - W6-8 TRUE-WORDS-6: every line the Wave 6 tracers found untrue made true or removed: exit cards in Yoga and the gym say you can save or leave without saving; a length picked on the plan is for that day only, and the plan says what it comes to; check-in openers, the getting-started lines, the red-flag introduction ("You've marked an area as sore or injured"; the three questions are asked once more), the seated routine's name, Progress ("N sessions"), Settings and Yoga say only what is true; a gentle day's own instruction says 2 sets when a set comes off.
 * v667 - Stage W6, session 3: after Continue, the consent form becomes one line saying what was agreed and cannot be sent twice; the Bad day's gentle plan and the general routine are logged as what they were (not strength work) and never learned as the usual; with Mostly the same, the plan's first line stays the same.
 * v666 - W6-3/W6-4 (Graeme, 17 Oct: "Let's start wave 6"): somebody who gets up from a chair "not easily" is given no held lunge or wide stance (Warrior I and II, Triangle, Crescent Lunge, Standing Adductor Stretch), and Warrior I counts as balance work; Classes holds a class with a floor or balance move (and no way round it) for somebody who said floor or balance is hard; after Delete my health answers, Run has no Intervals and says why.
 * v665 - D662-10 (Graeme, 17 Oct: "Remove them"): no "Up to +150 ⭐" on My exercises and no "+35 ⭐" on each move: the older per-move count, which nothing shows or uses; the social action credits (1 or 2 a session, Settings › Community impact) are unchanged. The player says "1 set".
 * v664 - DEVICE-662, the rest (Graeme, 17 Oct: "Can we fix them now?"): "One more set on each" only where the work is sets; My exercises in plan days is headed Your exercises with today's day first, and its way back says Home; one way home per screen (no house beside ‹ Home or Back to Home); 1 set, 1 session, 1 minute; no "No sets logged" under a move; a saved session's button says Start; the finish's tiles share the row; Plan Home fits above the bar on a 412 x 915 phone; the Library's tiles go to one column at the largest text; somebody who can stand always has a standing move in a strength session (CAP-7).
 * v663 - DEVICE-662 (Graeme's device check, 13 Oct): on the Plan, a day in Your week that is a walk (only cardio, outside) leads with "You planned a walk today" and Start the walk, not a cardio circuit; and the Library has a Mobility & Conditioning tile, so Stretch, Stretch arc and a mobility session can be found.
 * v662 - Stage AWARD (Graeme, 13 Oct: "Yes please"): Saved sessions has one name, and when it is empty it says where saving is (Keep to repeat, when you finish) with Start today's session; My exercises, empty, has a heading and says what goes there; on the Plan, the first day of a new arc week says "Week n starts today".
 * v661 - ARC-CREDIT: the arc's record of what a session worked is saved on the phone when the session is logged (it lived only in memory, and could be lost if the app was closed before anything else saved). store.js v115, Schema v1.112, no field change.
 * v660 - HOME-BANDS (Graeme, 13 Oct: "I have short and long resistance bands … include aerobic exercises for home"): a long band and a short loop band are two different kit items now, so a loop band is no longer offered face pulls or presses and a long band is no longer offered clamshells; the kit list says which is which. Eighteen new exercises: eight long-band (Kneeling Band Pulldown, Band Lateral Raise, Band Reverse Fly, Band Pull-Through, Band Overhead Triceps Extension, Standing Band Woodchop, Banded Press-Up, Band Split Squat), three loop-band (Banded Glute Bridge, Loop Band Squat, Standing Band Kickback) and seven quiet, no-jump home cardio moves (Step Jacks, Skater Steps, Standing Cross-Body Knee Drive, Squat to Overhead Reach, Step-Back Burpee, Band Punches, the Quiet Cardio Circuit), each with its figure. NEW FILE precached: js/data/figures/batch-14.js.
 * v659 - Stage AWARD (Graeme, 12 Oct: tidy the shared screens on both tiers, keep the difference in what the Plan does). On the Plan, Mobility & Conditioning, the stretch arc and the Library's Core open Today's plan and the one player (A-2; Free keeps its builder and core session). Today's plan: "‹ Home" in place of the ✕, no repeated greeting, Where, Length and Focus as pills. The finish: a larger tick; on the Plan, the arc's strands worked today; Keep this one? folded into Keep to repeat. Progress before the first session says so, with the arc, the weight note and the rows one tap away kept. The bottom bar has line icons in place of emoji.
 * v658 - A-1 PLAN-HOME-PRUNE (Graeme approved the mock-up, 12 Oct: "I love plan home"): Plan Home leads with one Today card (the day from your week, a rest day, or, with nothing set, your arc and Tell me what to do), your arc a line inside it, then the doors and one Library row: six ways in at most. Join a class, Go for a run, Something for the mind and Your week are in the Library (Classes and Your week as new tiles on the Plan only). The week card's Only 10 minutes went (the plan's Length does it). Free Home and Free's Library are unchanged.
 * v657 - Stage AWARD, first batch (Graeme, 12 Oct: "Great plan. Let's go with it"): on the Plan, Settings › Your week opens Your week and, once it is set, the older weekly plan no longer leads the coach's plan; Free keeps its weekly plan, and Settings no longer says the coach uses it (A-3). Three exercise descriptions made to match their own instructions: the internal-rotation band is anchored on the same side as the working arm; Thoracic Rotation and Side-Lying Thoracic Rotation (was Prone) lie on the side (A-6). After Home, the screens people open next load while the phone is idle, so their first open is quicker; the page's character set is declared where browsers look for it (A-8). Something different today names Make it up as I go by its name (A-9). NEW FILE precached: js/data/warm-views.js.
 * v656 - D-11 PROGRESS-SHARE (Graeme, 06 Oct): Progress shows today and the last 7, 14 or 30 days on both tiers, and 90 on the Plan; Download today's report says what was done, where and how many; Share your progress makes a picture, a certificate, a report to print or save as a PDF, or text to copy (with a CSV), on both tiers. The picture holds only sessions and kinds unless the person switches more on; the journal, notes and weight are never included; check-in answers only by choice and with the health consent. Each session records where it was done. NEW FILES precached: js/data/progress-report.js, js/data/share-images.js, js/views/progress-share.js, css/components/progress-share.css, two Newsreader font files and six brand logo images.
 * v655 - D-12 PROGRESS-FIT (device test, 06 Oct: "when I go into progress the screen shifts right ... it's every time"): no screen is wider than the phone at any text size. The text size was applied twice (1.45 drew 2.1x); it is applied once now, and the slider goes up to 2. Progress and Plan your week are the screen's width; at large text Progress is one thing per row with the week chart on its side; full-width buttons, session and Mobility & Conditioning headers, Home's door tiles and the morning week grid reflow; the bottom navigation stops growing at about 1.45x so its labels never collide.
 * v654 - SW-INCREMENTAL (Graeme, 05 Oct: "everything is really slow to open and load"): an update copies every file whose content hash is unchanged from the cache the phone already has, and downloads only what changed (it downloaded all 247 files, about 6 MB, every time). SHELL_HASHES written by tools/sw-hashes.mjs. This first update to it still downloads everything once. index.html: the Sentry loader is async.
 * v653 - D-7 (Graeme, 05 Oct): Add a plan you already have. Paste a plan; the app finds its exercises with fixed rules (movement only, read on the phone and not kept, nothing added unseen), adds the ticked ones to My exercises by day, and a day of the week can be one of them. NEW FILES precached: js/data/plan-reader.js, js/views/plan-import.js.
 * v652 - D-8 (device test, 05 Oct): at large text sizes the week card's buttons stack and wrap, and the timer's words sit under its circle, which grows with the text.
 * v651 - D-6 (Graeme, 05 Oct): Your week. Say what each day is for (a mix of focuses, how hard, how long, where, favourites) and the coach builds each day inside it; Home leads with Today, from your week; it counts for the arc and Progress. NEW FILES precached: js/data/week-shape-model.js, js/data/week-shape.js, js/views/your-week.js, css/components/your-week.css.
 * v650 - D-5 (Graeme, 04 Oct): the Library's At home and At the gym sessions open Today's plan for that place, asked once; the category page in the LOOK cards.
 * v649 - D-4 (Graeme, 04 Oct): a stick figure for every exercise, on the How step, in the plan's exercise sheet and on the DO page. NEW FILES precached: js/figures.js, js/data/figures/index.js and its thirteen batch files.
 * v648 - D-3 (device test, 04 Oct): Your arc on Home opens the arc, which says what it is and offers Change what feeds it, Change how you'd know and Start a fresh arc (from week 1), with Stop the arc.
 * v647 - D-1/D-2 (device test, 04 Oct): each exercise is four steps again, Why, Watch out, How, Capture, with "I know this one: go to capture", today's caution on every step and If it hurts on Capture; tap an exercise on the plan to see why, what to watch out for and how before you start, with Swap it on the Plan.
 * v646 - LOOK-4 (Graeme, 04 Oct): Home on both tiers, the finish screen, Wellbeing and the Library take the Settings and Progress look: cards, a kind-colour tile with a line icon beside every choice, numbers as tiles; the Library shows every kind of session on its first page (one tap fewer). NEW FILE precached: js/data/line-icons.js.
 * v645 - LOOK-1/LOOK-2/LOOK-3 (Graeme, 04 Oct): each Settings section opens as its own page, from an index of coloured rows saying what is set now; Progress is two numbers, one coach line, labelled weekly bars, the kinds of session in colour (every kind named and counted) and the arc, with lifts, weight, Build Your Base and Share one tap away on their own pages; seven kind colours in every scheme. NEW FILE precached: js/data/kind-colours.js.
 * v644 - W6-1/W6-2/W6-5: on a Bad day every door that starts a session asks Rest today or Something gentler first (the builder and the Library's walk, core, ride and swim too), with one gentle plan from the coach; the coach's choice in the same words; Stay in session carries a run, walk, ride or swim on; an untapped run prompt clears after a minute; the run's progress bar follows it.
 * v643 - W5-22/W5-21/W5-20: gym Lower Body hinges with a deadlift or RDL (the Get-Up is a carry) and varies carries, throws and balance work; every journal entry readable; mindful and breathing minutes counted; Reset display keeps Vibration; Restore keeps </3; breathing says it buzzes; Mostly the same opens with one line; one gentle plan a day; the update check-in starts from today's answers; true words on balance, Hold on to what I've got, Stress, the variety line, the red-flag introduction (asked once more), leave cards, the tier table, Make it up as I go on Free, Mindful awareness, Back to Wellbeing, heart and lungs, the away opener and restore.
 * v642 - W5-24/W5-19/W5-17: under 18 deletes everything at once, no copy; getting started carries on where it stopped, a skip clears the earlier answer, the age has one way to skip, no claim to know their history after a skip; first screens out of the live region with focus on their headings, no per-second timers read out, groups named by their questions, equipment sheet Back works, Messages a heading, upgrade and update banner named as they read, loading screen still under Reduce motion, age errors marked.
 * v641 - W5-13/W5-14/W5-15: research wording qualified while sending is on, figures after eight weeks, true kinds and dates; sore areas in the person's word at every door, no target taken from a sore area, marks for every area a move works; mind strands light from practice, a mind-only arc does not claim the plan, back aims need a listed back.
 * v640 - W5-11/W5-12: a length picked on the plan or in I know what I want is for today only, the usual changes in Settings; the coach line, Yoga's cards, Core's finish, a run's prompt count and the check-in's length line say the minutes built or done. NEW FILE precached: js/data/session-length.js.
 * v639 - W5-9/W5-10/W5-18: Exit without saving saves nothing and the next session starts at 1; a different session after Carry on later no longer fails; Stay in session carries a mindful practice on, with a cue at each change and the end; finish screen, mood slider, sore answers, the gap and the trend line read by the day and the session.
 * v638 - W5-5/W5-6/W5-16: under 18 is recorded at Continue and stands; what the phone holds is named, offered as a copy and deleted on the under-18 screen (or at the next start-up), from either door; no way to change the answer; Back can leave; the site named is the one the app runs on.
 * v637 - W5-3/W5-7/W5-8: nothing that sits you on the floor for somebody who cannot get down to it; no squats or lunges when getting up from a chair is hard (Sit to Stand stays, hands allowed); saying no to the health consent gets a second explanation, then one gentle seated routine that changes daily. NEW FILES precached: js/data/chair-legs.js, js/data/general-routine.js.
 * v636 - W5-1/W5-2/W5-4: on a Bad day the gentle plan is what plays (the builder stored nothing, so Let's go played yesterday's plan or nothing); Yoga and Classes ask Rest today / Something gentler first; stress is not asked as a sore area. NEW FILE precached: js/views/bad-day-door.js.
 * v635 - W4-23/W4-24/W4-25/W4-26: Settings is an index of eight sections, each opening where it is; nothing health-related asked or kept on return without the health consent; the one consent test shared by every reader. NEW FILE precached: js/data/health-consent-covers.js.
 * v634 - W4-20/W4-21/W4-22: the coach's lines made true (plan length, a shorter day, legs not ready, Mindful awareness, steady runs, their own words, nothing about fitness slipping or what a beta member pays, lighter plans, plurals, Progress from the start); the week's question changes, Write about this keeps it, Back goes back and asks first, saving says so; the opener holds with Mostly the same, the as-you-go clock leaves out time away, Free does not open it, the dot shows after upgrading, and vibration can be turned off.
 * v633 - W4-16/W4-18, and Graeme's health-consent decision: the health consent is asked again only when what it covers changes, not for the shorter tick; Reset says what goes and what stays, then says it happened and puts display settings back; switches keep their names, Saved survives a redraw, the upgrade button is named by its words, headings keep focus, the journal box keeps its label, no emoji in a heading's name, the breath circle still under Reduce motion.
 * v632 - W4-13/W4-17/W4-19: the policy screen lists only what changed since you agreed, a new health-consent wording asks again, no house where it loops; under 18: how to start again at 18, a copy offered before an earlier install is deleted, "That date hasn't happened yet", their own privacy summary, no messages fetched; getting started: the health consent can be declined, readable consent text, a typed year, sheet Back records nothing, no splash on return or under Reduce motion, honest counts. NEW FILE precached: js/data/export-file.js.
 * v631 - W4-10/W4-11/W4-12: tiredness and stress are said apart from the sore areas, and no promise the app cannot keep; "this week" means the last seven days; research figures true (weeks passed, stopped sessions out, kinds from the session), the survey waits for some use, and the privacy screens name it.
 * v630 - W4-7/W4-8/W4-9: one meaning of A little, Quite sore and Bad at every door, one true sentence about a sore area; Bad-day words and minutes true, Something gentle after all; no pain numbers, no pain record kept with sessions.
 * v629 - W4-4/W4-5/W4-14: leg swings and the step-down count as balance work; pinch-zoom allowed; a new version waits for Update and never reloads mid-session (no skipWaiting on install).
 * v628 - W4-3/W4-6: Restore keeps this phone's Plan, News and display settings, makes text harmless instead of refusing a file, shows its result on the page, and is offered on a new phone after the two consents. NEW FILE precached: js/views/restore-flow.js.
 * v627 - W4-2/W4-15: after Delete my health answers, sessions are planned carefully and the body questions are asked again; no notes kept without health consent.
 * v626 - W4-0/W4-1: no way into the app before the age question and both consents; no house button on those screens; checks pinned to jsdom 28.1.0.
 * v625 - Your plan on Free: no "no contract either way"; free in the beta.
 * v624 - B2 password on the downloaded file; B4 Messages (messages.json is left to the network); B5 survey and Share my figures (off until the receiver is set); B3 every path relative, for app.buildnewhabits.co.uk.
 * v623 - BUNDLE-TRUE: Library journal opens the real journal; restore and My exercises cannot carry code; no weight entry without health consent; more cleared by Delete my health answers.
 * v622 - RESTORE: Settings › Restore from a file; js/data/restore.js precached.
 * v621 - PRECISE-WORDS: no Sentry message without an error; deleting health answers clears the day's intensity.
 * v620 - LEGAL-TRUE 2: deleting health answers also covers a target weight and check-in answers kept with sessions.
 * v619 - LEGAL-TRUE: deleting health answers covers the body answers, reset clears every key, on-device voice only.
 * v618 - CONSENT-VERSION: a changed policy is agreed to again before carrying on.
 *
 * v617 - SIGNPOST-STATIC: free support lines on Wellbeing and the journal.
 *
 * v616 - AGE-CHECK: a neutral age question first; under 18 sees only support for young people.
 *
 * v615 - PT-3/PT-4: every privacy line true; reminders gone; quiet journaling opens the real journal.
 *
 * v614 - PT-2: health answers get their own consent, and Delete my health answers.
 *
 * v613 - PT-1: Inter served from the app (fonts precached); Sentry sends errors only.
 *
 * v612 - W3-21: Length, Where and Swap are lists; looking at a plan keeps the default place; builder and Run door start fresh.
 *
 * v611 - W3-20: fourteen untrue lines corrected; a credit for every session.
 *
 * v610 - W3-19: no yoga card offers 0 poses; an empty style says so first.
 *
 * v609 - W3-18: a strength hinge, balanced upper body, rest for heavy sets.
 *
 * v608 - "Mostly the same" keeps a warm-up move's time (short sessions fitted per move).
 *
 * v607 - W3-17: the aim is editable; holding on fits the person.
 *
 * v606 - W3-16: the arc reads chosen strands and freestyle work; saved sessions keep kind and doses.
 *
 * v605 - W3-15: strength moves ask for reps, not minutes.
 *
 * v604 - W3-14: ten minutes is about ten; the Gym block leaves room.
 *
 * v603 - W3-13: a session cut short is saved, never dropped; time away is not minutes.
 *
 * v602 - W3-12: "Mostly the same" repeats the session learned, in its order.
 *
 * v601 - W3-11: the coach's pick reads goals, Mostly the same and where you are.
 *
 * v600 - W3-10: the lighter day counts movement only, and can be turned down.
 *
 * v599 - W3-4 to W3-9: a sore tap is not a tracked injury; Worse gets the
 *   pointer; held stances count as loading the legs; "gentler" is gentler;
 *   no cycle-aware claim; sore lines say what the plan holds.
 *
 * v598 - W3-1 severe-day Adapt opens the plan; W3-2 the Run door reads
 *   today; W3-3 a class finish no longer rewrites the last session.
 *
 * v597 - W3-0. The seated class line counts only what a class says.
 *
 * v596 - S1-LEGS, S1-SEATED, LIBRARY-TILES. Capability tags and holds,
 *   the seated class line, the Library's At home tiles.
 *
 * v595 - P26 SMALLER. Run door on Free, Your arc screen, red-flag
 *   Not now, gym in the activity log, weight tier row, no-count lighter-day
 *   line with local active days, no save offer for a kept session.
 *
 * v594 - P25. Every lift and its working set; pacing counts all movement;
 *   no reused ids (store v86, arc-readback v2, pacing v4).
 *
 * v593 - P24. Yoga says how long it is; entries keep their own dose; a
 *   usual length in Settings (session-builder v64, settings v46).
 *
 * v592 - P23. The safety note before a practice is worded for a practice
 *   (safety-gate v5, Schema v1.79).
 *
 * v591 - End review. The chair question says it is asked of everybody
 *   (onboarding-thread-data v18).
 *
 * v590 - P22. A Classes door on Free Home; the class list says what can
 *   be done seated, and reads today's pain scores (class-list v2).
 *
 * v589 - P21. Built and saved sessions play in the coach's player; the
 *   saved list reads the log (workout v28, saved-sessions v6).
 *
 * v588 - P20. Coming back after a week is asked about on every tier
 *   (programmeEngine v9, coach-proposal v39).
 *
 * v587 - P19. "Mostly the same" holds the warm-up, section and dose
 *   (session-builder v63, store v85, settings v45).
 *
 * v586 - P18. Skipping in the coach's player offers Less often / Not again
 *   (workout v26).
 *
 * v585 - P17. The Mobility door opens a mobility session; core and yoga
 *   sessions use the builder's personFilter().
 *
 * v584 - P16. Exercise tags agree with their instructions; partner drills
 *   are never proposed (session-builder v61, six exercise files).
 *
 * v583 - P15. Balance "No" no longer means no squats
 *   (store v84, onboarding-thread-data v17).
 *
 * v582 - P14. The check-in asks three questions (checkin v24);
 *   Settings holds session variety (settings v44).
 *
 * v581 - P13 SORE-LAPSE. New: tools/verify-sore-lapse.mjs. Changed: store
 *   (v83), data/checkin.js. 208 gates.
 *
 * v580 - P12 FREE-PROGRAMME. New: tools/verify-free-programme.mjs. Changed:
 *   onboarding-thread-data, progress (v21), gym-programme,
 *   plan-options. 207 gates.
 *
 * v579 - P11 ONBOARDING-ECHOES. New: tools/verify-onboarding-echoes.mjs.
 *   Changed: data/onboarding-thread-data, settings (v43). 206 gates.
 *
 * v578 - P10 FINISH-LINES. New: tools/verify-finish-lines.mjs. Changed:
 *   reflect, data/empathy-transfer, session-builder-ui. 205 gates.
 *
 * v577 - P9 PLAN-SENTENCES. New: tools/verify-plan-sentences.mjs.
 *   Changed: session-builder.js. 204 gates.
 *
 * v576 - P8 INVENTED-LINES. New: tools/verify-checkin-openers.mjs.
 *   Changed: data/checkin-openings.js. 203 gates.
 *
 * v575 - P7 SINCE-YESTERDAY. New: js/data/activity-labels.js (precached),
 *   tools/verify-activity-labels.mjs. Changed: coach-proposal, today,
 *   progress. 202 gates.
 *
 * v574 - P6 DURATION-LABEL. New: tools/verify-duration-label.mjs.
 *   Changed: session-builder.js, views/coach-proposal.js. 201 gates.
 *
 * v573 - P5 PRESCRIBED-CRASH proof. New: tools/verify-my-exercises-play.mjs.
 *   No app files changed. 200 gates.
 *
 * v572 - P4 FREE-CARRY-ON. New: tools/verify-free-carry-on.mjs.
 *   Changed: views/workout.js. 199 gates.
 *
 * v571 - P3 FREE-BUILDER-UPGRADE. New: tools/verify-free-builder.mjs.
 *   Changed: router.js (v36), views/gym-programme.js. 198 gates.
 *
 * v570 - P2 SESSION-TYPE-ID. New: tools/verify-session-type-live.mjs.
 *   Changed: store (v82), session-builder, coach-proposal, workout,
 *   yoga-session. 197 gates.
 *
 * v569 - P1 REDUCED-MOTION-SHEET. New: tools/verify-sheet-close.mjs,
 *   tools/chromium-sheets.mjs. Changed: onboarding/sheet-manager.js.
 *   196 gates.
 *
 * v568 - P0h LIBRARY WORDING. No new files. Changed: eleven
 *   exercise library files (148 lines, four names). 195 gates.
 *
 * v567 - P0 SCOPE-MINOR. New: js/data/scope-statement.js. Removed:
 *   views/conditions-update.js, data/conditionProgrammes.js,
 *   layouts/conditions-update.css. Changed: store (v81), conditions,
 *   session-builder, onboarding, settings, today, progress, My exercises
 *   and more. 195 gates.
 *
 * v566 - F8 CLASS-8. New: data/classes/class-putting-down-008.js,
 *   class-getting-going-009.js, class-from-the-feet-010.js. Changed:
 *   classes/index.js, router.js, safety-gate.js, finish.css. 196 gates.
 *
 * v565 - F7 CSS-ZERO + LANDMARK. New: css/components/finish.css.
 *   Removed: views/workout-complete.js (never a route). Changed: main.css
 *   and 25 views (nested role="main" removed). 196 gates.
 *
 * v564 - MOUNT-FAULT. No new files. Changed: views/community-impact.js,
 *   views/annual-reflection.js (both crashed on open). 196 gates.
 *
 * v563 - F5 + F6. No new files. Changed: session-builder, display-prefs,
 *   index.html, settings, checkin, thread-runner, onboarding/thread,
 *   class-player. 195 gates.
 *
 * v562 - Findings F1-F4. No new files. Changed: views/capture.js,
 *   views/today.js, views/session-builder-ui.js, components/club-rooms.css,
 *   red-flag.css, capture.css. 194 gates.
 *
 * v561 - Work list 11 + FEELINGS-RETIRE. REMOVED from precache
 *   (deleted): js/data/feelings.js, js/data/signal-words.js. Changed:
 *   store, data/checkin, data/checkin-openings, views/checkin,
 *   views/coach-proposal. 192 gates.
 *
 * v560 - Work list 10, CL-5-ALL. No new files. Changed: ten exercise
 *   library files (descriptions reworded). 191 gates.
 *
 * v559 - Work list 9. No new files. Changed: views/progress.js,
 *   layouts/progress.css, components/club-rooms.css. 190 gates.
 *
 * v558 - Work list 8, OWN-LIST. No new files. Changed:
 *   views/saved-sessions.js, components/club-rooms.css. 189 gates.
 *
 * v557 - Work list 5, 6, 7. No new files. Changed: session-builder,
 *   data/equipment-map, save-block, views/workout, views/gym-programme.
 *   188 gates.
 *
 * v556 - Work list 2e. NEW FILE precached: js/data/time-windows.js.
 *   REMOVED from precache (deleted): js/data/workoutGenerator.js,
 *   js/data/exercises.js. Changed: coach-proposal, know-what, checkin,
 *   exercises/index, session-rationale, exercise-feedback, goals, store.
 *   187 gates.
 *
 * v555 - SMOOTH-P5. NEW FILE precached: js/data/tier-table.js. Changed:
 *   views/upgrade.js, views/settings.js, components/settings.css,
 *   components/upgrade-page.css. One table for Free and the Plan.
 *   187 gates.
 *
 * v554 - SMOOTH-P4c. No new files. Changed: views/settings.js, store.js,
 *   data/goals.js, views/onboarding/goals.js, views/privacy.js,
 *   data/field-contract.js, components/settings.css. Settings on one
 *   page. New gate: verify-settings-inventory. 187 gates.
 *
 * v553 - SMOOTH-P4b. No new files. Changed: views/noticing.js,
 *   views/breathing-session.js, views/journal-entry.js,
 *   components/noticing.css, components/journal-entry.css. Wellbeing
 *   suggests one practice. New gate: verify-wellbeing-suggest. 186 gates.
 *
 * v552 - SMOOTH-P4a. NEW FILE precached: js/data/arc-readback.js.
 *   Changed: views/progress.js, layouts/progress.css, views/today.js.
 *   Progress reads the arc back. New gate: verify-progress-agree.
 *   185 gates.
 *
 * v551 - SMOOTH-P3c. No new files. Changed: views/capture.js,
 *   components/capture.css, store.js, router.js, data/red-flag.js.
 *   Make it up as I go. New gates: verify-freestyle, verify-taps.
 *   184 gates.
 *
 * v550 - SMOOTH-P3a + P3b. NEW FILES precached: js/views/know-what.js,
 *   css/components/know-what.css. Changed: today.js, workout.js,
 *   router.js, coach-proposal.js, saved-sessions.js, store.js, today.css,
 *   main.css. Plan Home is three doors; Carry on later; I know what I
 *   want. New gates: verify-home-plan, verify-know-what. 182 gates.
 *
 * v549 - RED-FLAG. NEW FILES precached: js/data/red-flag.js,
 *   js/views/red-flag.js, css/components/red-flag.css. Changed: store.js,
 *   router.js, css/main.css.
 *
 *   The "before you start" safety screen and its stop, before any
 *   exercise, for anyone who reports pain. New gate:
 *   tools/verify-redflag.mjs. 180 gates.
 *
 * v548 - SMOOTH-P2e. views/coach-proposal.js, views/workout.js,
 *   css/components/coach-proposal.css, workout.css.
 *
 *   A good day is offered more (never given it), a planned walk, run,
 *   swim, cycle, yoga or mindfulness day leads with that session, and a
 *   rest is suggested after each set. New gate:
 *   tools/verify-plan-offers.mjs. 179 gates.
 *
 * v547 - session-builder.js. A gentle day keeps its low-energy choices:
 *   the gym-kit preference no longer applies on a low day.
 *
 * v546 - SMOOTH-P2d. views/reflect.js, views/workout.js,
 *   css/components/reflect.css.
 *
 *   One finish screen: "That's today done.", what was done, an optional
 *   "How did it feel?" answered on the same screen, Back to Home.
 *   New gate: tools/verify-finish.mjs. 178 gates.
 *
 * v545 - SMOOTH-P2c. views/workout.js, exercise-card.js, session-log.js,
 *   session-builder.js, css/components/workout.css, session-log.css,
 *   session-guard.css.
 *
 *   The coach's player is one screen per exercise: the dose first, last
 *   weight pre-filled, one tap a set, and a three-choice exit sheet.
 *   New gate: tools/verify-player-flow.mjs. 177 gates.
 *
 * v544 - SMOOTH-P2b (builder). session-builder.js, views/coach-proposal.js.
 *
 *   Strength moves say sets and reps (3 x 10 by default), the plan fills
 *   the time asked for, and a gym session leads with weights and
 *   machines. New gate: tools/verify-plan-dose.mjs. 176 gates.
 *
 * v543 - SMOOTH-P2a. views/coach-proposal.js, exercise-timing.js,
 *   css/components/coach-proposal.css.
 *
 *   Today's plan names every exercise before Start, with sets and reps
 *   or a time, and Start works on arrival. Swap, last weight and
 *   "Something different today" on the Plan; free sees the same list.
 *
 *   New gate: tools/verify-plan-list.mjs. 175 gates.
 *
 * v542 - SMOOTH-P1. views/checkin.js, views/settings.js, data/pacing.js,
 *   css/components/checkin-conversation.css.
 *
 *   The check-in is three questions, one tap each: energy, mood,
 *   anything sore. Answered inline, nothing preset, sleep optional. A sore
 *   area asks how bad and the coach says the safety line. The third answer
 *   goes straight on to the plan.
 *
 *   New gate: tools/verify-checkin-three.mjs. Two retired. 174 gates.
 *
 * v541 - SMOOTH-P0. safety-gate.js, router.js, views/checkin.js,
 *   views/breathing-session.js, views/quiet-session.js, views/noticing.js,
 *   views/settings.js, data/in-step-scenarios.js.
 *
 *   The safety note is asked once per session instead of five times in
 *   a row for new users. A check-in left part-way leaves nothing on
 *   screen. Breathing and In Step copy says what to do, without body
 *   claims or named authorities. Settings no longer promises Wellbeing
 *   practices that do not exist, and shows a real version number.
 *
 *   New gates: verify-gate-once, verify-checkin-unmount,
 *   verify-wellbeing-claims, verify-plan-claims. 175 gates.
 *
 * v540 - EXIT-HOME. views/today.js.
 *
 *   Leaving a coach one-to-one by any route now lands on Home and stays
 *   there. Home decides from where you came, rather than each session
 *   screen remembering to say so -- the screen the coach one-to-one
 *   uses was the one that never did.
 *
 *   New gate: tools/verify-exit-home.mjs. 171 gates.
 *
 * v539 - GENTLE-SIGNALS. session-builder.js, data/checkin.js.
 *
 *   Poor sleep, several training days in a row, and low energy declared
 *   at sign-up now each make a session gentler, alongside today's energy
 *   and a burnout week. One rule, one reason: the coach gives only the
 *   most relevant sentence. The day count read a field no activity has,
 *   so it had always been zero.
 *
 *   New gate: tools/verify-gentle-signals.mjs. 170 gates.
 *
 * v538 - WEEK-PLAN-LIVE. weekly-plan.js, programmeEngine.js,
 *   session-choice.js.
 *
 *   A day the person planned as Core got a full-body session. The plan
 *   now records whether the person chose a day's type or the app
 *   guessed it; a choice is honoured exactly, a guess stays coarse as
 *   PLAN-1 decided.
 *
 *   New gate: tools/verify-week-plan-live.mjs. 169 gates.
 *
 * v537 - BURNOUT-LIVE. session-builder.js.
 *
 *   Burnout was detected but, on the live path, changed only the
 *   coach's opening sentence. The session is now shaped by the gentler
 *   of today and the week, so a better day after a burnt-out week stays
 *   gentle. The coach says why, without claiming today's energy is low.
 *
 *   New gate: tools/verify-burnout-live.mjs. 168 gates.
 *
 * v536 - REVIEWER-ANON. Comments and one privacy-page template changed
 *   across js/. The clinical reviewer's name was in the privacy page's
 *   HTML comment -- written into the page itself -- and in comments in
 *   code served to every device. Removed; this bump makes devices
 *   replace the old files rather than keep serving them.
 *
 * v535 - CLINICAL-REVIEW. purpose.js, checkin.js, coach-proposal.js,
 *   morning-programme.js, morning-library-map.js, exercises/strength.js,
 *   exercises/gym.js.
 *
 *   Clinical feedback implemented. No fixed mapping from a sore area to
 *   a training focus; activity modification only; a stop-and-seek line
 *   shown every time; eight exercises added; bench dips replaced by a
 *   rope pushdown. The severe-pain screen reworded under the same
 *   principle, and now says stop if it gets worse.
 *
 * v534 - CARD-LOCAL. ONE NEW FILE PRECACHED:
 *   js/data/morning-library-map.js. exercise-card.js, morning-session.js.
 *
 *   Morning sessions showed a movement's name, sets and reps and
 *   nothing about how to do it -- including no exercise-specific
 *   hazards, which was a safety gap and not only a content one.
 *
 *   The programme names its exercises differently from the library, so
 *   only 93 of 190 resolved. A hand-written alias map plus a
 *   strip-the-qualifier rule takes it to 162. The view keeps its own
 *   screen and borrows the shared card for the movement body.
 *
 *   New gate: tools/verify-cardlocal.mjs. 167 gates.
 *
 * v533 - AROUND-AREA. store.js v74, Schema.md v1.67, data/purpose.js,
 *   views/checkin.js.
 *
 *   "Build strength around it" built a FULL BODY session, which loads
 *   the sore area like everything else -- the coach giving advice and
 *   contradicting it one screen later. Now area-aware: a sore back
 *   loads the posterior chain, hips and legs load the trunk, a shoulder
 *   loads the legs.
 *
 *   New field todayForm: what the person answered, before translation.
 *
 *   🔴 SEPARATE CACHE VERSION FROM v532, deliberately. v532 shipped
 *   PURPOSE-ARC-LABEL earlier in the same session; these changes landed
 *   on top of it. A device already holding v532 would never have
 *   re-fetched them.
 *
 * v532 - PURPOSE-ARC-LABEL. data/purpose.js.
 *
 *   purposeLine() read arc.aimLabel, a field that does not exist -- the
 *   arc stores aimId and the label comes from aimById(). The arc line
 *   always fell to a generic "your arc" and never named the aim. Found
 *   by driving the full flow, not by reading it.
 *
 * 16 Sep 2026 v531
 *
 * v531 - PURPOSE-ASK. ONE NEW FILE PRECACHED: js/data/purpose.js.
 *   store.js v73, Schema.md v1.66, checkin.js, coach-proposal.js,
 *   checkin-conversation.css.
 *
 *   The coach assumed the reason for training was always the arc. It
 *   now asks -- arc, a niggle, an area, general fitness, just moving --
 *   and then RECOMMENDS a form with a reason drawn from what the person
 *   has actually told it. No history, no recommendation.
 *
 *   ASK-KIND's "Something else today?" is removed; its store field
 *   becomes the answer to the second question.
 *
 *   New gate: tools/verify-purpose-ask.mjs. 166 gates.
 *
 * 16 Sep 2026 v530
 *
 * v530 - ASK-KIND + EXIT-LOOP. store.js v72, Schema.md v1.65,
 *   coach-proposal.js, today.js, six session views.
 *
 *   ASK-KIND: the coach never asked what kind of session somebody
 *   wanted. requestedSessionType overrides the arc for one session.
 *
 *   EXIT-LOOP: "exit without saving" already went to Today; Home
 *   re-routed straight back to the proposal. declinedProposalAt tells
 *   "interrupted" from "no, not this one".
 *
 *   New gate: tools/verify-ask-kind.mjs. 165 gates.
 *
 * 16 Sep 2026 v529
 *
 * v529 - BLANK-QUESTION. router.js v29.
 *
 *   Third attempt at the blank-screen check and the first two were
 *   guesses. It now asks whether the container is EMPTY rather than
 *   whether it has TEXT. check-in writes markup at once but its first
 *   words arrive up to 2.5s in, so both earlier versions failed it.
 *
 * 16 Sep 2026 v528
 *
 * v528 - BLANK-TIMING. router.js v28.
 *
 *   v517's empty-render check ran immediately after mount. check-in
 *   builds its conversation over time, so at that instant the container
 *   IS empty -- and a working view got the recovery screen. Deferred
 *   now, and only judged if that view is still on screen. Recovery
 *   extracted so both paths share one routine.
 *
 * 16 Sep 2026 v527
 *
 * v527 - DIC-SIGNAL. views/today.js, layouts/today.css.
 *
 *   The free arc invitation's aria-label said "part of the Plan" and
 *   its visible text did not, so a screen-reader user knew which tier
 *   it was and a sighted user did not. Named now, quietly, on the
 *   invitation -- and nowhere near the coach, because Locked Principles
 *   P1/P2 keep selling out of the coach's voice.
 *
 * 16 Sep 2026 v526
 *
 * v526 - CAPTURE-2. views/capture.js, components/capture.css.
 *
 *   A captured session credited the body channel only, so it could
 *   never light a capability strand -- 18 of the 30 in the library. One
 *   optional question at the end, "What was this, roughly?", makes the
 *   answer the person's rather than a guess.
 *
 * 16 Sep 2026 v525
 *
 * v525 - ALIAS-ONE. data/session-rationale.js, stretch-target.js.
 *
 *   Two condition-to-area alias tables, already diverged by one entry
 *   (achilles), and "achilles" is a real affectsAreas value -- so they
 *   genuinely disagreed about which exercises load it. Merged into one,
 *   owned by session-rationale.js where the threshold lives.
 *
 *   Proven behaviour-identical before merging: "achilles" is in no
 *   TARGET_AREA, so the stretch side resolves exactly as before.
 *
 * 16 Sep 2026 v524
 *
 * v524 - INTENSITY-SPACE. data/workoutGenerator.js,
 *   views/coach-proposal.js.
 *
 *   resolveIntensity() returns low|moderate|high; intensityParams is
 *   keyed recovery|gentle|moderate|challenging. Only "moderate" existed
 *   in both, so low and high fell through the moderate fallback and a
 *   check-in saying exhausted produced the same session as one saying
 *   flying. Translated at the boundary.
 *
 *   New gate: tools/verify-intensity-space.mjs. 164 gates.
 *
 * 16 Sep 2026 v523
 *
 * v523 - CAPTURE-1. TWO NEW FILES PRECACHED: js/views/capture.js and
 *   css/components/capture.css.
 *
 *   Build as you go, or log what you just did. One picker, two targets
 *   per result: the name walks the exercise card, "just log it" adds it
 *   straight to the list. Reached from the Your own room.
 *
 *   It writes lastFinishedSession and calls logActivity() like every
 *   other session, so the arc credits it in full.
 *
 *   New gate: tools/verify-capture.mjs. 163 gates.
 *
 * 16 Sep 2026 v522
 *
 * v522 - ARC-EVERYTHING. store.js v71, data/aims.js, views/today.js,
 *   Schema.md v1.64.
 *
 *   Everything now counts towards the arc. markZonesWorked() had one
 *   caller in the whole app, so the arc could only see stretching; and
 *   `lit` asked only about zones, which 18 of 30 strands do not have,
 *   so those could never light at all.
 *
 *   Two channels now: areas worked, and the type of session done. Both
 *   credited from logActivity(), the single write path.
 *
 *   New gate: tools/verify-arc-everything.mjs. 162 gates.
 *
 * 16 Sep 2026 v521
 *
 * v521 - ALWAYS-CORE. store.js v70, Schema.md v1.63.
 *
 *   logActivity() now stamps sessionType onto the entry. Schema.md has
 *   said it did since 06 Sep; nothing wrote it, so
 *   recentSessionTypes() was permanently empty and the session-type
 *   rotation was a deterministic pick of the arc's first type. Core,
 *   every session.
 *
 *   New gate: tools/verify-always-core.mjs. 161 gates.
 *
 * 16 Sep 2026 v520
 *
 * v520 - YOUR-OWN-CREATE. views/today.js.
 *
 *   "Build your first" existed only in the empty branch of the Your own
 *   room, so once a session was saved there was no way to build
 *   another. A ghost "Build another" button now sits under Start in the
 *   populated branch.
 *
 * 16 Sep 2026 v519
 *
 * v519 - STRETCH-VIA-COACH. ONE NEW FILE PRECACHED:
 *   js/stretch-target.js.
 *
 *   A coach-proposed stretch session routes to workout.js, so the
 *   target question built into yoga-session.js was unreachable from the
 *   1-to-1 path. TARGET_AREAS, impliedTarget() and the sort now live in
 *   a shared module; both paths import it and neither owns it.
 *
 *   The coach path orders silently from the check-in and says so on the
 *   card. It does not ask -- a four-option question on a proposal card
 *   turns a proposal into a form.
 *
 *   New gate: tools/verify-stretch-coach.mjs. 160 gates.
 *
 * 16 Sep 2026 v518
 *
 * v518 - ARC-VISIBLE. coach-proposal.js and coach-proposal.css.
 *
 *   The proposal screen now names the arc it was built from, using the
 *   aim label already shown on Today. The arc has shaped these
 *   proposals since the programme engine landed and nothing said so.
 *
 *   It names the ARC, not a strand: strands[0] is the first in the arc,
 *   not the one today's session serves, and naming it would be a claim
 *   the screen cannot check.
 *
 * 16 Sep 2026 v517
 *
 * v517 - ABYSS. router.js v27.
 *
 *   A blank screen with a dead home button. Three faults, compounding:
 *   the session guard outlived its view so the escape hatch rendered a
 *   confirm card into a wiped container; an empty render was not
 *   treated as a failure; and the recovery button used an inline
 *   onclick referencing a global.
 *
 *   The router now dismounts the guard on every navigation, treats an
 *   unpainted container as a failure, builds and binds its recovery
 *   button, and reports a six-route breadcrumb with any failure.
 *
 *   New gate, not precached: tools/verify-abyss.mjs. 159 gates.
 *
 * 16 Sep 2026 v516
 *
 * v516 - GATE-BOX + DIC-FREE. css/base/reset.css, session-shared.css,
 *   views/checkin.js.
 *
 *   EVERY CHECKBOX IN THE APP WAS INVISIBLE. reset.css stripped
 *   `appearance` from every input; on a checkbox that deletes the box.
 *   Four controls affected, including the onboarding consent box for
 *   the Privacy Policy and Terms.
 *
 *   The drop-in coach question is free-only, per destination
 *   architecture section 8. It was firing on the Plan, where the coach
 *   should be deciding from the arc rather than asking.
 *
 *   New gate, not precached: tools/verify-gatebox.mjs. 158 gates.
 *
 * 16 Sep 2026 v515
 *
 * v515 - CARD-6. NO NEW APP FILES. data/session-rationale.js.
 *
 *   "Your glutes IS sore today" -- a fault the CARD-5 blueprint
 *   specified as fixed, conversation reported as done, and the testing
 *   schedule listed as a check. session-rationale.js was never in a
 *   commit. Now "felt sore", which is number-agnostic.
 *
 *   The caution also varied: two consecutive exercises working the same
 *   sore area carried identical wording. Three variants, chosen by
 *   exercise id so the sentence is stable across re-renders.
 *
 *   New gate, not precached (tools/ never is):
 *   tools/verify-card6.mjs. 157 gates.
 *
 * 16 Sep 2026 v514
 *
 * v514 - STRETCH-WHY. NO NEW APP FILES. yoga-session.js and
 *   session-shared.css.
 *
 *   One line under a pose name saying why it is in today's session, and
 *   only where the answer is not already on screen. The poses that do
 *   NOT match the chosen target had no stated reason, and they are the
 *   ones Graeme skipped.
 *
 *   New gate, not precached (tools/ never is):
 *   tools/verify-stretch-why.mjs. 156 gates.
 *
 * 16 Sep 2026 v513
 *
 * v513 - SAVE-HANDOFF. NO NEW FILES. store.js v69, save-block.js,
 *   yoga-session.js.
 *
 *   lastFinishedSession is the one way a session view hands what just
 *   happened to reflect.js. yoga-session.js no longer carries a save
 *   implementation of its own -- it writes the record and reflect.js
 *   offers the save, like every other session.
 *
 *   Schema.md v1.62 first, then the code that reads the field.
 *
 * 16 Sep 2026 v512
 *
 * v512 - CARD-LOCAL. NO NEW FILES. exercise-card.js v11 and
 *   morning-session.js.
 *
 *   The oldest open safety item. morning-session.js renders its
 *   exercises from a local card and carried no caution and no
 *   hurt-and-ache at all -- logged red 13 Sep, open since. GATE-ALL made
 *   it survivable; between gate occasions the screen still had nothing.
 *
 *   hurtBlock() is exported from the shared card and rendered on the
 *   local one: one implementation, one copy of the words.
 *
 * 16 Sep 2026 v511
 *
 * v511 - SAVE-ALL. ONE NEW FILE PRECACHED: js/save-block.js.
 *
 *   "Keep this one?" now appears on reflect.js -- the one screen every
 *   session ends on -- instead of only at the end of a yoga session. It
 *   renders when the session is savable and stays silent when it is
 *   not, so a walk gets nothing without a list saying so.
 *
 *   PRECACHING MATTERS HERE: reflect.js imports it, and reflect.js is
 *   where eleven session views land. A module that fails to load takes
 *   the end of every session down with it.
 *
 * 16 Sep 2026 v510
 *
 * v510 - GATE-TAPER + CARD-DECIDE. NO NEW FILES. safety-gate.js v2,
 *   exercise-card.js v10.
 *
 *   The gate now fires every session for the first five acknowledgements
 *   of the current wording, then every 30 days -- counted in sessions
 *   rather than days so everyone gets the same floor regardless of how
 *   often they train. A text change restarts it.
 *
 *   The hurt-and-ache disclosure is open on DECIDE and closed on the
 *   other three pages, so the 29 days between gates are not carried by a
 *   row nobody opens.
 *
 * 16 Sep 2026 v509
 *
 * v509 - STRETCH-FOCUS. NO NEW APP FILES. yoga-session.js and
 *   session-shared.css.
 *
 *   Stretch sessions had no target. Graeme did the triage by hand --
 *   skipping poses that were not serving his lower back and keeping the
 *   ones that were -- and said users should not have to find a way.
 *
 *   A target row sits above the existing style cards: Back and hips,
 *   Legs, Shoulders and arms, All over. Preselected from the check-in,
 *   so the common case is one tap. All 67 stretch and mobility poses
 *   already carried affectsAreas, so this was wiring, not tagging.
 *
 *   The target SORTS rather than filters. Nothing is removed.
 *
 *   New gate, not precached (tools/ never is):
 *   tools/verify-stretch-focus.mjs. 154 gates.
 *
 * 16 Sep 2026 v508
 *
 * v508 - PROPOSAL-LOC. NO NEW APP FILES. coach-proposal.js v27.
 *
 *   Two of the three cards on the proposal screen were never generated.
 *   A leftover `while (options.length < 3)` padded the list from
 *   _getFallbackOption(index), a fixed array of Mobility / Breathing /
 *   Short walk with exercises: [] on every entry. TWO-ENGINE cut the
 *   engine to one built session on 06 Sep and left the loop behind.
 *
 *   Alternates now go through buildSession() with the same
 *   location-scoped equipment and available time as the primary. Where
 *   the engine cannot produce one, the slot is dropped.
 *
 *   New gate, not precached (tools/ is never precached):
 *   tools/verify-proposal-loc.mjs. 153 gates.
 *
 * 16 Sep 2026 v507
 *
 * v507 - GATE-ALL. NO NEW FILES. Eight session views now mount the
 *   safety gate: yoga, breathing, quiet (mindful mode), walk, running,
 *   cycle, swim and the class player.
 *
 *   CARD-5 wired the five views that use the shared exercise card and
 *   verify-card5 pinned that list at five, claiming it was every
 *   movement view. It was every view the grep found. Graeme went to
 *   stretch the next morning and got no gate at all.
 *
 *   js/safety-gate.js was already precached at v506, which is the only
 *   reason this is a cache bump rather than a precache change. Eleven
 *   files touched, none new.
 *
 * 15 Sep 2026 v506
 *
 * v506 - CARD-5 / SAFETY-GATE. ONE NEW FILE PRECACHED: js/safety-gate.js.
 *   Nine files touched: store.js, exercise-card.js, today.js, four
 *   session views, and two stylesheets.
 *
 *   The hurt-and-ache guidance stops being open on all four exercise
 *   pages -- forty renders of the same two paragraphs in a ten-exercise
 *   session -- and becomes a closed disclosure on the card plus a
 *   session-level gate where it is read once and acknowledged.
 *
 *   OFFLINE MATTERS MORE HERE THAN USUAL. If safety-gate.js fails to
 *   load, the views that import it fail to load, and a session that
 *   cannot start is the whole product not starting. It is precached for
 *   that reason, not for speed.
 *
 * 13 Sep 2026 v505
 *
 * v505 - EQUIP-STAIR. session-builder-ui.js. The stair climber can be
 *   declared in the builder's own kit list. Already precached; cache bump
 *   only.
 *
 * 13 Sep 2026 v504
 *
 * v504 - ENERGY-1 and the FEED-1 reader. session-builder.js,
 *   exercise-card.js and data/session-rationale.js. A low day asks less
 *   energy; "that was too hard" finally reaches a decision. All already
 *   precached; cache bump only.
 *
 * 13 Sep 2026 v503
 *
 * v503 - CONTRA-FIX. Four exercise data files. Fourteen entries inherit
 *   their gentler sibling's exclusions; this only ever removes offers.
 *   Already precached; cache bump only.
 *
 * 13 Sep 2026 v502
 *
 * v502 - CARD-4. The exercise card becomes four pages -- decide, watch,
 *   do, note -- the hazard cluster moves to a page of its own, and an
 *   image slot arrives on DO with a placeholder that has an enforced
 *   expiry. All six touched files (exercise-card.js, workout.css and the
 *   four card players) were already precached; cache bump only.
 *
 * 12 Sep 2026 v501
 *
 * v501 - SEARCH-1b. session-builder-ui.js and session-shared.css. A search
 *   box in the swap sheet. muscle-search.js was precached at v498 and now
 *   has its first caller. Cache bump only.
 *
 * 12 Sep 2026 v500
 *
 * v500 - PRAC-2. practice-library.js. The 136 practices that were reachable
 *   by nothing now appear, in eight groups. Already precached; cache bump
 *   only.
 *
 * 12 Sep 2026 v499
 *
 * v499 - GYM-MIX-1. session-builder.js. A ninth session type, Gym: one long
 *   machine block then lifting. Already precached; cache bump only.
 *
 * 12 Sep 2026 v498
 *
 * v498 - SEARCH-1a. NEW FILE precached: js/data/muscle-search.js, the
 *   everyday and technical words for each body area. Nothing imports it
 *   yet -- the search input is SEARCH-1b -- but a file on disk and not in
 *   this list is an offline launch failure waiting for the day something
 *   does.
 *
 * 12 Sep 2026 v497
 *
 * v497 - TIMER-2. exercise-timing.js, workout.js and workout.css. A counted
 *   exercise shows its sets and reps and a set counter that moves, instead
 *   of a countdown labelled with a set it never reaches. All already
 *   precached; cache bump only.
 *
 * 11 Sep 2026 v496
 *
 * v496 - PROPOSAL-3. session-builder.js and coach-proposal.js. A low-energy
 *   day builds a smaller working section. Both already precached; cache
 *   bump only.
 *
 * 11 Sep 2026 v495
 *
 * v495 - ADAPT-1. exercise-card.js, prescribed-session.js, workout.css and
 *   three exercise files. "Other ways to do this" on the card. All already
 *   precached; cache bump only.
 *
 * 08 Sep 2026 v494
 *
 * v494 - SCOPE-1. privacy.js and onboarding-thread-data.js. The app says
 *   what it is not for -- named in Terms, described without naming in
 *   onboarding. Both already precached; cache bump only.
 *
 * 08 Sep 2026 v493
 *
 * v493 - GUIDANCE-1. store.js v67, today.js v39, club-rooms.css v5. The
 *   general-guidance line returns every thirty days. All already
 *   precached; cache bump only.
 *
 * 08 Sep 2026 v492
 *
 * v492 - TARGET-3. progress.js v15. The weekly target is shown only if
 *   the person set one. Already precached; cache bump only.
 *
 * 08 Sep 2026 v491
 *
 * v491 - LOG-CLASS-1. class-player.js v3, progress.js v14. A class that
 *   was done now reaches Progress, and finishing one reaches the coach
 *   moment like every other session. Both already precached; cache bump
 *   only.
 *
 * 08 Sep 2026 v490
 *
 * v490 - ROUND-TWO-2. class-steady-round-002.js v5. The second round is
 *   cued the same as the first. Already precached; cache bump only.
 *
 * 08 Sep 2026 v489
 *
 * v489 - TIMETABLE-1. TWO NEW FILES PRECACHED: the class timetable and
 *   its stylesheet. The Guided class room now reaches the classes it is
 *   named for -- seven playable classes that nothing in the app could
 *   get to.
 *
 * 08 Sep 2026 v488
 *
 * v488 - A11Y-HOME. today.js v37, club-rooms.css v4. Each room on Home
 *   is wrapped in a heading, so the page everybody starts on can be
 *   navigated by heading. Both already precached; cache bump only.
 *
 * 08 Sep 2026 v487
 *
 * v487 - PLAYER-1 / PACING-1. TWO NEW FILES PRECACHED: the class player
 *   view and its stylesheet. Seven classes existed as data nothing could
 *   play; this is the screen that plays them, and the timing model that
 *   makes the number on their cards true.
 *
 * 08 Sep 2026 v486
 *
 * v486 - CLASS-6. NEW FILE PRECACHED: class-unsticking-007.js. Seven
 *   classes live. "See you Thursday" removed on Graeme's call before it
 *   ever shipped.
 *
 * 08 Sep 2026 v485
 *
 * v485 - CLASS-5. TWO NEW FILES PRECACHED: class-standing-up-005.js and
 *   class-out-006.js. Six classes live; 26 of 33 aims now have at least
 *   one served strand.
 *
 * 08 Sep 2026 v484
 *
 * v484 - CLASS-4. NEW FILE PRECACHED: js/data/classes/class-bending-004.js.
 *   Class 004 "Bending" is live, which completes Graeme's arc: trunk
 *   strength, a back that copes, trusting your body again.
 *
 *   Caught by verify-precache-check.mjs again — fourth new file the verify-*
 *   suite could not see.
 *
 * 08 Sep 2026 v483
 *
 * v483 - CLASS-3. class-contract.js v5. `walking` is a position, and a
 *   class with no movement beats must declare its own flags because the
 *   safety filter cannot see it. Already precached; cache bump only.
 *
 * 08 Sep 2026 v482
 *
 * v482 - CLASS-2b. class-contract.js v4, class-ground-001.js v3,
 *   class-stopping-early-003.js v2. All three classes now have a lighter
 *   variant, and two carry alternative lines for the sentences that are
 *   only true on the full day. Already precached; cache bump only.
 *
 * 08 Sep 2026 v481
 *
 * v481 - CLASS-2. class-contract.js v3, class-steady-round-002.js v3.
 *   The lighter variant: a not-great day runs the class with sections
 *   left out rather than a second script. Both already precached; cache
 *   bump only.
 *
 * 08 Sep 2026 v480
 *
 * v480 - CLASS-1b. class-contract.js v2, class-steady-round-002.js v2.
 *   The length on a class card is derived from its content and rounded
 *   up, so it can never read shorter than the class runs. Both already
 *   precached; cache bump only.
 *
 * 08 Sep 2026 v479
 *
 * v479 - CLASS-1. FIVE NEW FILES PRECACHED: js/data/class-contract.js
 *   and the four under js/data/classes/. The guided class data contract
 *   and the three written classes as data.
 *
 *   Caught by verify-precache-check.mjs, which sits outside the verify-* suite.
 *   Third time it has caught a new file the 133 gates could not.
 *
 * 08 Sep 2026 v478
 *
 * v478 - A11Y-HEADER. Eleven view files plus session-shared.css v8. The
 *   screen title in every session view is a real heading now. All
 *   already precached; cache bump only.
 *
 * 08 Sep 2026 v477
 *
 * v477 - OWN-1. today.js v36, css/components/club-rooms.css v3. The
 *   Your own card counts what is still in the library rather than what
 *   was saved, and offers no Start button when there is nothing left to
 *   start. Both already precached; cache bump only.
 *
 * 08 Sep 2026 v476
 *
 * v476 - LOCATION-1. session-builder.js v49, coach-proposal.js v25,
 *   css/components/coach-proposal.css v9. One to one now builds against
 *   the kit you have WHERE YOU ARE, instead of the union of your home
 *   and gym lists, and shows that assumption with a way to change it.
 *   All already precached; cache bump only.
 *
 * 08 Sep 2026 v475
 *
 * v475 - SAVED-2. Saved sessions can be edited and deleted.
 *   session-builder.js v48, session-builder-ui.js v20,
 *   views/saved-sessions.js v3, data/saved-sessions.js v2,
 *   css/components/club-rooms.css v2. All already precached; cache bump
 *   only.
 *
 * 08 Sep 2026 v474
 *
 * v474 - PROGRESS-2. progress.js v12 -> v13. The shapes section heading
 *   is an h2, so the outline no longer reads h1 > h3 > h2. Already
 *   precached; cache bump only.
 *
 *   Device pass complete: 8 of 8.
 *
 * 08 Sep 2026 v473
 *
 * v473 - TIMER-1. workout.js v17 -> v18, workout.css v12 -> v13. The
 *   countdown reaching zero now announces itself instead of silently
 *   changing the screen under somebody mid-exercise. Both already
 *   precached; cache bump only.
 *
 * 08 Sep 2026 v472
 *
 * v472 - SAVE-1. session-builder-ui.js v18 -> v19. The save
 *   confirmation moved out of the form that hides it on success, so a
 *   successful save is now visible and announceable instead of leaving
 *   the block blank. Already precached; cache bump only.
 *
 * 08 Sep 2026 v471
 *
 * v471 - SAVED-1 / SAVED-1b. NEW FILE PRECACHED:
 *   js/views/saved-sessions.js. Saved sessions now have a list of their
 *   own; the Your own room's counted button leads to it instead of to
 *   the builder. today.js and router.js also changed.
 *
 *   The new view was caught by verify-precache-check.mjs, not by the 128 verify
 *   gates -- that tool sits OUTSIDE the verify-* suite. A view that is
 *   routed to but not precached fails on offline launch, which is the
 *   one condition this file exists for.
 *
 * 08 Sep 2026 v470
 *
 * v470 - ROLE-1. session-builder.js v46 -> v47, workout.js v16 -> v17.
 *   Both builders stamp `role` at assembly; the card no longer prints
 *   the word UNDEFINED in its badge, class attribute or aria-label.
 *   Both already precached; cache bump only.
 *
 *   NOTE FOR ANYONE READING A STALE SESSION: exercises inside a
 *   `generatedSession` cached before this version carry no role. The
 *   view suppresses the badge for those rather than printing anything.
 *
 * 08 Sep 2026 v469
 *
 * v469 - STUCK-1. The coach-proposal panel's close button no longer
 *   sits underneath the escape hatch, so the screen can be left.
 *
 * v468 - CHECKIN-3 / PROPOSAL-1/2. checkin.js v16 -> v17,
 *   coach-proposal.js v23 -> v24. The One to one journey: the coach
 *   asked about sleep and opened the feeling word panel; the proposal
 *   printed "1 movements" and mixed bare numbers with range strings in
 *   one column; and Start Session bounced through Home before reaching
 *   the session. Both files already precached; cache bump only.
 *
 * 08 Sep 2026 v467
 *
 * v467 - QUICK-BUILD-2/3. session-builder-ui.js v17 -> v18. The quick
 *   scaffold had never rendered for anybody: onMount() set the phase and
 *   nothing re-rendered, so a time chip opened the type picker. Change
 *   buttons now return to the scaffold, and the kit line reads the
 *   location-scoped list instead of the flat merged field. Row buttons
 *   gain accessible names. Already precached; cache bump only.
 *
 * 06 Sep 2026 v466
 *
 * v466 - ARC-PLAIN. Strand rows are plain text, lit or muted. Room
 *   titles and group headings are teal.
 *
 * v465 - ARC-LED. Home leads with the arc; the four rooms are collapsed
 *   rows beneath it and nothing is suggested.
 *
 * v464 - DEVICE-2. The orientation line names the right control on each
 *   tier, and the empty Guided class card no longer promises a course.
 *
 * v463 - DEVICE-1. The orientation line names a room that exists, and
 *   the arc panel no longer claims full coverage of no strands.
 *
 * v462 - GUIDED-COPY. The Guided class card describes the twelve-week
 *   shape it actually has, instead of a course that does not exist yet.
 *
 * v461 - QUICK-INPUTS. Quick build records what the coach consulted
 *   when it chose the session type.
 *
 * v460 - PROGRESS. Progress shows the shapes of session you have been
 *   doing, from the session type recorded on every built session.
 *
 * v459 - HATCH-OVERLAP. The escape hatch is opaque and the top-right
 *   corner is reserved, so it no longer covers the exercise counter or
 *   the check-in bubbles.
 *
 * v458 - CONSTRAINT-CLAIM. The coach no longer says it worked around a
 *   sore area when it did not.
 *
 * v457 - QUICK-BUILD. The time chip now leads to a single scaffold
 *   screen showing what the coach assumed, rather than six question
 *   phases.
 *
 * v456 - YOUR-OWN. Sessions you build can be named and kept, and the
 *   Your own room lists them.
 *
 * v455 - PLAN-PICKER-TIER. The twelve-week programme picker leaves
 *   onboarding for the Guided class room, and the programme stops
 *   shaping free users' sessions.
 *
 * v454 - CLUB-SHELL. The four rooms on the Plan home screen, added
 *   above the existing tiles rather than replacing them.
 *
 * v453 - DURATION-STR. Exercise rest is seconds as a number across the
 *   whole library, and the in-session rest timers no longer fail
 *   silently on a text value.
 *
 * v452 - TWO-ENGINE. The coach route builds through session-builder.js
 *   instead of workoutGenerator.js. Eight session types instead of
 *   three, stretch reachable, and the person's variety and preference
 *   settings finally read on the route the coach uses.
 *
 * v451 - HOME-DOORS and ESCAPE-Z. The session doors return to the Plan
 *   Home screen, and the escape hatch is raised above every modal in the
 *   app so it can be tapped from the coach-proposal panel.
 *
 * v450 - CR-5 and CR-4a. Hurt-and-ache guidance on every exercise card;
 *   general pre-start statement on the closing onboarding step.
 *
 * v449 - ACK-NAME. The single-condition onboarding acknowledgement no
 *   longer renders the raw store id in the coach's line. Two sessions
 *   both reached for v448; this is the later of the two, renumbered
 *   rather than overwriting the other's entry.
 *
 * v448 - PATTERN-TAGS and CONTENT-GAP-1. Nine new strength entries and
 *   three corrected tags in js/data/exercises/strength.js. Content only:
 *   no new files, so the precache list below is unchanged and this is a
 *   cache bump so devices pick up the library. Rebased onto CR-3 rather
 *   than racing it for v447.
 *
 * v447 - CR-3. Hypermobility caveat, shared by onboarding and the
 *   Settings conditions editor from one source of text.
 *
 * v446 - CR-2. Out-of-scope card for me-cfs and long-covid, on both
 *   session entry points, ahead of the SEVERE-1 Gentle Care bypass
 *   because Gentle Care offers a walk. No override.
 *
 * v445 - CR-1. chronic-fatigue split into persistent-fatigue, me-cfs and
 *   long-covid. conditions.js v1.6, store.js v64 with a one-way
 *   migration to persistent-fatigue only.
 *
 * v444 - CARD-TDZ and SKIP. exercise-card.js v4 and gym-programme.js v12.
 *   The bump matters more than most: every device on v443 or earlier is
 *   running an exercise card that THROWS on every call, so workout,
 *   gym-programme, core-session and prescribed-session all fail to
 *   mount. Until this cache lands, the app has no working session
 *   screen at all.
 *
 *   Also adds css/layouts/goal-review.css to the precache list below.
 *   sw.js v398 claimed it did not need listing because main.css @imports
 *   it and main.css is precached. That reasoning is wrong: an @import
 *   fires its own request, and the fetch handler only falls back to the
 *   cached shell for mode === "navigate", so offline the request simply
 *   fails. Its ten sibling layout files were all listed; this one was
 *   the exception, and tools/verify-verify-precache-check.mjs had been red on main
 *   because of it. It self-heals via the runtime cache.put on the first
 *   online load, but that window reopens on EVERY cache bump, which is
 *   what made it worth a line rather than a comment.
 *
 * v443 - STRETCH-VARY. session-builder-ui.js v14 routes stretch to
 *   triggerBuild(). Devices on an older cache keep getting the same
 *   stretch session every time, which is the fault this closes.
 *
 * v442 - ARC-DOOR. today.js v25 gates arcPanel() by tier internally.
 *   Free rendered the full arc through an ungated second call site; the
 *   cache must turn over or free devices keep serving the leak.
 *
 * v441 - TIER-VISIBLE. settings.js v36 adds a visible "Your plan" line
 *   to Settings > Profile. The cache must turn over or devices keep
 *   serving a Settings screen that cannot tell you which tier you are
 *   in -- the precise fault this release closes.
 *
 * v440 - SURFACE-TOKEN. --color-surface was referenced 51 times across
 *   15 files and defined nowhere; 33 uses had no fallback, so those
 *   surfaces rendered with no background. Second instance of this exact
 *   fault (--color-bg-elevated, August), so tools/verify-surface.mjs now
 *   gates the class rather than the instance.
 *
 *   Eight uses were `color:`, not `background:` -- a background token
 *   doing a text job. Defining the token alone would have taken the
 *   onboarding chips to 1.41:1. They were ALSO already broken: 1.07:1 in
 *   the light scheme, a live WCAG 1.4.3 failure found while fixing
 *   something else. Repointed to --color-text, which adapts per scheme.
 *
 *   css/base/variables.css v4 -> v5. onboarding-thread.css v5 -> v6.
 *   sheet-manager.css v2 -> v3. New tools/verify-surface.mjs. 105 gates.
 *
 * v439 - DUPE-SECTION. One exercise, one appearance. No new files:
 *   session-builder.js v45 dedupes across sections in the
 *   self-directed builder, which had been placing an exercise twice
 *   in 28 of 32 type x duration combinations. Cache bump only.
 *
 * v438 - SWAP-1. The candidate picker is gone from the daily flow; the
 *   preview leads and swaps sit behind it, by body area, from the pool
 *   the session was built from. NO NEW FILES: session-builder.js v44,
 *   session-builder-ui.js v13 and session-shared.css v7, all three
 *   already precached. Cache bumped so the deleted picker cannot
 *   survive on a stale install.
 *
 * 05 Sep 2026 v437
 *
 * v437 - TRUTHFULNESS. Three fixes: sore zones read today's check-in
 *   rather than the standing conditions list; arc coverage starts when
 *   the arc does; the arc's Back returns to Home. No new files.
 *
 * 05 Sep 2026 v436
 *
 * v436 - TIER-HOME. Free and Plan Home become different screens. No
 *   new files; today.js and today.css only.
 *
 * 05 Sep 2026 v435
 *
 * v435 - ARC-RENAME regression fix. session-builder-ui.js was reading
 *   store.get("stretchArc"), a field store.js v63 renamed to "arc". It
 *   returned {} silently, so the arc's uncovered-zone line could never
 *   appear. No new files.
 *
 * 03 Sep 2026 v434
 *
 * v434 - LOBBY-1c. The split. No new files; today.js, coach-proposal.js
 *   and today.css. A stale shell would keep the old Home entirely.
 *
 * 03 Sep 2026 v433
 *
 * v433 - SITUATIONS. aims.js v2 (33 aims, 30 strands) and arc-setup
 *   filtering. No new files.
 *
 * 03 Sep 2026 v432
 *
 * v432 - LOBBY-1b. No new files. Home gains the arc and loses the week
 *   counter; my-programme.js shows the arc; today.css gains the panel.
 *
 * 03 Sep 2026 v431
 *
 * v431 - ARC-3-SETUP. New file js/views/arc-setup.js, precached.
 *   store.js v63: stretchArc renamed to arc and extended.
 *
 * 03 Sep 2026 v430
 *
 * v430 - AIM-VOCAB. New file js/data/aims.js, precached. Data only, not
 *   yet read by any view -- ARC-3-SETUP is what will consume it.
 *
 * 03 Sep 2026 v429
 *
 * v429 - LOBBY-1a. No new files. Home splits its doors into session
 *   tiles and reference rows; today.css gains the row styling.
 *
 * 03 Sep 2026 v428
 *
 * v428 - ZONE-WEIGHTING. No new files; session-builder.js only. A stale
 *   shell would keep treating an incidental area as a primary target.
 *
 * 03 Sep 2026 v427
 *
 * v427 - ARC-2. New file js/views/stretch-arc.js, precached. Omitting it
 *   would leave the Mobility door pointing at a route the shell does not
 *   hold.
 *
 * 02 Sep 2026 v426
 *
 * v426 - STRETCH-FLOW, CUE-UNPIN, SORE-ZONE, BANNER-SCOPE. CSS changed
 *   and the stretch path lost two screens, so a stale shell would keep
 *   asking for equipment a stretch session never uses.
 *
 * 02 Sep 2026 v425
 *
 * v425 - ARC-3 + SELECT-MERGE. Zone focus now leads selection in both
 *   paths. No new files.
 *
 * 31 Aug 2026 v424
 *
 * v424 - ARC-1 correction. The zone prefill read
 *   strategicGoal.primaryGoal, which nothing in the app writes, so the
 *   arc never leaned. Now reads `goals`. No new files.
 *
 * 31 Aug 2026 v423
 *
 * v423 - ARC-1. New file js/data/stretch-goal-zones.js, precached.
 *   store.js v62. Omitting the new file from SHELL_URLS would leave the
 *   builder importing something the shell does not hold -- the INF-CACHE
 *   failure again.
 *
 * 31 Aug 2026 v422
 *
 * v422 - ZONE-1. Body-zone stretch picker. store.js v61 (new field
 *   sessionZoneFocus), a new builder phase, new CSS. No new files.
 *
 * 31 Aug 2026 v421
 *
 * v421 - CHECKIN-GATE + BACK-DOOR. store.js v60, and the Stretch card
 *   now gates on today's check-in. A stale shell would keep letting
 *   somebody into a stretch session with no pain data at all.
 *
 * 31 Aug 2026 v420
 *
 * v420 - STRETCH-DOOR. A Stretch card on the Mobility & Conditioning
 *   landing screen. No new files.
 *
 * 31 Aug 2026 v419
 *
 * v419 - SECTION-RULES. No new files; session-builder.js gains a
 *   per-type, per-section filter. A stale shell would keep serving
 *   Wrist CARs before a leg session and Monster Walk before a stretch.
 *
 * 31 Aug 2026 v418
 *
 * v418 - STRETCH-3 + PICKER-GROUP. No new files. CSS changed and the
 *   session-type picker is now grouped, so a stale shell would show the
 *   old flat list and the old stretch pools.
 *
 * 31 Aug 2026 v417
 *
 * v417 - RETIRE-INTENTION + BACK-STACK. js/views/intention.js is DELETED
 *   and removed from SHELL_URLS. A stale shell would still hold the old
 *   file and the old router, so this bump matters more than most: an
 *   un-updated install would keep landing people on the retired screen.
 *
 * 31 Aug 2026 v416
 *
 * v416 - CHECKIN-EXIT. checkin-mini.js both exits now return to today
 *   rather than intention. No new files.
 *
 * 31 Aug 2026 v415
 *
 * v415 - BYPASS-DOOR, BYPASS-RED, SPLIT-ORDER, and a STRETCH-1
 *   correction. No new files. CSS changed (session-shared.css v6) and
 *   the builder's render path changed, so a stale shell would keep
 *   asking the severe question at the end instead of the door.
 *
 * 31 Aug 2026 v414
 *
 * v414 - STRETCH-1. An eighth session type. No new files: session types
 *   are data inside session-builder.js, which is already precached. The
 *   bump is so a stale shell does not offer seven types while the rest
 *   of the app knows about eight.
 *
 * 31 Aug 2026 v413
 *
 * v413 - CARD-3 device-test fixes. lastLine() returns markup, not a
 *   plain string, and its no-data case returns a populated paragraph
 *   rather than "" -- so the card printed the tags on screen and treated
 *   "no note yet" as data. Both fixed. The hazard list gets a rose box.
 *   CSS and a token changed, so the shell must not serve the old ones.
 *
 * 31 Aug 2026 v412
 *
 * v412 - CARD-3 follow-up. Cross-view navigation bug. Every view binds
 *   xcard:page on the shared #app root and none unbinds, so a handler
 *   from a view visited earlier stays live: Back inside a core session
 *   fired workout.js's handler too and navigated out of the session.
 *   Each handler now ignores cards that are not its own, by the prefix
 *   already carried in the event detail. Found on review before device
 *   test, not by a gate -- assertion 11 is now that gate.
 *
 * 31 Aug 2026 v411
 *
 * v411 - CARD-3. No new files to precache. exercise-card.js is already
 *   in SHELL_URLS; it changed shape from three tabs to three pages, and
 *   the views now pass `page` and named slots instead of `running` and
 *   layer slots. The bump exists to stop a stale shell serving the v2
 *   card against views that speak v3 -- a card that renders a tablist
 *   for a view expecting a page would put the hazard list back behind a
 *   tab, which is the exact regression CARD-3 closes.
 *
 *   HEADER TIDIED. A CARD-1 note reading "v407, 29 Aug 2026" had been
 *   prepended ABOVE this block rather than folded into it, so the first
 *   thing anybody read at the top of this file was a version three
 *   behind the one in CACHE_NAME. It is now in the history below, in
 *   date order, where it belongs.
 *
 * 31 Aug 2026 v410
 *
 * v410 - CARD-2. No new files. exercise-card.js is already precached; it
 *   changed shape from disclosures to three layers, so the bump is to
 *   stop a stale shell serving v1 against views that now pass slots.
 *
 * 31 Aug 2026 v409
 *
 * v409 - TIME-1. New js/exercise-timing.js, precached. One answer to
 *   "does this exercise need a clock", replacing three views that each
 *   had their own and disagreed.
 *
 * 29 Aug 2026 v408
 *
 * v408 - CHECKIN-2a. No new files to precache; the change is inside
 *   store.js, conditions.js, checkin.js and checkin.css, all already in
 *   SHELL_URLS. The bump is for the store migration: _migrateConditionMeta
 *   runs on load, and a stale shell would keep running the old store
 *   against new data.
 *
 * 29 Aug 2026 v407
 *
 * v407 - CARD-1. New js/exercise-card.js, precached. It is the shared
 *   exercise card: one renderer for workout, core-session,
 *   prescribed-session and gym-programme, replacing four copies that had
 *   already drifted apart. Omitting it from SHELL_URLS would have left
 *   every card-shaped view importing a file the shell does not hold --
 *   the INF-CACHE failure again, where 40 files were missing from the
 *   precache and nothing said so.
 *
 * 26 Aug 2026 v406
 * SWAP-0. Cache bump only -- js/data/exercises/index.js,
 * js/views/gym-programme.js and css/components/workout.css are all
 * already precached, and no new shipped file exists (the gate lives in
 * tools/, which is build-time only). The bump is what carries the swap
 * control to a device already holding the old versions.
 *
 * 22 Aug 2026 v405
 * WEIGHT-1b complete. Cache bump only -- progress.js and its stylesheet
 * are already precached. The bump carries the weight log and the
 * sustained-rate note, and with them the first caller
 * observedRateBreach() has ever had.
 *
 * 22 Aug 2026 v404
 * WEIGHT-1b weight target. Cache bump only -- my-programme.js and its
 * stylesheet are already precached. The bump carries the target field
 * and, with it, the first caller validateWeightTarget() has ever had.
 *
 * 22 Aug 2026 v403
 * WEIGHT-1b (Settings half). Cache bump only -- settings.js and
 * settings.css are both already precached, and weight-targets.js was
 * added at v396. The bump is what makes the toggle reachable on a device
 * holding the old settings screen.
 *
 * 22 Aug 2026 v402
 * R1 copy pass. Cache bump only -- goal-review-script.js is already
 * precached. The bump carries the corrected conversation to a device
 * holding the old one, which still promises "I will keep working with
 * you either way" -- a promise the product cannot keep at a refusal or
 * a downgrade.
 *
 * 22 Aug 2026 v401
 * Weight bands tightened. Cache bump only -- weight-targets.js is
 * already precached. The bump carries the stricter refusal (3 lb/week,
 * down from 4) to a device holding the looser one.
 *
 * A cache bump for a SAFETY threshold: worth doing on its own, and worth
 * doing promptly.
 *
 * 22 Aug 2026 v400
 * R2-a. Cache bump only -- no new files. today.js is already precached;
 * the bump is what carries the tier gate and the corrected hinge copy to
 * a device holding the old ones.
 *
 * The old copy told people naming a date "changes nothing about how I
 * work". That is now false, so the bump matters more than usual.
 *
 * 22 Aug 2026 v399
 * CONSENT-2. Cache bump only -- no new files. onboarding/thread.js is
 * already precached; the bump is what carries the fixed consent gate to
 * a device holding the old one.
 *
 * Worth the bump on its own: the version it replaces could throw
 * mid-render on the screen that captures legal consent.
 *
 * 22 Aug 2026 v398
 * THREAD-1a. THREE new files added to the precache list --
 * js/views/thread-runner.js, js/data/goal-review-script.js and
 * js/views/goal-review-thread.js -- plus the cache bump.
 *
 * css/layouts/goal-review.css is NOT listed separately and does not
 * need to be: main.css @imports it, and main.css is already precached.
 *
 * 22 Aug 2026 v397
 * R1-b. Cache bump only. my-programme.js v6 and
 * css/layouts/my-programme.css v3 are both already in the precache
 * list; no new files. The bump is what makes the new view and its
 * styles reach a device that already has the old ones cached.
 *
 * 22 Aug 2026 v396
 * WEIGHT-1a. New js/data/weight-targets.js ADDED TO THE PRECACHE LIST
 * below. Nothing imports it yet -- WEIGHT-1b is the consumer -- but a
 * module that ships uncached breaks offline the moment something does
 * import it, and that failure would surface a version later than the
 * change that caused it. Precache list plus cache bump.
 *
 * 22 Aug 2026 v395
 * EMPTY-1. Cache bump only -- no service worker logic changed.
 * workout.js v12 guards a session with no exercises.
 *
 * 22 Aug 2026 v394
 * CHOOSER-1. js/views/onboarding/goal-setup.js REMOVED from the precache
 * list -- the file is retired to Documents/Archive/, and a precache
 * entry for a file that no longer exists is exactly what
 * Promise.allSettled() was adopted to survive rather than something to
 * leave in place. Added js/views/programme-select.js and
 * js/data/plan-options.js. Cache bump.
 *
 * 21 Aug 2026 v393
 * R1-a. New js/data/goal-review.js ADDED TO THE PRECACHE LIST below --
 * off-course detection for the hard conversation. Nothing imports it
 * yet (R1-b is the consumer), but a module that ships uncached is a
 * module that breaks offline the moment something does import it, and
 * that failure would land a version later than the change that caused
 * it. Precache list plus cache bump.
 *
 * 20 Aug 2026 v392
 * BIAS-3. The session generator runs again. Cache bump only.
 *
 * 20 Aug 2026 v391
 * REENTRY-2 + PLAIN-2. Cache bump only -- no service worker logic
 * changed.
 *
 * 20 Aug 2026 v390
 * PLAIN-1. Cache bump only -- no service worker logic changed.
 * upgrade.js v11 and settings.js v33 carried four false claims about
 * what the Plan includes; an installed PWA would keep serving them
 * from cache without this bump.
 *
 * 20 Aug 2026 v389
 * R4. Self-direction moves to free. Cache bump only -- no service
 * worker logic changed. Five view files and three gates changed in the
 * preceding commit; this bump is what makes an installed PWA fetch them
 * rather than serve the old bundle from cache.
 *
 * 18 Aug 2026 v388
 * ATHLETE-RETIRE. The 'athlete' tier is gone -- it granted nothing
 * beyond the Plan anywhere, had no entry route, no content and no price.
 * store.js v54 carries a one-way migration, athlete -> personal, so
 * anybody holding the value keeps what they had rather than silently
 * dropping to free. Cache bumped so installed clients receive that
 * migration. No new app files.
 *
 * 18 Aug 2026 v387
 * SLEEP-1, COACH-TILE, PRICE-3 and A11Y-LOCK spacing. New app file
 * js/data/pricing.js -- ADDED TO THE PRECACHE LIST below, not just
 * cached on first fetch: settings.js and upgrade.js both import it at
 * module load, so an offline first load without it would fail to render
 * either screen.
 *
 * 18 Aug 2026 v386
 * PRICE-2. Annual is £59.99 from launch, not £49.99, and the "rate
 * holds until November" line is gone with it. settings.js also
 * published £49.99 in prose -- found by the new verify-price.mjs sweep,
 * not by anybody looking. Cache bumped so installed clients stop
 * showing a price that is no longer real. No new app files.
 *
 * 18 Aug 2026 v385
 * IMPACT-COLOUR. The five-percent block on the Plan page is teal
 * (.upgrade-body--impact). Contrast computed in all three themes, all
 * clear AA. Cache bumped so installed clients pick up upgrade-page.css
 * v2. No new files.
 *
 * 18 Aug 2026 v384
 * NAME-1. The paid tier is "the Plan", not "Personal" — Graeme's
 * decision, 18 Aug. Copy across nine files plus the shared
 * lockedFeature() component. No logic, no gating and no tier boundary
 * moved. Cache bumped so installed clients stop showing two names for
 * one tier. No new app files.
 *
 * 18 Aug 2026 v383
 * Device-check round, 18 Aug. Five items from Graeme's on-device pass:
 * TIER-G (build-mode step ungated), TIER-H ("At home" locked whole
 * while the gym was open, plus a dead "home-workout" target retired),
 * A11Y-LOCK (every locked surface dimmed its own text to 2.95:1),
 * QUICK-3 (the brief check-in asked about sleep then skipped it), IS-2
 * (In Step staged one movement at a time, with an intro). Cache bumped
 * so installed clients pick up the changed views and the CSS. No new
 * app files — the three new files are gates, which are not precached.
 *
 * 18 Aug 2026 v382
 * NAMING-1. programmes.js v5 renames three successors. Cache bumped so
 * installed clients do not keep showing the old names. No new files.
 *
 * 18 Aug 2026 v381
 * ONUNMOUNT-1. router.js v20 and library.js v6 changed; cache bumped so
 * installed clients pick them up. No new files.
 *
 * 18 Aug 2026 v380
 * PRAC-1. The guided practice library. Three new files precached:
 * js/views/practices.js, js/data/practice-library.js,
 * css/components/practices.css. 28 whole practices in the database
 * had no door in the product; the Library now has one, free and
 * ungated. store.js unchanged at v53, Schema.md unchanged at v1.35 —
 * the route adds no store field.
 *
 * 17 Aug 2026 v379
 * TARGET-4. store.js v53, Schema.md v1.35. targetDate and
 * targetDescription existed in two places and were read under a third
 * name that never existed. TARGET-3 made the readers tolerant; this
 * closes the divergence at the source with a one-way migration into
 * strategicGoal, on load, into empty fields only. No new files.
 *
 * 17 Aug 2026 v378
 * GOAL-2. workoutGenerator.js read "goal.primaryGoal" and
 * "goal.targetDate" — and no top-level `goal` object exists or ever
 * has. Both always returned undefined, and because the first had a
 * fallback, the person's CHOSEN primary goal was silently replaced by
 * whichever goal was first in their list. Now reads strategicGoal. No
 * new files.
 *
 * 17 Aug 2026 v377
 * CHAP-1 step 6, and CHAP-1 IS COMPLETE. today.js, today.css. The event
 * goal is offered at the FIRST hinge and asked once — never at signup,
 * where asking implies somebody ought to have an answer. It does not
 * block the chapter choice, there is no skip button, and declining is
 * remembered so it is not re-asked. No new files.
 *
 * 17 Aug 2026 v376
 * TARGET-3. my-programme.js. The event section read
 * strategicGoal.targetDate, which nothing writes, while onboarding's
 * goal-setup.js writes the TOP-LEVEL targetDate. Anybody who set a
 * target date at onboarding saw nothing in the section built to show
 * what they are aiming at. Reads both now, preferring the structured
 * one. No new files.
 *
 * 17 Aug 2026 v375
 * CHAP-1 step 4. New js/data/week-focus.js (precached above). The coach
 * proposes a weekly focus from the last read's hardest movement, the
 * person can change or decline it, and it REORDERS the main section's
 * categories so the focus leads. Measured at 60 focus movements across
 * 30 builds against 28 without — attempt 1 measured 39 against 40 and
 * was reverted. My Programme's "This week" section arrives with it.
 *
 * 17 Aug 2026 v374
 * PLAN-1. programmeEngine.js, workoutGenerator.js. The weekly plan
 * finally does something: activeProgramme.sessionSequence had a writer
 * and no reader, so somebody could declare Tuesday as core work and be
 * offered whatever the phase bias felt like. Today's declared session
 * now LEADS the coach's three options — a preference, not a
 * replacement. No new files.
 *
 * 17 Aug 2026 v373
 * SEVERE-1 threshold. Graeme: "7 is the top of moderate and 8 is
 * severe." The Gentle Care bypass now fires at 8+ via getPainBand.
 * getZoneStatus and the acute-variant filter deliberately STAY at 7 —
 * that number also switches somebody onto acute-safe exercises, and
 * moving it would have loosened a protective filter far beyond the
 * decision taken. Two thresholds, two jobs. No new files.
 *
 * 16 Aug 2026 v372
 * BURN-3. today.js v21. The graded burnout message returns, on Home,
 * above the yesterday line — it had been unreachable since 04 Aug. Two
 * sentences, because the session is graded too: 'high' narrows the pool
 * and sets recoveryMode, 'moderate' does not. No new files.
 *
 * 16 Aug 2026 v371
 * BIAS-2. checkin.js v5, workoutGenerator.js, router.js. proposalBias is
 * retired: it had a reader and a clearer and no writer since 04 Aug. The
 * bias is now DERIVED at read time by coachBias(), so it cannot have a
 * missing writer. coach-reflection.js deleted and unprecached.
 *
 * 16 Aug 2026 v370
 * SEVERE-1. session-builder.js v36. The Gentle Care bypass now EXISTS.
 * workoutGenerator v1.3's changelog has claimed it since August; it was
 * not in the session path, and somebody with a knee at 9/10 was built a
 * nine-exercise session including Single-Leg Glute Bridge and Inchworm.
 * Severe zone (getZoneStatus's own 7+) now returns breathing, a body
 * scan and an optional walk, on BOTH entry points.
 *
 * PROVISIONAL. No physiotherapist has reviewed it. Rollback is one
 * constant: SEVERE_BYPASS_ENABLED in session-builder.js.
 *
 * 16 Aug 2026 v369
 * DATA-SEATED. Seventeen seated exercises had impact and balanceDemand
 * swallowed into a trailing comment -- "adaptive: true,   // CAP-6
 * impact: false, balanceDemand: false," -- so both fields were commented
 * out on every one of them. Behaviourally benign, because both readers
 * test === true and undefined is the correct answer for seated work, but
 * seventeen entries were silently relying on that. Restored explicitly.
 * The reachability audit's ERROR count goes 18 -> 1.
 *
 * 16 Aug 2026 v368
 * CHAP-1 step 3 part two. today.js v20, gym-programme.js v6,
 * programmeEngine.js v5, today.css v5. The hinge moves to Home, so an
 * end-of-chapter offer that lived in one of thirteen session views now
 * reaches everybody. gym-programme's private PROGRESSIONS map is
 * deleted -- it disagreed with programmes.js on four of eight chapters,
 * so the offer could name a different next chapter from the one My
 * Programme had just shown. chapterSuccessor() and startChapter() are
 * now the single definitions. No new files.
 *
 * 16 Aug 2026 v367
 * CHAP-1 step 3, part one. programmeEngine.js v4, session-moments.js v3.
 * A chapter can now END. Before this it could not: currentWeek was
 * capped at twelve and nothing ever set `completed`, so somebody
 * seventeen weeks into a twelve-week chapter sat at "11 weeks in"
 * indefinitely with chaptersDone empty. Completion is now recorded, the
 * finished chapter lands in the arc (already rendered by My Programme,
 * so it needed no new surface), and ASSESS-1's chapterEnded argument is
 * finally passed something rather than hardcoded false everywhere. The
 * next-chapter OFFER is not built. No new files.
 *
 * 16 Aug 2026 v366
 * COUNTDOWN-1. progress.js v7, settings.js v28, programmeEngine.js v3,
 * progress.css v4. The programme progress bar is gone, with "N%
 * complete", "8 weeks remaining" and "Week 9 of 12" beside it. All were
 * distance-remaining measures on screens every user sees, while My
 * Programme shipped the same day with a gate that fails if a progress
 * bar appears. percentComplete and weeksRemaining removed at source so
 * no view can render a countdown by reading a field that offers one.
 * Milestones kept and reworded to face backwards. No new files.
 *
 * 16 Aug 2026 v365
 * ASSESS-1 step 3. assessment.js v2, session-moments.js v2. The read
 * stops being a one-off: the same three questions are offered again
 * twelve weeks after the last one, in a reassessment voice rather than
 * the baseline's. Triggered on TIME rather than on the chapter boundary
 * alone -- programmes are Personal and the chapter-completion signal is
 * written by CHAP-1 step 3, which does not exist, so gating on the hinge
 * would have built something no user could reach. chapterEnded is an
 * argument the hinge will pass when it exists. No new files.
 *
 * 16 Aug 2026 v364
 * HYPER-1. conditions.js v1.5, exercises/index.js v1.8. The
 * physiotherapist review found that hypermobility/EDS must strictly
 * avoid end-range passive stretching; it appeared in the avoid/caution
 * lists of ZERO of 551 exercises, so every exercise returned safe for
 * it. Now a rule in getExerciseSafetyTier() -- and filterByConditions()
 * delegates to that function rather than duplicating it, because it had
 * no callers at all and the rule would otherwise have run nowhere.
 * chronic-fatigue, fibromyalgia and osteoporosis remain unhandled
 * DELIBERATELY, pinned by verify-hyper1.mjs, awaiting reviewer guidance.
 *
 * 16 Aug 2026 v363
 * CHAP-1 step 2, TIER. my-programme.js v2. Graeme's decision: My
 * Programme is Personal, but a free user's own goals, sessions and read
 * are facts they own rather than features, so the screen shows
 * everything the person actually has and adds ONE locked preview of
 * what Personal adds. Gated on data first, then tier. No new files, so
 * the precache list is unchanged -- this bump exists so the changed
 * module actually reaches a device.
 *
 * 16 Aug 2026 v362
 * CHAP-1 step 2. My Programme — the "where am I going?" screen. New
 * js/views/my-programme.js and css/layouts/my-programme.css, both
 * precached above. Reached from a full-width row on Home above the six
 * tiles; the cog goes, Settings being in the nav bar already. Reads
 * only, writes nothing. tools/verify-chap2.mjs is the first gate in the
 * suite that EXECUTES a view rather than reading its source, which is
 * the gap that let four moments ship into one of eleven views on 15 Aug
 * with every gate green. Also: verify-schema-check.mjs v2 — its field diff had
 * been slicing an empty string since it was written, hiding nine
 * undocumented store fields. Schema.md v1.34, now current at store.js
 * v52.
 *
 * 15 Aug 2026 v361
 * CHAP-1 step 1. store.js v52 — programme.presentation and weekFocus.
 *
 * 15 Aug 2026 v360
 * SHARED-1. The end-of-session moments move to data/session-moments.js
 * (new, precached above), rendered by reflect.js which every session
 * view routes to. They previously reached one view of eleven.
 *
 * 15 Aug 2026 v359
 * ASSESS-1 step 2 (new js/data/assessment.js, added to the precache list
 * above) and DECL-1, a ReferenceError shipped in W2-7. core-session.js
 * v12, session-shared.css v4.
 *
 * 15 Aug 2026 v358
 * ASSESS-1 step 1. store.js v51 — assessment schema, recordAssessment(),
 * assessmentChange(), declineAssessment(). The ceiling can move.
 *
 * 15 Aug 2026 v357
 * Correction only. SILENT-1 does not exist and the PROG-1 negative
 * result was never established. See session-builder.js v35.
 *
 * 15 Aug 2026 v356
 * CHAIN-1 programme succession, and session-builder.js v35 lifting
 * _difficulty() to module scope. PROG-1 attempted and reverted -- see
 * the note in session-builder.js.
 *
 * 15 Aug 2026 v355
 * DIFF-1, from the Wave 3 trace of persona 2.6. Six technical lifts
 * re-rated in data/exercises/strength.js. New gate verify-diff1.
 *
 * 15 Aug 2026 v354
 * QUICK-2, from the Wave 3 trace of persona 2.16. store.js, pacing.js
 * v2, today.js. The short check-in existed only in Settings.
 *
 * 15 Aug 2026 v353
 * PB-1, personal bests for persona 2.7. store.js v50, session-log.js,
 * settings.js v27, session-log.css, field-contract.js.
 *
 * 15 Aug 2026 v352
 * QUICK-1, the short check-in path for persona 2.16. store.js v49,
 * checkin.js, settings.js v26, field-contract.js.
 *
 * 15 Aug 2026 v351
 * PACE-1 and PACE-2, proactive pacing for persona 2.8. New
 * js/data/pacing.js (added to the precache list above), store.js v48,
 * core-session.js v11, today.js, session-shared.css v3.
 *
 * 15 Aug 2026 v350
 * TARGET-1 and TARGET-2. thread.js v12 records that a weekly target was
 * chosen; today.js acknowledges reaching it.
 *
 * 15 Aug 2026 v349
 * MOOD-1. store.js v47 — moodAfter mirrored into checkinHistory, so the
 * three coach branches that read it there can finally fire.
 *
 * 15 Aug 2026 v348
 * STREAK-1. checkin-openings.js v5 — the seven-check-in milestone
 * claimed "Seven days in a row" on a count, not consecutive days.
 *
 * 15 Aug 2026 v347
 * DELIGHT-1 first-session recognition (new js/data/first-session.js,
 * added to the precache list above), ORIENT-2 nobody left silent on
 * Home. core-session.js v10, today.js, session-shared.css v2.
 *
 * 14 Aug 2026 v346
 * W2-7 / D-3. Post-skip preference offer in core-session.js v9, "How you
 * like things" panel in settings.js v25, 'less' no longer identical to
 * 'avoid' in session-builder.js v34. settings.css v9.
 *
 * 14 Aug 2026 v345
 * AGE-1 rebanded to 18+, CARDIAC-1 exercise clearance, W2-6 variety
 * anchoring, CONTRACT-2 strengthened. Eight orphaned pre-thread
 * onboarding views deleted and removed from the precache list above.
 * store.js v46, session-builder.js v33, thread.js v11,
 * onboarding-thread-data.js v9, settings.js v24.
 *
 * 14 Aug 2026 v344
 * W3-B trainingIntent writer (step 9f), WRITE-1 coldStartBias.
 * onboarding-thread-data.js v8, thread.js v10, data/checkin.js v5,
 * store.js v44, field-contract.js. New gates verify-w3b, verify-write1.
 *
 * 14 Aug 2026 v343
 * W3-A2 capability editor in Settings, OPEN-1 three dead day-one
 * openings revived, CONTRACT-2/3 gate blind spots closed.
 * settings.js v23, checkin-openings.js v4, onboarding-thread-data.js v7,
 * store.js v43, field-contract.js, settings.css v8, verify-contract v2.
 *
 * 14 Aug 2026 v342
 * W3-A. Capability questions reachable at last. onboarding-thread-data.js
 * v6 (steps 9a-9d, showIf), thread.js v9 (conditional walk, askedAt),
 * field-contract.js v2. views/onboarding/lifestyle.js DELETED and removed
 * from the precache list above -- it was the writer of nothing.
 *
 * 14 Aug 2026 v341
 * W2-1 cooldown difficulty ceiling, W2-2 proposalBias cleared at
 * check-in, W2-3/W2-4 comment corrections. session-builder.js v31,
 * data/checkin.js v4, store.js v42, onboarding-thread-data.js v5.
 *
 * 13 Aug 2026 v340
 * CONTRACT-1. New js/data/field-contract.js (precached),
 * arrival.js -- the onboarding arrival message reached the right field.
 *
 * 13 Aug 2026 v339
 * SEATED-GAP. seated.js -- six new entries filling the categories a
 * seated, equipment-free user could not reach.
 *
 * 13 Aug 2026 v338
 * ORIENT-1. today.js v15 -- Home reads goals for first-run orientation.
 *
 * 13 Aug 2026 v337
 * CAP-7. store.js v41 -- floor access no longer confines somebody to a
 * chair.
 *
 * 13 Aug 2026 v336
 * CAP-6b. session-builder.js v30 -- impact separated from adapted-content
 * need.
 *
 * 13 Aug 2026 v335
 * Documentation only -- master schedule v190, Schema.md v1.33,
 * exercise_entry_standard.md v3. No application files changed.
 *
 * 13 Aug 2026 v334
 * C1b complete. rehabilitation.js v9 -- all 94 entries individually
 * written and re-rated.
 *
 * 13 Aug 2026 v333
 * SAFEGUARD-1. rehabilitation.js v8 -- one standard stop-line voice.
 *
 * 13 Aug 2026 v332
 * Clinical review applied. rehabilitation.js v7 -- 12 entries plus a
 * dose correction across three neural flossing entries.
 *
 * 13 Aug 2026 v331
 * C1b batches 1-2. rehabilitation.js v6 -- 32 entries rewritten and
 * re-rated. Nothing new to precache.
 *
 * 13 Aug 2026 v330
 * D3. store.js v40 (new field sessionPreset),
 * session-builder-ui.js v9. Nothing new to precache.
 *
 * 13 Aug 2026 v329
 * NAV-8 + upgrade statement withdrawal. router.js v16, upgrade.js v6.
 * Nothing new to precache.
 *
 * 13 Aug 2026 v328
 * DEDUPE-1. Eleven duplicate exercise entries retired (556 -> 545),
 * five renamed, session-builder.js v29 name guard, core-session.js
 * repointed. Nothing new to precache.
 *
 * 13 Aug 2026 v327
 * HOME-1, milestone badges, EMP-4. today.js v14, reflect.js v6,
 * programmes.js v3, store.js v39. Nothing new to precache.
 *
 * 13 Aug 2026 v326
 * VOICE-3 / D2. New js/data/personal-reads.js (precached) —
 * Personal-tier observations, each gated on a real data signal.
 * session-rationale.js v3.
 *
 * 13 Aug 2026 v325
 * VOICE-2. session-builder.js v28, session-rationale.js v2,
 * empathy-transfer.js v5. 108 approved coach lines. Nothing new to precache.
 *
 * 13 Aug 2026 v324
 * E1, E2, E3, FIX-5. progress.js v6, in-step.js, empathy-transfer.js v4,
 * session-builder.js v27, sport_conditioning.js. Nothing new to precache.
 *
 * 13 Aug 2026 v323
 * C4 residuals, SEL-1, FIX-4. session-builder.js v26, gym.js, seated.js.
 * No new files to precache.
 *
 * 13 Aug 2026 v322
 * C2. rehabilitation.js v5, session-builder.js v25, gym.js, seated.js.
 * No new files to precache.
 *
 * 13 Aug 2026 v321
 * CAP-6 (C3). session-builder.js v24, seated.js (38 entries tagged).
 * No new files to precache.
 *
 * 13 Aug 2026 v320
 * C1. rehabilitation.js v4 (94 entries recopied), coach-proposal.js v20.
 * No new files to precache.
 *
 * 13 Aug 2026 v319
 * TIER-E. progress.js v5. No new files to precache.
 *
 * 13 Aug 2026 v318
 * TIER-A/B/C/F. library.js v4, today.js v13, gym-programme.js v5,
 * session-builder-ui.js v8, noticing.js, index.html, upgrade.js v5.
 * No new files to precache.
 *
 * 13 Aug 2026 v317
 * A2. The real upgrade page. upgrade.js v4, new
 * css/components/upgrade-page.css (precached), main.css v22.
 *
 * 13 Aug 2026 v316
 * A1 + A3. settings.js v22, settings.css v7, upgrade.js v3.
 * No new files to precache — both changed files are already listed.
 *
 * 12 Aug 2026 v314
 * LOG-6. The note is readable back before you save it.
 *
 * Graeme: "Can we make that expandable as well so that you can actually
 * see what's written rather than a few characters at a time... you can
 * then read back over what you said before pressing save."
 *
 * TWO limits were in the way and LOG-5 only moved one. The field was also
 * capped at 40 CHARACTERS -- "3kg felt fine, 4kg pulled and the back
 * tightened" is 50, so it was truncated mid-sentence regardless of how
 * wide the box got.
 *
 * Now a textarea that grows with its content, capped at 280. A note is
 * not an essay, but it should hold a thought. It starts at one row rather
 * than three: an empty tall box on every card reads as an expectation to
 * fill it, and this field is optional.
 *
 * A character count appears in the last 60 characters only. A counter
 * from the first keystroke is pressure; one near the ceiling is help --
 * and meeting a 280 limit with no warning is the same failure as the 40
 * one, just later.
 *
 * 12 Aug 2026 v313
 * SCROLL-1 and LOG-5, both from the device pass.
 *
 * SCROLL-1 -- Graeme: "When I click next exercise I'm dropped to the
 * bottom of the screen. Always a new screen should start at the top."
 *
 * router.js resets scroll on every view MOUNT, but advancing between
 * exercises does not navigate -- it re-renders in place, so nothing reset
 * it. You finish a card at the bottom, where Next Exercise lives, the
 * next card renders, and you are still at the bottom: past its name, past
 * the timer, reading watch-outs for something you have not seen yet.
 *
 * Eight advance points across five views. The helper lives in
 * session-log.js, which every card-shaped view already imports, because
 * five copies of a one-line fix is how four of them drift. Instant, not
 * smooth: animating from the bottom of one card to the top of the next
 * reads as a lurch.
 *
 * LOG-5 -- "is like a bigger box for notes to fill the remaining space to
 * the right of it." Every field shared a fixed 5.5rem, which is right for
 * "12.5" and absurd for "felt fine, back was tight". Sizing a note like a
 * number tells somebody not to write much, which is the opposite of the
 * point. The note now takes the remaining width, with min-width:0 so it
 * shrinks rather than pushing Save off a tight row.
 *
 * 12 Aug 2026 v312
 * EQUIP-4 ACTUALLY SHIPPED THIS TIME.
 *
 * The v310 commit did not contain the fix. Testing the new sweep against
 * pre-fix code, I checked session-builder-ui.js out at HEAD~2 and
 * restored it from /tmp afterwards -- but the commit in between captured
 * the reverted file. So v310 and v311 both shipped the OLD duration
 * handler, which pre-seeds equipmentOverride and switches the resolver
 * off.
 *
 * Caught by running the sweep against a FRESH CLONE of the remote rather
 * than the working directory. Locally everything passed; deployed, it
 * failed. That check is the only reason this was not a fifth report from
 * Graeme.
 *
 * Lesson, and it is the same shape as the others: verifying the thing in
 * front of me rather than the thing that shipped. Fresh-clone verification
 * after push is not ceremony.
 *
 * 12 Aug 2026 v311
 * EQUIP-5. Deep sweep of the entire equipment chain.
 *
 * Graeme, after four failed fixes: "I want you to do a deep sweep to
 * guarantee this is right. No more 'I didn't look at that file' or 'I
 * didn't see it'."
 *
 * Fair. Every earlier attempt failed on something unexamined -- wrong
 * diagnosis, wrong layer, wrong catalogue file, then a pre-seed I had not
 * traced. And every gate I wrote tested a fixture I had typed, or
 * REPLICATED logic instead of exercising it.
 *
 * Traced all 42 files touching equipment. Three writes, seventeen reads,
 * every one followed to its consumer. Findings:
 *
 * 1. FOUR ITEMS WERE MISSING FROM THE CATALOGUE. agility-ladder,
 *    agility-cones, reaction-ball and nordic-walking-poles are REQUIRED by
 *    exercises and existed nowhere anybody could tick them -- six
 *    exercises permanently unreachable for every user since the database
 *    was written. Added.
 *
 * 2. Every other link is sound. All 48 exercise tags are now reachable,
 *    all 15 screen options can be ticked by something, and every consumer
 *    (session-builder x3, workoutGenerator via filterByEquipment,
 *    session-builder-ui) resolves before comparing.
 *
 * 3. Round-trip verified on Graeme's real twelve saved ids: first load
 *    ticks Dumbbells, Resistance bands, Bench, Box or step, Foam roller;
 *    unticking sticks; manually ticking unowned kit sticks; the gym
 *    fallback works; an empty list ticks nothing.
 *
 * New tools/verify-equipment-sweep.mjs walks catalogue -> store ->
 * resolver -> screen -> exercise selection on every run, deriving
 * everything from the files. It fails 2 assertions on the pre-fix code.
 *
 * 12 Aug 2026 v310
 * EQUIP-4. MY OWN FIX DISABLED ITSELF.
 *
 * Graeme, fourth report, on confirmed v309 with the new tabs visible:
 * "You can see that we are on the correct version... but the equipment
 * isn't coming across."
 *
 * He was right, and delivery was not the problem this time. EQUIP-3 was
 * live and correct. It was switched off by a line written a week earlier.
 *
 * Choosing a session duration set equipmentOverride to the RAW saved list
 * -- ["adjustable-dumbbells", "band-light", ...] -- BEFORE the person had
 * ticked anything. EQUIP-3 then correctly treated a populated override as
 * "their own deliberate choices" and skipped resolution, so it compared
 * "dumbbells" against a list containing "adjustable-dumbbells" and found
 * nothing.
 *
 * The exemption was written for deliberate ticks and fired before any
 * tick existed. Now null until the person actually touches a checkbox,
 * which is the only state in which resolution runs.
 *
 * Verified against his exact twelve saved ids: ticks Dumbbells,
 * Resistance bands, Bench, Box or step, Foam roller. Nothing he does not
 * own.
 *
 * THE GATE WAS ALSO WRONG, AGAIN. It replicated renderEquipmentCheck's
 * logic rather than exercising it, so it kept passing while the screen
 * took a different path. It now asserts the real function's shape before
 * replicating, and fails if the duration handler pre-seeds.
 *
 * Also: "git stash" to test a gate against pre-fix code stashes THE GATE
 * TOO, so it silently tests the old gate against the old source and
 * reports zero failures. Only the source file may be reverted.
 *
 * 12 Aug 2026 v309
 * NAV-7. Sub-tabs inside each Settings section.
 *
 * Graeme: "Inside the three doors in settings are just long scrollable
 * pages. Can these be sectioned into slideable tabs to keep it clean?"
 *
 * Yes, and safely -- which it would NOT have been before NAV-5. The old
 * strip failed because seven tabs could not fit and scrolled with the
 * scrollbar hidden, so three were invisible. Three and four fit across a
 * phone, and this strip has NO overflow-x: if a label ever outgrows the
 * width the row wraps rather than scrolling. A wrapped tab is ugly; a
 * scrolled one is invisible, and invisible is what made Equipment
 * unfindable.
 *
 * App Controls  Reminders | Notes | Programme
 * Settings      Profile | Conditions | Equipment | Display
 * About         Story | App | Data
 *
 * About was one 24,000-character panel and is now three, split by what
 * the content is rather than by length. Parameterised rather than split
 * into three functions, so the markup stays in one place and the version
 * lookup stays single.
 *
 * A one-panel section renders no tabs at all: one tab is not a choice.
 * Changing section resets to its first tab; in-section actions (Display
 * reset, reminders toggle) keep theirs.
 *
 * 12 Aug 2026 v308
 * SW-2. THE REASON THREE CORRECT FIXES DID NOT REACH THE DEVICE.
 *
 * The install handler used cache.add(url). cache.add fetches through the
 * BROWSER HTTP CACHE. GitHub Pages serves JS with a long max-age, so the
 * browser answered from its own store with a 200, and the worker wrote
 * that STALE FILE into the newly created v307 cache.
 *
 * Every version bump therefore produced a correctly-named cache full of
 * old code. SW-1 scoped lookups to the current cache and could not help,
 * because the current cache WAS the stale one. Graeme saw v307 in About
 * and pre-EQUIP-3 behaviour on screen and was right that patching was not
 * working -- EQUIP-3 is correct and verified against his real saved list;
 * it simply never arrived.
 *
 * It is also why "clear site data" appeared to fix things: that wipes the
 * HTTP cache, so the next install fetched genuine files.
 *
 * Now fetches with cache:"reload", bypassing the HTTP cache entirely.
 *
 * 12 Aug 2026 v307
 * EQUIP-3. The actual cause, after two fixes that were not.
 *
 * Graeme: "If I have stated that I have equipment then it needs to
 * register that I have it. That's simple... This shouldn't be a back and
 * forth problem like this."
 *
 * He was right. EQUIP-1 named the scope in the copy and EQUIP-2 added a
 * fallback between scopes. Neither touched the cause: THREE PARTS OF THE
 * APP USED THREE DIFFERENT NAMES FOR THE SAME OBJECTS.
 *
 *   Settings saves        dumbbells-heavy, kettlebell-light, exercise-bike
 *   Session screen offers dumbbells, kettlebells, bike
 *   Exercise database     dumbbell, kettlebell, exercise-bike
 *
 * Measured: of the 15 options on the session equipment screen, FIVE could
 * ever be ticked from a saved list, and those five matched by coincidence
 * of spelling -- barbell, pull-up-bar, foam-roller, treadmill,
 * rowing-machine. Graeme selected a full gym and saw exactly those.
 *
 * equipment-map.js ALREADY EXISTED and already reconciled two of the
 * three, wired into exercise selection on 11 Aug (CON-2). The session
 * equipment screen simply never asked it. Its own plural vocabulary is
 * now in that same map -- not a new file, because a second map is how a
 * fourth vocabulary starts -- and the screen resolves before comparing.
 *
 * A full gym now ticks 15 of 15.
 *
 * An override stays literal: those ids came from this screen's own
 * checkboxes, and resolving them would re-tick what somebody had just
 * unticked.
 *
 * 12 Aug 2026 v306
 * CONSENT-1. Graeme: "I consented because of the colour change on
 * continue, but the box should show a tick or be fully teal."
 *
 * The consent checkbox was styled with accent-color alone, which on a
 * dark background renders the native box as a hollow teal outline that
 * looks near-identical checked and unchecked. The only reliable signal
 * that consent had registered was the Continue button brightening -- a
 * different element, further down the screen, communicating by colour
 * alone. WCAG 1.4.1, on the one control in this app with legal weight.
 *
 * Now drawn explicitly: bordered empty box, filled with a tick when
 * checked. Three signals -- fill, tick, border -- so it survives
 * greyscale and low vision. The tick is a clip-path, needing no font and
 * no network request, because this screen appears on a first load before
 * anything else has cached.
 *
 * EQUIP-2. "Still not picking up home equipment." EQUIP-1 made the copy
 * honest -- "Here's your home kit" -- and no more useful, because his
 * home list is genuinely empty: he saved Full gym, a gym-scope facility,
 * and the session defaults to the home location. A truthful sentence
 * above an entirely unticked list still reads as the app having
 * forgotten.
 *
 * Now falls back to the other scope when the matching one is empty, and
 * says so. An empty list is not a safer answer than a slightly wrong
 * one: everything here is one tap to untick, while showing nothing costs
 * re-entering a whole gym.
 *
 * 12 Aug 2026 v305
 * SW-1. THE BUG THAT MADE EVERY OTHER FIX UNRELIABLE TODAY.
 *
 * The fetch handler used caches.match(request) -- a GLOBAL lookup across
 * every cache this origin holds, oldest first. So an old alongside-v2xx
 * cache could answer for settings.js while this worker was v304, and the
 * About screen would honestly report v304 while the page ran code from a
 * dozen versions earlier.
 *
 * That is precisely what Graeme reported: v304 in About, the old Settings
 * tab strip on screen, on a genuinely fresh fetch. Both true. The worker
 * answered from a cache the activate handler had not deleted yet, and a
 * hit is a hit.
 *
 * It also explains why "close it fully and reopen, maybe twice" kept
 * being the advice all day. That advice was never reliable: whether a fix
 * appeared depended on which cache answered first.
 *
 * Now scoped to CACHE_NAME, so only the current cache can answer and a
 * miss falls through to the network.
 *
 * 12 Aug 2026 v304
 * VER-2. The version indicator could report a build the page was not
 * running. VER-1 read caches.keys() and took the alongside-v entry, which
 * answers "which caches exist", not "which one is serving this page".
 * During an update both exist -- so Graeme saw v303 in About and the old
 * tab strip in Settings simultaneously. The worker now answers for
 * itself, over the message channel that already existed for SKIP_WAITING.
 *
 * NAV-6. Progress tile removed from Home. Graeme: "why do we have a
 * progress tile when we have a tab? You're right about it looking
 * cluttered." Correct -- it was the only tile duplicating a bottom-nav
 * destination, and Home had grown to eight.
 *
 * 12 Aug 2026 v303
 * NAV-5. Settings: three sections, not seven tabs.
 *
 * Graeme, device pass part 4: "Changing equipment and turning on session
 * notes really hard to find. Like really really hard." TWO of the three
 * things he could not find anywhere in the app were in here, both in the
 * FOURTH tab of a strip that scrolled with the scrollbar hidden -- so
 * Profile, Programme and Conditions sat off-screen with nothing saying
 * they existed.
 *
 * HIS GROUPING: "we divide into app controls, about, and settings." It
 * names a distinction the tabs never made. Programme (how often the coach
 * expects you) and Display (text size) sat adjacent as if they were the
 * same kind of thing. That missing rule is why Session notes ended up
 * appended to Equipment: Equipment was the smallest panel, 855 characters
 * and one control, so a behaviour toggle got filed by convenience. It now
 * has its own panel, in App Controls.
 *
 * WHY A LIST AND NOT HOME TILES, and this was the one place I pushed back
 * on his proposal: Home already carries eight tiles, ten would be a longer
 * list to scan, and About and App Controls are the least-used
 * destinations in the product. The actual failure was content scrolled
 * OUT OF VIEW, not Settings being hard to reach -- it is already one tap
 * from the bottom nav. Three rows, nothing off-screen, nothing can hide.
 *
 * Each row names what is inside, because "App Controls" alone does not
 * tell you session notes is in there, which is the exact problem.
 *
 * New tools/verify-nav5.mjs. settings.js v20 -> v21.
 *
 * 12 Aug 2026 v302
 * Device pass part 5.
 *
 * EQUIP-1 -- Graeme: "Even though in settings my equipment says full gym,
 * in the cardio, core, strength I have to select the equipment."
 *
 * The behaviour was correct and the COPY was not. Equipment is saved per
 * scope -- homeEquipment and gymEquipment are separate lists -- and the
 * session reads the one matching today's location, which defaults to
 * home. He had saved Full gym under the gym scope, so the session showed
 * his home list and looked like it had forgotten everything.
 *
 * "Here's what I think you have access to today" is true of either list
 * and therefore explains neither. Now names it: "Here's your gym kit" /
 * "Here's your home kit", and when the matching list is empty it says the
 * other one may exist rather than implying nothing is saved at all.
 *
 * COUNT-1b -- reflect.js's getSessionCount() counted every activityLog
 * entry, partials included. So a session opened and backed out of moved
 * somebody toward their next empathy prompt AND toward the next stage of
 * the arc. Now uses store.completedSessions(), matching Home, Progress
 * and Build Your Base.
 *
 * Checked and NOT a bug: buildSummary() has its own local sessionCount
 * meaning "this week", which looked like the empathy engine reading a
 * weekly figure. It is a separate variable for the summary line and is
 * never passed to the empathy code. Recorded so it is not re-raised.
 *
 * 12 Aug 2026 v301
 * CSS-2. Graeme, device pass part 4: "I also found lots of bad styling."
 *
 * His screenshots show the Yoga & Pilates practice picker, the Core
 * Session picker and both duration pickers rendering as plain centred
 * text -- no cards, no structure, sentences run together. Same fault as
 * the .ws-* family: valid markup, no rule, renders as a draft.
 *
 * New css/components/session-shared.css covering .cs-* (the pickers),
 * .gym-* (exercise lists) and .workout-header-title -- the last used 41
 * times, the largest single gap in the codebase, and the reason session
 * titles collide with the home icon on several screens. It had no width
 * constraint, so it ran under the fixed icon.
 *
 * verify-css.mjs ratchet tightened 157 -> 131, and both families locked
 * so they cannot regress whatever the budget says. 174 -> 131 across the
 * two passes.
 *
 * 12 Aug 2026 v300
 * Device pass part 4 continued. Three fixes.
 *
 * COUNT-1 -- Graeme: "7 out of 3 sessions registered on both home and
 * progress pages, but not in the 'Build your base' section which is the
 * reliable data. These need to match and I would guess the 'build your
 * base' data collection is correct."
 *
 * Correct diagnosis. Three surfaces, three rules: today.js and
 * progress.js counted EVERY activityLog entry including partials;
 * programmeEngine counted only genuine completions. So the two prominent
 * numbers were inflated by every session opened and abandoned, and the
 * accurate one was buried in a programme card.
 *
 * store.js v38 adds completedSessions() as the single definition, applied
 * at all four reads in today.js and both in progress.js. Two of those
 * matter more than the count: _sessionCompletedToday() drives "You moved
 * today, that's done", and _buildCoachLine() refers back to yesterday --
 * so the coach was claiming to have seen sessions that never happened.
 *
 * Partials stay IN activityLog. A partial is a real record; it is how the
 * app knows you started, and continuity reads it. It is simply not a
 * session you did.
 *
 * NAV-3 -- "Yoga was not easy to find... Can the yoga/pilates door be
 * offered in multiple places as well?" Yes. He searched Cardio/Core/
 * Strength, Mobility & Conditioning, Wellbeing and Library. Yoga lives
 * inside Mobility & Conditioning, which is reasonable and not findable --
 * somebody looking for yoga is not looking for "conditioning". Second
 * door added to Home; the original route stays. The same thing reachable
 * from more than one place is how people navigate.
 *
 * NAV-4 -- "Changing equipment and turning on session notes really hard
 * to find. Like really really hard." Both are in the Equipment tab,
 * FOURTH of seven, in a strip that scrolls with the scrollbar hidden --
 * so Profile, Programme and Conditions sat off-screen with nothing
 * saying so. Scroll-driven fade added at each edge. Does not fix seven
 * tabs, which is NAV-2's job; stops the strip actively hiding them.
 *
 * 12 Aug 2026 v299
 * EXIT-1. Device pass part 4. Graeme: "I started quite a few to see if it
 * was those. When I exited it asked me to save. I need to be able to exit
 * and not save. That's why my sessions have shot up, but I haven't done
 * any."
 *
 * session-guard.js has offered "Exit without saving" since 21 May 2026.
 * NINE views each built their own two-button exit dialog instead, and not
 * one of them included it. So opening a session to see what it was, and
 * backing out, ALWAYS wrote a partial activityLog entry.
 *
 * His Home read "7 of 3 this week" from sessions he had not done. That is
 * not a cosmetic count: exerciseHistory, continuity selection, burnout
 * detection and the weekly plan all read activityLog, so every one of
 * them was being fed sessions that did not happen.
 *
 * Nothing errored. Every dialog did exactly what it said it would.
 *
 * Discard added to all nine, wired to leave WITHOUT writing, and
 * navigating Home rather than to reflect -- there is nothing to reflect
 * on. Styled as the quietest of the three and asserted to stay below
 * "Exit and save progress", so somebody genuinely mid-session does not
 * lose work by reaching for the wrong one.
 *
 * New tools/verify-exit1.mjs.
 *
 * 12 Aug 2026 v298
 * LANG-1b. Graeme: "Do I need to do something with the audit or have you
 * applied the fix to the findings?"
 *
 * Answer was: 6 fixed, 85 left to him. Over-cautious -- the same fault as
 * manufacturing open questions, making work for him that could be done
 * here. Re-examined every instance in context:
 *
 * FIXED NOW: "brace your core" (2) and proprioception (3, glossed on use
 * the way AMRAP already is).
 *
 * FALSE POSITIVES, removed from the audit: AMRAP and EMOM are ALREADY
 * glossed on first use -- "Complete as many rounds as possible (AMRAP)".
 * They are defined terms, not jargon. v1 also counted matches in id, name
 * and youtube fields, which nobody reads as prose.
 *
 * The remaining 92 genuinely need Graeme's voice, and the audit now says
 * WHY per term rather than just listing them -- "eccentric" is not simply
 * "the lowering part" in every context, "bilateral breathing" is the
 * actual name of a swimming technique, and "hip hinge" may be a word his
 * audience already has. A wrong plain-English substitution can change
 * what the exercise asks for.
 *
 * 12 Aug 2026 v297
 * Device pass part 3. Graeme: "Audit for plain language. Standing, 2
 * point, 3 point start is confusing. Also, lack of clarity on
 * instructions for the exercise about sudden changes of pace."
 *
 * LANG-1. Both fixed, and the stance jargon was six instances not one --
 * "athletic position" and "3-point stance" across sport_conditioning.js,
 * an American-football term in a product for people who have been failed
 * by fitness culture. All six now describe the position instead of naming
 * it.
 *
 * Change of Pace Run: the timings were always in `instructions`, which
 * Graeme could not see because the session OVERVIEW shows only a name and
 * a duration. But he found a real gap in them regardless -- the surge
 * timing was "vary the timing, no rhythm", which is deliberate and reads
 * as an omission. Now says so explicitly: "somewhere between 20 and 60
 * seconds in, and it is your call when". His own suggestion, and right:
 * naming the vagueness beats leaving it to look like a gap.
 *
 * 85 further instances across the database are documented in
 * Documents/Admin/alongside_plain_language_audit_12aug2026_v1.md and
 * deliberately NOT auto-fixed -- each needs a replacement in Graeme's
 * voice, and a wrong plain-English substitution can change what the
 * exercise actually asks for.
 *
 * 12 Aug 2026 v296
 * Device pass part 2. Two fixes and a new gate.
 *
 * CSS-1 -- Graeme, on the run type picker: "Image 1 is unstyled. We need
 * to audit all pages. This was a previously known issue in Library."
 *
 * He was right that it is a class of problem rather than one screen.
 * Auditing every class rendered by a view against every class defined in
 * CSS found 174 with NO RULE ANYWHERE -- including the entire .ws-*
 * family, so walk, run, cycle and swim rendered as unstyled text on every
 * screen of all four.
 *
 * Nothing errors. A class with no rule is not a bug to any tool: the
 * markup is valid, the JS runs, the screen appears. It just looks like a
 * draft, and the only detector was somebody opening it.
 *
 * New css/components/single-activity-session.css, precached. Styled to
 * existing patterns rather than a fifth visual language: choice cards
 * follow .ci-choice, the prompt follows .gmoment.
 *
 * DISP-4 -- Graeme: "where I increase text size in settings/display the
 * things like week plan then need to be slideable like the settings
 * tabs." The week strip was grid-template-columns: repeat(7, 1fr), which
 * forces seven days into the viewport whatever the text size, so at 130%
 * Sat and Sun were simply unreachable. A fixed column count and a
 * user-controlled type scale cannot both be satisfied, and it should not
 * be the text size that gives. Now scrolls with snap, exactly as he
 * suggested. At default scale all seven still fit.
 *
 * New tools/verify-css.mjs: a RATCHET, budgeted at the current 157 rather
 * than zero. 174 cannot be fixed in one pass and a gate that fails from
 * day one gets switched off. It can only go down.
 *
 * 12 Aug 2026 v295
 * Device pass, parts 0 and 1. Four fixes.
 *
 * SB-META -- worst of the four, and unflagged. The session overview
 * printed the literal word "undefined": "Fire Hydrant undefined sets
 * 1.5 min undefined". Every field was interpolated unguarded, and not
 * every exercise has sets or a tempo -- a timed hold has a duration and
 * nothing else. The database was honest; the rendering was not. This is
 * the screen where somebody decides whether the coach knows what it is
 * doing.
 *
 * VOICE-2 -- Graeme: "The writing in the red circles, are these the
 * coach? Could they be teal?" Yes. .sb-section-why carries the coach's
 * own section reasoning and was --text-xs in --color-text-secondary --
 * smaller and greyer than the exercise names, the same treatment as the
 * "Warm-up" label above it, which is chrome. So on the one screen where
 * the coach explains itself, it looked like furniture. Now teal at
 * --text-sm. NOT gold: gold is the paid-tier marker family-wide and this
 * is free-tier content, so gold would imply the rationale is something
 * you pay for.
 *
 * CI-SPACE -- Graeme: "a lot of unnecessary dead space in check-in and
 * writing disappears off the page... leave a gap for the slides to pop
 * over the top, but bring the writing down." Cause was block:"start" on
 * every message, added 11 Aug for the opposite complaint. Now decided per
 * message: short ones anchor to the bottom so they sit above the panel,
 * tall ones anchor to the top so nothing is cut off. Trailing space 70vh
 * -> 46vh, which is the panel clearance. The two numbers are gated
 * against each other.
 *
 * VER-1b -- yesterday's version fix shipped as "vv294". The cache name
 * already carries its v; the template added another.
 *
 * 12 Aug 2026 v294
 * VER-1, found while writing the device pass instructions.
 *
 * Step 0 of that document says "check Settings > About shows v293".
 * Checking whether that was possible: the About screen's APP_VERSION was
 * HARDCODED to '115' while the cache was at 293. 178 versions of drift,
 * on the only surface that tells anybody which build their phone is
 * running.
 *
 * So every "are you on the latest?" check during device testing has been
 * meaningless -- and settings.js's own v86 note records exactly that
 * confusion happening ("on the latest version, phone was still showing
 * old, unstyled"). The tool for diagnosing stale builds was itself stale.
 *
 * Now read from the running service worker's cache name rather than
 * restated, and shows "unknown" instead of a confident wrong number if it
 * cannot be read. settings.js v19 -> v20. Cache bump only.
 *
 * 12 Aug 2026 v293
 * FEED-1. The LAST reader-without-a-writer on the board.
 *
 * applyFeedbackWeighting() has read exerciseFeedback since v1.3 and
 * nothing ever wrote it, so the weighting has never once run on real
 * data -- it takes the array, finds it empty, and returns the pool
 * untouched. store.logExerciseFeedback() was even built for it in v20.
 * The response existed; the capture never did. Fifth confirmed instance
 * of the pattern, and the last one open.
 *
 * New js/exercise-feedback.js, precached. Two buttons on the exercise
 * card in workout, core-session, prescribed-session and gym-programme.
 *
 * NOT A RATING. No stars, no scale, no "out of 10" -- the skip/dislike
 * spec section 6 settled that, and "Not a fan of this one" already
 * follows it, so this matches that pattern rather than inventing a
 * second vocabulary for the same card.
 *
 * NO "ABOUT RIGHT" THIRD OPTION: silence already means that, and a third
 * button turns an optional aside into a question on every exercise,
 * which is measurement pressure.
 *
 * store.js v36 -> v37 adds clearExerciseFeedback(), so tapping the
 * button already set undoes it -- the same undo "Not a fan" offers. A
 * signal you cannot withdraw is one people stop giving. It clears ALL
 * entries for that id, since leaving four of five behind would make the
 * undo silently do nothing.
 *
 * The control repaints itself rather than needing a view re-render: only
 * gym-programme has a re-render function of the right shape, and
 * inventing one in three views for a two-button control would be the
 * tail wagging the dog.
 *
 * P4: two of the last five are needed before selection moves anything,
 * so one hard day changes nothing, and nothing is ever displayed back.
 *
 * 12 Aug 2026 v292
 * QUIET-1. quiet-session.js logged no exerciseIds at all, so no breathing
 * pattern or mindfulness practice ever became familiar -- the same gap
 * CONT-3 closed for core and yoga. "Something like last time" could never
 * offer somebody the breathing pattern they actually use.
 *
 * The cause was an id split: this file uses short local ids ("box",
 * "478", "sigh") while the database uses full ones (box-breathing,
 * four-seven-eight-breathing, physiological-sigh). Every one has a
 * database equivalent; only the id differed. Mapped rather than renamed,
 * because renaming the local ids would touch phase data, rendering and
 * resume state for what is a logging fix. Unmapped practices log no id at
 * all rather than a local one that matches nothing.
 *
 * NOT migrated wholesale: the breathing patterns legitimately live in
 * this view -- they are phase timings and coach intros, which the
 * database does not hold -- and unlike yoga-session they carry no
 * contraindications and no watchOut, so there is no safety divergence to
 * fix. Scoped to the actual bug.
 *
 * 12 Aug 2026 v291
 * DATA-1b. v290 fixed ONE OF TWO ENGINES.
 *
 * Graeme asked whether DATA-1 was genuinely fixed. It was not.
 * session-builder.js had the new rule; workoutGenerator.js is a separate
 * engine that draws its pool from getSuitableExercises(), and that had NO
 * exclusion of any kind -- not for practices, not for length. Measured:
 * 340 exercises returned, of which 71 were 10+ minutes and 89 tagged
 * 'practice'. A generated workout could hand somebody a 30-minute Brisk
 * Walk as one of its items.
 *
 * isSessionLength() now lives once in data/exercises/index.js and is
 * applied inside getSuitableExercises() as step 0 -- before equipment and
 * conditions, so every count downstream is honest. session-builder.js
 * imports the same function rather than keeping its own copy, because a
 * second copy is exactly how two engines drift, and drift is the fault
 * this rule exists to catch.
 *
 * After: both pools contain zero long entries and zero practices. The 167
 * standalone entries remain reachable through the Library, Mobility &
 * Conditioning and the single-activity views, which do not come through
 * getSuitableExercises().
 *
 * 12 Aug 2026 v290
 * DATA-1, and it was the opposite of what the schedule said.
 *
 * The entry described contentType as "written on 368 of 556 entries and
 * read by nothing" and called retiring it "a clean standalone task".
 * Both halves were wrong. It is read in two live places -- and the real
 * fault was not dead weight but a rule that FAILS OPEN:
 *
 *   158 of 526 entries carry NO contentType at all, and the exclusion is
 *   `ex.contentType === "practice"`, so a missing value passes.
 *
 * 28 of those are 10-30 minute pieces of whole content: Brisk Walk (30
 * min), Steady Cycling (30), Treadmill Incline Walk (30), Walk-Run
 * Intervals (30), HIIT 30:30 (15), swim drill sets (10-15). Every one was
 * eligible to be picked as ONE OF FIVE components -- so a 20-minute
 * session could be built around a 30-minute walk.
 *
 * ELEVEN OF THE 28 ARE TAGGED `exercise`, CORRECTLY, AND WERE STILL
 * WRONG. That is why this is a structural rule and not more tagging: no
 * amount of correct tagging fixes a rule that fails open.
 *
 * session-builder.js now excludes anything with duration >= 600s from
 * component selection, whatever it is tagged. 600 and not 300, because
 * several legitimate components run to five minutes. 388 timed components
 * remain eligible.
 *
 * New tools/verify-data1.mjs. Cache bump only.
 *
 * 12 Aug 2026 v289
 * BURN-2. The coach and the session no longer disagree.
 *
 * BURN-1 made the recovery path reachable. Verifying it end-to-end turned
 * up the next-order fault: THREE independent definitions of burnout, in
 * three files, all feeding the same decision.
 *   detectBurnout()     data/checkin.js       average energy over 5 days
 *   isBurnoutRisk()     coach-reflection.js   3 of last 4 days low
 *   sustainedDifficulty reflect.js            3 of last 5 low
 *
 * Traced across five scenarios, TWO contradicted: the generator narrowed
 * the exercise pool while coach-reflection returned false, so the session
 * quietly got easier and the coach said nothing. Somebody flat at 4s all
 * week got a shorter, gentler session with no explanation.
 *
 * That is a P4 failure rather than a logic one. Silence on a drop is only
 * credible if there is also silence on a rise -- and here the app was
 * deciding somebody was fragile behind their back.
 *
 * isBurnoutRisk() now defers to detectBurnout() rather than becoming a
 * fourth definition, and speaks at the same threshold that starts
 * changing the session. The message is graded too: 'high' narrows the
 * pool and proposes rest, 'moderate' only steps intensity down, and
 * saying the same thing for both would either overstate a flat week or
 * understate a fortnight of exhaustion.
 *
 * reflect.js's sustainedDifficulty deliberately left alone: it selects an
 * empathy prompt rather than shaping a session. Different question.
 *
 * New tools/verify-burn2.mjs. Cache bump only.
 *
 * 12 Aug 2026 v288
 * BURN-1. Found by tracing the perimenopause persona -- somebody whose
 * whole profile is unpredictable energy, and precisely who burnout
 * detection exists for.
 *
 * TWO FAULTS, STACKED, neither of which errored:
 *   1. workoutGenerator.js:543 called checkinData.detectBurnout() with NO
 *      ARGUMENT. The function returns false on its first line for a
 *      missing history, so it returned false every time, for everybody,
 *      since the day it was written.
 *   2. Seven places in workoutGenerator.js then read burnout.level. On a
 *      boolean that is undefined, so every comparison was false --
 *      including recoveryMode: burnout.level === "high", which is what
 *      gates filterToRecoveryPool() in exercises/index.js:334.
 *
 * The entire recovery path was unreachable. Somebody could report a
 * fortnight of exhaustion and the generator would build as if nothing had
 * been said. The shape mismatch hid the missing argument and the missing
 * argument hid the shape mismatch.
 *
 * detectBurnout() now returns { level: none|moderate|high, avgEnergy },
 * which is the shape its callers were already written for -- they were
 * right and the function was wrong. It also defaults to reading the store
 * when called without an argument, so fault 1 cannot recur silently.
 * coach-proposal.js adapted: it tested truthily, and an object is always
 * truthy. 4 is kept as the outer threshold so nobody who registered
 * before stops registering.
 *
 * New tools/verify-burn1.mjs. Cache bump only.
 *
 * 12 Aug 2026 v287
 * BIAS-1. proposalBias is finally read. coach-reflection.js has computed
 * it since 03 Aug -- 'rest' or 'lighter', from severe pain, burnout risk,
 * consecutive training days and returning after time away -- written it
 * to the store, and nothing consumed it. Nine days.
 *
 * The consequence was not a crash. The coach could privately conclude
 * that today should be lighter because somebody is in a burnout pattern,
 * SAY SO in the reflection, and then hand them exactly the session their
 * energy score alone suggested. It knew, said it, and did not act on it.
 *
 * data/checkin.js gains resolveIntensity(), combining todayIntensity
 * (from energy alone) with the bias. 'lighter' steps ONE notch, so a good
 * day in a burnout pattern becomes moderate rather than being overridden
 * to low -- P7, authority never scales. workoutGenerator.js reads the
 * resolved value. store.js v35 -> v36 declares and validates the field,
 * which had never been in the file at all. Schema.md v1.29 -> v1.30.
 *
 * New tools/verify-bias1.mjs, failing 8 assertions on the pre-fix code.
 *
 * 12 Aug 2026 v286
 * PT-6 / PT-3. Four views wrote straight into activityLog, bypassing
 * store.logActivity() and losing all three of its guards: the 10-second
 * dedupe window built after the B3-3 duplicate-write bug, the
 * empty-partial guard added after Graeme backed out of a session and it
 * saved anyway, and the exerciseHistory write.
 *
 * breathing-session.js, quiet-session.js (x2), activity-log.js,
 * morning-session.js (x2). Single write path restored - reflect.js is
 * the only remaining store.set("activityLog"), and it UPDATES an existing
 * entry rather than creating one, which is correct.
 *
 * PT-3 AT ITS SOURCE. All four also wrote `duration` and `loggedAt` where
 * progress.js reads `durationMins` and `completedAt`, so every mindful,
 * breathing, morning and self-logged session counted as ZERO MINUTES.
 * activity-log.js is the worst of those: it is the screen where somebody
 * manually tells the app about a swim or a long walk they were pleased
 * with, and the app then did not hear it.
 *
 * morning-session.js had a LOCAL function called logActivity(), which
 * shadowed the store method and made the file read as compliant to any
 * grep for the name. Renamed _saveMorningSession(). Its justification
 * comment - "consistent field naming within a single file" - is marked
 * superseded: nothing reads a file, and that was the wrong unit of
 * consistency.
 *
 * New tools/verify-pt6.mjs, which fails 6 assertions on the pre-fix code
 * and specifically checks that no view shadows logActivity() again.
 *
 * 12 Aug 2026 v285
 * VOICE-1. Six therapy/self-help phrases removed from LIVE copy, and a
 * gate added so this stops depending on Graeme spotting them.
 *
 * He flagged "sits with you" in a draft. It was also live -- on the
 * day-one opening shown to somebody who had just chosen "there's a longer
 * history than any of that", which is the most delicate line in the
 * product. Five more alongside it:
 *
 *   "I want you to sit with that"      -> "That is worth stopping on"
 *   "How does that sit with you?"      -> "How do you feel about that?"
 *   "how you're reflecting on that"    -> "how you feel about that"
 *   "needs revisiting / sits with you" -> "needs going into / how you feel"
 *   "showing up for yourself"          -> "you keep coming back"
 *   "the first part of your journey"   -> "the first few weeks"
 *
 * The last is also a copy rule 10.1 breach -- "journey" is on the banned
 * internal-terms list and had been sitting in onboarding's final screen.
 *
 * tools/verify-voice.mjs checks user-facing STRINGS only. Class names,
 * function names and internal tags are not copy, and physical cues are
 * exempt: "Sit with legs extended" is a yoga instruction and "let gravity
 * do the work" is about not forcing a stretch. A gate that flagged those
 * would be switched off within a week.
 *
 * Cache bump only.
 *
 * 12 Aug 2026 v284
 * CORE-1. Graeme's call: allow dead-bug and bird-dog, but say something
 * when a condition is flagged.
 *
 * Built the P7 way rather than the generic way. "Listen to your body" on
 * its own is exactly the hedge P7 warns against -- a coach told a
 * specific area is sore, that knows this exercise loads it, and then says
 * something vague, is pretending not to know.
 *
 * Two levels, matching P7's existing three-level model:
 *   KNOWS SPECIFICALLY  bird-dog works the lower back -> names it
 *   KNOWS GENERALLY     dead-bug works core/abs, not the back -> steers
 *                       without naming, because naming an area this
 *                       exercise does not work would be the coach
 *                       claiming knowledge it does not have
 *   KNOWS NOTHING       silent
 *
 * The first version only did the named level, which left Graeme's exact
 * case -- sore back, doing Dead Bug -- silent.
 *
 * session-rationale.js gains bodyCaution() and soreAreaLoaded(), lifted
 * out of progressionInvitation() which returned early when no previous
 * lift was logged: a first-time exercise, when somebody is least sure,
 * got nothing. Alias table de-duplicated so the two rules cannot drift.
 *
 * Rendered on workout, core-session, prescribed-session and
 * gym-programme, beside watchOut. Styled as a note, never a warning --
 * amber would make an ordinary sore knee look like an injury, and
 * somebody who sees a warning every session stops reading them.
 *
 * New tools/verify-core1.mjs. Cache bump only.
 *
 * 12 Aug 2026 v283
 * YOGA-1 -- a SAFETY fix, found by chasing a stale schedule entry.
 *
 * yoga-session.js carried its own copy of 19 poses including their
 * contraindications, and 16 of the 19 had diverged from the exercise
 * database -- always toward being LESS cautious:
 *
 *   Downward Dog     view: knee, hip
 *                database: shoulder, wrist/elbow, hamstring
 *   Pilates Hundred  view: none at all
 *                database: abdominals, lower back
 *   Warrior 3        view: ankle/foot, knee
 *                database: ankle/foot, glutes, hamstring, lower back
 *
 * Nothing failed. Sessions built, poses rendered, and somebody with an
 * acute wrist injury was quietly offered a full weight-bearing wrist
 * pose, because a fix applied to the database never reached this file.
 * watchOut, present on 19 of 19 since CON-3, reached none of them.
 *
 * Contraindications and watchOut now resolve from the database at build
 * time, BEFORE the safety filter runs. Sequence timing and cues stay in
 * the view, where they belong. yoga-session.js v4 -> v5.
 *
 * verify-decisions.mjs's P5 check was widened first: it matched on
 * equipment + movementPattern, which is what a strength entry looks like,
 * so 30 pose entries walked through the check written that morning to
 * catch them. Now matches on id + name, the weakest shared signal.
 *
 * New tools/verify-yoga1.mjs. Cache bump only.
 *
 * 12 Aug 2026 v282
 * DISP-3 and LOG-4, plus a stop on DATA-1.
 *
 * DISP-3: 19 declarations were below the app's OWN stated minimum.
 * variables.css says "minimum xs 13px for readability on health app" and
 * these ran at 9px, 10px, 11px and 0.6rem -- feel-scale labels, badges,
 * day names, durations. All readable content, none decorative. Raised to
 * var(--text-xs) and gated, so the app's own standard is now enforced
 * rather than merely stated.
 *
 * LOG-4: walk, run, cycle and swim capture distance (lengths for swim)
 * plus a note, on their completion screens. Duration deliberately
 * omitted -- all four run a live clock and write durationMins already,
 * and asking somebody to type a number the app knows is what makes an
 * app feel like paperwork. A stable synthetic id per activity means
 * "last time you walked" is a real comparable note.
 *
 * DATA-1 NOT DONE, and must not be: see the schedule. contentType is
 * read in two live places, so retiring it would make 140 standalone
 * practices selectable as session components.
 *
 * 12 Aug 2026 v281
 * DISP-2. 110 hardcoded font-sizes across 20 stylesheets now respond to
 * the text-size control. Each wrapped as calc(X * var(--user-text-scale,
 * 1)) -- mathematically identity at the default, so nothing changes
 * visually for anybody who never opens the control, and the original
 * value stays legible in the source.
 *
 * DISP-1 shipped with 514 token-based sizes scaling and these 110
 * ignoring the slider. Somebody scaling text up got most of the app
 * larger and a scattering of labels, badges and headings stubbornly
 * unchanged -- which is arguably worse than nothing scaling, because it
 * looks broken rather than unsupported.
 *
 * Gated: verify-disp1.mjs now fails if any hardcoded font-size reappears
 * outside variables.css.
 *
 * SEPARATE FINDING, not fixed here: 20-odd of those declarations are
 * BELOW the app's own --text-xs of 13px -- 9px, 10px, 11px, 0.6rem --
 * mostly in global.css, morning-session.css and weekly-plan-v2.css. They
 * now scale, so somebody can enlarge them, but they are too small by
 * default. Raised as DISP-3.
 *
 * 12 Aug 2026 v280
 * Four items from the verified-open list, all silent failures.
 *
 * PRESC-1 (new, found while doing CONT-3): completeSession() in
 * prescribed-session.js never logged anything. It awarded credits and
 * navigated away, so a FINISHED prescribed session -- the coach's own
 * condition-specific recommendation -- was recorded only if ABANDONED,
 * and then only as partial. Now logs as completed, with a session clock
 * added since the file had none (PT-3's problem, in a file PT-3 never
 * scoped).
 *
 * CONT-3: core-session, yoga-session and prescribed-session logged an
 * exercise COUNT and never the ids, so store.recordExercises() never
 * fired for them and exerciseHistory never learned a single core
 * exercise or yoga pose. Continuity-aware selection and the drop-in
 * coach question's 21-day window could not see any of it.
 *
 * LOG-3: session notes now reach core-session and prescribed-session.
 * Physio-prescribed work is where a note matters most -- "3kg felt fine,
 * 4kg pulled" is exactly what somebody needs at their next appointment
 * and cannot reconstruct afterwards.
 *
 * PT-5: store.logSession() removed. Zero callers. progressLog itself
 * stays, live. store.js v34 -> v35.
 *
 * New tools/verify-cont3.mjs, which fails 8 assertions on the pre-fix
 * code. Cache bump only, no new files.
 *
 * 12 Aug 2026 v279
 * SCHEME-1. Colour scheme control: dark (default), light, high contrast.
 *
 * Dark remains the product and the design intent -- Graeme, 12 Aug: "I
 * must insist on dark mode default with the potential for adaptations by
 * the user." Light and high contrast are adaptations somebody chooses,
 * and nothing changes for anyone who does not.
 *
 * Logic from the DPC Hub settings file he supplied; none of its values,
 * because that product is light-by-default and this one is not -- its
 * "dark theme" is this app's normal state.
 *
 * Light exists because light-on-dark smears for people with astigmatism
 * and light sensitivity runs both ways. For an audience of neurodivergent
 * adults, people navigating hormonal change, and people with chronic
 * conditions, display mode is functional rather than cosmetic.
 *
 * High contrast was previously reachable ONLY via
 * @media (prefers-contrast: high) -- i.e. only if somebody had already
 * found their OS setting. That query is kept; the scheme makes it
 * choosable.
 *
 * variables.css v3 -> v4, display-prefs.js v1 -> v2, settings.js v18 ->
 * v19, display-preferences.css v1 -> v2, index.html pre-paint script
 * extended. tools/verify-verify-contrast-check.mjs v1 -> v2 now runs the full matrix
 * against ALL THREE schemes -- every pairing measured, worst 4.68:1.
 * Cache bump only, no new files.
 *
 * 12 Aug 2026 v278
 * DOOR-1, and a stale-code correction that matters more than the feature.
 *
 * IN STEP WAS GATED BEHIND isPremium() AND SHOULD NOT HAVE BEEN. It was
 * Personal tier in the 9 Aug build; the 12 Aug tier decision made it free
 * (Destination Architecture sections 9 and 18) and the code never
 * followed. So the single best demonstration of what this product is for
 * was invisible to exactly the people it was written for. Ungated.
 *
 * DOOR-1: the offer from Destination Architecture section 9 now exists,
 * verbatim, at the end of an In Step scenario -- "the best door in the
 * product, because someone who has just finished a scenario has FELT the
 * shape of the thing." Helper layer, visibly distinct from the coach
 * (P1/P2), shown to free users only.
 *
 * noticing.js, in-step.js, new css/components/upgrade-door.css,
 * main.css v18 -> v19.
 *
 * 12 Aug 2026 v277
 * GM-1 completion. Grounding moments wired into yoga-session.js v3 -> v4.
 * Yoga is the natural home for these: it is already the frame, and a pose
 * held still is exactly the plank case Graeme described. Cache bump only.
 *
 * Recorded because it caused real friction: three items were re-raised as
 * open questions after Graeme had already settled them -- the 20 texts
 * (approved), In Step's relationship to the free tier (agreed 9 Aug), and
 * yoga (agreed earlier the same day). Restating settled decisions as open
 * ones wastes his time and makes finished work look unfinished. Check the
 * record before asking.
 *
 * 12 Aug 2026 v276
 * GM-1. Grounding moments. New js/data/grounding-moments.js and
 * css/components/grounding-moments.css, both precached. store.js v33 ->
 * v34 and Schema.md v1.28 -> v1.29 add the `grounding` field.
 * workout.js v11 -> v12 renders them. main.css v17 -> v18.
 *
 * Twenty moments across seven movement families, matched from fields
 * every exercise already carries rather than a new field on 550+ entries.
 * No research cited anywhere in the feature, per Graeme 12 Aug: claim,
 * why, and what to look out for -- the product does not argue from
 * papers. Nothing promises an outcome.
 *
 * 12 Aug 2026 v275
 * LOG-2. Session notes on yoga poses, in "gentle" mode -- duration and a
 * free note only, no reps and no level. Graeme, 12 Aug: a pose is not a
 * set, and counting reps there would import the frame the practice exists
 * outside of. session-log.js v1 -> v2 gains the mode; yoga-session.js
 * v2 -> v3 uses it. Cache bump only, no new files.
 *
 * 12 Aug 2026 v274
 * LOG-1. Session notes. Graeme: "Weight notes should be on. But not just
 * weight. Time, tension, elevation etc."
 *
 * The store already did all of it -- store.js v28 generalised logLift()
 * to nine metrics on 11 Aug, and the field set already adapted to the
 * equipment. What was missing was REACH and TRUTH. The block lived inside
 * gym-programme.js, so of eleven session views exactly one offered it;
 * and Settings called it "Weight notes -- jot down what you lifted",
 * describing a narrower feature than existed.
 *
 * New js/session-log.js and css/components/session-log.css, both
 * precached. gym-programme.js v3 -> v4 now imports rather than owns it
 * (its private copies and its .gp-lift CSS removed, not left dead).
 * workout.js v10 -> v11 gains it -- the main coach-built session
 * previously offered no way to write anything down at all. settings.js
 * v17 -> v18 renames it "Session notes" with copy naming the real
 * metrics. main.css v16 -> v17. New tools/verify-log1.mjs.
 *
 * Deliberately NOT added to breathing-session.js or quiet-session.js:
 * those are restoration, and a metrics box on a screen whose purpose is
 * to stop measuring would contradict the product.
 *
 * 12 Aug 2026 v273
 * C1 copy corrected. v272 rendered Graeme's supporting sentence as the
 * question itself; he meant the question as the heading with that
 * sentence beneath. views/onboarding/lifestyle.js v4 -> v5,
 * css/layouts/onboarding-additions.css gains .lifestyle-group__sub.
 * The question copy is now defined once and shared by both render sites
 * rather than duplicated. Cache bump only.
 *
 * 12 Aug 2026 v272
 * C1 second half. The conditional leg question is built and live -- the
 * last outstanding half of the safety fix that has been held since 12 Aug
 * pending sign-off on its wording, because a question about whether
 * somebody's legs work is the most sensitive in the product. Wording
 * agreed with Graeme; optional, with "I'd rather not say".
 * views/onboarding/lifestyle.js v3 -> v4, store.js v32 -> v33,
 * Schema.md v1.27 -> v1.28, new tools/verify-c1.mjs.
 *
 * A REAL HOLE was found while making the question optional, and optional
 * would have opened it: the question fires when chairRise !== 'yes', but
 * the fail-safe only triggered on needsSeated (chairRise === 'no'). So
 * somebody who said getting out of a chair is NOT EASY, then declined the
 * question, fell through to legPower 'full' and fully loaded leg work --
 * the original C1 bug, one answer to the left. The default now covers
 * exactly the people the question is asked of. Cache bump only.
 *
 * 12 Aug 2026 v271
 * EMP-2. Closes the two gaps EMP-1 raised, both of which turned out to be
 * code rather than content -- EMP-1's "needs Graeme, not code" framing was
 * wrong and is corrected in each file's own header.
 * (1) "The coach made visible adjustments" is now evaluable:
 * session-builder.js v22 -> v23 writes session.rationale.adjusted, and
 * reflect.js v4 -> v5 reads it, date-guarded.
 * (2) Stage 5's missing catch-all needed no new prompt. Every stage header
 * in empathy-transfer.js already carried a session range and nothing read
 * them; stage advance counted firings only, so stage 5 was entered around
 * session 77 against a documented 85+ where every prompt gates at 85 or
 * higher. STAGE_SESSION_FLOOR now enforces the file's own ranges.
 * empathy-transfer.js v2 -> v3. Re-simulated over 160 sessions: stage 5
 * entered at 89, zero fallbacks. Cache bump only.
 *
 * 12 Aug 2026 v270
 * INF-CACHE: 25 of 98 JS modules and 15 CSS files were missing from
 * SHELL_URLS, found while adding data/empathy-transfer.js. All added, so
 * SHELL_URLS now covers every js and css file on disk.
 *
 * SEVERITY, stated accurately after checking the fetch handler rather
 * than assumed: this is NOT "offline was broken". The handler is
 * cache-first then network-and-cache, so an unlisted file is fetched and
 * cached the first time it is used online. The real exposure is a route
 * the person has never opened, opened for the first time with no signal
 * -- tapping Upgrade in a basement gym, or a session type never tried
 * before. Precaching makes it guaranteed rather than incidental.
 *
 * Three dead entries removed: swimming-cycling.js and sport-conditioning.js
 * were listed with hyphens where the real files use underscores, so those
 * two exercise categories never cached while appearing to; views/about.js
 * outlived its file. allSettled meant all three failed silently.
 *
 * EMP-1, condition-aware empathy selection. Prompts were chosen by
 * pool[atStage % pool.length] -- rotation -- while reflect.js held, at
 * that exact moment, the person's answers to how the session felt,
 * whether pain was worse, and mood after. It used none of them.
 * data/empathy-transfer.js v1 -> v2 (prompts become objects carrying
 * their own conditions; all 21 strings byte-identical, verified by
 * assertion; new matcher). views/reflect.js v3 -> v4 (context builder;
 * cadence untouched -- this changes WHICH prompt fires, never WHETHER).
 * store.js v31 -> v32 and Schema.md v1.26 -> v1.27 for empathyLastPrompt,
 * without which the repeat cap could never trigger. New
 * tools/verify-empathy.mjs. No new files to cache; both changed modules
 * were already in SHELL_URLS. Cache bump only.
 *
 * 12 Aug 2026 v269
 * DISP-1, display preferences. New Settings > Display tab: text size,
 * line spacing, letter spacing, underline links, stronger focus outlines.
 * New js/display-prefs.js and css/components/display-preferences.css,
 * both added to SHELL_URLS. css/base/variables.css v2 -> v3 (the --text-*
 * and --leading-* tokens now multiply a user scale; the dead
 * @media (prefers-larger-text) block removed - not a real media feature,
 * never matched). css/main.css v15 -> v16. js/views/settings.js v16 -> v17.
 * index.html gains an inline pre-paint script so preferences apply before
 * first paint instead of flashing. css/base/reset.css: .sr-only aliased
 * to .visually-hidden (A11Y-3 - seven elements used a class that was
 * never defined, five of them holding text meant to be heard not seen).
 * New tools/verify-disp1.mjs. Defaults are exactly 1/1/0em, so nothing
 * changes for anyone who never opens the tab.
 *
 * 12 Aug 2026 v268
 * A11Y-2. The html.light-mode block removed from css/base/global.css and
 * archived to Documents/Archive/ with its reasoning. It was unreachable
 * (no JS or HTML ever set the class, no Settings toggle despite the
 * comment claiming one) and would not have worked if it had been:
 * six tokens never overridden, so light text sat on a dark
 * --color-bg-elevated at 1.19-2.06:1 across 56 rules. Also removes
 * --color-bg-surface, a token defined only inside that block and read by
 * nothing. Zero live effect - every rule was scoped under a class that
 * has never been applied. Light mode remains wanted as a scoped beta
 * feature; see the archive note. Cache bump only.
 *
 * 12 Aug 2026 v267
 * A11Y-1. css/base/variables.css v1 -> v2: --color-text-secondary and
 * --color-text-muted lightened so both clear AA on --color-bg-elevated,
 * the lightest surface in the palette. 56 rules set an elevated
 * background and 15 put secondary or muted text on it, measuring 4.30
 * and 3.91 against a 4.5 floor; --color-bg-hover is the same value, so
 * every card hover state was affected too. Fixed at the token, not in 15
 * places. css/components/checkin-conversation.css v8 -> v9: corrects the
 * measurements in its own header, which the token change invalidated.
 * New tools/verify-verify-contrast-check.mjs gates the whole matrix. Cache bump only.
 *
 * 12 Aug 2026 v266
 * The two "logged, not fixed" items from DIC-1, actually fixed. Graeme
 * pushed back on the logging and was right: touch-once means a file
 * appears in one session's scope, not that scope can never grow, and
 * neither store.js nor Schema.md had been opened this session. The rule
 * was being used as a reason rather than applied as one.
 * js/store.js v30 -> v31: set() now lazily inits the way get() already
 * did. Documents/Live State/Schema.md v1.25 -> v1.26: DOC-2, the front
 * page said store.js v30 in the header and v21 four lines later.
 * Cache bump only, no new files.
 *
 * 12 Aug 2026 v265
 * DIC-1, the drop-in coach question. js/views/checkin.js v13 -> v14 (the
 * question, its 21-day gate, and the sessionVariety write - sessionVariety
 * was a reader without a writer, so selection has been running on a default
 * nobody chose). css/components/checkin-conversation.css v7 -> v8 (new
 * .ci-choice buttons; recessed rather than elevated surface, because the
 * nearest existing pattern fails AA on its sub-line). No new files - cache
 * bump only. No store schema change.
 *
 * HEADER GAP, recorded honestly rather than reconstructed: entries below
 * stop at v253 while CACHE_NAME had reached v264. Eleven bumps during the
 * long 12 Aug session (CON/CONT/CAP streams and the third-pass trace fixes)
 * went in without header entries. Those changes are documented in the master
 * schedule at v151; they are simply not itemised here, and inventing eleven
 * entries after the fact would be worse than saying so. The counter is
 * correct again from v265 forward.
 *
 * 11 Aug 2026 v253
 * Three routes pointed at view files that never existed. 'about' removed
 * (Settings already had a panel), community-impact and annual-reflection
 * built, and front doors added for both plus the activity log.
 *
 * 11 Aug 2026 v252
 * Every tickable equipment id now unlocks something. 24 did not - ticking a
 * pull-up bar changed nothing. 12 entries written, the rest mapped to kit that
 * asks the same thing.
 *
 * 11 Aug 2026 v251
 * Full integrity sweep - 85 of 544 exercises were unreachable by any session
 * type, and three safety exclusions named conditions that do not exist so they
 * never fired. Both fixed, plus a permanent audit to catch the next one.
 *
 * 11 Aug 2026 v250
 * EQ-1 - balance boards, jump boxes and skipping ropes now actually appear.
 * New balance-work and power categories, plus nine entries for the home
 * equipment that was one exercise deep.
 *
 * 11 Aug 2026 v249
 * Persona trace fixes - no category may fill more than a third of a section
 * (a Mobility session opened with five breathing practices), leg function is
 * now asked separately from standing, and 17 seated entries added to the
 * categories that had only one candidate.
 *
 * 11 Aug 2026 v248
 * Progression stays invitational even when the coach knows. What changes with
 * knowledge is the specificity, not the authority -- "consider taking some
 * weight off", never "take some weight off".
 *
 * 11 Aug 2026 v247
 * The coach is now direct when it knows: if you have said an area is sore and
 * the exercise loads it, it says so and suggests taking weight off rather than
 * hedging. Plainer arc language.
 *
 * 11 Aug 2026 v246
 * Progression is invited, never directed. The coach offers a little more only
 * when the day suits it, invites less during a flare, and treats holding steady
 * on a low day as the achievement. Never a number.
 *
 * 11 Aug 2026 v245
 * The coach now explains the programme - why these exercises, together, today,
 * how they feed the person's stated goals, and what it is building towards.
 * New js/data/session-rationale.js.
 *
 * 11 Aug 2026 v244
 * Check-in pacing and scroll - the newest coach message can now scroll to the
 * top of the viewport, and the energy and mood panels open on a tap rather
 * than a 400ms timer.
 *
 * 11 Aug 2026 v243
 * In-card performance notes generalised - speed and incline for a treadmill,
 * resistance level for a cross trainer, band colour, duration for a hold.
 * Recording is now on by default.
 *
 * 11 Aug 2026 v242
 * Time question removed from check-in (it was asked twice), and a reversible
 * "Not a fan of this one" control added to the exercise card. Exercise
 * preferences are now honoured by generated sessions, not only prescribed ones.
 *
 * 11 Aug 2026 v241
 * CAP-4 - new seated.js, 21 entries of seated cardio, strength, core, lower
 * body and chair-supported standing. Database 497 -> 518.
 *
 * 11 Aug 2026 v240
 * CAP-1/CAP-2 - capability screen in onboarding, and all 497 exercises tagged
 * with position, impact and balanceDemand so the gates read data rather than
 * matching on exercise names.
 *
 * 11 Aug 2026 v239
 * CAP-3 - training intent (improve/maintain/recover) tilts selection, and all
 * six loaded carries are now reachable (nothing selected them before).
 *
 * 11 Aug 2026 v238
 * Empty-session guard (exiting a session you never started no longer saves it)
 * and CAP-1, a four-question capability screen measuring what a person can do
 * rather than how often they move.
 *
 * 11 Aug 2026 v237
 * Persona trace round 2 - slot-weighted anchoring, difficulty ceilings raised,
 * all 30 untagged yoga entries tagged, a new impact gate (no jumping or
 * sprinting for sedentary/light/returning/unknown), and sessionVariety.
 *
 * 11 Aug 2026 v236
 * Persona trace fixes - duplicate exercises within a session (12% of
 * sessions), warmup difficulty ceiling, and an unsafe difficultyLevel
 * default that treated untagged exercises as the easiest possible.
 *
 * 11 Aug 2026 v235
 * CONT-1 - the app now records WHICH exercises were completed, not only how
 * many, and session selection is continuity-aware. store.js v22 adds
 * exerciseHistory. Sessions now repeat key movements instead of handing out
 * 497 exercises at random.
 *
 * 11 Aug 2026 v234
 * CON-9 complete - watchOut ("What to watch for") and load ("How heavy") now
 * on all 497 exercises. Every exercise the app can hand a person carries full
 * guidance: instructions, why, coaching, what to watch for and how heavy.
 *
 * 11 Aug 2026 v233
 * Cable Pallof Press added; watchOut and load added to both band versions.
 *
 * 11 Aug 2026 v232
 * CON-4/CON-8 - new gym.js (31 entries: machines, conditioning, cable and
 * machine strength, loaded core, med ball, balance, plyo) and equipment is
 * now a preference in selection, not only a permission. Gym sessions went
 * from 0-1 equipment exercises out of 13 to 11 of 13.
 *
 * 11 Aug 2026 v231
 * CON-6 - session-builder's private 70-entry pool retired. The builder now
 * selects from all 465 shared exercises, so every exercise it returns carries
 * full guidance. New js/data/session-categories.js.
 *
 * 11 Aug 2026 v230
 * All 9 cardio-warmup entries rewritten to the Exercise Entry Standard - the
 * four machine ones (bike, treadmill, cross trainer, rower) rendered with no
 * guidance at all.
 *
 * 11 Aug 2026 v229
 * Pulse-raiser entries rewritten to the Exercise Entry Standard (they had no
 * instructions/why/coaching/watchOut and rendered near-blank), and session
 * preview durations now read "5 min" rather than "300s".
 *
 * 11 Aug 2026 v228
 * PT-19 - every generated session now opens with a pulse-raiser unless there
 * is a named, spoken reason it should not. Five bodyweight pulse-raisers
 * added; two unreachable equipment tags corrected.
 *
 * 11 Aug 2026 v227
 * CON-3b - watchOut ("What to watch for") and load ("How heavy") now render
 * on all four exercise card views. Neither field had a renderer anywhere in
 * the product, so content authored to the Exercise Entry Standard would have
 * been invisible.
 *
 * 11 Aug 2026 v226
 * CON-1/CON-2 — one exercise registry (exercises.js is now a shim over
 * exercises/index.js) and a new equipment-map.js resolving granular user
 * equipment ticks to the coarse tags exercises carry. 92 of 124
 * equipment-requiring exercises were previously unreachable for every user.
 *
 * 11 Aug 2026 v225
 * gym-programme.js rebuilt to genuinely match prescribed-session.js and
 * workout.js's UX, per Graeme's direct screenshot comparison: "Screenshot
 * 1 is flat and barely offer any interaction... They all need to be like
 * S2&3." Confirmed precisely why: 10 Aug's fix made the why/instructions/
 * video content actually render, but never touched the structural gap —
 * this file was still showing every exercise as a scrollable list all at
 * once (renderExerciseCard x N, one "Session done" button at the
 * bottom), while prescribed-session.js/workout.js walk through one
 * exercise per screen with a progress header, timer or big reps
 * display, and structured guidance sections. The screens looked
 * completely different in practice, exactly as the screenshots showed.
 *
 * Rebuilt renderSession()/the exercise renderer/event handling to walk
 * one exercise at a time. Reuses the exact shared CSS classes
 * prescribed-session.js and workout.js already use (workout-header,
 * exercise-display, exercise-role-badge, timer-circle, reps-display,
 * exercise-instructions, coaching-tip, youtube-link, workout-actions) —
 * confirmed all already defined and globally loaded via workout.css, no
 * new CSS needed — rather than gym-programme's own bespoke
 * gp-exercise-card__* classes, so this genuinely looks like the same
 * app now, not an approximation. parseHoldSeconds()/formatTime() copied
 * directly from prescribed-session.js's proven implementation.
 *
 * Completion tracking changed from DOM-scanning aria-pressed buttons
 * (only possible when every exercise was visible at once) to a
 * completedExerciseIndices Set, incremented on "Next Exercise"/"Finish
 * Session" (which now double as the completion action, same as
 * prescribed-session.js), not on "Skip this one" — matches
 * prescribed-session.js's skip behaviour exactly.
 *
 * Week 6 glance / Week 12 reflection moments, programme progression
 * logic, A/B session alternation, activityLog/progressLog writes, and
 * exit-guard/partial-save behaviour all unchanged — only the per-
 * exercise walkthrough was rebuilt. gym-programme.js v4→v5.
 *
 * Old gp-exercise-card__* CSS rules now unused by this file, not
 * deleted — the gp-moment glance/reflection styles in the same file are
 * still needed. Cleanup logged as its own decision, not guessed at here.
 *
 * Not yet on-device confirmed.
 *
 * 10 Aug 2026 v224
 * Two connected requests from Graeme, both fully done: (1) restore
 * YouTube search-term links across the exercise database ("so we get
 * the most up to date versions and avoid any issue with discontinued
 * or old videos" — search terms, not direct links); (2) audit every
 * session view for consistent what/how/why/support display, since
 * "some exercises still look like Name, what to do, mark as done."
 *
 * Part 1 — YouTube links. All 461 exercises across the main database
 * (js/data/exercises/*.js, previously zero coverage) now have tailored
 * search-term youtube fields. Not a blind bulk pass: traced content
 * style per file first (running.js mixes real technique drills with
 * paced training sessions — 35 entries hand-crafted, not formula-
 * generated). Three quality passes run afterward, each catching real
 * issues: stray lowercase roman numerals ("warrior i"), duplicated
 * words ("technique technique", "yoga yoga"), one exercise with two
 * near-duplicate database entries (flagged, not merged). Confirmed via
 * a real import test: 461/461 loading correctly, zero gaps, zero
 * remaining quality issues on the final pass.
 *
 * Part 2 — UI consistency audit, the connected finding that mattered
 * most: all 461 exercises already had instructions/coaching/why fields
 * at 100% coverage BEFORE this session — the what/how/why content has
 * been sitting there ready the whole time. The "Name, what to do, mark
 * as done" screens weren't missing content, they had silent field-name
 * bugs in the display code:
 *   - workout.js: regenerated a generic "{name} exercise form" query
 *     instead of using each exercise's own tailored .youtube term.
 *   - gym-programme.js: THREE mismatches in one block — checked
 *     exercise.setup (real field: instructions), exercise.whyThis
 *     (real: why), exercise.videoUrl expecting a direct link (real:
 *     .youtube, a search term — Graeme's exact point about search
 *     terms vs discontinued direct links, playing out as a second bug).
 *   - core-session.js: instructions/coaching/youtube never rendered at
 *     all despite 100% data coverage; separately, exercise.cue
 *     (singular, never existed) should have been exercise.cues
 *     (plural array) in the pre-session overview list.
 *   - prescribed-session.js: the most concerning — zero guidance shown
 *     for ANY prescribed exercise, ever, just name + sets/reps + notes.
 *     Fixed by reusing the exact EXERCISES lookup pattern already used
 *     for its safety check — database-linked exercises now show full
 *     guidance, manually-added ones correctly still show notes only
 *     (verified both paths with a direct test).
 *   - yoga-session.js: its own private 30-pose pool (a third, separate
 *     exercise database, flagged as a real architectural concern, not
 *     fixed tonight) had good description/cues already but zero
 *     youtube coverage — added to all 30, wired up display, same
 *     singular/plural cue bug fixed. A `why` field doesn't exist in
 *     this pool's data at all — genuine content authoring, not a
 *     mechanical fix, deliberately left as a clean follow-up rather
 *     than rushed at the end of a long session.
 *
 * Confirmed correctly OUT of scope: walk/run/swim/cycle-session.js use
 * a continuous-activity + periodic coach-prompt pattern, not itemized
 * exercises — Graeme's complaint doesn't apply to these, verified by
 * tracing their actual render logic rather than assumed.
 *
 * js/data/exercises/*.js (11 files, 3 version-bumped, 8 given their
 * first-ever version header), workout.js v6→v7, gym-programme.js
 * v3→v4, core-session.js v5→v6, prescribed-session.js v3→v4,
 * yoga-session.js v6→v7. Full syntax check clean across all 16 files.
 * Not yet on-device confirmed.
 *
 * 10 Aug 2026 v223
 * Overnight autonomous session (Claude, "make decisions following my
 * previous decision behaviours"). Scoped deliberately narrow: small,
 * well-evidenced, low-risk fixes that reduce untested surface area,
 * not new speculative features piled on an already-large unconfirmed
 * backlog — matching the pattern Graeme has repeatedly favoured
 * (phase, defer, confirm before building more).
 *
 * Two real bugs found and fixed in noticing.js's "Your reflections":
 * since journal-entry.js v3's privacy rewrite (14 Jul), entries have
 * been written as {id, date, text, tags, noWords} — but noticing.js was
 * still reading entry.createdAt/category/body (all undefined since 14
 * Jul) and entry.type === "weekly-noticing" (never written anywhere,
 * always false). Consequence: reflections showed blank date/text for
 * every entry, AND getRecentEntries()'s sort compared new Date(undefined)
 * — NaN vs NaN — meaning entries were never actually sorted by recency
 * at all, just left in original array order. Both fixed to read the
 * real fields; the dead "This week" badge (always-false type check)
 * removed rather than a working version invented. noticing.js v4→v5.
 *
 * journalEntryType pre-select investigated, NOT fixed — found bigger
 * than the master schedule's note suggested: journal-entry.js's v3
 * rewrite dropped the entire pre-selected-screen mechanism, not just
 * the field read. Fixing it means designing what a type-specific
 * screen should look like — a real product decision, left for Graeme.
 *
 * Bodyweight-only lower-body content gap closed: session-builder.js v3,
 * four new exercises (hip-hinge/single-leg/squat-pattern/leg-isolation),
 * matching the exact format and safety conventions of everything
 * already in the pool. Confirmed via test: no-equipment Lower Body went
 * from 0 main exercises to 4. Full 7-type regression re-run clean.
 *
 * Real correction to a stale schedule note, not an execution: the
 * "orphaned duplicate, safe to delete" file (exercises/index.js) is
 * confirmed NOT orphaned — three live features (conditionProgrammes.js,
 * core-session.js, prescribed-session.js) now import from it, all
 * built since the old note was written. Traced precisely: it and
 * exercises.js (workoutGenerator.js's import) are currently
 * byte-identical in logic (diffed directly, only import-path depth
 * differs) — a real structural risk (manual sync required forever, or
 * silent drift) but not something to merge unilaterally overnight.
 * Documented, neither file touched.
 *
 * Safety trace of the Severe-pain Rest/Adapt flow (coach-proposal.js,
 * store.js's recordSeverePainChoice()) — read closely, no bugs found.
 * One minor, non-urgent observation: severePainChoices has no cap
 * (unlike activityLog's 200-entry limit) — not fixed, not urgent.
 *
 * Deliberately not touched, all needing real product judgment rather
 * than a defensible autonomous call: coach-reflection.js deletion,
 * coach-proposal.js's renderBypassDoor() unused parameter, the
 * difficulty-scale migration, gym-programme.js's missing guided
 * walkthrough, NEW-2 (recalibration engine), Wellbeing-first entry.
 *
 * 09 Aug 2026 v222
 * "In Step" (Noticing Hub, Personal tier) — new js/views/in-step.js and
 * js/data/in-step-scenarios.js added to precache, alongside noticing.js.
 * store.js v17->v18, router.js v13->v14, noticing.js v3->v4. See
 * Schema.md v1.17 and master schedule for full detail. Cache bump only.
 *
 * 05 Aug 2026 v221
 * Gym Session Builder Phase 1 (blueprint alongside_blueprint_gym-
 * session-builder-phase1_05aug2026_v2.md), run end to end. Root cause:
 * Library's "At the gym" Core/Upper body/Lower body/Strength cards were
 * confirmed non-functional duplicates -- all navigated to gym-programme
 * with no parameter, and gym-programme.js had no way to receive one.
 * Fixed by routing into the already-working session-builder.js system
 * instead, with Graeme's fuller vision built on top: allocation presets
 * (Balanced/Mostly strength/Mostly mobility, warmup always floors at 1
 * regardless), a location step ("home or gym today", asked once a
 * session type is picked, defaults home, never sticky), and a three-
 * route build-mode step (Coach builds it / Coach recommends, I'll
 * choose / Build my own) mirroring conditionProgrammes.js's
 * architecture, not its persistent-storage model. Also built: real
 * cardio-warmup content (bike/treadmill/cross-trainer/rowing machine),
 * genuinely missing before -- equipment options existed nowhere for
 * this, now do, wired into Upper/Lower/Full/Glute's warmup categories.
 * "Strength" retired from Library (never mapped to a real SESSION_TYPES
 * id) in favour of "Glute Focus" (already existed in the engine, never
 * surfaced). Settings' Equipment panel now shows a saved-equipment
 * summary instead of a bare button.
 *
 * session-builder.js v1->v2, session-builder-ui.js v3->v4, library.js
 * v2->v3, settings.js v13->v14.
 *
 * Real bug caught during testing, not shipped: an earlier edit adding
 * cardio-warmup to Glute Focus's warmup categories accidentally deleted
 * its entire mainCategories line in the same str_replace (old_str
 * included it for match-uniqueness, new_str dropped it). Found by a
 * real smoke test exercising all 7 session types, not by inspection --
 * fixed before commit, confirmed via re-test afterward. All 7 types
 * (including glute) now build correctly with no crashes, and the
 * warmup safety floor confirmed firing correctly even with zero warmup
 * exercises selected.
 *
 * Found, not fixed -- pre-existing content gap: lower-body main
 * exercises (squat-pattern/hip-hinge/single-leg/leg-isolation
 * categories) have no bodyweight-only options in the existing pool --
 * confirmed via direct count, every tagged exercise requires equipment.
 * A user with no equipment selecting Lower Body gets 0 main exercises.
 * Pre-existing, not introduced by this session -- logged, not guessed
 * at with new content.
 *
 * Not yet on-device confirmed -- no device available this session.

Also found and fixed while touching sw.js: js/session-builder.js and
js/views/session-builder-ui.js were never in SHELL_URLS' precache list
at all, despite existing since 21 May -- pre-existing gap, more
consequential now this feature is reachable directly from Library
rather than only a buried bypass door. Added both.
 *
 * 04 Aug 2026 v220
 * Design Consistency Audit, Half A (structural pass, run solo while
 * Graeme was at the gym). Found and fixed: --color-bg-elevated was
 * referenced 46+ times across 14 CSS files with no definition anywhere
 * - every "elevated surface" app-wide (nested cards in Settings,
 * Conditions Update, Mobility & Conditioning, Today, Progress, Library,
 * journal entries, onboarding, gym-programme) was rendering with no
 * background at all. Added to base/variables.css, matched to
 * --color-bg-hover's tier based on a real usage site's confirmed role
 * (hover feedback), not invented arbitrarily. main.css v14->v15. Also
 * confirmed, not fixed (architectural/design decision, not a solo
 * call): five-plus screens each reinvent their own "card" component
 * from scratch rather than sharing one base - no visible bug today,
 * flagged for a real consolidation conversation. Half B (screenshot
 * review) not yet started - needs Graeme, and should happen after this
 * fix since several screens now look different than when the audit was
 * scoped this morning. Full findings:
 * alongside_design-audit-half-a-findings_04aug2026_v1.md.
 *
 * 04 Aug 2026 v219
 * dead-bug/bird-dog contraindications discrepancy resolved — Graeme's
 * content decision. Dead Bug's empty exclusions and Bird Dog's lower-
 * back/glutes exclusions both confirmed correct as written; Bird Dog
 * gets a genuine addition, wrist-elbow-acute, for the real wrist
 * loading in its hands-and-knees position that nothing previously
 * captured. strength.js v2→v3. Smoke-tested against the real
 * contraindication-check logic before shipping. This data now feeds
 * prescribed-session.js's safety check directly, not just descriptive
 * content.
 *
 * 04 Aug 2026 v218
 * Cross-condition exercise reuse — Graeme's recommendation request,
 * refined once before building (first draft would have duplicated
 * shared exercises rather than genuinely reusing them). conditionId
 * (singular) replaced with conditionIds (array) on prescribedExercises
 * entries; one exercise can now serve more than one condition as a
 * single entry — one completion state, one credit award, shown once
 * per condition it belongs to rather than duplicated. New
 * getEntryConditionIds() keeps old singular-shaped entries working
 * with no migration step. commitProgramme() reuses existing entries
 * by exerciseId instead of duplicating; both builder functions bias
 * toward reuse and annotate candidates so the UI can show "Already in
 * your X programme." conditionProgrammes.js v2→v3, conditions-
 * update.js v6→v7, mobility-conditioning.js v1→v2, prescribed.js
 * v1.3→v1.4, conditions-update.css v6→v7. Smoke-tested against real
 * overlapping conditions and backward compatibility before shipping.
 * Schema.md v1.15→v1.16.
 *
 * 04 Aug 2026 v217
 * The most important fix from today's feedback batch — prescribed-
 * session.js v2→v3: real-time contraindication check added. Was
 * reading zero condition/pain data, unlike every other session type.
 * New _checkContraindication() flags (doesn't hide/block) an exercise
 * when its contraindications match today's active conditions, using
 * the exact same visual pattern as coach-proposal.css's existing
 * constraint flag. Smoke-tested against real exercise data before
 * shipping. workout.css v2→v3 for the new .ps-contra-flag styling.
 *
 * 04 Aug 2026 v216
 * Mobility & Conditioning's real landing page, built to Graeme's
 * confirmed design. New js/views/mobility-conditioning.js (router.js
 * v13): three cards — Start a Mobility Session (routes to
 * core-session.js, already condition-aware), My Conditions Programme
 * (collapsed by default, count + expand, "Not created" links straight
 * into Conditions Update when empty), Log an event (Library). Replaces
 * the today.js smart-routing hack entirely — today.js v12, "Your
 * programme" hint removed as redundant. New css/layouts/mobility-
 * conditioning.css, main.css v13→v14. prescribed.js v1.2→v1.3: "Back
 * to choices" no longer hardcoded to the confusing 'intention' screen,
 * goes to Home instead — real fix Graeme flagged, now more relevant
 * given this screen's new primary entry point.
 *
 * 04 Aug 2026 v215
 * Two fixes from the same message. (1) New "Update app" button in
 * Settings' About panel (settings.js v13, settings.css v6) — clears
 * every cache directly and hard-reloads, cutting through staleness
 * regardless of service-worker state, not just the polite existing
 * checkForUpdate() path. (2) conditions-update.js v6 — scroll position
 * preserved across every re-render instead of resetting to top on
 * every selection.
 *
 * 04 Aug 2026 v214
 * Rest of the Library page styled — Graeme: "we need to improve the
 * cosmetics of the library page itself." Checked every class library.js
 * actually uses first: "Start a session"'s category grid and its
 * per-category session sub-screen had zero CSS, same as the landing
 * screen fixed earlier. "Log what I did" confirmed already styled
 * (reuses settings-library.css classes) — left untouched. library.css
 * v1→v2: added page padding, sub-header, category cards, session
 * cards. library.js v1→v2: session-card markup restructured slightly
 * (label+note wrapped in a text span) so the new layout works
 * correctly — no behaviour change.
 *
 * 04 Aug 2026 v213
 * New css/layouts/library.css — the Library landing screen had zero
 * CSS anywhere despite its own file comment describing "two large
 * cards." Real missing-styles bug, not a redesign; fixed as a
 * contained, single-screen polish at Graeme's request now that
 * Library is a first-class Home door. main.css v12→v13.
 *
 * 04 Aug 2026 v212
 * Library added as its own Home door. today.js v10→v11. Real gap
 * Graeme caught: Mobility & Conditioning's smart-routing to the
 * condition programme meant Library had no direct path from Home once
 * a programme existed. No CSS changes needed — grid and "Unsure?"'s
 * layout both already accommodate the extra tile.
 *
 * 04 Aug 2026 v211
 * conditions-update.css v5→v6: "Add N to my programme" was
 * overflowing its pill — same white-space:nowrap + flex:1 min-width
 * bug found repeatedly today. Fixed. Likely also the real cause of a
 * separate report (Mobility & Conditioning routing to Library instead
 * of the programme) — if the button couldn't be tapped cleanly, the
 * exercise may never have saved. Routing logic itself re-verified
 * correct. Flagged for retest, not assumed fixed.
 *
 * 04 Aug 2026 v210
 * Mobility & Conditioning door wired to the real Conditions Programme.
 * today.js v9→v10: routes to prescribed.js when a condition-tagged
 * programme exists, falls back to Library otherwise (no change for
 * anyone without one). Door tile shows a small "Your programme" hint
 * when this applies. today.css v2→v3. Last open bridge from Phase C's
 * six-door Home closed — the other one (Conditions Update) resolved
 * when Phase D shipped.
 *
 * 04 Aug 2026 v209
 * Graeme's two ideas for the condition-programme candidate list, both
 * real, both built. (1) One-line rationale per exercise — the `why`
 * field already existed on all 461 exercises in the database, just
 * surfaced now, no new content. (2) "Not keen on this one" — applies
 * the already-approved alongside_exercise_skip_dislike_spec_16may2026_
 * v1.docx (binary Avoid/Less-often signal, not a rating) to this
 * candidate list specifically. New store.js v17 field
 * exercisePreferences; conditionProgrammes.js v2 excludes 'avoid' and
 * de-prioritises 'less' in both coach-built and coach-recommended
 * results, smoke-tested before wiring into the UI. The full spec's
 * in-session Skip flow across gym-programme.js/prescribed-session.js/
 * core-session.js remains separate, larger future work.
 *
 * 04 Aug 2026 v208
 * Four screenshots, three real fixes and one confirmed-not-guessed
 * finding. (1) checkin-conversation.css v5→v6: feeling-word chips were
 * breaking words across 3 lines — converted to a 2-column grid.
 * (2) js/views/conditions-update.js v3→v4, conditions-update.css
 * v3→v4: the new "coach recommends" checkbox selection had no visible
 * selected state — fixed with accent-color plus a row-level
 * .is-selected style, matching the app's own selection pattern
 * elsewhere. (3) js/views/checkin.js v10→v11: coach-reflection.js's
 * four-option "Your Session" picker confirmed (traced, not assumed)
 * to be unreachable from anywhere except one fallback in this file —
 * now retired, falls back to Home instead, where the same options
 * already live as real doors. (4) Logged, not fixed: a full aesthetics
 * audit is needed for the check-in bottom-sheet panel covering the
 * coach's message at the top of the screen — flagged as its own
 * future session, not patched piecemeal.
 *
 * 04 Aug 2026 v207
 * Four fixes/builds, all from the same conversation. (1) Check-in
 * gating now genuinely optional: today.js v9 only forces check-in the
 * first time today; check-in-mini.js v6's Skip now honours
 * pendingDoorRoute instead of always dumping to 'intention'. Together
 * these mean check-in-mini no longer appears automatically for every
 * second-or-later session in a day — it's reachable voluntarily via a
 * new "Update check-in" link instead. (2) New js/data/
 * conditionProgrammes.js — real, tested exercise-selection logic for
 * condition programmes, built on data that already existed
 * (affectsAreas, rehabPhase, contraindications). (3) store.js v15→v16:
 * prescribedExercises entries can carry an optional conditionId;
 * new single-use prescribedExercisesActiveCondition context flag.
 * (4) conditions-update.js v2→v3: "Your programme" moved into each
 * condition's own card, three real routes (Coach builds it / Coach
 * recommends, I'll choose / Build my own), 8-exercise programmes,
 * one-time generation not auto-regenerating. prescribed.js v1.1→v1.2:
 * tags new entries with conditionId when set, shows a "For:" tag.
 * conditions-update.css v2→v3.
 *
 * 04 Aug 2026 v206
 * Real gap fixed, found by Graeme same day: no way to remove a
 * condition from conditions-update.js. Added an explicit "Remove"
 * action per card, confirm dialog reusing settings.js's existing
 * pattern. conditions-update.js v1→v2, conditions-update.css v1→v2.
 *
 * 04 Aug 2026 v205
 * Phase D-2/D-3/D-4, Conditions Update — the real screen, live. New
 * files: js/views/conditions-update.js, css/layouts/conditions-
 * update.css (registered in main.css v11→v12), both added to
 * SHELL_URLS. Collapsed condition cards with an unambiguous chevron
 * affordance; severity slider reusing check-in's exact pattern;
 * reflection field; felt-sense goal picker (3 options + skip); once a
 * goal's set, a severity trend from checkinHistory (already existed,
 * no new tracking); one shared "Your programme" section ("Build your
 * own" only — coach-built/coach-recommended need real generation logic
 * that doesn't exist yet, deliberately not shown as "coming soon"
 * tiles); fold-in dial once a programme exists. router.js v11→v12: new
 * 'conditions-update' route. today.js v7→v8: door now goes straight
 * there, interim openSheet bridge removed. settings.js v11→v12: "Edit
 * conditions" now goes to the same real screen instead of the old
 * limited onboarding sheet. prescribed.js v1.0→v1.1: coach voice now
 * origin-aware, speaks correctly when reached via "Build your own"
 * rather than a genuine prescription.
 *
 * 04 Aug 2026 v204
 * Phase D-1 (schema), Conditions Update. store.js v14→v15: new fields
 * conditionGoals (felt-sense per-condition goal, Graeme's own framing —
 * "healed"/"cope"/"improve") and prescribedExercisesOrigin (lets
 * prescribed.js's coach voice branch correctly by entry context). Both
 * decisions resolved same day they were logged — see Phase D blueprint
 * v2. Schema.md v1.13→v1.14, also catching up a v14 field
 * (pendingDoorRoute) that was missed in Schema.md when it shipped
 * earlier today.
 *
 * 04 Aug 2026 v203
 * today.js v6→v7 — real bug found while scoping Phase D, fixed
 * immediately: Conditions Update door was navigating directly to
 * 'onboarding/conditions', the exact bottom-nav/Back-button bug
 * settings.js v9 already found and fixed once. Same fix reused —
 * openSheet() instead of a direct navigate(). Interim, Phase D
 * replaces the bridge itself.
 *
 * 04 Aug 2026 v202
 * Graeme's on-device pass on Phase C, same day — 4 real fixes.
 * (1) Real regression, found via screenshot: coach-proposal.js's v18
 * auto-opened session panel (full-screen overlay) was covering the
 * condition/severity constraint message before it could be read.
 * Message now renders inside the panel; auto-open also gated on the
 * re-entry banner and missed-offer being resolved first (same latent
 * bug, not yet triggered but real). coach-proposal.js v18→v19,
 * coach-proposal.css v7→v8.
 * (2) The big one: session-generating Home doors (Cardio/Core/Strength,
 * Unsure? Coach decides) now route through check-in first — full
 * check-in if not done today, check-in-mini if already done — before
 * their real destination, via new store.js field pendingDoorRoute.
 * store.js v13→v14, today.js v5→v6, checkin.js v9→v10, checkin-mini.js
 * v4→v5.
 * (3) session-builder-ui.js v2→v3: equipment step copy now adapts —
 * "tick anything you have" when nothing's saved in settings, instead
 * of "untick" against an empty, all-unticked list.
 * (4) Logged, not built this pass: cosmetic polish needed on the
 * session-builder proposal screen (S3), and gym-programme.js lacks
 * the guided walkthrough (timers, form cues, video links) workout.js
 * already has (S4/S7 comparison) — both flagged on the master schedule
 * as their own future items.
 *
 * 04 Aug 2026 v201
 * Phase C, Home Nav & Conditions Redesign — Home screen and entry-flow
 * rebuild. today.js v4→v5: single "Check in" CTA + gated funnel
 * replaced with six always-visible doors (Cardio/Core/Strength,
 * Mobility & Conditioning, Wellbeing, Conditions Update, Progress,
 * Unsure? Coach decides); Settings now reachable directly from Home.
 * Two door routes are honest bridges pending later phases (Conditions
 * Update -> existing conditions editor until Phase D; Mobility &
 * Conditioning -> library until a real conditions-aware programme
 * exists), flagged not hidden. Real bug found and fixed while wiring
 * Door 1: router.js's 'session-builder' route pointed at a file that
 * doesn't exist — could never have worked, on any device, until this
 * fix (router.js v10→v11). coach-proposal.js v17→v18: the three-doors-
 * plus-bypass UI removed entirely (DOOR_COPY, renderDoorFront(),
 * renderBypassDoor(), handleDoorChoice(), and their now-dead callers/
 * helpers) — this screen is only reached via Home's "Unsure? Coach
 * decides" door now, so the session-options panel opens automatically
 * on mount instead of behind a second tap. today.css v1→v2,
 * coach-proposal.css v6→v7 — dead door/bypass CSS removed alongside.
 *
 * 04 Aug 2026 v200
 * Phase B, Home Nav & Conditions Redesign — core-session.js pool
 * consolidation (blueprint alongside_blueprint_home-navigation-
 * conditions_04aug2026_v1.md). Private, duplicated EXERCISE_POOLS (23
 * exercise objects) removed, replaced with a lightweight id-reference
 * map resolved against the shared exercise database. All 23 confirmed
 * to already exist there; missing fields (sets/reps/holdSeconds/rest/
 * cues/description) migrated onto those shared records additively —
 * strength.js v1→v2, mobility.js v1→v2, rehabilitation.js v1→v2 (all
 * three files' first-ever version headers, added now). Two genuine
 * id-collision bugs found and fixed: core-session.js's "stability"
 * pool had two exercises (Dead Bug, Bird Dog) incorrectly sharing ids
 * with completely different, gentler rehab-pool variants — both now
 * correctly resolved to their own distinct shared records. Private
 * duplicated severity threshold (pain >= 4, the pre-Phase-A value)
 * replaced with conditions.js's canonical getActiveConditionIds()/
 * filterByConditions() — same functions workoutGenerator.js already
 * uses. Selection changed from always-first-N to shuffled. Flagged not
 * fixed: shared dead-bug/bird-dog contraindications differ from what
 * core-session.js previously excluded them for — real content
 * question for Graeme. End-to-end Node smoke-tested before commit,
 * not just syntax-checked. core-session.js v4→v5.
 *
 * 04 Aug 2026 v199
 * Severe pain: active Rest/Adapt choice (coach-proposal.js v17,
 * Graeme's proposal). When Severe pain is present and no choice is
 * recorded yet today for that exact condition set, the whole proposal
 * screen is replaced with the coach's question and two buttons — Rest
 * today / Adapt and continue — nothing else renders until answered.
 * New store.js v13: severePainChoices field + recordSeverePainChoice()
 * — a genuine audit-trail record (date, exact condition set, choice,
 * timestamp), not just a UI state, since that's the actual point of
 * the design. "Rest" routes to a gentle Wellbeing-or-done screen, no
 * session generated. "Adapt" proceeds to the normal proposal as
 * before. Cleanup: _checkSeverePain()/severePainOverride removed —
 * dead placeholder code from a feature that never got built, now
 * genuinely superseded rather than theoretically unused.
 *
 * 04 Aug 2026 v198
 * coach-proposal.js v15→v16 — mixed-severity condition narrative. If
 * conditions span multiple bands the same day (e.g. one Moderate, one
 * Mild), the coach now narrates each by its own state in one combined
 * message, instead of one tier silently winning. Real finding: Severe
 * pain has no rest-day override anywhere live (dead/unused code found)
 * — flagged to Graeme as a separate decision, not built. Verified,
 * unchanged: exercise/recommendation adaptation was already correctly
 * per-condition, not aggregated — only the narrative had the gap.
 *
 * 04 Aug 2026 v197
 * coach-proposal.js v14→v15 — multi-condition message fix, Graeme asked
 * directly whether "Glutes / Buttocks" changes per condition (yes,
 * already dynamic) and how 2+ conditions in the same band would read
 * (previously: silently dropped to just the first one — real gap, now
 * fixed with natural-language joining, "X" / "X and Y" / "X, Y, and Z").
 *
 * 04 Aug 2026 v196
 * Pain Input Redesign — Graeme's own instinct, built same session.
 * Real problem solved at the root, not another patch: today's chip-
 * overflow bug (fixed twice already, v194/v195) was a symptom of a
 * 4-button discrete pain input that was always going to fight long
 * words in a 4-column row. Converted to sliders instead, matching the
 * app's own existing Energy/Mood pattern.
 * - js/data/conditions.js v1.3→v1.4: new getPainBand(score) — one
 *   canonical source for pain-severity display bands app-wide. Dead
 *   getPainContext() removed (a fourth private threshold duplicate,
 *   never called, still carrying the pre-fix >=4 value).
 * - js/views/checkin.js v8→v9, js/views/checkin-mini.js v3→v4 — both
 *   condition-pain inputs converted from button chips to sliders (0-10),
 *   using getPainBand() for the live label. checkin-mini's own private
 *   PAIN_LEVELS/painLevelForScore duplicate retired.
 * - js/views/coach-proposal.js v13→v14 — new Mild acknowledgment tier
 *   (previously totally silent for Mild pain — a real gap, not a
 *   nicety, given "behaviour is communication"). Existing Moderate
 *   message also upgraded to use the condition's real display name.
 * - css/components/checkin-conversation.css v4→v5 — new compact
 *   condition-slider styling; .ci-pain-chip/.ci-pain-chips removed
 *   entirely, confirmed unused, rather than patched a third time.
 * - Documents/Live State/Schema.md v1.11→v1.12.
 *
 * 04 Aug 2026 v195
 * Four fixes from one round of Graeme's on-device screenshots, testing
 * the Home Nav Phase A threshold change:
 * (1) REAL BUG, not cosmetic: coach-proposal.js's _checkModeratePain()
 *   had its own third private copy of the severity threshold (>=4),
 *   never touched by Phase A. This is why Mild still showed "I've
 *   worked around that." Fixed to >=6 && <7, matching the canonical
 *   value in conditions.js. coach-proposal.js v12→v13.
 * (2) checkin-conversation.css v3→v4 — .ci-pain-chip and .ci-quality-chip
 *   overflow-wrap fixes (word-selector chips had the same class of bug
 *   as the pain chips, different root cause — see file changelog).
 * (3) onboarding.css v1→v2 (first version header on this file) —
 *   .onboarding-view's min-height never subtracted --nav-height, so
 *   Continue buttons landed under the fixed bottom nav on every
 *   onboarding screen, not just Conditions. Real root-cause fix, not
 *   a padding patch.
 * (4) coach-proposal.css v5→v6 — .cp-constraint (the "flagged" message)
 *   strengthened; Graeme reported missing it almost every time.
 *
 * 04 Aug 2026 v194
 * checkin-conversation.css v2→v3 — .ci-pain-chip text-overflow fix,
 * found on-device by Graeme while confirming the Phase A threshold fix
 * (screenshot: "Moderate" overflowing into "Severe"'s pill). Classic
 * flexbox min-width:auto issue — added min-width:0 so chips shrink and
 * wrap instead of overflowing. CSS-only, no JS/schema change.
 *
 * 04 Aug 2026 v193
 * Small follow-up to Phase A, same day, on request. checkin-mini.js
 * v2→v3: "Severe" pain chip score corrected 8→9 to match checkin.js's
 * "Severe" exactly — found while checking a report against the Phase A
 * threshold fix. checkin-mini.js had its own private, duplicate
 * PAIN_LEVELS definition (smaller version of the core-session.js
 * private-pool problem). No live behavioural bug — both values already
 * cleared every existing threshold — pure single-source-of-truth
 * cleanup. Out of the original Phase A file list; logged explicitly.
 *
 * 04 Aug 2026 v192
 * Home Nav & Conditions Redesign, Phase A (schema + single-source-of-
 * truth logic fix — blueprint alongside_blueprint_home-navigation-
 * conditions_04aug2026_v1.md). store.js v11→v12: two new fields,
 * conditionReflections and conditionFoldInLevel, both schema-first
 * ahead of any view code that reads them (Phases B-D, not yet built).
 * conditions.js v1.2→v1.3: subacute severity threshold raised from
 * pain >= 4 to pain >= 6 in getActiveConditionIds()/getZoneStatus(),
 * matching checkin.js's existing Moderate boundary — canonical fix,
 * affects every session workoutGenerator.js generates, not just Core
 * Sessions. No view files touched this phase; no user-visible change
 * until Phase B (core-session.js) lands. Schema.md v1.10→v1.11.
 *
 * 03 Aug 2026 v191
 * Tier-gating infrastructure built (S4-TG, scoped 9 May 2026, never
 * implemented until now). New js/auth.js: getUserTier()/isPremium()/
 * isAthlete()/lockedFeature() using the live "tier" field (NOT
 * "userTier" as the May spec assumed — matched what's already live
 * across settings.js/progress.js/session-builder-ui.js/upgrade.js/
 * coach-proposal.js instead of introducing a second field name). New
 * css/components/tier-gating.css for the locked-feature wrapper, every
 * variable confirmed against the current design system before use.
 * app.js v7→v8: single initPaywallListener() call wired in init() -
 * tapping any .locked-feature-wrap navigates straight to /upgrade
 * (built and polished as of earlier today), not a toast - the May
 * spec's toast plan predates that page existing.
 *
 * Deliberately NOT done this session: progress.js's existing working
 * ad-hoc tier gating (30/90-day lock, export lock, tiered observation
 * depth) left untouched - it already works, retrofitting it to route
 * through auth.js would be pure churn. Also not implemented: several
 * May-spec audit-table items that no longer apply - "coach style
 * variants" was explicitly killed (Nurturing only, permanently,
 * settings.js v7); "prescribed exercises Level 2+" - no difficulty-
 * level concept exists anywhere in prescribed.js/prescribed-session.js;
 * "custom programme builder"/"Athlete analytics" - no generative
 * programme engine exists; "mindful audio prompts mid-session" - no
 * such distinct feature found. coach-proposal.js's renderBypassDoor()
 * has an unused `tier` parameter, found while checking - not fixed,
 * original intent unclear, logged on the master schedule instead of
 * guessed at. lockedFeature() itself is not yet applied to any live
 * feature - infrastructure is real and tested (see PR notes) but no
 * current premium feature was confirmed both real AND ungated to wrap
 * it around.
 *
 * 03 Aug 2026 v190
 * upgrade.js v1→v2 — crash fix. render() called store.getUserTier(),
 * which doesn't exist anywhere in store.js (confirmed via grep, same
 * check that found the wider tier-gating gap on 31 Jul). Would have
 * thrown the instant anyone navigated to the upgrade/membership screen.
 * Fixed to store.get("tier") || "free", matching every other live
 * reader (settings.js, progress.js, session-builder-ui.js's isPremium()).
 * Not in SHELL_URLS' precache list either way — pre-existing, separate,
 * out of scope for this fix.
 *
 * 03 Aug 2026 v189
 * running-session.js v4 + new js/session-resume.js — Wake Lock and
 * resumable-session fix (blueprint alongside_blueprint_wakelock-resume_
 * 03aug2026_v1.md), pilot on running-session.js. Root cause, found via
 * real on-device use: elapsed time was tick-counted, not wall-clock-
 * anchored, so screen-lock/backgrounding throttled the setInterval and
 * silently broke prompts, vibration, pause/resume, and a refresh lost
 * all progress. Fixed: elapsed now computed fresh from timestamps every
 * tick; session state checkpointed to store at start/pause/resume/
 * prompt; on cold mount, an interrupted run is offered back to the user
 * via a coach-voiced resume-or-fresh choice (reuses .session-exit-* CSS
 * as-is, no new styles). Wake Lock requested on start/resume, released
 * on end/exit, re-requested on visibilitychange — a genuine but partial
 * improvement, not a substitute for the above (confirmed broken in
 * installed iOS PWAs until iOS 18.4, and dropped instantly on any
 * backgrounding regardless of platform). Also fixed in the same file:
 * interval-structure work/recovery cues matched on exact equality
 * (elapsed === at), fragile even without backgrounding — now a >= check
 * against a fired-index set. New file js/session-resume.js added to
 * SHELL_URLS. Not yet on-device confirmed — no device available this
 * session. Not yet wired into the other 6 session views (workout.js,
 * yoga-session.js, walk-session.js, cycle-session.js, swim-session.js,
 * core-session.js) — pilot only, generalise once proven.
 *
 * 03 Aug 2026 v188
 * session-builder-ui.js v2 cache bump — userTier bug fix
 * (31 Jul blueprint, ground-truthed against live code, same pattern as
 * workout.js v6). Three issues fixed: (1) no exit protection at all,
 * neither on-screen Exit nor back-gesture — mountSessionGuard()/
 * dismountSessionGuard() wired for the first time, on-screen Exit now
 * shows a coach-voiced showExitConfirm() Stay/Exit-and-save overlay
 * instead of navigating instantly; (2) completions only wrote to
 * progressLog, never activityLog, making sessions invisible to
 * today.js's "you moved today" and progress.js's recent-activity
 * observations — fixed additively, store.logActivity() now runs
 * alongside the existing recordSession() call, progressLog write
 * unchanged; (3) reflect.js's save logic is gated on
 * currentActivityEntry, which this file never set — every reflect
 * answer after a gym-programme session was being silently discarded.
 * Fixed: logActivity()'s returned entry now written to
 * currentActivityEntry at both genuine completion and partial-exit.
 * Activity type set to "gym" (not "workout") — matches an existing key
 * in reflect.js's QUESTIONS/FEEL_OPTIONS maps, giving the correctly
 * tailored gym question and feel options instead of a fallback. No
 * schema change, no new file, no CSS change — gym-programme.js and
 * css/components/session-guard.css both already present in SHELL_URLS
 * below.
 *
 * 30 Jul 2026 v186
 * store.js v11 cache bump — logActivity()'s dedupeWindowMs default
 * reduced from 2 minutes to 10 seconds. Found on-device testing (same
 * day): two genuinely different real yoga completions 83 seconds apart
 * were silently rejected as a duplicate. Applies to every activity type
 * uniformly — no caller overrides the default. No schema change, no new
 * file — store.js already present in SHELL_URLS below.
 *
 * 30 Jul 2026 v185
 * yoga-session.js v6 cache bump — on-device testing bug fix. finaliseSession()
 * was missing a rerender() call after phase = "done", leaving the screen
 * stuck on the last pose after a genuine completion. One-line fix. No
 * schema change, no new file — yoga-session.js already present in
 * SHELL_URLS below.
 *
 * 30 Jul 2026 v184
 * workout.js v6 cache bump — gym exit-guard gap fix (Core Session
 * investigation follow-up, same session). mountSessionGuard() wired for
 * the first time, savePartialSession() added, on-screen Exit now uses a
 * coach-voiced showExitConfirm() overlay instead of confirm(). Also:
 * css/components/session-guard.css v2 cache bump — added missing
 * .session-exit-* styles (found unstyled across all 7 files using this
 * local-overlay pattern, fixed for all of them via the shared stylesheet).
 * No schema change, no new files — both already present in SHELL_URLS.
 *
 * 30 Jul 2026 v183
 * yoga-session.js v5 cache bump — same id-reuse fix as core-session.js
 * v4 (this session), applied to yoga-session.js's finaliseSession() and
 * savePartialSession(). No schema change, no new file — yoga-session.js
 * already present in SHELL_URLS below.
 *
 * 30 Jul 2026 v182
 * core-session.js v4 cache bump — Core Session data-integrity
 * investigation. Fixed an id-reuse bug: finaliseSession() and
 * savePartialSession() were spreading a stale currentActivityEntry into
 * new completions, so two back-to-back Core Sessions not separated by an
 * intention.js visit could share one activityLog id. No schema change,
 * no new file — core-session.js already present in SHELL_URLS below.
 *
 * 30 Jul 2026 v181
 * workoutGenerator.js v1.13 cache bump — BUILD-4 dead-code removal
 * (todaysWorkouts/workoutsGeneratedAt writes and the orphaned
 * needsRegeneration()/getTodaysWorkouts() function pair). No behaviour
 * change — file already present in SHELL_URLS below, cache-bust only.
 *
 * 28 Jul 2026 v180
 * router.js v10 cache bump — fixed a popstate listener collision with
 * session-guard.js that silently defeated the back-gesture exit-guard
 * card on every session type (router.js's own listener saw session-guard's
 * pushed history state, found no 'view' key, defaulted to 'today', and
 * force-navigated there before the confirmation card could show or the
 * onExit partial-save could run). Found via real device back-gesture
 * testing during the BUILD-3 on-device test pass. File already present
 * in SHELL_URLS below - no new entries required, this is a cache-bust only.
 *
 * 24 Jul 2026 v179
 * BUILD-5 undershoot fix cache bump for workoutGenerator.js v1.12 —
 * duration-aware main-block fill (was: fixed exercise count regardless of
 * how short individual exercises ran, causing "Quick" sessions to land at
 * 9-19 min against a 20 min target). File already present in SHELL_URLS
 * below - no new entries required, this is a cache-bust only.
 *
 * 24 Jul 2026 v178
 * BUILD-5 follow-up cache bump for workoutGenerator.js v1.11 (exported
 * AVAILABLE_TIME_WINDOW_MINUTES) and coach-proposal.js v12 (fixed
 * _getAvailableTime() root cause — was reading from store fields never
 * written by checkin.js, always fell back to a hardcoded 30, silently
 * clobbering the correct availableTime value on every proposal-screen
 * mount). Both files already present in SHELL_URLS below - no new entries
 * required, this is a cache-bust only.
 *
 * 24 Jul 2026 v177
 * BUILD-5 cache bump for workoutGenerator.js v1.10 (available-time duration
 * cap fix). File already present in SHELL_URLS below - no new entries
 * required, this is a cache-bust only.
 *
 * 23 Jul 2026 v176
 * BUILD-3 Section 4 - the 4 files with no partial-save behaviour at all.
 *   Ground-truthed and, per Graeme's decisions this session, fixed:
 *   breathing-session.js v2 - never imported session-guard.js, so the
 *     back gesture bypassed the on-screen Exit button's existing
 *     partial-save logic (elapsed >= 30s). Wired mountSessionGuard() to
 *     reuse that same threshold. On-screen button behaviour unchanged.
 *   morning-session.js v2 - a genuine 20-40 min, 5-block programme with
 *     zero partial-save by explicit design ("Progress will not be
 *     saved"). Graeme: add partial-save tracking. Added
 *     savePartialSession(), wired mountSessionGuard(), on-screen Exit
 *     button now saves and its confirm text was updated to match.
 *   prescribed-session.js v2 - same all-or-nothing design as
 *     morning-session.js. Same decision, same fix shape - added
 *     savePartialSession() (using store.logActivity(), this file had no
 *     prior direct-write convention to preserve), wired
 *     mountSessionGuard().
 *   quiet-session.js v5 - mindful mode (5-20 min) had zero exit
 *     protection of any kind on either exit path - the most exposed of
 *     the four. Graeme: full exit-confirm + partial-save, matching every
 *     other session type (not just the back-gesture-only fix used
 *     elsewhere). Rewrote stopMindful() to show the shared
 *     showExitCard() confirmation; wired mountSessionGuard() for the
 *     back-gesture path.
 *   quiet-session.js's short breathing/journal exercises are unaffected
 *   by design (completion-only, not a gap).
 *   Cache bump for: breathing-session.js, morning-session.js,
 *   prescribed-session.js, quiet-session.js. All four already present in
 *   SHELL_URLS below - no new entries required.
 *
 * 23 Jul 2026 v175
 * BUILD-3 session-view exit-guard audit fix. The gap found and fixed in
 *   yoga-session.js v4 (21 Jul, see v174 entry below) was confirmed via
 *   static QA to also exist in 5 more session views: core-session.js,
 *   cycle-session.js, running-session.js, swim-session.js, walk-session.js
 *   — each had an onExit (mountSessionGuard) callback that reset the
 *   session and navigated to reflect.js WITHOUT calling
 *   savePartialSession() first, silently dropping partial progress on
 *   the device back-gesture exit path (the on-screen Exit button's own
 *   handler always called it correctly). All 5 fixed to match
 *   yoga-session.js v4's confirmed-working pattern exactly.
 *   Bundled while each file was open (Section 2 Step 5, deliberate not
 *   silent): finaliseSession()/endSession() and savePartialSession() in
 *   all 5 files migrated from direct activityLog writes to
 *   store.logActivity() (dedupe-guarded shared path, store.js v10).
 *   Second bug found in core-session.js: savePartialSession() referenced
 *   an undeclared `elapsed` variable for durationMins — this session
 *   type has no running clock (only per-exercise hold timers), so
 *   durationMins was silently always null. Matched yoga-session.js v4's
 *   same fix: left explicitly null with a comment rather than fabricated.
 *   Third bug found in walk-session.js: endSession() never set
 *   status:"completed" at all (every other session view does) — fixed
 *   as part of the same rewrite.
 *   Cache bump for: core-session.js, cycle-session.js, running-session.js,
 *   swim-session.js, walk-session.js. All five already present in
 *   SHELL_URLS below — no new entries required.
 *   Not yet actioned: the 4 files with no partial-save behaviour at all
 *   (breathing-session.js, morning-session.js, prescribed-session.js,
 *   quiet-session.js) — separate decision conversation, not a code fix,
 *   tracked on the master schedule.
 *
 * 21 Jul 2026 v174
 * navfix-proposalloop session. Two paired fixes deployed together:
 *   (1) Nav escape hatch — a persistent, minimal Home icon now appears
 *   on every hideNavViews screen (intention, coach-proposal,
 *   coach-reflection, all session views, etc), giving a way back to
 *   Today without the full bottom nav reappearing. Markup + inline
 *   styling in index.html v2; visibility toggled by router.js v9's
 *   _mountView() using the existing hideNavViews check; click wired in
 *   app.js v7 to a new requestExit() export from session-guard.js v2.
 *   requestExit() reuses the exact same exit-confirmation card and
 *   per-view onExit contract as the existing back-gesture guard, so an
 *   active session is protected identically regardless of which exit
 *   path the user takes.
 *   (2) Proposal-loop fix — today.js v4's _resolveState() now checks
 *   session-done before proposal-accepted, so completing a session
 *   within 10 minutes of accepting a proposal correctly lands on "You
 *   moved today" instead of stranding the user back on the Coach
 *   Proposal/threshold screen. Confirmed no regression to the genuine
 *   "just accepted, nothing completed yet" case.
 *   Bug found and fixed while ground-truthing (1): yoga-session.js v4 —
 *   the session guard's onExit callback (fired on back-gesture, and now
 *   also the new Home icon) reset the session and navigated to
 *   reflect.js WITHOUT calling savePartialSession() first, silently
 *   dropping partial progress on that exit path since v1. The on-screen
 *   Exit button's own handler always called it correctly — only the
 *   guard path was missing it. Fixed to match.
 *   Not yet verified: whether the other 10 session view files have the
 *   same missing-savePartialSession gap in their own guard onExit
 *   callbacks — flagged for a future session, not checked here.
 *   Cache bump for: index.html, app.js, router.js, session-guard.js,
 *   yoga-session.js, today.js. All six already present in SHELL_URLS
 *   below — no new entries required.
 *
 * 19 Jul 2026 v173
 * S4-B3-3 completion session. Deployed together: intention.js v8 (Yoga
 *   branch — selecting Yoga from the self-directed picker now routes to
 *   yoga-session.js's full guided pose-by-pose experience, matching
 *   coach-proposal.js's Door 1 equivalent path, per Graeme's decision
 *   17 Jul); components/reflect.css (new file — .reflect-textarea and
 *   .reflect-chips had no existing CSS anywhere in the repo, confirmed
 *   via GitHub code search, not an override bug — fixes the contrast/
 *   sizing issue confirmed twice on-device); main.css v10 (adds the
 *   reflect.css import). Added reflect.css to SHELL_URLS below.
 *   Two-screens investigation (also this session) produced no code
 *   change — coach-reflection.js is the real daily-use "Today" screen;
 *   intention.js is live but only reached via session-exit "back"/
 *   "home" buttons (e.g. in yoga-session.js) — findings recorded in
 *   the session handoff, not requiring a cache-relevant file change.
 *   Cache bump only for the three files above; no other files changed
 *   this deploy.
 *
 * 14 Jul 2026 v172
 * journal-entry.js v3, checkin-openings.js v2, quiet-session.js v4 —
 *   Session B2 findings, deployed. journal-entry.js/checkin-openings.js:
 *   Journal Privacy Rule fix (Appendix D) — removed signal detection on
 *   journal text (write side) and the journal-content-derived Mode 5
 *   milestone trigger that read it (read side); the latter was live and
 *   firing in production, not dormant. quiet-session.js: added missing
 *   `router` import — onMount()'s back-button handlers were calling
 *   router.navigate() with no import, a live ReferenceError on the only
 *   entry point to mindful movement (via noticing.js). Cache bump only,
 *   so already-installed clients pick up all three corrected files
 *   rather than continuing to serve the pre-fix cached copies.
 *
 * 14 Jul 2026 v171
 * index.html v1 — Sentry error monitoring loader script added to <head>
 *   (Session A, item 1, DSN received and confirmed working end-to-end:
 *   Sentry Issues showed a live "Error | test-3" event, Unhandled,
 *   after a setTimeout-wrapped throw — confirmed on device). Cache
 *   bump only, so already-installed clients pick up the new index.html
 *   rather than continuing to serve the pre-Sentry cached copy.
 *
 * 14 Jul 2026 v170
 * workout.js v4 — closed the workout.js -> activityLog gap (Session A,
 *   items 2 & 3). completeWorkout() now pushes an activityLog entry
 *   (date/completedAt/type:'workout'/durationMins/moodAfter/isEvent/
 *   eventName) alongside its existing workoutHistory write. today.js's
 *   _resolveState() needed this to detect "session-done" — confirmed
 *   working end-to-end on device this session ("You moved today.
 *   That's done." correctly shown after waiting out the 10-minute
 *   proposal-accepted window). No schema change required — the entry
 *   shape already matched store.js v8's documented activityLog fields.
 *   Deploy-verification habit: live GitHub Pages fetch of workout.js/
 *   today.js/sw.js returned binary/unreadable content this session —
 *   fell back to Graeme pasting full file contents per the Ground
 *   Truth Rule's documented fallback. Cache-bump only otherwise; no
 *   other files changed this deploy.
 *
 * 12 Aug 2026 v264 - C1-C4 third-pass fixes: session-builder.js v22,
 *   store.js v30. legPower fail-safe default, contentType 'practice'
 *   excluded from component selection, duration arithmetic corrected at
 *   both call sites, sessions trimmed to requested duration. Cache bump
 *   only, no new files.
 *
 * 11 Aug 2026 v235 - PT-12: store.js v21, gym-programme.js v7,
 *   journal-entry.js v4, morning-session.js, intention.js. Reader-without-
 *   writer sweep - exerciseFeedback given a writer, journalEntryType given a
 *   reader, checkin.energy/todayEnergy corrected. Cache bump only.
 *
 * 11 Aug 2026 v234 - PT-11: session-builder.js v4. Difficulty ceiling applied
 *   to its private 65-exercise pool, which never filtered on fitness. Cache
 *   bump only.
 *
 * 11 Aug 2026 v233 - PT-4/WOW-6: store.js v20 (liftLog), gym-programme.js v6,
 *   settings.js v15, gym-programme.css v2. Lift notes as a memory aid, off by
 *   default. Cache bump only, no new files.
 *
 * 11 Aug 2026 v232 - PT-1 copy audit: changing-body b2 made self-contained,
 *   escalation-trap tidied. All 19 DAY_ONE rows checked for orphan referents.
 *
 * 11 Aug 2026 v231 - PT-1 follow-up: checkin-openings.js content refinements.
 *   hormonal-change reframed to changing-body (no longer claims a disclosure
 *   that never happened, no longer age-gated to the over-50s).
 *
 * 11 Aug 2026 v230 - PT-1/WOW-3: checkin-openings.js v3. Day-one territory
 *   and age-band trigger maps corrected to the live IDs; five purpose-written
 *   rows added. The coach now reflects back what onboarding was told.
 *
 * 11 Aug 2026 v229 - WOW-4 (PT-7): session-builder-ui.js v5, progress.js v3,
 *   progress.css v3. Locked controls moved onto lockedFeature(); free-tier
 *   Progress window 7 -> 30 days. Cache bump only, no new files.
 *
 * 11 Aug 2026 v228 - WOW-0: store.js v19 (new consent{}), thread.js v8
 *   (consent gate before Step 1), privacy.js v2, onboarding-thread.css v5.
 *   Restores the legal consent record absent since OB-THREAD. No new files
 *   to precache - onboarding-thread.css already listed. Cache bump only.
 *
 * 11 Aug 2026 v227 - WOW-1 (PT-3): workout.js v8, core-session.js v7,
 *   yoga-session.js v8. Session-level clocks added; all six activityLog
 *   write paths now report real elapsed minutes instead of null.
 *
 * 11 Aug 2026 v226 - WOW-2 (PT-2/PT-9): workoutGenerator.js v1.14,
 *   exercises.js + exercises/index.js v1.4, exercises/yoga.js v2.
 *   fitnessLevel now resolves from lifestyle.activityLevel (the field live
 *   onboarding writes); "returning" ceiling added; Crescent Lunge made
 *   reachable. No new files — cache bump only.
 *
 * (Earlier history — alongside-v130 through v169 — unchanged, see prior
 * versions of this file for full detail.)
 *
 * sw.js must always be the LAST file deployed in any batch.
 */

const CACHE_NAME = "alongside-v806";

// SW-INCREMENTAL, 05 Oct 2026. Each shell file's content hash, written by
// tools/sw-hashes.mjs and checked by verify-sw-hashes. An update copies
// every file whose hash has not changed from the cache it already has, and
// downloads only the rest: it fetched all of them (about 6 MB) every time.
// SHELL_HASHES:BEGIN
const SHELL_HASHES = {
  "./": "77f7196c68b4476f",
  "./index.html": "77f7196c68b4476f",
  "./css/main.css": "c0d7e4b65c2e0303",
  "./css/base/fonts.css": "04893bbdfa4cf013",
  "./css/layouts/onboarding-additions.css": "43a85bf31e18712f",
  "./css/layouts/today.css": "c1b636255096d8af",
  "./css/layouts/my-programme.css": "6fc8794818a509aa",
  "./css/layouts/library.css": "823c2990dd6a2f02",
  "./css/layouts/mobility-conditioning.css": "659731db8ac66fa7",
  "./css/layouts/progress.css": "1433214bd49e127e",
  "./css/layouts/goal-review.css": "a97c4a240fe903cf",
  "./css/components/session-guard.css": "e745184856d6bd97",
  "./css/components/weekly-plan.css": "4e89b83df4a2b43c",
  "./css/components/breathing-session.css": "a781b7bd351396ff",
  "./css/components/quiet-session.css": "34a8b26534013674",
  "./css/components/noticing.css": "f7d98b66333ab59f",
  "./css/components/coach-proposal.css": "37688fdc312b1a0e",
  "./css/components/settings.css": "28168fa8294401e0",
  "./css/components/weekly-plan-v2.css": "4f70501241fc4fa0",
  "./css/components/gym-programme.css": "79be04064c6bd328",
  "./css/components/journal-entry.css": "dd51da5425ee545b",
  "./css/components/reflect.css": "6d6ccfb8b3fa501b",
  "./css/components/red-flag.css": "3934b0b0d770419b",
  "./css/components/know-what.css": "6f1d7faff6783932",
  "./css/components/nav-fix.css": "9385e9e7d7ea4738",
  "./css/components/onboarding-thread.css": "6b49f39dd9243c3b",
  "./css/components/sheet-manager.css": "ea1daa96e07ff080",
  "./css/components/settings-reflection.css": "37c435fb6fe23db7",
  "./css/components/checkin-conversation.css": "ce65a87176d427d5",
  "./css/components/display-preferences.css": "7d1e4e0b34f5223f",
  "./css/components/session-log.css": "92f8082dc0ee69a7",
  "./css/components/grounding-moments.css": "a2641284734e48de",
  "./css/components/in-step.css": "eef97a34319fa174",
  "./css/components/single-activity-session.css": "fef626d39b2d281c",
  "./css/components/session-shared.css": "a71069801a65054c",
  "./css/components/upgrade-door.css": "1a2deeaceb45f4f1",
  "./css/components/upgrade-page.css": "3852df24b9f03ff3",
  "./css/base/global.css": "c7e93fb504e8b1f5",
  "./css/base/reset.css": "717c20ab5ebbd16e",
  "./css/base/typography.css": "7ef937ebd7185b4b",
  "./css/base/variables.css": "988cece14048b4ff",
  "./css/components/buttons.css": "185517a586d2914d",
  "./css/components/cards.css": "c65a1ff9ff422d1d",
  "./css/components/checkin.css": "86932bcac334309a",
  "./css/components/coach-fix.css": "b9a5e5cd8320758b",
  "./css/components/equipment-modal.css": "923c72d2dadb57c3",
  "./css/components/morning-session.css": "88a53b15036d446d",
  "./css/components/settings-library.css": "6e8065c1fb782ba8",
  "./css/components/workout.css": "8bd7afd168370b76",
  "./css/layouts/app-shell.css": "a7b24b10fea16cc7",
  "./css/layouts/goal-setup.css": "32ded4f3cacc0b13",
  "./css/layouts/onboarding.css": "9dd282cf6249ceae",
  "./css/components/tier-gating.css": "d739441e1e3f3816",
  "./css/components/practices.css": "60c1221c337fba7b",
  "./css/components/club-rooms.css": "f1c069c5b8eaf09e",
  "./css/components/capture.css": "343b4ae0dc6fe6ea",
  "./css/components/finish.css": "c33e298d5fcb92ae",
  "./js/app.js": "1edab99f6ddbd9e8",
  "./js/router.js": "c31cedf779fc08cd",
  "./js/store.js": "2a1082197ee237eb",
  "./js/session-log.js": "6134de4315842e05",
  "./js/exercise-feedback.js": "adba8549f444da2a",
  "./js/exercise-card.js": "87af7a5668137593",
  "./js/safety-gate.js": "1b7e41d99e2cf520",
  "./js/save-block.js": "efe2b2583f4c14f7",
  "./js/stretch-target.js": "e8c305bfb957d655",
  "./js/data/purpose.js": "fe0f0dcf76cd4591",
  "./js/data/morning-library-map.js": "d4eb79cc3e5df86d",
  "./js/views/capture.js": "25354da2769f6604",
  "./js/exercise-timing.js": "38608437fd7b08fb",
  "./js/display-prefs.js": "f5ee472bd9f24106",
  "./js/tts.js": "acb754b56a41d53e",
  "./js/session-guard.js": "00177a846537868c",
  "./js/session-clock.js": "44290c4b59f5f7af",
  "./js/native-shell.js": "d0b03a42bfe2a9c9",
  "./js/screen-voice.js": "56c93f187e2109e8",
  "./js/data/onboard-voice.js": "50c0940d9ce14bfb",
  "./js/session-resume.js": "6916b88c0757374f",
  "./js/auth.js": "9b9c7a632dccada6",
  "./js/views/today.js": "049cbbc4fd03a67c",
  "./js/views/mobility-conditioning.js": "7b60688e779d5b58",
  "./js/views/arc-setup.js": "24c75b9c8aa09f93",
  "./js/views/stretch-arc.js": "7a928362220fb0b0",
  "./js/views/checkin.js": "f59e6d3b27f36b50",
  "./js/views/checkin-mini.js": "c647f4da71feddde",
  "./js/views/coach-proposal.js": "982367f8669a5a16",
  "./js/views/workout.js": "249311a3942469c1",
  "./js/views/progress.js": "69d3b3351f3dbe16",
  "./js/views/settings.js": "35700d8bf1d60966",
  "./js/views/restore-flow.js": "dc81c2e455fa472d",
  "./js/views/weekly-plan.js": "dcee06e297b402c0",
  "./js/views/reflect.js": "88231c3ae9ad6d63",
  "./js/data/empathy-transfer.js": "d4028d2c71515778",
  "./js/data/equipment-map.js": "2db6399d16987707",
  "./js/data/exercises/gym.js": "287da0bcb2a202aa",
  "./js/data/exercises/seated.js": "96d05952ab9fb6cb",
  "./js/data/exercises/sport_conditioning.js": "8362edef4c0336b2",
  "./js/data/exercises/swimming_cycling.js": "80ad86be02588521",
  "./js/data/morning-programme.js": "f861a22ed4209a5f",
  "./js/data/session-categories.js": "39f35cc7aab24fe6",
  "./js/data/ask-later.js": "fa5434221cfac58c",
  "./js/data/aims.js": "7edeb99a914d0dd8",
  "./js/data/stretch-goal-zones.js": "a05bc2d626cade4f",
  "./js/data/session-rationale.js": "f14d0d565eb7f9dc",
  "./js/data/personal-reads.js": "52141f31fa9d4fd0",
  "./js/data/field-contract.js": "d7d662025990b1fd",
  "./js/views/activity-log.js": "e1a28fa4c08e78b3",
  "./js/views/annual-reflection.js": "c1b1221672a0eb4a",
  "./js/views/community-impact.js": "354367cf3e466ac8",
  "./js/views/home-threshold.js": "17bc42808aa5bd5c",
  "./js/views/onboarding/frequency.js": "47e40b6e6e2f458f",
  "./js/views/programme-select.js": "115a22eeb9526be5",
  "./js/views/upgrade.js": "a5bff68f4bbaa6e8",
  "./js/views/privacy.js": "a54f6b82e738f1f1",
  "./js/views/library.js": "a1a53f601e7454c9",
  "./js/views/practices.js": "f76d5aae3596a565",
  "./js/views/red-flag.js": "e20ff20e5b1f5aef",
  "./js/views/health-consent.js": "2634f15590bb0ac1",
  "./js/views/age-check.js": "167befcfd1d7e7b0",
  "./js/views/under-18.js": "dd9882ca9847db82",
  "./js/views/consent-update.js": "51f918f8e2c9b25a",
  "./js/data/arc-readback.js": "9b06dcba96534da0",
  "./js/data/arc-suggest.js": "093309f913cff015",
  "./js/data/tier-table.js": "173707dd8e5f71d9",
  "./js/views/know-what.js": "e84fee3e6d9d3af0",
  "./js/views/plan-home.js": "99240f0941d781dd",
  "./js/views/path.js": "13c7064ac443354e",
  "./js/plan-look.js": "7674d8fbf5101aa9",
  "./js/views/plan-finish.js": "d3901b6355f55542",
  "./js/data/outside.js": "3af4ea46bd898084",
  "./js/data/trend-recipes.js": "928f66b9eef2aa58",
  "./js/data/ready-sessions.js": "9f5cf89e107264f0",
  "./js/data/path-context.js": "5d8018dcdcdb3f17",
  "./js/data/swap-search.js": "5f0f0e4d112f92ea",
  "./js/views/build-session.js": "6893bdd616d07514",
  "./js/data/build-lately.js": "e06714cc9d1539a6",
  "./css/components/path.css": "26ac59ddcffe646e",
  "./css/components/start.css": "26f19409eabbe134",
  "./js/data/red-flag.js": "b41bdd844a818716",
  "./js/data/health-consent.js": "a23d005af57f179c",
  "./js/data/age-check.js": "369495a6cf2da524",
  "./js/data/age-version.js": "db85e0fa3dfd634b",
  "./js/data/restore.js": "ecf0b5cfce0970a6",
  "./js/data/export-file.js": "bbee762322d0e4e2",
  "./js/data/health-consent-covers.js": "6698a3e50672cbbe",
  "./js/data/kind-colours.js": "f247edabfec2fd3d",
  "./js/data/line-icons.js": "ac72317a529cf62b",
  "./js/data/week-shape-model.js": "653900c3b01d60bb",
  "./js/data/week-shape.js": "a470268d717bcfd3",
  "./js/data/warm-views.js": "73c268f74f004e8e",
  "./js/views/your-week.js": "fc799bc767900e48",
  "./js/data/plan-reader.js": "ccd374745cf72bf5",
  "./js/views/plan-import.js": "5876c0098f8028dc",
  "./js/views/change-today.js": "bec42fa0118cb2c0",
  "./js/views/my-move.js": "f5cc6ef9349a3647",
  "./js/views/free-home.js": "c5bbe902e42f5b09",
  "./js/views/on-the-plan.js": "2d25cce8dfb0fc9e",
  "./js/views/onboarding/start.js": "784e0d41cad7bba6",
  "./js/data/my-move.js": "eb237a38a4e07fc2",
  "./js/data/plan-link.js": "45b1f0fe158950be",
  "./js/data/live-link.js": "e8d57b2c0a7cec36",
  "./js/data/live-check.js": "8a492b3619d9c114",
  "./js/data/relay-config.js": "3b41decd73b14858",
  "./js/data/qr.js": "751dbedf04c0b444",
  "./js/views/plan-link-send.js": "ad650d9d9be66967",
  "./js/views/plan-link-back.js": "4a1f0e2c4eaa56dd",
  "./js/data/week-changes.js": "2e5fae904c3d0336",
  "./js/data/little-and-often.js": "1a1d5804a783d692",
  "./js/data/intervals.js": "4a2fd3a5c2194a02",
  "./js/data/day-sets.js": "de4e63ad7a6a23b5",
  "./js/data/sore-rule.js": "cb37298d700aa7b5",
  "./js/data/stretch-stiffness.js": "10641aac0b9f28be",
  "./js/data/plan-share.js": "892b1b82917106a7",
  "./js/data/pdf-lite.js": "b924b197ae7f46fe",
  "./js/views/plan-share.js": "901020147b5edeee",
  "./js/guide.js": "5a0fdd80790faafe",
  "./js/screen-top.js": "dcedf8177d1d67e8",
  "./js/data/guides.js": "d18588233d3906ba",
  "./js/views/help.js": "ff928fdffd2b7699",
  "./css/components/help.css": "1ea3aee117dc9aee",
  "./css/components/your-week.css": "b650ac0851634819",
  "./js/figures.js": "621b376c8778dbb4",
  "./js/data/figures/index.js": "ea921dafe103d01d",
  "./js/data/figures/batch-01.js": "27f86e28fb0c9833",
  "./js/data/figures/batch-02.js": "45f4f07439ed515e",
  "./js/data/figures/batch-03.js": "2aa6d354f20f277e",
  "./js/data/figures/batch-04.js": "cac09a845db8934f",
  "./js/data/figures/batch-05.js": "2c305c6159f5a08d",
  "./js/data/figures/batch-06.js": "dcf7b603cf6c3ead",
  "./js/data/figures/batch-07.js": "47b134e0e32a4179",
  "./js/data/figures/batch-08.js": "e0a9a8d0b74927f1",
  "./js/data/figures/batch-09.js": "c0fab8282e087789",
  "./js/data/figures/batch-10.js": "545e56807a4086c6",
  "./js/data/figures/batch-11.js": "f430879ecc2de572",
  "./js/data/figures/batch-12.js": "b73433bc521bb260",
  "./js/data/figures/batch-13.js": "805fd6bff0fe06e4",
  "./js/data/figures/batch-14.js": "525000f917bc99e3",
  "./js/data/figures/batch-15.js": "7dea3eafc847aea9",
  "./js/data/figures/batch-16.js": "be84786b4cf25547",
  "./js/data/figures/batch-17.js": "64efb2a1cb2713aa",
  "./js/data/figures/batch-18.js": "e57202b115331457",
  "./js/views/bad-day-door.js": "5910813778515c4e",
  "./js/data/chair-legs.js": "2befbb45dab79deb",
  "./js/data/general-routine.js": "30dd1899fa187d6a",
  "./js/data/session-length.js": "d135da33af36c923",
  "./js/data/file-lock.js": "6428c4d49a58959b",
  "./js/data/messages.js": "87eab20c66ae3af9",
  "./js/data/evidence.js": "01e1217415b2093d",
  "./js/data/support-lines.js": "54bbe1c8c552c997",
  "./js/data/consent-version.js": "c1a39ed44cc24157",
  "./js/views/my-programme.js": "6d4ee7ee5f3927b8",
  "./js/session-builder.js": "199dcefbadbf46a0",
  "./js/data/session-choice.js": "954463b0647f3843",
  "./js/data/saved-sessions.js": "3e43e131c645626f",
  "./js/data/class-contract.js": "fe8f3f22b0df50f6",
  "./js/data/classes/index.js": "0204f29329b03b15",
  "./js/data/classes/class-ground-001.js": "b4df735986c353bd",
  "./js/data/classes/class-steady-round-002.js": "00e7a174fcae3772",
  "./js/data/classes/class-stopping-early-003.js": "46ff3fd168d14264",
  "./js/data/classes/class-bending-004.js": "6e065c8ae3c4251c",
  "./js/data/classes/class-standing-up-005.js": "35877775ab43bf07",
  "./js/data/classes/class-out-006.js": "c910250914f56868",
  "./js/data/classes/class-unsticking-007.js": "a1d19f121724437b",
  "./js/data/classes/class-putting-down-008.js": "f22fa629c9e33dd0",
  "./js/data/classes/class-getting-going-009.js": "c92381f2c500c0a4",
  "./js/data/classes/class-from-the-feet-010.js": "cdbfa03ffea71774",
  "./js/data/scope-statement.js": "763c9ff62c11844c",
  "./js/data/activity-labels.js": "9753c0fbbf27d8cc",
  "./js/views/class-player.js": "46cdb86c21de1d66",
  "./js/views/class-list.js": "0e1957cc68e3627f",
  "./css/components/class-list.css": "e33b073b352399f3",
  "./css/components/class-player.css": "401cc57d7d39dbb1",
  "./js/views/saved-sessions.js": "0e65d1b746937619",
  "./js/views/session-builder-ui.js": "77a443d0761eda76",
  "./js/views/noticing.js": "52c20e9033396ef3",
  "./js/views/in-step.js": "7d5cc6d285d826b2",
  "./js/data/in-step-programme.js": "edc101caa1d28813",
  "./js/data/in-step-offer.js": "caf27805f2f0198e",
  "./js/data/in-step-young.js": "82f347ee08b4a41c",
  "./js/data/in-step-version.js": "1e53f9c77cb5c291",
  "./js/data/plan-trial.js": "a4269053606efec5",
  "./js/data/plan-payment-model.js": "97731f72f10a2025",
  "./js/data/payments-config.js": "4d29a432653ff3b5",
  "./js/data/play-billing.js": "ada5ea13ce5ee4f2",
  "./js/data/pay-buttons.js": "aa1f7ac0accf38c4",
  "./js/data/pay-words.js": "4e152340408cff7a",
  "./js/data/plan-trial-model.js": "1018114a973dad8a",
  "./js/data/account.js": "0b7e12f8db5c0130",
  "./js/data/account-client.js": "b3d37f61d2abdb69",
  "./js/data/account-config.js": "c5822e7ce034ba9b",
  "./js/data/account-model.js": "644a73b602bffa93",
  "./js/data/account-demo.js": "9de1fb5c6ff2b9b0",
  "./js/views/account-step.js": "51f1656828f6b32d",
  "./js/coach-audio.js": "d201650f60b33617",
  "./js/hold-voice.js": "4801164cbddca872",
  "./js/move-voice.js": "d6271bf574f8aff2",
  "./js/data/move-voice.js": "d0b5a5edb52cc018",
  "./js/views/guide-me.js": "eed24714732918fc",
  "./js/data/guide-me.js": "ed77e97b8a8a35ea",
  "./js/views/journal-entry.js": "dd38e795ee54e7d7",
  "./js/views/gym-programme.js": "a341ff09f79ce649",
  "./js/views/prescribed.js": "58fdb3f2751f35d6",
  "./js/views/prescribed-session.js": "6c2dfacb921e0ba5",
  "./js/views/quiet-session.js": "ea2d0b0255bb2376",
  "./js/views/breathing-session.js": "7e26e3e6d3249d62",
  "./js/views/morning-session.js": "3524eea608bf2a87",
  "./js/views/core-session.js": "d75994073d6f9cb5",
  "./js/views/yoga-session.js": "b7ef68945113cbda",
  "./js/views/walk-session.js": "3a27aaba26c11fa8",
  "./js/views/running-session.js": "acabce2b9856fa88",
  "./js/views/swim-session.js": "ee6cae7a48ed0c7d",
  "./js/views/cycle-session.js": "5569a607fedecebf",
  "./js/views/onboarding/thread.js": "11deba98ae644fc2",
  "./js/views/onboarding/sheet-manager.js": "6263ce7527be6a0b",
  "./js/views/onboarding/goals.js": "ec29181741c4bc1e",
  "./js/views/onboarding/conditions.js": "f719e4e253244b9e",
  "./js/views/onboarding/equipment.js": "435b0d93489e4dbd",
  "./js/views/onboarding/plan-select.js": "a5eda498c2aa5d62",
  "./js/data/beat3-scripts.js": "a74cffeeff3e7b4c",
  "./js/data/onboarding-thread-data.js": "e8d28a9bb1f239e5",
  "./js/data/checkin.js": "57ba8f4864069369",
  "./js/data/checkin-openings.js": "175cbf4063a1fff5",
  "./js/data/first-session.js": "4803879459a70821",
  "./js/data/pacing.js": "6d73dd69633dbaf0",
  "./js/data/week-focus.js": "7ef62ccb4eab0729",
  "./js/data/assessment.js": "0832674e28e375ef",
  "./js/data/session-moments.js": "85608dcfb8a34055",
  "./js/data/conditions.js": "3eaf197ac6f19840",
  "./js/data/equipment.js": "b1d233c36eaf6270",
  "./js/data/goals.js": "20ccf38513adc24f",
  "./js/data/goal-review.js": "a0208fe146fed15d",
  "./js/data/goal-review-script.js": "8a0677e0607dbdca",
  "./js/views/thread-runner.js": "28b5566df9a2d9df",
  "./js/views/goal-review-thread.js": "73b03c3ebaecc0a9",
  "./js/data/weight-targets.js": "c3e825d2ba8976b1",
  "./js/data/plan-options.js": "86087e77bded2cd0",
  "./js/data/pricing.js": "ff3c231e3670260e",
  "./js/data/time-windows.js": "a25841c83a4ce91e",
  "./js/data/programmeEngine.js": "ff63c5fc34432b3b",
  "./js/data/programmes.js": "e457e06dc0ea8c10",
  "./js/data/grounding-moments.js": "ef86ce4f9e84b4f3",
  "./js/data/coach-voice.js": "92ea4a0209978619",
  "./js/data/exercises/index.js": "d3022851a0abd11c",
  "./js/data/exercises/strength.js": "76c0a14bac4d497c",
  "./js/data/exercises/cardio.js": "4c5980555053cc89",
  "./js/data/exercises/mobility.js": "fc7d0f9631672a44",
  "./js/data/exercises/yoga.js": "675ab856b6de12d3",
  "./js/data/exercises/path_movements.js": "b3b1305b8a0ffe74",
  "./js/data/exercises/held_movements.js": "2df1c397812d0c62",
  "./js/data/exercises/hold_movements.js": "23db5a18edf92ccd",
  "./js/data/holds.js": "0e86f15486ee9208",
  "./js/data/recovery-days.js": "58fb2264fb6b6040",
  "./js/data/impact-shown.js": "dde23dfe8160fedc",
  "./js/data/feel-programmes.js": "f7c4833e385d4bf9",
  "./js/data/stretch-routines.js": "5a5fa2e7598037fb",
  "./js/data/path-engine.js": "7061dbf180fce8e3",
  "./js/data/exercises/pilates.js": "2428ed5f9e3f41cf",
  "./js/data/exercises/running.js": "68c4f61f7c25a7bc",
  "./js/data/exercises/rehabilitation.js": "c2b00a8513421566",
  "./js/data/exercises/recovery.js": "779e8bf25bfbb6fb",
  "./js/data/exercises/mindfulness.js": "b3e87308a6cf9578",
  "./js/data/practice-library.js": "21f37963f0b2d2c2",
  "./js/data/muscle-search.js": "b5fa39182bf0d384",
  "./assets/images/logo-icon-small.png": "2c057e014ac09481",
  "./assets/images/logo-icon-square.png": "82917b9f832f06ce",
  "./assets/images/logo-icon-128.png": "2c057e014ac09481",
  "./assets/images/logo-icon-192.png": "3e692bf0327bd82d",
  "./assets/fonts/inter-latin-400-normal.woff2": "8909904ab6c872eb",
  "./assets/fonts/inter-latin-500-normal.woff2": "f3779f1efccc4bdc",
  "./assets/fonts/inter-latin-600-normal.woff2": "f9a06e79cd3a2a20",
  "./assets/fonts/inter-latin-700-normal.woff2": "6f56409fd3d64bb8",
  "./assets/images/logo-icon-512.png": "83e03cc4171a36cc",
  "./js/data/progress-report.js": "9f12b0421f0c4adb",
  "./js/data/share-images.js": "0812f14d822387ad",
  "./js/views/progress-share.js": "2a747e2c0523f7a9",
  "./css/components/progress-share.css": "6ecfbee1146a9a59",
  "./assets/fonts/newsreader-latin-500-normal.woff2": "5613e2fc8377392c",
  "./assets/fonts/newsreader-latin-400-italic.woff2": "fa9b900403949d9a",
  "./assets/images/brand/alongside-icon-teal.png": "7b5bde05f9e32efe",
  "./assets/images/brand/alongside-icon-deep.png": "c1b0f3540114649e",
  "./assets/images/brand/alongside-wordmark-light.png": "256b444af1a7c7f2",
  "./assets/images/brand/alongside-wordmark-dark.png": "aedc5179fe6f5b74",
  "./assets/images/brand/bnh-mark-light.png": "6a94ad03d9faecdd",
  "./assets/images/brand/bnh-mark-deep.png": "fdc8ee909e41e8f5"
};
// SHELL_HASHES:END
const HASH_HEADER = "x-alongside-hash";

const SHELL_URLS = [

  // App shell
  "./",
  "./index.html",

  // CSS
  "./css/main.css",
  "./css/base/fonts.css",
  "./css/layouts/onboarding-additions.css",
  "./css/layouts/today.css",
  "./css/layouts/my-programme.css",
  "./css/layouts/library.css",
  "./css/layouts/mobility-conditioning.css",
  "./css/layouts/progress.css",
  "./css/layouts/goal-review.css",
  "./css/components/session-guard.css",
  "./css/components/weekly-plan.css",
  "./css/components/breathing-session.css",
  "./css/components/quiet-session.css",
  "./css/components/noticing.css",
  "./css/components/coach-proposal.css",
  "./css/components/settings.css",
  "./css/components/weekly-plan-v2.css",
  "./css/components/gym-programme.css",
  "./css/components/journal-entry.css",
  "./css/components/reflect.css",
  "./css/components/red-flag.css",
  "./css/components/know-what.css",
  "./css/components/nav-fix.css",
  "./css/components/onboarding-thread.css",
  "./css/components/sheet-manager.css",
  "./css/components/settings-reflection.css",
  "./css/components/checkin-conversation.css",
  "./css/components/display-preferences.css",
  "./css/components/session-log.css",
  "./css/components/grounding-moments.css",
  "./css/components/in-step.css",
  "./css/components/single-activity-session.css",
  "./css/components/session-shared.css",
  "./css/components/upgrade-door.css",
  "./css/components/upgrade-page.css",

  // CSS completeness, same pass. main.css @imports these, and an @import
  // from a cached stylesheet is still its own network request.
  "./css/base/global.css",
  "./css/base/reset.css",
  "./css/base/typography.css",
  "./css/base/variables.css",
  "./css/components/buttons.css",
  "./css/components/cards.css",
  "./css/components/checkin.css",
  "./css/components/coach-fix.css",
  "./css/components/equipment-modal.css",
  "./css/components/morning-session.css",
  "./css/components/settings-library.css",
  "./css/components/workout.css",
  "./css/layouts/app-shell.css",
  "./css/layouts/goal-setup.css",
  "./css/layouts/onboarding.css",

  "./css/components/tier-gating.css",
  "./css/components/practices.css",
  "./css/components/club-rooms.css",
  "./css/components/capture.css",
  "./css/components/finish.css",

  // Core JS
  "./js/app.js",
  "./js/router.js",
  "./js/store.js",
  "./js/session-log.js",
  "./js/exercise-feedback.js",
  "./js/exercise-card.js",
  "./js/safety-gate.js",
  "./js/save-block.js",
  "./js/stretch-target.js",
  "./js/data/purpose.js",
  "./js/data/morning-library-map.js",
  "./js/views/capture.js",
  "./js/exercise-timing.js",
  "./js/display-prefs.js",
  "./js/tts.js",
  "./js/session-guard.js",
  "./js/session-clock.js",
  "./js/native-shell.js",
  "./js/screen-voice.js",
  "./js/data/onboard-voice.js",
  "./js/session-resume.js",
  "./js/auth.js",

  // Views — main
  "./js/views/today.js",
  "./js/views/mobility-conditioning.js",
  "./js/views/arc-setup.js",
  "./js/views/stretch-arc.js",
  "./js/views/checkin.js",
  "./js/views/checkin-mini.js",
  "./js/views/coach-proposal.js",
  "./js/views/workout.js",
  "./js/views/progress.js",
  "./js/views/settings.js",
  "./js/views/restore-flow.js",
  "./js/views/weekly-plan.js",
  "./js/views/reflect.js",

  // ── PRECACHE GAP CLOSED, 12 Aug 2026 (EMP-1 / INF-CACHE) ──────────
  // Three DEAD entries also removed in the same pass, and two of them
  // explain part of the gap: swimming-cycling.js and
  // sport-conditioning.js were listed with HYPHENS while the real files
  // use underscores (swimming_cycling.js, sport_conditioning.js), so
  // those two exercise categories have never once been precached while
  // appearing to be. views/about.js was removed on 12 Aug and its entry
  // outlived it. allSettled meant all three failed silently forever.
  //
  // Found while adding data/empathy-transfer.js: 25 of 98 JS modules
  // were absent from this list, along with 15 CSS files. Among them the
  // whole onboarding flow, four exercise category files from the 12 Aug
  // CON work, session-rationale.js and upgrade.js.
  //
  // Accurate severity, checked rather than assumed: the fetch handler is
  // cache-first then network-and-cache, so an unlisted file caches on
  // first online use. This was never "offline is broken". The exposure is
  // a route opened for the FIRST time with no signal. Precaching makes
  // offline guaranteed instead of dependent on where somebody happened
  // to have browsed. Install uses Promise.allSettled(), so a stale entry
  // degrades rather than breaking install -- which is also exactly why
  // neither the gap nor the three dead entries were ever noticed.
  "./js/data/empathy-transfer.js",
  "./js/data/equipment-map.js",
  "./js/data/exercises/gym.js",
  "./js/data/exercises/seated.js",
  "./js/data/exercises/sport_conditioning.js",
  "./js/data/exercises/swimming_cycling.js",
  "./js/data/morning-programme.js",
  "./js/data/session-categories.js",
  "./js/data/ask-later.js",
  "./js/data/aims.js",
  "./js/data/stretch-goal-zones.js",
  "./js/data/session-rationale.js",
  "./js/data/personal-reads.js",
  "./js/data/field-contract.js",
  "./js/views/activity-log.js",
  "./js/views/annual-reflection.js",
  "./js/views/community-impact.js",
  "./js/views/home-threshold.js",
  "./js/views/onboarding/frequency.js",
  "./js/views/programme-select.js",
  "./js/views/upgrade.js",

  "./js/views/privacy.js",
  "./js/views/library.js",
  "./js/views/practices.js",
  "./js/views/red-flag.js",
  "./js/views/health-consent.js",
  "./js/views/age-check.js",
  "./js/views/under-18.js",
  "./js/views/consent-update.js",
  "./js/data/arc-readback.js",
  "./js/data/arc-suggest.js",
  "./js/data/tier-table.js",
  "./js/views/know-what.js",
  "./js/views/plan-home.js",
  "./js/views/path.js",
  "./js/plan-look.js",
  "./js/views/plan-finish.js",
  "./js/data/outside.js",
  "./js/data/trend-recipes.js",
  "./js/data/ready-sessions.js",
  "./js/data/path-context.js",
  "./js/data/swap-search.js",
  "./js/views/build-session.js",
  "./js/data/build-lately.js",
  "./css/components/path.css",
  "./css/components/start.css",
  "./js/data/red-flag.js",
  "./js/data/health-consent.js",
  "./js/data/age-check.js",
  "./js/data/age-version.js",
  "./js/data/restore.js",
  "./js/data/export-file.js",
  "./js/data/health-consent-covers.js",
  "./js/data/kind-colours.js",
  "./js/data/line-icons.js",
  "./js/data/week-shape-model.js",
  "./js/data/week-shape.js",
  "./js/data/warm-views.js",
  "./js/views/your-week.js",
  "./js/data/plan-reader.js",
  "./js/views/plan-import.js",
  "./js/views/change-today.js",
  "./js/views/my-move.js",
  "./js/views/free-home.js",
  "./js/views/on-the-plan.js",
  "./js/views/onboarding/start.js",
  "./js/data/my-move.js",
  "./js/data/plan-link.js",
  "./js/data/live-link.js",
  "./js/data/live-check.js",
  "./js/data/relay-config.js",
  "./js/data/qr.js",
  "./js/views/plan-link-send.js",
  "./js/views/plan-link-back.js",
  "./js/data/week-changes.js",
  "./js/data/little-and-often.js",
  "./js/data/intervals.js",
  "./js/data/day-sets.js",
  "./js/data/sore-rule.js",
  "./js/data/stretch-stiffness.js",
  "./js/data/plan-share.js",
  "./js/data/pdf-lite.js",
  "./js/views/plan-share.js",
  "./js/guide.js",
  "./js/screen-top.js",
  "./js/data/guides.js",
  "./js/views/help.js",
  "./css/components/help.css",
  "./css/components/your-week.css",
  "./js/figures.js",
  "./js/data/figures/index.js",
  "./js/data/figures/batch-01.js",
  "./js/data/figures/batch-02.js",
  "./js/data/figures/batch-03.js",
  "./js/data/figures/batch-04.js",
  "./js/data/figures/batch-05.js",
  "./js/data/figures/batch-06.js",
  "./js/data/figures/batch-07.js",
  "./js/data/figures/batch-08.js",
  "./js/data/figures/batch-09.js",
  "./js/data/figures/batch-10.js",
  "./js/data/figures/batch-11.js",
  "./js/data/figures/batch-12.js",
  "./js/data/figures/batch-13.js",
  "./js/data/figures/batch-14.js",
  "./js/data/figures/batch-15.js",
  "./js/data/figures/batch-16.js",
  "./js/data/figures/batch-17.js",
  "./js/data/figures/batch-18.js",
  "./js/views/bad-day-door.js",
  "./js/data/chair-legs.js",
  "./js/data/general-routine.js",
  "./js/data/session-length.js",
  "./js/data/file-lock.js",
  "./js/data/messages.js",
  "./js/data/evidence.js",
  "./js/data/support-lines.js",
  "./js/data/consent-version.js",
  "./js/views/my-programme.js",
  "./js/session-builder.js",
  "./js/data/session-choice.js",
  "./js/data/saved-sessions.js",
  "./js/data/class-contract.js",
  "./js/data/classes/index.js",
  "./js/data/classes/class-ground-001.js",
  "./js/data/classes/class-steady-round-002.js",
  "./js/data/classes/class-stopping-early-003.js",
  "./js/data/classes/class-bending-004.js",
  "./js/data/classes/class-standing-up-005.js",
  "./js/data/classes/class-out-006.js",
  "./js/data/classes/class-unsticking-007.js",
  "./js/data/classes/class-putting-down-008.js",
  "./js/data/classes/class-getting-going-009.js",
  "./js/data/classes/class-from-the-feet-010.js",
  "./js/data/scope-statement.js",
  "./js/data/activity-labels.js",
  "./js/views/class-player.js",
  "./js/views/class-list.js",
  "./css/components/class-list.css",
  "./css/components/class-player.css",
  "./js/views/saved-sessions.js",
  "./js/views/session-builder-ui.js",
  "./js/views/noticing.js",
  "./js/views/in-step.js",
  "./js/data/in-step-programme.js",
  "./js/data/in-step-offer.js",
  "./js/data/in-step-young.js",
  "./js/data/in-step-version.js",
  "./js/data/plan-trial.js",
  "./js/data/plan-payment-model.js",
  "./js/data/payments-config.js",
  "./js/data/play-billing.js",
  "./js/data/pay-buttons.js",
  "./js/data/pay-words.js",
  "./js/data/plan-trial-model.js",
  "./js/data/account.js",
  "./js/data/account-client.js",
  "./js/data/account-config.js",
  "./js/data/account-model.js",
  "./js/data/account-demo.js",
  "./js/views/account-step.js",
  "./js/coach-audio.js",
  "./js/hold-voice.js",
  "./js/move-voice.js",
  "./js/data/move-voice.js",
  "./js/views/guide-me.js",
  "./js/data/guide-me.js",
  "./js/views/journal-entry.js",
  "./js/views/gym-programme.js",

  // Views — session types
  "./js/views/prescribed.js",
  "./js/views/prescribed-session.js",
  "./js/views/quiet-session.js",
  "./js/views/breathing-session.js",
  "./js/views/morning-session.js",
  "./js/views/core-session.js",
  "./js/views/yoga-session.js",
  "./js/views/walk-session.js",
  "./js/views/running-session.js",
  "./js/views/swim-session.js",
  "./js/views/cycle-session.js",

  // Views — onboarding (OB-THREAD)
  "./js/views/onboarding/thread.js",
  "./js/views/onboarding/sheet-manager.js",
  // Sheet content — reused by sheet-manager.js, not router-navigated directly
  "./js/views/onboarding/goals.js",
  "./js/views/onboarding/conditions.js",
  "./js/views/onboarding/equipment.js",
  "./js/views/onboarding/plan-select.js",

  // Data
  "./js/data/beat3-scripts.js",
  "./js/data/onboarding-thread-data.js",
  "./js/data/checkin.js",
  "./js/data/checkin-openings.js",
  "./js/data/first-session.js",
  "./js/data/pacing.js",
  "./js/data/week-focus.js",
  "./js/data/assessment.js",
  "./js/data/session-moments.js",
  "./js/data/conditions.js",
  "./js/data/equipment.js",
  "./js/data/goals.js",
  "./js/data/goal-review.js",
  "./js/data/goal-review-script.js",
  "./js/views/thread-runner.js",
  "./js/views/goal-review-thread.js",
  "./js/data/weight-targets.js",
  "./js/data/plan-options.js",
  "./js/data/pricing.js",
  "./js/data/time-windows.js",
  "./js/data/programmeEngine.js",
  "./js/data/programmes.js",
  "./js/data/grounding-moments.js",
  "./js/data/coach-voice.js",

  // Exercise database
  "./js/data/exercises/index.js",
  "./js/data/exercises/strength.js",
  "./js/data/exercises/cardio.js",
  "./js/data/exercises/mobility.js",
  "./js/data/exercises/yoga.js",
  "./js/data/exercises/path_movements.js",
  "./js/data/exercises/held_movements.js",
  "./js/data/exercises/hold_movements.js",
  "./js/data/holds.js",
  "./js/data/recovery-days.js",
  "./js/data/impact-shown.js",
  "./js/data/feel-programmes.js",
  "./js/data/stretch-routines.js",
  "./js/data/path-engine.js",
  "./js/data/exercises/pilates.js",
  "./js/data/exercises/running.js",
  "./js/data/exercises/rehabilitation.js",
  "./js/data/exercises/recovery.js",
  "./js/data/exercises/mindfulness.js",
  "./js/data/practice-library.js",
  "./js/data/muscle-search.js",

  // Assets
  "./assets/images/logo-icon-small.png",
  "./assets/images/logo-icon-square.png",
  "./assets/images/logo-icon-128.png",
  "./assets/images/logo-icon-192.png",
  "./assets/fonts/inter-latin-400-normal.woff2",
  "./assets/fonts/inter-latin-500-normal.woff2",
  "./assets/fonts/inter-latin-600-normal.woff2",
  "./assets/fonts/inter-latin-700-normal.woff2",
  "./assets/images/logo-icon-512.png",
  "./js/data/progress-report.js",
  "./js/data/share-images.js",
  "./js/views/progress-share.js",
  "./css/components/progress-share.css",
  "./assets/fonts/newsreader-latin-500-normal.woff2",
  "./assets/fonts/newsreader-latin-400-italic.woff2",
  "./assets/images/brand/alongside-icon-teal.png",
  "./assets/images/brand/alongside-icon-deep.png",
  "./assets/images/brand/alongside-wordmark-light.png",
  "./assets/images/brand/alongside-wordmark-dark.png",
  "./assets/images/brand/bnh-mark-light.png",
  "./assets/images/brand/bnh-mark-deep.png"

];

// Message handler
self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }

  // VER-2, 12 Aug 2026. Report the version THIS worker is serving.
  //
  // VER-1 had the About screen read caches.keys() and pick the entry
  // starting "alongside-v". That answers a different question: which
  // caches EXIST, not which one is serving the page. During an update
  // both exist, so About showed v303 while the page was still running
  // v302's JavaScript -- Graeme saw the new version number and the old
  // Settings screen at the same time.
  //
  // Worse than the original hardcoded 115, in a way: a number that is
  // confidently wrong only during an update is exactly when somebody
  // checks it.
  if (event.data?.type === "GET_VERSION") {
    event.source?.postMessage({ type: "VERSION", version: CACHE_NAME.replace("alongside-", "") });
  }
});

/** A copy of url from an older cache, if its content hash is the same. */
function _fromOld(olds, url, hash) {
  if (!hash || !olds || !olds.length) return Promise.resolve(null);
  return olds.reduce((p, c) => p.then(hit => hit || c.match(url).then(r =>
    r && r.headers && r.headers.get(HASH_HEADER) === hash ? r : null).catch(() => null)), Promise.resolve(null));
}

/** The response with its content hash on it, so the next update can reuse it. */
function _stamp(res, hash) {
  if (!hash) return res;
  try {
    const headers = new Headers(res.headers);
    headers.set(HASH_HEADER, hash);
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  } catch { return res; }
}

// Install — cache the app shell
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // SW-2, 12 Aug 2026. THE REASON THREE CORRECT FIXES DID NOT REACH
      // THE DEVICE.
      //
      // This was cache.add(url), which fetches through the BROWSER HTTP
      // CACHE. GitHub Pages serves JS with a long max-age, so the browser
      // answered from its own store with a 200 and the service worker
      // dutifully wrote that STALE FILE into the shiny new v307 cache.
      //
      // So every version bump created a correctly-named cache full of old
      // code. SW-1 scoped lookups to the current cache and could not help,
      // because the current cache was the problem. Graeme saw v307 in
      // About and pre-EQUIP-3 behaviour on screen, for the third time, and
      // was right to say a patch was not working.
      //
      // cache:"reload" forces a network fetch and bypasses the HTTP cache
      // entirely. A Request built this way is what cache.put stores, so
      // the new cache now contains what was actually deployed.
      //
      // This is also why "clear site data" kept appearing to fix it: that
      // wiped the HTTP cache too, so the next install fetched real files.
      //
      // SW-INCREMENTAL, 05 Oct 2026. Graeme: "Everything is really really
      // really slow to open and load", on a day of seven updates. Every
      // update fetched all ~250 files (about 6 MB) again. A file whose
      // content hash is unchanged is now copied from the cache this phone
      // already has (each copy carries its hash in HASH_HEADER); only the
      // files that changed are fetched, still with cache:"reload" (SW-2).
      // Anything unexpected falls back to fetching, as before.
      return caches.keys()
        .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME && k.startsWith("alongside-")).map(k => caches.open(k))))
        .catch(() => [])
        .then(olds => Promise.allSettled(
          SHELL_URLS.map(url => {
            const hash = SHELL_HASHES[url] || null;
            return _fromOld(olds, url, hash).then(found => found
              ? cache.put(url, found)
              : fetch(new Request(url, { cache: "reload" }))
                  .then(res => {
                    if (!res || res.status !== 200) throw new Error(`bad status ${res && res.status}`);
                    return cache.put(url, _stamp(res, hash));
                  }))
              .catch(() => {
                console.warn("SW: could not cache", url);
              });
          })
        ));
    })
    // W4-14, 02 Oct 2026. No skipWaiting() here. A new version waits until
    // the person presses Update (the page posts SKIP_WAITING, handled
    // above) or closes the app. Taking over on install reloaded the app in
    // the middle of whatever somebody was doing. verify-update-hold.
  );
});

// P-28 S6. The coach's recordings (audio/<name>.mp3): never precached; kept
// after the first play in their own cache, which an update never deletes
// (they are made once and do not change; a new recording gets a new name).
const AUDIO_CACHE = "alongside-audio";

/** A cached recording, answered as the browser asked: whole, or the byte range a media element asks for (Safari will not play otherwise). */
async function _audioAnswer(full, range) {
  if (!range) return full;
  const buf = await full.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const size = buf.byteLength;
  let start = m[1] === "" || m[1] === undefined ? NaN : Number(m[1]);
  let end = m[2] === "" || m[2] === undefined ? NaN : Number(m[2]);
  if (Number.isNaN(start)) { start = Math.max(0, size - (Number.isNaN(end) ? size : end)); end = size - 1; }
  if (Number.isNaN(end) || end >= size) end = size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    "Content-Type": full.headers.get("Content-Type") || "audio/mpeg",
    "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
}

// Activate — delete old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME && key !== AUDIO_CACHE)
          .map(key => {
            console.log("SW: deleting old cache", key);
            return caches.delete(key);
          })
      )
    ).then(() => {
      return self.clients.claim();
    })
  );
});

// Fetch — cache-first for shell, network for everything else
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  if (event.request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;

  // B4 MESSAGES, v624. The published list always comes from the server,
  // never from this cache, so a new message is seen on the next open.
  // Offline, the app keeps the last list it fetched (js/data/messages.js).
  if (url.pathname.endsWith("/messages.json")) return;

  // v712. The recordings' list: from the network when there is one (so a
  // new recording is known at once), kept in the recordings' cache for
  // offline use.
  if (/\/audio\/manifest\.json$/.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(AUDIO_CACHE);
      const key = url.origin + url.pathname;
      try {
        const r = await fetch(key, { cache: "no-cache" });
        if (r && r.status === 200) { await cache.put(key, r.clone()); return r; }
        return (await cache.match(key)) || r;
      } catch { return (await cache.match(key)) || new Response("{}", { status: 404 }); }
    })());
    return;
  }

  // P-28 S6. A recording: from its own cache, or fetched whole once and
  // kept there. Not there (404, or offline the first time) is passed on
  // as it is and kept nowhere: the page shows the words.
  // v712. Asked for as audio/<id>.mp3?v=<fingerprint>: kept by the whole
  // address, and an older fingerprint of the same line is let go when a
  // newer one is kept, so a re-recorded line replaces the old.
  if (/\/audio\/[^/]+\.mp3$/.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(AUDIO_CACHE);
      const key = url.origin + url.pathname + url.search;
      let full = await cache.match(key);
      if (!full) {
        let r;
        try { r = await fetch(key); } catch { return new Response(null, { status: 404 }); }
        if (!r || r.status !== 200) return r;
        for (const old of await cache.keys()) {
          const u = new URL(old.url || old);
          if (u.pathname === url.pathname && u.href !== key) await cache.delete(old);
        }
        await cache.put(key, r.clone());
        full = r;
      }
      return _audioAnswer(full, event.request.headers.get("range"));
    })());
    return;
  }

  // SW-1, 12 Aug 2026. THE BUG THAT MADE EVERY OTHER FIX UNRELIABLE.
  //
  // This was caches.match(event.request) -- a GLOBAL lookup across every
  // cache the origin holds, oldest first. So an old alongside-v2xx cache
  // could answer for settings.js while sw.js itself was v304, and the
  // About screen would honestly report v304 while the page ran code from
  // twelve versions ago.
  //
  // That is exactly what Graeme saw: v304 in About, the old Settings tab
  // strip on screen, on what he correctly described as a fresh fetch.
  // It was fresh; the service worker answered from a cache the activate
  // handler had not got round to deleting, and a hit is a hit.
  //
  // It also explains why "close it fully and reopen" kept being the
  // advice all day. Nothing about that was reliable -- whether a fix
  // appeared depended on which cache happened to answer first.
  //
  // Scoped to CACHE_NAME. A miss now falls through to the network, which
  // is correct: the newest cache is the only one that should ever answer,
  // and anything it lacks should be fetched rather than guessed at from
  // history.
  event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(event.request).then(cached => {
        if (cached) return cached;

        return fetch(event.request).then(response => {
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          cache.put(event.request, response.clone());
          return response;
        }).catch(() => {
          // Offline navigation: the shell from THIS cache, not any older one.
          if (event.request.mode === "navigate") {
            return cache.match("./index.html");
          }
        });
      })
    )
  );
});
