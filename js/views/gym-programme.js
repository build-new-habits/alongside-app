/**
 * gym-programme.js
 * 04 Dec 2026 v23
 *
 * v23 - N0 TIMER-CLOCK. The countdown keeps true time, in the background
 *   too (session-clock.js): it keeps the moment it ends, and each tick (or
 *   coming back to the app) only redraws from it.
 *
 * 29 Nov 2026 v22
 *   MHRA-WORDING (29 Nov 2026): W9, W11. No soreness levels are kept with a programme session; the end line claims nothing.
 *
 * v21 - STAGE PATH Session 9 (CLOSE; P-12 F3, F4, F5; Graeme, 31 Oct: "Exit
 *   in a session", "‹ Back", "24 px, left"). On the Plan only: in a session
 *   the way out says Exit (it said "✕ Exit") with no house beside it, the
 *   movement's name is the heading at the page size at the left, and the
 *   programme's line icon replaces the 🏋 on its badge, Skip this one is a
 *   button (it was bare words); with no session yet,
 *   "‹ Back" and the heading at the left (it was 20 px, centred). Free
 *   unchanged.
 *
 * 29 Oct 2026 v20
 *
 * v20 - P-12 FIX-NOW (consistency trace, Graeme 29 Oct: "As proposed"). Both tiers: a fault, not a look.
 *   With no session built, the screen has a heading, My programme (h1; it
 *   had none).
 *
 * 17 Oct 2026 v19
 *
 * v19 - W6-8 TRUE-WORDS-6. The exit card says you can save or leave without
 *   saving (it said the session would not be saved, above Exit and save
 *   progress).
 *
 * 30 Sep 2026 v18
 *
 * v18 - W3-12 MOSTLY-SAME (Schema v1.84). exerciseIds in plan order (the
 *   completed indices sorted, not the order they were ticked), and the
 *   entry says whether a gentle reason shaped the session (gentle).
 *
 * v17 - P19, "MOSTLY THE SAME" (persona finding W2-14). A finished
 *   session tells the store which section each move was done in
 *   (exerciseSections), so a familiar move stays in its section.
 *
 * v16 - P12. The programme badge ("Build Your Base · Week 2 · Session A")
 *   is shown on the Plan only; on Free a leftover programme shapes
 *   nothing, so naming its week was a claim. verify-free-programme.
 *
 * v15 - P3, FREE-BUILDER-UPGRADE (persona finding W2-3). A Free user with
 *   no programme ("Decide later" at onboarding) who built a session and
 *   pressed Let's go was sent to the upgrade page, and Back looped back
 *   to it. The gate is about STARTING A PROGRAMME: a session the person
 *   put together themselves plays on any plan. The redirect now replaces
 *   this screen in the back stack, so Back leaves it.
 *
 * v14 - F7 LANDMARK. role="main" (and its label) removed from the view's
 *   wrapper: index.html's <main> is the one main landmark; a second,
 *   nested inside it, is announced twice and fails landmark rules.
 *
 * v13 - Work list 7, SAVE-HANDOFF. A part-way save records which
 *   exercises were done, so the finish screen can still offer "Keep this
 *   one?" (save-block.js v2 checks the session that just finished).
 *
 * 06 Sep 2026 v12
 *
 * v12 - SKIP. "Skip this one" no longer writes a difficulty reason to
 *   exerciseFeedback. It writes no reason at all. The PT-12 argument for
 *   it expired on 12 Aug when FEED-1 shipped the explicit control; see
 *   the handler.
 *
 * 31 Aug 2026 v11
 *
 * v11 - CARD-3. Three pages. The swap control moves from After to DECIDE,
 *   where it belongs: swapping is an adjustment you make BEFORE starting,
 *   not a thing you reach for having already done the exercise. That is
 *   the whole argument for pages -- the same control means something
 *   different depending on when it is offered.
 *
 *   Not-a-fan, the log block and the feedback control are NOTE, feedback
 *   last. The timer target and the YouTube link are DO.
 *
 *   THIS VIEW RE-RENDERS ITSELF rather than going through the router, and
 *   startTimer() sits outside renderCurrentExercise() with no reference
 *   to its arguments. A closure-level _ctx now holds them so the clock
 *   running out can move the page, which is the one automatic transition.
 *
 *   Ids unchanged: gp-timer-btn, gp-next-btn, gp-skip-btn, gp-swap-btn,
 *   gp-exit-btn. New: gp-begin-btn, gp-done-btn.
 *
 * 31 Aug 2026 v10
 *
 * v10 - CARD-2. Three-layer card. The log block, swap control, preference
 *   and feedback control move into the After layer. renderLogBlock sat
 *   ABOVE the card, so band/reps/Save was the first thing on screen
 *   before a single rep had been done. Also fixes `running: false`, which
 *   was hardcoded here while this view has had live timerStarted state
 *   all along.
 *
 * 31 Aug 2026 v9
 *
 * v9 - TIME-1. Timer and time formatting resolve through
 *   js/exercise-timing.js. Two local copies retired.
 *
 * 29 Aug 2026 v8
 *
 * v8 - CARD-1. Card moves to the shared renderer, js/exercise-card.js.
 *   bodyCaution and watchOut both sat below the feedback control; both
 *   now precede the explanatory text. Swap control and "not a fan" keep
 *   their positions, between the card and the feedback control.
 *
 * 26 Aug 2026 v7
 *   SWAP-0. A Swap control on cardio machine exercises.
 *
 *   Graeme, from a busy gym: "The app said treadmill but I had to use the
 *   cross trainer." The app's only answer to that was Skip -- which
 *   silently records 'too-hard' against the exercise (see the handler
 *   below), so a machine being occupied taught the coach he was not up to
 *   it. That is the exact fault alongside_exercise_skip_dislike_spec
 *   _16may2026_v1.docx exists to prevent.
 *
 *   The PERSON picks, not the coach. Which machine is free is a fact the
 *   coach does not hold and cannot see, so choosing for them would be the
 *   coach interpreting information it does not have (P4). It is also not
 *   tier-gated: equipment being occupied is an access barrier, not a
 *   premium inconvenience, and self-direction is free.
 *
 *   Cardio machines only, deliberately. getSwapCandidates() returns []
 *   for everything else and the reasoning is in exercises/index.js v1.9 --
 *   movementPattern does not separate strength from plyometric, so a
 *   widened version offers Depth Jump to somebody who wanted a leg press.
 *
 * 16 Aug 2026 v6
 *   CHAP-1 step 3. The private PROGRESSIONS map is deleted — it
 *   disagreed with programmes.js on four of eight chapters, so this
 *   screen could offer a different next chapter from the one My
 *   Programme had just named. And the fifteen-line programme reset,
 *   which existed twice inline here, is now startChapter() in the
 *   engine. Both are one definition now.
 *
 * 13 Aug 2026 v5
 *
 * v5 - TIER-C. The twelve-week programme engine had NO tier check
 * anywhere: neither this file nor data/programmeEngine.js contained a
 * single occurrence of isPremium or tier, and library.js offered
 * "My programme" to everybody. So the free tier reached the full
 * four-phase, twelve-week generative programme.
 *
 * That is the exact thing the paid tier is: "Free gives you a coach for
 * today. Personal gives you a coach who knows where you're going."
 * A twelve-week phased programme with milestones is the definition of
 * knowing where you're going. This closes open decision D-2.
 *
 * Gated HERE as well as in library.js on purpose. The Library card is
 * the front door, but home-threshold.js also routes here when resuming
 * a generated session, and a guard that only covers the front door is
 * a guard somebody walks around. This one is deliberately NOT applied
 * to a resume-in-progress path -- see the note at the check itself.
 *
 * v4 - LOG-1. The note block (_performanceFields, _lastLine,
 *   renderLiftBlock, attachLiftEvents) moved out to js/session-log.js.
 *   It lived here and nowhere else, so of eleven session views exactly
 *   one offered it -- which is why a nine-metric log read as a
 *   gym-weights feature. No behaviour change in this view; the same
 *   markup and the same logic, reached through an import. P5's shape: a
 *   view should not own something several views need.
 *
 * 11 Aug 2026 v12
 *
 * v12 - Progression invitation on the card, beside the note. Graeme:
 *   "the coach invites the user to increase something at a rate they
 *   think is right... it's invitational not directed. The coach never
 *   says 'right, 10kg more today'." Never a number, always conditional,
 *   and it reads the day: a flare invites less, a low-energy day
 *   invites the same, and only a settled day on an improve intent
 *   invites more.
 *
 * 11 Aug 2026 v11
 *
 * v11 - In-card performance notes generalised. The block offered weight
 *   and reps to every exercise, so for most of the database there was
 *   nothing worth writing down. Fields now follow what the exercise
 *   actually produces: speed and incline for a treadmill, resistance
 *   level for a cross trainer, band colour, duration for a hold, reps
 *   for bodyweight. Recorded in the card before Next, because nobody
 *   remembers afterwards.
 *
 * 11 Aug 2026 v10
 *
 * v10 - "Not a fan of this one" on the exercise card. The
 *   exercisePreferences store field has existed since v17 and
 *   conditionProgrammes.js has honoured it since 04 Aug, but nothing
 *   in the product ever offered a way to set it. Deliberately not
 *   stars, thumbs or a score: the product does not rank exercises and
 *   does not ask people to. One tap says "less of this", a second
 *   undoes it, and it writes 'less' rather than 'avoid' because "not a
 *   fan" is not "never again".
 *
 * 11 Aug 2026 v9
 *
 * v9 - CONT-1. Completion now records WHICH exercises were done, not
 *   only how many. This file wrote `exercisesCount: 3` and nothing
 *   else, as did every other session view -- so nothing in the product
 *   knew what a person had actually performed, and selection had no
 *   choice but to be random over 497 exercises. One field.
 *
 * 11 Aug 2026 v8
 *
 * v8 - CON-3b. Renders the two fields added to the Exercise Entry
 *   Standard on 11 Aug: watchOut ("What to watch for") and load
 *   ("How heavy"). Neither had a renderer anywhere in the product, in
 *   any of the four card views, so content authored to the standard
 *   would have been invisible - the same failure as the field-name
 *   mismatch this file's v5 fixed, caught before authoring rather than
 *   after. Load sits directly beneath the sets/reps target, where the
 *   question "how heavy?" is actually asked. watchOut sits last, after
 *   why, because it is read before the first rep and glanced at during.
 *
 * 11 Aug 2026 v7
 *
 * v7 — PT-12. "Skip this one" now writes exerciseFeedback via
 *   store.logExerciseFeedback(). That field has been read by
 *   applyFeedbackWeighting() since exercises/index.js v1.3 with nothing
 *   writing it, so the weighting has never run on real data. A skip is a
 *   signal already being given at the point of friction — no new UI, and
 *   nothing is said back to the person about it.
 *
 * 11 Aug 2026 v6
 *
 * v6 — PT-4. Lift note added: a flat "Last: 60 kg \u00D7 8" reference line
 *   plus a weight/reps capture, shown only when store.liftLogEnabled is on
 *   (default false). A memory aid, not a scoreboard — Graeme's framing was
 *   knowing what to set the machine to, not tracking progress. Governed by
 *   locked principle P4: the app may display load, the coach never
 *   interprets it. No delta, no arrow, no "best", no coach voice around the
 *   number. See the long note at renderLogBlock() for why the asymmetry
 *   matters and what must not be added later.
 *
 * 11 Aug 2026 v5
 *
 * v5 — Rebuilt the exercise walkthrough to match prescribed-session.js's
 *   and workout.js's proven one-exercise-at-a-time pattern, per Graeme's
 *   direct screenshot comparison: "Screenshots 2 and 3 are correct...
 *   dynamic and engaging. Screenshot 1 is flat and barely offers any
 *   interaction." Confirmed precisely: this file was still rendering
 *   every exercise as a scrollable list all at once (renderExerciseCard
 *   x N, one "Session done" button at the bottom), while
 *   prescribed-session.js walks through one exercise per screen with a
 *   progress header ("N of M"), a progress bar, a timer or big reps
 *   display, structured HOW TO GET THERE / WHAT TO FOCUS ON / WHY THIS
 *   HELPS sections, and a styled video button. v4 (10 Aug) fixed the
 *   *content* (three field-name bugs meant instructions/why/video never
 *   rendered) but never touched this structural gap — the screens still
 *   looked completely different in practice, exactly as the screenshots
 *   showed.
 *
 *   Rebuilt renderSession()/attachSessionEvents() to walk one exercise
 *   at a time, reusing the exact shared CSS classes prescribed-session.js
 *   and workout.js already use (workout-header, workout-progress-bar,
 *   exercise-display, exercise-role-badge, exercise-meta, timer-display/
 *   reps-display, exercise-instructions, coaching-tip, youtube-link,
 *   workout-actions) rather than gym-programme's own bespoke
 *   gp-exercise-card__* classes — so this genuinely looks like the same
 *   app, not a close approximation. parseHoldSeconds()/formatTime()
 *   copied directly from prescribed-session.js rather than reinvented,
 *   since exercises from session-builder.js's buildSession() use the
 *   same reps-string format ("30-45s" for holds, "12" for rep counts)
 *   prescribed-session.js's parser already handles correctly.
 *
 *   Completion tracking changed from DOM-scanning aria-pressed buttons
 *   (only possible when every exercise was visible at once) to a
 *   completedExerciseIndices Set, incremented on "Next Exercise"/
 *   "Finish Session" (which now double as the completion action, same
 *   as prescribed-session.js's ps-complete-btn), not on "Skip this one"
 *   — skipped exercises don't count toward the session's credits or
 *   doneCount, matching prescribed-session.js's skip behaviour exactly.
 *
 *   gp-exercise-card__* CSS classes and the old gp-session-header/
 *   gp-exercise-list/gp-session-footer markup are now unused by this
 *   file — not deleted from the CSS (out of scope, a separate cleanup
 *   decision, logged on the master schedule, not guessed at here).
 *
 * 10 Aug 2026 v4
 *
 * v4 — Three silent field-name mismatches fixed, found auditing exercise-
 *   detail consistency (Graeme: "some exercises still look like Name,
 *   what to do, mark as done"). This file's "Why this" and video-link
 *   sections had genuinely never rendered for any exercise, ever:
 *   exercise.setup (real field: instructions), exercise.whyThis (real
 *   field: why), exercise.videoUrl (expecting a direct link — real field
 *   is .youtube, a search term, matching Graeme's own point about search
 *   terms vs discontinued direct links). All three fixed, reusing
 *   workout.js's proven pattern. The underlying data had instructions/
 *   coaching/why at 100% coverage the whole time — this was purely a
 *   display bug, not missing content.
 *
 * 31 Jul 2026 v3
 *
 * Gym programme session view. Renders the generated gym session and handles
 * the mid-programme and end-of-programme moments.
 *
 * v3 — Exit-guard + activity-visibility fix (31 Jul 2026 blueprint,
 *   ground-truthed against live code). Three confirmed issues fixed
 *   together, following the pattern already proven working in
 *   workout.js v6 (same investigation, same day):
 *
 *   1. No exit protection at all. Neither the on-screen Exit button
 *      (instant router.navigate('today'), no confirmation) nor the
 *      back-gesture path (no mountSessionGuard() call, so router.js's
 *      default popstate just navigated away) protected an in-progress
 *      session. Fixed: mountSessionGuard()/dismountSessionGuard() now
 *      guard the back-gesture path; the on-screen Exit button shows a
 *      showExitConfirm() Stay/Exit-and-save overlay instead of navigating
 *      instantly. Reuses the existing .session-exit-* class family from
 *      css/components/session-guard.css v2 — no CSS changes needed here.
 *
 *   2. Completions only wrote to progressLog, never activityLog.
 *      progressLog is read by exactly one place in the codebase (this
 *      file's own week-12 reflection observation text) — activityLog is
 *      read by 20 files, including today.js ("you moved today") and
 *      progress.js (recent-activity observations). A completed
 *      gym-programme session was invisible to both. Fixed additively —
 *      per Graeme's confirmed decision — recordSession()'s progressLog
 *      write is unchanged; a store.logActivity() call now runs alongside
 *      it at genuine completion, and at partial-exit via
 *      savePartialSession().
 *
 *   3. reflect.js's save logic is gated on store.get('currentActivityEntry')
 *      — this file never set it, so every reflect.js answer after a
 *      gym-programme session was silently discarded (or, worse, attached
 *      to a stale entry left over from an unrelated earlier session).
 *      Fixed: store.logActivity()'s returned entry is now written to
 *      currentActivityEntry at both completion and partial-exit.
 *
 *   Activity type deliberately set to "gym", not "workout" (workout.js's
 *   value, copied everywhere else this pattern's been applied). "gym" is
 *   an existing key in reflect.js's QUESTIONS/FEEL_OPTIONS maps — using
 *   it means the post-session question ("I want to know what it actually
 *   felt like in there") and feel options (Felt strong / About right /
 *   Struggled) are the ones actually written for gym content, not a
 *   fallback. "workout" isn't a key in either map, so workout.js's own
 *   sessions fall through to the "other"/"coach-session" defaults — that
 *   wasn't touched here (out of this session's file list, logged
 *   separately below), but there was no reason to propagate the same gap
 *   into a new call site when the correct key already exists and nothing
 *   else in the codebase keys off entry.type === "workout" specifically.
 *
 *   Checked before making this change: today.js and progress.js's
 *   activityLog reads don't filter by type at all (any entry counts as
 *   "moved today" / a recent activity) — so this choice doesn't affect
 *   either surface, only reflect.js's question personalisation.
 *
 * v2 — Phase 5 (P5-PROG-5, P5-PROG-6, P5-PROG-7):
 *   - Week 6 glance: brief mid-programme moment. Shows once. Coach pulls back,
 *     reviews first half, opens the second. Reads midProgrammeGlanceShown.
 *     Writes markMidProgrammeGlanceShown() after render. Never repeats.
 *   - Week 12 reflection: end-of-programme moment. Shows once. Coach narrates
 *     the arc. Three options: repeat, progress to harder, new goal.
 *     Reads programmeReflectionShown. Writes markProgrammeReflectionShown().
 *   - End of programme options: Repeat programme / Progress / New goal.
 *     Coach observations surface before the options — not after.
 *   - All programme moments: coach observations first, then choices.
 *
 * Existing behaviour preserved:
 *   - Renders generatedSession from store
 *   - A/B session alternation (gymProgrammeSession)
 *   - Week advance logic (advanceWeekIfNeeded from programmeEngine)
 *   - One-exercise-at-a-time walkthrough (11 Aug 2026 v5) — progress
 *     header, timer/reps display, instructions/coaching/why sections,
 *     video link, Next/Skip — matching prescribed-session.js exactly
 *   - Session completion routing to reflect.js
 *
 * Progression logic for "Progress to harder" end option:
 *   - If current programme has a natural successor (e.g. beginner-fitness →
 *     couch-to-cardio or build), coach suggests the most goal-matched next step
 *   - If no clear successor, routes to goal-setup for a new programme selection
 *
 * WCAG 2.2 AA:
 *   Glance and reflection overlays: role="dialog", aria-modal="true",
 *   aria-labelledby on heading, focus trap, Escape does NOT close these
 *   (they are one-time moments — the user must choose an option).
 *   Exercise cards: headings in logical order (h2 exercise name, h3 sections).
 *   Progress indicators: aria-valuenow/min/max on any progress bar.
 *   End-of-programme options: role="group" on option container.
 *   All touch targets minimum 44px.
 *   No colour-only meaning — all states have text labels.
 */

import { store }                    from '../store.js';
import { isPremium }                from '../auth.js';
import { lineIcon }                 from '../data/line-icons.js';
import { renderFeedbackControl, attachFeedbackEvents } from "../exercise-feedback.js";
import { renderExerciseCard, attachCardEvents } from "../exercise-card.js";
import { isGateDue, renderSafetyGate, attachSafetyGate } from "../safety-gate.js";
import { resolveTiming, formatTime as _fmtTime } from "../exercise-timing.js";
// EMP/LOG-1: the note block moved to js/session-log.js so workout.js can
// reach it too. progressionInvitation is still used by the block, but it
// is imported there now, not here.
import { renderLogBlock, attachLogEvents, scrollToTop, lastLine } from '../session-log.js';
import { getProgramme }             from '../data/programmes.js';
import {
  chapterSuccessor,
  startChapter,
  getProgressStats,
  recordSession,
  markMidProgrammeGlanceShown,
  markProgrammeReflectionShown,
  advanceWeekIfNeeded,
}                                   from '../data/programmeEngine.js';
import { getActiveVoice }           from '../data/coach-voice.js';
import { mountSessionGuard, dismountSessionGuard } from '../session-guard.js';
import { runClock, stopClock } from '../session-clock.js';   // N0 TIMER-CLOCK
// SWAP-0. isCardioMachine decides whether the control renders at all.
import { isCardioMachine, getSwapCandidates } from '../data/exercises/index.js';

// ─── View registration ────────────────────────────────────────────────────────

export function GymProgrammeView(router) {

  let sessionStarted    = false;
  let currentExerciseIndex = 0;
  // SWAP-0. Panel state, not persisted -- it belongs to this card, and
  // advancing to the next exercise must close it. See advanceOrFinish().
  let swapPanelOpen     = false;

  // CARD-3. Ephemeral page state, reset on every advance.
  let currentCardPage = "decide";

  // CARD-3. startTimer() lives outside renderCurrentExercise and so has no
  // access to its arguments. Latched here so the clock can trigger the one
  // automatic page move without threading parameters through the timer.
  let _ctx = null;
  let sessionStartTime  = null;

  // 11 Aug 2026 v5 — one-exercise-at-a-time walkthrough state, matching
  // prescribed-session.js's pattern exactly.
  let timerInterval = null;
  let timeRemaining = 0;
  let timerStarted  = false;
  let completedExerciseIndices = new Set();

  // ── Mount ──────────────────────────────────────────────────────────────────

  function mount(container) {
    // TIER-C. Somebody on the free tier who reaches this route -- a
    // stale deep link, a bookmark, a lapsed subscription -- is sent to
    // the upgrade page rather than shown a programme they cannot have.
    //
    // ONE DELIBERATE EXCEPTION, and it matters. A user who was on
    // Personal, started a programme, and has since lapsed keeps an
    // activeProgramme in their store. Ejecting them mid-programme with
    // a paywall would be punishing somebody for a billing state in the
    // middle of something they committed twelve weeks to. They finish
    // what they started. The gate is about STARTING a plan.
    // store.hasActiveProgramme() rather than a truthy check on the
    // object: activeProgramme DEFAULTS to a populated object in
    // getDefaults(), so `!!store.get('activeProgramme')` is true for
    // every user who has ever opened the app and the guard would never
    // have fired. Caught before shipping by reading the default rather
    // than assuming null.
    //
    // P3. NOR IS IT ABOUT A SESSION THEY BUILT. The builder's Let's go
    // hands over through usingGeneratedSession; that session is theirs
    // and plays on any plan. And the redirect REPLACES this screen, or
    // Back returns here and is redirected again.
    const ownSession = store.get('usingGeneratedSession') === true &&
      (store.get('generatedSession')?.session?.exercises || []).length > 0;
    if (!isPremium() && !store.hasActiveProgramme() && !ownSession) {
      router.navigate('upgrade', { replace: true });
      return;
    }

    const weekResult = advanceWeekIfNeeded();
    const stats      = getProgressStats();

    // Week 6 glance — shows once, blocks session until dismissed
    if (weekResult.week6Trigger || (stats.currentWeek === 6 && !stats.midProgrammeGlanceShown)) {
      renderWeek6Glance(container, stats);
      return;
    }

    // Week 12 reflection — shows once, blocks session until option chosen
    if (weekResult.week12Trigger || (stats.currentWeek >= 12 && !stats.programmeReflectionShown)) {
      renderWeek12Reflection(container, stats);
      return;
    }

    // Normal session render
    renderSession(container, stats);
  }

  // ── Week 6 glance ──────────────────────────────────────────────────────────

  function renderWeek6Glance(container, stats) {
    const programme  = getProgramme(stats.programmeId);
    const voice      = getActiveVoice();
    const totalSessions = stats.totalSessions;

    container.innerHTML = `
      <div class="gp-moment gp-moment--glance"
           role="dialog"
           aria-modal="true"
           aria-labelledby="glance-title">

        <div class="gp-moment__content">

          <div class="gp-moment__programme-name" aria-hidden="true">
            ${_esc(stats.programmeName || 'Your programme')}
          </div>

          <h1 class="gp-moment__heading" id="glance-title">Halfway.</h1>

          <div class="gp-moment__coach-block">
            <p class="gp-moment__coach-line">
              Six weeks. ${totalSessions} session${totalSessions !== 1 ? 's' : ''}.
              That's not nothing.
            </p>
            <p class="gp-moment__coach-line">
              The first half of a programme is always the hardest.
              You're building something that didn't exist before.
            </p>
            <p class="gp-moment__coach-line">
              The second half builds on what you've already done.
              It gets to use everything you've earned.
            </p>
          </div>

          ${stats.milestones.length > 0 ? `
            <div class="gp-moment__milestones"
                 aria-label="Milestones you've reached">
              ${stats.milestones.slice(-3).map(m => `
                <p class="gp-moment__milestone">${_esc(m.label)}</p>
              `).join('')}
            </div>
          ` : ''}

          <p class="gp-moment__coach-line gp-moment__coach-line--forward">
            ${_buildGlanceForwardLine(programme, stats)}
          </p>

          <button class="btn btn-primary gp-moment__cta"
                  data-action="dismiss-glance"
                  aria-label="Continue to today's session">
            Let's keep going
          </button>

        </div>

      </div>
    `;

    // Mark shown immediately — even if user closes app, this won't repeat
    markMidProgrammeGlanceShown();

    // Focus the CTA
    const cta = container.querySelector('[data-action="dismiss-glance"]');
    if (cta) cta.focus();

    cta?.addEventListener('click', () => {
      renderSession(container, getProgressStats());
    });
  }

  function _buildGlanceForwardLine(programme, stats) {
    if (!programme) return 'Six weeks to go. You know how to do this now.';
    const phase = programme.phases?.find(p => p.weeks.includes(7));
    if (phase) {
      return phase.coachMessage || 'Six weeks to go. You know how to do this now.';
    }
    return 'Six weeks to go. You know how to do this now.';
  }

  // ── Week 12 reflection ─────────────────────────────────────────────────────

  function renderWeek12Reflection(container, stats) {
    const programme   = getProgramme(stats.programmeId);
    const totalSessions = stats.totalSessions;
    const progressLog = store.get('progressLog') || [];
    const observation = _buildEndObservation(progressLog, stats, programme);
    const options     = _buildEndOptions(programme, stats);

    container.innerHTML = `
      <div class="gp-moment gp-moment--reflection"
           role="dialog"
           aria-modal="true"
           aria-labelledby="reflection-title">

        <div class="gp-moment__content">

          <div class="gp-moment__programme-name" aria-hidden="true">
            ${_esc(stats.programmeName || 'Your programme')}
          </div>

          <h1 class="gp-moment__heading" id="reflection-title">
            Twelve weeks.
          </h1>

          <div class="gp-moment__coach-block">
            ${observation.map(line => `
              <p class="gp-moment__coach-line">${line}</p>
            `).join('')}
          </div>

          ${stats.milestones.length > 0 ? `
            <div class="gp-moment__milestones"
                 aria-label="Everything you achieved">
              <h2 class="gp-moment__milestones-label">What you built</h2>
              ${stats.milestones.map(m => `
                <p class="gp-moment__milestone">${_esc(m.label)}</p>
              `).join('')}
            </div>
          ` : ''}

          <div class="gp-moment__options"
               role="group"
               aria-label="What would you like to do next?">
            <h2 class="gp-moment__options-label">What's next?</h2>

            ${options.map(opt => `
              <button class="gp-moment__option"
                      data-end-option="${opt.id}"
                      aria-label="${_esc(opt.ariaLabel)}">
                <span class="gp-moment__option-label">${_esc(opt.label)}</span>
                <span class="gp-moment__option-desc">${_esc(opt.desc)}</span>
              </button>
            `).join('')}

          </div>

        </div>

      </div>
    `;

    // Mark shown immediately
    markProgrammeReflectionShown();

    // Focus first option
    const firstOption = container.querySelector('[data-end-option]');
    if (firstOption) firstOption.focus();

    // Wire end options
    container.querySelectorAll('[data-end-option]').forEach(btn => {
      btn.addEventListener('click', () => {
        handleEndOption(btn.dataset.endOption, stats, container);
      });
    });
  }

  function _buildEndObservation(progressLog, stats, programme) {
    const lines = [];
    const total = stats.totalSessions;

    // Line 1 — what was done
    lines.push(
      `${total} session${total !== 1 ? 's' : ''}. Twelve weeks. That's a complete thing.`
    );

    // Line 2 — what the programme was for
    if (programme?.description) {
      lines.push('You came to this because you wanted something to change. Something has.');
    }

    // Line 3 — data-backed, human-readable
    const recentLog = progressLog.slice(-12);
    const avgEnergy = recentLog.length
      ? recentLog.reduce((a, e) => a + (e.energyAtCheckin || 5), 0) / recentLog.length
      : null;

    if (avgEnergy && avgEnergy >= 6.5) {
      lines.push('Your energy check-ins across the programme have been good.');
    } else if (avgEnergy && avgEnergy <= 4.5) {
      lines.push('This was a hard twelve weeks. You showed up through it. That matters more than the numbers.');
    }

    // Line 4 — forward
    lines.push(
      'The programme is done. The habit is not. That part is yours to keep.'
    );

    return lines;
  }

  function _buildEndOptions(programme, stats) {
    const options = [];

    // Option 1 — Repeat
    options.push({
      id:        'repeat',
      label:     'Run it again',
      desc:      'Same programme, fresh start. You know how it works now.',
      ariaLabel: 'Run this programme again from week one',
    });

    // Option 2 — Progress (goal-matched next programme)
    const nextProgramme = _suggestNextProgramme(programme, stats);
    options.push({
      id:        'progress',
      label:     nextProgramme ? `Try ${nextProgramme.name}` : 'Choose something harder',
      desc:      nextProgramme ? nextProgramme.tagline : 'Pick a new programme that builds on this one.',
      ariaLabel: nextProgramme
        ? `Progress to ${nextProgramme.name} — ${nextProgramme.tagline}`
        : 'Choose a new programme that challenges you more',
      nextProgrammeId: nextProgramme?.id || null,
    });

    // Option 3 — New goal
    options.push({
      id:        'new-goal',
      label:     'Something different',
      desc:      'Pick a completely new direction. What do you want next?',
      ariaLabel: 'Choose a completely different programme or goal',
    });

    return options;
  }

  // CHAP-1 step 3. The private PROGRESSIONS map is GONE.
  //
  // It disagreed with programmes.js on four of eight chapters, so this
  // screen could offer a different next chapter from the one My
  // Programme had just named. One definition now, in programmeEngine,
  // reading the nextProgrammeId field CHAIN-1 already established.
  function _suggestNextProgramme(programme) {
    return chapterSuccessor(programme?.id);
  }

  // ── End option handler ─────────────────────────────────────────────────────

  function handleEndOption(optionId, stats, container) {
    switch (optionId) {

      case 'repeat': {
        startChapter(stats.programmeId, { keepHistory: true });
        router.navigate('today');
        break;
      }

      case 'progress': {
        // Check if a specific next programme was suggested
        const programme = getProgramme(stats.programmeId);
        const options   = _buildEndOptions(programme, stats);
        const progOpt   = options.find(o => o.id === 'progress');

        if (progOpt?.nextProgrammeId && startChapter(progOpt.nextProgrammeId)) {
          router.navigate('today');
          break;
        }
        // No specific successor — go to goal-setup
        router.navigate('goal-setup');
        break;
      }

      case 'new-goal':
        router.navigate('goal-setup');
        break;
    }
  }

  // ── Normal session render ──────────────────────────────────────────────────

  function renderSession(container, stats) {
    const generated   = store.get('generatedSession') || {};
    const session     = generated.session;
    const sessionType = store.get('gymProgrammeSession') || 'A';

    if (!session || !session.exercises || session.exercises.length === 0) {
      renderNoSession(container, stats);
      return;
    }

    sessionStartTime = Date.now();
    currentExerciseIndex = 0;
    completedExerciseIndices = new Set();
    sessionStarted = true;

    mountSessionGuard({
      isActive: () => sessionStarted,
      onExit:   () => {
        savePartialSession(container, session);
        cleanupSession();
        router.navigate('reflect');
      },
      label: 'gym session'
    });

    renderCurrentExercise(container, session, stats, sessionType);
  }

  // ── Current-exercise renderer (11 Aug 2026 v5) ─────────────────────────────
  // One exercise per screen, matching prescribed-session.js's and
  // workout.js's proven pattern exactly — same shared CSS classes, not a
  // close approximation. Header shows programme/week/session context
  // where prescribed-session.js shows a "Prescribed" badge, since that
  // context matters more here than it does for a standalone prescribed
  // exercise.

  // ── Lift log (11 Aug 2026, PT-4) ───────────────────────────────────────────
  //
  // A MEMORY AID, not a scoreboard. Graeme's framing: "I want to know what
  // weights I was lifting last week so I know what settings to add to the
  // machines, rather than working blind."
  //
  // GOVERNED BY LOCKED PRINCIPLE P4 — the app may display load, the coach
  // never interprets it. What renders is a flat, unnarrated reference line
  // sitting in the exercise meta:  Last: 60 kg × 8
  //
  // Deliberately absent, and not to be added later without revisiting P4:
  //   - any delta, arrow, colour-coding, or "up from"/"down from" wording
  //   - any "new best", "personal best", or celebration
  //   - any coach voice around the number at all
  // The asymmetry is the reason. Silence on a drop is only credible if
  // there is also silence on a rise. The moment the app cheers an increase,
  // its silence on a decrease becomes a judgement — and a flat or falling
  // number carries no information about whether today was a good day. It
  // was hot. They slept badly. They came anyway, which is the harder thing.
  //
  // Off by default (store.liftLogEnabled). Someone who turns it on has
  // asked for it, which is a different thing from being given it.

  /**
   * Which metrics does this exercise actually produce?
   *
   * Generalised 11 Aug 2026. Graeme: "I would like an option to add
   * details into the card, by that I mean the weight, time, tension,
   * etc... Not after the session, straight in the card before clicking
   * next. I'll never remember otherwise."
   *
   * The old block offered weight and reps to everything, which meant
   * that for most of the database there was nothing worth writing down.
   * A treadmill session produces a speed and an incline; a cross trainer
   * produces a resistance level; a band produces a colour; a plank
   * produces a duration. Asking for a weight in those cases is asking
   * the wrong question and gets no answer.
   *
   * Derived from equipment and movement rather than stored per entry, so
   * it needs no schema change and no re-tagging of 518 exercises.
   */

  /**
   * The flat reference line. No verb, no framing, no comparison, no
   * delta -- a note the person left themselves, per Locked Principle P4.
   */



  function renderCurrentExercise(container, session, stats, sessionType) {
    // CARD-3. Latched so the timer and the card's Back can re-render
    // without these being threaded through every call site.
    _ctx = { container, session, stats, sessionType };

    // SAFETY-GATE, 15 Sep 2026. Before exercise 1 and nowhere else.
    //
    // This view paints imperatively rather than returning a string, so
    // the gate is written into the same container and attached here.
    // _ctx is latched FIRST, deliberately: onAcknowledge re-enters
    // renderCurrentExercise through the same path the card's Back uses,
    // and if the context were latched after this branch that re-entry
    // would find nothing.
    //
    // isGateDue() goes false the moment the acknowledgement is written,
    // so re-entering lands on the exercise rather than looping.
    if (currentExerciseIndex === 0 && isGateDue()) {
      container.innerHTML = `<div class="view workout-view">${renderSafetyGate()}</div>`;
      attachSafetyGate(container, {
        surface: "gym-programme",
        onAcknowledge: () => renderCurrentExercise(container, session, stats, sessionType),
        onLeave:       () => router.navigate("today"),
      });
      return;
    }

    const exercise    = session.exercises[currentExerciseIndex];
    const isLast      = currentExerciseIndex >= session.exercises.length - 1;
    const progress    = (currentExerciseIndex / session.exercises.length) * 100;
    const holdSecs    = resolveTiming(exercise, exercise.reps).seconds;
    const hasTimer    = holdSecs !== null;
    const caution     = exercise._cautionActive;

    const plan = isPremium();
    container.innerHTML = `
      <div class="view workout-view${plan ? ' is-plan' : ''}">

        <!-- Header -->
        <div class="workout-header">
          ${plan ? `<button class="btn btn-ghost plan-exit" id="gp-exit-btn" aria-label="Exit gym session">Exit</button>` : `<button class="btn btn-ghost" id="gp-exit-btn" aria-label="Exit gym session">
            \u2715 Exit
          </button>`}
          <div class="workout-progress-info" aria-label="Exercise ${currentExerciseIndex + 1} of ${session.exercises.length}">
            <span>${currentExerciseIndex + 1} of ${session.exercises.length}</span>
          </div>
        </div>

        <!-- Progress bar -->
        <div class="workout-progress-bar" role="progressbar"
             aria-valuenow="${Math.round(progress)}" aria-valuemin="0" aria-valuemax="100"
             aria-label="Session progress">
          <div class="workout-progress-fill" style="width: ${progress}%"></div>
        </div>

        <!-- Exercise display -->
        <div class="exercise-display">
          <!-- BANNER-SCOPE, 02 Sep 2026. This view runs BOTH a real gym
               programme and any one-off session built by hand, so an
               ad-hoc stretch built through the Mobility door was
               announcing itself as "Your programme - Week 0 - Session B".
               Week 0 of nothing, session B of no sequence.
               The badge now renders only when there is a genuine
               programme week to name. -->
          ${Number(stats.currentWeek) > 0 && isPremium() ? `
            <div class="exercise-role-badge main" aria-label="${_esc(stats.programmeName || 'Gym programme')}">
              <span aria-hidden="true">${lineIcon('gym', 16)}</span> ${_esc(stats.programmeName || 'Your programme')} \u00B7 Week ${stats.currentWeek} \u00B7 Session ${sessionType}
            </div>
          ` : ""}

          <h1 class="exercise-name">${_esc(exercise.name)}</h1>

          ${caution && exercise.modificationNote ? `
            <div class="ps-contra-flag" role="status" aria-live="polite">
              <span class="ps-contra-flag__icon" aria-hidden="true">\uD83C\uDF31</span>
              <p>${_esc(exercise.modificationNote)}</p>
            </div>
          ` : ''}

          <div class="exercise-meta">
            <span class="meta-tag">${exercise.sets || 3} sets</span>
            ${exercise.reps ? `<span class="meta-tag">${_esc(exercise.reps)}</span>` : ''}
            ${exercise.rest ? `<span class="meta-tag">${_esc(_restLabel(exercise))}</span>` : ''}
          </div>

          <!-- CARD-3. Three pages, one job each. Swap is an adjust
               control and belongs on DECIDE -- swapping after the set is
               done is not an adjustment, it is a regret. Log block,
               not-a-fan and feedback are NOTE, feedback last. -->
          ${renderExerciseCard(exercise, {
            idPrefix: `gp-${exercise.id}`,
            page:     currentCardPage,
            lastTime: lastLine(exercise),
            adjustSlot: `
              <!-- SWAP-0 (26 Aug 2026). Only on cardio machines, and only
                   when there is somewhere real to go. A control that opens
                   an empty list is worse than no control. -->
              ${renderSwapControl(exercise)}`,
            doSlot: `
              ${hasTimer ? `
                <div class="exercise-target">
                  <div class="timer-display">
                    <div class="timer-circle">
                      <span class="timer-value" id="gp-timer-display">${formatTime(timeRemaining || holdSecs)}</span>
                      <span class="timer-label">${exercise.sets > 1 ? "Set 1 of " + exercise.sets : "About this long"}</span>
                    </div>
                  </div>
                </div>
              ` : exercise.reps ? `
                <div class="exercise-target">
                  <div class="reps-display">
                    <div class="reps-info">
                      <span class="reps-value">${exercise.sets || 3} \u00D7 ${_esc(exercise.reps)}</span>
                      <span class="reps-label">sets \u00D7 reps</span>
                    </div>
                  </div>
                </div>
              ` : ''}

              <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.youtube || (exercise.name + ' exercise form'))}"
                 target="_blank"
                 rel="noopener noreferrer"
                 class="youtube-link"
                 aria-label="Watch how to do ${_esc(exercise.name)} on YouTube (opens in new tab)">
                <span class="youtube-icon" aria-hidden="true">\u25B6\uFE0F</span>
                Watch how to do this
              </a>`,
            noteSlot: `
              ${renderLogBlock(exercise)}

              <!-- NOT A FAN (11 Aug 2026). A quiet, reversible preference,
                   not a rating. Deliberately not stars, thumbs or a score
                   -- the product does not rank exercises and does not ask
                   people to. One tap says "less of this"; a second undoes
                   it. -->
              <div class="exercise-preference">
                <button type="button"
                        class="exercise-preference__btn ${_isNotAFan(exercise.id) ? "is-set" : ""}"
                        data-notafan="${_esc(exercise.id)}"
                        aria-pressed="${_isNotAFan(exercise.id)}">
                  ${_isNotAFan(exercise.id)
                    ? "Noted — you'll see less of this"
                    : "Not a fan of this one"}
                </button>
              </div>

              ${renderFeedbackControl(exercise)}`
          })}
        </div>

        <!-- Actions. Ids unchanged; WHICH renders is what CARD-3
             changed. Skip is on DECIDE only. -->
        <div class="workout-actions">
          ${currentCardPage === "decide" ? `
            <button class="btn btn-accent btn-large btn-full" id="gp-begin-btn">
              Start this one \u2192
            </button>

            <button class="btn ${plan ? 'btn-secondary' : 'btn-ghost'} btn-small" id="gp-skip-btn">
              Skip this one
            </button>
          ` : ''}

          <!-- CARD-4. The step out of the warnings. DECIDE now leads here
               and this leads on to DO, so moving forward still passes the
               hazards before the instructions -- the property the old
               single-page layout had for free and a separate page could
               easily have lost. -->
          ${currentCardPage === "watch" ? `
            <button class="btn btn-accent btn-large btn-full" id="gp-watch-btn">
              Got it \u2014 show me how \u2192
            </button>
          ` : ''}

          ${currentCardPage === "do" ? `
            ${hasTimer ? `
              <button class="btn btn-large btn-full ${timerStarted ? 'btn-secondary' : 'btn-accent'}"
                      id="gp-timer-btn" aria-live="polite">
                ${!timerStarted ? '\u25B6 Start Timer' : (timerInterval ? '\u23F8 Pause' : '\u25B6 Resume')}
              </button>
            ` : ''}

            <button class="btn btn-primary btn-large btn-full" id="gp-done-btn">
              Done \u2192
            </button>
          ` : ''}

          ${currentCardPage === "note" ? `
            <button class="btn btn-primary btn-large btn-full" id="gp-next-btn">
              ${isLast ? '\uD83C\uDF89 Finish Session' : 'Next Exercise \u2192'}
            </button>
          ` : ''}
        </div>

      </div>
    `;

    attachExerciseEvents(container, session, stats, sessionType);
  }

  function attachExerciseEvents(container, session, stats, sessionType) {
    const exercise = session.exercises[currentExerciseIndex];
    const holdSecs = resolveTiming(exercise, exercise.reps).seconds;

    if (holdSecs) {
      timeRemaining = timeRemaining || holdSecs;
      updateTimerDisplay();
    }

    document.getElementById('gp-exit-btn')?.addEventListener('click', () => {
      showExitConfirm(container, session);
    });

    document.getElementById('gp-timer-btn')?.addEventListener('click', () => {
      if (!timerStarted) {
        timerStarted = true;
        startTimer();
      } else if (timerInterval) {
        pauseTimer();
      } else {
        startTimer();
      }
      renderCurrentExercise(container, session, stats, sessionType);
    });

    attachLogEvents(exercise);
    // FEED-1. Self-painting, so no re-render hook is needed.
    attachFeedbackEvents(exercise);
    attachCardEvents(document.getElementById("app") || document);

    // SWAP-0. Toggle the panel, then the options within it.
    document.getElementById('gp-swap-btn')?.addEventListener('click', () => {
      swapPanelOpen = !swapPanelOpen;
      renderCurrentExercise(container, session, stats, sessionType);
      if (swapPanelOpen) {
        // Move focus into the panel that just opened, or a keyboard or
        // screen-reader user is left on a button whose label has changed
        // under them with no idea anything appeared. WCAG 2.2 AA.
        document.querySelector('.exercise-swap__option')?.focus();
      } else {
        document.getElementById('gp-swap-btn')?.focus();
      }
    });

    container.querySelectorAll('[data-swap-to]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const toId = e.currentTarget.getAttribute('data-swap-to');
        if (toId) applySwap(container, session, stats, sessionType, toId);
      });
    });

    // Not a fan — toggles and re-renders so the label updates in place.
    document.querySelector('[data-notafan]')?.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-notafan');
      if (!id) return;
      _toggleNotAFan(id);
      renderCurrentExercise(container, session, stats, sessionType);
    });

    document.getElementById('gp-next-btn')?.addEventListener('click', () => {
      completedExerciseIndices.add(currentExerciseIndex);
      advanceOrFinish(container, session, stats, sessionType);
    });

    document.getElementById('gp-skip-btn')?.addEventListener('click', () => {
      // SKIP, 06 Sep 2026. A skip records NO reason. Graeme's ruling.
      //
      // This used to call logExerciseFeedback(id, "too-hard"). Two things
      // were wrong with that, and the second is the worse one.
      //
      // Skip is on the DECIDE page. It is pressed BEFORE the exercise is
      // attempted, so the app was recording a judgement about difficulty
      // that the person had not made and could not have made.
      //
      // And the signal is not inert. applyFeedbackWeighting() drops
      // programmeScore to 0.5 on two of those entries in the last five.
      // So skipping twice for any reason at all -- short on time, wrong
      // room, changed their mind, someone at the door -- deprioritised
      // that exercise exactly as if the person had twice pressed "That
      // was too hard" on purpose. The evidence does not support the
      // inference: reviews of exercise non-adherence give motivation,
      // pain, poor health, fatigue, lack of time, competing priorities,
      // weather and fear of injury. Difficulty barely features.
      //
      // PT-12's reasoning (11 Aug) was that nothing else wrote the field.
      // True for one day. FEED-1 shipped the explicit two-button control
      // on 12 Aug, in all four session runners, and that is now the sole
      // writer -- the place where the person chose to say something.
      //
      // Nothing replaces this. No prompt, no "why did you skip?". A
      // question at the point of friction is measurement pressure, which
      // is the thing this product is built against. The skip is still
      // recorded as a skip: activityLog.exerciseIds carries what was
      // DONE, so a skipped exercise is absent from it -- a fact about
      // what happened, carrying no claim about why.
      advanceOrFinish(container, session, stats, sessionType);
    });

    // CARD-3. Forward, and deliberately without touching the clock.
    document.getElementById('gp-begin-btn')?.addEventListener('click', () => {
      currentCardPage = "watch";
      scrollToTop();
      renderCurrentExercise(container, session, stats, sessionType);
    });

    // CARD-4. WATCH -> DO. Same shape as the handler above it, and
    // deliberately without touching the clock.
    document.getElementById('gp-watch-btn')?.addEventListener('click', () => {
      currentCardPage = "do";
      scrollToTop();
      renderCurrentExercise(container, session, stats, sessionType);
    });

    document.getElementById('gp-done-btn')?.addEventListener('click', () => {
      currentCardPage = "note";
      scrollToTop();
      renderCurrentExercise(container, session, stats, sessionType);
    });

    // Back is announced by the card; the page number has one owner. Bound
    // once on the container, which survives the innerHTML re-render that
    // clears every handler bound above it.
    if (!container.__gpPageBound) {
      container.__gpPageBound = true;
      container.addEventListener("xcard:page", ev => {
        // Bound on the container rather than #app, but the same rule
        // applies: only respond to this view's own cards.
        const _pfx = (ev.detail && ev.detail.prefix) || "";
        if (!_pfx.startsWith("gp-")) return;
        const to = ev.detail && ev.detail.page;
        if (to !== "decide" && to !== "watch" && to !== "do") return;
        currentCardPage = to;
        scrollToTop();
        if (_ctx) renderCurrentExercise(_ctx.container, _ctx.session, _ctx.stats, _ctx.sessionType);
      });
    }
  }

  function advanceOrFinish(container, session, stats, sessionType) {
    // SWAP-0. The panel belongs to the card being left. Without this it
    // reopens on the next exercise, which is a different exercise with a
    // different (or empty) candidate list.
    swapPanelOpen = false;
    // CARD-3. A new exercise always starts on DECIDE.
    currentCardPage = "decide";
    if (currentExerciseIndex >= session.exercises.length - 1) {
      finishSession(container, session, stats);
    } else {
      currentExerciseIndex++;
  scrollToTop();   // SCROLL-1: a new card starts at the top
      resetTimer();
      renderCurrentExercise(container, session, stats, sessionType);
    }
  }

  // ── Timer (11 Aug 2026 v5, copied from prescribed-session.js's proven
  //    pattern rather than reinvented) ────────────────────────────────────

  function startTimer() {
    stopClock(timerInterval);
    timerInterval = runClock(timeRemaining, -1, left => {
      if (timeRemaining > 0) {
        timeRemaining = left;
        updateTimerDisplay();
      } else {
        stopClock(timerInterval);
        timerInterval = null;
        if ('vibrate' in navigator) navigator.vibrate([200, 100, 200]);
        // CARD-3. The clock running out IS the end of the exercise. The
        // one automatic forward move; everything else is a tap.
        currentCardPage = "note";
        if (_ctx) renderCurrentExercise(_ctx.container, _ctx.session, _ctx.stats, _ctx.sessionType);
      }
    });
  }

  function pauseTimer() {
    if (timerInterval) {
      stopClock(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    const el = document.getElementById('gp-timer-display');
    if (el) el.textContent = formatTime(timeRemaining);
  }

  function resetTimer() {
    pauseTimer();
    timeRemaining = 0;
    timerStarted  = false;
  }

  /**
   * Parse a hold time in seconds from a reps/hold string. Copied directly
   * from prescribed-session.js rather than reinvented — session-builder.js's
   * buildSession() produces the exact same string format ("30-45s" for
   * holds, "12" for rep counts) prescribed-session.js's parser already
   * handles correctly.
   */
  // TIME-1. parseHoldSeconds and formatTime are now
  // js/exercise-timing.js. This copy had a range branch the one in
  // prescribed-session.js lacked, which is how the same prescription
  // timed in one view and not the other.


  const formatTime = _fmtTime;



  function renderNoSession(container, stats) {
    if (isPremium()) {
      container.innerHTML = `
      <div class="gp-no-session is-plan">
        <button class="btn btn-ghost plan-back" data-action="back" aria-label="Back to today">‹ Back</button>
        <h1>My programme</h1>
        <p class="gp-no-session__message">No session generated yet. Go back and complete your check-in.</p>
        <button class="btn btn-primary" data-action="go-checkin" aria-label="Go to check-in">Check in</button>
      </div>`;
      container.querySelector('[data-action="back"]')?.addEventListener('click', () => router.navigate('today'));
      container.querySelector('[data-action="go-checkin"]')?.addEventListener('click', () => router.navigate('checkin'));
      return;
    }
    container.innerHTML = `
      <div class="gp-no-session">
        <h1 style="font-size: var(--text-xl); margin: 0 0 var(--space-2)">My programme</h1>
        <p class="gp-no-session__message">
          No session generated yet. Go back and complete your check-in.
        </p>
        <button class="btn btn-primary"
                data-action="go-checkin"
                aria-label="Go to check-in">
          Check in
        </button>
      </div>
    `;
    container.querySelector('[data-action="go-checkin"]')?.addEventListener('click',
      () => router.navigate('checkin')
    );
  }

  // ── Session completion (11 Aug 2026 v5) ────────────────────────────────────
  // Extracted from the old attachSessionEvents()'s finish-session handler —
  // logic unchanged, just called from advanceOrFinish() now instead of a
  // single "Session done" button at the bottom of a scrollable list.

  function finishSession(container, session, stats) {
    const durationMins = sessionStartTime
      ? Math.round((Date.now() - sessionStartTime) / 60000)
      : 0;

    const doneCount = completedExerciseIndices.size;

    // Alternate session type A/B
    const currentType = store.get('gymProgrammeSession') || 'A';
    store.set('gymProgrammeSession', currentType === 'A' ? 'B' : 'A');

    // Record session — progressLog write, unchanged.
    recordSession({
      focus:           session.focus || 'strength',
      energy:          store.get('lastCheckin.energy'),
      durationMinutes: durationMins,
      exerciseCount:   doneCount,
    });

    // Shared activityLog write path, same pattern as workout.js
    // v6/core-session.js v4/yoga-session.js v5.
    const nowIso = new Date().toISOString();
    // TWO-ENGINE, 06 Sep 2026. sessionType recorded so the coach's
    // choice chain can read what shape of session came up recently.
    // Read from generatedSession rather than from a local, because this
    // view renders sessions built by BOTH builders and only the stored
    // record knows which type produced it. null when absent -- a
    // prescribed or walk session has no session type and must not be
    // given one, and Schema.md v1.48 defines null as "not a built
    // session" rather than "unknown".
    const _st = (store.get('generatedSession') || {}).session || {};
    const activityEntry = store.logActivity({
      sessionType:    _st.sessionType || null,
      type:           'gym',
      date:           nowIso,
      completedAt:    nowIso,
      status:         'complete',
      durationMins,
      exercisesCount: doneCount,
      // CONT-1: which exercises, not only how many. store.logActivity()
      // routes this into exerciseHistory on completion (never on a
      // partial exit), which is what makes continuity-aware selection
      // possible at all. Until today the product recorded a count and
      // nothing else, so no exercise could ever become familiar.
      exerciseIds:    [...completedExerciseIndices].sort((a, b) => a - b)
                        .map(i => session.exercises[i]?.id)
                        .filter(Boolean),
      // W3-12. A lighter or gentler day, so it is not learned as the usual.
      gentle:         !!_st.gentleReason,
      // P19. Where each was done, so a familiar move keeps its section.
      // Forwarded to exerciseHistory by logActivity(); not stored.
      exerciseSections: Object.fromEntries([...completedExerciseIndices]
                        .map(i => session.exercises[i])
                        .filter(e => e && e.id)
                        .map(e => [e.id, e.section || e.role || 'main'])),
      moodAfter:      null,
      isEvent:        false,
      eventName:      null,
    });
    if (activityEntry) {
      store.set('currentActivityEntry', activityEntry);
    }

    cleanupSession();
    router.navigate('reflect');
  }

  // ── Exit confirmation overlay ──────────────────────────────────────────────
  // Added 31 Jul 2026 (v3). Replaces the old instant router.navigate('today')
  // with a coach-voiced in-app card, matching workout.js v6/core-session.js
  // v4/yoga-session.js v5's confirmed pattern. Reuses the shared
  // .session-exit-* class family from css/components/session-guard.css v2 —
  // no new CSS.

  function showExitConfirm(container, session) {
    const overlay = document.createElement('div');
    overlay.className = 'session-exit-overlay';
    overlay.id        = 'session-exit-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Exit gym session confirmation');
    overlay.innerHTML = `
      <div class="session-exit-card">
        <div class="session-exit-coach-row">
          <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
          <p class="session-exit-coach-text">
            Hold on — leave this session? You can save what you’ve done so far, or leave without saving it.
          </p>
        </div>
        <div class="session-exit-actions">
          <button class="btn btn-primary btn-full" id="exit-confirm-stay"
                  aria-label="Stay in session">
            Stay in session
          </button>
          <button class="btn btn-ghost btn-full" id="exit-confirm-leave"
                  aria-label="Exit and save progress so far">
            Exit and save progress
          </button>
          <!-- EXIT-1. Nine views each built a two-button exit dialog while
               the shared guard has had a third option since 21 May, so
               backing out of a session you only opened to look at always
               saved one. -->
          <button class="btn btn-ghost btn-full session-exit-discard" id="exit-confirm-discard"
                  aria-label="Exit without saving this session">
            Exit without saving
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById('exit-confirm-stay').addEventListener('click', () => {
      overlay.remove();
    });

    document.getElementById('exit-confirm-leave').addEventListener('click', () => {
      overlay.remove();
      savePartialSession(container, session);
      cleanupSession();
      router.navigate('reflect');
    });

    // EXIT-1. Discard: leave WITHOUT writing a partial entry.
    document.getElementById('exit-confirm-discard')?.addEventListener('click', () => {
      overlay.remove();
      dismountSessionGuard();
      cleanupSession();
      store.set('declinedProposalAt', new Date().toISOString());
      router.navigate('today');
    });
  }

  /**
   * savePartialSession() — added 31 Jul 2026 (v3). Same pattern as
   * workout.js v6/core-session.js v4/yoga-session.js v5's partial-save
   * functions: builds the entry fresh via store.logActivity(), no spread
   * of a prior currentActivityEntry (avoids the id-reuse bug fixed
   * elsewhere in the 30 Jul Core Session investigation). Does NOT call
   * recordSession() — a partial session shouldn't count toward
   * programme week/milestone progress, only toward the visible activity
   * record.
   *
   * 11 Aug 2026 v5 — doneCount now reads completedExerciseIndices.size
   * instead of DOM-scanning aria-pressed buttons, since only one
   * exercise is ever visible in the DOM at a time now — the old scan
   * would have silently always returned 0 or 1 after this rebuild.
   */
  /**
   * Is this exercise already marked "not a fan"?
   *
   * Reads the same exercisePreferences map that conditionProgrammes.js
   * and session-builder.js honour, so one tap here reaches both the
   * prescribed programme and every generated session.
   */
  /**
   * SWAP-0. The control, and the panel it opens.
   *
   * Renders nothing at all unless this is a cardio machine WITH real
   * candidates behind it. Deliberately: an affordance that opens onto an
   * empty list teaches people not to trust the affordances.
   */
  function renderSwapControl(exercise) {
    if (!isCardioMachine(exercise)) return '';
    const options = getSwapCandidates(exercise, store.get('equipment') || []);
    if (options.length === 0) return '';

    if (!swapPanelOpen) {
      return `
        <div class="exercise-swap">
          <button type="button"
                  class="btn btn-ghost btn-small exercise-swap__btn"
                  id="gp-swap-btn"
                  aria-expanded="false"
                  aria-controls="gp-swap-panel">
            Can't get on this? Swap it
          </button>
        </div>
      `;
    }

    return `
      <div class="exercise-swap">
        <button type="button"
                class="btn btn-ghost btn-small exercise-swap__btn"
                id="gp-swap-btn"
                aria-expanded="true"
                aria-controls="gp-swap-panel">
          Never mind, keep ${_esc(exercise.name)}
        </button>

        <div class="exercise-swap__panel card"
             id="gp-swap-panel"
             role="group"
             aria-label="Choose something else instead of ${_esc(exercise.name)}">
          <p class="coach-voice exercise-swap__intro">
            No problem — pick whatever's free.
          </p>
          <ul class="exercise-swap__list">
            ${options.map(opt => `
              <li>
                <button type="button"
                        class="exercise-swap__option"
                        data-swap-to="${_esc(opt.id)}">
                  <span class="exercise-swap__option-name">${_esc(opt.name)}</span>
                  <span class="exercise-swap__option-meta text-xs text-muted">
                    ${_esc(_swapMeta(opt))}
                  </span>
                </button>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  function _swapMeta(ex) {
    const mins = ex.duration ? Math.round(ex.duration / 60) : null;
    return mins ? `${mins} min` : '';
  }

  /**
   * Replace the exercise in the live session, in place.
   *
   * The swapped-in exercise is the WHOLE database entry, so it arrives
   * with its own instructions, coaching, watch-outs, load guidance and
   * timer rather than the old one's. `section` and `reps` are carried
   * across so the session's shape is unchanged -- the person swapped a
   * machine, not a plan.
   *
   * Writes NOTHING to exerciseFeedback and NOTHING to exercisePreferences.
   * Both change what the coach offers next time; a busy treadmill must
   * not. That is the whole difference between this and Skip.
   *
   * There is deliberately no separate swap record. CONT-1 already logs
   * exerciseIds from session.exercises at completion, so replacing the
   * entry here IS the record -- the cross trainer is what gets logged,
   * because it is what happened. A second home for the same fact is what
   * caused TARGET-3, and verify-write1 caught the first draft of this
   * doing exactly that.
   */
  function applySwap(container, session, stats, sessionType, toId) {
    const current = session.exercises[currentExerciseIndex];
    const options = getSwapCandidates(current, store.get('equipment') || []);
    const chosen  = options.find(o => o.id === toId);
    if (!chosen) return;

    session.exercises[currentExerciseIndex] = {
      ...chosen,
      section: current.section,
      reps:    current.reps ?? chosen.reps
    };

    const generated = store.get('generatedSession') || {};
    if (generated.session) store.set('generatedSession', generated);

    swapPanelOpen = false;
    // The card is a different exercise now -- timer state belonged to the
    // old one and must not carry over.
    resetTimer();
    renderCurrentExercise(container, session, stats, sessionType);
    scrollToTop();
  }

  function _isNotAFan(exerciseId) {
    const prefs = store.get("exercisePreferences") || {};
    return prefs[exerciseId]?.preference === "less";
  }

  /**
   * Toggle the preference. Reversible by design -- somebody who taps it
   * on a bad day should be able to take it back on a better one, and a
   * preference you cannot undo is a punishment.
   *
   * Writes 'less' rather than 'avoid': "not a fan" is not "never again".
   * 'avoid' stays reserved for an explicit choice made elsewhere.
   */
  function _toggleNotAFan(exerciseId) {
    const prefs = { ...(store.get("exercisePreferences") || {}) };
    if (prefs[exerciseId]?.preference === "less") {
      delete prefs[exerciseId];
    } else {
      prefs[exerciseId] = {
        preference: "less",
        setAt:      new Date().toISOString(),
        source:     "in-session"
      };
    }
    store.set("exercisePreferences", prefs);
  }

  function savePartialSession(container, session) {
    const doneCount = completedExerciseIndices.size;
    const durationMins = sessionStartTime
      ? Math.round((Date.now() - sessionStartTime) / 60000)
      : null;
    const nowIso = new Date().toISOString();

    // TWO-ENGINE, 06 Sep 2026. sessionType recorded so the coach's
    // choice chain can read what shape of session came up recently.
    // Read from generatedSession rather than from a local, because this
    // view renders sessions built by BOTH builders and only the stored
    // record knows which type produced it. null when absent -- a
    // prescribed or walk session has no session type and must not be
    // given one, and Schema.md v1.48 defines null as "not a built
    // session" rather than "unknown".
    const _st = (store.get('generatedSession') || {}).session || {};
    const activityEntry = store.logActivity({
      sessionType:    _st.sessionType || null,
      type:           'gym',
      date:           nowIso,
      completedAt:    nowIso,
      status:         'partial',
      durationMins,
      exercisesCount: doneCount,
      // SAVE-HANDOFF (work list 7). What was done, so the finish screen
      // can tell this was today's session and offer to keep it. Partial
      // ids are not routed into exerciseHistory (store.logActivity).
      exerciseIds:    [...completedExerciseIndices]
                        .map(i => session.exercises[i]?.id)
                        .filter(Boolean),
      moodAfter:      null,
      isEvent:        false,
      eventName:      null,
    });

    if (activityEntry) {
      store.set('currentActivityEntry', activityEntry);
    }
  }

  /**
   * cleanupSession() — added 31 Jul 2026 (v3). Mirrors workout.js v6's
   * cleanupWorkout(): dismounts the guard and resets local session state
   * so a stale isActive() doesn't linger into the next mount.
   */
  function cleanupSession() {
    dismountSessionGuard();
    pauseTimer();
    sessionStarted   = false;
    sessionStartTime = null;
    currentExerciseIndex = 0;
    timeRemaining    = 0;
    timerStarted     = false;
    completedExerciseIndices = new Set();
  }

  // ── Utilities ──────────────────────────────────────────────────────────────

  /**
 * DURATION-STR, 06 Sep 2026. rest is seconds as a NUMBER now, so the raw
 * value printed as "45 rest" with no unit. The text entries it replaced
 * read correctly by accident ("90s active rest"), which is why nobody
 * caught the numeric ones -- the broken half was the one that looked
 * right.
 *
 * restStyle: "active" means keep moving through the rest rather than
 * stopping. It is coaching content, not formatting, so it is said in
 * words rather than smuggled back into the number.
 */
function _restLabel(ex) {
  const secs = Number(ex.rest);
  if (!Number.isFinite(secs) || secs <= 0) return "";
  return ex.restStyle === "active"
    ? `${secs}s active rest`
    : `${secs}s rest`;
}

function _esc(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  return { mount };
}
