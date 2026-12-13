/**
 * yoga-session.js
 * 13 Dec 2026 v26
 *
 * v26 - S3 SAFE-QUITESORE (13 Dec). A pose is also left out at Quite sore
 *   when conditions.js quiteSoreLeavesOut says so.
 *
 * 04 Dec 2026 v25
 *
 * v25 - N0 TIMER-CLOCK. The hold and rest countdowns keep true time, in
 *   the background too (session-clock.js): each keeps the moment it ends,
 *   and each tick (or coming back to the app) only redraws from it.
 *
 * 06 Nov 2026 v24
 *
 * v24 - P-28 S4 (both tiers). While you hold: with the coach's voice on, a
 *   held pose's line (js/hold-voice.js) starts by itself with Start hold,
 *   under the clock, with one big Pause the voice. Voice off: unchanged.
 *
 * v23 - P-13 rooms (Graeme, 31 Oct: Core and Yoga now). On the Plan only,
 *   the one look (Session 9): the heading 24 px at the left; "‹ Back" before
 *   a session (the first screen said Exit) and Exit during it, with no house
 *   beside either; a line icon on each tile in place of its emoji; Skip and
 *   the exit card's buttons drawn as buttons; the done screen's heading is
 *   the page heading at the left, and its last button says Done (it said
 *   "Back to today"; it still goes there). Free unchanged.
 *
 * 18 Oct 2026 v22
 *
 * v22 - OLD-CREDITS-TIDY (Graeme, 18 Oct: "You do those things"). The
 *   older per-session credit count is no longer written (totalCredits,
 *   lastWorkoutCredits, lastWorkoutName, an entry's creditsEarned): nothing
 *   read it since August. The social action credits (community.credits,
 *   store.logActivity) are unchanged. As it was: BNH-Files
 *   Archive/DEVICE-662/OLD-CREDITS-TIDY.
 *
 * 17 Oct 2026 v21
 *
 * v21 - W6-15 SCOPE-WORDS (Graeme, 17 Oct: "these are fine"). The recovery finish line no
 *   longer says the body repairs itself.
 *
 * 17 Oct 2026 v20
 *
 * v20 - W6-12 YOGA-LENGTH (Wave 6, personas 2.4, 2.15). The length cards
 *   are the practice once, twice or three times through, each saying its
 *   real minutes; the finish stores those minutes (it stored 20 for a
 *   5-minute practice). The 20/30/45 cards all built 3-7 minutes.
 *   Touch-once exception: this file was in session 4 too (W6-8).
 *
 * 17 Oct 2026 v19
 *
 * v19 - W6-8 TRUE-WORDS-6. The exit card says you can save or leave without
 *   saving (it said the session would not be saved, above Exit and save
 *   progress); "Picked from your check-in" only until a focus is tapped, and
 *   the focus is from each visit's check-in.
 *
 * 02 Oct 2026 v18
 *
 * v18 - W5-14. A pose that works a sore area says so in the person's word
 *   ("You said your hamstring is a little sore today"), not "You flagged
 *   hamstring today"; nothing is pre-picked from a sore area
 *   (stretch-target.js).
 *
 * 02 Oct 2026 v17
 *
 * v17 - W5-12. Length cards say only what they build (About N min, N poses):
 *   no "Short session", "Full practice" or "Deep session" over a 5- or
 *   7-minute practice; the finish no longer says "30 minutes ago".
 *
 * 02 Oct 2026 v16
 *
 * v16 - W5-2 BAD-DAY-DOORS. On a Bad day Yoga asks Rest today / Something
 *   gentler first (views/bad-day-door.js), as Run and the coach do.
 *
 * 02 Oct 2026 v15
 *
 * v15 - W4-9 SORE-WORDS. Tags from data/conditions.js
 *   getActiveConditionIds(): a sore area at A little or Quite sore now
 *   leaves out here what it leaves out at every other door (Yoga tagged only
 *   from 7).
 *
 * 30 Sep 2026 v14
 *
 * v14 - W3-20. The "+N credits" line is gone: a count nothing uses, beside a
 *   Community page that counts one credit per session (two on the Plan).
 *
 * v13 - W3-19 YOGA-EMPTY (persona Wave 3, 2.11: cannot get to the floor).
 *   Flexibility, Balance and Recovery had nothing for her, and each
 *   offered a length card reading "About 1 min · 0 poses": the first card
 *   was always shown. A style with nothing that fits now says so on its
 *   own card and cannot be chosen; no length card offers 0 poses; a style
 *   left with none says so on the length screen too.
 *
 * v12 - P25. A leftover entry from the last session is not spread into
 *   this one: store.pendingActivityEntry() decides (id and exercises
 *   were carried over).
 *
 *
 * v11 - P24, LENGTH (persona finding W2-20). The length cards said
 *   "20 min · 5 poses"; poses hold 45-60 seconds, so that was about five
 *   minutes, and fewer poses when a style had fewer that fit. Each card
 *   now says what its session is -- "About 5 min · 5 poses" -- from the
 *   session built for it before the card is shown, and plays exactly
 *   that one. A card that would repeat the one before (the style ran out
 *   of poses) is not shown. yogaSessionSeconds() is the one sum.
 *
 * v10 - P17, MOBILITY DOOR (persona finding W2-12). The pose pool now
 *   passes the builder's personFilter() -- equipment, floor, balance,
 *   seated, legs, impact, partner, "not again" -- which this view never
 *   read: Warrior III and Tree Pose for somebody worried about balance,
 *   Downward Dog and Pigeon for somebody who cannot get to the floor.
 *   resolvePose() now brings the library's capability tags across, not
 *   only its contraindications. When nothing in a style fits, it says so.
 *
 * v9 - P2, SESSION-TYPE-ID. Both logActivity() calls say sessionType
 *   "yoga" themselves. store.logActivity() no longer borrows a type from
 *   lastFinishedSession, which at logging time is usually the PREVIOUS
 *   session. (Header brought to the DD Mon YYYY vN rule; the entry below
 *   was v7 in all but name.)
 *
 * 16 Sep 2026 v-STRETCH-FOCUS
 *
 * STRETCH-FOCUS + SAVE-IN-MOMENT, 16 Sep 2026.
 *
 * Graeme, after a stretch session with a bad lower back: "I skipped some
 * of the exercises that I thought weren't doing that and focused on the
 * ones I thought did. So I managed to find a way, but I don't think we
 * should be giving that to our users to find a way."
 *
 * FOCUS_TYPES asked practice STYLE. It still does, unchanged. What was
 * missing is WHERE -- in none of the cases he described did he care
 * about flexibility versus balance. TARGET_AREAS sits above it on the
 * same screen, preselected from the check-in, so the common case is one
 * tap rather than two.
 *
 * The target SORTS rather than filters: a hard filter hands back a
 * three-pose session when the pool is thin, and a short session reads as
 * the app having nothing for you.
 *
 * SAVE-HANDOFF, 16 Sep 2026. This view no longer has a save block of its
 * own. It writes lastFinishedSession when the session completes and
 * reflect.js offers "Keep this one?" from there, along with every other
 * session in the app.
 *
 * The private implementation existed because this view assembles its own
 * queue, so generatedSession never described it. verify-save-all 5.2
 * pinned that as a NAMED exception rather than tolerating it quietly,
 * and 5.2b was written to go red the day the copy disappeared -- so
 * removing it forces the allowance to be removed with it, instead of a
 * stale exemption sitting in the gate for months.
 * - Guided Yoga and Pilates Session
 * 08 Sep 2026 v6
 *
 * v6 - A11Y-HEADER. The .workout-header-title span is an h1. It was a
 *   span in 11 views and a heading in none, while the rest of the app
 *   uses 48 h1 and 67 h2 -- the screen's title, styled and read as one,
 *   existing in presentation only. WCAG 2.2 AA 1.3.1. Nothing moves:
 *   session-shared.css v8 adds margin:0, which an h1 needs and a span
 *   does not.
 *
 * 12 Aug 2026 v5
 *
 * v5 - P5 / YOGA-1. Pose contraindications and watchOut now resolve from
 *   the exercise database instead of this file's own copy. 16 of 19 poses
 *   had diverged, always toward being LESS cautious -- Downward Dog listed
 *   knee and hip while the database says shoulder, wrist/elbow and
 *   hamstring, and Pilates Hundred listed none at all. Sequence timing and
 *   cues stay here, because they belong to the sequence.
 *
 * v4 - GM-1. Grounding moments on the pose card. Yoga is the natural
 *   home for these: it is already the frame, and a pose held still is
 *   exactly the plank case Graeme described.
 *
 * 12 Aug 2026 v3
 *
 * v3 - LOG-2. Session notes on the pose card, in "gentle" mode: duration
 *   and a free note only, no reps and no level. Graeme, 12 Aug. A pose is
 *   not a set, and "wobbled on tree pose, right side stiff" is genuinely
 *   useful next week in a way a number is not.
 *
 * 11 Aug 2026 v8
 *
 * v8 — WOW-1 (PT-3, Persona Tracing Wave 1). Added a session-level
 *   clock (sessionStartTime + elapsedMins()) and wired it into every
 *   activityLog write. This view previously reported no duration at all,
 *   so progress.js:138 summed the person's real sessions as 0 minutes —
 *   the app telling someone who showed up that they hadn't. Set once at
 *   genuine session start, cleared on reset/cleanup. Floor of 1 minute so
 *   a real completion never reports zero.
 *
 * 10 Aug 2026 v7
 *
 * v7 — Exercise-detail consistency audit (Graeme's direct request).
 *   This file has its own private 30-object pose pool (a third,
 *   separate exercise database — flagged as a real architectural
 *   concern, not fixed tonight) with genuinely good description/cues
 *   content already, but no youtube field existed anywhere in it. Added
 *   tailored search terms to all 30 entries and wired up display in
 *   both the pre-session overview and the active-session detail view.
 *   Also fixed a second silent field-name bug, same class found
 *   elsewhere this session: pose.cue (singular, never existed) should
 *   have been pose.cues (plural array). NOT added tonight: a `why`
 *   field — this pool has no rationale content at all, and writing 30
 *   genuinely good ones is real content authoring, not a mechanical
 *   fix — deliberately left as a clean, scoped follow-up rather than
 *   rushed.
 *
 * 30 Jul 2026 v6 — On-device testing bug fix (Core Session investigation, same day,
 *   found while Graeme was walking through Step 3 of the on-device test
 *   guide). finaliseSession() set `phase = "done"` but never called
 *   rerender() — so completing a real yoga session via the main "Finish
 *   practice" button (the ys-next-btn path, advancePose() → finaliseSession()
 *   at the last pose) left the screen frozen on the last pose, appearing
 *   stuck. Confirmed via comparison: core-session.js's equivalent
 *   finaliseSession() already ends with `phase = "done"; rerender();` —
 *   yoga-session.js was missing the second line. Practical effect
 *   confirmed on-device: Graeme, seeing no response, tapped "Finish
 *   practice" a second time, which correctly triggered logActivity()'s
 *   dedupe guard (working as designed) rather than writing a duplicate —
 *   but the screen still never advanced. Fixed: one line added,
 *   `rerender();`, after `phase = "done";`. Two other call sites of
 *   finaliseSession() checked and confirmed unaffected: the "Skip" path
 *   (ys-skip-btn handler) already had its own explicit rerender() call
 *   immediately after, and the renderPose() defensive fallback returns
 *   renderDone() HTML directly rather than calling finaliseSession()
 *   mid-render, so neither needed this fix.
 * 30 Jul 2026 v5 — Core Session investigation follow-up (same session, on request).
 *   Same id-reuse bug found in core-session.js also existed here:
 *   finaliseSession()/savePartialSession() spread `pending` unconditionally,
 *   so a stale already-logged currentActivityEntry (left behind when this
 *   file is entered directly from library.js's "Yoga / Pilates" card,
 *   bypassing intention.js) could have its id reused by the next
 *   completion. Unlike core-session, yoga's pending IS sometimes genuine
 *   (via intention.js), so the fix distinguishes rather than always
 *   discarding: a pending entry carrying `status` is stale (every
 *   logActivity()-written entry has one; intention.js's fresh entry never
 *   does) and is now discarded instead of spread. See both functions'
 *   comments for full reasoning.
 * 21 Jul 2026 v4 — Bug fix, discovered while ground-truthing the exit-guard contract
 *   for the nav escape-hatch session (navfix-proposalloop). The onExit
 *   callback passed to mountSessionGuard() (fired on back-gesture exit,
 *   and now also on Home-icon exit via session-guard.js v2's
 *   requestExit()) reset the session and navigated to reflect.js WITHOUT
 *   calling savePartialSession() first — meaning any yoga session exited
 *   via back-gesture (or the new Home icon) since v1 lost its partial
 *   progress silently. The on-screen Exit button's own handler
 *   (showExitConfirm(), unchanged) always called savePartialSession()
 *   correctly — only the guard's onExit path was missing it. Fixed:
 *   onExit now calls savePartialSession() before reset, matching the
 *   Exit button exactly. No other change in this file from v3.
 *   Not yet checked: whether the other 10 session view files have the
 *   same gap in their own mountSessionGuard() onExit callbacks.
 *
 * v3 (S4-B3-3) — Confirmed root-cause fix. finaliseSession() and
 *   savePartialSession() were both taking the entry already sitting in
 *   currentActivityEntry (originally written by coach-reflection.js's
 *   phantom pre-write — see coach-reflection.js v5), mutating it, and
 *   unconditionally APPENDING it to activityLog as a brand new array
 *   element — never checking whether an entry already existed. Since
 *   coach-reflection.js also always pre-wrote that same entry, every
 *   single completed (or partially-exited) yoga session produced TWO
 *   permanent activityLog entries, guaranteed, every time. Confirmed
 *   on-device by reading both files together this session — this was a
 *   same-file duplicate-append, a worse pattern than the cross-file
 *   Gym case (workout.js / coach-reflection.js), which only double-wrote
 *   because two separate files were each unaware of the other.
 *
 *   Fixed at the root: coach-reflection.js no longer pre-writes an entry
 *   at all — currentActivityEntry is pending, in-memory data only until
 *   genuine completion. finaliseSession() and savePartialSession() here
 *   now build the completion fields and call the new shared
 *   store.logActivity(), which creates exactly one entry and also
 *   carries a dedupe guard as a backstop. currentActivityEntry is
 *   re-set to the entry logActivity() returns, so if the user goes on to
 *   tap "How did that feel?" (routing to reflect.js), reflect.js can
 *   find and update this same entry by id, same as every other activity
 *   type.
 *
 *   Also noted, not fixed: savePartialSession() referenced an undeclared
 *   variable `elapsed` for durationMins on a partial exit. This file has
 *   no running elapsed-time tracker at all (only per-pose hold timers),
 *   so durationMins on a partial exit is left explicitly null with a
 *   comment rather than fabricated — building a real elapsed-time
 *   tracker is a separate, larger addition, flagged for a future session
 *   rather than invented here.
 *
 * v1.1 — Correct import paths for js/views/ location:
 *   ../store.js (not ./store.js)
 *   ../data/exercises/yoga.js (not ./data/exercises/yoga.js)
 *   ../data/exercises/pilates.js (not ./data/exercises/pilates.js)
 *
 * v1.0 — Six focus types, three durations.
 *   Focus: flexibility | strength | balance | recovery | mindful | pilates
 *   Durations: 20 / 30 / 45 minutes
 *   Condition-aware — avoids contraindicated poses.
 *   Each pose shown one at a time with hold timer and coaching cues.
 *
 * Route: yoga-session
 * Nav: hidden (session view)
 */

import { store } from "../store.js";
import { getActiveConditionIds, soreWord, quiteSoreLeavesOut } from "../data/conditions.js";
// STRETCH-WHY, 16 Sep 2026. Both imported rather than reimplemented:
// soreAreaLoaded() owns the >= 4 threshold and the area aliases, and
// STRANDS is the same source today.js reads for "What it's made of".
// A second copy of either drifts the first time one changes.
import { soreAreaLoaded } from "../data/session-rationale.js";
import { STRANDS } from "../data/aims.js";
// STRETCH-VIA-COACH, 16 Sep 2026. TARGET_AREAS and the implied-target
// logic moved to a shared module so the coach-proposed path can use the
// same one. This view keeps the selector UI; the knowledge is shared.
import { TARGET_AREAS, impliedTarget, sortByTarget } from "../stretch-target.js";
import { isGateDue, renderSafetyGate, attachSafetyGate } from "../safety-gate.js";
import { isPremium } from "../auth.js";
import { lineIcon } from "../data/line-icons.js";
// P-13 (v23). The Plan's look: one tier check, and one line icon for the type and focus tiles.
const _plan = () => isPremium();
const _FOCUS_ICON = "yoga";
import { EXERCISES } from "../data/exercises/index.js";
import { personFilter } from "../session-builder.js";
import { badDayIds, renderBadDayDoor, wireBadDayDoor } from "./bad-day-door.js";
import { mountSessionGuard, dismountSessionGuard } from "../session-guard.js";
import { renderLogBlock, attachLogEvents, scrollToTop } from "../session-log.js";
import { selectMoment, recordMomentShown, dismissMoment } from "../data/grounding-moments.js";
import { startHoldVoice, stopHoldVoice, resetHoldVoice, renderHoldVoice, wireHoldVoice } from "../hold-voice.js";
import { runClock, stopClock } from "../session-clock.js";   // N0 TIMER-CLOCK

export const centered = false;

// ── Session state ─────────────────────────────────────────────────────────────
let phase         = "focus";    // "focus" | "duration" | "overview" | "session" | "rest" | "done"
let selectedFocus = null;

/**
 * STRETCH-FOCUS, 16 Sep 2026. WHAT this is for, as opposed to what KIND
 * of practice it is.
 *
 * Graeme, after a stretch session: "What am I doing stretching for? Is
 * there an area of the body I'm doing stretching for?" He had turned up
 * with a bad lower back, worked out for himself which of the offered
 * poses served it, and skipped the rest. "I managed to find a way, but I
 * don't think we should be giving that to our users to find a way."
 *
 * FOCUS_TYPES was already here and asks practice STYLE -- flexibility,
 * strength, balance, recovery. It is kept, unchanged. In none of the
 * cases he described did he care about flexibility versus balance; he
 * cared about WHERE. That is the question that was missing, not a
 * replacement for the one that was there.
 *
 * All 67 stretch and mobility poses already carry affectsAreas, so this
 * is wiring rather than a content pass. Ground-truthed before designing,
 * not assumed.
 */
let selectedTarget = null;
let targetTapped = false;   // W6-8: chosen by a tap, not from the check-in
let selectedMins  = null;
// ── P5 / YOGA-1, 12 Aug 2026 ───────────────────────────────────────────────
//
// The pose sequences below carry TIMING and SEQUENCE COACHING -- holdSeconds,
// rest, and cues written for this flow. That is legitimately this view's
// content: the same pose is held 90 seconds in one sequence and 120 in
// another, and that belongs with the sequence.
//
// What is NOT this view's content is the pose's identity and its SAFETY
// data, and until now this file carried its own copy of both. They had
// diverged badly, always in the direction of being less cautious:
//
//   Downward Dog   inline: knee, hip
//                      DB: shoulder, wrist/elbow, hamstring
//   Pilates Hundred inline: none at all
//                      DB: abdominals, lower back
//   Warrior 3      inline: ankle/foot, knee
//                      DB: ankle/foot, glutes, hamstring, lower back
//
// 16 of 19 poses disagreed. Somebody with an acute wrist injury was being
// offered a full weight-bearing wrist pose, because a fix applied to the
// exercise database never reached this file. And watchOut -- present on
// 19 of 19 in the database since CON-3's Exercise Entry Standard -- reached
// none of them.
//
// This is exactly the defect P5 exists to prevent, except here it costs
// safety rather than rework. Contraindications and watchOut now resolve
// from the database at render time, so the database stays the single
// source and a future fix reaches here automatically.
const _POSE_DB = new Map(EXERCISES.map(e => [e.id, e]));

/**
 * Merge a sequence entry with its database record. Sequence timing and
 * cues win; contraindications and watchOut ALWAYS come from the database,
 * never from the sequence, so they cannot silently narrow again.
 */
function resolvePose(entry) {
  const db = _POSE_DB.get(entry.id);
  if (!db) return entry;                    // unknown id: render what we have
  return {
    ...entry,
    contraindications: db.contraindications || [],
    watchOut:          db.watchOut || null,
    affectsAreas:      db.affectsAreas || [],
    // P17. What the shared filters read. Without these every pose passed
    // them: an entry with no position is never "floor".
    position:          db.position,
    impact:            db.impact,
    balanceDemand:     db.balanceDemand,
    equipment:         db.equipment || [],
    movementPattern:   db.movementPattern,
    difficultyLevel:   db.difficultyLevel,
    energyRequired:    db.energyRequired,
    partner:           db.partner,
  };
}

let sessionQueue  = [];
let currentIndex  = 0;
let timerInterval = null;
let timeRemaining = 0;
let timerRunning  = false;
let restInterval  = null;

// 11 Aug 2026 — WOW-1 (PT-3). Session-level elapsed time. This view had
// no session clock at all, so every completion wrote durationMins null/
// absent and progress.js:138 summed it as 0 — a person's real sessions
// read back as zero minutes. Pattern mirrors gym-programme.js:806, which
// already does this correctly. Set once at genuine session start, cleared
// on reset, so rest-timer re-entries into the session phase can't reset it.
let sessionStartTime = null;

function elapsedMins() {
  if (!sessionStartTime) return null;
  return Math.max(1, Math.round((Date.now() - sessionStartTime) / 60000));
}

let restRemaining = 0;

// ── Focus type definitions ────────────────────────────────────────────────────

const FOCUS_TYPES = [
  {
    id:          "flexibility",
    label:       "Flexibility",
    icon:        "\uD83E\uDD38",
    description: "Lengthen muscles and increase range of motion.",
    coachIntro:  "Flexibility work is slow and intentional. We are not forcing range — we are inviting it. Breathe into restriction and let the body respond in its own time.",
  },
  {
    id:          "strength",
    label:       "Strength",
    icon:        "\uD83D\uDCAA",
    description: "Build strength through sustained holds and active poses.",
    coachIntro:  "Yoga strength is different from gym strength. We are building tension through held positions and controlled transitions. Expect to feel this the next day.",
  },
  {
    id:          "balance",
    label:       "Balance",
    icon:        "\u2696\uFE0F",
    description: "Single-leg standing work, spatial awareness and control.",
    coachIntro:  "Balance work trains the nervous system as much as the body. When you wobble — that is normal and productive. It means you are at the edge of your current ability.",
  },
  {
    id:          "recovery",
    label:       "Recovery",
    icon:        "\uD83C\uDF19",
    description: "Gentle restorative poses. Good for rest days and sore muscles.",
    coachIntro:  "Recovery yoga is passive and warm. We are not trying to achieve anything except letting the body soften. If you fall asleep in Savasana, that is a result, not a failure.",
  },
  {
    id:          "mindful",
    label:       "Mindful flow",
    icon:        "\uD83C\uDF3F",
    description: "Breath-linked movement with noticing prompts.",
    coachIntro:  "Mindful flow connects movement to breath. Every transition happens on an exhale. I will check in with you along the way with something to notice.",
  },
  {
    id:          "pilates",
    label:       "Pilates",
    icon:        "\uD83E\uDDD8",
    description: "Core-centred controlled movement. Mat-based.",
    coachIntro:  "Pilates is precise, controlled, and deceptively demanding. The work comes from maintaining perfect alignment throughout the movement, not from the movement itself.",
  }
];

// ── Duration options ──────────────────────────────────────────────────────────

const DURATIONS = [
  { mins: 20, label: "20 min", description: "Short session"    },
  { mins: 30, label: "30 min", description: "Full practice"    },
  { mins: 45, label: "45 min", description: "Deep session"     }
];

// ── Exercise pools by focus ───────────────────────────────────────────────────
// Each entry: { id, name, holdSeconds, rest, cues, description }
// holdSeconds = duration to hold the pose
// rest = seconds of rest card between poses

const EXERCISE_POOLS = {

  flexibility: [
    { id: "yoga-downward-dog",      name: "Downward Facing Dog", youtube: "downward facing dog yoga pose tutorial",    holdSeconds: 45, rest: 15,
      description: "Press into both hands, lift hips high. Pedal the feet to warm the calves.",
      cues: ["Hands shoulder-width, feet hip-width", "Press away from the floor through your palms", "Let the head drop — no tension in the neck", "Breathe slowly and hold"] },
    { id: "yoga-pigeon-pose",       name: "Pigeon Pose", youtube: "pigeon pose yoga pose tutorial",            holdSeconds: 60, rest: 10,
      description: "From downward dog, bring one shin forward. Square the hips and lower. Repeat both sides.",
      cues: ["Let the hip drop toward the floor — do not force it", "Hips should be as square as possible", "If the hip is very high, place a folded blanket beneath it", "Breathe into the front of the hip"],
      contraindications: ["hip-acute", "knee-acute"] },
    { id: "yoga-seated-forward-fold", name: "Seated Forward Fold", youtube: "seated forward fold yoga pose tutorial", holdSeconds: 45, rest: 15,
      description: "Sit with legs extended. Fold forward from the hips — not the waist. Reach toward your feet.",
      cues: ["Fold from the hip crease, not the lower back", "Soft knees if hamstrings are tight", "Let gravity do the work — no forcing", "Each exhale, soften a little further"],
      contraindications: ["lower-back-acute", "hamstring-acute"] },
    { id: "yoga-crescent-lunge",    name: "Crescent Lunge", youtube: "crescent lunge yoga pose tutorial",         holdSeconds: 40, rest: 15,
      description: "Low lunge with back knee down. Sweep arms overhead. Square the hips and sink forward.",
      cues: ["Front knee stays over the ankle", "Back heel pushes away from you", "Lift the chest, do not let it collapse", "Feel the stretch through the back hip flexor"],
      contraindications: ["knee-acute"] },
    { id: "yoga-cobra",             name: "Cobra Pose", youtube: "cobra pose yoga tutorial",             holdSeconds: 30, rest: 15,
      description: "Lie face down. Press through the hands and lift the chest. Elbows stay slightly soft.",
      cues: ["Press the pubic bone into the mat", "Shoulders away from the ears", "Elbows do not need to be straight", "Breathe into the chest"],
      contraindications: ["lower-back-acute"] },
    { id: "yoga-bridge-pose",       name: "Bridge Pose", youtube: "bridge pose yoga tutorial",            holdSeconds: 40, rest: 15,
      description: "Lie on back, knees bent. Press into both feet and lift the hips. Squeeze the glutes at the top.",
      cues: ["Push through the heels, not the toes", "Knees stay parallel — do not let them fall outward", "Interlace fingers beneath you and press the arms down", "Hold and breathe"],
      contraindications: ["lower-back-acute"] },
    { id: "yoga-corpse-pose",       name: "Savasana", youtube: "savasana corpse pose tutorial",               holdSeconds: 90, rest: 0,
      description: "Lie completely still. Arms by your sides, palms up. Close your eyes.",
      cues: ["Release every muscle deliberately", "Let the floor support you completely", "If thoughts come, let them pass without following them", "Stay here for the full hold"] },
  ],

  strength: [
    { id: "yoga-chair-pose",        name: "Chair Pose", youtube: "chair pose yoga tutorial",             holdSeconds: 45, rest: 20,
      description: "Stand, feet together. Sit back as if into a chair. Sweep arms overhead.",
      cues: ["Weight in the heels — toes should be liftable", "Knees do not travel beyond the toes", "Chest stays lifted", "Breathe and hold — it will burn"],
      contraindications: ["knee-acute"] },
    { id: "yoga-warrior-1",         name: "Warrior I", youtube: "warrior 1 yoga pose tutorial",              holdSeconds: 40, rest: 15,
      description: "Lunge with back foot turned out at 45 degrees. Square the hips to the front. Arms overhead.",
      cues: ["Back foot is the anchor — press it firmly down", "Front knee stays over the ankle", "Hips square to the front", "Lift the chest and breathe"],
      contraindications: ["knee-acute"] },
    { id: "yoga-warrior-2",         name: "Warrior II", youtube: "warrior 2 yoga pose tutorial",             holdSeconds: 40, rest: 15,
      description: "Wide stance, front foot forward, back foot parallel. Bend the front knee. Arms extended.",
      cues: ["Front knee tracks over the second toe", "Back leg is strong and straight", "Arms reach in opposite directions — equal effort", "Gaze over the front hand"],
      contraindications: ["knee-acute"] },
    { id: "yoga-warrior-3",         name: "Warrior III", youtube: "warrior 3 yoga pose tutorial",            holdSeconds: 30, rest: 20,
      description: "Balance on one leg. Tip the body forward until parallel to the floor. Arms extended.",
      cues: ["Engage the standing leg completely — no soft knee", "Hips stay square — do not let one side lift", "Arms can reach forward or back along the body", "Gaze at a fixed point on the floor"],
      contraindications: ["knee-acute", "ankle-foot-acute"] },
    { id: "yoga-boat-pose",         name: "Boat Pose", youtube: "boat pose yoga tutorial",              holdSeconds: 30, rest: 20,
      description: "Sit on the floor. Lift the feet and extend the legs. Balance on the sit bones. Arms forward.",
      cues: ["Spine stays long — do not collapse", "Bend the knees if needed to maintain a straight back", "Engage the core throughout", "Breathe — do not hold your breath"],
      contraindications: ["lower-back-acute"] },
  ],

  balance: [
    { id: "yoga-tree-pose",         name: "Tree Pose", youtube: "tree pose yoga tutorial",              holdSeconds: 45, rest: 15,
      description: "Stand on one leg. Place the other foot on the inner thigh or calf. Hands at heart or overhead.",
      cues: ["Standing foot presses down firmly and evenly", "Do not rest the foot on the knee joint", "Fix the gaze on a point that is not moving", "Each wobble is the balance system learning"],
      contraindications: ["ankle-foot-acute"] },
    { id: "yoga-half-moon",         name: "Half Moon Pose", youtube: "half moon pose yoga tutorial",         holdSeconds: 30, rest: 20,
      description: "From triangle pose, shift weight to the front foot and lift the back leg. Arm reaches to ceiling.",
      cues: ["Use a block under the lower hand if needed", "Lifted leg is parallel to the floor", "Stack the hips", "Fix the gaze on the ceiling hand"],
      contraindications: ["ankle-foot-acute", "lower-back-acute"] },
    { id: "yoga-warrior-3",         name: "Warrior III", youtube: "warrior 3 yoga pose tutorial",            holdSeconds: 30, rest: 20,
      description: "Balance on one leg. Tip forward to parallel. Arms extended or back along the body.",
      cues: ["Standing knee stays soft — not locked, not collapsed", "Drive the back heel away from you", "Keep the hips as square as possible", "Breathe steadily"],
      contraindications: ["knee-acute", "ankle-foot-acute"] },
    { id: "yoga-chair-pose",        name: "Chair Pose", youtube: "chair pose yoga tutorial",             holdSeconds: 40, rest: 15,
      description: "Sit back into an imaginary chair. Arms overhead. Hold with intention.",
      cues: ["Heels down, toes liftable", "Knees together", "Core engaged", "Hold longer than feels comfortable"],
      contraindications: ["knee-acute"] },
  ],

  recovery: [
    { id: "yoga-corpse-pose",       name: "Savasana", youtube: "savasana corpse pose tutorial",               holdSeconds: 120, rest: 0,
      description: "Lie completely still. Systematic relaxation from feet to face.",
      cues: ["Release the feet, then the calves, then the thighs", "Let the belly soften completely", "Face muscles relax last", "No effort — only stillness"] },
    { id: "yoga-bridge-pose",       name: "Gentle Bridge", youtube: "bridge pose yoga tutorial",          holdSeconds: 45, rest: 15,
      description: "Soft bridge — lift the hips gently, no strong squeeze. Just creates space in the lower back.",
      cues: ["This is passive, not powerful", "Let the hips rise naturally from the breath", "No gripping or squeezing", "Lower slowly on the exhale"],
      contraindications: ["lower-back-acute"] },
    { id: "yoga-pigeon-pose",       name: "Supported Pigeon", youtube: "pigeon pose yoga pose tutorial",       holdSeconds: 90, rest: 10,
      description: "Pigeon with the torso resting forward. Full surrender into the pose.",
      cues: ["Use a block or folded blanket under the hip if needed", "Forearms on the floor, forehead resting", "No efforting — this is passive opening", "Breathe slowly and deeply"],
      contraindications: ["hip-acute", "knee-acute"] },
    { id: "yoga-cobra",             name: "Gentle Cobra", youtube: "cobra pose yoga tutorial",           holdSeconds: 30, rest: 15,
      description: "Baby cobra — elbows remain bent, lift is small. Creates gentle opening in the chest.",
      cues: ["The lift is small — just off the mat", "No pressure in the lower back", "Breathe into the chest", "Lower on the exhale"],
      contraindications: ["lower-back-acute"] },
  ],

  mindful: [
    { id: "yoga-downward-dog",      name: "Downward Facing Dog", youtube: "downward facing dog yoga pose tutorial",    holdSeconds: 45, rest: 10,
      description: "Ground through the hands. Notice the length of the spine. Breathe into the back body.",
      cues: ["What do you notice in the back of the legs?", "Is there more tension on one side?", "Let the breath move the body gently", "No fixing — just noticing"] },
    { id: "yoga-warrior-1",         name: "Warrior I", youtube: "warrior 1 yoga pose tutorial",              holdSeconds: 40, rest: 10,
      description: "Strong and grounded. Notice where effort lives in the body right now.",
      cues: ["Where do you feel this working most?", "Is the effort effortful or can it be steady?", "Breathe and observe", "No judgment on what you find"] },
    { id: "yoga-seated-forward-fold", name: "Seated Forward Fold", youtube: "seated forward fold yoga pose tutorial", holdSeconds: 60, rest: 15,
      description: "Fold forward and be still. Notice the difference between where you are and where you think you should be.",
      cues: ["This is not about reaching the feet", "Where does the restriction actually live?", "Breathe into the tightest point", "Can you soften without force?"],
      contraindications: ["lower-back-acute", "hamstring-acute"] },
    { id: "yoga-corpse-pose",       name: "Savasana", youtube: "savasana corpse pose tutorial",               holdSeconds: 90, rest: 0,
      description: "Still. Notice what the body does when effort stops completely.",
      cues: ["Where does the body want to hold on?", "Let the floor receive the weight", "Notice the breath without changing it", "Rest here completely"] },
  ],

  pilates: [
    { id: "pilates-hundred",        name: "Pilates Hundred", youtube: "pilates hundred exercise technique",        holdSeconds: 60, rest: 20,
      description: "Lie on back. Lift legs to tabletop. Lift head and shoulders. Pump the arms vigorously.",
      cues: ["Chin tucked — no neck strain", "Lower back pressed into the mat throughout", "Arms pump from the shoulder, small and controlled", "Count the pumps: 5 in, 5 out"],
      contraindications: ["lower-back-acute", "neck-cervical-acute"] },
    { id: "pilates-roll-up",        name: "Roll Up", youtube: "pilates roll up exercise technique",                holdSeconds: 0,  rest: 20,
      description: "Lie flat. Inhale to prepare. Exhale, peel the spine off the mat vertebra by vertebra.",
      cues: ["Peel slowly — do not jerk up", "Arms reach forward throughout", "Draw the navel to the spine on the exhale", "Roll back down with the same control"],
      contraindications: ["lower-back-acute"] },
    { id: "pilates-single-leg-stretch", name: "Single Leg Stretch", youtube: "pilates single leg stretch technique", holdSeconds: 0, rest: 15,
      description: "Lying on back, alternate pulling one knee to the chest while extending the other leg.",
      cues: ["Head and shoulders stay lifted", "Lower back stays in contact with the mat", "Breathe rhythmically with the movement", "Control the extended leg — do not let it drop"],
      contraindications: ["lower-back-acute"] },
    { id: "pilates-side-kick",      name: "Side Kick", youtube: "pilates side kick exercise technique",              holdSeconds: 0,  rest: 20,
      description: "Side-lying, kick the top leg forward and back in a controlled range.",
      cues: ["Pelvis stays completely still throughout", "The kick is from the hip, not the lower back", "Top hand on the floor in front for support", "Small is controlled, big is not always better"],
      contraindications: ["hip-acute"] },
    { id: "pilates-spine-stretch",  name: "Spine Stretch Forward", youtube: "pilates spine stretch forward technique",  holdSeconds: 40, rest: 15,
      description: "Seated with legs extended. Round the spine forward as if over a ball.",
      cues: ["Sit on the sit bones — not behind them", "Round from the crown of the head", "Reach the hands forward along the floor", "Exhale as you round, inhale to return"],
      contraindications: ["lower-back-acute", "hamstring-acute"] },
    { id: "yoga-bridge-pose",       name: "Pilates Bridge", youtube: "bridge pose yoga tutorial",         holdSeconds: 45, rest: 15,
      description: "Bridge with strong glute engagement. Articulate each vertebra on the way up and down.",
      cues: ["Press through both heels equally", "Peel the spine off the mat vertebra by vertebra", "Squeeze the glutes hard at the top", "Lower slowly — one vertebra at a time"],
      contraindications: ["lower-back-acute"] },
  ]
};

const EXERCISE_COUNT = { 20: 5, 30: 7, 45: 10 };

/**
 * P24. How long a list of poses takes: each hold, and the rest between
 * poses (none after the last). The one sum behind every length the view
 * states, so a label cannot say something the session is not.
 */
export function yogaSessionSeconds(poses) {
  const list = Array.isArray(poses) ? poses : [];
  return list.reduce((t, p, i) => t + (Number(p.holdSeconds) || 0) + (i < list.length - 1 ? (Number(p.rest) || 0) : 0), 0);
}
const _aboutMins = poses => `About ${Math.max(1, Math.round(yogaSessionSeconds(poses) / 60))} min`;
/** The session being offered or played, for the one sum above. */
export function currentSessionSeconds() { return yogaSessionSeconds(sessionQueue); }

// P24. The sessions offered on the length cards, built when the style is
// chosen, so each card says what it is and plays exactly that.
let _offered = {};

// ── Session builder ───────────────────────────────────────────────────────────

/**
 * STRETCH-FOCUS. Target groups, not raw affectsAreas.
 *
 * Twenty area tags is a correct vocabulary for a database and a bad one
 * for somebody standing on a mat. These are the groupings people
 * actually arrive with -- "my back and hips", "my legs", "my shoulders"
 * -- each mapping to the tags underneath.
 *
 * "All over" is a real answer and carries no areas, which is what makes
 * it a no-op filter rather than a special case elsewhere in the build.
 */

function buildSession(focusId, durationMins, targetId) {
  const pool        = EXERCISE_POOLS[focusId] || [];
  const conditions  = store.get("conditions")          || [];
  const painScores  = store.get("conditionPainScores") || {};
  const targetCount = EXERCISE_COUNT[durationMins]     || 5;

  // W4-9. The one classifier's tags: "A little" leaves out here what it
  // leaves out at every other door (Yoga tagged only from 7 before).
  const activeConditions = new Set(getActiveConditionIds(conditions, painScores));

  // P5 / YOGA-1. Resolve against the database BEFORE filtering, or the
  // filter runs on this file's stale copy of the contraindications --
  // which is how somebody with an acute wrist injury was being offered
  // Downward Dog. See resolvePose() and the note above it.
  const resolved = pool.map(resolvePose)
    // P17. The builder's own gates, and the person's kit.
    .filter(personFilter({ equipment: store.get("equipment") || [] }));

  const safe = resolved.filter(ex => {
    const contra = ex.contraindications || [];
    return !contra.some(c => activeConditions.has(c)) && !quiteSoreLeavesOut(ex, activeConditions);   // S3
  });

  // STRETCH-FOCUS. Sort, do not filter.
  //
  // A hard filter would hand back a three-pose session when the pool is
  // thin, and a short session reads as the app having nothing for you.
  // Sorting puts what serves the target first and keeps the rest behind
  // it, so the count holds and the priority is honest. Graeme did this
  // sorting by hand and skipped the tail; now the tail is the tail.
  return sortByTarget(safe, targetId).slice(0, targetCount);
}

// ── Render ────────────────────────────────────────────────────────────────────

export function render() {
  // W5-2. A Bad day asks first, as Run and the coach do.
  if (phase === "focus" && badDayIds().length) return renderBadDayDoor("Before yoga");
  if (phase === "focus")    return renderFocusSelector();
  if (phase === "duration") return renderDurationSelector();
  if (phase === "overview") return renderSessionOverview();
  // SAFETY-GATE, GATE-ALL 16 Sep 2026. Before the first item, and there
  // only. CARD-5 mounted this in the five views that use the shared
  // exercise card, and verify-card5 TEST 6 then pinned that list at five
  // with a comment claiming it was every movement view. It was not: it
  // was every view the grep found. Graeme went to stretch and got no
  // gate at all.
  //
  // The gate belongs to MOVEMENT, not to the card component.
  if (phase === "session" && currentIndex === 0 && isGateDue()) {
    return `${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}${renderSafetyGate()}</div>`;
  }
  if (phase === "session")  return renderPose();
  if (phase === "rest")     return renderRest();
  if (phase === "done")     return renderDone();
  return renderFocusSelector();
}

// ── Focus selector ────────────────────────────────────────────────────────────

function renderFocusSelector() {
  const name = store.get("name") || "";

  // STRETCH-FOCUS. Preselected from the check-in where there is one, so
  // the common case stays ONE tap, not two. Computed on render rather
  // than latched, because the check-in can change between visits and a
  // stale preselection is worse than none.
  if (selectedTarget === null) selectedTarget = impliedTarget();
  // W6-8. "Picked from your check-in" only while it was.
  const implied = selectedTarget !== null && !targetTapped;

  const targetRow = `
      <p class="cs-focus-question" id="ys-target-q">What's this for today?</p>
      ${implied ? `<p class="text-sm text-muted" style="margin-bottom: var(--space-2);">
        Picked from your check-in. Change it if today is about something else.
      </p>` : ""}
      <div class="cs-target-grid" role="group" aria-labelledby="ys-target-q">
        ${TARGET_AREAS.map(t => `
          <button class="cs-target-card${t.id === selectedTarget ? " is-selected" : ""}"
                  data-target="${t.id}"
                  aria-pressed="${t.id === selectedTarget ? "true" : "false"}">
            ${_plan() ? `<span class="cs-focus-icon" aria-hidden="true">${lineIcon(_FOCUS_ICON)}</span>` : `<span class="cs-focus-icon" aria-hidden="true">${t.icon}</span>`}
            <span class="cs-focus-label">${t.label}</span>
          </button>
        `).join("")}
      </div>`;

  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ys-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ys-back-btn" aria-label="Exit">Exit</button>`}
        <h1 class="workout-header-title">Yoga &amp; Pilates</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">
          ${name ? name + ". " : ""}Two quick things and we'll begin.
        </p>
      </div>

      ${targetRow}

      <p class="cs-focus-question" id="ys-style-q">And what kind of practice?</p>
      <div class="cs-focus-grid" role="group" aria-labelledby="ys-style-q">
        ${FOCUS_TYPES.map(f => {
          // W3-19. Said on the card, before anybody chooses it.
          const none = _styleIsEmpty(f.id);
          return `
          <button class="cs-focus-card" data-focus="${f.id}"${none ? " disabled" : ""}
                  aria-label="${f.label}: ${none ? "nothing here fits what you've told me" : f.description}">
            ${_plan() ? `<span class="cs-focus-icon" aria-hidden="true">${lineIcon(_FOCUS_ICON)}</span>` : `<span class="cs-focus-icon" aria-hidden="true">${f.icon}</span>`}
            <span class="cs-focus-label">${f.label}</span>
            <span class="cs-focus-desc">${none ? "Nothing here fits what you\u2019ve told me" : f.description}</span>
          </button>`;
        }).join("")}
      </div>
    </div>
  `;
}

// ── Duration selector ─────────────────────────────────────────────────────────

// ── Session overview — all poses visible before starting ─────────────────────

function renderSessionOverview() {
  const focus = FOCUS_TYPES.find(f => f.id === selectedFocus);

  // P17. The shared filters can leave a style with nothing for somebody.
  if (sessionQueue.length === 0) {
    return `
    ${_plan() ? `<div class="view yoga-session-view is-plan">` : `<div class="view yoga-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ys-back-btn" aria-label="Back to duration">‹ Back</button>` : `<button class="btn btn-ghost" id="ys-back-btn" aria-label="Back to duration">\u2190 Back</button>`}
        <h1 class="workout-header-title">${focus?.label || "Yoga"}</h1>
      </div>
      <div class="card card-coach" role="status">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">Nothing in this style fits what you've told me &mdash; about the floor, your balance, your legs or your kit.</p>
        <p class="text-sm text-muted" style="margin-top: var(--space-2);">Choose another style, or go back to Mobility &amp; Conditioning for a session built from what does fit.</p>
      </div>
      <button class="btn btn-primary btn-large btn-full" id="ys-refocus-btn" style="margin-top: var(--space-6);">Choose another style</button>
    </div>`;
  }

  return `
    ${_plan() ? `<div class="view yoga-session-view is-plan">` : `<div class="view yoga-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ys-back-btn" aria-label="Back to duration">‹ Back</button>` : `<button class="btn btn-ghost" id="ys-back-btn" aria-label="Back to duration">
          \u2190 Back
        </button>`}
        <h1 class="workout-header-title">${focus?.label || "Yoga"} \u2014 ${_aboutMins(sessionQueue)}</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-4);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">${focus?.coachIntro || "Your session is ready."}</p>
        <p class="text-sm text-muted" style="margin-top: var(--space-2);">
          ${_aboutMins(sessionQueue)} · ${sessionQueue.length} poses. Work through them in order, or take your time with any that feel right to linger on.
        </p>
      </div>

      <div class="gym-exercises-list" role="list">
        ${sessionQueue.map((pose, i) => `
          <div class="card gym-exercise-card" role="listitem">
            <button class="gym-exercise-header" data-pose-index="${i}"
                    aria-expanded="false"
                    aria-controls="yoga-pose-detail-${i}"
                    aria-label="${pose.name}: hold ${pose.holdSeconds || 0}s">
              <div class="gym-exercise-header-left">
                <span class="core-overview-badge" aria-hidden="true">${focus?.label || "Yoga"}</span>
                <div class="gym-card-meta-row">
                  ${pose.holdSeconds > 0 ? `<span class="meta-tag">${pose.holdSeconds}s hold</span>` : ""}
                  ${pose.rest > 0 ? `<span class="meta-tag">rest ${pose.rest}s</span>` : ""}
                </div>
                <h3 class="gym-exercise-name">${pose.name}</h3>
              </div>
              <span class="gym-card-chevron" aria-hidden="true">\u25BC</span>
            </button>
            <div class="gym-exercise-detail" id="yoga-pose-detail-${i}" hidden>
              ${pose.description ? `<p class="exercise-cue">${pose.description}</p>` : ""}
              ${pose.cues?.length ? `<p class="exercise-cue">${pose.cues[0]}</p>` : ""}
              <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(pose.youtube || (pose.name + " yoga pose tutorial"))}"
                 target="_blank"
                 rel="noopener noreferrer"
                 class="youtube-link"
                 aria-label="Watch how to do ${pose.name} on YouTube (opens in new tab)">
                <span class="youtube-icon" aria-hidden="true">\u25B6\uFE0F</span>
                Watch how to do this
              </a>
            </div>
          </div>
        `).join("")}
      </div>

      <button class="btn btn-primary btn-large btn-full" id="ys-start-btn"
              style="margin-top: var(--space-6);">
        Let\u2019s go
      </button>
    </div>
  `;
}

/**
 * P24. One card per distinct session: when a style runs out of poses the
 * longer lengths build the same list, and two cards offering one session
 * under different names is the fault this replaces.
 */
/** W3-19. Nothing in this style fits, at any length offered. */
function _styleIsEmpty(focusId) {
  const longest = Math.max(...DURATIONS.map(d => d.mins));
  return buildSession(focusId, longest, selectedTarget).length === 0;
}

// W6-12 YOGA-LENGTH (v20). The poses that fit make a practice of about
// five to ten minutes, whatever length was asked: the 20, 30 and 45 cards
// all came to 3-7 minutes, two could read "About 4 min", and the finish
// stored 20 for a 5-minute practice. Now the practice is offered once,
// twice or three times through, each card saying the minutes it is.
const ROUNDS = [[1, "Once through"], [2, "Twice through"], [3, "Three times through"]];
function _offeredCards() {
  const longest = Math.max(...DURATIONS.map(d => d.mins));
  const base = _offered.base || (_offered.base = buildSession(selectedFocus, longest, selectedTarget));
  if (base.length === 0) return [];   // W3-19: never "0 poses"
  const out = [];
  for (const [rounds, words] of ROUNDS) {
    const poses = Array.from({ length: rounds }, () => base).flat();
    const mins = Math.max(1, Math.round(yogaSessionSeconds(poses) / 60));
    if (out.length && out[out.length - 1].d.mins >= mins) continue;
    _offered[mins] = poses;
    out.push({ d: { mins, rounds, words }, poses });
  }
  return out;
}

function renderDurationSelector() {
  const focus = FOCUS_TYPES.find(f => f.id === selectedFocus);
  const cards = _offeredCards();
  // W3-19. Reached with nothing in it (the target changed, say): said plainly.
  if (cards.length === 0) return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ys-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ys-back-btn" aria-label="Back">Back</button>`}
        <h1 class="workout-header-title">${focus?.label || "Yoga"}</h1>
      </div>
      <div class="card card-coach" role="status">
        <p class="coach-message-text">Nothing in this style fits what you've told me &mdash; about the floor, your balance, your legs or your kit.</p>
      </div>
      <button class="btn btn-primary btn-large btn-full" id="ys-refocus-btn" style="margin-top: var(--space-6);">Choose another style</button>
    </div>`;
  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ys-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ys-back-btn" aria-label="Back">Back</button>`}
        <h1 class="workout-header-title">${focus?.label || "Yoga"}</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">How long have you got? The practice is short, so the longer ones go through it again.</p>
      </div>

      <div class="cs-duration-grid" role="group" aria-label="Choose session duration">
        ${cards.map(({ d, poses }) => {
          const n = poses.length / d.rounds;
          return `
          <button class="cs-duration-card" data-mins="${d.mins}"
                  aria-label="${d.words}, ${_aboutMins(poses).toLowerCase()}, ${n} pose${n === 1 ? "" : "s"}">
            <span class="cs-duration-label">${_aboutMins(poses)}</span>
            <span class="cs-duration-count text-xs text-muted">
              ${d.words} · ${n} pose${n === 1 ? "" : "s"}
            </span>
          </button>`;
        }).join("")}
      </div>
    </div>
  `;
}

// ── Pose view ─────────────────────────────────────────────────────────────────

/**
 * STRETCH-WHY, 16 Sep 2026. Why THIS pose, in THIS session, today.
 *
 * Graeme: "What am I doing stretching for? Is there an area of the body
 * I'm doing stretching for? How does it connect to my arc?"
 *
 * 🔴 A LINE ON EVERY POSE IS THE WRONG ANSWER. If somebody picked "Back
 * and hips" and the next screen is Cat-Cow, saying it works the back is
 * forty renders of the obvious -- the exact mistake CARD-5 spent a week
 * undoing. So nothing is said where the answer is already on screen.
 *
 * STRETCH-FOCUS sorts rather than filters, so the poses that do NOT
 * match the chosen target are still in the session, further down. THOSE
 * are the ones with no stated reason, and they are precisely the ones
 * Graeme skipped: "I skipped some of the exercises that I thought
 * weren't doing that." Sorting moved his triage down the list. This
 * removes it.
 *
 * Three cases, in priority order, at most one line:
 *   1. a declared sore area this pose works -- the freshest real signal
 *   2. it does not match today's target, so say what it IS for
 *   3. it feeds the arc -- the connection he asked for, and the only
 *      place the arc is mentioned in a stretch session
 *
 * Silent when the pose matches the target and nothing else applies,
 * which is the common case and should stay wordless.
 *
 * EXPORTED FOR THE GATE, and that is a deliberate exception to keeping
 * helpers private. Both of this function's first-draft branches read
 * store fields that do not exist and would have returned nothing for
 * every user forever. A source-slice gate would have passed on both:
 * the code was present, well-commented and dead. verify-stretch-why
 * drives it with real store state instead, and it cannot do that
 * through renderPose() without a full session fixture.
 */
export function _poseWhy(pose) {
  const areas = Array.isArray(pose.affectsAreas) ? pose.affectsAreas : [];
  if (!areas.length) return "";

  // 1. Sore areas come first: what they told us this morning outranks
  //    what they chose a minute ago.
  // 🔴 soreAreaLoaded() IS THE ONLY CORRECT SOURCE, and the first draft
  // of this function did not use it. It read a store field called
  // soreAreas THAT DOES NOT EXIST, so this branch would have returned
  // nothing for every user forever -- a feature that looks built and is
  // dead. Ground-truthed against store.js before it shipped.
  //
  // It reads `conditions` and `conditionPainScores`, applies the >= 4
  // threshold, and resolves through AREA_ALIASES so a back flagged as
  // "lower-back" matches a pose tagged `spine`. Hand-rolling any of that
  // would have drifted from bodyCaution() the first time either changed.
  try {
    const hit = soreAreaLoaded(pose);
    if (hit) {
      // W5-14. The person's own word, as every door says it.
      const _w = (soreWord((store.get("conditionPainScores") || {})[hit]) || "A little").toLowerCase();
      return `You said your ${_areaWords(hit)} is ${_w === "a little" ? "a little sore" : _w} today. This one works it, so go by how it feels.`;
    }
  } catch { /* no check-in today */ }

  const target = TARGET_AREAS.find(t => t.id === selectedTarget);

  // 2. The leftovers. Say what it IS for, so a pose that is not today's
  //    priority is a choice rather than a puzzle.
  if (target && target.areas.length && !areas.some(a => target.areas.includes(a))) {
    return `Not ${target.label.toLowerCase()} — this one is for ${_areaWords(areas[0])}. Skip it if today is not the day.`;
  }

  // 3. The arc. Deliberately last: some days the arc is not what the day
  //    is about, which is why it is not the default target either.
  // The arc lives in store `arc` with strand IDS, resolved through
  // STRANDS from data/aims.js -- the same source today.js uses for "What
  // it's made of". The first draft read activeProgramme.strands as
  // objects; activeProgramme has no strands at all, so this branch was
  // dead too. BOTH dead branches were found by checking the store rather
  // than by a gate, which is why the gate for this drives them with real
  // fixtures instead of reading the source.
  try {
    const arc = store.get("arc") || {};
    const ids = Array.isArray(arc.strands) ? arc.strands : [];
    const feeds = ids
      .map(id => STRANDS[id])
      .find(s => s && Array.isArray(s.zones) && s.zones.some(z => _zoneTouches(z, areas)));
    if (feeds && feeds.label) {
      return `This one also feeds ${feeds.label.toLowerCase()}.`;
    }
  } catch { /* no arc */ }

  return "";
}

/**
 * Strand zones are coarse ("hips", "calves-ankles"); affectsAreas are
 * fine ("hip-flexor", "piriformis", "ankle-foot"). A substring match
 * either way connects them without a second alias table to keep in step
 * with the one in session-rationale.js.
 */
function _zoneTouches(zone, areas) {
  const z = String(zone || "");
  return areas.some(a => a === z || a.includes(z) || z.includes(a));
}

/** "lower back", "hip flexor" -- ids are hyphenated, people are not. */
function _areaWords(id) {
  return String(id || "").replace(/-/g, " ");
}

function renderPose() {
  if (currentIndex >= sessionQueue.length) {
    finaliseSession();
    return renderDone();
  }

  const pose     = sessionQueue[currentIndex];

  // GM-1. Chosen once per render so the card does not shuffle on a timer
  // tick. Yoga is the natural home for these -- it is already the frame,
  // and a pose held still is exactly the plank case.
  const gmSessionCount  = (store.get("activityLog") || []).length;
  const groundingMoment = selectMoment(pose, gmSessionCount);
  const total    = sessionQueue.length;
  const progress = Math.round((currentIndex / total) * 100);
  const isLast   = currentIndex >= total - 1;
  const hasTimer = pose.holdSeconds > 0;
  const focus    = FOCUS_TYPES.find(f => f.id === selectedFocus);

  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-exit" id="ys-exit-btn" aria-label="Exit session">Exit</button>` : `<button class="btn btn-ghost" id="ys-exit-btn" aria-label="Exit session">Exit</button>`}
        <div class="workout-progress-info" aria-label="Pose ${currentIndex + 1} of ${total}">
          <span>${currentIndex + 1} of ${total}</span>
        </div>
      </div>

      <div class="workout-progress-bar" role="progressbar"
           aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"
           aria-label="Session progress ${progress}%">
        <div class="workout-progress-fill" style="width: ${progress}%"></div>
      </div>

      <div class="card exercise-card">
        <div class="exercise-role-badge main" aria-hidden="true">
          ${focus?.icon || ""} ${focus?.label || "Yoga"}
        </div>

        <h1 class="exercise-name">${pose.name}</h1>

        ${(() => { const w = _poseWhy(pose);
                   return w ? `<p class="ys-pose-why" role="note">${w}</p>` : ""; })()}

        <div class="exercise-meta">
          ${hasTimer ? `<span class="meta-tag">${pose.holdSeconds}s hold</span>` : `<span class="meta-tag">Flowing</span>`}
          ${pose.rest > 0 ? `<span class="meta-tag">${pose.rest}s rest</span>` : ""}
        </div>

        ${hasTimer ? `
          <div class="exercise-target">
            <div class="timer-display">
              <div class="timer-circle">
                <span class="timer-value" id="ys-timer-display">
                  ${formatTime(timeRemaining || pose.holdSeconds)}
                </span>
                <span class="timer-label">Hold</span>
              </div>
            </div>
          </div>
          <div id="hv-slot">${renderHoldVoice("y" + currentIndex)}</div>
        ` : ""}

        <p class="exercise-description">${pose.description}</p>

        ${pose.cues?.length ? `
          <ul class="exercise-cues" aria-label="Coaching cues">
            ${pose.cues.map(cue => `<li>${cue}</li>`).join("")}
          </ul>
        ` : ""}

        <!-- YOGA-1. watchOut exists on 19 of 19 of these poses in the
             database, from CON-3's Exercise Entry Standard, and reached
             none of them here because this file carried its own copy of
             the pose. Same treatment as every other session view. -->
        ${pose.watchOut ? `
          <p class="exercise-watchout" role="note">${pose.watchOut}</p>
        ` : ""}

        <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(pose.youtube || (pose.name + " yoga pose tutorial"))}"
           target="_blank"
           rel="noopener noreferrer"
           class="youtube-link"
           aria-label="Watch how to do ${pose.name} on YouTube (opens in new tab)">
          <span class="youtube-icon" aria-hidden="true">\u25B6\uFE0F</span>
          Watch how to do this
        </a>

        <!-- LOG-2. Note and duration only ("gentle" mode). A pose is not a
             set: reps and levels would import the frame this practice
             exists outside of. What is worth writing down is how long you
             held it and what you noticed. -->
        ${groundingMoment ? `
          <aside class="gmoment" aria-label="Something to notice">
            <p class="gmoment__text">${groundingMoment.text}</p>
            <button class="gmoment__dismiss" id="gmoment-dismiss"
                    aria-label="Do not show this one again">Not for me</button>
          </aside>
        ` : ""}

        ${renderLogBlock(pose, `ys-log-${currentIndex}`, "gentle")}
      </div>

      <div class="workout-actions">
        ${hasTimer ? `
          <button class="btn btn-large btn-full ${timerRunning ? "btn-secondary" : "btn-accent"}"
                  id="ys-timer-btn"
                  aria-label="${timerRunning ? "Pause hold timer" : "Start hold timer"}">
            ${timerRunning ? "Pause" : (timeRemaining > 0 && timeRemaining < pose.holdSeconds ? "Resume" : "Start hold")}
          </button>
        ` : ""}

        <button class="btn btn-primary btn-large btn-full" id="ys-next-btn"
                style="${hasTimer ? "margin-top: var(--space-2);" : ""}">
          ${isLast ? "Finish practice" : "Done — Next pose"}
        </button>
        <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-small" id="ys-skip-btn">Skip</button>
      </div>
    </div>
  `;
}

// ── Rest card ─────────────────────────────────────────────────────────────────

function renderRest() {
  const nextPose = sessionQueue[currentIndex];
  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-exit" id="ys-exit-btn" aria-label="Exit">Exit</button>` : `<button class="btn btn-ghost" id="ys-exit-btn" aria-label="Exit">Exit</button>`}
        <h1 class="workout-header-title">Rest</h1>
      </div>

      <div class="card" style="margin-top: var(--space-6); text-align: center; padding: var(--space-8);">
        <div class="timer-display" style="justify-content: center; margin-bottom: var(--space-4);">
          <div class="timer-circle">
            <span class="timer-value" id="ys-rest-display">${formatTime(restRemaining)}</span>
            <span class="timer-label">Rest</span>
          </div>
        </div>
        <p class="text-secondary">
          ${nextPose ? `Up next: ${nextPose.name}` : "Last pose coming up"}
        </p>
      </div>

      <button class="btn btn-primary btn-full" id="ys-rest-skip-btn"
              style="margin-top: var(--space-4);">
        Skip rest
      </button>
    </div>
  `;
}

// ── Done ──────────────────────────────────────────────────────────────────────

function renderDone() {
  const name    = store.get("name") || "";
  const focus   = FOCUS_TYPES.find(f => f.id === selectedFocus);
  const doneMsg = {
    flexibility: "Your body has more range than it did when you started. Consistent practice is how that compounds.",
    strength:    "Yoga strength is quiet strength. You have built something real today.",
    balance:     "Balance is a skill and skills improve with practice. You just practised.",
    recovery:    "You gave yourself some space today.",
    mindful:     "You moved and you noticed. That combination is rare and valuable.",
    pilates:     "Controlled movement. Precise effort. That is what you just did."
  };

  return `
    <div class="view core-session-view${_plan() ? " is-plan" : ""}"${_plan() ? "" : ` style="text-align: center;"`}>
      <div class="card card-coach" style="margin-top: var(--space-8);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <div>
          ${_plan() ? `<h1 tabindex="-1">Practice done.</h1>` : `<h2 style="color: var(--color-primary); margin-bottom: var(--space-2);">
            Practice done.
          </h2>`}
          <p class="coach-message-text">
            ${name ? name + " \u2014 " : ""}${doneMsg[selectedFocus] || "Well done."}
          </p>
        </div>
      </div>


      <div style="display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-6);">
        <button class="btn btn-primary btn-full" id="ys-reflect-btn">
          How did that feel?
        </button>
        <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-full" id="ys-home-btn">
          ${_plan() ? "Done" : "Back to today"}
        </button>
      </div>
    </div>
  `;
}

// ── Timer helpers ─────────────────────────────────────────────────────────────

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function startHoldTimer(holdSecs) {
  if (timerInterval) stopClock(timerInterval);
  if (!timeRemaining) timeRemaining = holdSecs;
  timerRunning = true;
  timerInterval = runClock(timeRemaining, -1, left => {
    timeRemaining = left;
    const el = document.getElementById("ys-timer-display");
    if (el) el.textContent = formatTime(timeRemaining);
    if (timeRemaining <= 0) {
      stopClock(timerInterval);
      timerInterval = null;
      timerRunning  = false;
      if ("vibrate" in navigator) navigator.vibrate([200, 100, 200]);
      const btn = document.getElementById("ys-timer-btn");
      if (btn) { btn.textContent = "Hold complete"; btn.disabled = true; }
    }
  });
}

function pauseHoldTimer() {
  if (timerInterval) { stopClock(timerInterval); timerInterval = null; }
  timerRunning = false;
}

function startRestTimer(seconds, onComplete) {
  restRemaining = seconds;
  if (restInterval) stopClock(restInterval);
  restInterval = runClock(restRemaining, -1, left => {
    restRemaining = left;
    const el = document.getElementById("ys-rest-display");
    if (el) el.textContent = formatTime(restRemaining);
    if (restRemaining <= 0) {
      stopClock(restInterval);
      restInterval = null;
      if ("vibrate" in navigator) navigator.vibrate([100, 50, 100]);
      onComplete();
    }
  });
}

// ── Session flow ──────────────────────────────────────────────────────────────

function advancePose() {
  stopHoldVoice();   // P-28
  const pose = sessionQueue[currentIndex];
  currentIndex++;
  scrollToTop();   // SCROLL-1: a new card starts at the top
  timeRemaining = 0;
  timerRunning  = false;
  if (timerInterval) { stopClock(timerInterval); timerInterval = null; }

  if (currentIndex >= sessionQueue.length) {
    finaliseSession();
    return;
  }

  // DURATION-STR, 06 Sep 2026. Was `pose.rest > 0`, and 99 of 551
  // library entries carried rest as TEXT ("60s", "90s active").
  // `"60s" > 0` is false, so the rest timer silently never started --
  // no countdown, no prompt, straight on. The data is numeric now;
  // this coerces as well, so a future non-numeric value means NO
  // TIMER rather than a throw part-way through somebody's session.
  const _rest = Number(pose.rest);
  if (Number.isFinite(_rest) && _rest > 0) {
    phase         = "rest";
    restRemaining = _rest;
    rerender();
    startRestTimer(_rest, () => { phase = "session"; rerender(); });
  } else {
    phase = "session";
    rerender();
  }
}

/**
 * v3 (S4-B3-3) — REWRITTEN. Was: took currentActivityEntry (already sitting
 * in activityLog thanks to coach-reflection.js's old phantom pre-write),
 * mutated it, and appended it to activityLog as a NEW element — producing
 * two permanent entries for every single completed yoga session,
 * confirmed on-device. Now: currentActivityEntry is pending-only data
 * (coach-reflection.js v5 no longer pre-writes it). This function builds
 * the completion fields and calls the shared store.logActivity(), which
 * creates exactly one entry. currentActivityEntry is re-set to the
 * logActivity() result so reflect.js can find and update this same entry
 * by id if the user taps "How did that feel?" afterward.
 */
function finaliseSession() {

  // SAVE-HANDOFF, 16 Sep 2026. Hand the finished session to reflect.js
  // instead of carrying a private save block. This view assembles its
  // own queue, so generatedSession never described it -- which is why it
  // kept its own implementation and why verify-save-all 5.2 pinned that
  // as a named exception. The exception ends here.
  store.set("lastFinishedSession", {
    at: new Date().toISOString(),
    session: {
      id:           "yoga",
      sessionType:  "yoga",
      title:        [FOCUS_TYPES.find(f => f.id === selectedFocus)?.label || "Yoga",
                     TARGET_AREAS.find(t => t.id === selectedTarget && t.id !== "all")?.label.toLowerCase()]
                    .filter(Boolean).join(" \u2014 "),
      durationMins: selectedMins,
      exercises:    sessionQueue
    }
  });

  // 30 Jul 2026 (Core Session investigation follow-up, logged 30 Jul, fixed
  // same session on request): same id-reuse bug found in core-session.js
  // exists here. Unlike core-session, yoga's `pending` IS sometimes
  // legitimate — reachable via intention.js, which sets a fresh entry
  // (sessionStart/energyBefore/duration/id) before navigating here. But
  // yoga-session.js is ALSO reachable directly from library.js's "Yoga /
  // Pilates" card (navigateToSession(), no intention.js visit), in which
  // case `pending` is whatever THIS file's own previous completion wrote
  // back below — stale. Distinguishing signal: intention.js's entry never
  // sets `status`; every logActivity()-written entry always has one. So a
  // pending entry carrying `status` is a stale leftover, not genuine
  // upstream data — discard it entirely rather than spread it (which
  // would reuse its id and other now-irrelevant fields).
  // P25. Only a genuinely pending entry (store.pendingActivityEntry):
  // judging by status alone let the coach's player's entry through.
  const pending     = store.pendingActivityEntry();
  const nowIso      = new Date().toISOString();

  const activityEntry = store.logActivity({
    ...(pending || { type: "yoga", source: "self-directed" }),
    type:         "yoga",
    sessionType:  "yoga",
    sessionEnd:   nowIso,
    completedAt:  nowIso,
    status:       "completed",
    durationMins: elapsedMins(),
    // CONT-3. Poses never became familiar, for the same reason as
    // core-session: a count was logged, never the ids.
    exerciseIds:  sessionQueue.slice(0, currentIndex).map(p => p.id).filter(Boolean),
  });

  if (activityEntry) {
    store.set("currentActivityEntry", activityEntry);
  }

  phase = "done";
  rerender();
}

function resetSession() {
  dismountSessionGuard();
  sessionStartTime = null;
  if (timerInterval) { stopClock(timerInterval); timerInterval = null; }
  if (restInterval)  { stopClock(restInterval);  restInterval  = null; }
  phase         = "focus";
  selectedFocus = null;
  selectedMins  = null;
  selectedTarget = null;   // W6-8: from the next visit's check-in, as STRETCH-FOCUS says
  targetTapped   = false;
  sessionQueue  = [];
  currentIndex  = 0;
  timeRemaining = 0;
  timerRunning  = false;
  restRemaining = 0;
}

// ── Exit confirmation overlay ──────────────────────────────────────────────
// Shown when user taps Exit during an active session.
// Replaces browser confirm() with a coach-voiced in-app card.

function showExitConfirm() {
  // Pause any running timer

  const overlay = document.createElement("div");
  overlay.className = "session-exit-overlay";
  overlay.id        = "session-exit-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Exit session confirmation");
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
        <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-full" id="exit-confirm-leave"
                aria-label="Exit and save progress so far">
          Exit and save progress
        </button>
        <!-- EXIT-1, 12 Aug 2026. Graeme, device pass part 4: "I started
             quite a few to see if it was those. When I exited it asked me
             to save. I need to be able to exit and not save. That's why my
             sessions have shot up, but I haven't done any."

             The shared session-guard.js has had this third option since
             21 May. NINE views each built their own two-button dialog
             instead and none of them included it, so opening a session to
             look at it and backing out ALWAYS wrote a partial entry.
             Graeme's own count reached 7 of 3 from sessions he never did.

             Deliberately the smallest visual weight of the three -- the
             option is available, not encouraged -- matching
             .sg-exit-discard's existing treatment rather than inventing
             one. -->
        <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-full session-exit-discard" id="exit-confirm-discard"
                aria-label="Exit without saving this session">
          Exit without saving
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Stay — remove overlay and resume
  document.getElementById("exit-confirm-stay").addEventListener("click", () => {
    overlay.remove();
  });

  // Leave — save partial entry and navigate to reflect
  document.getElementById("exit-confirm-leave").addEventListener("click", () => {
    overlay.remove();
    savePartialSession();
    resetSession();
    router.navigate("reflect");
  });

  // EXIT-1. Discard: leave WITHOUT writing a partial entry. The whole
  // point is that opening a session to look at it must not record one.
  document.getElementById("exit-confirm-discard")?.addEventListener("click", () => {
    overlay.remove();
    dismountSessionGuard();
    resetSession();
    // EXIT-LOOP, 16 Sep 2026. Record the DECLINE, not just the exit.
    // Home re-routes to the proposal for ten minutes after one is
    // accepted so an interrupted session can be resumed; without this
    // it re-routed people who had just said no, and navigating to Today
    // was undone the instant it happened.
    store.set("declinedProposalAt", new Date().toISOString());
    router.navigate("today");
  });
}

/**
 * v3 (S4-B3-3) — REWRITTEN, same root cause and same fix pattern as
 * finaliseSession() above. Also noted, not fixed: this function
 * previously referenced an undeclared variable `elapsed` for
 * durationMins. This file has no running elapsed-time tracker (only
 * per-pose hold timers) — durationMins is left explicitly null with a
 * comment rather than fabricated. A real elapsed-time tracker would be
 * a separate, larger addition for a future session.
 *
 * 30 Jul 2026 — same stale-pending id-reuse fix as finaliseSession()
 * above; see that function's comment for full reasoning.
 */
function savePartialSession() {
  // P25. Only a genuinely pending entry (store.pendingActivityEntry):
  // judging by status alone let the coach's player's entry through.
  const pending     = store.pendingActivityEntry();
  const nowIso      = new Date().toISOString();

  const activityEntry = store.logActivity({
    ...(pending || { type: "yoga", source: "self-directed" }),
    type:         "yoga",
    sessionType:  "yoga",
    sessionEnd:   nowIso,
    completedAt:  nowIso,
    status:       "partial",
    // 11 Aug 2026 (WOW-1): a real session clock now exists in this file,
    // so a partial exit reports genuine elapsed time instead of null.
    durationMins: elapsedMins(),
  });

  if (activityEntry) {
    store.set("currentActivityEntry", activityEntry);
  }
}


function rerender() {
  const main = document.getElementById("main-content");
  if (main) { main.innerHTML = render(); onMount(); }
}

// ── Mount ─────────────────────────────────────────────────────────────────────

export function onMount() {
  if (phase === "focus" && badDayIds().length) {
    wireBadDayDoor(document.getElementById("main-content") || document, resetSession);
    return;
  }
  mountSessionGuard({
    isActive: () => phase === "session" || phase === "rest",
    label:    "yoga session",
    onExit:   () => { savePartialSession(); resetSession(); router.navigate("reflect"); }
  });
  // SAFETY-GATE. Early return -- with the gate up there is no pose, log
  // block or timer on screen for anything below to bind to.
  if (phase === "session" && currentIndex === 0 && isGateDue()) {
    attachSafetyGate(document.getElementById("app") || document, {
      surface: "yoga-session",
      onAcknowledge: () => router.navigate("yoga-session"),
      onLeave:       () => router.navigate("today"),
    });
    return;
  }

  // LOG-2. Re-wired per render; attachLogEvents() guards double-binding.
  if (phase === "session" && sessionQueue[currentIndex]) {
    attachLogEvents(sessionQueue[currentIndex], `ys-log-${currentIndex}`);

    // GM-1. Recorded on mount, not at render, so one that was built but
    // never reached the screen is not counted as seen.
    const gmEl = document.querySelector(".gmoment");
    if (gmEl) {
      const sc = (store.get("activityLog") || []).length;
      const m  = selectMoment(sessionQueue[currentIndex], sc);
      if (m) recordMomentShown(m, sc);
      document.getElementById("gmoment-dismiss")?.addEventListener("click", () => {
        if (m) dismissMoment(m.id);
        gmEl.remove();
      });
    }
  }

  document.getElementById("ys-back-btn")?.addEventListener("click", () => {
    if (phase === "focus")    { resetSession(); router.navigate("today"); }
    else if (phase === "duration") { phase = "focus";    rerender(); }
    else if (phase === "overview") { phase = "duration"; rerender(); }
  });

  // P17. Nothing fits: back to the style choice.
  document.getElementById("ys-refocus-btn")?.addEventListener("click", () => {
    phase = "focus"; sessionQueue = []; rerender();
  });

  document.getElementById("ys-exit-btn")?.addEventListener("click", () => {
    showExitConfirm();
  });

  // STRETCH-FOCUS. The target row selects in place and does NOT advance
  // the phase -- it is a choice on the same screen as the style cards,
  // not a step in front of them. Advancing here would turn one screen
  // into two and add the friction this was meant to remove.
  document.querySelectorAll(".cs-target-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedTarget = btn.dataset.target;
      targetTapped = true;
      rerender();
      // Focus returns to the pressed control, or a rerender drops the
      // keyboard user back at the top of the page mid-choice.
      document.querySelector(`.cs-target-card[data-target="${selectedTarget}"]`)?.focus();
    });
  });

  document.querySelectorAll(".cs-focus-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedFocus = btn.dataset.focus;
      // A style tap with no target chosen means "all over" -- an
      // unanswered optional question is an answer, not a blocker. The
      // person is trying to start a stretch session, not fill a form.
      if (selectedTarget === null) selectedTarget = "all";
      _offered = {};   // P24: built fresh for this style and target
      phase = "duration";
      rerender();
    });
  });

  // Overview: expand pose cards
  document.querySelectorAll(".gym-exercise-header[data-pose-index]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx    = btn.dataset.poseIndex;
      const detail = document.getElementById(`yoga-pose-detail-${idx}`);
      if (!detail) return;
      const isOpen = !detail.hidden;
      detail.hidden = isOpen;
      btn.setAttribute("aria-expanded", !isOpen);
      const chevron = btn.querySelector(".gym-card-chevron");
      if (chevron) chevron.style.transform = isOpen ? "" : "rotate(180deg)";
    });
  });

  // Overview: start session
  document.getElementById("ys-start-btn")?.addEventListener("click", () => {
    sessionStartTime = Date.now();
    phase = "session";
    rerender();
  });

  document.querySelectorAll(".cs-duration-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedMins = parseInt(btn.dataset.mins);
      // P24. Exactly the session the card described; W6-12: its minutes
      // are the card's, so the finish stores what was offered.
      sessionQueue = _offered[selectedMins] || buildSession(selectedFocus, selectedMins, selectedTarget);
      currentIndex = 0;
      timeRemaining = 0;
      resetHoldVoice();   // P-28: a new practice
      phase = "overview";
      rerender();
    });
  });

  document.getElementById("ys-timer-btn")?.addEventListener("click", () => {
    const pose = sessionQueue[currentIndex];
    if (!timerRunning) {
      startHoldTimer(pose?.holdSeconds || 30);
      // P-28. The hold's line starts with the timer (voice on only).
      if (pose) { startHoldVoice({ category: "mobility", ...pose }, pose.holdSeconds || 30, "y" + currentIndex);   // a held pose is a stretch, unless it says otherwise
      const slot = document.getElementById("hv-slot"); if (slot) { slot.innerHTML = renderHoldVoice("y" + currentIndex); wireHoldVoice(slot); } }
    }
    else pauseHoldTimer();
    const btn = document.getElementById("ys-timer-btn");
    if (btn) {
      btn.textContent = timerRunning ? "Pause" : "Resume";
      btn.setAttribute("aria-label", timerRunning ? "Pause hold timer" : "Resume hold timer");
    }
  });

  document.getElementById("ys-next-btn")?.addEventListener("click", () => {
    if (timerInterval) { stopClock(timerInterval); timerInterval = null; }
    timerRunning = false;
    advancePose();
  });

  document.getElementById("ys-skip-btn")?.addEventListener("click", () => {
    stopHoldVoice();   // P-28
    if (timerInterval) { stopClock(timerInterval); timerInterval = null; }
    timerRunning  = false;
    timeRemaining = 0;
    currentIndex++;
  scrollToTop();   // SCROLL-1: a new card starts at the top
    if (currentIndex >= sessionQueue.length) { finaliseSession(); rerender(); }
    else { phase = "session"; rerender(); }
  });

  document.getElementById("ys-rest-skip-btn")?.addEventListener("click", () => {
    if (restInterval) { stopClock(restInterval); restInterval = null; }
    phase = "session";
    rerender();
  });

  document.getElementById("ys-reflect-btn")?.addEventListener("click", () => { resetSession(); router.navigate("reflect"); });
  document.getElementById("ys-home-btn")?.addEventListener("click", () => { resetSession(); router.navigate("today"); });
}
