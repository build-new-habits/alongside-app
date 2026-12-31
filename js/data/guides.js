/**
 * js/data/guides.js
 * 31 Dec 2026 v23
 *
 * v23 - GUIDE-THE-MOVE. The coach's voice guide says that on the Plan it also
 *   talks you through some exercises.
 *
 * 27 Dec 2026 v22
 *
 * v22 - MANY-A-DAY (Graeme, 27 Dec). A day holds several sessions: B1's
 *   last step and I do one of these every day, C1's end, and C2, which now
 *   puts the routine on the day (it told people to start it by hand).
 *
 * 18 Dec 2026 v21
 *
 * v21 - N13. B2 gains Can they suggest what I work towards? (Your arc in the
 *   link, off unless ticked; Take it, Change it first, Leave it).
 *
 * 18 Dec 2026 v20
 *
 * v20 - N12. B1's last step: Choose their days (a plan with 2 or more lists
 *   not On Home), or Put them into your week (one list).
 *
 * 17 Dec 2026 v19
 *
 * v19 - N11. B1's I do one of these every day also says where a list for
 *   some days goes (Your week › the day › And a list from My exercises).
 *
 * 17 Dec 2026 v18
 *
 * v18 - N9 PHYSIO-WALK. Guides whose screens changed: B1 says each list's
 *   name (not day's) and gains I do one of these every day (On Home); H3
 *   gains My session at home has no kit in it (nothing saved for home).
 *   Nothing loosened in verify-guides.
 *
 * 13 Dec 2026 v17
 *
 * v17 - IMPACT-HIDDEN (Graeme, 13 Dec). G2's Not quite no longer offers
 *   Where do my sessions go? (Settings › Your impact) while Your impact is
 *   hidden (data/impact-shown.js).
 *
 * 11 Dec 2026 v16
 *
 * v16 - N4i HOW-TO GUIDES, Progress (goals G2, G4 and G5, approved 19 Nov).
 *   G1 is taken (share my plan, PHYSIO-JOURNEY), so the next free G ids are
 *   used: goals G2 is G2, goals G4 is G3, goals G5 is G4. G2 Am I getting
 *   anywhere? (both tiers): Progress, how far back (Today, 7, 14 or 30
 *   days, and 90 on the Plan), Your year; no streaks and no scores, and
 *   why; offered once a session is done (WHEN.doneFree, WHEN.donePlan, the
 *   same finished sessions Progress counts), else it says what Progress's
 *   empty page says. Goals G2's Before and after and Your impact are in
 *   Not quite (F10; Settings › Your impact, in its own words). G3 I want to
 *   show someone what I've done (both): Share your progress, Which days,
 *   What would you like to make? (a picture, a certificate, a report or
 *   text), in the screen's own words; it ends on the screen's own privacy
 *   line. G4 I'm working towards a date or an event (the Plan): an arc
 *   with the aim Get ready for something I've signed up for (aims.js); the
 *   arc has no date and never counts down, so the guide says so and never
 *   promises one; a trend is in Not quite (C5). The guides change
 *   nothing: the person taps.
 *
 * v15 - N4h HOW-TO GUIDES, Wellbeing (goals F4 to F10, approved 19 Nov; no
 *   F id was taken, so the ids are the goals'), in How you feel. Each says
 *   what the app offers, in the app's own words, and never what it does
 *   for anyone's health. F4 I want to wind down before bed (both): Move to
 *   feel better › Ready for sleep, or Breathing › Extended exhale (4-7-8 in
 *   Not quite); its end is Ready for sleep's own line; never "sleep
 *   better". F5 I need a lift in the morning (both): Wake up, or on Free,
 *   Home's Something gentler (WHEN.free). F6 I want to take a few quiet
 *   minutes (both): Breathing, any type, from 1 min. F7 I want to write
 *   down how I'm doing (both): This week's question and the Journal, which
 *   the guide points at and never opens. F8 What is In Step? (both):
 *   Listen, Hold still, Choose, Carry it; In Step is pointed at, never
 *   opened. F9 I want to move outside, mindfully (the Plan; Guide me is
 *   only on the Plan's Outside, so goals F9's "both" is the Plan's only):
 *   Outside › Walk or hike › Guide me or Take three with you. F10 Does
 *   moving help how I feel? (the Plan): Progress › Before and after, shown
 *   only from three sessions with a mood before and after
 *   (WHEN.moodStory, the same pairs and window Progress uses); it says
 *   what you told it, nothing more. The guides change nothing: the person
 *   taps.
 *
 * 10 Dec 2026 v14
 *
 * v14 - N4g HOW-TO GUIDES, Wellbeing, support first (goals F11, F2, F1 and
 *   F3, approved 19 Nov; no F id was taken, so the ids are the goals'). A
 *   new group, How you feel (goals group F). Each says what the app
 *   offers and never that it treats anything, and each carries the support
 *   lines, drawn from data/support-lines.js (the 16-17 version's own for
 *   them), never restated (support: "first" or "end"; views/help.js).
 *   F11 I need to talk to someone ⚕️ (both, read): the support lines at
 *   once, nothing to tap through; no walk. F2 I feel low ⚕️ (both): the
 *   support lines first, then, on the Plan, Move to feel better, where the
 *   check-in's Suggested is; otherwise Wellbeing's Suggested now and the
 *   Journal. F1 I feel stressed or wound up ⚕️ (both): Calmer, or Breathing
 *   › Extended exhale. F3 I feel anxious, or my head's busy ⚕️ (both):
 *   Grounded, or Mindful awareness, 5 minutes (Breath Awareness, then a
 *   Short Body Scan). Every wellbeing line is the app's own, word for word
 *   (the feelings', the breathing types', the Journal tile's). Goals F3's
 *   Something quieter is not in the app (trust the code), so it is left
 *   out. On this screen: support "first" guides lead. The guides change
 *   nothing: the person taps.
 *
 * 10 Dec 2026 v13
 *
 * v13 - N4f HOW-TO GUIDES, Time and energy (goals E1, E2 and E4, approved
 *   19 Nov; E3 is taken by "I want to work towards something", and E1, E2
 *   and E4 are free, so the ids are the goals'). E1 I've only got 10
 *   minutes (both tiers): on the Plan, Get stronger or Keep moving, Build
 *   it for me, How long have you got? 10 min, Build my session; on Free,
 *   Check in, then Today's plan's Length, 10 min (WHEN.freeNew: not yet
 *   checked in today, as Home then shows Check in). E2 I'm tired (both): on
 *   the Plan, Move to feel better › Worn out, offered while Home shows it
 *   (WHEN.feelDoor); on Free, the check-in's energy word, Running on empty
 *   or Low, which makes Today's plan shorter; Not quite has Rest counts,
 *   Change today › Rest today, and Worn out's own GP line, word for word.
 *   E4 an easier or harder day (the Plan): Build it for me, then Today's
 *   plan's Something different today › Easier or Harder. The guides change
 *   nothing: the person taps.
 *
 * 09 Dec 2026 v12
 *
 * v12 - N4e HOW-TO GUIDES, Your body (goals D1 to D5, approved 19 Nov; D1
 *   is taken by "I've missed days", so ids D2 to D6 are the next free D).
 *   D2 Something hurts, or I have an injury ⚕️ (both tiers): walked to
 *   Settings › Your body › Sore areas, the scope statement and Add or
 *   change areas; the check-in's question in its end; the scope advice,
 *   Stretch's It hurts note (NHS 111, 999) and the safety line in Not
 *   quite, word for word. D3 I feel stiff or tight (the Plan; Free has no
 *   Stretch, so goals D2's "Free: Stretch in the Library" is the Plan's
 *   only): Home's Stretch, an area, How does it feel today?, Anywhere in
 *   particular?, the routines; offered only while Home shows Stretch
 *   (WHEN.stretchDoor). D4 coming back after time off ⚕️ (both, read, walks
 *   A1): the return question, the scope advice word for word. D5 I can't
 *   get down to the floor (both): Settings › Your body › What your body can
 *   do, the floor question. D6 a sore area that's better now (both): Sore
 *   areas, I don't need this one now (the MHRA wording's name for goals
 *   D5's "Better now"), offered while one is listed (WHEN.hasSore). The
 *   guides change nothing: the person taps.
 *
 * 09 Dec 2026 v11
 *
 * v11 - N4d HOW-TO GUIDES, Your week (goals C4 and C5, approved 19 Nov;
 *   ids C5 and C6 are the next free C). Both the Plan's (Free reaches
 *   neither: Follow a fitness trend and Classes moved to the Plan in P-46
 *   S4, so goals C5's "both" is the Plan's only; Free sees it under Part of
 *   the Plan). C5 I want to follow a fitness trend: walked from Home's Get
 *   stronger or Keep moving to the trends that door lists (the guide starts
 *   nothing); the talk test in the sessions' own words (EFFORT); set days
 *   in Your week said in Not quite. Offered only while Home shows one of
 *   those doors (WHEN.trendDoor). C6 I want to join a class: Library ›
 *   Classes, a class's page, How long? (Full or Shorter) and Start, which
 *   the person taps.
 *
 * v10 - N4c HOW-TO GUIDES, Your own exercises (goals B6 and B7, approved
 *   19 Nov; ids B6 and B7 are the next free B). B6 I want to save a session
 *   I liked (the Plan): Keep to repeat on the finish said in the overview
 *   (a finish can't be walked to from Home), walked to Library › Saved
 *   sessions, where kept sessions start again and Build a session is.
 *   B7 I just want to log what I did (both tiers): Log what I did, from
 *   the Library on the Plan and from Home's Or something else on Free, to
 *   Save activity, which the person taps (the guide saves nothing). Make it
 *   up as I go is the Plan's, said in Not quite.
 *
 * v9 - PHYSIO-JOURNEY (Graeme, 8 Dec: his wife adds her physio plan and
 *   should find her own way; "I want it to be perfect"; ahead of the queue,
 *   taking N4c's B3 and B4, N4d's C2 and C3 and N4i's G3 from the goals doc
 *   with one new guide). Walked first in a real browser with a physio's real
 *   shape of plan. New, all the Plan's: B3 a few minutes while the kettle
 *   boils (On Home, Little and often); B4 add or change one exercise; B5
 *   I've got a physio plan, how do I use it with Alongside? (read, with
 *   ways to fit it in; Guide me walks B1, adding it); C3 move today's session (Change today);
 *   C4 change my week; G1 share my plan with my physio. B1's sixth step
 *   said "Untick anything you don't want", but a physio's plan mostly asks
 *   Which is it?, and an unanswered one isn't added: it now says so.
 *
 * v8 - N4b HOW-TO GUIDES, Getting going (goals A4 to A6, approved 19 Nov;
 *   ids take the next free A: A5, A6, A7, so nothing built is renamed).
 *   A5 I don't like this exercise: Swap and Skip this one (Less often, Not
 *   again, Leave it) said in the overview, walked to Settings › Sessions ›
 *   Exercises you asked to change, where each can be undone. A6 Free and the
 *   Plan: walked to the table in Settings › Your plan, the one table every
 *   page renders from (tier-table.js); its own words, nothing restated. A7
 *   Where do I find…?: rings the bottom bar, one line each (and the Library,
 *   on the Plan's Home); nothing is tapped. All three on both tiers.
 *
 * v7 - N4a HOW-TO GUIDES, Settings (Graeme's "yes, before testers" list, item
 *   N4; titles approved 19 Nov, Product/alongside_howto_goals_and_onboarding_
 *   15nov2026_v2.md, group H). Six guides walked in Settings, both tiers:
 *   H1 text bigger or the app calmer (Display › Text size), H2 the coach's
 *   voice, H3 your kit (Sessions › Equipment), H4 how much sessions change,
 *   H5 a new phone (Download your data, Restore from a file), H6 delete my
 *   health answers or everything. H7 what happens to my information (How
 *   your data is kept). Nothing destructive is tapped by a guide: Download,
 *   Restore, Delete and Reset are pointed at and the person taps them.
 *   Every word is the screen's own label or says what the screen says.
 *   MHRA-WORDING (29 Nov 2026): W12. "rehab" and "clinic" are no longer search words.
 *
 * v5 - P-46 S7 CLOSE. A4 (both tiers, read only): I want to change a move
 *   while I'm doing it. Swap, Do this one later, What's left, Skip this one,
 *   More about this move, If it hurts: the one-screen player (S5). D1 on
 *   Free: Something gentler for a day that isn't up to a full session.
 *
 * 24 Nov 2026 v4
 *
 * v4 - P-46 S4 FREE HOME. Free's way in to today's session is the Today
 *   card's **Check in** (same marker, not-sure). I'd rather choose myself
 *   says what Free Home offers now (Something gentler, Ready-made sessions);
 *   D1's Free line about My programme went with Free's programme.
 *
 * 16 Nov 2026 v3
 *
 * v1 - P-25 HOW-TO GUIDES (spec BNH-Files Product/alongside_howto_guides_
 *   12nov2026_v3.md; the seven P1 guides' words approved by Graeme 12 Nov,
 *   Product/alongside_howto_p1_guides_12nov2026_v2.md; mock-up v2 approved
 *   12 Nov: "Perfect"). The guide text, written once, here, as the app's
 *   other content is. Precached, so it works offline and matches the app in
 *   your hand. Drawn through esc(); **bold** is the app's own label.
 *
 * A guide: { id, cat, title, outcome, tiers, on, keywords, ways, notQuite,
 *   end }. A way is one route through it (the Plan's and Free's, or "set it
 *   up" and "change it"): { when, parts: [{ name, steps, done }] }; the
 *   first way whose `when` holds for this person is the one shown and walked.
 *
 * A step: { screen, target, say, label, tap, optional, then, alts }.
 *   screen   the route it happens on ("any": wherever the person is).
 *   target   the data-guide-target marker on the real control (or
 *            "nav:progress" for the bottom bar), or a list: any of them.
 *   label    the control's own name, as on screen; tools/verify-guides.mjs
 *            checks it is that control's name. "{day}" matches a day name.
 *   tap      false: nothing to tap; the box shows Next (read, or type).
 *   optional true: shown only if the control is there (I have read this.
 *            is asked the first time only); skipped otherwise.
 *   then     after the target is tapped, a second ring on the same screen
 *            (Pick up to 3, then Continue), as mock-up v2.
 *   alts     one of these, whichever control is on screen.
 *
 * v2 (15 Nov, Graeme on the live app: "Where's this?", A1 on a Home whose day
 *   was set in Your week, where there is no Let me choose for you). A1's
 *   first step is whatever Home leads with today: Let me choose for you,
 *   Today, from your week, or Start your list; its last two steps are Today's
 *   plan's or the safety note's, whichever opens. A1 is offered only when Home
 *   leads with one of those (WHEN.homeStarts); otherwise its overview says
 *   what to do instead.
 *
 * v3 (16 Nov, P-36): My exercises opens on its list, with Start, before the
 *   safety note: A1, A2 and C2 say "This is your list. Tap Start." (asked
 *   only if the list is there).
 *
 * Nothing here is health advice: the guides say how to use the app.
 * Rule-based; no AI. Nothing about using a guide is stored or sent.
 */
import { store } from "../store.js";
import { IMPACT_SHOWN } from "./impact-shown.js";
import { isPremium } from "../auth.js";
import { todayState, myMoveHome } from "../views/plan-home.js";
import { bodyAreasOf } from "./conditions.js";
import { moodPairs, MOOD_PAIRS_MIN, windowRange } from "./progress-report.js";

export const HELP_EMAIL = "hello@buildnewhabits.co.uk";

export const CATEGORIES = Object.freeze([
  { id: "start",    name: "Getting started",               kind: "teal",   icon: "arc" },
  { id: "plans",    name: "Your exercises and plans",      kind: "amber",  icon: "list" },
  { id: "week",     name: "Your week",                     kind: "blue",   icon: "week" },
  { id: "life",     name: "When life gets in the way",     kind: "green",  icon: "rest" },
  { id: "feel",     name: "How you feel",                  kind: "green",  icon: "breath" },
  { id: "progress", name: "Your progress and your arc",    kind: "violet", icon: "arc" },
  { id: "account",  name: "Account, privacy and the Plan", kind: "slate",  icon: "keep" },
]);

// The conditions a way can need. Read from the store, never guessed.
const hasWeek = () => !!store.get("weekShape");
const hasArc  = () => !!(store.get("arc") || {}).active;
const hasDone = () => { try { return store.completedSessions(store.get("activityLog") || []).length > 0; } catch { return false; } };
export const WHEN = Object.freeze({
  plan:    () => isPremium(),
  free:    () => !isPremium(),
  always:  () => true,
  noWeek:  () => !hasWeek(),
  hasWeek: () => hasWeek(),
  noArc:   () => !hasArc(),
  // Today's day from your week leads Home.
  weekLeads: () => isPremium() && (() => { try { return todayState(null) === "week"; } catch { return false; } })(),
  // The Plan's Home leads with something to start: the coach, or today's day from your week.
  homeStarts: () => isPremium() && (() => { try { return ["coach", "week"].includes(todayState(null)); } catch { return false; } })(),
  hasArc:  () => hasArc(),
  // v9. My exercises has a named list (On Home is per list).
  hasLists: () => isPremium() && (store.get("prescribedExercises") || []).some(e => e && e.group),
  // v9. The Plan with a week set (Change today is on Home only then).
  planWeek: () => isPremium() && hasWeek(),
  // P-39 S6. Start your Plan still on the Plan's Home, or closed.
  startOpen:   () => isPremium() && !(store.get("myMove") || {}).startClosed,
  startClosed: () => isPremium() && !!(store.get("myMove") || {}).startClosed,
  // v11. The Plan's Home shows Get stronger or Keep moving today (not a hard day's Home).
  trendDoor: () => isPremium() && (() => { try { return myMoveHome().doors.some(d => d === "stronger" || d === "moving"); } catch { return false; } })(),
  // v12. The Plan's Home shows Stretch today (D3).
  stretchDoor: () => isPremium() && (() => { try { return myMoveHome().doors.includes("stretch"); } catch { return false; } })(),
  // v12. A sore area is listed (D6): body areas only, not an everyday state.
  hasSore: () => bodyAreasOf(store.get("conditions") || []).length > 0,
  // v13. The Plan's Home shows Move to feel better today (E2).
  feelDoor: () => isPremium() && (() => { try { return myMoveHome().doors.includes("feel"); } catch { return false; } })(),
  // v13. Free, not yet checked in today: Home shows Check in (E1, E2).
  freeNew: () => !isPremium() && !store.checkedInToday(),
  // v15. The Plan's Progress shows Before and after (F10): the pairs and window Progress itself uses.
  moodStory: () => isPremium() && (() => { try { return moodPairs(store.completedSessions(store.get("activityLog")), store.get("checkinHistory") || {}, { range: windowRange("30") }).length >= MOOD_PAIRS_MIN; } catch { return false; } })(),
  // v16. A finished session, so Progress shows its tabs (G2); the same count Progress uses.
  doneFree: () => !isPremium() && hasDone(),
  donePlan: () => isPremium() && hasDone(),
});

// P-39. Making my Move's own screens, for A3 however it is reached.
const A3_STEPS = [
  { screen: "my-move", target: "mm-start", label: "Start", optional: true, say: "Tap **Start**." },
  { screen: "my-move", target: "mm-next", label: "Next", say: "Tick what you want Alongside for. Then tap **Next**." },
  { screen: "my-move", target: "mm-next", label: "Next", say: "Choose how much choice you want on a good day. Then tap **Next**." },
  { screen: "my-move", target: "mm-done", label: "That's mine", say: "Choose up to two things for a hard day. Then tap **That's mine**." },
];

// v10. Log what I did's own screen, for B7 on both tiers. What you did is
// asked only while nothing is chosen (Change brings the list back).
const LOG_STEPS = [
  { screen: "activity-log", target: "log-pick", label: "*", optional: true, say: "Tap what you did." },
  { screen: "activity-log", target: "log-save", label: "Save activity", tap: false, say: "Set **How long?** and **How did it feel?** Then tap **Save activity**." },
];

// Asked once a day: already answered today, they are skipped (the guide moves
// on when the next step's screen opens).
const A1_CHECKIN = [
  { screen: "checkin", target: "energy", label: "Okay", say: "How’s your energy? Tap the word closest to it. **Okay** is fine." },
  { screen: "checkin", target: "mood", label: "Okay", say: "And your mood? Tap the closest word." },
  { screen: "checkin", target: "sore", label: "Nothing today", say: "If nothing is sore, tap **Nothing today**. If something is, tap where." },
];

// v13. Get stronger or Keep moving, to Build it for me, for E1 and E4.
const BUILD_STEPS = [
  { screen: "today", alts: [
    { target: "door-stronger", label: "Get stronger", say: "Tap **Get stronger**." },
    { target: "door-moving", label: "Keep moving", say: "Tap **Keep moving**." },
  ] },
  { screen: "path", target: "path-where", label: "Home", say: "Tap where you are, for example **Home**." },
  { screen: "path", target: "path-part", label: "Whole body", say: "Tap a part of you, for example **Whole body**." },
  { screen: "path", target: "path-build-me", label: "Build it for me", say: "Under **How would you like it?**, tap **Build it for me**." },
];

export const GUIDES = Object.freeze([
  {
    id: "A1", cat: "start", tiers: ["free", "plan"],
    title: "I’ve just opened the app. What do I do?",
    outcome: "You’ll end up doing one session, chosen for how you are today. Three quick questions, then one tap.",
    on: ["today", "checkin"],
    keywords: ["start", "begin", "new", "first", "what now", "lost", "how"],
    ways: [
      { when: "homeStarts", parts: [{ steps: [
        { screen: "today", alts: [
          { target: "coach-row", label: "Let me choose for you", say: "Tap **Let me choose for you**." },
          { target: "start-list", label: "Start your list", say: "Today is your own list, from your week. Tap **Start your list**." },
          { target: "week-row", label: "Today, from your week", say: "Today is set in your week. Tap **Today, from your week**." },
        ] },
        ...A1_CHECKIN,
        { screen: "prescribed-session", target: "list-start", label: ["Start", "Carry on"], optional: true, say: "This is your list. Tap **Start**." },
        { screen: ["coach-proposal", "prescribed-session"], optional: true, alts: [
          { target: "ack", label: "I have read this.", say: "This is today’s plan. The first time, tick **I have read this.**" },
          { target: "gate-ack", label: "I have read this.", say: "The first time, read **Before you start**, then tick **I have read this.**" },
        ] },
        { screen: ["coach-proposal", "prescribed-session", "path"], alts: [
          { target: "start", label: "Start", say: "Tap **Start**." },
          { target: "gate-start", label: "Start the session", say: "Tap **Start the session**." },
          { target: "path-start", label: "Start", say: "This is the coach’s choice for today. Tap **Start**." },
        ] },
      ] }] },
      { when: "free", parts: [{ steps: [
        { screen: "today", target: "not-sure", label: "Check in", say: "Under **How are you today?**, tap **Check in**." },
        ...A1_CHECKIN,
        { screen: "coach-proposal", target: "ack", label: "I have read this.", optional: true, say: "The first time, tick **I have read this.**" },
        { screen: "coach-proposal", target: "start", label: "Start", say: "Tap **Start**." },
      ] }] },
    ],
    noWay: "Home already shows what’s set for today. Tap it, or choose one of the four ways in under **Or something else today**.",
    end: "Your session has started.",
    notQuite: [
      { q: "I don’t want to answer questions today", tiers: ["plan"], answer: "On the first question, tap **Not today**. Today’s plan opens straight away, with **Check in now** if you change your mind." },
      { q: "I’d rather choose myself", answer: "If Home says **Let me choose for you**: tap **‹ Back**, then **Get stronger**, **Keep moving**, **Stretch** or **Move to feel better**. If Home says **How are you today?**: tap **Something gentler** or **Ready-made sessions**." },
      { q: "Something’s sore", answer: "Tap where in the questions. If something hurts — sharp, or building as you go — stop that one. Aching afterwards is normal." },
      { q: "I’ve only got a few minutes", answer: "On today’s plan, tap the length, for example **30 min**, and choose a shorter one." },
    ],
  },
  {
    // P-39 S5. Making my Move, from Start your Plan or Change what Alongside is for.
    id: "A3", cat: "start", tiers: ["plan"],
    title: "Make Home show only what I want",
    outcome: "Home shows what you want Alongside for, and what you chose for hard days. About a minute.",
    on: ["today", "settings", "my-move"],
    keywords: ["make it mine", "my move", "home", "simple", "hard day", "less", "choose", "personalise", "personalize", "too much", "change what alongside is for"],
    // S6: from Start your Plan while it shows; after it is closed, from Settings › Your plan (Home keeps no standing link).
    ways: [{ when: "startOpen", parts: [{ steps: [
      { screen: "today", target: "mm-open", label: "Making my Move", say: "Under **Start your Plan**, tap **Making my Move**." },
      ...A3_STEPS,
    ] }] }, { when: "startClosed", parts: [{ steps: [
      { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
      { screen: "settings", target: "settings-plan", label: "Your plan", say: "Tap **Your plan**." },
      { screen: "settings", target: "mm-settings", label: "Making my Move", say: "Tap **Making my Move**." },
      ...A3_STEPS,
    ] }] }],
    noWay: "This is part of the Plan.",
    end: "Home now shows what you chose.",
    notQuite: [
      { q: "I'm not sure what I want", answer: "On the first screen, tap **Not sure? Keep it simple**. Home will just say what to do each day." },
      { q: "It's a hard day today", answer: "Your check-in sees it: answer **Low** for energy or **Struggling** for mood, and Home shows what you chose for days like this. Or, with a week set, tap **Change today**, then **It's a hard day**. **Show my usual Home** puts it back." },
      { q: "I want to change it later", answer: "**Settings › Your plan › Making my Move**. Home also asks every twelve weeks of your arc." },
    ],
  },
  {
    id: "A2", cat: "start", tiers: ["plan"],
    title: "Start what I planned for today",
    outcome: "If today is in your week, it’s waiting at the top of Home. One tap to start.",
    on: ["today"],
    keywords: ["start", "today", "session", "go", "my list", "week"],
    ways: [{ when: "weekLeads", parts: [{ steps: [
      { screen: "today", target: "week-row", tap: false, say: "Today’s plan from your week is at the top, under **Today, from your week**." },
      { screen: "today", alts: [
        { target: "start-list", label: "Start your list", say: "It’s your own exercises: tap **Start your list**." },
        { target: "week-row", label: "Today, from your week", say: "It’s a session: tap its row." },
      ] },
      { screen: "prescribed-session", target: "list-start", label: ["Start", "Carry on"], optional: true, say: "This is your list. Tap **Start**." },
      { screen: ["prescribed-session", "coach-proposal"], target: ["gate-ack", "ack"], label: "I have read this.", optional: true, say: "The first time, read **Before you start**, then tick **I have read this.**" },
      { screen: ["prescribed-session", "coach-proposal"], target: ["gate-start", "start"], label: ["Start the session", "Start"], say: "Tap **Start the session**, or **Start**." },
    ] }] }],
    noWay: "Nothing is set for today. Home shows **Let me choose for you** instead (the guide above, “I’ve just opened the app”), or put sessions on set days first.",
    end: "Your session has started.",
    notQuite: [
      { q: "There’s nothing for today", guide: "C1" },
      { q: "I want something else today", answer: "Under **Or something else today**, choose **Get stronger**, **Keep moving**, **Stretch** or **Move to feel better**. Or tap **Change today**." },
      { q: "Not now after all", answer: "**Not now** takes you back to Home, and your list stays there." },
    ],
  },
  {
    id: "B1", cat: "plans", tiers: ["plan"],
    title: "I want the coach to know my physio plan",
    outcome: "Paste your plan in and it becomes your own exercises in the app, grouped the way your plan groups them. Five taps. They’re played as written: the coach doesn’t change them. On a sore day it says which ones load the sore area, and you choose.",
    on: ["prescribed", "plan-import", "your-week"],
    keywords: ["physio", "pt", "trainer", "sheet", "paste", "import", "programme", "routine", "my exercises", "add", "coach", "know"],
    ways: [{ when: "always", parts: [{ steps: [
      { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
      { screen: "library", target: "my-exercises", label: "My exercises", say: "Tap **My exercises**." },
      { screen: "prescribed", target: "add-plan", label: "Add a plan you already have", say: "Tap **Add a plan you already have**." },
      { screen: "plan-import", target: "plan-text", label: "Your plan", tap: false, say: "Paste your plan into the box called **Your plan**. One exercise to a line works best. Put each list or session’s name on its own line." },
      { screen: "plan-import", target: "read-plan", label: "Read my plan", say: "Tap **Read my plan**." },
      { screen: "plan-import", target: "add-ticked", label: "Add the ticked ones to My exercises", say: "Check the list: only ticked ones are added. Where it asks **Which is it?**, choose the one that looks like yours, or **None of these: keep it as I wrote it**. Tick any you want that aren’t ticked. Then tap **Add the ticked ones to My exercises**." },
      { screen: "plan-import", target: "into-week", label: ["Choose their days", "Put them into your week"], say: "If your plan said which days, they’re chosen already: check them and tap **Put them in my week**. If not, tap **Choose their days** and tap the days for each. A day can have more than one. With one list, it says **Put them into your week** (the guide “I want my sessions on set days”)." },
    ] }] }],
    end: "Your exercises are in My exercises.",
    notQuite: [
      { q: "It says I couldn’t read much of this", answer: "Tap **Get the template**, send it to whoever wrote your plan, and paste back what they fill in." },
      { q: "It got an exercise wrong", answer: "Where it asks **Which is it?**, choose the right one, or untick it." },
      { q: "Some of my exercises weren’t added", answer: "Only ticked ones are added. Paste your plan again and tick them, or choose under **Which is it?**. A list with the same name is replaced, so nothing doubles up." },
      { q: "How do I fit it into my days?", guide: "B5" },
      { q: "I do one of these every day", answer: "On **Which days?**, tap **Every day** for that list. It goes with whatever else is on the day. Later, do it in **Your week**: tap a day, add the list under **Add to this day**, then tap **Every day**." },
      { q: "I see See the Plan instead", answer: "Adding a plan is part of the Plan." },
    ],
  },
  {
    // P-44 S5. The physio link, Stage 1.
    id: "B2", cat: "plans", tiers: ["plan"],
    title: "I want my physio or trainer to change my exercises",
    outcome: "Send them a link. They change your exercises in their browser, with no account, and send a link back. You see each change and choose what to keep. Your old list is kept for 30 days.",
    on: ["progress", "plan-share", "plan-link-send", "plan-link-back", "prescribed"],
    keywords: ["physio", "pt", "trainer", "send", "link", "change", "edit", "update", "review", "qr", "share", "back"],
    ways: [{ when: "always", parts: [{ steps: [
      { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress** at the bottom." },
      { screen: "progress", target: "share-plan", label: "Share your plan", say: "Tap **Share your plan**." },
      { screen: "plan-share", target: "send-link", label: "Send a link to change", say: "Tap **Send a link to change**." },
      { screen: "plan-link-send", target: ["send-share", "send-copy"], label: ["Share the link…", "Copy link"], say: "Choose which lists go. Then tap **Share the link…**, or **Copy link** and paste it in a message. If you're with them, tap **Show a QR code** for them to scan." },
    ] }] }],
    noWay: "This is part of the Plan.",
    end: "When they send a link back, tap it, or paste it into **My exercises › Add a plan you already have**.",
    notQuite: [
      { q: "Their link opened in Safari, not the app", answer: "On an iPhone, the app on your Home Screen keeps its own data. Tap **Copy this link**, open Alongside: Move from your Home Screen, and paste it into **My exercises › Add a plan you already have**." },
      { q: "It says the link is not complete", answer: "Messages sometimes cut long links short. Ask them to use **Copy the link** or **Email it** on their page." },
      { q: "I used their changes and want my old list back", answer: "In **My exercises**, tap **Put back my old list**. It is kept for 30 days." },
      { q: "Can they see my notes?", answer: "Only if you tick **Your notes** before you send. Anyone with the link can read what is in it." },
      { q: "Can their changes come straight to my phone?", answer: "When it is switched on, tick **Send their changes straight to this phone** before you send. Home tells you when changes arrive, and you still choose what to keep. To end it, go back to **Send a link to change** and tap **Stop this live link**." },
      { q: "Can they suggest what I work towards?", answer: "Yes. To show them your arc, tick **Your arc** before you send (it’s off unless you do). If they suggest one, you see it after their changes: **Take it** starts it fresh, from week 1; **Change it first** lets you go through it; **Leave it** keeps yours." },
    ],
  },
  {
    // v9. PHYSIO-JOURNEY: ways to fit a physio's plan in; Guide me walks the first of them, adding it (B1).
    id: "B5", cat: "plans", tiers: ["plan"], readOnly: true, walk: "B1",
    title: "I’ve got a physio plan. How do I use it with Alongside?",
    outcome: "Your physio’s exercises become your own lists in My exercises, played as written. Then choose how they fit your days.",
    on: ["prescribed", "plan-import"],
    keywords: ["physio", "physiotherapist", "exercises", "plan", "sheet", "use", "fit", "every day", "daily", "routine", "how"],
    read: [
      { say: "First, add it: **Library › My exercises › Add a plan you already have** (the guide “I want the coach to know my physio plan”). Put **Morning** or **Evening** on its own line above those exercises, and they become two lists." },
      { say: "Every day: under a list in My exercises, set **On Home** to **Mornings**, **Evenings** or **Any time**. It waits on Home under **Little and often**, one tap to start." },
      { say: "On set days instead: put a list into **Your week** (the guide “I want my sessions on set days”)." },
      { say: "Your lists sit beside the coach’s sessions. Do your list, a session, or both." },
      { say: "On a sore day, check in as usual. Your list marks the ones it knows that load the sore area, and you choose." },
      { say: "A new plan from your physio: paste it in the same way. A list with the same name is replaced." },
    ],
    end: "",
    notQuite: [
      { q: "Will the coach change my exercises?", answer: "No. They’re played as written. The coach builds its own sessions and leaves your lists as they are." },
      { q: "I want my physio to change them", guide: "B2" },
      { q: "I want to show my physio what I’m doing", guide: "G1" },
      { q: "I want to change one exercise", guide: "B4" },
    ],
  },
  {
    id: "C1", cat: "week", tiers: ["plan"],
    title: "I want my sessions on set days",
    outcome: "Two parts. Part 1: choose the days you want to move. Part 2: say what each day is. On the day, it’s waiting on Home.",
    on: ["your-week", "plan-import"],
    keywords: ["days", "week", "monday", "schedule", "set", "routine", "gym", "plan"],
    ways: [
      { when: "noWeek", parts: [
        { name: "Part 1 of 2: choose your days", done: "Your days are set. Next, say what each one is.", steps: [
          { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
          { screen: "library", target: "your-week", label: "Your week", say: "Tap **Your week**." },
          { screen: "your-week", target: "build-with-me", label: "Build it with me", say: "Tap **Build it with me**." },
          { screen: "your-week", target: "days", label: "{day}", then: { target: "continue", label: "Continue", say: "Tap **Continue**. The other days are set to Rest. Rest counts." },
            say: "Tap the days you want to move, for example **Monday** and **Thursday**." },
        ] },
        { name: "Part 2 of 2: say what a day is", steps: [
          { screen: "your-week", target: "day-row", label: "{day}", say: "Tap the row for a day, for example **Mon**." },
          { screen: "your-week", target: "day-own", label: "My exercises", say: "To use your own exercises, tap **My exercises**." },
          { screen: "your-week", target: "day-which", label: "*", say: "Under **Which of My exercises**, tap the one for that day, for example **Gym A**." },
          { screen: "your-week", target: "save-day", label: "Save {day}", say: "Tap **Save {day}**, for example **Save Monday**. Do the same for your other days." },
        ] },
      ] },
      { when: "hasWeek", parts: [{ name: "Say what a day is", steps: [
        { screen: "your-week", target: "day-row", label: "{day}", say: "Tap the row for a day, for example **Mon**." },
        { screen: "your-week", target: "day-own", label: "My exercises", say: "To use your own exercises, tap **My exercises**." },
        { screen: "your-week", target: "day-which", label: "*", say: "Under **Which of My exercises**, tap the one for that day, for example **Gym A**." },
        { screen: "your-week", target: "save-day", label: "Save {day}", say: "Tap **Save {day}**, for example **Save Monday**. Do the same for your other days." },
      ] }] },
    ],
    end: "On the day, Home shows **Today, from your week**. With more than one that day, the rest are under **Also today**.",
    notQuite: [
      { q: "There is nothing in My exercises yet", guide: "B1" },
      { q: "I want the coach to build the day instead", answer: "When you say what a day is, leave it on **A session** and choose what it’s mostly for." },
      { q: "I want a routine every day as well", guide: "C2" },
    ],
  },
  {
    id: "C2", cat: "week", tiers: ["plan"],
    title: "I want to do my routine every day as well as my sessions",
    outcome: "A day can hold more than one session. Add your routine to a day, put it on every day, and Home shows it with your other sessions.",
    on: ["your-week"],
    keywords: ["daily", "routine", "morning", "evening", "every day", "as well", "little and often", "home"],
    ways: [
      { when: "noWeek", parts: [
        { name: "Part 1 of 2: choose your days", done: "Your days are set. Next, add your routine.", steps: [
          { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
          { screen: "library", target: "your-week", label: "Your week", say: "Tap **Your week**." },
          { screen: "your-week", target: "build-with-me", label: "Build it with me", say: "Tap **Build it with me**." },
          { screen: "your-week", target: "days", label: "{day}", then: { target: "continue", label: "Continue", say: "Tap **Continue**." },
            say: "Tap the days you have other sessions, for example **Monday** and **Thursday**." },
        ] },
        { name: "Part 2 of 2: add your routine", steps: [
        { screen: "your-week", target: "day-row", label: "{day}", say: "Tap the row for a day, for example **Mon**." },
        { screen: "your-week", target: "day-add", label: "*", say: "Under **Add to this day**, tap your routine, for example **+ Morning routine**." },
        { screen: "your-week", target: "day-every", label: "Every day", say: "Tap **Every day**. It goes on all seven, with whatever else is there." },
        { screen: "your-week", target: "save-day", label: "Save {day}", say: "Tap **Save {day}**, for example **Save Monday**." },
        ] },
      ] },
      { when: "hasWeek", parts: [{ name: "Add your routine", steps: [
        { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
        { screen: "library", target: "your-week", label: "Your week", say: "Tap **Your week**." },
        { screen: "your-week", target: "day-row", label: "{day}", say: "Tap the row for a day, for example **Mon**." },
        { screen: "your-week", target: "day-add", label: "*", say: "Under **Add to this day**, tap your routine, for example **+ Morning routine**." },
        { screen: "your-week", target: "day-every", label: "Every day", say: "Tap **Every day**. It goes on all seven, with whatever else is there." },
        { screen: "your-week", target: "save-day", label: "Save {day}", say: "Tap **Save {day}**, for example **Save Monday**." },
      ] }] },
    ],
    end: "Your routine is on every day, with your other sessions.",
    notQuite: [
      { q: "My routine isn’t there", guide: "B1" },
      { q: "It’s all one long list", answer: "Your plan had no part names. Add a line with the part’s name above its exercises when you paste it in." },
    ],
  },
  {
    id: "A4", cat: "start", tiers: ["free", "plan"], readOnly: true, walk: "A1",
    title: "I want to change a move while I’m doing it",
    outcome: "Each move is one screen. The ways to change it are under its name, and they don’t stop the session.",
    on: ["workout"],
    keywords: ["swap", "change", "replace", "later", "skip", "left", "move", "exercise", "session", "hurts", "how"],
    read: [
      { say: "**Swap**: choose another move instead of this one, or search for one. **Keep this one** leaves it as it was." },
      { say: "**Do this one later**: it moves to the end of this part of the session." },
      { say: "**What’s left**: the moves still to come. **Do now** plays one straight away." },
      { say: "**Skip this one**, at the bottom, goes to the next move." },
      { say: "**More about this move** opens why it’s there, what to watch out for, how to do it, and an easier or harder way." },
      { say: "If something hurts, stop that one. **If it hurts** on the same screen says what to do." },
    ],
    end: "",
    notQuite: [
      { q: "I can’t see Swap", answer: "It’s under the move’s name, beside **Do this one later** and **What’s left**." },
      { q: "Something’s sore today", answer: "Say so when you check in. Moves that work it are marked, and the worst ones are left out." },
    ],
  },
  {
    id: "D1", cat: "life", tiers: ["free", "plan"], readOnly: true, walk: "A1",
    title: "I’ve missed days. Have I ruined it?",
    outcome: "No. Alongside never counts days in a row, so there’s nothing to lose and nothing to catch up on. Start as you usually do.",
    on: ["today", "progress", "coach-proposal"],
    keywords: ["missed", "away", "holiday", "ill", "break", "behind", "ruined", "start again", "gap"],
    read: [
      { say: "Start as you usually do (the guide “I’ve just opened the app”)." },
      { say: "After a week or more away, Today’s plan asks about the last little while. Tap the closest: **Life got full**, **Finding it harder**, **Was unwell** or **Was injured**. Or tap **Rather not say — let’s just begin**. It’s optional, and asked once." },
      { say: "After **Life got full** or **Finding it harder**, it offers **Yes, ease me back in** or **No, I feel fine — carry on as before**." },
      { say: "After **Was unwell** or **Was injured**, your first session back starts gentler without asking." },
      { tiers: ["plan"], say: "**Your week** carries on as it was. Missing a day is fine: the week does not keep score. Your arc doesn’t need making up either." },
    ],
    end: "",
    notQuite: [
      { q: "I don’t feel up to a full session", answer: "On today’s plan, tap the length, for example **30 min**, and choose a shorter one." },
      { q: "I want something easy", tiers: ["free"], answer: "On Home, tap **Something gentler**: about ten minutes of easy moving." },
      { q: "Something’s sore after the break", answer: "Tap where in the questions. If something hurts — sharp, or building as you go — stop that one. Aching afterwards is normal." },
      { q: "I want to change my week", tiers: ["plan"], answer: "Home › **Library** › **Your week**, then tap a day." },
      { q: "It’s more than missed days", answer: "The **Wellbeing** tab has quieter things. **Still stuck?** on the Help page says who to talk to." },
    ],
  },
  {
    id: "E3", cat: "progress", tiers: ["plan"],
    title: "I want to work towards something",
    outcome: "Your arc is what you’re working towards, in your own words. Four questions, and the coach leans your sessions towards it. Change it or stop it whenever you like.",
    on: ["progress", "arc-setup", "stretch-arc", "today"],
    keywords: ["arc", "aim", "goal", "working towards", "change", "start again", "fresh", "set up", "purpose"],
    ways: [
      { when: "noArc", name: "Set it up", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress** at the bottom." },
        { screen: "progress", target: "arc-setup", label: "Set up your arc", say: "Under **Your arc**, tap **Set up your arc**." },
        { screen: "arc-setup", target: "aims", label: "*", say: "**What do you want to be able to do?** Tap the one closest to you. None fit? Tap **None of these — show me everything**." },
        { screen: "arc-setup", target: "continue", label: "Continue", say: "Tap **Continue**." },
        { screen: "arc-setup", target: "strands", label: "*", then: { target: "continue", label: "Continue", say: "Tap **Continue**." }, say: "**What feeds it?** Pick up to 3, then tap **Continue**." },
        { screen: "arc-setup", target: ["continue", "skip"], label: ["Continue", "Skip for now"], say: "**How would you know it was happening?** Write it in your own words and tap **Continue**, or tap **Skip for now**." },
        { screen: "arc-setup", target: "yes-mine", label: "Yes, that’s mine", say: "**Is this yours?** If it is, tap **Yes, that’s mine**. If not, tap **Start again**." },
      ] }] },
      { when: "hasArc", name: "Change it", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress**." },
        { screen: "progress", target: "change-arc", label: "Change my arc", say: "Under **Your arc**, tap **Change my arc**." },
        { screen: "stretch-arc", target: "arc-rows", label: "*", say: "Choose what to change. **Change what feeds it** or **Change how you’d know** keep the same arc and week. **Start a fresh arc** begins again from week 1. **Stop the arc** stops it." },
      ] }] },
    ],
    end: "Home shows your arc under the greeting.",
    notQuite: [
      { q: "None of the aims are mine", answer: "Tap **None of these — show me everything**." },
    ],
  },
  // N4a. Making the app work for you: Settings, both tiers.
  {
    id: "H1", cat: "account", tiers: ["free", "plan"],
    title: "Make the text bigger, or the app calmer",
    outcome: "Text size, spacing, motion and vibration are all in Settings › Display. Each change shows straight away, and you can change it back whenever you like.",
    on: ["settings"],
    keywords: ["text", "bigger", "larger", "smaller", "size", "font", "read", "spacing", "calm", "calmer", "motion", "vibration", "buzz", "colour", "dark", "light", "display"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-display", label: "Display", say: "Tap **Display**." },
        { screen: "settings", target: "text-size", label: "Text size", say: "Tap **Text size**." },
      ] }] },
    ],
    end: "Slide **Text size** until the words feel comfortable. **Line spacing** and **Letter spacing** are just below, with a preview.",
    notQuite: [
      { q: "I want less moving on the screen", answer: "Settings › **Display** › **Reduce motion**." },
      { q: "I want fewer buzzes", answer: "Settings › **Display** › **Vibration**. Off stops them all." },
      { q: "I want it lighter or darker", answer: "Settings › **Display** › **Colour scheme**." },
    ],
  },
  {
    id: "H2", cat: "account", tiers: ["free", "plan"],
    title: "I’d like the coach to speak",
    outcome: "The coach’s voice plays recorded lines in In Step and while you hold. On the Plan, it also talks you through some exercises. It’s off unless you turn it on. Off, everything is words on the screen.",
    on: ["settings"],
    keywords: ["voice", "speak", "talk", "audio", "sound", "hear", "listen", "coach", "read aloud", "out loud"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-display", label: "Display", say: "Tap **Display**." },
        { screen: "settings", target: "coach-voice", label: "Coach’s voice", tap: false, say: "Under **Sound**, turn on **Coach’s voice**. Turn it off the same way." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "I can’t hear anything", answer: "Check your phone’s volume. A walk, run or ride with Guide me asks about the voice each time, whatever this says." },
      { q: "I want a sound when a timer ends", answer: "Settings › **Display** › **Timer sound**: a soft chime when a timer ends in My exercises." },
    ],
  },
  {
    id: "H3", cat: "account", tiers: ["free", "plan"],
    title: "Tell the app what kit I’ve got",
    outcome: "The coach only suggests exercises that match what you have. Tell it what’s at home and at the gym, and whether you lift in kg or lb.",
    on: ["settings"],
    keywords: ["kit", "equipment", "gym", "home", "weights", "dumbbell", "kettlebell", "band", "bands", "mat", "kg", "lb", "pounds"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-sessions", label: "Sessions", say: "Tap **Sessions**." },
        { screen: "settings", target: "equipment", label: "Equipment", say: "Tap **Equipment**." },
      ] }] },
    ],
    end: "Tap **Edit equipment** and tick what you have. **Weights you lift, in** is just below: kg or lb.",
    notQuite: [
      { q: "I want different exercises", guide: "H4" },
      { q: "My session at home has no kit in it", answer: "Nothing is saved for home, so it’s bodyweight only. Tap **Edit equipment** and tick what’s at home." },
    ],
  },
  {
    id: "H4", cat: "account", tiers: ["free", "plan"],
    title: "I want different exercises each time, or the same",
    outcome: "You choose how much your sessions change, from mostly the same each time to something different each time. The coach builds your next sessions from it.",
    on: ["settings"],
    keywords: ["different", "same", "variety", "change", "repeat", "familiar", "new", "bored", "mix"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-sessions", label: "Sessions", say: "Tap **Sessions**." },
        { screen: "settings", target: "variety", label: "How much sessions change", say: "Tap **How much sessions change**." },
      ] }] },
    ],
    end: "Choose **Mostly the same each time**, **A bit of both** or **Something different each time**. Change it whenever you like.",
    notQuite: [
      { q: "I don’t like one exercise", answer: "During a session, tap **Swap** under the move’s name." },
      { q: "The moves don’t suit my kit", answer: "Settings › **Sessions** › **Equipment**: tick what you have." },
    ],
  },
  {
    id: "H5", cat: "account", tiers: ["free", "plan"],
    title: "I’m using a new phone",
    outcome: "Everything you tell Alongside is kept on this phone. To move it, save a file on the old phone, then open it on the new one.",
    on: ["settings"],
    keywords: ["new phone", "phone", "move", "transfer", "copy", "backup", "back up", "download", "restore", "file", "password", "data"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-data", label: "Your data", say: "Tap **Your data**." },
        { screen: "settings", target: "download", label: "Download your data", tap: false, say: "On the old phone, tap **Download your data**. You can add a password. Save the file somewhere you can reach from the new phone." },
        { screen: "settings", target: "restore", label: "Restore from a file", tap: false, say: "On the new phone, come here and tap **Restore from a file**. It replaces what is on that phone." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "It asks for a password", answer: "It’s the one you chose when you saved the file. Without it, nobody can open the file." },
      { q: "I don’t have a saved file", answer: "Then there’s nothing to bring across: what you told Alongside is only on the old phone. Start again on the new one." },
    ],
  },
  {
    id: "H6", cat: "account", tiers: ["free", "plan"],
    title: "Delete my health answers, or everything",
    outcome: "You can delete your health answers and keep your sessions, or delete everything on this phone. Each asks first, and neither can be undone.",
    on: ["settings"],
    keywords: ["delete", "remove", "erase", "health", "answers", "reset", "everything", "start again", "wipe", "privacy", "journal"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-data", label: "Your data", say: "Tap **Your data**." },
        { screen: "settings", target: "delete-health", label: "Delete my health answers", tap: false, say: "**Delete my health answers** deletes check-ins, sore areas, what you told me about your body, weight, journal and notes. Your sessions and lifts stay." },
        { screen: "settings", target: "reset", label: "Reset all data", tap: false, say: "**Reset all data** deletes everything Alongside keeps on this phone. If you might want any of it back, use **Download your data** first." },
      ] }] },
    ],
    end: "Tap the one you want when you’re ready. It says what goes and asks before anything is deleted.",
    notQuite: [
      { q: "I want to keep a copy first", guide: "H5" },
      { q: "What does the app keep?", guide: "H7" },
    ],
  },
  {
    id: "H7", cat: "account", tiers: ["free", "plan"],
    title: "What happens to my information?",
    outcome: "What the app keeps, where, and what you can do about it, in plain words, in Settings › Your data.",
    on: ["settings"],
    keywords: ["information", "data", "privacy", "private", "kept", "stored", "sent", "share", "who sees", "policy", "safe"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-data", label: "Your data", say: "Tap **Your data**." },
        { screen: "settings", target: "about-data", label: "How your data is kept", say: "Tap **How your data is kept**." },
      ] }] },
    ],
    end: "The full policy is under **Privacy policy**, on the same page.",
    notQuite: [
      { q: "I want to delete it", answer: "Settings › **Your data** › **Delete my health answers**, or **Reset all data**. Each asks first." },
    ],
  },
  // N4b. Getting going, both tiers.
  {
    id: "A5", cat: "start", tiers: ["free", "plan"],
    title: "I don’t like this exercise. Can I change it?",
    outcome: "Yes. In a session, tap **Swap** under the move’s name and choose another; the coach then offers the old one less often. Or tap **Skip this one**: the next screen asks **Less often**, **Not again** or **Leave it**. You can undo either in Settings.",
    on: ["settings", "workout"],
    keywords: ["don't like", "dislike", "hate", "exercise", "move", "change", "swap", "skip", "less often", "not again", "never", "undo", "again"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "To see or undo what you’ve said, tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-sessions", label: "Sessions", say: "Tap **Sessions**." },
        { screen: "settings", target: "asked-change", label: "Exercises you asked to change", tap: false, say: "**Exercises you asked to change** lists each move you said **Less often** or **Not again** to. Open it and tap **Undo** to have one offered as usual." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "I can’t see Swap", answer: "It’s under the move’s name, beside **Do this one later** and **What’s left**." },
      { q: "I’ve already finished the session", tiers: ["plan"], answer: "At the end, under **Any you loved, or want less of?**, tap **Less often** beside it. Then choose **Less often** or **Not again**." },
      { q: "I want different exercises each time", guide: "H4" },
      { q: "It hurts, not just that I don’t like it", answer: "If something hurts — sharp, or building as you go — stop that one. Aching afterwards is normal. **If it hurts**, on the same screen, says more." },
    ],
  },
  {
    id: "A6", cat: "start", tiers: ["free", "plan"],
    title: "What’s the difference between Free and the Plan?",
    outcome: "Settings › Your plan has the two side by side, row by row, in the words every page uses. Wellbeing and everything that keeps you safe are the same on both.",
    on: ["settings", "upgrade"],
    keywords: ["free", "plan", "difference", "paid", "pay", "upgrade", "premium", "trial", "what do i get", "compare", "tier"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-plan", label: "Your plan", say: "Tap **Your plan**." },
        { screen: "settings", target: "about-plan", label: "Your plan", say: "Under **The Plan**, tap **Your plan** again." },
        { screen: "settings", target: "tier-table", label: "Free and the Plan, side by side", tap: false, say: "**Free and the Plan, side by side**: each row says what Free has, then what the Plan has." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "Which one am I on?", answer: "Settings › **Your plan** says **You are on**, then which." },
      { q: "Is Wellbeing the same?", answer: "Yes. Everything: breathing, mindful awareness, the journal, In Step, on both." },
      { q: "Is safety the same?", answer: "Yes. Everything that keeps you safe, always, on both." },
    ],
  },
  {
    id: "A7", cat: "start", tiers: ["free", "plan"],
    title: "Where do I find…?",
    outcome: "Four buttons at the bottom take you everywhere: Today, Progress, Wellbeing and Settings. This shows each one, with a line on what’s there. Nothing is tapped.",
    on: ["today", "progress", "noticing", "settings"],
    keywords: ["where", "find", "lost", "can't find", "menu", "tabs", "library", "home", "today", "progress", "wellbeing", "settings", "journal", "breathing"],
    ways: [
      { when: "plan", parts: [{ steps: [
        { screen: "today", target: "library", label: "Library", tap: false, say: "**Library**, on Home: classes, practices, the mind, your lists and your week." },
        { screen: "any", target: "nav:today", label: "Today", tap: false, say: "**Today**, at the bottom, is Home: today’s session and the ways in." },
        { screen: "any", target: "nav:progress", label: "Progress", tap: false, say: "**Progress**: what you’ve done over the days you choose, ways to share it, and your arc." },
        { screen: "any", target: "nav:noticing", label: "Wellbeing", tap: false, say: "**Wellbeing**: breathing, mindful awareness, the journal and In Step." },
        { screen: "any", target: "nav:settings", label: "Settings", tap: false, say: "**Settings**: you, your body, your sessions and kit, display and sound, your data, and your plan." },
      ] }] },
      { when: "free", parts: [{ steps: [
        { screen: "today", target: "nav:today", label: "Today", tap: false, say: "**Today**, at the bottom, is Home: check in for today’s session, something gentler, ready-made sessions, or log what you did." },
        { screen: "any", target: "nav:progress", label: "Progress", tap: false, say: "**Progress**: what you’ve done over the days you choose, and ways to share it." },
        { screen: "any", target: "nav:noticing", label: "Wellbeing", tap: false, say: "**Wellbeing**: breathing, mindful awareness, the journal and In Step." },
        { screen: "any", target: "nav:settings", label: "Settings", tap: false, say: "**Settings**: you, your body, your sessions and kit, display and sound, your data, and your plan." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "Where are these guides?", answer: "**Help**, at the top of most screens, opens **How do I…?**" },
      { q: "Where’s the difference between Free and the Plan?", guide: "A6" },
    ],
  },
  // v9. PHYSIO-JOURNEY, the Plan.
  {
    id: "B3", cat: "plans", tiers: ["plan"],
    title: "I want to do a few minutes while the kettle boils",
    outcome: "Put one of your lists on Home, for mornings, evenings or any time. It waits under Little and often, one tap to start, and Home shows when it’s done today.",
    on: ["prescribed"],
    keywords: ["kettle", "few minutes", "little and often", "every day", "daily", "morning", "evening", "home", "on home", "routine", "quick", "short"],
    ways: [
      { when: "hasLists", parts: [{ steps: [
        { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
        { screen: "library", target: "my-exercises", label: "My exercises", say: "Tap **My exercises**." },
        { screen: "prescribed", target: "on-home", label: "On Home", tap: false, say: "Under the list you want, set **On Home** to **Mornings**, **Evenings** or **Any time**." },
      ] }] },
    ],
    noWay: "Add your exercises first (the guide “I want the coach to know my physio plan”). A list needs a name to go on Home.",
    end: "On Home, it’s under **Little and often**. Tap it to start.",
    notQuite: [
      { q: "It’s not on Home", answer: "It shows at the time you chose: **Mornings**, **Evenings** or **Any time**. Check **On Home** under the list." },
      { q: "Only on some mornings", answer: "With **Mornings** or **Evenings**, choose **Take turns** or **Choose the days** just below." },
      { q: "I don’t have a list yet", guide: "B1" },
    ],
  },
  {
    id: "B4", cat: "plans", tiers: ["plan"],
    title: "I want to add or change one exercise",
    outcome: "Add one to My exercises with its name and amount. To change one, remove it and add it again with the new amount.",
    on: ["prescribed"],
    keywords: ["add", "one", "exercise", "change", "edit", "amount", "sets", "reps", "remove", "new", "extra"],
    ways: [
      { when: "plan", parts: [{ steps: [
        { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
        { screen: "library", target: "my-exercises", label: "My exercises", say: "Tap **My exercises**." },
        { screen: "prescribed", target: "add-one", label: "+ Add an exercise", say: "Tap **+ Add an exercise**." },
        { screen: "prescribed", target: "add-name", label: "Exercise name", tap: false, say: "Type its **Exercise name**, its sets, and its reps or hold time. Then tap **Add Exercise**." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "I want to change the amount", answer: "Tap **Remove** beside it, then add it again with the new amount." },
      { q: "I’ve got a whole new plan", answer: "Paste it in: **My exercises › Add a plan you already have**. A list with the same name is replaced." },
    ],
  },
  {
    id: "C3", cat: "week", tiers: ["plan"],
    title: "I need to move today’s session",
    outcome: "Change today moves or swaps just today, for this week. Your week stays as you planned it.",
    on: ["today", "change-today"],
    keywords: ["move", "today", "another day", "swap", "skip", "rest", "busy", "can't today", "change today", "catch up", "later"],
    ways: [
      { when: "planWeek", parts: [{ steps: [
        { screen: "today", target: "change-today", label: "Change today", say: "Under today, tap **Change today**." },
        { screen: "change-today", target: "ct-list", label: "*", tap: false, say: "Choose **Do it another day**, **Catch up**, **Little and often instead**, **Rest today** or **Something else**. It’s just for this week." },
      ] }] },
    ],
    noWay: "Change today is there once you have a week (the guide “I want my sessions on set days”).",
    end: "Home says what changed, with **Undo**.",
    notQuite: [
      { q: "I want to change it every week", guide: "C4" },
      { q: "Rest counts?", answer: "Yes. **Rest today** is a choice, not a miss." },
    ],
  },
  {
    id: "C4", cat: "week", tiers: ["plan"],
    title: "I want to change my week",
    outcome: "Change one day by tapping it, or start the week again with Change the week.",
    on: ["your-week"],
    keywords: ["change", "week", "days", "different days", "start again", "reschedule", "schedule", "set days"],
    ways: [
      { when: "planWeek", parts: [{ steps: [
        { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
        { screen: "library", target: "your-week", label: "Your week", say: "Tap **Your week**." },
        { screen: "your-week", target: "day-row", label: "{day}", tap: false, say: "To change one day, tap it, choose what it is, then tap **Save**." },
        { screen: "your-week", target: "yw-change", label: "Change the week", tap: false, say: "To start the whole week again, tap **Change the week**." },
      ] }] },
    ],
    noWay: "You don’t have a week yet (the guide “I want my sessions on set days”).",
    end: "",
    notQuite: [
      { q: "Just today", answer: "On Home, tap **Change today**. It changes this week only." },
    ],
  },
  {
    id: "G1", cat: "progress", tiers: ["plan"],
    title: "I want to share my plan with my physio or PT",
    outcome: "Share your plan makes one page of your arc, your week and your lists: send it, save it as a file, or copy it as text. It shows them what you’re doing.",
    on: ["progress", "plan-share"],
    keywords: ["share", "physio", "pt", "trainer", "show", "send", "pdf", "file", "copy", "plan", "email"],
    ways: [
      { when: "plan", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress** at the bottom." },
        { screen: "progress", target: "share-plan", label: "Share your plan", say: "Tap **Share your plan**." },
        { screen: "plan-share", target: "share-now", label: "Share…", tap: false, say: "**Share…** sends it from your phone. **Save as a file** keeps a copy. **Copy as text** is for a message or an email." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "I want them to change my exercises", guide: "B2" },
      { q: "It says there’s nothing to share", answer: "Add your exercises or set up your week first. Share your plan offers both." },
    ],
  },
  // v10. N4c, your own exercises.
  {
    id: "B6", cat: "plans", tiers: ["plan"],
    title: "I want to save a session I liked",
    outcome: "When a session goes well, open Keep to repeat as you finish and tap Save this session. It waits in the Library, under Saved sessions, to start again any day.",
    on: ["saved-sessions", "library"],
    keywords: ["save", "keep", "liked", "again", "repeat", "favourite", "favorite", "saved", "same session", "do it again", "enjoyed"],
    ways: [
      { when: "plan", parts: [{ steps: [
        { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
        { screen: "library", target: "saved-sessions", label: "Saved sessions", say: "Tap **Saved sessions**." },
        { screen: "saved-sessions", target: "saved-build", label: "Build a session", tap: false, say: "Sessions you keep are here, each with **Start**. **Build a session** puts one together for you to keep." },
      ] }] },
    ],
    end: "To keep one you’ve just done: as you finish, open **Keep to repeat**, then tap **Save this session**.",
    notQuite: [
      { q: "There’s no Keep to repeat", answer: "It shows after a session of exercises that isn’t kept already. Not after a walk, and not after your own list from My exercises: that list is kept there." },
      { q: "I want to change one I kept", answer: "In **Saved sessions**, tap **Edit** under it." },
      { q: "I want it on a set day", guide: "C1" },
    ],
  },
  {
    id: "B7", cat: "plans", tiers: ["free", "plan"],
    title: "I just want to log what I did",
    outcome: "Log what I did adds something you’ve already done, like a walk, a swim or a class, with how long and how it felt. It counts in Progress, and the coach uses it in what it suggests next.",
    on: ["activity-log", "library"],
    keywords: ["log", "logged", "record", "already", "did", "done", "walk", "swim", "class", "football", "sport", "add an activity", "track"],
    ways: [
      { when: "plan", parts: [{ steps: [
        { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
        { screen: "library", target: "log-what", label: "Log what I did", say: "Under **Already done something?**, tap **Log what I did**." },
        ...LOG_STEPS,
      ] }] },
      { when: "free", parts: [{ steps: [
        { screen: "today", target: "log-what", label: "Log what I did", say: "Under **Or something else**, tap **Log what I did**." },
        ...LOG_STEPS,
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "I chose the wrong one", answer: "Before you save, tap **Change** beside it." },
      { q: "What I did isn’t there", answer: "Tap **Something else**, at the end of the list. **Other class**, **Other sport** and **Other outdoor** are there too." },
      { q: "I want to log my sets as I go", tiers: ["plan"], answer: "On Home, tap **Get stronger** or **Keep moving**. Under **How would you like it?**, choose **Make it up as I go**." },
    ],
  },
  // v11. N4d, your week.
  {
    id: "C5", cat: "week", tiers: ["plan"],
    title: "I want to follow a fitness trend",
    outcome: "Choose a trend, like Zone 2, Hybrid training or reformer-style Pilates, and today’s session follows its rules. Each session says how hard it should feel by the talk test: how much you could say as you go.",
    on: ["path"],
    keywords: ["trend", "fitness trend", "zone 2", "zone", "hilit", "hiit", "hybrid", "reformer", "pilates", "snack", "cross training", "mix it up", "talk test", "follow"],
    ways: [
      { when: "trendDoor", parts: [{ steps: [
        { screen: "today", alts: [
          { target: "door-stronger", label: "Get stronger", say: "Tap **Get stronger**." },
          { target: "door-moving", label: "Keep moving", say: "Tap **Keep moving**." },
        ] },
        { screen: "path", target: "path-where", label: "Home", say: "Tap where you are, for example **Home**." },
        { screen: "path", target: "path-part", label: "Whole body", say: "Tap a part of you, for example **Whole body**." },
        { screen: "path", target: "path-trend", label: "Follow a fitness trend", say: "Under **How would you like it?**, tap **Follow a fitness trend**." },
        { screen: "path", target: "path-trends", label: "*", tap: false, say: "Each trend says what it is. Tap one to see today’s session." },
      ] }] },
    ],
    noWay: "Home doesn’t show **Get stronger** or **Keep moving** today. To give a trend days in your week: **Library › Your week**, then **Follow a fitness trend**.",
    end: "",
    notQuite: [
      { q: "I want it on set days", answer: "**Library › Your week**, then **Follow a fitness trend**. It fills the days you pick by the trend’s rules. If you already have a week, tap **Change the week** first: choosing a trend replaces your week as it is now." },
      { q: "I can’t see the one I want", answer: "Zone 2 is under **Keep moving**. Hybrid training and reformer-style Pilates are under **Get stronger**. The others are under both." },
      { q: "How hard should it feel?", answer: "Each session says, by the talk test. Easy: you could talk in full sentences the whole time. Steady: you can talk in short sentences. Hard: you can only say a few words at a time." },
    ],
  },
  {
    id: "C6", cat: "week", tiers: ["plan"],
    title: "I want to join a class",
    outcome: "Classes are follow-along sessions, start to finish. Each one says how long it is, where you’ll be and what it’s for. Pick one to see what’s in it, choose Full or Shorter, then Start.",
    on: ["classes", "library"],
    keywords: ["class", "classes", "follow along", "timetable", "group", "join"],
    ways: [
      { when: "plan", parts: [{ steps: [
        { screen: "today", target: "library", label: "Library", say: "Tap **Library**." },
        { screen: "library", target: "classes", label: "Classes", say: "Tap **Classes**." },
        { screen: "classes", target: "class-pick", label: "*", say: "Each class says how long it is and where you’ll be. Tap one to see what’s in it." },
        { screen: "classes", target: "cl-len", label: "How long?", tap: false, optional: true, say: "Under **How long?**, choose **Full** or **Shorter**." },
        { screen: "classes", target: "cl-start", label: "Start", tap: false, say: "**Before you start** says what it asks of you. When you’re ready, tap **Start** and the class’s name." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "A class I want isn’t there", answer: "Look under **Not today**. Each one there says what’s in it that’s being left out for you at the moment. That isn’t for good." },
      { q: "It says Before a class", answer: "When something is bad today, Classes asks first: **Rest today** or **Something gentler**." },
      { q: "I can’t get down to the floor", answer: "Each class says where you’ll be, like seated or standing, and says “can be done seated” where it can." },
    ],
  },
  // v12. N4e, your body. D2 and D4 are the ⚕️ ones: the scope statement,
  // the safety line and Stretch's It hurts note, word for word.
  {
    id: "D2", cat: "life", tiers: ["free", "plan"],
    title: "Something hurts, or I have an injury. How do I tell the coach?",
    outcome: "Tell the check-in where it’s sore and how bad it is today, or list it in Settings › Your body › Sore areas. Alongside is for everyday fitness. It plans round areas you tell it are sore, by leaving out movements that load them. It isn't designed around medical conditions.",
    on: ["settings", "workout"],
    keywords: ["hurt", "hurts", "pain", "sore", "ache", "injury", "injured", "niggle", "niggling", "knee", "back", "shoulder", "tell the coach", "sore area"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-body", label: "Your body", say: "Tap **Your body**." },
        { screen: "settings", target: "sore-areas", label: "Sore areas", say: "Tap **Sore areas**." },
        { screen: "settings", target: "sore-scope", label: "Alongside is for everyday fitness.", tap: false, say: "**Alongside is for everyday fitness.** It plans round areas you tell it are sore, by leaving out movements that load them. It isn't designed around medical conditions." },
        { screen: "settings", target: "sore-edit", label: "Add or change areas", tap: false, say: "Tap **Add or change areas** and choose where. Each check-in then asks how it is that day." },
      ] }] },
    ],
    end: "Or tell the check-in. When it asks **Anything sore or niggling today?**, tap where, then how bad it is today.",
    notQuite: [
      { q: "When should I see someone?", answer: "If you have a medical condition, or anything is persisting, getting worse or hurting, stop and speak to a GP, physio or other medical professional. For something sudden or severe, call NHS 111, or 999 in an emergency." },
      { q: "It hurts during a session", answer: "If something hurts — sharp, or building as you go — stop that one. Aching afterwards is normal. **If it hurts**, on the same screen, says more." },
      { q: "It hurts when I stretch", tiers: ["plan"], answer: "Tap **It hurts, rather than feels stiff**, below the routines. It sends you to the check-in, never to a stretch. If something hurts — sharp, or building as you go — stop that one. Aching afterwards is normal." },
      { q: "It’s better now", guide: "D6" },
    ],
  },
  {
    id: "D3", cat: "life", tiers: ["plan"],
    title: "I feel stiff or tight. Help me stretch it",
    outcome: "Stretch asks where, and how it feels today. Very stiff starts each routine gently, with shorter holds. Routines that work the spot you pick come first.",
    on: ["path"],
    keywords: ["stiff", "stiffness", "tight", "tightness", "stretch", "stretching", "loosen", "mobility", "flexible", "hamstrings", "hips", "neck"],
    ways: [
      { when: "stretchDoor", parts: [{ steps: [
        { screen: "today", target: "door-stretch", label: "Stretch", say: "Tap **Stretch**." },
        { screen: "path", target: "stretch-area", label: "Whole body", say: "Tap where you want to stretch, for example **Whole body**." },
        { screen: "path", target: "stretch-stiff", label: "How does it feel today?", tap: false, say: "Under **How does it feel today?**, choose the closest. **Very stiff**: each of these starts with two minutes of gentle movement, and the holds are shorter." },
        { screen: "path", target: "stretch-spots", label: "Anywhere in particular?", tap: false, optional: true, say: "Under **Anywhere in particular?**, pick any. The routines that work them say so, and come first." },
        { screen: "path", target: "stretch-routines", label: "*", tap: false, say: "Tap a routine to see it, then **Start**." },
      ] }] },
    ],
    noWay: "Home doesn’t show **Stretch** today. What Home shows comes from Settings › **Your plan** › **Making my Move**.",
    end: "As you finish, it asks how that stretch felt. Answer **Good**, and **Put this on Home** keeps it under Little and often.",
    notQuite: [
      { q: "It hurts, rather than feels stiff", guide: "D2" },
      { q: "I can’t get down to the floor", answer: "Under **Can you get down to the floor today?**, choose **Not today**. The routines shown are then standing or seated." },
      { q: "I want a whole session", answer: "Under **Or a whole session**: **Yoga & Pilates**, or **A mobility session**." },
    ],
  },
  {
    id: "D4", cat: "life", tiers: ["free", "plan"], readOnly: true, walk: "A1",
    title: "I’m coming back after time off, an illness or an injury",
    outcome: "Start as you usually do. After a week or more away, Today’s plan asks about the last little while, and your first session back can start gentler.",
    on: ["coach-proposal"],
    keywords: ["coming back", "back", "return", "time off", "illness", "ill", "unwell", "injury", "injured", "after", "break", "gentle", "ease"],
    read: [
      { say: "Start as you usually do (the guide “I’ve just opened the app”)." },
      { say: "After a week or more away, Today’s plan asks about the last little while. Tap **Was unwell** or **Was injured**, or whichever is closest. It’s optional, and asked once." },
      { say: "After **Was unwell** or **Was injured**, your first session back starts gentler without asking." },
      { say: "If somewhere is still sore, tell the check-in where. It plans round areas you tell it are sore, by leaving out movements that load them." },
      { tiers: ["plan"], say: "Your arc doesn’t need making up." },
      { say: "If you have a medical condition, or anything is persisting, getting worse or hurting, stop and speak to a GP, physio or other medical professional." },
    ],
    end: "",
    notQuite: [
      { q: "Something’s still sore", answer: "Tap where in the check-in. If something hurts — sharp, or building as you go — stop that one. Aching afterwards is normal." },
      { q: "I want to tell it about a sore area", guide: "D2" },
      { q: "It was only a few missed days", guide: "D1" },
    ],
  },
  {
    id: "D5", cat: "life", tiers: ["free", "plan"],
    title: "I can’t get down to the floor",
    outcome: "Tell the app once, in Settings › Your body, and the coach builds your sessions around it.",
    on: ["settings", "classes"],
    keywords: ["floor", "get down", "kneel", "kneeling", "lie down", "mat", "chair", "seated", "sitting", "standing", "can't get up"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-body", label: "Your body", say: "Tap **Your body**." },
        { screen: "settings", target: "body-can-do", label: "What your body can do", say: "Tap **What your body can do**." },
        { screen: "settings", target: "floor-q", label: "Can you get down to the floor and back up on your own?", tap: false, say: "Under **Can you get down to the floor and back up on your own?**, choose what’s true for you. If the floor is not somewhere you want to be, the coach builds around it." },
      ] }] },
    ],
    end: "",
    notQuite: [
      { q: "Only today", tiers: ["plan"], answer: "In Stretch, under **Can you get down to the floor today?**, choose **Not today**. The routines shown are then standing or seated." },
      { q: "In a class", tiers: ["plan"], answer: "Each class says where you’ll be, like seated or standing, and says “can be done seated” where it can." },
      { q: "It asks about my health answers first", answer: "What your body can do is a health answer, so it asks for your yes first. Then the question opens." },
    ],
  },
  {
    id: "D6", cat: "life", tiers: ["free", "plan"],
    title: "I’ve told the app about a sore area that’s better now",
    outcome: "In Settings › Your body › Sore areas, tap I don’t need this one now beside it. It moves to Better now, and the coach stops planning around it.",
    on: ["settings"],
    keywords: ["better", "better now", "gone", "fine now", "sore", "sore area", "remove", "take off", "no longer", "add it back"],
    ways: [
      { when: "hasSore", parts: [{ steps: [
        { screen: "any", target: "nav:settings", label: "Settings", say: "Tap **Settings** at the bottom." },
        { screen: "settings", target: "settings-body", label: "Your body", say: "Tap **Your body**." },
        { screen: "settings", target: "sore-areas", label: "Sore areas", say: "Tap **Sore areas**." },
        { screen: "settings", target: "sore-list", label: "I don't need this one now", tap: false, say: "Beside the area, tap **I don’t need this one now**. It moves to **Better now**, and the coach stops planning around it." },
      ] }] },
    ],
    noWay: "No sore areas are listed, so there’s nothing to take off. Settings › **Your body** › **Sore areas** shows them.",
    end: "If it comes back, tap **Add it back** under **Better now**, or tell the check-in.",
    notQuite: [
      { q: "It’s sore again", answer: "Settings › **Your body** › **Sore areas**: under **Better now**, tap **Add it back**." },
      { q: "I want to add a different area", answer: "Settings › **Your body** › **Sore areas** › **Add or change areas**." },
    ],
  },
  // v13. N4f, time and energy. Each walks to the screen and stops: the person taps.
  {
    id: "E1", cat: "life", tiers: ["free", "plan"],
    title: "I’ve only got 10 minutes",
    outcome: "Tell the coach how long you’ve got, and today’s plan is built for 10 minutes. Ten minutes still counts.",
    on: ["coach-proposal", "path"],
    keywords: ["10 minutes", "ten minutes", "minutes", "short", "shorter", "quick", "quickly", "no time", "busy", "time", "length", "how long", "snack"],
    ways: [
      { when: "trendDoor", parts: [{ steps: [
        ...BUILD_STEPS,
        { screen: "path", target: "build-len", label: "10 min", tap: false, say: "Under **How long have you got?**, choose **10 min**." },
        { screen: "path", target: "path-build", label: "Build my session", say: "Tap **Build my session**." },
      ] }] },
      { when: "freeNew", parts: [{ steps: [
        { screen: "today", target: "not-sure", label: "Check in", say: "Under **How are you today?**, tap **Check in**." },
        ...A1_CHECKIN,
        { screen: "coach-proposal", target: "cp-length", label: "Length", say: "This is today’s plan. Beside **Length**, tap the minutes, for example **30 min**." },
        { screen: "coach-proposal", target: "cp-ten-min", label: "10 min", say: "Tap **10 min**." },
      ] }] },
    ],
    noWay: "On Today’s plan, tap the minutes beside **Length**, then **10 min**. Today’s plan opens from Home.",
    end: "Today’s plan is built for 10 minutes. Tap **Start** when you’re ready.",
    notQuite: [
      { q: "Even shorter", tiers: ["plan"], answer: "**Move to feel better** starts at **5 min**, under **How long have you got?**" },
      { q: "A quick burst for one thing", tiers: ["plan"], answer: "**Get stronger** or **Keep moving**, then **Follow a fitness trend** › **A 10-minute snack**. Ten minutes still counts." },
      { q: "Twenty minutes is fine", tiers: ["plan"], answer: "On Today’s plan, tap **Something different today**, then **Shorter (20 min)**." },
      { q: "Something easy", tiers: ["free"], answer: "On Home, tap **Something gentler**: about ten minutes of easy moving." },
      { q: "A few minutes, every day", tiers: ["plan"], guide: "B3" },
      { q: "I’m tired, not short of time", guide: "E2" },
    ],
  },
  {
    id: "E2", cat: "life", tiers: ["free", "plan"],
    title: "I’m tired. What can I do?",
    outcome: "Tell the check-in your energy is low, and the coach keeps today shorter and gentler. Or rest: rest counts.",
    on: ["checkin", "path"],
    keywords: ["tired", "tiredness", "exhausted", "worn out", "no energy", "low energy", "energy", "drained", "knackered", "sleepy", "fatigue", "rest", "running on empty", "gentle"],
    ways: [
      { when: "feelDoor", parts: [{ steps: [
        { screen: "today", target: "door-feel", label: "Move to feel better", say: "Tap **Move to feel better**." },
        { screen: "path", target: "feel-worn", label: "Worn out", say: "Tap **Worn out**: very gentle, short, and easy to stop." },
        { screen: "path", target: "feel-progs", label: "*", tap: false, say: "Choose how long you’ve got, from 5 minutes. Then tap one to see it, and **Start** when you’re ready." },
      ] }] },
      { when: "freeNew", parts: [{ steps: [
        { screen: "today", target: "not-sure", label: "Check in", say: "Under **How are you today?**, tap **Check in**." },
        { screen: "checkin", target: "energy", label: ["Running on empty", "Low"], say: "How’s your energy? Tap **Running on empty** or **Low**, whichever is closer." },
        A1_CHECKIN[1],
        A1_CHECKIN[2],
      ] }] },
    ],
    noWay: "Rest counts: Alongside never counts days in a row. If you’ve checked in today, Today’s plan already fits the energy you told it.",
    end: "Today’s plan is shorter than usual, with more time to settle at the end. Or rest: rest counts.",
    notQuite: [
      { q: "I’d rather rest today", answer: "Rest counts. Alongside never counts days in a row, so there’s nothing to lose." },
      { q: "Rest on a day in my week", tiers: ["plan"], answer: "On Home, tap **Change today**, then **Rest today**. It’s a choice, not a miss." },
      { q: "I’ve felt like this for weeks", answer: "If you've felt worn out for weeks, or it's getting worse, it's worth speaking to your GP." },
      { q: "I only want it shorter", answer: "On Today’s plan, tap the length, for example **30 min**, and choose a shorter one." },
      { q: "It’s more than tired", answer: "The **Wellbeing** tab has quieter things. **Still stuck?** on the Help page says who to talk to." },
    ],
  },
  {
    id: "E4", cat: "life", tiers: ["plan"],
    title: "I want an easier, or harder, day",
    outcome: "Today’s plan has Something different today. Easier is one set fewer on each main exercise; Harder is one more. It changes today only.",
    on: ["coach-proposal"],
    keywords: ["easier", "harder", "easy", "hard", "lighter", "heavier", "tougher", "more", "less", "intensity", "difficulty", "sets", "push"],
    ways: [
      { when: "trendDoor", parts: [{ steps: [
        ...BUILD_STEPS,
        { screen: "path", target: "path-build", label: "Build my session", say: "Choose how long, then tap **Build my session**." },
        { screen: "coach-proposal", target: "cp-different", label: "Something different today", say: "On Today’s plan, tap **Something different today**." },
        { screen: "coach-proposal", target: "cp-diff-this", label: ["Easier", "Harder"], say: "Under **This, but**, tap **Easier** or **Harder**." },
      ] }] },
    ],
    noWay: "Home doesn’t show **Get stronger** or **Keep moving** today. On Today’s plan, tap **Something different today**, then **Easier** or **Harder**.",
    end: "Today’s plan says what changed. Tap the other one to go back to the sets as planned.",
    notQuite: [
      { q: "Easier still", guide: "E2" },
      { q: "It says today is lighter", answer: "Tap **Keep my usual plan** for your usual plan. On a lighter day, **Harder** does the same." },
      { q: "I feel good today", answer: "When you tell the check-in your energy is **Good** or **Full of it**, a strength plan offers **One more set on each**." },
      { q: "Only short of time", guide: "E1" },
    ],
  },
  // v14. N4g, wellbeing, support first. The support lines come from
  // data/support-lines.js (help.js draws them); no number is written here.
  {
    id: "F11", cat: "feel", tiers: ["free", "plan"], readOnly: true, support: "first",
    title: "I need to talk to someone",
    outcome: "People you can talk to, at any time. Tap one to call or text.",
    on: ["noticing"],
    keywords: ["talk", "talk to someone", "someone", "speak", "support", "helpline", "help now", "crisis", "emergency", "urgent", "samaritans", "shout", "childline", "111", "999", "can't cope", "cope", "alone", "lonely", "suicide", "suicidal", "self-harm", "harm myself", "hurt myself", "unsafe", "danger"],
    readHeading: "Good to know",
    read: [
      { say: "They’re also at the foot of **Wellbeing**, and under **Still stuck?** on the Help page." },
      { say: "They’re always there. Alongside doesn’t read your check-in or your journal to decide whether to show them." },
      { say: "We can’t answer questions about your health. Your GP or a pharmacist can." },
    ],
    end: "",
    notQuite: [],
  },
  {
    id: "F2", cat: "feel", tiers: ["free", "plan"], support: "first",
    title: "I feel low",
    outcome: "If you’d like to talk to someone, they’re first, below. If you’d like something gentle, there’s one suggested from today’s check-in. Nothing here has to be done.",
    on: ["noticing"],
    keywords: ["low", "feel low", "down", "sad", "fed up", "flat", "blue", "unhappy", "mood", "low mood", "heavy going", "struggling", "rough", "depressed", "miserable", "gloomy"],
    ways: [
      { when: "feelDoor", parts: [{ steps: [
        { screen: "today", target: "door-feel", label: "Move to feel better", say: "Tap **Move to feel better**." },
        { screen: "path", target: "feel-list", label: "*", say: "If you’ve checked in today, one says **Suggested**, from what you told it. Tap it, or the one closest to how you feel." },
        { screen: "path", target: "feel-progs", label: "*", tap: false, say: "Choose how long you’ve got. Then tap one to see it, and **Start** when you’re ready." },
      ] }] },
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:noticing", label: "Wellbeing", say: "Tap **Wellbeing** at the bottom." },
        { screen: "noticing", target: "wb-suggest", label: "Start", tap: false, say: "**Suggested now** is one short practice. If you’ve checked in today, it’s chosen from that, and nothing else. Tap **Start** when you’re ready." },
        { screen: "noticing", target: "wb-journal", label: "Journal", tap: false, say: "Or tap **Journal**. Write anything. Only you can read it." },
      ] }] },
    ],
    end: "Go gently. **Did that work?** has people you can talk to, as well.",
    notQuite: [
      { q: "I’d like to talk to someone", guide: "F11" },
      { q: "I don’t feel like moving", answer: "Rest counts. Alongside never counts days in a row, so there’s nothing to lose." },
      { q: "I want to write it down", answer: "**Wellbeing** › **Journal**. Write anything. Only you can read it." },
      { q: "It’s more stress than low", guide: "F1" },
      { q: "My head’s busy", guide: "F3" },
    ],
  },
  {
    id: "F1", cat: "feel", tiers: ["free", "plan"], support: "end",
    title: "I feel stressed or wound up",
    outcome: "A few minutes of breathing or gentle movement, at your own pace. You choose how long, and you can stop at any time.",
    on: ["noticing", "breathing-session"],
    keywords: ["stress", "stressed", "wound up", "tense", "tension", "on edge", "uptight", "frazzled", "overwhelmed", "irritable", "calm", "calmer", "breathe", "breathing", "relax", "unwind"],
    ways: [
      { when: "feelDoor", parts: [{ steps: [
        { screen: "today", target: "door-feel", label: "Move to feel better", say: "Tap **Move to feel better**." },
        { screen: "path", target: "feel-calm", label: "Calmer", say: "Tap **Calmer**: rhythm and breath to take the edge off stress." },
        { screen: "path", target: "feel-progs", label: "*", tap: false, say: "Choose how long you’ve got. Then tap one to see it, and **Start** when you’re ready." },
      ] }] },
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:noticing", label: "Wellbeing", say: "Tap **Wellbeing** at the bottom." },
        { screen: "noticing", target: "wb-breathe", label: "Breathing", say: "Under **Anytime**, tap **Breathing**." },
        { screen: "breathing-session", target: "bs-type-exhale", label: "Extended exhale", say: "Tap **Extended exhale**: out for longer than in." },
        { screen: "breathing-session", target: "bs-durations", label: "*", tap: false, say: "Choose how long, from **1 min**. It starts straight away, and **Exit** stops it at any time." },
      ] }] },
    ],
    end: "Go at your own pace. You can stop at any time.",
    notQuite: [
      { q: "Breathing instead", tiers: ["plan"], answer: "Tap **Wellbeing** at the bottom, then **Breathing**. **Extended exhale** is out for longer than in; **Box breathing** is even and steady." },
      { q: "Something even and steady", answer: "On **Breathing**, tap **Box breathing**: in, hold, out, hold, four each." },
      { q: "My head’s busy", guide: "F3" },
      { q: "I need to talk to someone", guide: "F11" },
    ],
  },
  {
    id: "F3", cat: "feel", tiers: ["free", "plan"], support: "end",
    title: "I feel anxious, or my head’s busy",
    outcome: "Slow, steady things to settle you: moving, breathing, or just noticing. You choose how long, and you can stop at any time.",
    on: ["noticing"],
    keywords: ["anxious", "anxiety", "worried", "worry", "worrying", "nervous", "panicky", "racing", "busy head", "head's busy", "mind", "thoughts", "overthinking", "restless", "settle", "grounded", "mindful", "body scan", "switch off"],
    ways: [
      { when: "feelDoor", parts: [{ steps: [
        { screen: "today", target: "door-feel", label: "Move to feel better", say: "Tap **Move to feel better**." },
        { screen: "path", target: "feel-ground", label: "Grounded", say: "Tap **Grounded**: slow, steady movement to settle you." },
        { screen: "path", target: "feel-progs", label: "*", tap: false, say: "Choose how long you’ve got. Then tap one to see it, and **Start** when you’re ready." },
      ] }] },
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:noticing", label: "Wellbeing", say: "Tap **Wellbeing** at the bottom." },
        { screen: "noticing", target: "wb-mindful", label: "Mindful awareness", say: "Under **Anytime**, tap **Mindful awareness**." },
        { screen: "quiet-session", target: "gate-ack", label: "I have read this.", optional: true, say: "The first time, read **Before you start**, then tick **I have read this.**" },
        { screen: "quiet-session", target: "gate-start", label: "Start the session", optional: true, say: "Tap **Start the session**." },
        { screen: "quiet-session", target: "quiet-durations", label: "*", tap: false, say: "Tap **5** for **Breath Awareness**, then a **Short Body Scan**. Then tap **Begin 5-minute session**." },
      ] }] },
    ],
    end: "Go at your own pace. You can stop at any time.",
    notQuite: [
      { q: "Breathing instead", answer: "Tap **Wellbeing** at the bottom, then **Breathing**. **Box breathing** is even and steady." },
      { q: "Moving instead", tiers: ["free"], answer: "On Home, tap **Something gentler**: about ten minutes of easy moving." },
      { q: "I need to talk to someone", guide: "F11" },
    ],
  },

  // v15. N4h, wellbeing (goals F4 to F10). The app's own words; no claim about health.
  {
    id: "F4", cat: "feel", tiers: ["free", "plan"],
    title: "I want to wind down before bed",
    outcome: "Slow movement or slow breathing, at the end of the day. You choose how long, and you can stop at any time.",
    on: ["noticing", "breathing-session"],
    keywords: ["sleep", "bed", "bedtime", "night", "evening", "wind down", "unwind", "relax", "calm down", "can't sleep", "settle", "ready for sleep", "4-7-8", "slow breathing"],
    ways: [
      { when: "feelDoor", parts: [{ steps: [
        { screen: "today", target: "door-feel", label: "Move to feel better", say: "Tap **Move to feel better**." },
        { screen: "path", target: "feel-sleep", label: "Ready for sleep", say: "Tap **Ready for sleep**: slow movement to wind down before bed." },
        { screen: "path", target: "feel-progs", label: "*", tap: false, say: "Choose how long you’ve got. Then tap one to see it, and **Start** when you’re ready." },
      ] }] },
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:noticing", label: "Wellbeing", say: "Tap **Wellbeing** at the bottom." },
        { screen: "noticing", target: "wb-breathe", label: "Breathing", say: "Under **Anytime**, tap **Breathing**." },
        { screen: "breathing-session", target: "bs-type-exhale", label: "Extended exhale", say: "Tap **Extended exhale**: out for longer than in." },
        { screen: "breathing-session", target: "bs-durations", label: "*", tap: false, say: "Choose how long, from **1 min**. It starts straight away, and **Exit** stops it at any time." },
      ] }] },
    ],
    end: "Best done close to bedtime, in comfortable clothes, with the lights low.",
    notQuite: [
      { q: "A long, slow out-breath", answer: "On **Breathing**, tap **4-7-8**: a long, slow out-breath." },
      { q: "Breathing instead", tiers: ["plan"], answer: "Tap **Wellbeing** at the bottom, then **Breathing**. **Extended exhale** is out for longer than in." },
      { q: "Just a few quiet minutes", guide: "F6" },
      { q: "My head’s busy", guide: "F3" },
      { q: "I often can’t sleep", answer: "We can’t answer questions about your health. Your GP or a pharmacist can." },
    ],
  },
  {
    id: "F5", cat: "feel", tiers: ["free", "plan"],
    title: "I need a lift in the morning",
    outcome: "Something short to get you moving at the start of the day. You choose, and you can stop at any time.",
    on: ["noticing"],
    keywords: ["morning", "wake up", "waking up", "lift", "get going", "start the day", "sluggish", "groggy", "energise", "energised", "energy", "boost", "early"],
    ways: [
      { when: "feelDoor", parts: [{ steps: [
        { screen: "today", target: "door-feel", label: "Move to feel better", say: "Tap **Move to feel better**." },
        { screen: "path", target: "feel-wake", label: "Wake up", say: "Tap **Wake up**: feel energised and ready for the day." },
        { screen: "path", target: "feel-progs", label: "*", tap: false, say: "Choose how long you’ve got. Then tap one to see it, and **Start** when you’re ready." },
      ] }] },
      { when: "free", parts: [{ steps: [
        { screen: "today", target: "free-gentler", label: "Something gentler", say: "On Home, tap **Something gentler**: a short, easy session." },
        ...A1_CHECKIN,
        { screen: "coach-proposal", target: "cp-length", label: "Length", tap: false, say: "This is today’s plan. **Length** says how long. Tap **Start** when you’re ready." },
      ] }] },
    ],
    end: "Go at your own pace. You can stop at any time.",
    notQuite: [
      { q: "Only a few minutes", guide: "E1" },
      { q: "Breathing instead", answer: "Tap **Wellbeing** at the bottom, then **Breathing**. **Box breathing** is even and steady." },
      { q: "I’m tired, not slow to start", guide: "E2" },
      { q: "A few minutes, every morning", tiers: ["plan"], guide: "B3" },
    ],
  },
  {
    id: "F6", cat: "feel", tiers: ["free", "plan"],
    title: "I want to take a few quiet minutes",
    outcome: "Breathing, at any length, from 1 minute. It starts when you choose, and you can stop at any time.",
    on: ["noticing", "breathing-session"],
    keywords: ["quiet", "a few minutes", "minutes", "pause", "break", "breather", "breathe", "breathing", "still", "stillness", "peace", "time out", "reset", "mindful", "mindfulness"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:noticing", label: "Wellbeing", say: "Tap **Wellbeing** at the bottom." },
        { screen: "noticing", target: "wb-breathe", label: "Breathing", say: "Under **Anytime**, tap **Breathing**: five types, any duration." },
        { screen: "breathing-session", target: "bs-types", label: "*", say: "Tap the one you’d like. Each says what it is." },
        { screen: "breathing-session", target: "bs-durations", label: "*", tap: false, say: "Choose how long, from **1 min**. It starts straight away, and **Exit** stops it at any time." },
      ] }] },
    ],
    end: "Go at your own pace. You can stop at any time.",
    notQuite: [
      { q: "Choose one for me", answer: "On **Wellbeing**, **Suggested now** is one short practice. Tap **Start**." },
      { q: "Something guided, with a timer", answer: "On **Wellbeing**, tap **Mindful awareness**: 5, 10, 15, or 20 minutes. Guided, with a timer." },
      { q: "I’d rather move, slowly", guide: "F3" },
      { q: "I want to write it down", guide: "F7" },
    ],
  },
  {
    id: "F7", cat: "feel", tiers: ["free", "plan"],
    title: "I want to write down how I’m doing",
    outcome: "The Journal. Write anything, or answer this week’s question. Only you can read it.",
    on: ["noticing"],
    keywords: ["write", "writing", "journal", "diary", "notes", "note", "reflect", "reflection", "how I'm doing", "thoughts", "feelings", "this week's question", "question", "prompt"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:noticing", label: "Wellbeing", say: "Tap **Wellbeing** at the bottom." },
        { screen: "noticing", target: "wb-week", label: "Write about this", tap: false, say: "Under **This week**, there’s a question, if you’d like one. **Write about this** opens it." },
        { screen: "noticing", target: "wb-journal", label: "Journal", tap: false, say: "Or tap **Journal**. Write anything. Only you can read it." },
      ] }] },
    ],
    end: "What you write is under **Your reflections**, on **Wellbeing**.",
    notQuite: [
      { q: "Delete an entry", answer: "Under **Your reflections**, tap **Delete** on that entry, then **Delete it**. It can’t be undone." },
      { q: "Who can read it?", guide: "H7" },
      { q: "I don’t know what to write", answer: "Under **This week**, tap **Write about this**. One question, to start you off." },
      { q: "I feel low", guide: "F2" },
    ],
  },
  {
    id: "F8", cat: "feel", tiers: ["free", "plan"],
    title: "What is In Step?",
    outcome: "Short moments about the people around you. Each has four steps: Listen, Hold still, Choose, and Carry it, one small thing for today.",
    on: ["noticing"],
    keywords: ["in step", "instep", "people", "people around me", "others", "kindness", "listen", "hold still", "choose", "carry it", "episode", "episodes", "moments", "story"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:noticing", label: "Wellbeing", say: "Tap **Wellbeing** at the bottom." },
        { screen: "noticing", target: "wb-instep", label: "In Step", tap: false, say: "Under **Anytime**, tap **In Step** when you’re ready. The next one in order is at the top." },
      ] }] },
    ],
    end: "In Step opens one at a time, in order. There’s no wrong answer.",
    notQuite: [
      { q: "Hear it, not read it", guide: "H2" },
      { q: "I can’t hold the position", answer: "On **Hold still**, tap **Skip the hold**." },
      { q: "Why can’t I open a later one?", answer: "The next one in order, and any you’ve done, are open. Nothing later." },
    ],
  },
  {
    id: "F9", cat: "feel", tiers: ["plan"],
    title: "I want to move outside, mindfully",
    outcome: "A walk, a run or a ride, with Guide me in your headphones, or three things to notice, read before you go.",
    on: ["path"],
    keywords: ["outside", "outdoors", "walk", "mindful walk", "run", "easy run", "ride", "bike", "cycle", "indoor ride", "turbo", "headphones", "guide me", "take three", "notice", "nature", "fresh air"],
    ways: [
      { when: "trendDoor", parts: [{ steps: [
        BUILD_STEPS[0],
        { screen: "path", target: "path-where", label: "Outside", say: "Tap **Outside**." },
        { screen: "path", target: "path-activity", label: "Walk or hike", say: "Tap **Walk or hike**. Or **Run**, or **Bike ride**." },
        { screen: "path", target: "path-gway", label: "*", tap: false, say: "Tap **Guide me** and put your headphones in. Or **Take three with you**: three things to notice, read now." },
      ] }] },
    ],
    noWay: "Home doesn’t show **Get stronger** or **Keep moving** today. On a day it does, tap one, then **Outside**.",
    end: "Guide me says what will happen before it starts. On a bike ride, it’s indoors only: on the road, nothing talks to you.",
    notQuite: [
      { q: "No voice, just my music", answer: "Tap **Take three with you**: three things to notice, read now. No audio, so keep your music on if you like." },
      { q: "Just go", answer: "Tap **Just go**: your own thoughts, or your music. No voice." },
      { q: "Something still, indoors", guide: "F6" },
    ],
  },
  {
    id: "F10", cat: "feel", tiers: ["plan"],
    title: "Does moving help how I feel?",
    outcome: "Alongside can’t tell you that. It can show what you’ve told it: how you felt at the check-in, and again after each session.",
    on: ["progress"],
    keywords: ["does it help", "does moving help", "mood", "feel better", "how I feel", "before and after", "difference", "worth it", "pattern", "after moving"],
    ways: [
      { when: "moodStory", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress** at the bottom." },
        { screen: "progress", target: "pr-mood", label: "Before and after", tap: false, say: "**Before and after** shows how you felt before and after your sessions, in the last 30 days. It’s what you told it, nothing more." },
      ] }] },
    ],
    noWay: "**Before and after** shows on **Progress** from three sessions in the last 30 days where you said how you felt at the check-in, and again at the end, under **How do you feel now?**",
    end: "It’s what you told it, nothing more. There’s nothing to pass.",
    notQuite: [
      { q: "Where does after come from?", answer: "At the end of a session, **How do you feel now?** Your answer is kept with that session." },
      { q: "I feel low", guide: "F2" },
      { q: "I want to write it down", guide: "F7" },
    ],
  },
  // v16. N4i, Progress (goals G2, G4, G5; ids G2, G3, G4).
  {
    id: "G2", cat: "progress", tiers: ["free", "plan"],
    title: "Am I getting anywhere?",
    outcome: "Progress shows what you’ve done and when, as far back as you choose. There are no streaks and no scores, so a day off never counts against you.",
    on: ["progress"],
    keywords: ["getting anywhere", "progress", "how am I doing", "how far", "what have I done", "history", "look back", "year", "streak", "score", "improving", "results", "working"],
    ways: [
      { when: "donePlan", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress** at the bottom." },
        { screen: "progress", target: "pr-tabs", label: "*", tap: false, say: "Choose how far back: **Today**, or **7**, **14**, **30** or **90 days**. Each shows what you did, and when." },
        { screen: "progress", target: "pr-year", label: "Your year", tap: false, say: "**Your year** shows every session since you started." },
      ] }] },
      { when: "doneFree", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress** at the bottom." },
        { screen: "progress", target: "pr-tabs", label: "*", tap: false, say: "Choose how far back: **Today**, or **7**, **14** or **30 days**. Each shows what you did, and when." },
        { screen: "progress", target: "pr-year", label: "Your year", tap: false, say: "**Your year** shows every session since you started." },
      ] }] },
    ],
    noWay: "After your first session, **Progress** shows what you’ve done and when.",
    end: "It’s what you did, nothing more.",
    notQuite: [
      { q: "Why no streak?", answer: "A streak counts the days you didn’t. Alongside counts what you did. Rest counts." },
      { q: "How did I feel before and after?", guide: "F10" },
      ...(IMPACT_SHOWN ? [{ q: "Where do my sessions go?", answer: "**Settings** › **Your impact**: your credits, and the causes they vote across." }] : []),   // IMPACT-HIDDEN
      { q: "I want to show someone", guide: "G3" },
    ],
  },
  {
    id: "G3", cat: "progress", tiers: ["free", "plan"],
    title: "I want to show someone what I’ve done",
    outcome: "Share your progress makes a picture, a certificate, a report or text, from the days you choose. Your journal, your notes and your weight are never included.",
    on: ["progress", "progress-share"],
    keywords: ["show", "show someone", "share progress", "share what I've done", "picture", "post", "social", "story", "friends", "family", "certificate", "frame", "report", "trainer", "dietitian", "doctor", "text", "copy", "csv", "spreadsheet", "print", "ai chat"],
    ways: [
      { when: "always", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress** at the bottom." },
        { screen: "progress", target: "share-progress", label: "Share your progress", say: "Tap **Share your progress**." },
        { screen: "progress-share", target: "sh-days", label: "*", tap: false, say: "**Which days**: choose how far back." },
        { screen: "progress-share", target: "sh-format", label: "*", tap: false, say: "**What would you like to make?** **A picture**, **A certificate**, **A report** or **Text**. Then choose **What goes on it**." },
      ] }] },
    ],
    end: "Nothing leaves this phone until you choose where it goes.",
    notQuite: [
      { q: "It says nothing is logged", answer: "Try more days, under **Which days**." },
      { q: "Just today, for a trainer", answer: "On **Progress**, tap **Today**. Once something is logged today, **Download today's report** is there." },
      { q: "I want to share my plan, not what I’ve done", guide: "G1" },
    ],
  },
  {
    id: "G4", cat: "progress", tiers: ["plan"],
    title: "I’m working towards a date or an event",
    outcome: "Make it your arc: **Get ready for something I've signed up for**. The coach leans your sessions towards it. Your arc has no date, and never counts down.",
    on: ["progress", "arc-setup"],
    keywords: ["event", "date", "race", "10k", "half marathon", "marathon", "sportive", "swim", "signed up", "entered", "training for", "get ready", "countdown", "deadline"],
    ways: [
      { when: "noArc", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress** at the bottom." },
        { screen: "progress", target: "arc-setup", label: "Set up your arc", say: "Under **Your arc**, tap **Set up your arc**." },
        { screen: "arc-setup", target: "aims", label: "*", say: "Tap **Get ready for something I've signed up for**. Not there? Tap **None of these — show me everything**." },
        { screen: "arc-setup", target: "continue", label: "Continue", say: "Tap **Continue**." },
        { screen: "arc-setup", target: "strands", label: "*", then: { target: "continue", label: "Continue", say: "Tap **Continue**." }, say: "**What feeds it?** Pick up to 3, then tap **Continue**." },
        { screen: "arc-setup", target: ["continue", "skip"], label: ["Continue", "Skip for now"], say: "**How would you know it was happening?** Write it in your own words and tap **Continue**, or tap **Skip for now**." },
        { screen: "arc-setup", target: "yes-mine", label: "Yes, that’s mine", say: "**Is this yours?** If it is, tap **Yes, that’s mine**. If not, tap **Start again**." },
      ] }] },
      { when: "hasArc", parts: [{ steps: [
        { screen: "any", target: "nav:progress", label: "Progress", say: "Tap **Progress**." },
        { screen: "progress", target: "change-arc", label: "Change my arc", say: "Under **Your arc**, tap **Change my arc**." },
        { screen: "stretch-arc", target: "arc-rows", label: "Start a fresh arc", tap: false, say: "Tap **Start a fresh arc**, then **Get ready for something I've signed up for**. It starts again from week 1." },
      ] }] },
    ],
    end: "Home shows your arc under the greeting. It never counts down.",
    notQuite: [
      { q: "Where does the date go?", answer: "Alongside doesn’t count down. If you like, write it in your own words under **How would you know it was happening?**" },
      { q: "I want something to follow", guide: "C5" },
      { q: "None of the aims are mine", answer: "Tap **None of these — show me everything**." },
    ],
  },

]);

export const guideById = id => GUIDES.find(g => g.id === id) || null;

/** The tier this person is on, as the guides name it. */
export const tierNow = () => (isPremium() ? "plan" : "free");

/** Can this person do it? (A Plan guide on Free is listed, under Part of the Plan.) */
export const forTier = (g, tier = tierNow()) => g.tiers.includes(tier);

/** The way through this guide for this person now, or null. */
export function wayFor(g) {
  if (!g || g.readOnly) return null;
  return g.ways.find(w => (WHEN[w.when] || (() => false))()) || null;
}

/** Every step of a way, in order, each knowing its part. */
export function stepsOf(way) {
  if (!way) return [];
  return way.parts.flatMap((p, pi) => p.steps.map((s, si) => ({ ...s, part: pi, index: si, parts: way.parts.length, inPart: p.steps.length })));
}

/** The guides for a screen, for this person: only what they can do. D1 first after a week away. */
export function guidesFor(view, { tier = tierNow(), now = new Date() } = {}) {
  const list = GUIDES.filter(g => g.on.includes(view) && forTier(g, tier) && (g.readOnly || wayFor(g)));
  // v14. Support first: the guides that lead with the support lines lead here.
  list.sort((a, b) => (b.support === "first") - (a.support === "first"));
  if (awayAWeek(now)) list.sort((a, b) => (b.id === "D1") - (a.id === "D1"));
  return list.slice(0, 3);
}

function awayAWeek(now) {
  const log = store.completedSessions ? store.completedSessions(store.get("activityLog") || []) : (store.get("activityLog") || []);
  if (!log.length) return false;
  const last = Math.max(...log.map(e => new Date(e.completedAt || e.loggedAt || e.date || 0).getTime()).filter(n => !Number.isNaN(n)));
  return Number.isFinite(last) && now.getTime() - last >= 7 * 864e5;
}

/** Search: every word, in the title or its keywords. Rules only. */
export function searchGuides(q) {
  const words = String(q || "").toLowerCase().replace(/’/g, "'").split(/[^a-z0-9']+/).filter(w => w.length > 1).map(w => w.replace(/s$/, ""));
  if (!words.length) return [];
  return GUIDES.filter(g => {
    const hay = (g.title + " " + g.keywords.join(" ")).toLowerCase().replace(/’/g, "'");
    return words.every(w => hay.includes(w));
  });
}

/** The guides in a category, the person's own first and Part of the Plan last. */
export function inCategory(cat, tier = tierNow()) {
  const all = GUIDES.filter(g => g.cat === cat);
  return { yours: all.filter(g => forTier(g, tier)), plan: all.filter(g => !forTier(g, tier)) };
}

/** The guide's words, escaped, with the app's labels in bold. */
export function sayHTML(s, esc) {
  return esc(String(s || "")).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
}
export const plainSay = s => String(s || "").replace(/\*\*/g, "");
