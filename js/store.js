import { zonesForAreas } from "./data/aims.js";
import { sanitizePlanTrial } from "./data/plan-trial-model.js";
import { sanitizeAccount } from "./data/account-model.js";
import { sanitizePlanPayment } from "./data/plan-payment-model.js";
import { consentCovers } from "./data/health-consent-covers.js";
import { RETIRED_CONDITIONS } from "./data/scope-statement.js";
import { sanitizeWeekShape, sanitizeWeekDayRequest, sanitizeOnHome, sanitizeWeekChanges, sanitizeOnHomeDays, sanitizeOnHomeTurns, sanitizeDaySetChoices } from "./data/week-shape-model.js";
import { validateWeightTarget } from "./data/weight-targets.js";
import { sanitizeIntervals } from "./data/intervals.js";

/**
 * store.js - Data persistence layer
 * 27 Dec 2026 v149
 *
 * v149 - MANY-A-DAY (Schema v1.153). weekShape.sessions: several sessions a
 *   day, in order; weekShape.lists (v1.150) is turned into it on load. A day
 *   plan may be a walk. weekChanges.days[].add. All cleaned, as before, by
 *   week-shape-model.js (v11); no change to this file's code.
 *
 * 18 Dec 2026 v148
 *
 * v148 - N13 PHYSIO-ARC (Schema v1.152). arc.provenance "assigned" is now
 *   written: an arc taken from a physio or trainer's suggestion (Take it, or
 *   Change it first with the same aim), with arc.suggestedBy, the name they
 *   gave (1 to 40 characters) or none. On load, suggestedBy is kept only as
 *   such a string with provenance "assigned"; provenance only "self" or
 *   "assigned".
 *
 * 18 Dec 2026 v147
 *
 * v147 - N14 SAFETY-SIGNPOST (Schema v1.151). redFlag.level keeps "stop", the one
 *   level now; "emergency" and "advice" saved before this are kept too, so an
 *   earlier stop still stops until cleared. Anything else is dropped, as before.
 *
 * v146 - N10 INTERVALS (Schema v1.149). prescribedExercises entries may carry
 *   `intervals`: 2 to 4 parts { secs, word }, played in turn by My exercises'
 *   player. Cleaned on load (data/intervals.js sanitizeIntervals): anything
 *   else is dropped from the entry. A timing, not a health answer: Delete my
 *   health answers leaves it (it takes notes, as before). Schema v1.150 (N11):
 *   weekShape.lists, cleaned by sanitizeWeekShape (week-shape-model.js v10).
 *
 * 15 Dec 2026 v145
 *
 * v145 - N8 GIFT-PLAN (Schema v1.148). account.gift: true when Build New
 *   Habits gives this account the Plan for good, set only by Graeme on the
 *   server; cleaned on load by data/account-model.js (sanitizeAccount, as
 *   before). No new field and no new default here: account stays {}.
 *
 * 14 Dec 2026 v144
 *
 * v144 - N7b PLAY-BILLING (Schema v1.147). planPayment: what the Plan is
 *   paid with on this phone (via play or web, monthly or yearly, the
 *   offer, the day it is paid up to, renewing, when last checked), cleaned
 *   on load (data/plan-payment-model.js). Never a token or a card detail.
 *   Written only by data/play-billing.js; switched off (payments-config.js).
 *
 * 29 Nov 2026 v143
 *
 * v143 - MHRA-WORDING W9 (Schema v1.146). progressLog entries no longer
 *   keep conditionScores; an old one is dropped on load. Nothing read it.
 *
 * v142 - Row 13a ACCOUNTS, S1 (Schema v1.145). account: the email account
 *   (email, userId, signedInAt, checkedAt, tier as paid, the server's trial,
 *   and a code on its way), cleaned on load (data/account-model.js). The
 *   sign-in tokens are not in the store: their own key, never downloaded.
 *
 * 27 Nov 2026 v141
 *
 * v141 - Row 17 Try the Plan, S1 (Schema v1.144). planTrial: the 14-day
 *   trial of the Plan, no card (startedAt, endsOn, noticedAt, endedAt,
 *   endedHow, offeredAt), cleaned on load (data/plan-trial-model.js).
 *
 * 26 Nov 2026 v140
 *
 * v140 - P-42 S2 (Schema v1.143). consent.ageGroup may be young-14, the
 *   14-15 version, for the developer panel (closed to real people: the
 *   age check never gives it while age-check.js YOUNG_OPEN is closed). It
 *   has no move-up month (moving to 16-17 at 16 is not built).
 *
 * v139 - P-37 S2 (Schema v1.142). daySetChoices ({ morning, evening }:
 *   where and how long, for the coach's fresh sets), remembered for next
 *   time. Sanitised in week-shape-model.js.
 *
 * v138 - P-37 MORNING-EVENING, S1, schema first (Schema v1.141; mock-up
 *   approved by Graeme 26 Nov: "That mock up was good"). Two additions,
 *   nothing removed, the Plan only: onHomeDays ({ list: [days] }, Choose the
 *   days for a Mornings or Evenings list; absent = Take turns) and
 *   onHomeTurns ({ morning, evening }: whose turn it is, and the day it was
 *   finished). Sanitised in week-shape-model.js.
 *
 * 26 Nov 2026 v137
 *
 * v137 - P-41 S4 (Schema v1.140): consent.ageWelcomedAt, when a 16-17
 *   phone saw the once-only "Alongside for 16 and 17" screen.
 *
 * 26 Nov 2026 v136
 *
 * v136 - P-41 S3 MOVING UP (Schema v1.139). From the month in
 *   consent.ageGroupNext a 16-17 phone is the adult version, on load and
 *   through ageMoveUpIfDue(); the month is let go and consent.ageMovedUpAt
 *   (new) is set so Home says so once. Nothing else changes.
 *
 * 26 Nov 2026 v135
 *
 * v135 - P-41 S2, rule 1 (no field change): a 16-17 phone never tracks
 *   weight. _youngNoWeight() keeps weightTracking false and no weight on
 *   load and on any write; data/age-version.js gives screens the rule.
 *
 * 25 Nov 2026 v134
 *
 * v134 - P-41 THREE AGE VERSIONS, S1, schema first (Schema v1.137; spec
 *   BNH-Files Product/alongside_p41_three-age-versions_spec_25nov2026_v2.md,
 *   approved by Graeme 25 Nov). Three keys in consent: ageGroup ('adult' or
 *   'young-16'), ageGroupNext (the month a 16-17 year old moves up,
 *   YYYY-MM), ageGroupAt. A phone let in before this is an adult. A young-16
 *   group without its month is asked the age again (ageConfirmed null), so
 *   nobody can be young-16 without a month to move up. Nothing on screen.
 *
 * 25 Nov 2026 v133
 *
 * v133 - P-29 INSTEP-RECAP, schema first (Schema v1.136). One key added
 *   to inStepProgress.programme: lastCarryAt, the local day (YYYY-MM-DD)
 *   an episode reached its Carry it, or null; written with lastCarry, read
 *   only to say when last time was (Earlier today, Yesterday, On Monday,
 *   Last week, A while ago). Malformed or absent loads as null, so an older
 *   record says "Last time". Both tiers, as In Step is.
 *
 * 24 Nov 2026 v132
 *
 * v132 - P-46 FREE-AND-FIRST S1, schema first (spec
 *   docs/specs/alongside_free-and-first_24nov2026_v1.md). onboarding.flow:
 *   "short" for anyone who comes through the one-minute start, else null.
 *   askLater { activity | goals | weekly: { shownAt, answeredAt, notNowAt } }:
 *   the questions asked once, later (setAskLater). declaredLevel(): the
 *   activity level the builder and the assessment read; a short start with
 *   no answer reads as "light" until the person answers (the old start is
 *   unchanged: null, which they read as moderate). Schema v1.134.
 *
 * v131 - P-45 THE LIVE LINK, schema first (spec
 *   docs/specs/alongside_physio-live-link_24nov2026_v1.md). liveLinks: the
 *   live links this phone opened (5 at most, 90 days each); liveInbox: changes
 *   a professional sent through one, waiting to be looked at (20 at most, 30
 *   days). Cleaned on load. Delete my health answers empties liveInbox (their
 *   notes may be in it). Schema v1.133.
 *
 * 23 Nov 2026 v130
 *
 * v130 - P-44 PHYSIO LINK S1 (spec docs/specs/alongside_physio-link_23nov2026_v1.md).
 *   ownPrevious { at, list } or null: My exercises just before the person
 *   used a professional's changes, kept 30 days. cleanOwnPrevious() on load;
 *   setOwnPrevious(list); Delete my health answers takes its notes.
 *   Schema v1.132.
 *
 * v129 - OWN-DONE-TODAY (Graeme, 23 Nov). ownDoneToday(e): one of My
 *   exercises is done today only if completedAt is today. No field changes.
 *
 * v128 - P-39 S6 QUIET HOME (Graeme, 23 Nov: the hard-day and change links
 *   off Home). myMove.review { arc, block } or null: the twelve-week turn
 *   of an arc at which Still what you want Alongside for? was answered.
 *   Cleaned on load. Schema v1.130.
 *
 * v127 - P-39 S5 CLOSE (a second recorded touch-once exception, spec v5).
 *   myMove.startClosed: when the person closed Start your Plan on Home
 *   (ISO), or null while it shows. Cleaned on load. Schema v1.129.
 *
 * v126 - P-39 S3 HOME (a touch-once exception, recorded in the spec: S3
 *   needs one key S1 did not foresee). myMove.day { date, mode } or null:
 *   what the person said about today on Home. mode "hard" (It's a hard
 *   day) or "usual" (Show my usual Home), for that local day only; any
 *   other day it is read as nothing. Cleaned on load. Schema v1.128.
 *
 * v125 - P-39 MAKING MY MOVE, schema first (S1; spec docs/specs/
 *   alongside_making-my-move_23nov2026_v1.md; Graeme, 23 Nov: "Those
 *   things I think stick now"). One addition, nothing removed, the Plan
 *   only (Free never writes it). myMove { step, made, purposes, most,
 *   goodDay, hardDay, dismissed }: what the person said Alongside is for,
 *   how much choice on a good day, what helps on a hard day, and the
 *   suggestions they said no to. Made safe on every load by cleanMyMove();
 *   written only through setMyMove(). Not a health answer. Schema v1.127.
 *   Gate verify-my-move-schema.
 *
 * v124 - P-31 LITTLE-AND-OFTEN and CHANGE-TODAY (Schema v1.125; mock-up v5
 *   approved by Graeme, 14 Nov). Two additions, nothing removed, Plan only.
 *   myExercisesOnHome ({ "<list name>": "any"|"morning"|"evening" }, default
 *   {}): which lists from My exercises show on Home under Little and often,
 *   and when. weekChanges ({ week: "<Monday>", days: { <day>: change } } or
 *   null): this week's changes from Change today. Both made safe on every
 *   load by week-shape-model.js v6 (sanitizeOnHome, sanitizeWeekChanges); a
 *   change from an earlier week loads as null, so nothing carries into
 *   next week. Your week (weekShape) is never changed by either.
 *
 * v123 - P-28 FINISH (Graeme, 06 Nov: "Delete them"). The old In Step
 *   room's fields are retired: inStepProgress.unlockedAt, scenarioIndex,
 *   completedCount and choiceLog (the option somebody picked, kept as an
 *   aggregate research signal nothing ever read) were written by nothing
 *   since v707. On load, inStepProgress keeps only its programme; the four
 *   are removed from the phone. The code that wrote them is archived
 *   (docs/archive-code/in-step_v5_retired_06nov2026.js; BNH-Files Archive/
 *   P-28 In Step Environment/). Schema v1.124. Gate verify-p28-schema v2.
 *
 * v122 - P-28 EMPATHY-THREAD, schema first (S1; master schedule v624;
 *   proposal, wording v5 and prototype v5 approved by Graeme, 05 Nov). Three
 *   additions, nothing removed:
 *   - inStepProgress.programme: In Step as a programme (four parts, six
 *     episodes each). { part 1-4, episode 1-6, done: ['p1e1', ...],
 *     lastCarry: 'p1e1' | null (whose Carry it was given last),
 *     lastAnswer: 'did' | 'not-yet' | 'didnt' | null (the tap only, never
 *     words), offeredAt: ISO | null, offeredSession: int }. Made safe on
 *     every load (_cleanInStepProgramme); an older record gains the default.
 *     The old fields (unlockedAt, scenarioIndex, completedCount, choiceLog)
 *     stay until S3 retires the old room.
 *   - coachVoice: 'off' | 'on' (default 'off'): whether the coach's recorded
 *     voice plays. Settings › Display (S4).
 *   - activityLog[].guideMe: 'just' | 'guide' | 'three', how an outdoor
 *     session was taken (S4). Absent by default; anything else is removed
 *     on load, never nulled.
 *   Writers arrive in S3 and S4. Schema v1.123. Gate verify-p28-schema.
 *
 * 02 Nov 2026 v121
 *
 * v121 - P-26 ONE-BUILD-PAGE, schema first (master schedule v621; mock-up
 *   v1 approved 02 Nov, Graeme: "I like this. I think it works"; Schema
 *   v1.121). savedSessions[] may carry plannedFor, a local day
 *   ('YYYY-MM-DD'): the one date the person saved it for ("When's it
 *   for? A date"), so Home can name it on that day. Kept only when it is a
 *   real day; anything else is removed, never nulled, so older records and
 *   Free gain no keys. A session saved for every week on a day is not
 *   stored here: Your week's day plan carries it (weekShape templates[]
 *   saved, week-shape-model.js v5). Nothing reads plannedFor yet.
 *
 * 01 Nov 2026 v120
 *
 * v120 - P-20 TRENDS-BUILD, session 1 (approved 01 Nov, Graeme: "One day
 *   moved, minutes added"). completedSessions(), the one definition of a
 *   session that happened, now counts snacks on one local day as one day
 *   moved: the day's first uncounted snack stands for them all, with their
 *   minutes added (durationMins), their movements joined (exerciseIds) and
 *   snacksInDay saying how many. A snack the person counted is a session
 *   like any other. Free never logs a snack, so nothing changes there. No
 *   field changes (Schema v1.118 records the rule).
 *
 * 01 Nov 2026 v119
 *
 * v119 - P-19 TRENDS-SCHEMA (master schedule v610; Schema v1.117). Schema
 *   first: nothing reads these yet; P-20 (the fitness-trend recipes) does.
 *   New trends [{ id, startedAt, activity }]: the fitness trends the person
 *   follows (Follow a fitness trend, the Plan). id is one of TREND_RULES;
 *   startedAt the local day it began; activity the chosen cardio for zone2,
 *   the person's main activity for cross, null for the rest. Each trend
 *   once. startTrend(), changeTrendActivity(), stopTrend(), trendWeek()
 *   (the week since it started, 1 on the first day; derived, never stored,
 *   so it cannot go stale). Restore carries it (it is the person's plan).
 *   activityLog[] may carry snack: true and counted: true (counted only on a
 *   snack; anything else is removed, never nulled, so older entries and Free
 *   gain no keys). setSnackCounted() is the finish's "Count this as a
 *   session". activityLog[] may also carry trend (one of TREND_RULES) and
 *   effort ('easy' | 'steady' | 'hard', the talk test's word for the
 *   session), so Progress can say a Zone 2 week in words and the recipe
 *   knows the harder day is done; anything else is removed. Your week's Hard level is data (week-shape-model.js v3).
 *   Content approved 01 Nov (Graeme): BNH-Files Product/
 *   alongside_content_trends-*_01nov2026_v2.md.
 *
 * 27 Oct 2026 v118
 *
 * v118 - STAGE PATH P-1 SCHEMA (blueprint Session 1, Part C; Schema
 *   v1.116). Schema first: nothing reads these yet.
 *   New dayOpen { date, choice }: whether the Plan's first-open-of-the-day
 *   screen has been shown today (local YYYY-MM-DD) and what was chosen
 *   ('checked' | 'pick' | 'not-now' | null). setDayOpen(), dayOpenToday().
 *   Restore does not carry it (a day's state, this phone's).
 *   New likedMovements { [exerciseId]: 'YYYY-MM-DD' }: movements the person
 *   said they loved. likeMovement(), unlikeMovement(). A like and an
 *   exercisePreferences entry ('less' / 'avoid') for the same movement
 *   replace each other, so setExercisePreference() now clears a like.
 *   savedSessions[] may carry purpose and place; activityLog[] may carry
 *   door and feeling (logActivity() keeps them only when valid). Absent
 *   stays absent: older records and Free's sessions gain no keys.
 *   Corrected against the code: the blueprint's movementPrefs would have
 *   duplicated exercisePreferences, and its requestedFocus /
 *   requestedLength would have duplicated sessionZoneFocus and
 *   availableTimeToday; none is added (improvements extend, not relocate).
 *
 * 27 Oct 2026 v117
 *
 * v117 - LIFT-UNIT (Graeme, 27 Oct: "these exercises hold stone as the
 *   gym weight. They need to be kg or pounds (for the American market)").
 *   New field liftUnit: 'kg' | 'lb' | null, the unit for weights lifted.
 *   It was weightUnit, the body-weight display unit, so somebody who
 *   weighs themselves in stone logged a dumbbell in stone. liftUnit() reads
 *   it: the person's choice, else lb when their body weight is shown in lb
 *   or the phone is set to the United States, else kg. Never stone. On load,
 *   a lift already saved as 'st' is relabelled 'kg' (the number was typed
 *   as a gym weight under the wrong label). Schema v1.115.
 *
 * 18 Oct 2026 v116
 *
 * v116 - WEIGHT-RECHECK (Schema v1.114; no new field). set() runs the
 *   3 lb a week target check again whenever the weight, the target date
 *   or the target changes (_recheckWeightTarget); a target that has
 *   become too fast is cleared and strategicGoal.weightTargetBand takes
 *   the new value "set-aside", so My programme can say why.
 *
 * 13 Oct 2026 v115
 *
 * v115 - ARC-CREDIT (no schema change). markSessionWorked() tested an
 *   undefined `type` before saving, so it threw on every call (its caller
 *   caught it): arc credits lived in memory and reached the phone only if
 *   another write saved the store later. It now saves what it credits.
 *
 * 06 Oct 2026 v114
 *
 * v114 - D-11 PROGRESS-SHARE (Schema v1.111). activityLog[].place:
 *   "home", "gym", "outside" or null, stamped by logActivity() when the
 *   entry does not say. A built or made-up session (workout, freestyle,
 *   capture) takes sessionLocation, which is written when such a session
 *   starts (the coach's Start, the builder's Let's go, Make it up as I go).
 *   A gym visit logged by hand is "gym"; an outdoor ride, hike or outdoor
 *   activity is "outside". Anything else is null: a walk, a run, a class
 *   or a practice is not given a place the person never said. Read by
 *   Progress (Today) and the shared report. Not health data. Entries from
 *   before have no place and are not back-filled.
 *
 * v113 - D-7 PLAN-IMPORT (Schema v1.110). prescribedExercises entries may
 *   carry group: the day or session of a plan they came in with ("Session
 *   A", "Monday"), shown as a heading in My exercises. New myExercisesGroup:
 *   which group the My exercises player plays (null: all of them), set by
 *   the Start buttons. weekShape day plans may carry own (a group name, or
 *   "all"): that day is the person's own list, played as written.
 *
 * 05 Oct 2026 v112
 *
 * v112 - D-6 WEEK-SHAPE (Schema v1.109). New weekShape: the shape of the
 *   person's week (day plans, what each day is for), validated by
 *   data/week-shape-model.js sanitizeWeekShape(). New weekDayRequest: Home's
 *   "Show me today's plan" / "Only 10 minutes" from the week, read once and
 *   cleared by coach-proposal.js.
 *
 * 03 Oct 2026 v111
 *
 * v111 - W5-19 GS-RESUME (Schema v1.108). New onboarding.reachedStep: the
 *   Getting started step on screen, written as each step runs, so closing
 *   the app part-way resumes there instead of at the name.
 *
 * 03 Oct 2026 v110
 *
 * v110 - W5-15 ARC-TRUE (Schema v1.107). arc.typesWorked gains the key
 *   "practice": a breathing, mindful or quiet practice credits it, and
 *   arc-readback.js lights mind strands from it (nothing lit them, so a
 *   mind-only arc read "Not yet" for ever).
 *
 * v109 - W5-11 USUAL-LENGTH (Schema v1.106). New availableTimeToday
 *   ({ cat, on } or absent): a length picked for today on the coach's plan,
 *   in I know what I want or by Something shorter, with the day it was
 *   picked. availableTime is the usual only (Settings); a pick no longer
 *   overwrites it. Read through data/session-length.js. Like
 *   availableTime it is not in getDefaults() (absent means no pick);
 *   Restore does not carry it (data/restore.js carries availableTime).
 *
 * v108 - W5-18 STALE-SCREENS (Schema v1.105, no field change). Sore answers
 *   are read by their date: get('conditionPainScores') gives nothing once
 *   conditionPainScoresOn is not today, with no reload needed (an app left
 *   open overnight kept yesterday's "Quite sore"). set('conditionPainScores')
 *   stamps today, as updateConditionPainScores() always has: the update
 *   check-in wrote them with set() and no date, so the next load threw them
 *   away.
 *
 * v107 - W5-7 and W5-8 (Schema v1.104). capabilityProfile() also returns
 *   chairHard: getting up from a chair answered "not easily" or "no" (true in
 *   the careful profile), which takes out every squat and lunge
 *   (data/chair-legs.js; Graeme's decision, 02 Oct). New
 *   consent.health.confirmedNoAt: set when the person says no a second time,
 *   on the screen that says their answers stay on this phone; from then the
 *   doors that build a session give the one gentle routine
 *   (data/general-routine.js) and ask nothing about health.
 *
 * v106 - W4-26 (no field change). logLift() keeps a note only when the health
 *   consent still covers it (consentCovers, data/health-consent-covers.js),
 *   the same test as the rest of the app; it read given === true alone.
 *
 * v105 - W4-19 ONBOARDING-FIRST (Schema v1.101). consent.health.declinedAt:
 *   when the health consent was declined in getting started (Not now on the
 *   second tick). capabilityProfile() plans carefully while the body
 *   questions are unanswered after a decline, as after Delete my health
 *   answers (clearedAt).
 *
 * v104 - W4-8 PAIN-NUMBERS (Schema v1.99). The painChange field of activityLog is no
 *   longer written (the finish screen's Better / About the same / Worse
 *   shapes what it says today and is not kept), and is dropped from
 *   entries saved before, on load: it was a session-by-session record of a
 *   sore area, which tracks an injury over time.
 *
 * v103 - W4-2 DELETE-LOOSENS (Schema v1.98). capability.clearedAt: set by
 *   deleteHealthAnswers(); until the person answers again,
 *   capabilityProfile() is the careful profile, not the unasked one (which
 *   restricted nothing: a person who cannot reach the floor was given floor
 *   work). W4-15: logLift() keeps no note without health consent.
 *
 * 01 Oct 2026 v102
 *
 * v102 - B5 EVIDENCE (Schema v1.97). evidence: { surveyDone, figuresDone },
 *   set only when the receiver took the answer.
 *
 * 01 Oct 2026 v101
 *
 * v101 - B4 MESSAGES (Schema v1.96). messages: { list, fetchedAt, read,
 *   dismissed, newsOn }. The last list fetched from messages.json, what has
 *   been seen or dismissed, and the News switch (off). Nothing in it is sent.
 *
 * 01 Oct 2026 v100
 *
 * v100 - BUNDLE-TRUE (Schema v1.95). No new fields. Found by the independent
 *   check of the Foot Anstey bundle against the code.
 *   Delete my health answers also clears: the built plan and sessions that
 *   carry its text (generatedSession, lastFinishedSession,
 *   activeSessionCheckpoint, rescuedSession; the plan names the sore area);
 *   the note, mood, pain and energy answers on currentActivityEntry;
 *   todayPurposeArea (a body area); checkin.lastOpeningMode and
 *   openingModeHistory ("care" comes from low check-ins or an injury);
 *   weightRateRaisedAt; and the notes on My exercises (the exercises stay).
 *   journalSettings.categoryPrefs defaults to [] (journal topics start
 *   unticked; "health" was ticked for everybody). Nothing in the app lets the
 *   person change the list, so a stored copy of the old default is that
 *   default, and is migrated to [] on load; any other list is kept.
 *
 * 01 Oct 2026 v99
 *
 * v99 - LEGAL-TRUE 3 (Schema v1.94). Delete my health answers also clears
 *   todayIntensity and lighterDayDeclinedOn, both derived from the day's
 *   check-in energy.
 *
 * v98 - LEGAL-TRUE 2 (Schema v1.93). Delete my health answers also deletes a
 *   target weight (strategicGoal.targetValue/targetUnit when kg, and
 *   weightTargetBand), and the check-in energy and soreness scores copied
 *   into session records (progressLog energyAtCheckin and conditionScores,
 *   activityLog energyBefore). Found by the independent check of the 12g
 *   drafts, 01 Oct 2026.
 *
 * v97 - LEGAL-TRUE (Schema v1.92). Delete my health answers also deletes what
 *   the person said about their body and how they have been: capability
 *   (balance, chair, legs, floor -- null is the cautious answer), the
 *   onboarding answers about what made it hard and what they are coming
 *   back from, their energy answer, fitness-check results, and notes on
 *   lifts. resetEverything() clears every 'alongside' key on this phone,
 *   not only the store.
 *
 * v96 - AGE-CHECK (Schema v1.91). consent.ageConfirmed is live: true 18 or
 *   over, false under 18 (and nothing else kept), null never asked. With
 *   consent.ageCheckedAt and consent.ageVersion. No date of birth is stored.
 *
 * v95 - PT-3 TRUE-PRIVACY-WORDS (Schema v1.90). Perimenopause and Menopause
 *   are no longer sore areas: a stored one is dropped on load, without the
 *   medical-conditions notice. hormonalTracking retired (nothing read it).
 *
 * v94 - PT-2 HEALTH-CONSENT (Schema v1.89). consent.health: explicit consent
 *   for health answers. deleteHealthAnswers() and deleteJournalEntry(id).
 *
 * v93 - W3-21 NAV-SMALL (Schema v1.88). requestedLocation: where "I know
 *   what I want" asked for today's plan, read once by the plan.
 *
 * v92 - W3-20 TRUE-WORDS (Schema v1.87). community.credits is awarded by
 *   logActivity() for every completed movement session (one on Free, two
 *   on the Plan), as the Community page and the tier table say. It was
 *   awarded only by the coach's workout and gym players, at most once a
 *   day, so a class, walk, run or yoga session earned nothing.
 *
 * v91 - W3-16 ARC-AND-SAVED (Schema v1.86). savedSessions[].sessionType
 *   held the plan's id ("upper-1790...") and is repaired to its type on
 *   load, as activity entries were in v82. savedSessions[].doses keeps
 *   each move's section and dose. markSessionWorked() also credits
 *   creditTypes: the kind a freestyle session's moves fit, for the arc
 *   only (the entry's own sessionType stays the person's to say).
 *
 * v90 - W3-13. logActivity()'s double-write guard ignores an entry saved
 *   from a checkpoint (rescued): it is another session by construction,
 *   and must not make the session that displaced it look like its twin.
 *
 * v89 - W3-13 INTERRUPTIONS (Schema v1.85). New field rescuedSession: what
 *   was saved for the person when a waiting session was not come back to
 *   (session-resume.js), for Home to say once.
 *
 * v88 - W3-10 LIGHTER-COUNT (Schema v1.83). New field lighterDayDeclinedOn:
 *   the local day the person turned the lighter day down ("Keep my usual
 *   plan" or Harder). A date, so it lapses at midnight by itself.
 *
 * v87 - W3-4 SORE-SCOPE (Schema v1.82). lapseQuietSoreAreas() counts check-ins
 *   in a row, not consecutive days: one tap stayed listed for weeks.
 *
 * v86 - P25, ONE ID PER ENTRY (Schema.md v1.80). logActivity() never
 *   writes a second entry with an id already in the log; it gives it a
 *   new one. pendingActivityEntry(): currentActivityEntry, but only while
 *   it is genuinely pending (not logged, no status) -- the check yoga did
 *   by status alone and walk, run, swim and cycle did not do at all.
 *
 * v85 - P19, "MOSTLY THE SAME" (Schema.md v1.78). exerciseHistory[id]
 *   .section: the section a move was last completed in, from the
 *   exerciseSections map a finished session's entry may carry.
 *   logActivity() forwards the map to recordExercises() and does not
 *   store it on the entry. exerciseStats() returns section.
 *
 * v84 - P15, BALANCE "NO" (Schema.md v1.77). capabilityProfile(): an
 *   unanswered legPower is 'limited' only when chairRise was ANSWERED
 *   'not-easily' or 'no'. It keyed on chairRise !== 'yes', so an unasked
 *   chair question (null) made a fit person's legs unloadable -- 0 of 20
 *   Lower builds had a squat or hinge.
 *
 * v83 - P13, SORE-BECOMES-CONDITION (Schema.md v1.76). NEW:
 *   conditionPainScoresOn, the local day the scores were given, written
 *   by updateConditionPainScores(); on load, scores from another day are
 *   cleared (_expireOldScores). NEW: lapseQuietSoreAreas(), run after a
 *   check-in is saved -- an area that joined through a check-in goes
 *   dormant after three consecutive-day check-ins reporting it at 0,
 *   the lifecycle CHECKIN-2a declared and nothing ever ran. Areas the
 *   person listed themselves never lapse.
 *
 * v82 - P2, SESSION-TYPE-ID (Schema.md v1.75). activityLog[].sessionType
 *   held session ids ("glute-1791180600000") from the coach's plan, and
 *   logActivity() filled a missing type from lastFinishedSession -- at
 *   logging time the PREVIOUS session -- so walks and breathing inherited
 *   the last strength session. Now logActivity() takes an explicit type,
 *   else the hand-off if it has not been logged yet (it is marked
 *   loggedAt once used, or once a duplicate is rejected), else, for a
 *   workout, the session in the player; never an older one. The arc is
 *   credited from the same source. workout.js now hands off BEFORE
 *   logging. On load (_repairSessionTypes):
 *   an id becomes its type; a strength type on an entry that is not a
 *   workout is cleared; arc.typesWorked id keys merge into their type.
 *
 * v81 - P0, SCOPE-MINOR (Schema.md v1.74). Alongside works around minor
 *   aches and injuries and is not designed around medical conditions
 *   (Graeme, 29 Sep; Documents/Admin/alongside_scope_minor-injury_29sep2026_v1.md).
 *   On load: retired condition ids (data/scope-statement.js) leave
 *   conditions, conditionMeta, conditionPainScores and conditionsResolved,
 *   and scopeNoticeDue is set so the person sees the statement once.
 *   Entries the app built for a condition (prescribedBy "coach" /
 *   "coach-recommended") leave prescribedExercises; the person's own stay,
 *   without prescribedBy. REMOVED: exerciseClearance, conditionGoals,
 *   conditionFoldInLevel, conditionReflections, prescribedExercisesOrigin,
 *   prescribedExercisesActiveCondition. NEW: scopeNoticeDue.
 *
 * 28 Sep 2026 v80
 *
 * v80 - FEELINGS-RETIRE (Schema.md v1.73). lastCheckin.feelingWord,
 *   lastCheckin.feelingQuadrant and checkin.feelingWordDepth REMOVED, and
 *   any feelingWord / feelingQuadrant in checkinHistory entries dropped on
 *   load. Graeme retired the word question on 27 Sep (SMOOTH-P1); the
 *   words stayed stored, one line could still say one back, and Download
 *   your data still carried them.
 *
 * v79 - Work list 2e. proposalBias REMOVED (Schema.md v1.72). Declared by
 *   BIAS-1, written by nothing since BIAS-2 (16 Aug), and read only by
 *   checkin.js resolveIntensity(), whose only caller was the deleted
 *   workoutGenerator.js. The "go gentler" signals it once carried are
 *   derived live in session-builder.js _gentleReason(). Dropped from
 *   stored data on load, like sessionPace.
 *
 *
 * v78 - SMOOTH-P4c. Two changes, schema first (Schema.md v1.71).
 *   conditionsResolved: [{ id, resolvedAt }] -- NEW. "It's better now" in
 *   Settings moves a condition here: it leaves `conditions` (active ids
 *   only; 25 readers depend on that shape, so it is not reshaped), so
 *   the coach stops planning around it, and it is KEPT, not deleted.
 *   "It's back" restores it. The person decides; the app never
 *   concludes a condition is better. resolveCondition() / reopenCondition().
 *   sessionPace: REMOVED. Retired in v74 (SMOOTH-P1) with one release of
 *   tolerance; that release has passed. Removed from the defaults, and
 *   deleted from stored data on load (the ...saved spread would
 *   otherwise carry it for ever).
 *
 * v77 - SMOOTH-P3c. activityLog entries of type "freestyle" (Make it up
 *   as I go) are new. No new field. One rule in logActivity(): a session
 *   the person put together themselves -- "freestyle", and CAPTURE-1's
 *   "capture" -- never INHERITS a sessionType from lastFinishedSession or
 *   generatedSession. Its type is what they said, or nothing. Before
 *   this, a freestyle session with no kind given would have been stamped
 *   with whatever the builder last made -- the coach claiming a kind of
 *   work nobody declared.
 *
 * v76 - SMOOTH-P3a. activeSessionCheckpoint declared. session-resume.js
 *   has written it since 03 Aug (running-session pilot) and it survived
 *   only through the ...saved spread, undeclared and undocumented. The
 *   coach's player now writes it too ("Carry on later", and a cold
 *   reopen mid-session), and Home reads it for the Carry-on card, so it
 *   is load-bearing and gets a default and a Schema entry. Shape is
 *   session-resume.js's: { sessionType, startedAt, checkpointedAt, ...fields }.
 *
 * v75 - RED-FLAG. redFlag: the red-flag screen's record. One object,
 *   not a log -- it holds the latest screen and, when an answer stopped
 *   exercise, the stop and whether it has been cleared.
 *
 *     { screenedAt, areas, textVersion, level, flaggedAt, clearedAt }
 *
 *   level is null (nothing flagged), "emergency" (question 1: A&E / 999)
 *   or "advice" (any other yes, or any "not sure": stop, call NHS 111).
 *   areas is the pain areas the screen covered, so a NEW area asks again.
 *   textVersion, like safetyAckLog's, establishes WHAT was asked. The
 *   answers themselves are not kept: the level is what the app acts on,
 *   and bladder or bowel answers are more than the product needs to hold.
 *   Malformed values are discarded on rehydrate.
 *
 * v74 - AROUND-AREA. todayForm: the form answered, before translation.
 *   "Build strength around it" and "strength" both become a session
 *   type; only this tells them apart, and the proposal line needs to.
 *
 * v73 - PURPOSE-ASK. todayPurpose and todayPurposeArea: WHY this
 *   session, as the person said it.
 *
 *   The coach assumed the reason was always the arc. Everything
 *   downstream followed from one hardcoded purpose, which is why the
 *   answer kept being core -- and why three fixes at the wrong level
 *   (ALWAYS-CORE, PROPOSAL-LOC, ASK-KIND) all missed.
 *
 *   Cleared at the start of each check-in, not carried. A purpose is a
 *   fact about TODAY, like the check-in itself; yesterday's reason is
 *   not a default.
 *
 * 16 Sep 2026 v72
 *
 * v72 - EXIT-LOOP + ASK-KIND. declinedProposalAt, and
 *   requestedSessionType.
 *
 *   ASK-KIND: Graeme, three times in a week -- "How does the coach know
 *   I want core and not cardio or strength?" It did not. It inferred
 *   from the arc and never asked. A request overrides the arc for one
 *   session and does not edit it.
 *
 *   EXIT-LOOP: declinedProposalAt records when somebody left a session
 *   without saving.
 *
 *   Home re-routes to the proposal for ten minutes after one is
 *   accepted, so an interrupted session can be resumed. That made
 *   "exit without saving" impossible to obey: Exit sent you to Today and
 *   Today sent you straight back. Graeme, stuck in it: "Surely it's
 *   simple. Wire 'exit without saving' to the home screen?" It already
 *   was. Home was undoing it.
 *
 *   Interrupted and declined look identical in the store, so the
 *   difference has to be recorded at the moment somebody leaves.
 *
 * 16 Sep 2026 v71
 *
 * v71 - ARC-EVERYTHING. arc.typesWorked, and markSessionWorked() called
 *   from logActivity() so every session credits the arc.
 *
 *   FIRST IMPORT IN THIS FILE. store.js has been import-free since it
 *   was written, and that is worth keeping on purpose rather than by
 *   habit -- it is the leaf every other module depends on. data/aims.js
 *   imports NOTHING, so this closes no cycle, and the alternative was a
 *   fourth copy of an area-mapping table. One import beats one more
 *   table to keep in step.
 *
 * 16 Sep 2026 v70
 *
 * v70 - ALWAYS-CORE. logActivity() stamps sessionType onto the entry.
 *
 *   Schema.md already said this field was "Written by
 *   store.logActivity()". It was not, so recentSessionTypes() was
 *   permanently empty, and chooseSessionType()'s rotation was a
 *   deterministic pick of the arc's first type. Graeme got core, every
 *   session, for as long as he used it.
 *
 * 16 Sep 2026 v69
 *
 * v69 - SAVE-HANDOFF. lastFinishedSession: the one way a session view
 *   hands what just happened to reflect.js.
 *
 *   SAVE-ALL put "Keep this one?" on reflect.js and read the session
 *   from generatedSession, which works for the builder-generated views
 *   and not for the ones that assemble their own queue. yoga-session.js
 *   therefore kept a private save implementation, pinned in
 *   verify-save-all 5.2 as a NAMED exception rather than tolerated
 *   silently. This field is what lets that exception go.
 *
 *   { at: ISO, session: { title, durationMins, exercises: [{id}] } }
 *
 *   NOT MERGED WITH generatedSession, deliberately. That field is a
 *   PROPOSAL -- what the coach built, whether or not it was done, and it
 *   outlives the day it was built for. This one is a RECORD of what
 *   finished. Reading a proposal as a record is the bug the date-guard
 *   in save-block.js exists to paper over; a separate field removes the
 *   need for the paper.
 *
 *   Single-slot, not a log. activityLog already keeps the history; this
 *   is a handoff between two screens and is overwritten every session.
 *
 * 15 Sep 2026 v68
 *
 * v68 - SAFETY-GATE. safetyAckLog: the record of deliberate
 *   acknowledgement of the hurt-and-ache guidance. Append-only within a
 *   cap of 200, oldest trimmed first.
 *
 *   `textVersion` is the load-bearing field, not `at`. A timestamp alone
 *   does not establish WHAT was on the screen, and establishing that is
 *   the entire reason this field exists. Any edit to a string inside
 *   HURT_AND_ACHE bumps HURT_AND_ACHE_VERSION in the same commit;
 *   verify-card5 test 4 asserts it against a hash of the two strings.
 *
 *   NOT MERGED WITH guidanceShownAt, deliberately. The gate and the
 *   general-guidance line are different statements with different
 *   triggers. One timestamp for both would mean showing either one
 *   suppresses the other. They share a cadence constant, not a field.
 *
 *   The cap is real, not theoretical: at GATE_DAYS = 30 two hundred
 *   entries is about sixteen years, but if the cadence is ever set to
 *   every session it is about seven months. Trimming is recorded in
 *   Schema.md so nobody later reads this log as complete.
 *
 * 08 Sep 2026 v67
 *
 * v67 - GUIDANCE-1. guidanceShownAt: when the general-guidance line was
 *   last shown. Thirty days between showings.
 *
 * 08 Sep 2026 v66
 *
 * v66 - PLAYER-1. activeClass: the only state a class in progress
 *   keeps. Stored, not module state, because fifteen minutes on a phone
 *   includes locking, calls and pockets.
 *
 * 06 Sep 2026 v65
 *
 * v65 - YOUR-OWN. savedSessions added. Sessions the person built and
 *   kept, in the order they made them. exerciseIds only, never whole
 *   exercise objects: storing the objects would freeze a copy of the
 *   library inside a saved session, so a safety correction, a changed
 *   contraindication or a fixed rest value would never reach it.
 *   Defended on rehydrate, because the Home screen reads it with
 *   .filter and .map before anything renders.
 *
 * 06 Sep 2026 v64
 *
 * v64 - CR-1. `chronic-fatigue` split into `persistent-fatigue`,
 *   `me-cfs` and `long-covid` in conditions.js. One-way migration here
 *   maps the old id to `persistent-fatigue` only, never to `me-cfs`.
 *   Reasoning at _migrateConditionIds(). conditionMeta keys migrate with
 *   it so lifecycle history is not orphaned.
 *
 * 03 Sep 2026 v63
 *
 * v63 - ARC-3-SETUP. `stretchArc` renamed to `arc`, and extended.
 *
 *   THE RENAME. The object no longer holds a stretch arc. It holds an
 *   aim and up to three strands, and a strand may be a mind strand --
 *   "confidence about getting down", "meeting people as they are". A
 *   field called stretchArc holding that is the `activation` fault
 *   again: a name that stopped describing its contents and misled every
 *   reader afterwards.
 *
 *   Three files, five references, and no users exist. Cheap today,
 *   expensive the moment somebody has data. Old keys are migrated on
 *   read so a dev device with existing state does not lose its arc.
 *
 *   NEW FIELDS
 *   - aimId       id from data/aims.js
 *   - strands     up to AIMS.maxStrands strand ids
 *   - marker      the person's own answer to "how would you know it was
 *                 happening?" Free text, theirs, never parsed. It exists
 *                 to be read back to them, not to be measured -- which
 *                 is the whole reason it replaces "measurable".
 *   - provenance  "self" | "assigned". Recorded now because retrofitting
 *                 consent into a live feature is the expensive version,
 *                 and an assigned arc that looks self-set is a consent
 *                 problem rather than a feature. Nothing assigns yet.
 *   - acceptedAt  when the person said the arc was theirs.
 *
 * 31 Aug 2026 v62
 *
 * v62 - ARC-1. `stretchArc`, a top-level object.
 *
 *   NOT NESTED INSIDE activeProgramme, and that is a reversal of advice
 *   Claude gave on 31 Aug ("do not build a second programme model").
 *   That advice was about SERIES-1, which genuinely IS a session
 *   sequence and belongs inside activeProgramme. This is not: it is a
 *   coverage tracker with a goal attached, and it wears a similar word.
 *
 *   The deciding argument is lifecycle, not taxonomy. activeProgramme
 *   holds ONE programme and is cleared when that programme completes.
 *   Nested, a stretch arc would be silently wiped the day somebody
 *   finished a strength programme -- two unrelated things ending
 *   together because they shared a container.
 *
 *   zonesWorked is a DATE PER ZONE, not a count. "Shoulders last came up
 *   on the 12th" is a fact about the plan. "You have done shoulders
 *   three times" is a score, and this product does not keep score. The
 *   date supports "we have not come to shoulders yet" without ever
 *   putting a number on the person.
 *
 * 31 Aug 2026 v61
 *
 * v61 - ZONE-1. `sessionZoneFocus`: an array of zone ids the person chose
 *   for today's stretch session, or [] for "wherever you need it".
 *
 *   Stored rather than held in the view because the check-in gate can
 *   route somebody out to checkin.js and back mid-flow, and a choice that
 *   did not survive that would have to be asked for twice. Cleared when
 *   the session is built, so it never silently shapes tomorrow.
 *
 *   NOT a preference and NOT a profile. Nothing reads it outside the
 *   builder, nothing accumulates from it, and it says nothing about the
 *   person -- only about the twenty minutes in front of them.
 *
 * 31 Aug 2026 v60
 *
 * v60 - CHECKIN-GATE. checkedInToday() moved here from today.js, where it
 *   was a private helper. The Mobility & Conditioning door now needs the
 *   same test, and a second copy of "has this person checked in today" is
 *   how two screens end up disagreeing about whether they have. today.js
 *   delegates rather than keeping its own.
 *
 * 29 Aug 2026 v59
 *
 * v59 - CHECKIN-2a. New `conditionMeta`, a parallel map holding condition
 *   lifecycle. `conditions` is NOT reshaped: 25 readers across 15 files
 *   treat it as an array of string ids, and a reader missed is a condition
 *   that silently stops reaching a caution check. Dormant ids leave
 *   `conditions` and stay in `conditionMeta`. addedAt is null for anything
 *   already on disk and must stay null.
 *
 * 22 Aug 2026 v58
 *   TARGET-DEAD. Top-level `targetWeight` REMOVED.
 *
 *   It had no reader and no writer anywhere. Its only writer was in
 *   onboarding/goal-setup.js, a view that had NEVER LOADED and was
 *   retired on 22 Aug; its only readers were that same view and a dead
 *   branch of workoutGenerator, removed the same day.
 *
 *   Not revived, deliberately. strategicGoal.targetValue + targetUnit is
 *   the single home for a weight target, and a second home for the same
 *   fact is precisely what caused TARGET-3.
 *
 *   Nothing migrates: the field was never written, so no install can be
 *   carrying a value in it. Any that somehow is simply drops it, which
 *   is the correct outcome for a number nothing could ever read.
 *
 * 22 Aug 2026 v57
 *   WEIGHT-1b. weightLog gains its writer, and weightRateRaisedAt
 *   records that the coach has spoken once about a sustained rate.
 *
 *   ONCE means once. Without a timestamp the note would reappear on
 *   every render of Progress -- which is nagging, and nagging somebody
 *   about the rate they are losing weight at is the worst possible
 *   version of this feature.
 *
 *   weightLog entries are { at, kg } and kg is CANONICAL KILOGRAMS, as
 *   everywhere else.
 *
 * 22 Aug 2026 v56
 *   WEIGHT-1a. Weight tracking declared, dark. A feature, off by
 *   default, Plan-only at the surface.
 *
 *   weightTracking -- the opt-in. Turning it on is the consent: it is
 *   what lets the coach speak to a weight target at all.
 *
 *   weight / weightLog are CANONICAL KILOGRAMS, ALWAYS.
 *   weightUnit is a DISPLAY PREFERENCE and never affects what is
 *   stored. Somebody who works in stone and pounds enters and sees
 *   12 st 4 lb; the stored number is kg. The bands compare a rate
 *   against a threshold, so if the stored value were sometimes 80 and
 *   sometimes 176 any consumer that forgot to convert would compare the
 *   wrong quantities -- and the 4 lb/week refusal is the one place here
 *   where being wrong by a factor of 2.2 is unacceptable.
 *
 *   strategicGoal.weightTargetBand records which band accepted a target
 *   at set-time. If a threshold ever tightens, that is the difference
 *   between a clean audit and re-deriving intent from arithmetic months
 *   later.
 *
 *   NO WRITERS until WEIGHT-1b. weight and weightLog had
 *   none before this change either -- declared long ago, never wired.
 *   Tracked by tools/verify-weight1.mjs.
 *
 * 21 Aug 2026 v55
 *   R1-a. Two additions to strategicGoal, both dark this session.
 *
 *   targetSetAt -- when the DATED TARGET was named. Distinct from
 *   setAt, which plan-select.js and thread.js write when the weekly
 *   FREQUENCY is agreed. R1's maturity guard exists to stop the coach
 *   judging a target it has barely seen; setAt cannot do that job,
 *   because it gives no protection at all to a date named last week
 *   through the today.js hinge. Readers fall back to setAt where this
 *   is absent, so existing installs behave exactly as before.
 *   WRITTEN BY NOTHING until R2-a adds both writers. Deliberate,
 *   one session, tracked by tools/verify-hard1.mjs.
 *
 *   review -- the hard conversation's own state. lastOfferedAt is the
 *   28-day throttle and is set ONLY when an offer was actually shown;
 *   a suppressed offer leaves it untouched and returns on the next
 *   open. outcomes logs one entry per resolved conversation and is
 *   NEVER cleared on downgrade.
 *
 * 18 Aug 2026 v54
 *   ATHLETE-RETIRE. The 'athlete' tier is gone. It granted NOTHING
 *   beyond Personal anywhere in the app -- same credits, same export,
 *   same everything -- had no entry route, no content and no price, and
 *   existed only as an enum value with a dev switcher pointing at it.
 *   Graeme's call, 18 Aug: retire rather than name.
 *
 *   Carries a one-way migration, athlete -> personal, in
 *   mergeWithDefaults(). See the note there: without it, anybody
 *   holding the value would have silently dropped to free.
 *
 * 17 Aug 2026 v53
 *   TARGET-4. One-way migration of targetDate/targetDescription from
 *   the top level into strategicGoal, on load, into empty fields only.
 *
 * 15 Aug 2026 v52
 *
 * v52 - CHAP-1. New fields programme { presentation, chaptersDone,
 *   currentChapterId, hingeOfferedAt } and weekFocus. Two presentations
 *   of one engine; focus rather than goal.
 *
 * 15 Aug 2026 v51
 *
 * v51 - ASSESS-1. New fields assessment { baseline, history,
 *   lastOfferedAt, declined } and sessionMode. The first thing in the
 *   product that can MOVE the difficulty ceiling without the person
 *   editing Settings.
 *
 * 15 Aug 2026 v50
 *
 * v50 - PB-1. personalBests + showPersonalBests, and logLift() records
 *   a best on the way in so liftLog's 20-entry eviction cannot lose it.
 *   Matrix decision 2, agreed 05 Jul.
 *
 * 15 Aug 2026 v49
 *
 * v49 - QUICK-1. New field sessionPace ('full' | 'brief') for the
 *   short-window path. Matrix gap 8, open since 05 Jul.
 *
 * 15 Aug 2026 v48
 *
 * v48 - PACE-1. New field pacing { noticedOn, planNudgeAt }, for the
 *   proactive-pacing work agreed 05 Jul (matrix decisions 4 and 4a).
 *
 * 15 Aug 2026 v47
 *
 * v47 - MOOD-1. logActivity() mirrors moodAfter into the day's
 *   checkinHistory entry. It was written to activityLog and read from
 *   checkinHistory, so three coach branches were dead — including
 *   'low-in-better-out', the observation that tells somebody they
 *   arrived low and left better.
 *
 * 14 Aug 2026 v46
 *
 * v46 - CARDIAC-1. New field exerciseClearance. null means NOT ASKED and
 *   must never be read as 'not-yet'.
 *
 * 14 Aug 2026 v45
 *
 * v45 - AGE-1. ageBand rebanded to 18+ bands and migrated. There were
 *   THREE vocabularies live: the thread chips, the contract's (from the
 *   retired about.js), and settings.js writing labels as values. One now.
 *
 * 14 Aug 2026 v44
 *
 * v44 - WRITE-1. lifestyle.stressLevel comment corrected to the vocabulary
 *   the live writer actually produces, and it finally has a reader.
 *
 * 14 Aug 2026 v43
 *
 * v43 - OPEN-1. lifestyle.exerciseHistory and lifestyle.sleepQuality
 *   marked RETIRED: single writer deleted in W3-A, no live reader.
 *   lifestyle.returningAfter gains a writer at thread step 9e.
 *
 * 14 Aug 2026 v42
 *
 * v42 - W2-3. activityLevel comment corrected to include 'returning'.
 *   Comment only, no behaviour change. Rebased onto v41 (CAP-7).
 *
 * 13 Aug 2026 v41
 *
 * v41 - CAP-7. floorAccess removed from needsSeated. Not being able to
 *   get DOWN to the floor is not the same as not being able to STAND
 *   UP, and needsSeated restricts selection to seated exercises only.
 *   Persona 2.11 was confined to a chair by an answer about the floor;
 *   her main pool collapsed to seven exercises. Floor access is already
 *   handled separately by floorSafe.
 *
 * 13 Aug 2026 v40
 *
 * v40 - D3. New field sessionPreset ('balanced' | 'strength' |
 *   'mobility'), the allocation preset the person last chose. Was module
 *   state reset on every mount. Separate from sessionVariety by design:
 *   shape of the session vs repetition across sessions.
 *
 * 13 Aug 2026 v39
 *
 * v39 - EMP-4. New field lastEmpathyPromptAt (ISO string | null),
 *   written beside lastEmpathyPromptSession and never separately. The
 *   empathy cadence is now time-aware as well as session-aware.
 *
 * 12 Aug 2026 v38
 *
 * v38 - COUNT-1. completedSessions(), one definition of "a session that
 *   happened", after Home, Progress and Build Your Base each used a
 *   different one and disagreed on screen: 7, 7 and 2.
 *
 * 12 Aug 2026 v37
 *
 * v37 - FEED-1. clearExerciseFeedback(), so the control can be undone.
 *   A signal you cannot withdraw is one people stop giving.
 *
 * 12 Aug 2026 v36
 *
 * v36 - BIAS-1. proposalBias declared and validated. It has been written
 *   by coach-reflection.js since 03 Aug and was never in this file, so it
 *   was invisible to anyone reading the field list -- which is how a
 *   field carrying severe-pain and burnout signals went nine days without
 *   a reader.
 *
 * 12 Aug 2026 v35
 *
 * v35 - PT-5. logSession() removed. Zero callers; progressLog itself is
 *   live and untouched. Its durationMinutes/durationMins split is where
 *   PT-3's under-reported minutes began.
 *
 * 12 Aug 2026 v34
 *
 * v34 - GM-1. New field `grounding` for grounding moments:
 *   { lastSession, lastId, shown[], dismissed[] }.
 *
 *   dismissed[] is permanent by design. Somebody who dismisses a moment
 *   has told us something, and asking again is the nagging this product
 *   exists to not do. It is also not a skip and must never be counted as
 *   one -- unlike empathyPromptSkips, which widens a gap, this simply
 *   removes an item from the pool for good.
 *
 * 12 Aug 2026 v33
 *
 * v33 - C1-SAFETY. capabilityProfile()'s legPower default widened to
 *   cover everyone the conditional question is asked of. It fires when
 *   chairRise !== 'yes' but the fail-safe only triggered on needsSeated
 *   (chairRise === 'no'), so a person who answered 'not-easily' and then
 *   declined the question fell through to 'full' and was served fully
 *   loaded leg work. Found while making that question optional --
 *   optional is only safe if unanswered fails safe. Still gated on
 *   `asked`, so nobody who never saw the capability screen is assumed
 *   limited. See the C1-SAFETY note at the site.
 *
 * 12 Aug 2026 v32
 *
 * v32 - EMP-1. New field empathyLastPrompt, needed by condition-aware
 *   empathy selection. Until now the prompt was chosen by
 *   `pool[atStage % pool.length]` -- pure rotation -- so nothing needed
 *   to remember WHICH prompt fired, only how many had. Fit-first
 *   selection can legitimately land on the same prompt several sessions
 *   running (the pools hold 4-5 prompts and someone can genuinely
 *   struggle repeatedly), so the run has to be tracked to cap it.
 *
 *     empathyLastPrompt: { stage, index, runLength }
 *
 *   One nested object rather than three flat fields: they are only ever
 *   read and written together, and splitting them invites exactly the
 *   partial-update bug that leaves runLength counting a prompt that is
 *   no longer the one at that index.
 *
 * 12 Aug 2026 v31
 *
 * v31 - set() now lazily inits the way get() already did. get() opened
 *   with `if (!this.data) this.init()`; set() went straight to
 *   `this.data`, so writing before reading threw "Cannot set properties
 *   of null". Never reachable live (app.js:150 inits on boot) but a trap
 *   with no stated reason behind it, and the kind of asymmetry that
 *   costs an hour the first time somebody hits it. No behaviour change
 *   for any existing call site. Surfaced by tools/verify-dic1.mjs.
 *
 * 12 Aug 2026 v30
 *
 * v30 - C1 fail-safe. capability.legPower declared (it was read by
 *   capabilityProfile() and never declared, never written, never asked),
 *   and its unknown-value default made conditional: 'full' normally, but
 *   'limited' when the person has told us they cannot rise from a chair or
 *   reach the floor. A third-pass trace of the same wheelchair user the
 *   v29 note describes served him Seated Leg Extension again, because
 *   legPower always fell back to 'full'. The conditional QUESTION is not
 *   built yet - wording pending sign-off - so this closes the safety gap
 *   without it.
 *
 * 12 Aug 2026 v29
 *
 * 12 Aug 2026 v29 - CAP-5. capability.legPower ('full' | 'limited' |
 *   'none'), a separate axis from standing, plus legsUsable and
 *   legsLoadable on capabilityProfile(). An 8-week trace of a
 *   wheelchair user found him correctly given seated work and then
 *   handed Seated Leg Extension and Seated Hamstring Curl -- the screen
 *   asked whether he could rise from a chair and never whether his legs
 *   work.
 *
 *   NOTE: this header was corrected on 12 Aug. The file already
 *   contained the v29 change; the header bump did not apply in the
 *   original edit and said v28. Caught by Graeme asking whether the
 *   documents were actually current, which is exactly the check the
 *   "DD Mon YYYY vN header on every file" rule exists to make possible.
 *
 * 11 Aug 2026 v28 - logLift() generalised from weight-and-reps to any
 *   metric the exercise actually produces: speed, incline, resistance
 *   level, distance, duration, band tension, free note. liftLogEnabled
 *   now defaults true -- a recording feature that is off by default is
 *   one nobody uses.
 *
 * 11 Aug 2026 v27 - capability{} values are strings, not booleans, so a
 *   wheelchair user can answer "No" rather than approximating themselves
 *   to "not easily". Adds needsSeated to capabilityProfile().
 *
 * 11 Aug 2026 v26 - CAP-3. New trainingIntent field
 *   ('improve' | 'maintain' | 'recover'). Intent, never trajectory --
 *   the app may observe direction, it must never narrate it.
 *
 * 11 Aug 2026 v25 - CAP-1. New capability{} field and
 *   capabilityProfile(), answering "if we are not age restricting, how
 *   do we ensure the appropriate level for that user?". Four questions
 *   measuring capacity rather than frequency. See getDefaults().
 *
 * 11 Aug 2026 v24 - Empty-session guard in logActivity(). Opening a
 *   session and exiting without completing anything wrote an activity
 *   entry. Guarded at the single write path rather than across the ten
 *   views that share the savePartialSession() pattern.
 *
 * 11 Aug 2026 v23
 *
 * 11 Aug 2026 v23 - CONT-2. New field sessionVariety, closing the
 *   "novelty vs predictability has no explicit preference capture" gap
 *   the persona matrix has carried open since 05 Jul. See getDefaults()
 *   for the full reasoning.
 *
 * 11 Aug 2026 v22
 *
 * 11 Aug 2026 v22 - CONT-1. New field exerciseHistory, plus
 *   recordExercises()/exerciseStats()/lastPerformance() helpers.
 *
 *   WHY THIS EXISTS. Until now the product recorded that a session
 *   happened and how many exercises it contained -- activityLog entries
 *   carry `exercisesCount: 3`, a number -- and never which exercises
 *   they were. Nothing anywhere persisted what a person had actually
 *   done.
 *
 *   That single absence is why session selection had no choice but to
 *   be random over 497 exercises, and therefore why the product could
 *   not support progressive overload (you cannot get stronger at an
 *   exercise you meet once), skill acquisition (you cannot correct a
 *   fault you never repeat, which makes the whole watchOut library
 *   decorative), or familiarity (the nervous beginner needs to
 *   recognise the session, and constant novelty is exciting only for
 *   the already-confident).
 *
 *   exerciseHistory is a compact map keyed by exercise id:
 *     { [exerciseId]: { n, first, last, best } }
 *       n     - times completed, all time
 *       first - ISO timestamp of first completion
 *       last  - ISO timestamp of most recent completion
 *       best  - optional { weight, reps, unit, at } performance note
 *
 *   Deliberately a map rather than an append-only log: selection needs
 *   "how often, how recently" on every candidate on every build, and a
 *   growing array would mean scanning thousands of entries per session
 *   on a phone. The full narrative already lives in activityLog.
 *
 *   PRIVACY NOTE. This records movement only. It is not subject to the
 *   Journal Privacy Rule because it contains no written reflection --
 *   but it is per-exercise behavioural data, so it is never used to
 *   comment on a person's consistency or decline. Locked Principle P4
 *   applies: the app may display, the coach never interprets.
 *
 * 11 Aug 2026 v21 - PT-12, the reader-without-writer sweep. Three changes,
 *   all closing the same pattern rather than another instance of it:
 *   (1) new logExerciseFeedback() — exerciseFeedback has been READ by
 *       applyFeedbackWeighting() since exercises/index.js v1.3 with nothing
 *       ever writing it, so that weighting has never run on real data.
 *   (2) exerciseFeedback declared in getDefaults()/mergeWithDefaults() —
 *       it was read but never declared.
 *   (3) absence.returnCapturedAt declared — written by programmeEngine.js
 *       and surviving only via the ...saved spread, exactly the migration
 *       loss risk PT-10 flagged.
 *
 * 11 Aug 2026 v20 - New fields liftLogEnabled (bool, default false) and
 *   liftLog ({ [exerciseId]: entry[] }), plus logLift()/lastLift() helpers.
 *   PT-4, rescoped from analytics to a memory aid on Graeme's framing:
 *   knowing what you set the machine to last week, not tracking progress.
 *   Governed by locked principle P4 - the app may display load, the coach
 *   never interprets it. lastLift() returns the entry only and deliberately
 *   computes no delta, so there is nothing for a caller to narrate.
 *
 * 11 Aug 2026 v19 - New nested field consent{} (given, at, policyVersion,
 *   ageConfirmed), restoring the legal consent record that has been absent
 *   from live onboarding since OB-THREAD retired welcome.js. See the
 *   getDefaults() note for why it is nested, why it is an affirmative tick
 *   rather than implied consent, and why policyVersion matters. Added to
 *   getDefaults() and mergeWithDefaults() with an explicit guard so a real
 *   record is never overwritten by defaults. ageConfirmed is reserved and
 *   stays null while the age gate is inert.
 *
 * 09 Aug 2026 v18 - New field inStepProgress, for the "In Step" Noticing
 *   Hub feature (Personal tier). Deliberately NOT named with "territory"
 *   anywhere in it — onboarding already owns that word for an unrelated
 *   concept (primaryTerritory/hardBeforeSelections). Shape: unlockedAt
 *   ({ [movementId]: ISO } — gates the 3-day anti-binge cooldown between
 *   scenarios in the same movement), scenarioIndex ({ [movementId]: int }
 *   — cycles through js/data/in-step-scenarios.js's four-scenario pools),
 *   completedCount ({ [movementId]: int } — display only), choiceLog
 *   (array of { movementId, scenarioId, optionId, tag, at } — aggregate
 *   research signal only; never read by coach logic, never surfaced to
 *   the user per-entry, never used to change what's offered next — see
 *   in-step.js header note). Added to getDefaults() and
 *   mergeWithDefaults(), same pattern as noticingProgress (v7) below.
 * 04 Aug 2026 v17 - New field exercisePreferences + setExercisePreference()
 *   helper, applying the already-approved alongside_exercise_skip_
 *   dislike_spec_16may2026_v1.docx to the condition-programme candidate
 *   list. Binary signal only ('avoid'|'less'), not a rating — per spec
 *   §6, no stars, no scores. First real consumer: js/data/
 *   conditionProgrammes.js. The full spec's in-session Skip flow
 *   (gym-programme.js/prescribed-session.js/core-session.js) remains
 *   separate, larger future work — not attempted here.
 * 04 Aug 2026 v16
 *
 * 04 Aug 2026 v16 - Two additions, same day as the condition-programme
 *   build. (1) prescribedExercises entries can now carry an optional
 *   conditionId — additive, nullable, existing entries unaffected —
 *   so a coach-built/coach-recommended/self-built programme can be
 *   scoped to the condition it's actually for, not one shared flat
 *   list. No top-level schema change for this, just documented in
 *   Schema.md (the field lives inside array entries, not getDefaults()).
 *   (2) New top-level field prescribedExercisesActiveCondition —
 *   single-use context flag, set by conditions-update.js's "Build my
 *   own" right before navigating to prescribed.js, read and cleared
 *   immediately by that file so it can never leak into an unrelated
 *   later visit.
 * 04 Aug 2026 v15
 *
 * 04 Aug 2026 v15 - Phase D-1 (schema), Conditions Update. Two new fields:
 *   conditionGoals (felt-sense per-condition goal — 'healed'|'cope'|
 *   'improve' + optional note, new setConditionGoal() helper) and
 *   prescribedExercisesOrigin ('professional'|'self'|null, lets
 *   prescribed.js branch its coach voice correctly depending on entry
 *   context). See Phase D blueprint v2, decisions D-1/D-2. Also caught:
 *   Schema.md had fallen a step behind this file (pendingDoorRoute, v14,
 *   was never documented there) — corrected in the same pass.
 * 04 Aug 2026 v14 - New field pendingDoorRoute: remembers which Home
 *   door a person tapped when that door requires check-in first
 *   (Cardio/Core/Strength, Unsure? Coach decides). Set by today.js,
 *   read and cleared by checkin.js/checkin-mini.js on completion, so
 *   the person lands where they actually meant to go instead of the
 *   generic post-check-in default. Graeme's fix: reaching a session-
 *   generating screen without ever checking in defeats its adaptation.
 * 04 Aug 2026 v13 - New field severePainChoices + recordSeverePainChoice()
 *   helper, for the Severe pain Rest/Adapt choice (coach-proposal.js
 *   v17). One record per date + exact severe-condition-id set — an
 *   active choice log, not a single "last preference" value, so a
 *   changed severe set always re-prompts and history of what was
 *   actually chosen is preserved.
 * 04 Aug 2026 v12 - Home Nav & Conditions Redesign, Phase A (schema-first,
 *   per blueprint alongside_blueprint_home-navigation-conditions_04aug2026_v1.md).
 *   Two new fields: conditionReflections (array — deliberately separate
 *   namespace from journalEntries, NOT subject to the Journal Privacy
 *   Rule, coach-readable by design) and conditionFoldInLevel ('partial'|
 *   'mostly'|'all'|null — the condition-programme fold-in dial setting).
 *   Both added to getDefaults() and mergeWithDefaults(), same pattern as
 *   neighbouring fields. No behaviour change to any existing field.
 * 30 Jul 2026 v11 - logActivity()'s dedupeWindowMs default reduced from
 *   2 minutes to 10 seconds. Found on-device testing yoga-session.js v6:
 *   two genuinely different real completions 83 seconds apart were
 *   silently rejected as a duplicate. See logActivity()'s own changelog
 *   comment below for full reasoning. No other changes.
 * 16 Jul 2026 v10 - logActivity() added (S4-B3-3). Confirmed on-device
 *   duplicate/phantom-write bug in activityLog, discovered during B3-2-Test
 *   and root-caused this session: coach-reflection.js was writing an
 *   incomplete entry the moment an activity type was SELECTED, not when
 *   it was completed. For Gym and Yoga specifically, this produced a
 *   permanent orphaned phantom entry plus a second, separate entry from
 *   genuine completion — two entries per real session, confirmed on-device.
 *   Root cause fixed at the call sites (coach-reflection.js no longer
 *   pre-writes; workout.js and yoga-session.js now create the entry only
 *   at genuine completion, via this new shared function). logActivity()
 *   is the defensive backstop: single write path, dedupe guard against
 *   same-type entries within a short time window. See changelog entries
 *   in coach-reflection.js, workout.js, yoga-session.js, and reflect.js
 *   (all touched this session) for the full picture. Full details:
 *   alongside_session_handoff (B3-3, 16 Jul).
 *
 * 16 Jul 2026 v9 - Empathy Transfer schema pass (S4-B3-2). Five new
 *   top-level fields added to support the 5-stage, session-count-gated
 *   empathy transfer prompt library (alongside_empathy_transfer_prompts_
 *   19may2026_v1.docx), confirmed fully dormant at the schema level by
 *   Session B3 (16 Jul):
 *     empathyTransferStage     integer / 1  - current stage (1-5)
 *     empathyPromptsFired      integer / 0  - total prompts fired, all time
 *     empathyPromptsAtStage    integer / 0  - prompts fired at current stage,
 *                                             resets to 0 on stage advance
 *     lastEmpathyPromptSession integer / 0  - session count at last fire,
 *                                             enforces the 3-4 session gap
 *     empathyLastPrompt        object       - EMP-1. { stage, index,
 *                                             runLength } — which prompt
 *                                             last fired and how many
 *                                             times consecutively. index
 *                                             -1 = none yet.
 *     empathyPromptSkips       integer / 0  - consecutive skip streak (NOT
 *                                             lifetime total - resets to 0
 *                                             on any non-skip response; see
 *                                             reflect.js v2 comments for why)
 *   mergeWithDefaults() updated: all five given explicit type-checked merge
 *   entries, matching the pattern used for mindfulPromptDepth etc., rather
 *   than relying on the top-level spread alone.
 *   getDefaults() updated: all five added at their spec defaults.
 *   All other fields unchanged from v8.
 *
 * 05 Jul 2026 v8 - Schema-first change for My Movement rebuild (agreed
 *   13 May, never built — ground-truthed this session: the movement
 *   identity selector is currently absent from the live settings.js
 *   entirely, not merely single-select).
 *   movementIdentity: string|null -> string[]. Was a single value
 *   (gym|yoga|running|walking|swimming|classes|mixed); now an array so a
 *   user can hold several at once (e.g. gym + running + walking). The
 *   coach rotates suggestions toward whichever selected identity has
 *   been done least recently — computed from activityLog entries by
 *   type, not a new stored field.
 *   mergeWithDefaults() updated: existing single-string values (from
 *   any user who set this before today) are wrapped in a one-item array
 *   rather than discarded, so nobody's prior selection is silently lost.
 *   getDefaults() updated: movementIdentity: [] (was null).
 *   All other fields unchanged from v7.
 *
 * 29 Jun 2026 v7 - OB-THREAD schema pass. Three new fields added to the
 *   onboarding{} nested object:
 *     onboarding.primaryTerritory  (string|null)      — written by thread.js
 *       Step 3b (single territory selection). Read by beat3-scripts.js
 *       getDominantTerritory(). Replaces the old pattern of inferring
 *       dominant territory from hardBeforeSelections[0].
 *     onboarding.threadStartedAt   (ISO string|null)  — written when
 *       thread.js Step 1 renders. Analytics only.
 *     onboarding.threadCompletedAt (ISO string|null)  — written when
 *       thread.js Step 14 completes. Analytics only.
 *   mergeWithDefaults() updated: primaryTerritory, threadStartedAt, and
 *   threadCompletedAt picked up by the existing onboarding{} spread — no
 *   additional explicit handling needed beyond adding to defaults.
 *   All other fields unchanged from v6.
 *
 * 23 Jun 2026 v6 - Phase 5 schema pass. All 36 new fields added in a single
 *   write. Four new nested objects: onboarding{} (Beat fields — onboardingComplete
 *   and onboardingStep remain top-level), checkin{} (engine state — lastCheckin
 *   and checkinHistory unchanged), absence{} (return journey context),
 *   noticingProgress{} (territory and series tracking).
 *   New top-level fields: fitnessLevel, mindfulPromptDepth, mindfulPromptFrequency,
 *   waterReminderEnabled, lastWaterReminder.
 *   Nested additions: lifestyle.exerciseHistory, lifestyle.returningAfter,
 *   activeProgramme.weekPlan, activeProgramme.sessionSequence,
 *   activeProgramme.missedSessions, activeProgramme.phase,
 *   activeProgramme.midProgrammeGlanceShown, activeProgramme.programmeReflectionShown,
 *   community{} (credits, impact), annualReflection{}.
 *   journalEntries entries: hasProgressSignal (bool) added at save time by signal-words.js.
 *   coachStyle field added (was missing from v5 getDefaults — existed in store but
 *   not initialised). age field deprecated — kept for migration only.
 *
 * 22 Jun 2026 v5 - Critical bug fix: checkinHistory type check in
 *   mergeWithDefaults() was checking Array.isArray(saved.checkinHistory)
 *   which returned false for the correct object shape { "YYYY-MM-DD": {...} }
 *   and reset it to [] on every app initialisation, destroying all check-in
 *   data on reload. Fixed to preserve the object correctly.
 *   ageBand added to getDefaults() — was being used throughout but missing
 *   from defaults, causing undefined reads on fresh installs.
 *
 * 15 Jun 2026 v4 - Noticing Hub schema pass (S4-NH-SCHEMA).
 * 13 Jun 2026 v3 - Weekly Plan shape finalised (S4-WP prep, schema 1.6).
 * 12 Jun 2026 v2 - S4-4 addition: lastCheckin.timestamp.
 * 12 Jun 2026 v1 - Consolidated schema pass.
 *
 * Handles localStorage with simple get/set API.
 */

export const store = {

  STORAGE_KEY: 'alongside_user',
  data: null,

  init() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        this.data = this.mergeWithDefaults(parsed);
      } else {
        this.data = this.getDefaults();
      }
    } catch (e) {
      console.error('Store: Error loading data', e);
      this.data = this.getDefaults();
    }
    this._youngNoWeight();
    console.log('📦 Store initialised');
  },

  /**
   * Merge saved data with defaults so new schema fields appear
   * for users who onboarded before this version was deployed.
   * Existing data is never overwritten — only missing keys are filled.
   *
   * v9: empathyTransferStage, empathyPromptsFired, empathyPromptsAtStage,
   * lastEmpathyPromptSession, empathyPromptSkips are all new integer
   * fields — every existing user gets the spec defaults (stage 1, all
   * counters 0) since none of them can have fired a prompt that never
   * existed.
   * v8: movementIdentity migrated from string|null to string[]. Any
   * existing single value is wrapped, not dropped.
   * v7: primaryTerritory, threadStartedAt, threadCompletedAt are string|null
   * fields inside onboarding{}. They are picked up safely by the existing
   * onboarding{} spread — no additional explicit handling needed.
   */
  /**
   * AGE-1, 14 Aug 2026. Old age bands to new.
   *
   * The old chips were decade bands anchored at 0 ('30s' = 30-39); the new
   * ones are anchored at 5 ('35-44'). Those never align, so every mapping
   * below is a judgement rather than a translation. Each old band maps to
   * whichever new band contains its MIDPOINT, which is consistent and
   * happens to be conservative where it matters: '60s' (midpoint 65) lands
   * in '65-74', so somebody who was inside the capability age trigger
   * before is still inside it afterwards.
   *
   * 'under-20' maps to '18-24' because the product is 18+ and there is no
   * band below it. That is the one mapping that could be wrong about a
   * real person rather than merely imprecise, and it resolves in the
   * direction of treating them as an adult, which is what the Terms will
   * say they are.
   */
  _migrateAgeBand(v) {
    const MAP = {
      'under-20': '18-24',
      '20s':      '25-34',
      '30s':      '35-44',
      '40s':      '45-54',
      '50s':      '55-64',
      '60s':      '65-74',
      '70plus':   '75plus',
      // settings.js wrote LABELS as values until AGE-1. Anyone who edited
      // their age in Settings has one of these stored, matching nothing.
      'Under 20': '18-24',
      '20s ':     '25-34',
      '70+':      '75plus',
      'Prefer not to say': 'prefer-not',
    };
    return MAP[v] || v;
  },

  /**
   * CHECKIN-2a. Condition lifecycle metadata.
   *
   * WHY THIS IS A PARALLEL MAP AND NOT A RESHAPED `conditions`. The
   * blueprint specced `conditions` becoming an array of records. Building
   * it found 25 readers across 15 files, every one of them treating it as
   * an array of string ids -- session-builder, six session views, the
   * check-in, onboarding, reflect, practices, the exercise index. Reshaping
   * the field breaks all of them, and a reader missed is a condition that
   * silently stops reaching a caution check. That is the worst possible
   * failure for this feature.
   *
   * It is also the better design. `conditions` means "which conditions is
   * this person currently carrying", which is exactly what those 25 sites
   * want. Lifecycle -- when it arrived, how, whether it is still live -- is
   * a separate concern with one reader. Keeping them apart leaves every
   * existing call site correct and untouched.
   *
   * DORMANT CONDITIONS LEAVE `conditions` AND STAY IN `conditionMeta`.
   * So `conditions` is always "active right now", which is what every
   * reader already assumes. Reactivation pushes the id back.
   *
   * IDEMPOTENT. Runs on every load, not once behind a flag.
   *
   * addedAt is null for anything already on disk and MUST STAY NULL.
   * Unknown history must never make a condition eligible for the
   * CHECKIN-2b resolution ask -- inventing today as the start date would
   * make every long-standing condition look brand new.
   */
  // CR-1, 06 Sep 2026. `chronic-fatigue` -> `persistent-fatigue`.
  //
  // ONE-WAY, AND DELIBERATELY THE LESS RESTRICTIVE OF THE TWO TARGETS.
  // The old id covered both persistent tiredness and ME/CFS. Nobody who
  // stored it was ever asked which they meant, so this migration cannot
  // know. It maps everyone to `persistent-fatigue`, NEVER to `me-cfs`.
  //
  // WHY THAT DIRECTION. Migrating someone into an excluded state without
  // asking would silently withdraw the product from a person who never
  // agreed to the question -- worse than leaving them in the adaptive
  // model they have been using. New users get the three-way choice at
  // onboarding; existing users are re-asked at their next conditions
  // update, where they answer for themselves. This is the only honest
  // reading of a value that was never specific enough to act on.
  _migrateConditionIds(conditions) {
    if (!Array.isArray(conditions)) return conditions;
    const MAP = { 'chronic-fatigue': 'persistent-fatigue' };
    const out = [];
    for (const id of conditions) {
      if (typeof id !== "string") continue;
      const mapped = MAP[id] || id;
      if (!out.includes(mapped)) out.push(mapped);
    }
    return out;
  },

  /** Mirrors _migrateConditionIds across conditionMeta keys, so lifecycle
   *  history survives the rename instead of being orphaned. */
  _migrateConditionMetaKeys(meta) {
    if (!meta || typeof meta !== "object" || Array.isArray(meta)) return meta;
    const MAP = { 'chronic-fatigue': 'persistent-fatigue' };
    const out = {};
    for (const [id, m] of Object.entries(meta)) {
      const mapped = MAP[id] || id;
      // An existing record for the new id wins: it was written by a real
      // answer, where the migrated one is inferred.
      if (mapped in out) continue;
      out[mapped] = m;
    }
    for (const [id, m] of Object.entries(meta)) {
      if (!MAP[id] && id in out) out[id] = m;
    }
    return out;
  },

  _migrateConditionMeta(meta, conditions) {
    const out = (meta && typeof meta === "object" && !Array.isArray(meta)) ? { ...meta } : {};
    for (const id of (Array.isArray(conditions) ? conditions : [])) {
      if (typeof id !== "string") continue;
      const m = out[id];
      out[id] = {
        addedAt:    (m && m.addedAt)    ?? null,
        source:     (m && m.source)     ?? "onboarding",
        status:     (m && m.status === "dormant") ? "dormant" : "active",
        dormantAt:  (m && m.dormantAt)  ?? null,
        lastSoreAt: (m && m.lastSoreAt) ?? null,
        reportDays: (m && Number.isFinite(m.reportDays)) ? m.reportDays : 0,
        quietRun:   (m && Number.isFinite(m.quietRun))   ? m.quietRun   : 0,
        asks:       (m && Number.isFinite(m.asks))       ? m.asks       : 0
      };
    }
    // Dormant records are kept even though their id has left `conditions`.
    // Deleting them would lose the history and force a re-declaration.
    for (const [id, m] of Object.entries(out)) {
      if (!m || typeof m !== "object") { delete out[id]; continue; }
      out[id].status = m.status === "dormant" ? "dormant" : (out[id].status || "active");
    }
    return out;
  },

  /** LIFT-UNIT, v117. A lift saved as 'st' (when the lifting unit was the
   *  body-weight unit) was a gym weight typed under the wrong label: kg. */
  _stoneLiftsToKg(log) {
    const out = {};
    for (const [id, list] of Object.entries(log)) {
      out[id] = Array.isArray(list) ? list.map(e => (e && e.unit === 'st') ? { ...e, unit: 'kg' } : e) : list;
    }
    return out;
  },

  _stoneBestsToKg(bests) {
    if (!bests || typeof bests !== 'object') return bests;
    const out = {};
    for (const [id, m] of Object.entries(bests)) {
      out[id] = (m && m.weight && m.weight.unit === 'st') ? { ...m, weight: { ...m.weight, unit: 'kg' } } : m;
    }
    return out;
  },

  /** LIFT-UNIT, v117. The unit for weights lifted: the person's choice,
   *  else lb for a body weight shown in lb or a phone set to the United
   *  States, else kg. Never stone. */
  liftUnit() {
    const chosen = this.get('liftUnit');
    if (chosen === 'kg' || chosen === 'lb') return chosen;
    if (this.data && this.data.weightUnit === 'lb') return 'lb';
    try {
      const lang = (typeof navigator !== 'undefined' && (navigator.language || '')) || '';
      if (/-(US|LR|MM)$/i.test(lang)) return 'lb';
    } catch (e) { /* no navigator */ }
    return 'kg';
  },

  mergeWithDefaults(saved) {
    const defaults = this.getDefaults();
    return this._cleanP28(this._cleanPlannedFor(this._cleanTrendFields(this._cleanPathFields(this._expireOldScores(this._repairSessionTypes(this._dropRetired({
      ...defaults,
      ...saved,

      // AGE-1. Runs before the spread's ageBand would win.
      ageBand: saved.ageBand ? this._migrateAgeBand(saved.ageBand) : defaults.ageBand,

      // LIFT-UNIT, v117. Only 'kg' or 'lb' is a choice.
      liftUnit: (saved.liftUnit === 'kg' || saved.liftUnit === 'lb') ? saved.liftUnit : null,
      coachVoice: saved.coachVoice === 'on' ? 'on' : 'off',   // v122 (P-28)

      // CR-1. Runs before the spread's `conditions` would win. Shape is
      // still not reshaped (CHECKIN-2a) -- only ids are renamed.
      conditions: saved.conditions
        ? this._migrateConditionIds(saved.conditions)
        : defaults.conditions,

      // CHECKIN-2a. `conditions` is deliberately NOT reshaped -- see
      // _migrateConditionMeta. Lifecycle lives alongside it.
      // CR-1: keys are renamed first so history survives the split.
      conditionMeta: this._migrateConditionMeta(
        this._migrateConditionMetaKeys(saved.conditionMeta),
        this._migrateConditionIds(saved.conditions)
      ),

      // SMOOTH-P4c. Only well-formed records survive a load.
      conditionsResolved: Array.isArray(saved.conditionsResolved)
        ? saved.conditionsResolved.filter(r => r && typeof r.id === 'string' && r.id && typeof r.resolvedAt === 'string')
        : [],

      // ── ONBOARDING (top-level flags stay top-level) ───────────
      // v7: primaryTerritory, threadStartedAt, threadCompletedAt
      //     are string|null — picked up safely by the spread below.
      onboarding: (saved.onboarding && typeof saved.onboarding === 'object')
        ? {
            ...defaults.onboarding,
            ...saved.onboarding,
            hardBeforeSelections: Array.isArray(saved.onboarding.hardBeforeSelections)
              ? saved.onboarding.hardBeforeSelections
              : [],
            flow: saved.onboarding.flow === 'short' ? 'short' : null   // P-46 (v132)
          }
        : defaults.onboarding,

      // ── LIFT LOG (v20) ────────────────────────────────────────
      // Default changed false -> true, 11 Aug 2026. Graeme: "I would like
      // an option to add details into the card... Not after the session,
      // straight in the card before clicking next. I'll never remember
      // otherwise." A recording feature that is off by default is a
      // recording feature nobody uses, and the note is only useful if it
      // exists by the time the exercise comes round again. Still
      // switchable off in Settings, and every field remains optional --
      // nothing is ever required to complete a session.
      liftLogEnabled: typeof saved.liftLogEnabled === 'boolean' ? saved.liftLogEnabled : true,
      liftLog: (saved.liftLog && typeof saved.liftLog === 'object' && !Array.isArray(saved.liftLog))
        ? this._stoneLiftsToKg(saved.liftLog)
        : {},

      // PB-1
      personalBests: (saved.personalBests && typeof saved.personalBests === 'object'
                      && !Array.isArray(saved.personalBests))
        ? this._stoneBestsToKg(saved.personalBests)
        : {},
      showPersonalBests: typeof saved.showPersonalBests === 'boolean'
        ? saved.showPersonalBests
        : false,

      // ── CONSENT (v19) ─────────────────────────────────────────
      // Never overwrite a real consent record with defaults — an existing
      // user's timestamp and policyVersion are a legal audit trail.
      // v134 (P-41): the age group, cleaned field by field (_cleanAgeGroup).
      consent: this._cleanAgeGroup((saved.consent && typeof saved.consent === 'object')
        ? { ...defaults.consent, ...saved.consent,
            health: { ...defaults.consent.health,
                      ...((saved.consent.health && typeof saved.consent.health === 'object') ? saved.consent.health : {}) } }
        : defaults.consent),

      // ── PROFILE ───────────────────────────────────────────────
      fitnessLevel: saved.fitnessLevel || null,

      // ── LIFESTYLE (existing spread + two new fields) ──────────
      lifestyle: {
        ...defaults.lifestyle,
        ...(saved.lifestyle || {}),
        exerciseHistory: saved.lifestyle?.exerciseHistory || null,
        returningAfter:  saved.lifestyle?.returningAfter  || null
      },

      // ── ACTIVE PROGRAMME (existing spread + six new fields) ───
      activeProgramme: {
        ...defaults.activeProgramme,
        ...(saved.activeProgramme || {}),
        measurementsOptIn: Array.isArray(saved.strategicGoal?.measurementsOptIn)
          ? saved.strategicGoal.measurementsOptIn
          : [],
        sessionSequence: Array.isArray(saved.activeProgramme?.sessionSequence)
          ? saved.activeProgramme.sessionSequence
          : [],
        missedSessions: Array.isArray(saved.activeProgramme?.missedSessions)
          ? saved.activeProgramme.missedSessions
          : []
      },

      // ── STRATEGIC GOAL ────────────────────────────────────────
      //
      // TARGET-4, 17 Aug 2026. ONE-WAY MIGRATION, top level -> here.
      //
      // `targetDate` and `targetDescription` existed in TWO places:
      // top level, written by onboarding's goal-setup.js, and inside
      // strategicGoal, which is the structured home everything newer
      // reads. My Programme read only the second and so showed nothing
      // to anybody who set a date at onboarding (TARGET-3), and
      // workoutGenerator read a third spelling that never existed at all
      // (GOAL-2). Four names for one idea.
      //
      // TARGET-3 made the readers tolerant. That stopped the bug but
      // left the divergence: two fields, either editable, silently
      // drifting apart. This closes it at the source.
      //
      // ONE WAY, and only into an EMPTY field. The top-level pair is
      // never written back to and never overwrites an answer somebody
      // gave later -- a migration that can overwrite is a migration that
      // will, on the day somebody edits the newer field first.
      //
      // It runs on every load and is idempotent: once strategicGoal
      // holds a value, the copy stops happening.
      strategicGoal: (() => {
        //
        // R1-a, 21 Aug 2026. `review` is guarded explicitly rather than
        // left to the spread. The spread above takes saved values
        // wholesale, so a corrupt or half-written `review` -- a string,
        // null, an object with `outcomes` missing -- would pass straight
        // through and throw at the first `.outcomes.push()`. Same
        // treatment measurementsOptIn already gets, and for the same
        // reason.
        const savedReview = saved.strategicGoal?.review;
        const sg = {
          ...defaults.strategicGoal,
          ...(saved.strategicGoal || {}),
          measurementsOptIn: Array.isArray(saved.strategicGoal?.measurementsOptIn)
            ? saved.strategicGoal.measurementsOptIn
            : [],
          review: {
            lastOfferedAt: (savedReview && typeof savedReview === 'object' && typeof savedReview.lastOfferedAt === 'string')
              ? savedReview.lastOfferedAt
              : null,
            outcomes: (savedReview && typeof savedReview === 'object' && Array.isArray(savedReview.outcomes))
              ? savedReview.outcomes
              : []
          }
        };
        if (!sg.targetDescription && typeof saved.targetDescription === 'string' && saved.targetDescription) {
          sg.targetDescription = saved.targetDescription;
        }
        if (!sg.targetDate && saved.targetDate) {
          sg.targetDate = saved.targetDate;
        }
        return sg;
      })(),

      // ── PROGRESS / ACTIVITY LOGS ──────────────────────────────
      exerciseFeedback:    Array.isArray(saved.exerciseFeedback)    ? saved.exerciseFeedback    : [],
      // MHRA-WORDING W9 (29 Nov 2026). A programme session keeps no
      // soreness levels: a dated record of soreness is close to monitoring
      // an injury. Dropped from old entries, as painChange was (W4-8).
      progressLog:         Array.isArray(saved.progressLog)
                             ? saved.progressLog.map(e => { if (!e || typeof e !== 'object' || !('conditionScores' in e)) return e; const { conditionScores, ...rest } = e; return rest; })
                             : [],
      // v146, N10. An entry's intervals are kept only when they are sound.
      prescribedExercises: Array.isArray(saved.prescribedExercises)
                             ? saved.prescribedExercises.map(e => { if (!e || typeof e !== 'object' || !('intervals' in e)) return e; const iv = sanitizeIntervals(e.intervals); const { intervals, ...rest } = e; return iv ? { ...rest, intervals: iv } : rest; })
                             : [],
      // W4-8. No sore-area answer is kept with a session (it made a
      // session-by-session record of a sore area). Dropped from old entries.
      activityLog:         Array.isArray(saved.activityLog)
                             ? saved.activityLog.map(e => { if (!e || typeof e !== 'object' || !('painChange' in e)) return e; const { painChange, ...rest } = e; return rest; })
                             : [],
      journalEntries:      Array.isArray(saved.journalEntries)       ? saved.journalEntries       : [],

      // ── CHECK-IN ENGINE ───────────────────────────────────────
      checkin: (saved.checkin && typeof saved.checkin === 'object')
        ? {
            ...defaults.checkin,
            ...saved.checkin,
            openingModeHistory: Array.isArray(saved.checkin.openingModeHistory)
              ? saved.checkin.openingModeHistory
              : []
          }
        : defaults.checkin,

      // ── MINDFUL PROMPT ENGINE ─────────────────────────────────
      mindfulPromptDepth:     typeof saved.mindfulPromptDepth === 'number'
                                ? saved.mindfulPromptDepth
                                : 1,
      mindfulPromptFrequency: saved.mindfulPromptFrequency || 'automatic',

      // ── EMPATHY TRANSFER (new, v9) ─────────────────────────────
      empathyTransferStage: typeof saved.empathyTransferStage === 'number'
        ? saved.empathyTransferStage
        : 1,
      empathyPromptsFired: typeof saved.empathyPromptsFired === 'number'
        ? saved.empathyPromptsFired
        : 0,
      empathyPromptsAtStage: typeof saved.empathyPromptsAtStage === 'number'
        ? saved.empathyPromptsAtStage
        : 0,
      lastEmpathyPromptSession: typeof saved.lastEmpathyPromptSession === 'number'
        ? saved.lastEmpathyPromptSession
        : 0,
      lastEmpathyPromptAt: typeof saved.lastEmpathyPromptAt === 'string'
        ? saved.lastEmpathyPromptAt
        : null,
      // proposalBias: removed v79 (work list 2e). See _dropRetired().
      empathyPromptSkips: typeof saved.empathyPromptSkips === 'number'
        ? saved.empathyPromptSkips
        : 0,
      // EMP-1. Shape-validated as a whole, not field by field: a partial
      // object here is worse than none, because runLength would then be
      // counting a prompt that stage/index no longer identifies.
      // GM-1. Grounding moments. One object rather than four flat fields:
      // they are only read and written together, and a partial update
      // would leave dismissed[] describing a state the rest no longer
      // matches. Same reasoning as empathyLastPrompt below.
      grounding: (saved.grounding && typeof saved.grounding === 'object')
        ? {
            lastSession: typeof saved.grounding.lastSession === 'number' ? saved.grounding.lastSession : 0,
            lastId:      typeof saved.grounding.lastId === 'string'      ? saved.grounding.lastId      : null,
            shown:       Array.isArray(saved.grounding.shown)     ? saved.grounding.shown     : [],
            dismissed:   Array.isArray(saved.grounding.dismissed) ? saved.grounding.dismissed : [],
          }
        : { lastSession: 0, lastId: null, shown: [], dismissed: [] },
      empathyLastPrompt: (saved.empathyLastPrompt
          && typeof saved.empathyLastPrompt === 'object'
          && typeof saved.empathyLastPrompt.stage === 'number'
          && typeof saved.empathyLastPrompt.index === 'number'
          && typeof saved.empathyLastPrompt.runLength === 'number')
        ? saved.empathyLastPrompt
        : { stage: 0, index: -1, runLength: 0 },

      // ── LAST CHECK-IN ─────────────────────────────────────────
      lastCheckin: (saved.lastCheckin && typeof saved.lastCheckin === 'object')
        ? {
            ...defaults.lastCheckin,
            ...saved.lastCheckin,
            unwell:          saved.lastCheckin.unwell          ?? false,
            timestamp:       saved.lastCheckin.timestamp       ?? null
          }
        : defaults.lastCheckin,

      // ── CHECK-IN HISTORY (plain object, not array) ────────────
      checkinHistory: (saved.checkinHistory
        && typeof saved.checkinHistory === 'object'
        && !Array.isArray(saved.checkinHistory))
          ? saved.checkinHistory
          : {},

      // ── ABSENCE AND RETURN ────────────────────────────────────
      absence: (saved.absence && typeof saved.absence === 'object')
        ? { ...defaults.absence, ...saved.absence }
        : defaults.absence,

      // ── NOTICING HUB ──────────────────────────────────────────
      noticingWeekInCycle:   saved.noticingWeekInCycle   || 1,
      noticingLastTriggered: saved.noticingLastTriggered || null,

      // ── NOTICING PROGRESS ─────────────────────────────────────
      noticingProgress: (saved.noticingProgress && typeof saved.noticingProgress === 'object')
        ? {
            ...defaults.noticingProgress,
            ...saved.noticingProgress,
            territoriesVisited: Array.isArray(saved.noticingProgress.territoriesVisited)
              ? saved.noticingProgress.territoriesVisited
              : [],
            seriesProgress:   (saved.noticingProgress.seriesProgress
                                && typeof saved.noticingProgress.seriesProgress === 'object')
                                ? saved.noticingProgress.seriesProgress
                                : {},
            seriesUnlockedAt: (saved.noticingProgress.seriesUnlockedAt
                                && typeof saved.noticingProgress.seriesUnlockedAt === 'object')
                                ? saved.noticingProgress.seriesUnlockedAt
                                : {}
          }
        : defaults.noticingProgress,

      // ── IN STEP PROGRESS ───────────────────────────────────────
      // v123 (P-28 FINISH): the programme only. The old room's four fields
      // (unlockedAt, scenarioIndex, completedCount, choiceLog) are not
      // carried over, so they leave the phone on the next load.
      inStepProgress: (saved.inStepProgress && typeof saved.inStepProgress === 'object')
        ? {
            // v122: made safe in _cleanP28()
            programme: saved.inStepProgress.programme
          }
        : defaults.inStepProgress,

      // v101 B4. Each part checked; anything malformed falls back.
      messages: (saved.messages && typeof saved.messages === 'object')
        ? {
            list:      Array.isArray(saved.messages.list)      ? saved.messages.list      : [],
            fetchedAt: typeof saved.messages.fetchedAt === 'string' ? saved.messages.fetchedAt : null,
            read:      Array.isArray(saved.messages.read)      ? saved.messages.read      : [],
            dismissed: Array.isArray(saved.messages.dismissed) ? saved.messages.dismissed : [],
            newsOn:    saved.messages.newsOn === true,
          }
        : { list: [], fetchedAt: null, read: [], dismissed: [], newsOn: false },
      // v102 B5.
      evidence: {
        surveyDone:  saved.evidence?.surveyDone === true,
        figuresDone: saved.evidence?.figuresDone === true,
      },

      // ── JOURNAL SETTINGS ──────────────────────────────────────
      journalSettings: (saved.journalSettings && typeof saved.journalSettings === 'object')
        ? {
            ...defaults.journalSettings,
            ...saved.journalSettings,
            // v100 BUNDLE-TRUE: the old default, unchangeable in the app, is
            // migrated to none ticked; any other list is the person's.
            categoryPrefs: Array.isArray(saved.journalSettings.categoryPrefs)
              ? (saved.journalSettings.categoryPrefs.join(',') === 'life,movement,environment,nature,health'
                  ? [] : saved.journalSettings.categoryPrefs)
              : defaults.journalSettings.categoryPrefs
          }
        : defaults.journalSettings,

      // ── NOTICING PREFERENCES ──────────────────────────────────
      noticingPreferences: (saved.noticingPreferences && typeof saved.noticingPreferences === 'object')
        ? { ...defaults.noticingPreferences, ...saved.noticingPreferences }
        : defaults.noticingPreferences,

      // ── SESSION BUILDER ───────────────────────────────────────
      generatedSession: saved.generatedSession || { session: null, builtAt: null, inputs: {} },

      guidanceShownAt: saved.guidanceShownAt || null,

      // PURPOSE-ASK, 16 Sep 2026. The answer to "what's today for?" --
      // arc | niggle | area | general | gentle -- and the body area it
      // concerns, where one applies. Both cleared at the start of every
      // check-in.
      todayPurpose:     null,
      todayPurposeArea: null,
      // AROUND-AREA, 16 Sep 2026. The FORM they answered, before
      // translation. requestedSessionType holds what it becomes; this
      // holds what they said. "Build strength around it" and "strength"
      // both become a session type, and only this tells them apart --
      // which the proposal line needs, because that difference is the
      // whole point of the recommendation.
      todayForm:        null,

      // ASK-KIND, 16 Sep 2026. A session type the person asked for
      // instead of the one the arc chose, or null. Spends ONE session
      // differently; it does not edit the arc, and the arc resumes as
      // soon as it is cleared.
      requestedSessionType: null,

      // W3-21. Where "I know what I want" asked for today's plan. Read once
      // and cleared by the plan, so looking does not change the default.
      requestedLocation: null,

      // D-6 WEEK-SHAPE. The shape of the person's week (data/week-shape-model.js),
      // or null. And Home's request for today's plan from it, read once and
      // cleared by the plan.
      weekShape: null,
      weekDayRequest: null,
      // P-31. Little and often's choices, and this week's changes (Change today).
      myExercisesOnHome: {},
      // v138 (P-37): Choose the days for a Mornings or Evenings list, and whose turn it is.
      onHomeDays: {},
      onHomeTurns: {},
      daySetChoices: {},
      planTrial: {},
      account: {},
      planPayment: {},
      weekChanges: null,

      // D-7 PLAN-IMPORT. Which group of My exercises the player plays
      // (a group name), or null for all of them. Set by every Start.
      myExercisesGroup: null,

      // EXIT-LOOP, 16 Sep 2026. ISO timestamp of the last "exit without
      // saving", or null. Compared against lastProposalDate, so a NEWER
      // proposal clears it without needing to be reset anywhere.
      declinedProposalAt: null,

      // ARC-EVERYTHING. Capability strands, dated like zonesWorked.
      // Nested under arc so it shares the arc's lifecycle: a new arc
      // starts with a clean slate rather than inheriting credit from
      // the one before it.

      // PURPOSE-ASK. Why today's session, and where, as they said it.
      todayPurpose:     saved.todayPurpose     || null,
      todayForm:        saved.todayForm        || null,
      todayPurposeArea: saved.todayPurposeArea || null,

      // ASK-KIND. The kind of session the person asked for, for today.
      requestedSessionType: saved.requestedSessionType || null,
      requestedLocation: ["home", "gym", "outside"].includes(saved.requestedLocation) ? saved.requestedLocation : null,

      // D-6. Made safe on every load: a malformed week is dropped, never coerced.
      weekShape: sanitizeWeekShape(saved.weekShape),
      weekDayRequest: sanitizeWeekDayRequest(saved.weekDayRequest),
      // P-31. Made safe on every load; an earlier week's changes load as null.
      myExercisesOnHome: sanitizeOnHome(saved.myExercisesOnHome),
      onHomeDays: sanitizeOnHomeDays(saved.onHomeDays, sanitizeOnHome(saved.myExercisesOnHome)),
      onHomeTurns: sanitizeOnHomeTurns(saved.onHomeTurns),
      daySetChoices: sanitizeDaySetChoices(saved.daySetChoices),
      planTrial: sanitizePlanTrial(saved.planTrial),
      account: sanitizeAccount(saved.account),
      planPayment: sanitizePlanPayment(saved.planPayment),
      weekChanges: sanitizeWeekChanges(saved.weekChanges, sanitizeWeekShape(saved.weekShape)),
      // P-39 (v125). Made safe on every load.
      myMove: this.cleanMyMove(saved.myMove),
      ownPrevious: this.cleanOwnPrevious(saved.ownPrevious),
      liveLinks: this.cleanLiveLinks(saved.liveLinks),
      liveInbox: this.cleanLiveInbox(saved.liveInbox),
      askLater: this.cleanAskLater(saved.askLater),   // P-46 (v132)
      myExercisesGroup: typeof saved.myExercisesGroup === "string" && saved.myExercisesGroup.trim()
        ? saved.myExercisesGroup.replace(/[<>]/g, "").slice(0, 40) : null,

      // EXIT-LOOP. When a proposal was last declined, so Home can tell
      // "interrupted, take me back" from "no, not this one".
      declinedProposalAt: saved.declinedProposalAt || null,

      // SAVE-HANDOFF. A malformed handoff is discarded rather than
      // coerced -- offering to save something unreadable is worse than
      // not offering.
      lastFinishedSession: (saved.lastFinishedSession && typeof saved.lastFinishedSession === "object")
        ? saved.lastFinishedSession : null,

      // SAFETY-GATE. Array, not object. A non-array in storage is
      // discarded rather than coerced -- a malformed acknowledgement log
      // is worse than an empty one, because an empty one is honest.
      safetyAckLog: Array.isArray(saved.safetyAckLog) ? saved.safetyAckLog : [],

      // RED-FLAG. An object with the six known keys, or the default.
      redFlag: (saved.redFlag && typeof saved.redFlag === 'object' && !Array.isArray(saved.redFlag))
        ? {
            screenedAt:  typeof saved.redFlag.screenedAt  === 'string' ? saved.redFlag.screenedAt  : null,
            areas:       Array.isArray(saved.redFlag.areas) ? saved.redFlag.areas.filter(a => typeof a === 'string') : [],
            textVersion: typeof saved.redFlag.textVersion === 'string' ? saved.redFlag.textVersion : null,
            level:       ['stop', 'emergency', 'advice'].includes(saved.redFlag.level) ? saved.redFlag.level : null,
            flaggedAt:   typeof saved.redFlag.flaggedAt   === 'string' ? saved.redFlag.flaggedAt   : null,
            clearedAt:   typeof saved.redFlag.clearedAt   === 'string' ? saved.redFlag.clearedAt   : null,
          }
        : { screenedAt: null, areas: [], textVersion: null, level: null, flaggedAt: null, clearedAt: null },

      // PLAYER-1. Defaulted on rehydrate like every other nested object.
      activeClass: saved.activeClass || {
        id: null, lighter: false, sectionIndex: 0, beatIndex: 0, startedAt: null
      },

      // ── CONDITION PAIN SCORES ─────────────────────────────────
      conditionPainScores: (saved.conditionPainScores && typeof saved.conditionPainScores === 'object')
        ? saved.conditionPainScores
        : {},
      conditionPainScoresOn: saved.conditionPainScoresOn || null,   // P13, v83

      // ── CONDITION REFLECTIONS / FOLD-IN (new 04 Aug 2026, Home Nav Phase A) ──
      // conditionReflections: deliberately separate from journalEntries above —
      // not Journal content, coach-readable by design. See schema.md.
      // v81: conditionReflections, conditionFoldInLevel, conditionGoals removed (P0).

      // ── SEVERE PAIN CHOICE (new 04 Aug 2026, Pain Input Redesign follow-up) ──
      // { date: 'YYYY-MM-DD', conditionIds: [...sorted], choice: 'rest'|'adapt',
      //   chosenAt: ISO string }. An explicit, actively-made record — Graeme's
      // framing: the coach offers rest, the user actively chooses, and that
      // choice is logged. Keyed by date + exact severe-condition-id set, so
      // any change re-prompts rather than silently reusing a stale choice.
      severePainChoices: Array.isArray(saved.severePainChoices) ? saved.severePainChoices : [],
      pendingDoorRoute: typeof saved.pendingDoorRoute === 'string' ? saved.pendingDoorRoute : null,
      scopeNoticeDue: saved.scopeNoticeDue === true,
      exerciseHistory: (saved.exerciseHistory && typeof saved.exerciseHistory === 'object' && !Array.isArray(saved.exerciseHistory))
        ? Object.fromEntries(Object.entries(saved.exerciseHistory).map(([id, h]) =>
            [id, (h && h.best && h.best.unit === 'st') ? { ...h, best: { ...h.best, unit: 'kg' } } : h]))
        : {},

      sessionPreset: ['balanced', 'strength', 'mobility'].includes(saved.sessionPreset)
        ? saved.sessionPreset
        : 'balanced',
      sessionVariety: ['familiar', 'balanced', 'varied'].includes(saved.sessionVariety)
        ? saved.sessionVariety
        : 'balanced',

      trainingIntent: ['improve', 'maintain', 'recover'].includes(saved.trainingIntent)
        ? saved.trainingIntent
        : 'improve',

      capability: (saved.capability && typeof saved.capability === 'object')
        ? { ...defaults.capability, ...saved.capability }
        : { ...defaults.capability },

      // YOUR-OWN. Defended on rehydrate: this is read with .filter and
      // .map on the Home screen, and a null or an object from a
      // half-written localStorage would throw before anything renders.
      savedSessions: Array.isArray(saved.savedSessions) ? saved.savedSessions : [],

      exercisePreferences: (saved.exercisePreferences && typeof saved.exercisePreferences === 'object')
        ? saved.exercisePreferences
        : {},

      // PACE-1
      pacing: (saved.pacing && typeof saved.pacing === 'object')
        ? { ...defaults.pacing, ...saved.pacing }
        : { ...defaults.pacing },

      // QUICK-1's sessionPace: removed in v78 -- see mergeWithDefaults().

      // CHAP-1
      programme: (saved.programme && typeof saved.programme === 'object')
        ? {
            ...defaults.programme,
            ...saved.programme,
            presentation: ['chapters', 'blocks'].includes(saved.programme.presentation)
              ? saved.programme.presentation
              : defaults.programme.presentation,
            chaptersDone: Array.isArray(saved.programme.chaptersDone)
              ? saved.programme.chaptersDone : []
          }
        : { ...defaults.programme, chaptersDone: [] },
      weekFocus: (saved.weekFocus && typeof saved.weekFocus === 'object')
        ? { ...defaults.weekFocus, ...saved.weekFocus }
        : { ...defaults.weekFocus },

      // ASSESS-1
      assessment: (saved.assessment && typeof saved.assessment === 'object')
        ? {
            ...defaults.assessment,
            ...saved.assessment,
            history: Array.isArray(saved.assessment.history) ? saved.assessment.history : []
          }
        : { ...defaults.assessment, history: [] },
      sessionMode: ['coach-led', 'coach-supported', 'free-hand'].includes(saved.sessionMode)
        ? saved.sessionMode
        : defaults.sessionMode,

      // ── WEEKLY PLAN ───────────────────────────────────────────
      weeklyPlan: (saved.weeklyPlan && typeof saved.weeklyPlan === 'object')
        ? {
            ...defaults.weeklyPlan,
            ...saved.weeklyPlan,
            days: (saved.weeklyPlan.days && typeof saved.weeklyPlan.days === 'object')
              ? Object.fromEntries(
                  Object.keys(defaults.weeklyPlan.days).map(day => [
                    day,
                    { ...defaults.weeklyPlan.days[day], ...(saved.weeklyPlan.days[day] || {}) }
                  ])
                )
              : defaults.weeklyPlan.days
          }
        : defaults.weeklyPlan,

      // ── NOTIFICATIONS ─────────────────────────────────────────
      checkInNotification: (saved.checkInNotification && typeof saved.checkInNotification === 'object')
        ? { ...defaults.checkInNotification, ...saved.checkInNotification }
        : defaults.checkInNotification,

      // ── WELLBEING ─────────────────────────────────────────────
      safeguarding: (saved.safeguarding && typeof saved.safeguarding === 'object')
        ? { ...defaults.safeguarding, ...saved.safeguarding }
        : defaults.safeguarding,

      weeklyReview: (saved.weeklyReview && typeof saved.weeklyReview === 'object')
        ? { ...defaults.weeklyReview, ...saved.weeklyReview }
        : defaults.weeklyReview,

      weightLog: Array.isArray(saved.weightLog) ? saved.weightLog : [],
      waterLog:  Array.isArray(saved.waterLog)  ? saved.waterLog  : [],

      waterSettings: (saved.waterSettings && typeof saved.waterSettings === 'object')
        ? { ...defaults.waterSettings, ...saved.waterSettings }
        : defaults.waterSettings,

      // ── WATER REMINDER ────────────────────────────────────────
      waterReminderEnabled: typeof saved.waterReminderEnabled === 'boolean'
        ? saved.waterReminderEnabled
        : false,
      lastWaterReminder: saved.lastWaterReminder || null,

      // ── COACH OFFERS / UNWELL MODE / FOOD ────────────────────
      coachOffers: (saved.coachOffers && typeof saved.coachOffers === 'object')
        ? {
            shown:    { ...(saved.coachOffers.shown    || {}) },
            declined: { ...(saved.coachOffers.declined || {}) }
          }
        : defaults.coachOffers,

      unwellMode: (saved.unwellMode && typeof saved.unwellMode === 'object')
        ? { ...defaults.unwellMode, ...saved.unwellMode }
        : defaults.unwellMode,

      foodPrompts: (saved.foodPrompts && typeof saved.foodPrompts === 'object')
        ? {
            lastBalanceAt:   Array.isArray(saved.foodPrompts.lastBalanceAt) ? saved.foodPrompts.lastBalanceAt : [],
            lastEducationAt: saved.foodPrompts.lastEducationAt ?? null
          }
        : defaults.foodPrompts,

      // ── COMMUNITY AND IMPACT ──────────────────────────────────
      community: (saved.community && typeof saved.community === 'object')
        ? { ...defaults.community, ...saved.community }
        : defaults.community,

      // ── ANNUAL REFLECTION ─────────────────────────────────────
      annualReflection: (saved.annualReflection && typeof saved.annualReflection === 'object')
        ? { ...defaults.annualReflection, ...saved.annualReflection }
        : defaults.annualReflection,

      // ── PRACTICE HISTORY ──────────────────────────────────────
      practiceHistory: (saved.practiceHistory && typeof saved.practiceHistory === 'object')
        ? { ...defaults.practiceHistory, ...saved.practiceHistory }
        : defaults.practiceHistory,

      // ── PREFERENCES ───────────────────────────────────────────
      speechRate: (typeof saved.speechRate === 'number') ? saved.speechRate : 0.9,
      activityPreferences: (saved.activityPreferences && typeof saved.activityPreferences === 'object')
        ? saved.activityPreferences
        : {},

      // v8: movementIdentity migrated string|null -> string[]. Existing
      // single values are wrapped, not dropped, so nobody's prior
      // selection is silently lost on this deploy.
      movementIdentity: Array.isArray(saved.movementIdentity)
        ? saved.movementIdentity
        : (saved.movementIdentity ? [saved.movementIdentity] : []),

      lastProposalType: saved.lastProposalType || null,
      lastProposalDate: saved.lastProposalDate || null,

      coachStyle: saved.coachStyle || 'nurturing',

      sessionZoneFocus: Array.isArray(saved.sessionZoneFocus) ? saved.sessionZoneFocus : [],

      // v63: `stretchArc` became `arc`. Migrated on read so a device with
      // existing state keeps its coverage dates rather than starting over.
      arc: (() => {
        const src = saved.arc || saved.stretchArc || {};
        return {
          ...defaults.arc,
          ...src,
          strands: Array.isArray(src.strands) ? src.strands.slice(0, 3) : [],
          // v148, N13. Who suggested it: only with "assigned", only a short name.
          provenance: src.provenance === "assigned" ? "assigned" : "self",
          suggestedBy: src.provenance === "assigned" && typeof src.suggestedBy === "string" && src.suggestedBy.trim() && src.suggestedBy.length <= 40 ? src.suggestedBy : undefined,
          zonesWorked: (typeof src.zonesWorked === "object" && src.zonesWorked !== null)
            ? src.zonesWorked : {}
        };
      })(),

      // ATHLETE-RETIRE, 18 Aug 2026. One-way migration, athlete ->
      // personal. NOT a cosmetic tidy: this line was
      // `saved.tier || 'free'` with no validation, so once "athlete"
      // stopped being recognised as paid, anybody holding it -- Graeme's
      // own dev device, at minimum, since the tier switcher wrote it --
      // would have silently dropped to free. They would have lost the
      // Plan, their two impact credits per session, and their export,
      // with nothing on screen to explain it.
      //
      // Athlete was always "unlocked within Personal, no extra charge",
      // so personal is what they already had. Migrating UP is the only
      // honest direction; a retirement must never take something away
      // from somebody who did nothing wrong.
      tier:       saved.tier === 'athlete' ? 'personal' : (saved.tier || 'free')
    })))))));
  },

  /** P13, v83. The local day, "YYYY-MM-DD". */
  /**
   * v129 - OWN-DONE-TODAY (Graeme, 23 Nov: "It says I did these today but I
   * didn't"). One of My exercises is done today only if it was ticked
   * today: completedToday was set and never cleared, so every exercise ever
   * ticked stayed under Completed today. completedAt (set with it) must be
   * today's local day; an entry with no completedAt keeps its flag.
   */
  ownDoneToday(e) {
    if (!e || !e.completedToday) return false;
    if (!e.completedAt) return true;
    const t = Date.parse(e.completedAt);
    return Number.isFinite(t) && this._localDay(new Date(t)) === this._localDay();
  },

  _localDay(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  },

  /**
   * P-19, v119. The trends Follow a fitness trend offers, and the activity
   * each may carry (an empty list: always null). Schema v1.117.
   */
  TREND_RULES: {
    zone2:    ['walk', 'run', 'cycle', 'row', 'swim'],
    cross:    ['walk', 'run', 'cycle', 'swim', 'workout', 'yoga'],
    hilit:    [],
    hybrid:   [],
    reformer: [],
  },

  /** P-19, v119. One trend made safe, or null when it cannot be kept. */
  _cleanTrend(t) {
    if (!t || typeof t !== 'object' || Array.isArray(t)) return null;
    const allowed = this.TREND_RULES[t.id];
    if (!Array.isArray(allowed) || !Object.prototype.hasOwnProperty.call(this.TREND_RULES, t.id)) return null;
    if (typeof t.startedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.startedAt)) return null;
    return { id: t.id, startedAt: t.startedAt, activity: allowed.includes(t.activity) ? t.activity : null };
  },

  /**
   * P-19, v119. Made safe on every load: trends keeps known trends, each
   * once (the first wins); snack and counted on an activity entry are true
   * or removed, and counted stands only on a snack.
   */
  _cleanTrendFields(data) {
    const seen = new Set();
    data.trends = (Array.isArray(data.trends) ? data.trends : [])
      .map(t => this._cleanTrend(t))
      .filter(t => t && !seen.has(t.id) && seen.add(t.id));
    if (Array.isArray(data.activityLog)) {
      data.activityLog = data.activityLog.map(e => (!e || typeof e !== 'object') ? e : this._cleanSnackMarks(e));
    }
    return data;
  },

  /** P-19, v119. The talk test's words a session may carry as its effort. */
  EFFORTS: ['easy', 'steady', 'hard'],

  /**
   * P-19, v119. An activity entry's trend marks: snack and counted true or
   * removed (counted only on a snack); trend one of TREND_RULES and effort
   * one of EFFORTS, or removed. An entry without them is returned as it is.
   */
  _cleanSnackMarks(e) {
    if (!('snack' in e) && !('counted' in e) && !('trend' in e) && !('effort' in e)) return e;
    const out = { ...e };
    if (out.snack !== true) delete out.snack;
    if (out.counted !== true || out.snack !== true) delete out.counted;
    if ('trend' in out && !Object.prototype.hasOwnProperty.call(this.TREND_RULES, out.trend)) delete out.trend;
    if ('effort' in out && !this.EFFORTS.includes(out.effort)) delete out.effort;
    return out;
  },

  /**
   * P-26, v121. A saved session's plannedFor is kept only as a real local
   * day (YYYY-MM-DD); anything else is removed. Absent stays absent.
   */
  /**
   * v122 (P-28). In Step's programme record and activityLog[].guideMe,
   * made safe on every load (Schema v1.123). The programme keeps only the
   * shape it may hold; anything malformed falls back to the default, field
   * by field. guideMe is removed (never nulled) when it is not one of its
   * three words, so an older entry gains no key.
   */
  /**
   * v134 (P-41). The age group, each part on its own: a group not one of
   * the two is null; the move-up month only for young-16 and only as
   * YYYY-MM; a phone let in before P-41 (ageConfirmed true, no group) is
   * an adult, as the check then let in only adults; a phone kept out holds
   * no group at all.
   */
  _cleanAgeGroup(c) {
    const out = { ...c };
    if (!['adult', 'young-16', 'young-14'].includes(out.ageGroup)) out.ageGroup = null;   // v140: young-14 (P-42 S2)
    if (out.ageConfirmed === true && out.ageGroup === null) out.ageGroup = 'adult';
    if (out.ageConfirmed !== true) out.ageGroup = null;
    out.ageGroupNext = out.ageGroup === 'young-16' && typeof out.ageGroupNext === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(out.ageGroupNext) ? out.ageGroupNext : null;
    if (out.ageGroup === 'young-16' && !out.ageGroupNext) { out.ageGroup = null; out.ageConfirmed = null; }
    out.ageGroupAt = typeof out.ageGroupAt === 'string' && !isNaN(new Date(out.ageGroupAt)) ? out.ageGroupAt : null;
    out.ageMovedUpAt = out.ageGroup === 'adult' && typeof out.ageMovedUpAt === 'string' && !isNaN(new Date(out.ageMovedUpAt)) ? out.ageMovedUpAt : null;
    out.ageWelcomedAt = typeof out.ageWelcomedAt === 'string' && !isNaN(new Date(out.ageWelcomedAt)) ? out.ageWelcomedAt : null;
    return this._ageMoveUp(out);
  },

  /**
   * v136 (P-41 S3). Moving up by itself: from the month in ageGroupNext a
   * 16-17 phone is the adult version. The month is let go (gone at 18, as
   * Graeme decided), and ageMovedUpAt is set so Home can say so once.
   * Nothing they made is touched.
   */
  _ageMoveUp(c, now = new Date()) {
    if (!c || c.ageGroup !== 'young-16' || typeof c.ageGroupNext !== 'string') return c;
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    if (c.ageGroupNext > month) return c;
    const at = now.toISOString();
    return { ...c, ageGroup: 'adult', ageGroupNext: null, ageGroupAt: at, ageMovedUpAt: at };
  },

  /** v136 (P-41 S3). Move up now if this month has come (the app open across a month). */
  ageMoveUpIfDue(now = new Date()) {
    const c = this.get('consent');
    const next = this._ageMoveUp(c, now);
    if (next !== c) { this.data.consent = next; this.save?.(); }
    return next !== c;
  },

  /**
   * v135 (P-41 S2, rule 1). The 16-17 version never tracks weight: on load
   * and on any write, weightTracking is false for a young-16 phone, and no
   * weight, target or weight goal is kept. data/age-version.js says the
   * rule for screens; this keeps it true in what is stored.
   */
  _youngNoWeight() {
    const d = this.data;
    if (!d || d.consent?.ageConfirmed !== true || d.consent?.ageGroup !== 'young-16') return;
    d.weightTracking = false;
    if (d.weight != null) d.weight = null;
    if (Array.isArray(d.weightLog) && d.weightLog.length) d.weightLog = [];
  },

  _cleanP28(data) {
    const EP = /^p[1-4]e[1-6]$/;
    const def = { part: 1, episode: 1, done: [], lastCarry: null, lastCarryAt: null, lastAnswer: null, offeredAt: null, offeredSession: 0 };
    const isp = data.inStepProgress && typeof data.inStepProgress === 'object' ? data.inStepProgress : null;
    if (isp) {
      const p = isp.programme && typeof isp.programme === 'object' ? isp.programme : {};
      const int = (v, lo, hi, d) => (Number.isInteger(v) && v >= lo && v <= hi ? v : d);
      isp.programme = {
        part:           int(p.part, 1, 4, def.part),
        episode:        int(p.episode, 1, 6, def.episode),
        done:           Array.isArray(p.done) ? [...new Set(p.done.filter(x => typeof x === 'string' && EP.test(x)))] : [],
        lastCarry:      typeof p.lastCarry === 'string' && EP.test(p.lastCarry) ? p.lastCarry : null,
        // v133 (P-29): the local day that Carry it was given, YYYY-MM-DD, or null.
        lastCarryAt:    typeof p.lastCarryAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.lastCarryAt) && !isNaN(new Date(p.lastCarryAt)) ? p.lastCarryAt : null,
        lastAnswer:     ['did', 'not-yet', 'didnt'].includes(p.lastAnswer) ? p.lastAnswer : null,
        offeredAt:      typeof p.offeredAt === 'string' && !isNaN(new Date(p.offeredAt)) ? p.offeredAt : null,
        offeredSession: int(p.offeredSession, 0, 1e6, 0),
      };
    }
    if (Array.isArray(data.activityLog)) {
      data.activityLog = data.activityLog.map(e => {
        if (!e || typeof e !== 'object' || !('guideMe' in e) || ['just', 'guide', 'three'].includes(e.guideMe)) return e;
        const out = { ...e }; delete out.guideMe; return out;
      });
    }
    return data;
  },

  _cleanPlannedFor(data) {
    const isDay = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(new Date(v + 'T12:00:00'));
    if (Array.isArray(data.savedSessions)) {
      data.savedSessions = data.savedSessions.map(r => {
        if (!r || typeof r !== 'object' || !('plannedFor' in r) || isDay(r.plannedFor)) return r;
        const out = { ...r }; delete out.plannedFor; return out;
      });
    }
    return data;
  },

  /** P-39 MAKING MY MOVE, v125. The words myMove may hold (Schema v1.127). */
  MY_MOVE_VALUES: {
    step:     ['intro', 'for', 'good', 'hard'],
    purposes: ['stronger', 'moving', 'stretch', 'feel', 'yoga', 'calm', 'trend', 'instep'],
    goodDay:  ['one', 'few', 'all'],
    hardDay:  ['coach', 'stretch', 'walk', 'holds', 'calm', 'rest'],
    doors:    ['stronger', 'moving', 'stretch', 'feel'],
  },

  /**
   * P-39, v125. myMove made safe, key by key (spec section 7). Anything
   * malformed falls back to its default on its own; nothing is guessed.
   */
  cleanMyMove(m) {
    const V = this.MY_MOVE_VALUES;
    const src = m && typeof m === 'object' && !Array.isArray(m) ? m : {};
    const only = (arr, allowed) => Array.isArray(arr) ? [...new Set(arr.filter(x => allowed.includes(x)))] : [];
    const purposes = only(src.purposes, V.purposes);
    let hardDay = Array.isArray(src.hardDay) ? only(src.hardDay, V.hardDay) : ['coach'];
    if (hardDay.includes('rest')) hardDay = ['rest'];
    hardDay = hardDay.slice(0, 2);
    const day = src.day && typeof src.day === 'object' && /^\d{4}-\d{2}-\d{2}$/.test(src.day.date) && ['hard', 'usual'].includes(src.day.mode)
      ? { date: src.day.date, mode: src.day.mode } : null;
    const made = typeof src.made === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(src.made) && !isNaN(new Date(src.made)) ? src.made : null;
    return {
      step:      V.step.includes(src.step) ? src.step : null,
      made,
      purposes,
      most:      purposes.includes(src.most) ? src.most : null,
      goodDay:   V.goodDay.includes(src.goodDay) ? src.goodDay : 'few',
      hardDay,
      dismissed: only(src.dismissed, V.doors),
      day,
      startClosed: typeof src.startClosed === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(src.startClosed) && !isNaN(new Date(src.startClosed)) ? src.startClosed : null,
      review: src.review && typeof src.review === 'object' && typeof src.review.arc === 'string' && src.review.arc.length <= 40 && Number.isInteger(src.review.block) && src.review.block >= 1 && src.review.block <= 100 ? { arc: src.review.arc, block: src.review.block } : null,
    };
  },

  /** P-39, v125. The one writer of myMove: merges a patch, cleans, saves. */
  /**
   * P-44 S1. My exercises as they were before a professional's changes were
   * used: { at (ISO), list (prescribedExercises entries) } or null. Kept 30
   * days from at; anything unreadable, older, empty or over 200 entries is
   * null. Each entry must be an object with an id and a name.
   */
  OWN_PREVIOUS_DAYS: 30,
  cleanOwnPrevious(src, now = new Date()) {
    if (!src || typeof src !== 'object' || Array.isArray(src)) return null;
    const t = typeof src.at === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(src.at) ? Date.parse(src.at) : NaN;
    if (!Number.isFinite(t) || t > now.getTime() + 60000 || now.getTime() - t > this.OWN_PREVIOUS_DAYS * 864e5) return null;
    if (!Array.isArray(src.list) || !src.list.length || src.list.length > 200) return null;
    if (!src.list.every(e => e && typeof e === 'object' && !Array.isArray(e) && typeof e.id === 'string' && typeof e.name === 'string')) return null;
    return { at: src.at, list: JSON.parse(JSON.stringify(src.list)) };
  },
  /**
   * P-45. The live links this phone opened: { id (uuid), key, owner (43
   * characters each, base64url), openedAt (ISO), after (the last message
   * collected, 0 to start), lists (the list names sent) }. 5 at most; one
   * opened more than 90 days ago has ended and is dropped.
   */
  LIVE_DAYS: 90, LIVE_MAX: 5, INBOX_MAX: 20, INBOX_DAYS: 30,
  cleanLiveLinks(src, now = new Date()) {
    if (!Array.isArray(src)) return [];
    const K = /^[A-Za-z0-9_-]{43}$/, U = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
    const out = [];
    for (const l of src) {
      if (!l || typeof l !== 'object' || !U.test(l.id) || !K.test(l.key) || !K.test(l.owner)) continue;
      const t = typeof l.openedAt === 'string' ? Date.parse(l.openedAt) : NaN;
      if (!Number.isFinite(t) || t > now.getTime() + 60000 || now.getTime() - t > this.LIVE_DAYS * 864e5) continue;
      if (out.some(o => o.id === l.id)) continue;
      const lists = Array.isArray(l.lists) ? l.lists.filter(g => typeof g === 'string' && g.length <= 40).slice(0, 12) : [];
      out.push({ id: l.id, key: l.key, owner: l.owner, openedAt: l.openedAt, after: Number.isInteger(l.after) && l.after >= 0 ? l.after : 0, lists });
    }
    return out.slice(-this.LIVE_MAX);
  },
  /**
   * P-45. Changes sent through a live link, not yet looked at: { link (its
   * id), msg (the relay's number), code (the plan link's code, "v1.…"), at
   * (ISO, when it came), noticed (Home has asked once) }. 20 at most, 30 days.
   */
  /** P-46 (v132). The questions asked once, later (spec section 4). */
  ASK_LATER_IDS: ['activity', 'goals', 'weekly'],

  /** P-46 (v132). askLater made safe: known ids only, three dates each, anything unreadable null. */
  cleanAskLater(src) {
    const out = {};
    if (!src || typeof src !== 'object' || Array.isArray(src)) return out;
    const date = v => (typeof v === 'string' && v.length <= 40 && !isNaN(Date.parse(v))) ? v : null;
    for (const id of this.ASK_LATER_IDS) {
      const r = src[id];
      if (!r || typeof r !== 'object' || Array.isArray(r)) continue;
      out[id] = { shownAt: date(r.shownAt), answeredAt: date(r.answeredAt), notNowAt: date(r.notNowAt) };
    }
    return out;
  },

  /** P-46 (v132). The one writer of askLater: merges a patch for one known question. */
  setAskLater(id, patch = {}) {
    if (!this.ASK_LATER_IDS.includes(id)) return false;
    const cur = this.cleanAskLater(this.data.askLater);
    cur[id] = { ...(cur[id] || { shownAt: null, answeredAt: null, notNowAt: null }), ...patch };
    this.data.askLater = this.cleanAskLater(cur);
    this.save();
    return true;
  },

  /**
   * P-46 (v132). The activity level the builder and the assessment read.
   * A short start with no answer reads as "light" (spec section 3); the old
   * start with no answer stays null, which they read as moderate, as before.
   */
  declaredLevel() {
    const lvl = this.get('fitnessLevel') || this.get('lifestyle.activityLevel') || null;
    if (lvl) return lvl;
    return this.get('onboarding.flow') === 'short' ? 'light' : null;
  },

  cleanLiveInbox(src, now = new Date()) {
    if (!Array.isArray(src)) return [];
    const U = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
    const out = [];
    for (const m of src) {
      if (!m || typeof m !== 'object' || !U.test(m.link) || !Number.isInteger(m.msg) || m.msg < 1) continue;
      if (typeof m.code !== 'string' || !/^v1\.[A-Za-z0-9_-]{8,20000}$/.test(m.code)) continue;
      const t = typeof m.at === 'string' ? Date.parse(m.at) : NaN;
      if (!Number.isFinite(t) || t > now.getTime() + 60000 || now.getTime() - t > this.INBOX_DAYS * 864e5) continue;
      if (out.some(o => o.link === m.link && o.msg === m.msg)) continue;
      out.push({ link: m.link, msg: m.msg, code: m.code, at: m.at, noticed: m.noticed === true });
    }
    return out.slice(-this.INBOX_MAX);
  },
  saveLiveLink(link) {
    const rest = (this.data.liveLinks || []).filter(l => l.id !== link.id);
    this.data.liveLinks = this.cleanLiveLinks([...rest, link]);
    this.save();
  },
  removeLiveLink(id) {
    this.data.liveLinks = (this.data.liveLinks || []).filter(l => l.id !== id);
    this.save();
  },
  addLiveInbox(items) {
    this.data.liveInbox = this.cleanLiveInbox([...(this.data.liveInbox || []), ...items]);
    this.save();
  },
  /** key: "<link>:<msg>". */
  noticeLiveInbox(key) {
    this.data.liveInbox = (this.data.liveInbox || []).map(m => `${m.link}:${m.msg}` === key ? { ...m, noticed: true } : m);
    this.save();
  },
  removeLiveInbox(key) {
    this.data.liveInbox = (this.data.liveInbox || []).filter(m => `${m.link}:${m.msg}` !== key);
    this.save();
  },

  setOwnPrevious(list) {
    this.data.ownPrevious = list ? this.cleanOwnPrevious({ at: new Date().toISOString(), list }) : null;
    this.save();
  },

  setMyMove(patch) {
    if (!patch || typeof patch !== 'object') return;
    this.data.myMove = this.cleanMyMove({ ...this.cleanMyMove(this.data.myMove), ...patch });
    this.save();
  },

  /** STAGE PATH P-1, v118. The words each new field may hold (Schema v1.116). */
  PATH_VALUES: {
    dayChoice: ['checked', 'pick', 'not-now'],
    door:      ['stronger', 'moving', 'stretch', 'feel'],
    feeling:   ['ground', 'calm', 'worn', 'wake', 'sleep'],
    place:     ['home', 'gym'],
  },

  /**
   * STAGE PATH P-1, v118. Made safe on every load. A malformed dayOpen
   * loads as the default; a like keeps only an id and a date; a saved
   * session's purpose and place, and an entry's door and feeling, are
   * kept when valid and null when not. A record without them is left as
   * it is: older records and Free's sessions gain no keys.
   */
  _cleanPathFields(data) {
    const V = this.PATH_VALUES;
    const isDay = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
    const day = data.dayOpen;
    data.dayOpen = (day && typeof day === 'object' && !Array.isArray(day) && isDay(day.date))
      ? { date: day.date, choice: V.dayChoice.includes(day.choice) ? day.choice : null }
      : { date: null, choice: null };
    const liked = data.likedMovements;
    const kept = {};
    if (liked && typeof liked === 'object' && !Array.isArray(liked)) {
      for (const [id, at] of Object.entries(liked)) if (id && isDay(at)) kept[id] = at;
    }
    data.likedMovements = kept;
    const only = (rec, key, allowed) => (key in rec && !allowed.includes(rec[key])) ? { ...rec, [key]: null } : rec;
    if (Array.isArray(data.savedSessions)) {
      data.savedSessions = data.savedSessions.map(r => (!r || typeof r !== 'object') ? r
        : only(only(r, 'purpose', V.door), 'place', V.place));
    }
    if (Array.isArray(data.activityLog)) {
      data.activityLog = data.activityLog.map(e => (!e || typeof e !== 'object') ? e
        : only(only(e, 'door', V.door), 'feeling', V.feeling));
    }
    return data;
  },

  /**
   * P13, v83. Scores describe the day they were given. From another day
   * -- or with no day at all, as before v83 -- they are not today's.
   */
  _expireOldScores(data) {
    if (data.conditionPainScoresOn !== this._localDay()) {
      data.conditionPainScores = {};
      data.conditionPainScoresOn = null;
    }
    return data;
  },

  /**
   * P2, v82. The eight session types the chooser reads (session-builder.js
   * SESSION_TYPES; not imported, which would be a cycle --
   * verify-session-type-live checks the two lists agree).
   */
  SESSION_TYPE_IDS: ['glute', 'upper', 'lower', 'full', 'core', 'gym', 'cardio', 'mobility', 'stretch'],

  /**
   * P2, v82. Session ids stored as types, and types borrowed from the
   * previous session, are repaired on load. See the header.
   */
  _repairSessionTypes(data) {
    const ids = this.SESSION_TYPE_IDS;
    const asType = v => {
      if (typeof v !== 'string') return v;
      const m = v.match(/^([a-z]+)-\d{10,}$/);
      return (m && ids.includes(m[1])) ? m[1] : v;
    };
    // Entries that run a built session. Anything else carrying one of the
    // eight types can only have had it borrowed.
    const RUNS_A_BUILT_SESSION = ['workout', 'gym', 'core-session'];
    if (Array.isArray(data.activityLog)) {
      data.activityLog = data.activityLog.map(e => {
        if (!e || typeof e !== 'object' || e.sessionType == null) return e;
        let st = asType(e.sessionType);
        if (ids.includes(st) && !RUNS_A_BUILT_SESSION.includes(e.type)
            && e.type !== 'freestyle' && e.type !== 'capture') st = null;
        return st === e.sessionType ? e : { ...e, sessionType: st };
      });
    }
    // W3-16. A saved session stored the plan's id as its kind.
    if (Array.isArray(data.savedSessions)) {
      data.savedSessions = data.savedSessions.map(r => {
        if (!r || typeof r !== 'object' || typeof r.sessionType !== 'string') return r;
        const st = asType(r.sessionType);
        return st === r.sessionType ? r : { ...r, sessionType: st };
      });
    }
    const tw = data.arc && data.arc.typesWorked;
    if (tw && typeof tw === 'object') {
      const out = {};
      for (const [k, d] of Object.entries(tw)) {
        const key = asType(k);
        if (!out[key] || String(d) > String(out[key])) out[key] = d;
      }
      data.arc = { ...data.arc, typesWorked: out };
    }
    return data;
  },

  /**
   * Retired fields leave stored data on load. The ...saved spread keeps
   * any key it is given, so a field removed only from the defaults
   * would ride along in every install for ever.
   */
  _dropRetired(data) {
    // v81, P0 SCOPE-MINOR. See the header.
    for (const k of ['exerciseClearance', 'conditionGoals', 'conditionFoldInLevel',
                     'conditionReflections', 'prescribedExercisesOrigin',
                     'prescribedExercisesActiveCondition']) delete data[k];
    const retired = new Set(RETIRED_CONDITIONS);
    const had = Array.isArray(data.conditions) && data.conditions.some(id => retired.has(id));
    if (Array.isArray(data.conditions)) data.conditions = data.conditions.filter(id => !retired.has(id));
    for (const f of ['conditionMeta', 'conditionPainScores']) {
      if (data[f] && typeof data[f] === 'object') for (const id of retired) delete data[f][id];
    }
    if (Array.isArray(data.conditionsResolved)) data.conditionsResolved = data.conditionsResolved.filter(r => !retired.has(r.id));
    if (had) data.scopeNoticeDue = true;
    // PT-3, 01 Oct 2026. Everyday states, not sore areas (W3-4). Dropped
    // quietly: the notice above is about medical conditions, which these
    // are not.
    const everyday = new Set(['perimenopause', 'menopause']);
    if (Array.isArray(data.conditions)) data.conditions = data.conditions.filter(id => !everyday.has(id));
    for (const f of ['conditionMeta', 'conditionPainScores']) {
      if (data[f] && typeof data[f] === 'object') for (const id of everyday) delete data[f][id];
    }
    if (Array.isArray(data.conditionsResolved)) data.conditionsResolved = data.conditionsResolved.filter(r => !everyday.has(r.id));
    delete data.hormonalTracking;
    if (Array.isArray(data.prescribedExercises)) {
      data.prescribedExercises = data.prescribedExercises
        .filter(e => e && e.prescribedBy !== 'coach' && e.prescribedBy !== 'coach-recommended')
        .map(({ prescribedBy, conditionIds, conditionId, ...rest }) => rest);
    }
    delete data.sessionPace;   // v78, SMOOTH-P4c (retired v74, SMOOTH-P1)
    delete data.proposalBias;  // v79, work list 2e (read only by the dead engine)
    // v80, FEELINGS-RETIRE. The word question went in SMOOTH-P1; no word
    // somebody chose before then is kept, shown or downloaded.
    if (data.lastCheckin && typeof data.lastCheckin === 'object') {
      delete data.lastCheckin.feelingWord;
      delete data.lastCheckin.feelingQuadrant;
    }
    if (data.checkin && typeof data.checkin === 'object') delete data.checkin.feelingWordDepth;
    if (data.checkinHistory && typeof data.checkinHistory === 'object') {
      for (const k of Object.keys(data.checkinHistory)) {
        const e = data.checkinHistory[k];
        if (e && typeof e === 'object' && ('feelingWord' in e || 'feelingQuadrant' in e)) {
          const { feelingWord, feelingQuadrant, ...rest } = e;
          data.checkinHistory[k] = rest;
        }
      }
    }
    return data;
  },

  getDefaults() {
    return {

      // v142, row 13a: the email account (data/account-model.js), empty until signed in.
      account: {},

      // v144, N7b: what the Plan is paid with (data/plan-payment-model.js), empty until paid.
      planPayment: {},

      // ── ONBOARDING (top-level flags) ─────────────────────────
      onboardingComplete: false,
      onboardingStep: 1,

      // ── CONSENT (v19, 11 Aug 2026 — WOW-0) ───────────────────
      // Restores the legal consent record lost when OB-THREAD retired
      // welcome.js (its store.set("consentGiven"/"consentAt") calls at
      // welcome.js:85-86 were the ONLY writers, and that route left
      // router.js VIEW_NAMES in v7). Live onboarding has captured no
      // consent record at all since. Found by the PT-W1 store audit.
      //
      // Deliberate changes from welcome.js's version:
      //   - Nested, not two flat top-level keys. Cleaner for the coming
      //     Supabase migration, where PT-10 already flagged undeclared
      //     flat fields as a real loss risk.
      //   - given is set by an AFFIRMATIVE TICK, not by tapping a button
      //     under a line of text. welcome.js used implied consent ("by
      //     tapping Start you agree"); Graeme's decision, 11 Aug, is an
      //     active registered choice — it removes the "but I didn't know"
      //     problem.
      //   - policyVersion records WHICH documents were agreed to. Without
      //     it, any later revision silently invalidates every existing
      //     record and there is no way to tell who needs re-consent.
      consent: {
        given:         false,  // bool — affirmative tick only
        at:            null,   // ISO string|null
        policyVersion: null,   // string|null — see POLICY_VERSION in thread.js
        // AGE-CHECK, 01 Oct 2026. Live: true = 18 or over, false = under
        // 18 (everything else deleted), null = never asked. Only the result
        // is kept, never the date of birth. See js/data/age-check.js.
        ageConfirmed:  null,   // bool|null
        ageCheckedAt:  null,   // ISO string|null
        ageVersion:    null,   // string|null
        // P-41 (v134, Schema v1.137). Which version of the app suits their
        // age: 'adult' (18+) or 'young-16' (16-17); null before the
        // question, or when kept out. ageGroupNext is the month a 16-17 year
        // old moves up to the adult version ('YYYY-MM'; Graeme, 25 Nov:
        // kept on the phone only, never sent, gone at 18); ageGroupAt is
        // when the group was last set. The date of birth is never kept.
        ageGroup:      null,   // 'adult'|'young-16'|null
        ageGroupNext:  null,   // 'YYYY-MM'|null, young-16 only
        ageGroupAt:    null,   // ISO string|null
        // v136 (P-41 S3): when a 16-17 phone moved up to the adult version
        // by itself; Home says so once, then it is null again.
        ageMovedUpAt:  null,   // ISO string|null
        // v137 (P-41 S4): when a 16-17 phone saw "Alongside for 16 and 17", once.
        ageWelcomedAt: null,   // ISO string|null
        // PT-2, 01 Oct 2026. Explicit consent for health answers, apart
        // from the Privacy-and-Terms tick. given: true | false (withdrawn)
        // | null (never asked: an install from before this existed).
        health: { given: null, at: null, version: null, withdrawnAt: null, declinedAt: null, confirmedNoAt: null }
      },

      // ── ONBOARDING THREAD AND BEATS (nested object — v6 + v7) ─
      // v6 original: castleShownAt, hardBeforeSelections,
      //              hardBeforeShownAt, reflectionShownAt
      // v7 new:      primaryTerritory, threadStartedAt,
      //              threadCompletedAt
      onboarding: {
        // ── Thread timing (v7) ───────────────────────────────
        threadStartedAt:     null,  // ISO string|null — written when thread.js Step 1 renders
        threadCompletedAt:   null,  // ISO string|null — written when thread.js Step 14 completes
        reachedStep:         null,  // string|null — W5-19: the step on screen, so a reload resumes there

        // ── Hard Before territory (v6 + v7) ──────────────────
        hardBeforeSelections: [],   // string[]        — territory IDs selected in Step 3a
        hardBeforeShownAt:   null,  // ISO string|null — Step 3a timing
        primaryTerritory:    null,  // string|null     — single territory confirmed in Step 3b;
                                    //                   read by beat3-scripts.js
                                    //                   getDominantTerritory()

        // ── Beat 3 reflection (v6) ────────────────────────────
        reflectionShownAt:   null,  // ISO string|null — Step 4 timing

        // ── Beat 1: The Castle (v6 — field kept for analytics) ─
        castleShownAt:       null,  // ISO string|null — arrival.js retired but field preserved

        // ── P-46 (v132) ──────────────────────────────────────
        flow:                null   // "short" | null — the one-minute start (null: the old conversation, or not yet)
      },

      // ── PROFILE ───────────────────────────────────────────────
      name: '',
      // AGE-1, 14 Aug 2026: 18-24|25-34|35-44|45-54|55-64|65-74|75plus|prefer-not
      // Single vocabulary, defined in data/onboarding-thread-data.js
      // AGE_CHIPS and imported by both the thread and Settings. Old values
      // are migrated in mergeWithDefaults(); see _migrateAgeBand().
      ageBand: null,
      age: null,          // DEPRECATED — kept for migration only. Do not write new values.
      gender: null,

      // coachStyle: 'nurturing'|'steady'|'energetic'|'minimal'
      // Beta: Nurturing voice delivers for all style settings silently.
      // Free tier: Nurturing locked. Personal+: all styles selectable.
      coachStyle: 'nurturing',

      // tier: 'free'|'personal'|'athlete'
      // Athlete unlocked within Personal — no extra charge.
      tier: 'free',

      fitnessLevel: null,

      // ZONE-1, 31 Aug 2026. Body zones chosen for TODAY's stretch
      // session, by id from STRETCH_ZONES. Not a preference and not a
      // profile: nothing outside the builder reads it and nothing
      // accumulates from it. Stored only because the check-in gate can
      // route somebody out and back mid-flow, and a choice that did not
      // survive that would have to be asked for twice.
      sessionZoneFocus: [],

      // ── BODY AND TARGETS ─────────────────────────────────────
      // WEIGHT-1a: weight is CANONICAL KILOGRAMS.
      // weightUnit is display only -- 'kg' | 'lb' | 'st'. Never convert
      // on the way in; convert on the way out.
      weightTracking: false,
      weightRateRaisedAt: null,
      weight: null,
      weightUnit: 'kg',
      // LIFT-UNIT, v117. Weights lifted: 'kg' | 'lb', or null for not
      // chosen (liftUnit() then decides). Separate from weightUnit, which
      // can be stone; no gym weight is in stone.
      liftUnit: null,
      targetDate: null,
      targetDescription: '',

      // ── GOALS ────────────────────────────────────────────────
      goals: [],

      // ── CONDITIONS ───────────────────────────────────────────
      conditions: [],             // ids, ACTIVE ONLY. 25 readers depend on this shape — do not reshape it.
      conditionsResolved: [],     // SMOOTH-P4c: [{ id, resolvedAt }]. "It's better now" -- the person's call, kept not deleted. See Schema.md v1.71.
      conditionMeta: {},          // CHECKIN-2a: { [id]: { addedAt, source, status, dormantAt, lastSoreAt, reportDays, quietRun, asks } }. Dormant ids leave `conditions` and stay here. See Schema.md.
      conditionPainScores: {},
      conditionPainScoresOn: null,  // P13, v83: the local day the scores were given
      severePainChoices: [],      // { date, conditionIds, choice: 'rest'|'adapt', chosenAt } — active choice record, see mergeWithDefaults() note
      pendingDoorRoute: null,     // route name to continue to once check-in/check-in-mini completes — set by today.js when a session-generating door is tapped, cleared by checkin.js/checkin-mini.js on completion

      // ── PRESCRIBED EXERCISES ORIGIN ───────────────────────────
      // Read by exercises/index.js applyFeedbackWeighting() since v1.3 and
      // never declared here — one of the undeclared fields PT-10 flagged as
      // a Supabase-migration loss risk. Declared v21, and given a writer
      // (logExerciseFeedback) in the same pass.
      exerciseFeedback: [], // { exerciseId, feedback: 'too-hard'|'too-easy', at }[]

      // Undeclared until v21. Written by programmeEngine.js:268, read at :242.
      // CONT-1 (11 Aug 2026). { [exerciseId]: { n, first, last, best } }
      // Written only by recordExercises(), which logActivity() calls
      // automatically when a completion supplies exerciseIds. Read by
      // session-builder.js for continuity-aware selection and by the
      // exercise card for the flat "Last:" reference line.
      exerciseHistory: {},

      // CONT-2 (11 Aug 2026). "familiar" | "balanced" | "varied".
      //
      // Persona 2.13 (ADHD, novelty-driven, abandons routine after ~2
      // weeks) and persona 2.14 (autistic, predictability-seeking,
      // dislikes surprises) are opposite motivational shapes, and the
      // persona matrix has carried "novelty vs predictability has no
      // explicit preference capture" as an open gap since 05 Jul.
      //
      // CONT-1 made that gap urgent rather than theoretical: continuity
      // is now a real force in selection, so a single default actively
      // serves one persona at the other's expense. Traced live, both
      // received ~51-57% session-to-session overlap -- one treatment
      // serving neither well.
      //
      // Default "balanced" because it is the honest answer when nobody
      // has asked yet. Never inferred from behaviour: guessing that
      // someone wants variety because they skipped a session would be
      // exactly the kind of silent judgement this product refuses.
      sessionVariety: 'balanced',
      // D3, 13 Aug 2026. The allocation preset the person last chose --
      // 'balanced' | 'strength' | 'mobility'. Personal-tier control.
      //
      // It was module state in session-builder-ui.js, reset to
      // 'balanced' on every mount. Persona 2.15 trains four times a week
      // and wants "Mostly strength" every time; she was re-picking it
      // from scratch at every single session. Remembering it is not a
      // new feature, it is the absence of an irritation.
      //
      // Distinct from sessionVariety, which is about REPETITION and is
      // asked fresh at check-in. This is about the SHAPE of the session
      // and is a standing preference until changed. Two concepts, two
      // fields, deliberately -- collapsing them would be the
      // one-field-two-meanings fault this build has paid for before.
      sessionPreset: 'balanced',

      // ── CAPABILITY SCREEN (11 Aug 2026) ───────────────────────────
      //
      // Graeme: "If we are not age restricting (agreed), how do we
      // ensure the appropriate level of exercise for that user? What my
      // dad can do at 76 is I would say standard. A 76 year old doing
      // what a 36 year old can do is very uncommon."
      //
      // He is right about the statistics and right that we cannot use
      // age. The resolution is that the instrument was wrong, not the
      // policy: "how active are you?" measures FREQUENCY, not CAPACITY.
      // Someone can garden every day and still not get off the floor
      // unaided, and answer "moderate" honestly -- which under the
      // raised ceilings meant jump squats.
      //
      // These four questions are what a good coach establishes in the
      // first five minutes. Every one is answerable honestly by a
      // 76-year-old AND by a deconditioned 36-year-old, and together
      // they separate the fit 76-year-old from the frail one, which age
      // never can. They also ask what a person CAN do rather than
      // inferring from what they are -- dignity as a design principle,
      // not a workaround for it.
      //
      //   chairRise   - stand from a chair without using hands
      //   floorAccess - get to the floor and back up unaided
      //   bothFeet    - currently does anything where both feet leave
      //                 the ground
      //   balanceWorry- worries about losing balance
      //
      // null means not yet asked, and is treated as the cautious answer
      // everywhere, consistent with how untagged difficulty and unknown
      // activity level are handled.
      // ── TRAINING INTENT (11 Aug 2026, CAP-3) ──────────────────────
      //
      // Graeme: the 36-year-old answering these four questions is
      // probably on the way up; the 76-year-old might be too, or might
      // be managing decline. How do we serve the difference?
      //
      // We do NOT ask about trajectory, and we do not announce it.
      // exerciseHistory and repeat capability screens make the direction
      // observable, but saying "you seem to be declining" is a verdict,
      // breaches P4, and is exactly what would make somebody delete the
      // app. Trajectory may change what is OFFERED. It never changes
      // what is SAID.
      //
      // So the question is about intent, which is the person's own and
      // is theirs to state:
      //
      //   'improve'  - get stronger and fitter than I am now
      //   'maintain' - keep hold of what I have got
      //   'recover'  - get back something I have lost
      //
      // All three are positively framed and functionally different.
      // 'recover' matters most: it is how somebody in decline actually
      // thinks about it -- as a goal, not a diagnosis -- and it is the
      // same sentence a 36-year-old post-injury would choose, which is
      // precisely why it works for both.
      //
      // CRITICALLY, 'maintain' is NOT a diluted 'improve'. What is lost
      // first is specific and known: power before strength, balance
      // early, grip strength (which predicts independence better than
      // almost anything), and floor transfer (which decides whether
      // somebody keeps living in their own home). Maintenance
      // PRIORITISES those four rather than doing less of everything.
      // See session-builder.js's INTENT_PRIORITY.
      //
      // Default 'improve' because that is what most people arriving at a
      // fitness product want, and because assuming decline unasked would
      // be its own kind of insult.
      trainingIntent: 'improve',

      // Values are STRINGS, not booleans. Graeme, on the first draft:
      // "someone in a wheelchair might need to say No, otherwise it
      // causes shame or frustration at being left out again."
      //
      // He is right, and booleans could not carry it. "Not easily" and
      // "No" are different answers, and forcing a wheelchair user to
      // pick "not easily" would make them approximate themselves to fit
      // our data model -- which is the exclusion happening again, in the
      // schema this time.
      //
      //   chairRise    'yes' | 'not-easily' | 'no'
      //   floorAccess  'yes' | 'not-comfortably' | 'rather-not' | 'no'
      //   bothFeet     'yes' | 'no'
      //   balanceWorry 'no'  | 'sometimes' | 'yes'
      //
      // "rather-not" is a legitimate answer, not a dodge -- it is the
      // honest one for somebody who genuinely does not know, and it is
      // treated as a no.
      capability: {
        chairRise:    null,
        floorAccess:  null,
        bothFeet:     null,
        balanceWorry: null,
        // C1 (12 Aug 2026, third-pass trace). Declared — it was READ at
        // capabilityProfile() and never declared, never written, never
        // asked. See the fail-safe note there. Stays null until the
        // conditional question is built and its wording signed off.
        legPower:     null,
        askedAt:      null,
        // W4-2. When Delete my health answers cleared these. Until answered
        // again, capabilityProfile() plans carefully. See Schema v1.98.
        clearedAt:    null
      },

      // CARDIAC-1, 14 Aug 2026. 'cleared'|'not-yet'|'not-sure'|null.
      // Whether a professional has told this person it is okay to
      // exercise unsupervised. Asked at thread step 8a, only of people
      // declaring a condition where the answer changes what we offer.
      //
      // null means NOT ASKED, and must not be read as 'not-yet'. Somebody
      // who declared no relevant condition is not un-cleared; they were
      // never in the group the question is for.
      //
      // This gates LOADED STRENGTH work only. Wellbeing, breathing,
      // mobility and walking stay open at every value, because the harm
      // of withholding those from somebody who is anxious about their
      // heart is real and the risk of providing them is not.

      // ── PROACTIVE PACING (PACE-1, 15 Aug 2026) ────────────────
      //
      // Matrix decision 4a, agreed 05 Jul 2026, built 15 Aug.
      //
      // noticedOn is the calendar date the daily pacing line was last
      // shown, so it appears ONCE on the day it applies rather than after
      // every subsequent session. A date, not a boolean, so it resets
      // itself at midnight without a scheduler.
      //
      // planNudgeAt is the last time the coach mentioned a sharp jump
      // between the plan and recent history (decision 4). Throttled to
      // once a week: a person who has decided to push on has heard it,
      // and repeating it would become the nagging this feature exists to
      // avoid.
      pacing: {
        noticedOn:    null,  // 'YYYY-MM-DD' | null
        planNudgeAt:  null,  // ISO string | null
        // QUICK-2, 15 Aug 2026. When the coach offered the short
        // check-in. Once, ever — see offerBriefPath().
        briefOfferedAt: null // ISO string | null
      },

      // W3-10 LIGHTER-COUNT, 30 Sep 2026 (Schema v1.83). The local day
      // ('YYYY-MM-DD') the person turned the lighter day down. coachBias()
      // reads it; only today's value means anything, so it needs no clearing.
      lighterDayDeclinedOn: null,

      // ── ASSESSMENT (ASSESS-1, 15 Aug 2026) ────────────────────
      //
      // Graeme, 15 Aug: "There needs to be a better baseline assessment
      // of fitness, and like a teacher would, milestone assessments to
      // ensure the programme is the right fit."
      //
      // THE GAP THIS FILLS. Three fields describe how hard somebody's
      // sessions should be, and none of them measures capacity or can
      // move on its own:
      //
      //   lifestyle.activityLevel   self-reported FREQUENCY
      //   capability.*              what they CAN do -- safety, binary
      //   fitnessLevel              same vocabulary, Settings-only writer
      //
      // _difficultyCeiling() resolves fitnessLevel || activityLevel, so
      // how hard a session is comes from how often somebody says they
      // exercise, and only ever changes if they edit Settings.
      //
      // That is why a twelve-week programme cannot progress anybody.
      // Phases declare an intensityBias that climbs, under a ceiling
      // that does not. PROG-1 tried to add preference inside a fixed
      // ceiling, which is decoration. This is the other end of it.
      //
      // measuredLevel uses the SAME five-value vocabulary as
      // activityLevel, deliberately. A new scale would mean every
      // downstream reader learning it, and the vocabulary drift that
      // caused has cost this project repeatedly.
      //
      // WHAT IT IS NOT. There is no score here and there must never be
      // one -- a number invites comparison and becomes a target, which
      // is why the streak went and why personal bests are off by
      // default. results holds how each movement FELT, in the person's
      // own words, and measuredLevel is what the coach does with that.
      //
      // declined is remembered so nobody is asked twice in a programme.
      // Somebody who skipped has answered.
      assessment: {
        baseline:      null,  // { at, measuredLevel, results } | null
        history:       [],    // [{ at, week, measuredLevel, results, changedFrom }]
        lastOfferedAt: null,  // ISO string | null — reassessment throttle
        declined:      false
      },

      // ── PROGRAMME PRESENTATION (CHAP-1, 15 Aug 2026) ──────────
      //
      // Graeme, 15 Aug: "What if we give users the choice of the two
      // different programme choices?"
      //
      // TWO PRESENTATIONS, ONE ENGINE. Underneath, both are
      // assessment -> chapter -> hinge -> reassessment -> next chapter.
      // Only the framing differs. Two engines would be two places for a
      // coach moment to land in only one, which is precisely the fault
      // SHARED-1 fixed this evening.
      //
      //   'chapters' — ongoing, no end date, "three chapters in"
      //   'blocks'   — defined twelve weeks, "week 9 done"
      //
      // EVEN IN BLOCKS: weeks COMPLETED, never weeks remaining. The
      // goal-gradient effect is real and milestones do motivate, but the
      // standard progress bar works by amplifying perceived obligation
      // -- which is persona 2.5's declared territory with a countdown on
      // it. Progress made, never distance left.
      //
      // Default 'chapters', and Blocks is offered AT THE FIRST HINGE,
      // never at signup: choosing between two structural models you have
      // not experienced is a decision nobody can make well.
      programme: {
        presentation:     'chapters',  // 'chapters' | 'blocks'
        chaptersDone:     [],          // [{ id, name, completedAt, measuredLevelAtEnd }]
        currentChapterId: null,
        hingeOfferedAt:   null         // one offer per hinge
      },

      // ── WEEKLY FOCUS (CHAP-1) ─────────────────────────────────
      //
      // FOCUS, not goal. A weekly goal can be missed; a weekly focus
      // cannot. It describes what the coach will lean into, not what the
      // person must achieve, and it is never scored, never counted, and
      // its absence is never mentioned -- a focus reported on at week
      // end is a target wearing a different hat.
      //
      // The coach proposes and the person may adjust. Required weekly
      // goal-setting is a weekly chore and loses 2.16; an unchangeable
      // focus is a prescription and loses 2.4.
      weekFocus: {
        key:          null,   // movement pattern or capacity
        proposedAt:   null,
        editedByUser: false   // did they change it? tells us if the proposal lands
      },

      // Coach-led is the default and the product's centre. The other two
      // exist for persona 2.4, who does not need deciding for.
      // SAFETY IS NOT A MODE: capability gates, the condition filter and
      // the clearance question apply identically in all three.
      sessionMode: 'coach-led',   // 'coach-led' | 'coach-supported' | 'free-hand'

      // ── SESSION PACE (QUICK-1, 15 Aug 2026) ───────────────────
      //
      // Matrix gap 8 and open question 6, both since 05 Jul: "no
      // low-friction/quick path exists as a concept. Time-poor users
      // (2.16) need the coach to compress without dropping 'coach speaks
      // first'."
      //
      // 'full'  — every panel: energy, mood, feeling word, sleep,
      //           conditions, variety.
      // 'brief' — energy, mood, and conditions-if-any. Nothing else.
      //
      // What is NOT compressible, and why:
      //   energy + mood      the two inputs detectBurnout() actually
      //                      reads, and the source of todayIntensity.
      //                      Dropping them would make the product stop
      //                      adapting, which is the product.
      //   conditions pain    safety. Somebody with a declared condition
      //                      is asked regardless of pace. 2.16 has none
      //                      so she never sees it; somebody who does is
      //                      not offered a shortcut past it.
      //
      // What compresses: the feeling word, sleep, and the variety
      // question. All are enrichment. Sleep is one of six burnout
      // patterns, so detection degrades slightly and does not stop.
      //
      // The coach still speaks first. Once, briefly. That is the line
      // this feature is not allowed to cross.
      // sessionPace: removed v78 (SMOOTH-P4c). See _dropRetired().

      // YOUR-OWN, 06 Sep 2026. Sessions the person built and kept, in
      // the order they made them. Schema.md v1.50 is the contract.
      // exerciseIds only, never whole exercise objects -- storing the
      // objects would freeze a copy of the library inside a saved
      // session, so a safety correction, a changed contraindication or
      // a fixed rest value would never reach it.
      savedSessions: [],

      // STAGE PATH P-1, v118. The Plan's first open of the day: the local
      // day it was shown and what was chosen. Restore leaves it out.
      dayOpen: { date: null, choice: null },

      // STAGE PATH P-1, v118. { [exerciseId]: 'YYYY-MM-DD' }, movements the
      // person loved. The other side of exercisePreferences: one movement
      // is liked or not wanted, never both (likeMovement / setExercisePreference).
      likedMovements: {},
      ownPrevious: null,
      liveLinks: [],
      liveInbox: [],
      askLater: {},   // P-46 (v132): { activity|goals|weekly: { shownAt, answeredAt, notNowAt } }
      // P-39 MAKING MY MOVE (v125). Spec section 7.
      myMove: { step: null, made: null, purposes: [], most: null, goodDay: 'few', hardDay: ['coach'], dismissed: [], day: null, startClosed: null, review: null },

      // P-19, v119. The fitness trends the person follows, each once:
      // [{ id, startedAt: 'YYYY-MM-DD', activity }]. See TREND_RULES.
      trends: [],

      exercisePreferences: {}, // { [exerciseId]: { preference: 'avoid'|'less', setAt, source } } — per alongside_exercise_skip_dislike_spec_16may2026_v1.docx. Binary signal, not a rating (spec §6: "not a rating system... no stars, no thumbs, no scores"). First consumer: js/data/conditionProgrammes.js's candidate selection, 04 Aug 2026 — the full spec's in-session Skip flow (gym-programme.js/prescribed-session.js/core-session.js) remains separate future work.

      // ── LIFESTYLE ────────────────────────────────────────────
      lifestyle: {
        activityLevel:   null,  // sedentary|light|returning|moderate|active|very-active
                                // W2-3, 14 Aug 2026: 'returning' was missing here.
                                // ACTIVITY_CHIPS has written it since 11 Aug and all
                                // three readers handle it (filterByFitnessLevel 6,
                                // DIFFICULTY_CEILINGS 3, LOW_IMPACT_ONLY gated).
                                // Comment was stale, not the code.
        stressLevel:     null,  // exhausted|running-low|up-and-down|decent|pretty-good
                                // WRITE-1, 14 Aug 2026: comment previously said
                                // low|moderate|high|very-high, which the live writer
                                // (thread step 10, ENERGY_CHIPS) has never produced.
                                // Read by coldStartBias() in data/checkin.js.
        sleepQuality:    null,  // poor|okay|good
        exerciseHistory: null,  // 'never'|'lapsed'|'returning'|'active'
        returningAfter:  null,  // 'injury'|'illness'|'life'|'burnout'|null
                                // Writer: onboarding thread step 9e (OPEN-1, 14 Aug 2026).
                                // Reader: checkin-openings.js 'injury-recovery'.
        // RETIRED 14 Aug 2026 (OPEN-1). Both fields below had exactly one
        // writer -- views/onboarding/lifestyle.js, deleted in W3-A -- and
        // no live reader. exerciseHistory's only reader was the
        // return-to-fitness trigger, which now reads activityLevel;
        // sleepQuality's apparent reader in checkin.js is a different
        // field that shares a leaf name. Kept in defaults so existing
        // localStorage is not disturbed; removed from field-contract.js.
        // Do not write to these. Delete after one release.
      },

      // ── EQUIPMENT ────────────────────────────────────────────
      equipment: [],
      prescribedExercises: [],   // the person's own list ("My exercises"). v81: never app-built; no prescribedBy.
      scopeNoticeDue: false,     // v81, P0: true once after a retired condition is dropped; the statement is shown, then cleared.

      // ── STRATEGIC GOAL ───────────────────────────────────────
      strategicGoal: {
        primaryGoal:         null,
        targetDescription:   '',
        targetDate:          null,
        targetValue:         null,
        targetUnit:          null,
        weeklySessionTarget: 3,
        setAt:               null,
        targetSetAt:         null,
        weightTargetBand:    null,
        planPresentedAt:     null,
        measurementsOptIn:   [],
        review:              { lastOfferedAt: null, outcomes: [] }
      },

      // ── ACTIVE PROGRAMME ─────────────────────────────────────
      activeProgramme: {
        programmeId:              null,
        programmeName:            '',
        startDate:                null,
        currentWeek:              1,
        currentPhase:             null,
        sessionsThisWeek:         0,
        totalSessions:            0,
        milestones:               [],
        completed:                false,
        completedAt:              null,
        phase:                    1,
        weekPlan:                 null,
        sessionSequence:          [],
        missedSessions:           [],
        midProgrammeGlanceShown:  false,
        programmeReflectionShown: false
      },

      // ── STRETCH ARC (v62, 31 Aug 2026 — ARC-1) ───────────────
      // A direction for stretching over weeks, not a schedule. There is
      // no session list here on purpose: the arc shapes what a session
      // leans towards, and never dictates that one is owed.
      //
      // zonesWorked maps zone id -> ISO date last worked. A date, never a
      // count: "shoulders have not come up yet" is a fact about the plan,
      // "you have done shoulders three times" is a score.
      arc: {
        aimId:       null,   // id from data/aims.js
        strands:     [],     // up to AIMS.maxStrands strand ids
        marker:      "",     // the person's own words. Never parsed.
        goalId:      null,   // legacy, from data/goals.js. Read only.
        startedAt:   null,
        acceptedAt:  null,
        provenance:  "self", // "self" | "assigned"
        zonesWorked: {},     // { [zoneId]: 'YYYY-MM-DD' }
        active:      false
      },

      // ── PROGRESS LOG ─────────────────────────────────────────
      progressLog: [],

      // ── GYM PROGRAMME ────────────────────────────────────────
      gymProgrammeSession: 'A',
      gymProgrammeWeek:    1,

      // ── LIFT LOG (v20, 11 Aug 2026 — PT-4) ───────────────────
      // A MEMORY AID, not analytics. Graeme's framing, 11 Aug: "I want to
      // know what weights I was lifting last week so I know what settings
      // to add to the machines, rather than working blind." That is a note
      // someone leaves themselves, not a scoreboard.
      //
      // GOVERNED BY LOCKED PRINCIPLE P4 — the app may display load, the
      // coach never interprets it. No commentary on the delta in either
      // direction, no arrows, no colour-coding, no "new best". The
      // asymmetry is the reason: silence on a drop is only credible if
      // there is also silence on a rise. Celebrating is what creates the
      // shame — you cannot have one without the other.
      //
      // Off by default. Someone who turns it on has asked for it, which is
      // a different thing from being given it.
      liftLogEnabled: true,

      // { [exerciseId]: [ { at: ISO, weight: number, unit: 'kg'|'lb',
      //                     reps: number|null } ] }
      // Newest last. Capped per exercise in logLift(). Keyed by exercise id
      // rather than by session so recall works across programmes.
      liftLog: {},

      // ── PERSONAL BESTS (PB-1, 15 Aug 2026) ────────────────────
      //
      // Matrix decision 2, agreed 05 Jul: "basic performance logging
      // becomes a Personal-tier feature independent of the weekly
      // programme builder". Persona 2.7 — runs 10k, gyms, wants PBs, not
      // interested in mindful content. Without this he keeps a second app
      // for the one thing he cares about, and two-app users churn.
      //
      // STORED, NOT DERIVED, for one reason: liftLog caps at 20 entries
      // per exercise and evicts oldest-first. That is right for a memory
      // aid, whose only read is the most recent entry — but a genuine
      // best would be silently thrown away. Written as it happens
      // instead, so it survives.
      //
      // { [exerciseId]: { [metric]: { value, unit, at } } }
      //
      // ONLY unambiguous metrics. weight, reps, distance and speed are
      // "more is better" in every context this app logs them. durationMins
      // deliberately is NOT tracked: longer is better for a plank and
      // worse for a 5k, and a "best" that is sometimes backwards is worse
      // than none. Logged as an open item rather than guessed.
      personalBests: {},

      // Default OFF, and separate from liftLogEnabled on purpose.
      // Somebody using session notes as a memory aid did not ask to be
      // shown a best, and for personas 2.5, 2.8 and 2.13 a visible best
      // is a target to fall short of. 2.7 turns it on because he came
      // looking for it.
      showPersonalBests: false,

      // ── ACTIVITY LOG ─────────────────────────────────────────
      // Each entry: { date, type, durationMins, moodAfter (int|null),
      //               isEvent (bool), eventName (string|null), ... }
      activityLog: [],
      currentActivityEntry: null,

      // ── CHECK-IN ENGINE STATE ─────────────────────────────────
      checkin: {
        lastOpeningMode:      null,
        openingModeHistory:   [],
        lastMilestoneNoticed: null
      },

      // ── MINDFUL PROMPT ENGINE ─────────────────────────────────
      mindfulPromptDepth:     1,
      mindfulPromptFrequency: 'automatic',

      // ── EMPATHY TRANSFER (new, v9) ─────────────────────────────
      // 5-stage, session-count-gated prompt system. See
      // alongside_empathy_transfer_prompts_19may2026_v1.docx and
      // reflect.js v2 for the full mechanic. All defaults below match
      // the spec's "Store Schema Additions" table exactly.
      empathyTransferStage:     1,  // integer 1-5, current stage
      empathyPromptsFired:      0,  // integer, total prompts fired all time
      empathyPromptsAtStage:    0,  // integer, resets to 0 on stage advance
      lastEmpathyPromptSession: 0,  // integer, session count at last fire
      // EMP-4, 13 Aug 2026. ISO timestamp of the last empathy prompt, or
      // null. Needed because the cadence is now time-aware as well as
      // session-aware: persona 2.12 completed seven sessions in three
      // weeks and met the empathy arc ONCE, while persona 2.15 at
      // sixteen sessions met it four times. A session-only gate rations
      // the coaching voice in proportion to how few sessions somebody
      // does, which is exactly backwards for the people this is for.
      lastEmpathyPromptAt: null,    // ISO string | null
      // proposalBias: removed v79 (work list 2e). Its only reader,
      // resolveIntensity(), went with the dead engine. See _dropRetired().
      empathyPromptSkips:       0,  // integer, consecutive skip streak —
                                     // resets to 0 on any non-skip response
      // EMP-1. Which prompt last fired, and how many times running.
      // index -1 / stage 0 means "none yet" — distinct from index 0,
      // which is a real prompt. runLength caps repeats at 2 so a hard
      // fortnight does not produce the same sentence five times.
      empathyLastPrompt: { stage: 0, index: -1, runLength: 0 },
      // GM-1. lastSession/lastId drive cadence and no-repeat; shown[]
      // rotates the pool fairly; dismissed[] is permanent and never
      // re-offered. Dismissal is not a skip and is never counted as one.
      grounding: { lastSession: 0, lastId: null, shown: [], dismissed: [] },

      // ── LAST CHECK-IN ─────────────────────────────────────────
      lastCheckin: {
        unwell:          false,
        timestamp:       null
      },

      // ── CHECK-IN HISTORY ──────────────────────────────────────
      // Plain object keyed by "YYYY-MM-DD". NOT an array.
      checkinHistory: {},

      // ── ABSENCE AND RETURN ────────────────────────────────────
      absence: {
        context:          null,
        capturedAt:       null,
        // Undeclared until v21. Written by programmeEngine.js:268 and read
        // at :242/:263 — it worked only via the ...saved spread, and would
        // have been silently dropped by any migration rebuilding from
        // defaults. Same class as PT-10's undeclared fields.
        returnCapturedAt: null
      },

      // ── TEXT-TO-SPEECH ────────────────────────────────────────
      speechRate: 0.9,

      // ── ACTIVITY PREFERENCES ──────────────────────────────────
      activityPreferences: {},

      // v8: was string|null (single-select). Now string[] — multi-select,
      // agreed 13 May, rebuilt 05 Jul. e.g. ['gym','running','walking'],
      // or ['mixed'] for "a mix of things" (mutually exclusive with the
      // named identities — see settings.js renderMovementSection()).
      movementIdentity: [],

      sessionLocation:     null,
      lastProposalType:    null,
      lastProposalDate:    null,

      // ── CHECK-IN NOTIFICATION ────────────────────────────────
      checkInNotification: {
        enabled:           false,
        time:              null,
        permissionGranted: false
      },

      // ── NOTICING HUB ──────────────────────────────────────────
      journalEntries:        [],
      noticingWeekInCycle:   1,
      noticingLastTriggered: null,

      // ── MESSAGES (v101, B4) ───────────────────────────────────
      messages: { list: [], fetchedAt: null, read: [], dismissed: [], newsOn: false },
      // ── EVIDENCE (v102, B5) ───────────────────────────────────
      evidence: { surveyDone: false, figuresDone: false },

      // ── JOURNAL SETTINGS ──────────────────────────────────────
      journalSettings: {
        autoTagging:   true,
        categoryPrefs: []   // v100: topics start unticked
      },

      // ── NOTICING PREFERENCES ──────────────────────────────────
      noticingPreferences: {
        schedule: 'automatic',
        time:     null
      },

      // ── NOTICING PROGRESS ─────────────────────────────────────
      noticingProgress: {
        territoriesVisited: [],
        seriesProgress:     {},
        seriesUnlockedAt:   {},
        lastTerritoryId:    null
      },

      // ── IN STEP PROGRESS ───────────────────────────────────────
      inStepProgress: {
        // v122 (P-28). In Step as a programme. The tap is kept, never words.
        // v123: the old room's four fields are retired.
        // v133 (P-29): lastCarryAt, the local day of the last Carry it.
        programme: { part: 1, episode: 1, done: [], lastCarry: null, lastCarryAt: null, lastAnswer: null, offeredAt: null, offeredSession: 0 }
      },

      // v122 (P-28). Whether the coach's recorded voice plays.
      coachVoice: 'off',

      // ── SESSION BUILDER ───────────────────────────────────────
      generatedSession: {
        session: null,
        builtAt: null,
        inputs:  {}
      },

      // ── GENERAL GUIDANCE REMINDER ─────────────────────────────
      // GUIDANCE-1, 08 Sep 2026. When the general-guidance line was
      // last shown. null means never. Thirty days between showings:
      // a line that appears every session is a line nobody reads.
      guidanceShownAt: null,

      // SAVE-HANDOFF, 16 Sep 2026. What just finished, handed from the
      // session view to reflect.js so "Keep this one?" can be offered
      // without each view carrying its own save implementation.
      // Overwritten every session; activityLog holds the history.
      lastFinishedSession: null,

      // ── SAFETY ACKNOWLEDGEMENT ────────────────────────
      // SAFETY-GATE, 15 Sep 2026. Every time somebody has read and
      // acknowledged the hurt-and-ache guidance before a session.
      // Entries: { at, textVersion, surface }. Empty means never asked.
      //
      // This is evidence of notice and nothing more. It is not a waiver:
      // under the Consumer Rights Act 2015 s.65 no term or notice
      // excludes liability for personal injury caused by negligence, so
      // the wording acknowledged is "I have read this" and never
      // "I accept the risk". See safety-gate.js.
      safetyAckLog: [],

      // SMOOTH-P3a. The one resumable-session slot. See v76.
      activeSessionCheckpoint: null,
      // W3-13 (Schema v1.85). { at: ISO, name, moves } | null. Set when a
      // waiting session is saved for the person; Home says so once and
      // clears it.
      rescuedSession: null,

      // RED-FLAG, 28 Sep 2026. See js/data/red-flag.js and the v75 note.
      redFlag: { screenedAt: null, areas: [], textVersion: null, level: null, flaggedAt: null, clearedAt: null },

      // ── GUIDED CLASS ──────────────────────────────────────────
      // PLAYER-1, 08 Sep 2026. The only state a class in progress
      // keeps. Stored rather than held in module state because a
      // class runs fifteen minutes on a phone that will lock, take a
      // call, or go in a pocket -- and module state does not survive
      // any of those. `lighter` is fixed at start and never changes
      // mid-class. No completion count and no streak: four of the
      // seven classes exist to argue that today's result is not the
      // evidence, and a counter would contradict them from the corner
      // of the screen.
      activeClass: {
        id:           null,
        lighter:      false,
        sectionIndex: 0,
        beatIndex:    0,
        startedAt:    null
      },

      // ── WEEKLY PLAN ───────────────────────────────────────────
      weeklyPlan: {
        days: {
          monday:    { type: 'open', sessionType: null, durationMins: null, location: null, classFocus: [], activityName: null, label: null, enabled: false },
          tuesday:   { type: 'open', sessionType: null, durationMins: null, location: null, classFocus: [], activityName: null, label: null, enabled: false },
          wednesday: { type: 'open', sessionType: null, durationMins: null, location: null, classFocus: [], activityName: null, label: null, enabled: false },
          thursday:  { type: 'open', sessionType: null, durationMins: null, location: null, classFocus: [], activityName: null, label: null, enabled: false },
          friday:    { type: 'open', sessionType: null, durationMins: null, location: null, classFocus: [], activityName: null, label: null, enabled: false },
          saturday:  { type: 'open', sessionType: null, durationMins: null, location: null, classFocus: [], activityName: null, label: null, enabled: false },
          sunday:    { type: 'open', sessionType: null, durationMins: null, location: null, classFocus: [], activityName: null, label: null, enabled: false }
        },
        updatedAt: null
      },

      // ── SAFEGUARDING ──────────────────────────────────────────
      safeguarding: {
        lastSignpostedAt: null
      },

      // ── WEEKLY REVIEW ─────────────────────────────────────────
      weeklyReview: {
        periodStart:  null,
        periodEnd:    null,
        generatedAt:  null,
        narrative:    null,
        readAt:       null,
        dataUnlocked: false
      },

      // ── WEIGHT AND WATER LOGS ─────────────────────────────────
      weightLog: [],
      waterLog:  [],

      waterSettings: {
        dailyTargetMl:    2000,
        remindersEnabled: false,
        reminderCount:    2,
        windowStart:      9,
        windowEnd:        21
      },

      waterReminderEnabled: false,
      lastWaterReminder:    null,

      // ── COACH OFFERS ──────────────────────────────────────────
      coachOffers: {
        shown:    {},
        declined: {}
      },

      // ── UNWELL MODE ───────────────────────────────────────────
      unwellMode: {
        active:            false,
        kind:              null,
        startedAt:         null,
        recoveryStartedAt: null,
        daysHeld:          0,
        kindAtRecovery:    null
      },

      // ── FOOD PROMPTS ──────────────────────────────────────────
      foodPrompts: {
        lastBalanceAt:   [],
        lastEducationAt: null
      },

      // ── COMMUNITY AND IMPACT ──────────────────────────────────
      community: {
        credits:             0,
        lastCreditAt:        null,
        quarterlyAllocation: null,
        lastAllocationAt:    null,
        totalAllocated:      0
      },

      // ── ANNUAL REFLECTION ─────────────────────────────────────
      annualReflection: {
        lastGeneratedAt:  null,
        lastReadAt:       null,
        chaptersUnlocked: 0
      },

      // ── PRACTICE HISTORY ──────────────────────────────────────
      practiceHistory: {
        lastPlayed: {},
        favourites: []
      },

      // ── METADATA ─────────────────────────────────────────────
      createdAt: null,
      updatedAt: null
    };
  },

  get(path) {
    if (!this.data) this.init();
    if (!path) return this.data;
    // W5-18. Read by date, not only at load.
    if (path === 'conditionPainScores' || path.startsWith('conditionPainScores.')) {
      if (this.data.conditionPainScoresOn !== this._localDay()) this._expireOldScores(this.data);
    }
    const keys = path.split('.');
    let value = this.data;
    for (const key of keys) {
      if (value === null || value === undefined) return undefined;
      value = value[key];
    }
    return value;
  },

  set(path, value) {
    if (!path) return;
    // Mirrors get()'s lazy init above. Without it, any call site that
    // writes before it reads throws "Cannot set properties of null" on a
    // null this.data. app.js:150 inits on boot so this was never live,
    // but the asymmetry was a trap rather than a design -- get() healed
    // itself and set() did not, for no stated reason. Found by
    // tools/verify-dic1.mjs, 12 Aug 2026.
    if (!this.data) this.init();
    const keys = path.split('.');
    let obj = this.data;
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (!obj[key]) obj[key] = {};
      obj = obj[key];
    }
    obj[keys[keys.length - 1]] = value;
    // v135 (P-41 S2): no weight tracking in the 16-17 version, however written.
    if (['weightTracking', 'weight', 'weightLog', 'consent'].includes(keys[0])) this._youngNoWeight();
    // W5-18. Sore answers carry the day they were given, however written.
    if (keys[0] === 'conditionPainScores') this.data.conditionPainScoresOn = this._localDay();
    // WEIGHT-RECHECK (v116). The weight, the date or the target changed:
    // the 3 lb a week check runs again, however it was written.
    if (!this._rechecking && (path === 'weight' || path === 'targetDate' || path === 'weightTracking' ||
        keys[0] === 'strategicGoal')) this._recheckWeightTarget();
    this.data.updatedAt = new Date().toISOString();
    this.save();
  },

  /**
   * WEIGHT-RECHECK (v116; Graeme, 18 Oct). The target-weight check ran
   * only when a target was saved with a weight and a date already there
   * (my-programme.js); a later weight, date or target change was never
   * checked (Safeguarding Policy v13 §3.9 said so). Now, whenever any of
   * them changes and all three are known, the same check runs; a target
   * that has become faster than 3 lb a week is set aside -- cleared, so
   * nothing works towards it -- and weightTargetBand records "set-aside"
   * for My programme to say why. Weight tracking off: nothing is touched.
   * Nothing asks for a weigh-in.
   */
  _recheckWeightTarget() {
    const sg = this.data.strategicGoal;
    if (!sg || sg.targetUnit !== 'kg' || !(Number(sg.targetValue) > 0)) return;
    if (this.data.weightTracking !== true) return;
    const currentKg = Number(this.data.weight);
    const date = sg.targetDate || this.data.targetDate || null;
    if (!(currentKg > 0) || !date) return;
    const weeks = Math.max(1, Math.round((new Date(date) - Date.now()) / (7 * 86400000)));
    const r = validateWeightTarget({ currentKg, targetKg: Number(sg.targetValue), weeks,
      now: new Date().toISOString().slice(0, 10), trackingEnabled: true });
    if (r.band !== 'refuse') return;
    this._rechecking = true;
    try {
      this.data.strategicGoal = { ...sg, targetValue: null, targetUnit: null, weightTargetBand: 'set-aside' };
    } finally { this._rechecking = false; }
  },

  save() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Store: Error saving data', e);
    }
  },

  reset() {
    this.data = this.getDefaults();
    this.save();
    console.log('📦 Store reset');
  },

  /**
   * PT-2, 01 Oct 2026. Settings › Delete my health answers. Withdrawing
   * consent for health answers deletes them. Sessions and lifts stay
   * (without their notes); what the person said their body can do is reset
   * (LEGAL-TRUE), so sessions fall back to the careful defaults; a red-flag
   * stop stays in force, without the areas. The consent
   * is marked withdrawn, so the next health question asks again.
   */
  deleteHealthAnswers() {
    const d = this.getDefaults();
    this.data.checkinHistory      = {};
    this.data.lastCheckin         = { ...d.lastCheckin };
    this.data.conditions          = [];
    this.data.conditionMeta       = {};
    this.data.conditionsResolved  = [];
    this.data.conditionPainScores = {};
    this.data.severePainChoices   = [];
    this.data.weight              = null;
    this.data.weightLog           = [];
    this.data.journalEntries      = [];
    // LEGAL-TRUE. What they said about their body and how they have been
    // is health information too (Foot Anstey review prep, 01 Oct 2026).
    // W4-2. Careful until asked again, not unrestricted.
    this.data.capability          = { ...d.capability, clearedAt: new Date().toISOString() };
    this.data.assessment          = { ...d.assessment };
    this.data.lifestyle           = { ...(this.data.lifestyle || {}), returningAfter: null, stressLevel: null };
    this.data.onboarding          = { ...(this.data.onboarding || {}), hardBeforeSelections: [], primaryTerritory: null };
    if (this.data.liftLog && typeof this.data.liftLog === 'object') {
      for (const id of Object.keys(this.data.liftLog)) {
        const list = this.data.liftLog[id];
        if (Array.isArray(list)) this.data.liftLog[id] = list.map(e => { const { note, ...rest } = e || {}; return rest; });
      }
    }
    this.data.absence             = { ...(this.data.absence || {}), context: null, capturedAt: null };
    if (this.data.redFlag && typeof this.data.redFlag === 'object') this.data.redFlag = { ...this.data.redFlag, areas: [] };
    this.data.activityLog = (this.data.activityLog || []).map(e => {
      const { note, painChange, moodAfter, energyBefore, ...rest } = e || {};
      return rest;
    });
    // LEGAL-TRUE 3. Derived from today's check-in energy.
    delete this.data.todayIntensity;
    this.data.lighterDayDeclinedOn = null;
    // LEGAL-TRUE 2. Copies of check-in answers kept with sessions, and a
    // target weight, are health answers too.
    this.data.progressLog = (this.data.progressLog || []).map(e => {
      const { energyAtCheckin, conditionScores, ...rest } = e || {};
      return rest;
    });
    // v100 BUNDLE-TRUE. The built plan names a sore area; a session in
    // progress carries the finish screen's answers; today's area is a body
    // area; "care" opening mode comes from check-ins; the rate marker comes
    // from weight; notes on My exercises are often about an injury.
    this.data.generatedSession        = JSON.parse(JSON.stringify(d.generatedSession));
    this.data.lastFinishedSession     = null;
    this.data.activeSessionCheckpoint = null;
    this.data.rescuedSession          = null;
    if (this.data.currentActivityEntry && typeof this.data.currentActivityEntry === 'object') {
      const { note, moodAfter, painChange, energyBefore, ...rest } = this.data.currentActivityEntry;
      this.data.currentActivityEntry = rest;
    }
    this.data.todayPurposeArea = null;
    this.data.checkin = { ...(this.data.checkin || {}), lastOpeningMode: null, openingModeHistory: [] };
    this.data.weightRateRaisedAt = null;
    this.data.prescribedExercises = (this.data.prescribedExercises || []).map(e => {
      const { notes, ...rest } = e || {};
      return rest;
    });
    // P-44 S1. The list kept from before a professional's changes: its notes go too.
    // P-45. Changes waiting from a professional may carry their notes: they go.
    this.data.liveInbox = [];
    if (this.data.ownPrevious) this.data.ownPrevious = { ...this.data.ownPrevious, list: this.data.ownPrevious.list.map(e => { const { notes, ...rest } = e || {}; return rest; }) };
    const sg = this.data.strategicGoal;
    if (sg && typeof sg === 'object' && (sg.targetUnit === 'kg' || sg.weightTargetBand != null)) {
      this.data.strategicGoal = { ...sg, targetValue: null, targetUnit: null, weightTargetBand: null };
    }
    this.data.consent = { ...(this.data.consent || {}),
      health: { given: false, at: null, version: null, withdrawnAt: new Date().toISOString() } };
    this.save();
  },

  /**
   * LEGAL-TRUE, 01 Oct 2026. Reset all data, and an under-18 answer, leave
   * nothing of the person's on this phone: the store, and every other key
   * the app keeps (display settings, the last screen).
   */
  resetEverything() {
    try {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('alongside')) keys.push(k);
      }
      keys.forEach(k => localStorage.removeItem(k));
    } catch { /* storage unavailable: the reset below still runs */ }
    this.reset();
  },

  /** PT-2. One journal entry, by id. */
  deleteJournalEntry(id) {
    this.data.journalEntries = (this.data.journalEntries || []).filter(e => e && e.id !== id);
    this.save();
  },

  isOnboardingComplete() {
    return this.data.onboardingComplete === true;
  },

  hasActiveProgramme() {
    return !!(this.data.activeProgramme?.programmeId);
  },

  completeOnboarding() {
    this.data.onboardingComplete = true;
    this.data.createdAt = this.data.createdAt || new Date().toISOString();
    this.save();
  },

  /**
   * CHECKIN-2a. Add a sore area mid-programme.
   *
   * Before this, `conditions` was set at onboarding and never again, and
   * it is the ONLY input to bodyCaution -- so an area that was not
   * declared months earlier could be loaded all week with a silent card.
   *
   * The id must come from soreAreaOptions(). An id that resolves to no
   * real affectsAreas value produces a slider that works, saves, and
   * never fires a caution: a control that looks like it did something and
   * did not. Callers pass ids from the picker; this guards the field.
   *
   * Reactivating a dormant area is the same call. The record keeps its
   * history -- nobody re-declares anything.
   */
  addSoreArea(id) {
    if (typeof id !== "string" || !id) return false;
    const list = Array.isArray(this.data.conditions) ? this.data.conditions : [];
    const meta = (this.data.conditionMeta && typeof this.data.conditionMeta === "object")
      ? this.data.conditionMeta : {};
    const today = new Date().toISOString().slice(0, 10);
    const existing = meta[id];

    if (!list.includes(id)) this.data.conditions = [...list, id];

    this.data.conditionMeta = {
      ...meta,
      [id]: existing
        ? { ...existing, status: "active", dormantAt: null }
        : {
            addedAt: today, source: "checkin", status: "active", dormantAt: null,
            lastSoreAt: null, reportDays: 0, quietRun: 0, asks: 0
          }
    };
    this.data.updatedAt = new Date().toISOString();
    this.save();
    return true;
  },

  /**
   * SMOOTH-P4c. "It's better now". The person's call, never the app's.
   * The id leaves `conditions`, so the coach stops planning around it,
   * and is kept in conditionsResolved with the date. Its meta and
   * history are untouched, so "It's back" loses nothing.
   */
  resolveCondition(id) {
    const list = Array.isArray(this.data.conditions) ? this.data.conditions : [];
    if (!list.includes(id)) return false;
    this.data.conditions = list.filter(c => c !== id);
    const res = (this.data.conditionsResolved || []).filter(r => r.id !== id);
    this.data.conditionsResolved = [...res, { id, resolvedAt: new Date().toISOString() }];
    const meta = { ...(this.data.conditionMeta || {}) };
    if (meta[id]) meta[id] = { ...meta[id], status: "resolved" };
    this.data.conditionMeta = meta;
    const scores = { ...(this.data.conditionPainScores || {}) };
    delete scores[id];
    this.data.conditionPainScores = scores;
    this.data.updatedAt = new Date().toISOString();
    this.save();
    return true;
  },

  /** "It's back": the condition returns to the active list, as it was. */
  reopenCondition(id) {
    const res = this.data.conditionsResolved || [];
    if (!res.some(r => r.id === id)) return false;
    this.data.conditionsResolved = res.filter(r => r.id !== id);
    const list = Array.isArray(this.data.conditions) ? this.data.conditions : [];
    if (!list.includes(id)) this.data.conditions = [...list, id];
    const meta = { ...(this.data.conditionMeta || {}) };
    if (meta[id]) meta[id] = { ...meta[id], status: "active", dormantAt: null };
    this.data.conditionMeta = meta;
    this.data.updatedAt = new Date().toISOString();
    this.save();
    return true;
  },

  updateConditionPainScores(painScores) {
    this.data.conditionPainScores = { ...painScores };
    this.data.conditionPainScoresOn = this._localDay();   // P13
    this.data.updatedAt = new Date().toISOString();
    this.save();
  },

  /**
   * P13, v83. The CHECKIN-2a lifecycle, run after each check-in is saved.
   *
   * For an area that joined the list through a check-in tap (source
   * "checkin"), count the check-ins in a row, back from the latest, that
   * each reported it at 0 -- W3-4, Schema v1.82: however far apart. Three, and it
   * leaves `conditions` for `conditionMeta` as dormant. Areas the person
   * listed themselves are theirs to change and never lapse.
   */
  lapseQuietSoreAreas() {
    const history = this.data.checkinHistory || {};
    const meta = { ...(this.data.conditionMeta || {}) };
    let conditions = Array.isArray(this.data.conditions) ? [...this.data.conditions] : [];
    const keyFor = d => d.toISOString().split("T")[0];   // saveCheckin's key
    const today = new Date();
    for (const id of [...conditions]) {
      const m = meta[id];
      if (!m || m.source !== "checkin" || m.status === "dormant") continue;
      let quiet = 0, lastSore = m.lastSoreAt || null, reportDays = 0;
      for (const [k, e] of Object.entries(history)) {
        if (Number(e?.conditionLevels?.[id]) > 0) { reportDays++; if (!lastSore || k > lastSore) lastSore = k; }
      }
      // W3-4 (Schema v1.82). Check-ins in a row, however far apart: a day
      // with no check-in neither counts nor breaks the run. Consecutive
      // days kept one tap listed for weeks for anyone who checks in
      // irregularly -- which is who the app is for.
      for (const k of Object.keys(history).sort().reverse()) {
        const lv = history[k]?.conditionLevels?.[id];
        if (lv === undefined || lv === null) continue;
        if (Number(lv) === 0) { quiet++; continue; }
        break;
      }
      const next = { ...m, quietRun: quiet, lastSoreAt: lastSore, reportDays };
      if (quiet >= 3) {
        next.status = "dormant";
        next.dormantAt = this._localDay(today);
        conditions = conditions.filter(c => c !== id);
      }
      meta[id] = next;
    }
    this.data.conditionMeta = meta;
    this.data.conditions = conditions;
    this.data.updatedAt = new Date().toISOString();
    this.save();
  },

  // Records an active severe-pain choice (04 Aug 2026, Pain Input
  // Redesign follow-up). One record per date + exact severe-condition-id
  // set — deliberately not a single "last choice" value, so the coach
  // always asks fresh if the severe set changes, and history of what
  // was actually chosen (not just what was offered) is preserved.
  recordSeverePainChoice(conditionIds, choice) {
    const date = new Date().toISOString().slice(0, 10);
    const entry = {
      date,
      conditionIds: [...conditionIds].sort(),
      choice,
      chosenAt: new Date().toISOString(),
    };
    this.data.severePainChoices = [...(this.data.severePainChoices || []), entry];
    this.save();
    return entry;
  },

  // Sets or clears a per-exercise preference (04 Aug 2026). Binary
  // signal per alongside_exercise_skip_dislike_spec_16may2026_v1.docx
  // — 'avoid' (never suggest again) or 'less' (offer less often), not
  // a rating. preference=null clears it (reversible, per spec §2.2).
  setExercisePreference(exerciseId, preference, source = 'user') {
    const prefs = { ...(this.data.exercisePreferences || {}) };
    if (!preference) {
      delete prefs[exerciseId];
    } else {
      prefs[exerciseId] = { preference, setAt: new Date().toISOString(), source };
      // STAGE PATH P-1, v118. Not wanting a movement takes back a like.
      const liked = this.data.likedMovements;
      if (liked && exerciseId in liked) {
        const next = { ...liked };
        delete next[exerciseId];
        this.data.likedMovements = next;
      }
    }
    this.data.exercisePreferences = prefs;
    this.save();
  },

  /**
   * STAGE PATH P-1, v118. "Loved it": liked today. Takes back any
   * 'less' or 'avoid' for the same movement, so it is one or the other.
   */
  likeMovement(exerciseId) {
    if (typeof exerciseId !== 'string' || !exerciseId) return;
    const prefs = { ...(this.data.exercisePreferences || {}) };
    delete prefs[exerciseId];
    this.data.exercisePreferences = prefs;
    this.data.likedMovements = { ...(this.data.likedMovements || {}), [exerciseId]: this._localDay() };
    this.save();
  },

  /** STAGE PATH P-1, v118. A like taken back. */
  unlikeMovement(exerciseId) {
    const next = { ...(this.data.likedMovements || {}) };
    if (!(exerciseId in next)) return;
    delete next[exerciseId];
    this.data.likedMovements = next;
    this.save();
  },

  /**
   * STAGE PATH P-1, v118. The first-open screen was shown today (choice
   * null), or one of its choices was made. Anything else is refused.
   */
  setDayOpen(choice = null) {
    if (choice !== null && !this.PATH_VALUES.dayChoice.includes(choice)) return;
    this.data.dayOpen = { date: this._localDay(), choice };
    this.save();
  },

  /** STAGE PATH P-1, v118. Today's dayOpen, or null when it is another day's. */
  dayOpenToday() {
    const d = this.data.dayOpen;
    return d && d.date === this._localDay() ? { date: d.date, choice: d.choice ?? null } : null;
  },

  /**
   * P-19, v119. Start following a trend today (again, if already followed:
   * it starts over). Refuses an unknown trend or an activity it does not
   * allow. Returns true when saved.
   */
  startTrend(id, activity = null) {
    const allowed = this.TREND_RULES[id];
    if (!Object.prototype.hasOwnProperty.call(this.TREND_RULES, id)) return false;
    if (activity !== null && !allowed.includes(activity)) return false;
    const rest = (this.data.trends || []).filter(t => t && t.id !== id);
    this.set('trends', [...rest, { id, startedAt: this._localDay(), activity }]);
    return true;
  },

  /** P-19, v119. Change a followed trend's activity, keeping its start day. */
  changeTrendActivity(id, activity) {
    const list = this.data.trends || [];
    const t = list.find(x => x && x.id === id);
    if (!t || !this.TREND_RULES[id].includes(activity)) return false;
    this.set('trends', list.map(x => x === t ? { ...t, activity } : x));
    return true;
  },

  /** P-19, v119. Stop following a trend. */
  stopTrend(id) {
    this.set('trends', (this.data.trends || []).filter(t => t && t.id !== id));
  },

  /**
   * P-19, v119. The week of a followed trend: 1 on the day it started,
   * 2 from the seventh day after, and so on. A start in the future reads
   * as week 1. null when the trend is not followed. Derived, never stored.
   */
  trendWeek(id, now = new Date()) {
    const t = (this.data.trends || []).find(x => x && x.id === id);
    if (!t) return null;
    const [y, m, d] = t.startedAt.split('-').map(Number);
    const start = new Date(y, m - 1, d);
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = Math.round((day - start) / 86400000);
    return days < 0 ? 1 : Math.floor(days / 7) + 1;
  },

  /**
   * P-19, v119. The finish's "Count this as a session": mark one snack as
   * counted, or take it back. Refuses an entry that is not a snack.
   */
  setSnackCounted(entryId, yes) {
    const log = this.data.activityLog || [];
    const e = log.find(x => x && x.id === entryId);
    if (!e || e.snack !== true) return false;
    const next = { ...e };
    if (yes) next.counted = true; else delete next.counted;
    this.set('activityLog', log.map(x => x === e ? next : x));
    return true;
  },

  /**
   * logLift(exerciseId, { weight, unit, reps }) — PT-4, 11 Aug 2026.
   * Appends one entry. No-ops when liftLogEnabled is false, so callers do
   * not each need to check. Caps at 20 entries per exercise: this is a
   * memory aid, not a training history, and the only read is the most
   * recent one.
   */
  logLift(exerciseId, entry) {
    if (!exerciseId || !entry) return null;
    if (this.data.liftLogEnabled !== true) return null;
    // W4-15. A note is often about how a body part felt: a health answer.
    // Not kept without the health consent; the numbers are.
    const healthOk = consentCovers(this.data.consent?.health);   // W4-26: the same test as everywhere

    // Generalised 11 Aug 2026 from weight-and-reps to whatever the
    // exercise actually produces. Graeme: "the weight, time, tension,
    // etc as discussed."
    //
    // A treadmill session produces a speed and an incline; a cross
    // trainer produces a resistance level; a band produces a colour; a
    // plank produces a duration. Recording only weight meant that for
    // most of the database there was nothing to write down, and a
    // person came back next week with nothing to go on.
    //
    // Every field is optional and free-form within its type. Nothing is
    // computed from them, nothing is compared, and nothing is narrated
    // -- P4 applies: these are notes the person left themselves.
    const NUMERIC = ['weight', 'reps', 'speed', 'incline', 'level',
                     'distance', 'durationMins'];
    const TEXT    = ['tension', 'note'];

    const record = { at: new Date().toISOString() };
    let hasValue = false;
    for (const k of NUMERIC) {
      if (typeof entry[k] === 'number' && !Number.isNaN(entry[k])) {
        record[k] = entry[k]; hasValue = true;
      }
    }
    for (const k of TEXT) {
      if (k === 'note' && !healthOk) continue;
      if (typeof entry[k] === 'string' && entry[k].trim()) {
        record[k] = entry[k].trim().slice(0, 60); hasValue = true;
      }
    }
    if (!hasValue) return null;
    if (record.weight !== undefined) {
      record.unit = (entry.unit === 'kg' || entry.unit === 'lb') ? entry.unit : this.liftUnit();
    }

    const log = { ...(this.data.liftLog || {}) };
    const list = [...(log[exerciseId] || [])];
    list.push(record);
    if (list.length > 20) list.splice(0, list.length - 20);
    log[exerciseId] = list;
    this.data.liftLog = log;

    // ── PB-1 (15 Aug 2026) ────────────────────────────────────────────
    //
    // Updated on the way in, because liftLog evicts at 20 entries and a
    // best that only existed in the evicted tail would vanish silently.
    //
    // Recorded regardless of showPersonalBests. The toggle governs
    // whether the person is SHOWN a best, not whether one is kept —
    // otherwise turning it on later would show an empty history and
    // quietly lose everything they had already done. Nothing reads this
    // unless they ask for it.
    const PB_METRICS = ['weight', 'reps', 'distance', 'speed'];
    const bests = { ...(this.data.personalBests || {}) };
    const forEx = { ...(bests[exerciseId] || {}) };
    let changed = false;
    for (const m of PB_METRICS) {
      if (typeof record[m] !== 'number') continue;
      const current = forEx[m];
      // Strictly greater: equalling a best is not beating it, and
      // announcing it as new would be a small untruth.
      if (!current || record[m] > current.value) {
        forEx[m] = { value: record[m], at: record.at };
        if (m === 'weight' && record.unit) forEx[m].unit = record.unit;
        changed = true;
      }
    }
    if (changed) {
      bests[exerciseId] = forEx;
      this.data.personalBests = bests;
    }

    this.data.updatedAt = new Date().toISOString();
    this.save();
    return list[list.length - 1];
  },

  /**
   * ASSESS-1. Record a baseline or a reassessment.
   *
   * This is the first writer of fitnessLevel outside Settings, and
   * therefore the first thing in the product that can move the
   * difficulty ceiling on the person's behalf.
   *
   * WHY IT WRITES fitnessLevel RATHER THAN A NEW FIELD. Three readers
   * already resolve `fitnessLevel || lifestyle.activityLevel` --
   * _difficultyCeiling(), _filterCandidates() and workoutGenerator. A
   * fourth field would mean each of them learning about it, and a reader
   * that missed the update would silently keep using the old level. One
   * field, one meaning.
   *
   * Settings remains an override, deliberately. Somebody who disagrees
   * with the read must be able to say so, and the app must not argue.
   *
   * @param {object} p
   * @param {string} p.measuredLevel  sedentary|light|moderate|active|very-active
   * @param {object} p.results        how each movement felt, their words
   * @param {number} [p.week]         programme week, for a reassessment
   * @returns {object|null} the recorded entry
   */
  recordAssessment({ measuredLevel, results, week } = {}) {
    const LEVELS = ['sedentary', 'light', 'moderate', 'active', 'very-active'];
    if (!LEVELS.includes(measuredLevel)) {
      console.error('Store: recordAssessment called with an unknown level', measuredLevel);
      return null;
    }

    const a = { ...(this.data.assessment || {}) };
    const previous = a.baseline ? (a.history.length
      ? a.history[a.history.length - 1].measuredLevel
      : a.baseline.measuredLevel) : null;

    const entry = {
      at: new Date().toISOString(),
      measuredLevel,
      results: results || {},
      ...(typeof week === 'number' ? { week } : {}),
      ...(previous ? { changedFrom: previous } : {})
    };

    if (!a.baseline) {
      a.baseline = entry;
    } else {
      // Capped at 12: four phase boundaries a year for three years. This
      // is a record of where somebody has been, not a dataset.
      a.history = [...(a.history || []), entry].slice(-12);
    }
    a.declined = false;
    this.data.assessment = a;

    // The point of the whole feature.
    this.data.fitnessLevel = measuredLevel;
    this.data.updatedAt = new Date().toISOString();
    this.save();
    return entry;
  },

  /**
   * ASSESS-1. What changed since last time, or null on a baseline.
   *
   * Returns the two levels and a direction. Deliberately NOT a score, a
   * percentage or a streak of improvements -- P4, and the same restraint
   * that keeps lastLift() free of deltas.
   *
   * 'down' is a first-class answer. Somebody returning after illness
   * gets an honest read, and a measure that only ever ratchets up
   * becomes another thing to fall behind.
   */
  assessmentChange() {
    const a = this.data.assessment || {};
    const latest = (a.history && a.history.length)
      ? a.history[a.history.length - 1]
      : a.baseline;
    if (!latest || !latest.changedFrom) return null;
    const LEVELS = ['sedentary', 'light', 'moderate', 'active', 'very-active'];
    const from = LEVELS.indexOf(latest.changedFrom);
    const to   = LEVELS.indexOf(latest.measuredLevel);
    if (from < 0 || to < 0) return null;
    return {
      from: latest.changedFrom,
      to:   latest.measuredLevel,
      direction: to > from ? 'up' : to < from ? 'down' : 'same'
    };
  },

  /** ASSESS-1. Remember a skip, so nobody is asked twice. */
  declineAssessment() {
    const a = { ...(this.data.assessment || {}) };
    a.declined = true;
    a.lastOfferedAt = new Date().toISOString();
    this.data.assessment = a;
    this.save();
  },

  /**
   * PB-1. The recorded bests for an exercise, or null.
   *
   * Returns the record only. No delta against the last attempt, no
   * ranking, no streak of improvements — same restraint as lastLift(),
   * and for the same reason: P4. The person can see what their best is;
   * the coach does not tell them what it means.
   */
  personalBest(exerciseId) {
    const b = (this.data.personalBests || {})[exerciseId];
    return b && Object.keys(b).length ? b : null;
  },

  /**
   * lastLift(exerciseId) — most recent entry, or null.
   * Deliberately returns the entry only. No delta, no comparison, no
   * "best" — see P4 and the liftLog note in getDefaults().
   */
  lastLift(exerciseId) {
    const list = (this.data.liftLog || {})[exerciseId];
    if (!Array.isArray(list) || list.length === 0) return null;
    return list[list.length - 1];
  },

  /**
   * logExerciseFeedback(exerciseId, feedback) — PT-12, 11 Aug 2026.
   *
   * Writes the field applyFeedbackWeighting() (exercises/index.js:219) has
   * been reading since v1.3 with NOTHING ever writing it — so the weighting
   * logic has never once run on real data, always falling back to []. The
   * response was built; the capture never was. Fifth confirmed instance of
   * that pattern in this codebase.
   *
   * feedback: 'too-hard' | 'too-easy'. Binary, matching the reader's
   * contract exactly — not a rating. Consistent with exercisePreferences
   * (v17) and the skip/dislike spec's §6: no stars, no scores.
   *
   * Capped at 200 entries globally; the reader only ever looks at the last
   * 5 per exercise.
   */
  logExerciseFeedback(exerciseId, feedback) {
    if (!exerciseId) return null;
    if (feedback !== 'too-hard' && feedback !== 'too-easy') return null;

    const log = [...(this.data.exerciseFeedback || [])];
    log.push({ exerciseId, feedback, at: new Date().toISOString() });
    if (log.length > 200) log.splice(0, log.length - 200);
    this.data.exerciseFeedback = log;
    this.data.updatedAt = new Date().toISOString();
    this.save();
    return log[log.length - 1];
  },

  /**
   * completedSessions(entries) — COUNT-1, 12 Aug 2026.
   *
   * The single definition of "a session that happened".
   *
   * Graeme, device pass part 4: "7 out of 3 sessions registered on both
   * home and progress pages, but not in the 'Build your base' section in
   * progress which is the reliable data. These need to match and I would
   * guess the 'build your base' data collection is correct."
   *
   * He is right, and it was three different rules:
   *   today.js      counted EVERY activityLog entry, partials included
   *   progress.js   counted every entry in the window, partials included
   *   programmeEngine counted activeProgramme.totalSessions, which only
   *                   increments on genuine completion
   *
   * So the two prominent numbers were inflated by every session somebody
   * opened and backed out of, and the accurate one was buried inside a
   * programme card. Three surfaces, three answers, and the person has no
   * way to know which to believe.
   *
   * A partial is a real record and stays in activityLog -- it is how the
   * app knows you started, and it feeds continuity. It is just not a
   * session you did, and it must never be counted as one.
   */
  completedSessions(entries) {
    const done = (entries || []).filter(e => e && e.status !== 'partial');
    if (!done.some(e => e.snack === true && e.counted !== true)) return done;
    // v120. Uncounted snacks on one local day are one day moved.
    const dayOf = e => { const t = Date.parse(e.completedAt || e.date); return Number.isFinite(t) ? this._localDay(new Date(t)) : null; };
    const firstOfDay = new Map();
    const out = [];
    for (const e of done) {
      const day = e.snack === true && e.counted !== true ? dayOf(e) : null;
      if (!day) { out.push(e); continue; }
      const at = firstOfDay.get(day);
      if (at === undefined) { firstOfDay.set(day, out.length); out.push({ ...e, snacksInDay: 1 }); continue; }
      const f = out[at];
      out[at] = { ...f, snacksInDay: f.snacksInDay + 1,
        durationMins: (Number(f.durationMins) || 0) + (Number(e.durationMins) || 0),
        exerciseIds: [...new Set([...(f.exerciseIds || []), ...(e.exerciseIds || [])])] };
    }
    return out;
  },

  /**
   * clearExerciseFeedback(exerciseId) — FEED-1, 12 Aug 2026.
   *
   * Removes every entry for one exercise, so tapping the button that is
   * already set undoes it. The same undo "Not a fan of this one" offers,
   * and for the same reason: somebody who taps by accident, or changes
   * their mind by the next set, must be able to take it back. A signal
   * you cannot withdraw is one people stop giving.
   *
   * Removes ALL entries for that id, not just the last, because the
   * reader looks at the last five and leaving four behind would mean the
   * undo silently did nothing.
   */
  clearExerciseFeedback(exerciseId) {
    if (!exerciseId) return null;
    const log = (this.data.exerciseFeedback || []).filter(e => e.exerciseId !== exerciseId);
    this.data.exerciseFeedback = log;
    this.data.updatedAt = new Date().toISOString();
    this.save();
    return log;
  },

  // logSession() REMOVED 12 Aug 2026 (PT-5). Zero callers, confirmed by
  // exhaustive search: quiet-session.js has a local function of the same
  // name that writes elsewhere, which is what made this look alive.
  //
  // progressLog itself stays -- it is written by programmeEngine.js and
  // read by gym-programme.js. Only this writer was dead.
  //
  // Worth recording: it wrote `durationMinutes` while logActivity()
  // writes `durationMins`. That divergence is where PT-3's
  // under-reported minutes began, and removing the source stops it being
  // copied again by somebody reading store.js for a pattern to follow.


  /**
   * logActivity(entry) — the single shared write path for activityLog.
   * 16 Jul 2026, v10 (S4-B3-3). Added to fix a confirmed duplicate/phantom-
   * write bug: coach-reflection.js, workout.js, and yoga-session.js were
   * each writing to activityLog directly, with no shared contract and no
   * protection against double-firing. Root cause (phantom write on mere
   * activity selection, before completion) is fixed at the call sites —
   * this function is the defensive backstop, not the primary fix.
   *
   * Assigns an id if the entry doesn't already have one. Rejects (returns
   * null, does not write) if an entry already exists with the same `type`
   * and a `completedAt` within `dedupeWindowMs` of the new entry's
   * completedAt — this catches genuine accidental double-fires.
   *
   * 30 Jul 2026 — dedupeWindowMs default reduced from 2 minutes to 10
   * seconds. Found on-device testing the yoga-session.js v6 fix (same
   * day): two genuinely different, real yoga completions 83 seconds
   * apart were rejected as a dupe — the 2-minute window was built to
   * catch near-instantaneous accidental double-fires (a double-tap, or
   * exactly the stuck-screen re-tap bug just fixed in yoga-session.js
   * v6), which happen within a second or two, not two minutes. 10
   * seconds still comfortably covers a slow-rendering device where
   * someone taps again after a couple seconds of apparent nothing,
   * while no longer catching two real, distinct completions as a false
   * positive. No caller overrides this default — applies to every
   * activity type uniformly. Separately flagged, NOT fixed here: when a
   * write is rejected, the calling session view still shows its normal
   * "done" success screen with credits — the person has no way to know
   * the completion wasn't actually saved. That needs a coach-voiced
   * message, a content/UX decision, not a code-only fix — logged on the
   * master schedule.
   *
   * @param {object} entry — activityLog entry fields (id optional)
   * @param {number} [dedupeWindowMs=10000]
   * @returns {object|null} the written entry, or null if rejected as a dupe
   */
  /**
   * ARC-1. Records that a zone was worked, as a DATE. Called when a
   * stretch session is built, not when it is completed -- a session
   * somebody started and abandoned still tells us the plan came here, and
   * making coverage depend on finishing would quietly reintroduce
   * completion pressure through the back door.
   */
  /**
   * ARC-EVERYTHING, 16 Sep 2026. Everything counts towards the arc.
   *
   * Graeme: "Absolutely everything should go towards progress 100%...
   * I've turned up. That's number one. I've done a session. That's
   * number two."
   *
   * 🔴 TWO FAULTS MADE THAT IMPOSSIBLE, and both were structural.
   *
   *   1. markZonesWorked() had exactly ONE caller in the whole app --
   *      the stretch-zone picker in session-builder-ui.js. Every
   *      workout, core session, gym programme, class, walk and morning
   *      session marked nothing. The arc could only see stretching.
   *
   *   2. `lit` on Today asks whether any of a strand's ZONES has been
   *      worked. 18 of 30 strands carry NO zones -- they carry
   *      sessionTypes instead. [].some() is false forever, so Trunk
   *      strength, Staying-power and Pacing yourself were incapable of
   *      lighting no matter what anybody did.
   *
   *      Graeme's first screenshot said "Trunk strength and Trusting
   *      your body again haven't come up yet" in a week he had done
   *      strength work. The arc was not behind. It could not see.
   *
   * ⚫ TWO CHANNELS, BECAUSE THE STRANDS ARE GENUINELY TWO KINDS. Body
   * strands light from the areas the exercises worked; capability
   * strands light from the type of session it was. Both are DATES, never
   * counts -- a strand is lit or it is not, which is a fact about the
   * plan rather than a score, and that decision is ARC-1's, kept.
   *
   * ⚫ CALLED FROM logActivity(), the single write path. Eleven views
   * each remembering to call this is how markZonesWorked ended up with
   * one caller in the first place.
   *
   * Contribution is computed from WHAT WAS DONE, never from how the
   * session was created -- so a session somebody built themselves, one
   * the coach proposed, and one captured afterwards all count the same.
   */
  markSessionWorked(session) {
    if (!session) return;
    const arc = this.get("arc") || {};
    if (!arc.aimId) return;              // nothing to credit yet
    const today = new Date().toISOString().split("T")[0];

    // Capability strands: the type of session it was -- or, for a session
    // put together as it went, the kind its moves fit (W3-16, creditTypes).
    const credit = [session.sessionType, ...(Array.isArray(session.creditTypes) ? session.creditTypes : []),
                    ...(session.practice ? ['practice'] : [])]   // W5-15: lights mind strands
      .filter(t => typeof t === 'string' && t);
    if (credit.length) {
      const types = { ...(arc.typesWorked || {}) };
      for (const t of credit) types[t] = today;
      arc.typesWorked = types;
    }

    // Body strands: the areas its movements actually worked.
    const areas = [];
    for (const ex of (session.exercises || [])) {
      for (const a of (ex && ex.affectsAreas) || []) {
        if (!areas.includes(a)) areas.push(a);
      }
    }
    const zones = zonesForAreas(areas);
    if (zones.length) {
      const worked = { ...(arc.zonesWorked || {}) };
      for (const z of zones) worked[z] = today;
      arc.zonesWorked = worked;
    }

    // ARC-CREDIT (v115). Was `if (type || ...)`: `type` is not defined here,
    // so this threw on every call and the credit was never saved.
    if (credit.length || zones.length) this.set("arc", arc);
  },

  markZonesWorked(zoneIds) {
    if (!Array.isArray(zoneIds) || !zoneIds.length) return;
    const arc   = this.get("arc") || {};
    const today = new Date().toISOString().split("T")[0];
    const worked = { ...(arc.zonesWorked || {}) };
    for (const id of zoneIds) worked[id] = today;
    this.set("arc", { ...arc, zonesWorked: worked });
  },

  /**
   * ARC-1. Zones the arc has not reached yet, oldest-first, so the coach
   * can offer what has been missed rather than announce what has been
   * done. Never surfaced as a count.
   */
  zonesNotRecentlyWorked(allZoneIds, limit = 3) {
    const worked = (this.get("arc") || {}).zonesWorked || {};
    const never  = allZoneIds.filter(id => !worked[id]);
    if (never.length) return never.slice(0, limit);
    return allZoneIds
      .slice()
      .sort((a, b) => String(worked[a]).localeCompare(String(worked[b])))
      .slice(0, limit);
  },

  /**
   * D-11 (v114). Where a session happened, when the app was told. Never
   * a guess: null unless the entry says, or the session is one whose
   * place was asked when it started (sessionLocation), or its type is a
   * place (a gym visit, an outdoor ride).
   */
  _placeOf(entry) {
    const PLACES = ['home', 'gym', 'outside'];
    if (PLACES.includes(entry && entry.place)) return entry.place;
    if (!entry) return null;
    if (entry.type === 'gym' && entry.source === 'self-logged') return 'gym';
    if (['outdoor-cycle', 'hike', 'outdoor'].includes(entry.type)) return 'outside';
    if (['workout', 'freestyle', 'capture'].includes(entry.type)) {
      const where = this.data.sessionLocation;
      return PLACES.includes(where) ? where : null;
    }
    return null;
  },

  logActivity(entry, dedupeWindowMs = 10 * 1000) {
    if (!entry || !entry.type) {
      console.error('Store: logActivity called without a type', entry);
      return null;
    }

    const log = this.data.activityLog || [];
    const newCompletedAt = entry.completedAt ? new Date(entry.completedAt).getTime() : Date.now();

    const isDupe = log.some(e => {
      if (e.type !== entry.type) return false;
      if (e.rescued || entry.rescued) return false;   // W3-13: a rescued session is another one
      if (!e.completedAt) return false;
      const existingTime = new Date(e.completedAt).getTime();
      return Math.abs(existingTime - newCompletedAt) < dedupeWindowMs;
    });

    if (isDupe) {
      console.warn('Store: logActivity rejected a likely duplicate write', entry);
      // v82, P2. The session is logged already; its hand-off must not be
      // lent to whatever is logged next.
      const fin = this.get('lastFinishedSession');
      if (fin && !fin.loggedAt) this.set('lastFinishedSession', { ...fin, loggedAt: new Date().toISOString() });
      return null;
    }

    // ALWAYS-CORE, 16 Sep 2026. STAMP sessionType, BECAUSE NOTHING DID.
    //
    // Graeme, testing the 1-to-1 path: "The options are core, mobility
    // and stretch. It seems to always be core."
    //
    // It always was. chooseSessionType() step 2 picks the first arc type
    // NOT in recentSessionTypes(), and recentSessionTypes() filters the
    // activity log on validType(e.sessionType) -- a field no view ever
    // wrote. So `recent` was permanently [], firstUnused() always
    // returned arcTypes[0], and a rotation that reads as a rotation was a
    // deterministic pick of the first element wearing the reason
    // "arc-gap". Three sessions in, still core.
    //
    // 🔴 Schema.md §activityLog[].sessionType ALREADY SAID "Written by
    // store.logActivity(), from the sessionType supplied by whichever
    // builder produced the session." It was not. The documentation and
    // the reader agreed; nothing executed. Same shape as CARD-6's grammar
    // fix, which three documents also called done.
    //
    // ⚫ STAMPED HERE, NOT IN ELEVEN VIEWS. logActivity() is the single
    // write path and the schema already names it as the writer. Eleven
    // call sites each remembering to pass a field is how five views got
    // wired and called thirteen.
    //
    // An explicit sessionType on the entry always wins: a caller that
    // knows better than the store should not be overruled by it.
    // v82, P2. Where the session being logged is described: a session
    // handed off in this same moment (yoga, capture write it just before
    // logging), or -- for a workout -- the one in the player. NEVER an
    // older lastFinishedSession: at logging time that is the previous
    // session, and borrowing it stamped the last strength session onto
    // every walk and breathing session that followed.
    const _thisSession = (() => {
      try {
        // The hand-off is this session only until it has been logged once,
        // and only if nothing already in the log is as recent -- a
        // hand-off written AFTER its own log entry (before v82) is not.
        const fin = this.get('lastFinishedSession');
        const at  = fin && Date.parse(fin.at);
        const log = Array.isArray(this.data.activityLog) ? this.data.activityLog : [];
        const newer = log.some(e => e && Date.parse(e.completedAt || e.date) >= at);
        if (fin && fin.session && at && !fin.loggedAt && !newer) {
          this.set('lastFinishedSession', { ...fin, loggedAt: new Date().toISOString() });
          return fin.session;
        }
        if (entry.type === 'workout') {
          const gen = this.get('generatedSession');
          if (gen && gen.session) return gen.session;
        }
      } catch { /* absent is normal -- see Schema.md, not back-filled */ }
      return null;
    })();
    const _inferredType = (() => {
      if (entry.sessionType) return entry.sessionType;
      // v77. Put together by the person: stated or nothing, never inferred.
      if (entry.type === 'freestyle' || entry.type === 'capture') return null;
      return (_thisSession && _thisSession.sessionType) || null;
    })();

    // P25, v86. One id per entry: an id already in the log (a leftover
    // entry spread into a new session) is replaced, never repeated.
    const _idTaken = entry.id && log.some(e => e && e.id === entry.id);
    if (_idTaken) console.warn('Store: logActivity gave a new id to an entry reusing', entry.id);
    const finalEntry = {
      ...entry,
      // After the spread, so a reused id cannot win back.
      id: (!_idTaken && entry.id) || (new Date().toISOString() + '_' + Math.random().toString(36).slice(2, 6)),
      sessionType: _inferredType,
      place: this._placeOf(entry)
    };
    // STAGE PATH P-1, v118. The door and feeling of a session the Plan
    // built: kept when valid, null when not, never added when absent.
    if ('door' in finalEntry && !this.PATH_VALUES.door.includes(finalEntry.door)) finalEntry.door = null;
    if ('feeling' in finalEntry && !this.PATH_VALUES.feeling.includes(finalEntry.feeling)) finalEntry.feeling = null;
    // P-19, v119. A snack's marks, a trend and an effort: valid or removed
    // (never added when absent).
    { const c = this._cleanSnackMarks(finalEntry);
      if (c !== finalEntry) { for (const k of ['snack', 'counted', 'trend', 'effort']) { if (k in c) finalEntry[k] = c[k]; else delete finalEntry[k]; } } }

    // ARC-EVERYTHING, 16 Sep 2026. Credit the arc here, at the single
    // write path, so every door counts without each view remembering to.
    // markZonesWorked() had ONE caller for exactly that reason.
    //
    // After the dedupe check above, so a rejected duplicate credits
    // nothing twice. Wrapped: a session must be logged even if crediting
    // the arc fails, because the log is the record and the arc is the
    // commentary on it.
    try {
      this.markSessionWorked({
        practice:    ['breathing', 'mindful', 'mindfulness', 'practice', 'quiet', 'quiet-session'].includes(entry.type),   // W5-15
        sessionType: _inferredType,
        exercises:   (_thisSession && _thisSession.exercises) || entry.exercises || [],
        creditTypes: (_thisSession && _thisSession.creditTypes) || []   // W3-16
      });
    } catch { /* the log is the record; the arc is commentary on it */ }

    // W3-20. A community credit for every completed movement session:
    // not breathing, mindful or quiet practices (decision 4a), not a
    // session stopped part-way.
    try {
      const NOT_MOVEMENT = ['breathing', 'mindful', 'mindfulness', 'practice'];
      if (finalEntry.status !== 'partial' && !NOT_MOVEMENT.includes(finalEntry.type)) this.awardCommunityCredit();
    } catch { /* the log is the record */ }

    // EMPTY-SESSION GUARD (11 Aug 2026). Graeme: "I opened a session and
    // without completing one session at all I exited. It saved it."
    //
    // Ten views carry the same savePartialSession() pattern and all of
    // them logged unconditionally, so opening a session and backing
    // straight out wrote a record of something that never happened.
    //
    // That is worse than untidy now that exerciseHistory exists: a
    // phantom entry would make exercises look familiar and skew
    // continuity-aware selection toward movements the person never
    // performed. It also quietly misrepresents someone's own record back
    // to them, which is the opposite of what an honest activity log is
    // for.
    //
    // Guarded here rather than in each view, so no future session type
    // can reintroduce it. Only genuinely empty partials are dropped:
    // three minutes of a walk is a real partial and is kept.
    const isEmptyPartial =
      finalEntry.status === 'partial' &&
      !(finalEntry.exercisesCount > 0) &&
      !(finalEntry.durationMins   >= 1) &&
      !(finalEntry.distanceKm     > 0);

    if (isEmptyPartial) return null;

    // P19. Where each move was done, for exerciseHistory only: forwarded
    // below, never stored on the entry.
    const exerciseSections = finalEntry.exerciseSections;
    delete finalEntry.exerciseSections;

    this.data.activityLog = [...log, finalEntry];
    this.data.updatedAt = new Date().toISOString();
    this.save();

    // CONT-1: a completion that names its exercises also updates
    // exerciseHistory. Single write path, so no call site can record a
    // session without recording what was in it. Partial exits are
    // excluded deliberately -- an abandoned session did not teach
    // anything and must not make an exercise look familiar.
    if (finalEntry.status !== 'partial' && Array.isArray(finalEntry.exerciseIds)) {
      this.recordExercises(finalEntry.exerciseIds, finalEntry.performance, exerciseSections);
    }

    // ── MOOD-1 (15 Aug 2026, moment-of-delight audit) ──────────────────
    //
    // moodAfter is written here, into activityLog. Three branches in
    // checkin-openings.js read it from checkinHistory, which is a
    // different object that has never carried the field. So all three
    // were dead:
    //
    //   'low-in-better-out'     — "Last time you said you weren't sure
    //                              you wanted to start — but you did, and
    //                              you felt better after."
    //   'better-after-pattern'  — the same observation across three days
    //   'active-quiet-pattern'  — needs moodAfter to detect the shape
    //
    // The first of those is arguably the most valuable sentence the coach
    // has. It is the one that tells somebody the thing they cannot see
    // about themselves, and it has never been shown to anybody.
    //
    // Mirrored here rather than fixed at the reader, for two reasons.
    // This is the single shared write path, so every caller is covered
    // including future ones -- reflect.js, gym-programme.js and
    // workout.js all pass through here. And checkinHistory is genuinely
    // the right home: "how I felt after moving today" is a fact about the
    // day, which is what that object records.
    //
    // Last write wins on a multi-session day. Honest rather than
    // flattering: taking the highest would let one good session paper
    // over a hard one, and the coach would then say "you felt better
    // after" to somebody who did not.
    //
    // Only mirrors a real number. A null must not overwrite a value
    // already recorded, or a later session logged without a reflection
    // would erase the reflection the person actually gave.
    if (typeof finalEntry.moodAfter === 'number' && finalEntry.status !== 'partial') {
      const dayKey  = (finalEntry.completedAt ? new Date(finalEntry.completedAt) : new Date())
        .toISOString().split('T')[0];
      const history = { ...(this.data.checkinHistory || {}) };
      if (history[dayKey]) {
        history[dayKey] = { ...history[dayKey], moodAfter: finalEntry.moodAfter };
        this.data.checkinHistory = history;
        this.save();
      }
      // No checkin for that day means the person moved without checking
      // in. Nothing to attach it to, and inventing a check-in entry would
      // put words in their mouth on every other field.
    }

    return finalEntry;
  },

  /**
   * Record that a set of exercises was genuinely completed.
   *
   * Called automatically by logActivity() when a completion entry
   * supplies `exerciseIds`, so call sites add one field rather than
   * learning a second write path. Can also be called directly.
   *
   * Only completions should reach here. A session that was built and
   * abandoned did not teach the person anything and must not make an
   * exercise look familiar.
   *
   * @param {string[]} exerciseIds
   * @param {Object}   [performance] optional { [exerciseId]: {weight,reps,unit} }
   */
  /**
   * P25, v86. currentActivityEntry, but only while it is genuinely pending:
   * not already in the log, and not a finished entry. A leftover of the
   * last session is neither the start of this one nor anything to spread.
   */
  pendingActivityEntry() {
    const p = this.data.currentActivityEntry;
    if (!p || typeof p !== 'object') return null;
    if (p.status) return null;
    if (p.id && (this.data.activityLog || []).some(e => e && e.id === p.id)) return null;
    return p;
  },

  recordExercises(exerciseIds, performance, sections) {
    if (!Array.isArray(exerciseIds) || exerciseIds.length === 0) return;
    const now = new Date().toISOString();
    const history = { ...(this.data.exerciseHistory || {}) };

    for (const id of exerciseIds) {
      if (typeof id !== 'string' || !id) continue;
      const prev = history[id] || { n: 0, first: now, last: now };
      const entry = {
        n:     (prev.n || 0) + 1,
        first: prev.first || now,
        last:  now
      };
      if (prev.best) entry.best = prev.best;
      // P19. The section it was done in, when the player said; otherwise
      // whatever was known before.
      const sec = sections && sections[id];
      if (sec === 'warmup' || sec === 'main' || sec === 'cooldown') entry.section = sec;
      else if (prev.section) entry.section = prev.section;

      const perf = performance && performance[id];
      if (perf && typeof perf.weight === 'number' && perf.weight > 0) {
        // "best" is a flat reference the person left themselves, not a
        // score. Nothing narrates it and nothing compares it (P4).
        const prevWeight = prev.best && typeof prev.best.weight === 'number' ? prev.best.weight : 0;
        if (perf.weight >= prevWeight) {
          entry.best = { weight: perf.weight, reps: perf.reps || null, unit: (perf.unit === 'kg' || perf.unit === 'lb') ? perf.unit : this.liftUnit(), at: now };
        }
      }
      history[id] = entry;
    }

    this.data.exerciseHistory = history;
    this.data.updatedAt = now;
    this.save();
  },

  /**
   * Capability profile derived from the four screen answers.
   *
   * Returns the three gates selection needs. Each defaults to the
   * cautious answer when unasked, matching how untagged difficulty and
   * unknown activity level are treated: an unknown is assumed to need
   * protecting, never assumed to be fine.
   *
   * @returns {{ impactSafe:boolean, floorSafe:boolean, balanceSafe:boolean, ceilingCap:number|null, asked:boolean }}
   */
  /**
   * CHECKIN-GATE. The single definition. A door that gates on today's
   * check-in and a door that does not must at least be asking the same
   * question.
   */
  checkedInToday() {
    const last = this.get("lastCheckin.timestamp");
    if (!last) return false;
    return new Date(last).toISOString().split("T")[0]
        === new Date().toISOString().split("T")[0];
  },

  capabilityProfile() {
    const c = this.data.capability || {};
    const asked = c.askedAt !== null && c.askedAt !== undefined;

    // W4-2 DELETE-LOOSENS. Answers deleted and not given again: plan as if
    // every answer were the careful one. The unasked profile below restricts
    // nothing (each filter needs `asked`), which is right for nobody who
    // was asked and then deleted the answers.
    // W4-19: the health consent declined in getting started -- the body
    // questions were never asked, so plan carefully in the same way.
    if (!asked && (c.clearedAt || this.data.consent?.health?.declinedAt)) {
      return { impactSafe: false, floorSafe: false, balanceSafe: false, ceilingCap: 2,
               needsSeated: true, legsUsable: true, legsLoadable: false,
               chairHard: true, asked: true, careful: true };
    }

    // Impact needs an affirmative yes. Someone who does not currently do
    // anything with both feet off the ground should not be handed
    // plyometrics by default, whatever their age.
    const impactSafe = c.bothFeet === 'yes';

    // Floor work needs floor access. Without it, half the database --
    // every supine, prone and kneeling movement -- is not merely hard
    // but unusable, and being handed it repeatedly is how somebody
    // decides the app is not for them.
    const floorSafe = c.floorAccess === 'yes' || c.floorAccess === null;

    // Balance is its own axis, not a difficulty band. Warrior III is low
    // impact and moderate difficulty and completely wrong for someone
    // worried about falling.
    const balanceSafe = c.balanceWorry === 'no' || c.balanceWorry === null;

    // Difficulty cap where the answers indicate genuine deconditioning.
    // Never raises a ceiling, only lowers one: the screen protects, it
    // does not promote.
    let ceilingCap = null;
    if (c.chairRise === 'no' || c.chairRise === 'not-easily') ceilingCap = 2;
    else if (c.floorAccess === 'no' || c.floorAccess === 'not-comfortably') ceilingCap = 3;

    // Somebody who cannot rise from a chair or reach the floor needs
    // seated and supported variants, not merely gentler standing ones.
    // Surfaced honestly rather than silently: the database currently
    // holds 2 chair and 8 seated entries, which is not enough to build
    // a session from, and pretending otherwise would deliver exactly the
    // exclusion this schema change exists to avoid. Logged as CAP-4.
    // CAP-7, 13 Aug 2026. floorAccess REMOVED from this test.
    //
    // needsSeated restricts selection to seated exercises only
    // (session-builder.js:1343). It was firing on floorAccess === 'no',
    // which conflates two different things: not being able to get DOWN
    // to the floor is not the same as not being able to STAND UP.
    //
    // Found by tracing persona 2.11 -- 76, unsteady, cannot get to the
    // floor, but answered 'not easily' rather than 'no' to rising from a
    // chair. She was restricted to seated work and her main pool
    // collapsed to SEVEN exercises. Across nine sessions that is the
    // same fifteen movements over and over, for the user with the least
    // confidence and the most to lose from boredom. CAP-4's problem in
    // different clothes.
    //
    // Floor access is already handled correctly and separately by
    // floorSafe, which removes floor-position exercises. Standing work
    // supported by a chair or wall is exactly what this person needs and
    // exactly what she was being denied.
    //
    // Third instance today of the same mistake: one capability answer
    // being read as a broader limitation than the person actually gave.
    // See CAP-6b (impact read as needing a chair).
    const needsSeated = c.chairRise === 'no';

    // CAP-5. Legs are a separate axis from standing. Unasked defaults to
    // 'full', because legPower is only asked of people who said they
    // cannot rise easily, and assuming limitation of everyone else would
    // be both wrong and insulting.
    // ── C1 FAIL-SAFE (12 Aug 2026, third-pass persona trace) ──────────────
    //
    // The v29 note says this fix exists because a wheelchair user was
    // "correctly given seated work and then handed Seated Leg Extension and
    // Seated Hamstring Curl". A trace against the shipped fix served him
    // Seated Leg Extension again.
    //
    // Cause: legPower is read here, consumed by two filters in
    // session-builder.js, and was never declared, never written and never
    // asked — the conditional question this depends on was never built. So
    // it always fell back to 'full', both filters passed everything, and
    // the original bug reproduced exactly.
    //
    // The 'full' default is right for the general case: assuming limitation
    // of everyone would be both wrong and insulting. It is wrong for
    // precisely the person this protects. So the default is now CONDITIONAL
    // — unknown legPower means 'full' UNLESS the person has told us they
    // cannot rise from a chair or get to the floor, in which case legs are
    // treated as usable but NOT loadable until they say otherwise.
    //
    // That fails safe for the one group at risk and assumes nothing about
    // anyone else. It is deliberately conservative in one direction only:
    // someone who CAN load their legs and is temporarily under-served will
    // say so; someone who cannot and is over-served can be hurt.
    //
    // This is the safety half of C1 and needs no new copy. The question
    // itself — asked only when chairRise !== 'yes' — was the other half.
    // Wording signed off by Graeme 12 Aug 2026 and now built; see
    // views/onboarding/lifestyle.js. The default below was widened at the
    // same time — see the C1-SAFETY note.
    // C1-SAFETY, 12 Aug 2026. The default must cover exactly the people
    // the QUESTION is asked of, and it did not.
    //
    // The conditional question fires when chairRise !== 'yes' -- so for
    // 'not-easily' as well as 'no'. needsSeated is only true for
    // chairRise === 'no' (or floorAccess === 'no'). So somebody who said
    // getting out of a chair is NOT EASY, and then skipped or declined
    // the leg question, fell straight through to 'full' and was served
    // fully loaded leg work. That is the same shape as the original C1
    // bug, one answer to the left.
    //
    // Found while making the question optional. Optional was only ever
    // safe if an unanswered question fails safe, and it did not.
    //
    // Now: if we thought it worth ASKING, we do not assume 'full' when
    // unanswered. Still gated on `asked`, so nobody who never saw the
    // capability screen is assumed limited -- assuming limitation of
    // everyone would be both wrong and insulting, which was the correct
    // half of the v29 reasoning and is preserved.
    // P15, 29 Sep 2026. "Not yes" included "never asked": chairRise is
    // null for somebody who was not shown the chair question (balance
    // "No", young, active, nothing sore), and her legs came out not
    // loadable -- no squats, no hinges. Only an ANSWER that says rising
    // is hard counts. Still gated on `asked`.
    const chairHard = c.chairRise === 'not-easily' || c.chairRise === 'no';
    const legPowerUnknown = needsSeated || (asked && chairHard);
    const legPowerDefault = legPowerUnknown ? 'limited' : 'full';
    const legPower     = c.legPower || legPowerDefault;
    const legsUsable   = legPower !== 'none';
    const legsLoadable = legPower === 'full';

    // W5-7. Graeme, 02 Oct: no squats or lunges when getting up from a
    // chair is hard, whatever the legs answer (data/chair-legs.js).
    return { impactSafe, floorSafe, balanceSafe, ceilingCap, needsSeated,
             legsUsable, legsLoadable, chairHard: asked && chairHard, asked };
  },

  /**
   * How well does this person know this exercise?
   * @returns {{ n:number, last:string|null, daysSince:number|null, seen:boolean }}
   */
  exerciseStats(exerciseId) {
    const h = (this.data.exerciseHistory || {})[exerciseId];
    if (!h) return { n: 0, last: null, daysSince: null, seen: false };
    const daysSince = h.last
      ? Math.floor((Date.now() - new Date(h.last).getTime()) / 86400000)
      : null;
    return { n: h.n || 0, last: h.last || null, daysSince, seen: true, section: h.section || null };
  },

  /**
   * The flat reference line for the exercise card: what they last
   * recorded. No verb, no framing, no comparison (P4).
   */
  lastPerformance(exerciseId) {
    const h = (this.data.exerciseHistory || {})[exerciseId];
    return h && h.best ? h.best : null;
  },

  /**
   * Award community credits after a completed session.
   * Personal tier users receive 2 credits; Free tier users receive 1.
   * Prevents duplicate credits within the same session (same-day guard).
   */
  awardCommunityCredit() {
    // W3-20. Once per completed movement session, from logActivity(),
    // whose double-write guard is what stops a duplicate. The same-day
    // guard here meant a second session in a day earned nothing.
    const creditsToAdd = this.data.tier === 'personal' ? 2 : 1;   // ATHLETE-RETIRE
    this.data.community.credits = (this.data.community.credits || 0) + creditsToAdd;
    this.data.community.lastCreditAt = new Date().toISOString();
    this.data.updatedAt = new Date().toISOString();
    this.save();
  }
};
