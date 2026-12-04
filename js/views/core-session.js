/**
 * core-session.js - Guided Core Session
 *
 * 04 Dec 2026 v23
 *
 * v23 - N0 TIMER-CLOCK. The hold and rest countdowns keep true time, in
 *   the background too (session-clock.js): each keeps the moment it ends,
 *   and each tick (or coming back to the app) only redraws from it.
 *
 * 31 Oct 2026 v22
 *
 * v22 - P-13 rooms (Graeme, 31 Oct: Core and Yoga now). On the Plan only,
 *   the one look (Session 9): the heading 24 px at the left; "‹ Back" before
 *   a session (the first screen said Exit) and Exit during it, with no house
 *   beside either; a line icon on each tile in place of its emoji; Skip and
 *   the exit card's buttons drawn as buttons; the done screen's heading is
 *   the page heading at the left, and its last button says Done (it said
 *   "Back to today"; it still goes there). Free unchanged.
 *
 * 18 Oct 2026 v21
 *
 * v21 - OLD-CREDITS-TIDY (Graeme, 18 Oct: "You do those things"). The
 *   older per-session credit count is no longer written (totalCredits,
 *   lastWorkoutCredits, lastWorkoutName, an entry's creditsEarned): nothing
 *   read it since August. The social action credits (community.credits,
 *   store.logActivity) are unchanged. As it was: BNH-Files
 *   Archive/DEVICE-662/OLD-CREDITS-TIDY.
 *
 * 04 Oct 2026 v20
 *
 * v20 - W6-2. Before a core session starts a Bad day asks first (Library
 *   Core went straight in). The exit card offers to save or not, with no
 *   won't be saved line.
 *
 * 02 Oct 2026 v19
 *
 * v19 - W5-12. The finish says the minutes done (from the session clock),
 *   not the minutes chosen ("20 minutes" after one).
 *
 * 02 Oct 2026 v18
 *
 * v18 - W4-9 SORE-WORDS. Sore-area tests from data/conditions.js (isSore,
 *   isAcute); below the acute line the note is soreLine(): the person's own
 *   word and the moves left out, named.
 *
 * 30 Sep 2026 v17
 *
 * v17 - W3-20 (and W3-9's note). Below the acute level the sore-area lines
 *   claimed changes ("I've kept hip extension loading light", "I've
 *   adjusted the session away from...") that the filter does not make; they
 *   say what is true. And the "+N credits earned" line is gone: a count
 *   nothing uses, beside a Community page that counts one credit per
 *   session (two on the Plan).
 *
 * v16 - P17, MOBILITY DOOR (persona finding W2-12). Mobility & Conditioning's
 *   "Start a Mobility Session" no longer opens this view. And the pool
 *   now passes the builder's personFilter() -- equipment, floor, balance,
 *   seated, legs, impact, partner, "not again" -- which it never read: a
 *   foam roller for somebody with no kit, Plank and Dead Bug for somebody
 *   who cannot get to the floor. When nothing in a focus fits, it says
 *   so and offers another focus, rather than starting an empty session.
 *   "Everything here is gentle and safe" (lower back note) now says only
 *   what it did: "Everything here is gentle."
 *
 *
 * v15 - P0, SCOPE-MINOR. The "Rehab — Safe for back pain, post-injury" focus is "Gentle — for days when everything feels sensitive".
 *
 * 08 Sep 2026 v14
 *
 * v14 - A11Y-HEADER. The .workout-header-title span is an h1. It was a
 *   span in 11 views and a heading in none, while the rest of the app
 *   uses 48 h1 and 67 h2 -- the screen's title, styled and read as one,
 *   existing in presentation only. WCAG 2.2 AA 1.3.1. Nothing moves:
 *   session-shared.css v8 adds margin:0, which an h1 needs and a span
 *   does not.
 *
 * 31 Aug 2026 v13
 *
 * v13 - CARD-3. Three pages.
 *
 *   VERSION NUMBERING, CORRECTED IN PLACE. This file carried two
 *   histories. The chain below ran to v12 on 15 Aug; CARD-1 and CARD-2
 *   were then written in as "29 Aug v9" and "31 Aug v10", reusing numbers
 *   that already existed. Those two blocks are left where they are rather
 *   than renumbered -- rewriting a deployed file's history risks fresh
 *   errors for no functional gain -- but the next number is 13, not 11,
 *   and this note is the correction. Graeme's call, 31 Aug.
 *
 *   WHAT MOVED. DECIDE: last time from the card, and nothing else new.
 *   DO: the card's hazards and instructions, the description, the video,
 *   then the hold timer. NOTE: the log block, then feedback last -- v10
 *   had feedback above the log block, which is the wrong way round.
 *
 *   THE PREVIEW LIST keeps rendering the card and no longer passes
 *   `running: false`. The card stopped reading that flag in v3, because
 *   the page is now stated outright by the caller and there is nothing to
 *   infer. Preview cards render on DECIDE, which is what a list of things
 *   you have not done yet should show.
 *
 *   "Hold" IS CORRECT HERE and is deliberately left alone. This view
 *   times ex.holdSeconds directly, and in a curated core session that is
 *   a genuine hold. The label was only ever wrong where `duration` was
 *   standing in for a rep budget, which is the other three views. TIME-2
 *   covers the general case.
 *
 *   Ids unchanged: cs-timer-btn, cs-next-btn, cs-skip-btn, cs-back-btn,
 *   cs-start-btn, cs-exit-btn. New: cs-begin-btn, cs-done-btn.
 *
 * 15 Aug 2026 v12
 *
 * v12 - ASSESS-1 step 2, plus DECL-1. The baseline is asked at the end
 *   of a first session, about the movements just done. And the
 *   pendingSkipOffer declaration, lost since W2-7, is restored -- Skip
 *   was throwing a ReferenceError in production.
 *
 * 15 Aug 2026 v11
 *
 * v11 - PACE-1. A third exercise activity in one day gets a warm
 *   check-in on the done screen. Never blocks a fourth. Matrix decision
 *   4a, agreed 05 Jul.
 *
 * 15 Aug 2026 v10
 *
 * v10 - DELIGHT-1. The done screen was identical for session one and
 *   session fifty. A first session is now recognised as a first, using
 *   the territory the person named at onboarding. Fires once, ever, and
 *   never mentions the next one.
 *
 * 14 Aug 2026 v9
 *
 * v9 - W2-7. Skipping an exercise now offers "less often" or "not again",
 *   AFTER the skip, never before -- a skip is not a complaint and most
 *   are "not today". This is the in-session flow the skip/dislike spec
 *   left as future work; exercisePreferences has had no writer outside
 *   gym-programme.js since 04 Aug.
 *
 * 11 Aug 2026 v8
 *
 * 29 Aug 2026 v9
 *
 * 31 Aug 2026 v10
 *
 * v10 - CARD-2. Three-layer card in the working view. YouTube into
 *   During, feedback and the log block into After. `running` now reflects
 *   real timer state rather than a hardcoded false. The preview list
 *   keeps running:false, which is correct there -- it genuinely is before
 *   the start.
 *
 * v9 - CARD-1. Working view AND the pre-session preview list move to
 *   the shared renderer. Two renderers in one file is the drift the
 *   shared card exists to prevent; the preview is simply `running: false`. bodyCaution
 *   and watchOut both sat below the feedback control; both now precede
 *   the explanatory text. The `cs-why-details` <details> is replaced by
 *   the shared disclosure so every card behaves the same way.
 *
 *   ex.description keeps its own paragraph above the card -- it is
 *   core-session's own framing, not part of the shared card.
 *
 * v8 - CON-3b. Renders watchOut ("What to watch for") and load ("How
 *   heavy") on the active exercise card, matching gym-programme.js v8
 *   and workout.js v9. Deliberately NOT added to the preview list
 *   (renderSessionPreview) - that screen is a scannable overview
 *   before starting, and watch-outs belong at the point of doing, not
 *   stacked twelve-deep in a list someone reads while deciding.
 *
 * 11 Aug 2026 v7
 *
 * v7 — WOW-1 (PT-3, Persona Tracing Wave 1). Added a session-level
 *   clock (sessionStartTime + elapsedMins()) and wired it into every
 *   activityLog write. This view previously reported no duration at all,
 *   so progress.js:138 summed the person's real sessions as 0 minutes —
 *   the app telling someone who showed up that they hadn't. Set once at
 *   genuine session start, cleared on reset/cleanup. Floor of 1 minute so
 *   a real completion never reports zero.
 *
 * 10 Aug 2026 v6
 *
 * CHANGELOG
 * 10 Aug 2026 v6 — Added missing instructions/coaching/youtube sections
 *   (exercise-detail consistency audit, Graeme's direct request). This
 *   file already showed description/cues/why for its fixed 23-exercise
 *   pool (confirmed safe — every exercise it can select genuinely has
 *   these fields, no "undefined" risk), but instructions and coaching
 *   were never rendered despite 100% data coverage, and no video link
 *   existed at all. Also fixed a second silent field-name bug in the
 *   pre-session overview list: exercise.cue (singular, never existed
 *   anywhere) should have been exercise.cues (plural array) — same
 *   class of bug as gym-programme.js's, found in the same pass.
 *
 * 04 Aug 2026 v5 — Phase B, Home Nav & Conditions Redesign (blueprint
 *   alongside_blueprint_home-navigation-conditions_04aug2026_v1.md).
 *   Removed the private, duplicated EXERCISE_POOLS (23 exercise objects,
 *   fully forked from the shared exercise database) — replaced with
 *   EXERCISE_POOL_IDS, a lightweight id-reference map resolved against
 *   the shared EXERCISES array (js/data/exercises/index.js) in
 *   buildSession(). All 23 exercises confirmed to already exist in the
 *   shared database; the sets/reps/holdSeconds/rest/cues/description
 *   fields this file's renderer needs were migrated onto those shared
 *   records, additively — no existing shared field changed. Two
 *   genuine id-collision bugs found and fixed in the process: the
 *   "stability" pool's classic two-limb Dead Bug and Bird Dog were
 *   incorrectly sharing ids with a different, gentler rehab-pool
 *   variant of each — both existed as genuinely distinct shared
 *   records under different ids ("dead-bug"/"bird-dog" vs
 *   "dead-bug-progression-1"/"bird-dog-rehab"), now correctly resolved.
 *   buildSession() also rewritten: the private duplicated severity
 *   threshold (pain >= 4 subacute — the pre-Phase-A value, never
 *   updated) replaced with conditions.js's canonical
 *   getActiveConditionIds()/filterByConditions(), same functions
 *   workoutGenerator.js already uses. Selection changed from always
 *   the first N items of a fixed-order array to a shuffle before
 *   slicing — the "not searchable, not shuffled" gap the original
 *   redesign spec flagged. Caution-tier exercises folded into the
 *   available pool rather than excluded (no caution-badge UI built
 *   this pass — logged as a reasonable future addition, not required
 *   for consolidation). Flagged, not silently resolved: shared
 *   "dead-bug"/"bird-dog" records' contraindications differ from what
 *   this file previously excluded them for — real content-accuracy
 *   question for Graeme, left as the shared data's existing values
 *   per single-source-of-truth. End-to-end smoke-tested (Node, all 23
 *   ids resolve with full field set; contraindication filtering
 *   verified against a real condition/pain-score pair) before commit.
 *
 * 30 Jul 2026 v4 — Core Session `currentActivityEntry` data-integrity
 *   investigation. Diagnosis: no route into this file ever set a genuine
 *   pending currentActivityEntry upstream (core-session isn't reachable
 *   via intention.js's ACTIVITIES list at all) — completions were never
 *   silently failing, logActivity()'s fallback always fired with real
 *   type/completedAt/status/exercisesCount/creditsEarned. But finaliseSession()
 *   and savePartialSession() were both spreading `pending` into the write,
 *   which — since this file re-sets currentActivityEntry to its own
 *   completion result after every write — meant two back-to-back Core
 *   Sessions not separated by an intention.js visit spread the FIRST
 *   session's stale entry (including its id) into the second, and
 *   logActivity() honoured the reused id. Fixed: both functions now build
 *   the entry fresh, no pending spread, so logActivity() always assigns a
 *   new id. Full trace in alongside_blueprint_coresession-integrity_
 *   30jul2026_v2.md's session handoff. Note: yoga-session.js has the
 *   identical spread-pending pattern and is also reachable directly from
 *   library.js without going through intention.js — same latent risk,
 *   NOT fixed here (out of this session's file scope, logged for a
 *   future targeted pass).
 * 23 Jul 2026 v3 — BUILD-3 exit-guard audit fix. onExit (mountSessionGuard)
 *   was navigating to reflect.js without ever calling savePartialSession()
 *   first — the on-screen Exit button (showExitConfirm) called it
 *   correctly, but the device back-gesture path silently dropped partial
 *   progress. Fixed to match yoga-session.js v4's confirmed-working
 *   pattern exactly. Bundled while the file was open: finaliseSession()
 *   and savePartialSession() migrated from direct activityLog writes to
 *   store.logActivity() (dedupe-guarded shared path, store.js v10).
 *   savePartialSession() also referenced an undeclared `elapsed` variable
 *   for durationMins (this file has no running elapsed-time tracker,
 *   only per-exercise hold timers) — left explicitly null with a comment,
 *   matching yoga-session.js v4's same fix, rather than fabricated.
 * 18 May 2026 v2 — prior version.
 *
 * Four focus types, three durations. Draws from strength and rehabilitation
 * exercise databases. Condition-aware — automatically avoids exercises
 * contraindicated by the user's active conditions and pain scores.
 *
 * Focus types:
 *   stability  — anti-extension, anti-rotation, anti-lateral-flexion
 *   strength   — loaded core, progressive difficulty
 *   mobility   — spinal mobility, hip flexor, thoracic
 *   rehab      — gentle, low-load, suitable for back pain and acute conditions
 *
 * Durations: 15 / 20 / 30 minutes
 *
 * Session flow:
 *   1. Focus selector screen
 *   2. Duration selector
 *   3. Condition-aware coach intro card
 *   4. Exercise sequence (one at a time, timer or reps display)
 *   5. Rest card between exercises
 *   6. Completion screen
 *
 * Route: "core-session"
 * Nav: hidden (session view)
 * Credits: 20 per exercise completed
 */

import { store } from "../store.js";
import { isPremium } from "../auth.js";
import { lineIcon } from "../data/line-icons.js";
// P-13 (v22). The Plan's look: one tier check, and one line icon for the focus tiles.
const _plan = () => isPremium();
const _FOCUS_ICON = "instep";
import { firstSessionRecognition } from "../data/first-session.js";
import { renderFeedbackControl, attachFeedbackEvents } from "../exercise-feedback.js";
import { renderExerciseCard, attachCardEvents } from "../exercise-card.js";
import { isGateDue, renderSafetyGate, attachSafetyGate } from "../safety-gate.js";
import { renderLogBlock, attachLogEvents, scrollToTop, lastLine } from "../session-log.js";
import { mountSessionGuard, dismountSessionGuard } from "../session-guard.js";
import { EXERCISES, filterByConditions } from "../data/exercises/index.js";
import { personFilter } from "../session-builder.js";
import { getActiveConditionIds, getConditionName, isSore, isAcute, soreLine } from "../data/conditions.js";
import { badDayIds, renderBadDayDoor, wireBadDayDoor } from "./bad-day-door.js";
import { runClock, stopClock } from "../session-clock.js";   // N0 TIMER-CLOCK

export const centered = false;

// ── Session state ─────────────────────────────────────────────────────────────
let phase         = "focus";    // "focus" | "duration" | "overview" | "intro" | "session" | "rest" | "done"
let selectedFocus = null;
let selectedMins  = null;
let sessionQueue  = [];
let currentIndex  = 0;

// ── W2-7 (14 Aug 2026) — DECLARATION RESTORED 15 Aug ────────────────────
//
// The exercise just skipped, if the "tell me more" strip is showing for
// it. Cleared on any answer, on dismissal, and on leaving the view.
//
// This declaration went missing between the W2-7 commit and now. The
// three assignments and two reads survived, so in a module -- strict
// mode by definition -- tapping Skip threw a ReferenceError. Every gate
// stayed green because they all assert against the SOURCE of this file
// and never execute it. Logged as DECL-1: nothing in the suite runs a
// view, which is why a device pass is not optional.
let pendingSkipOffer = null;

let timerInterval = null;
let timeRemaining = 0;
let timerRunning  = false;

// CARD-3. Ephemeral page state, reset on every exercise change.
let currentCardPage = "decide";
let restRemaining = 0;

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

let restInterval  = null;

// ── Focus definitions ─────────────────────────────────────────────────────────

const FOCUS_TYPES = [
  {
    id:          "stability",
    label:       "Stability",
    icon:        "\uD83E\uDDD8",
    description: "Anti-extension, anti-rotation, anti-lateral-flexion. The core's real job is to resist unwanted movement.",
    coachIntro:  "Stability work is the foundation of everything. We're not training the core to crunch — we're training it to hold. These exercises are slow, controlled, and more demanding than they look.",
    colour:      "var(--color-primary)"
  },
  {
    id:          "strength",
    label:       "Strength",
    icon:        "\uD83D\uDCAA",
    description: "Progressive loaded core work. Builds genuine mid-section strength across all planes.",
    coachIntro:  "Core strength sessions move beyond the basics. Expect a progression through difficulty — some of these will challenge you. Quality of movement matters more than completing every rep.",
    colour:      "#818CF8"
  },
  {
    id:          "mobility",
    label:       "Mobility",
    icon:        "\uD83C\uDF3F",
    description: "Spinal mobility, hip flexor opening, thoracic rotation. Unlocks movement quality.",
    coachIntro:  "Mobility work is active, not passive. We're building range of motion you can control, not just stretching. Move slowly and breathe into restriction.",
    colour:      "#34D399"
  },
  {
    id:          "rehab",
    label:       "Gentle",
    icon:        "\uD83C\uDF31",
    description: "Low-load, for days when everything feels sensitive.",
    coachIntro:  "This session is gentle by design. If anything feels sharp rather than achy, stop that one. Nothing here needs pushing through pain.",
    colour:      "#FB923C"
  }
];

// ── Exercise pool by focus (04 Aug 2026, Phase B consolidation) ────────────────
// Previously a private, duplicated copy of ~23 exercise objects, fully
// forked from the shared exercise database. Confirmed during blueprinting
// (alongside_blueprint_home-navigation-conditions_04aug2026_v1.md) that
// every exercise here already existed in js/data/exercises/{strength,
// mobility,rehabilitation}.js under the same or a corrected id — this is
// now just an id-reference map, resolved against the shared EXERCISES
// array in buildSession() below. The extra fields this file's renderer
// needs (sets/reps/holdSeconds/rest/cues) were migrated onto those 23
// shared records, additively — no existing shared field was changed.
//
// Two id corrections made during migration, not present in the old
// private pool: the "stability" pool's classic two-limb Dead Bug and
// Bird Dog were incorrectly sharing ids ("dead-bug-progression-1",
// "bird-dog-rehab") with a completely different, gentler rehab-pool
// variant of each — a genuine pre-existing bug in this file's own data,
// found while matching against the shared database's distinct
// "dead-bug"/"bird-dog" ids. Corrected below.
//
// Flagged, not silently resolved: the shared "dead-bug" and "bird-dog"
// records' existing `contraindications` differ from what this file
// previously excluded them for (dead-bug: was ["lower-back-acute"],
// shared has none; bird-dog: was ["lower-back-acute","wrist-elbow-acute"],
// shared has ["glutes-acute","lower-back-acute"]). Shared data left
// untouched per the single-source-of-truth principle — this is a real
// content-accuracy question for Graeme, not a code bug to guess at.

const EXERCISE_POOL_IDS = {
  stability: ["dead-bug", "bird-dog", "plank", "side-plank-modified", "pallof-press", "mcgill-curl-up"],
  strength:  ["gym-ab-wheel-rollout", "isometric-hollow-hold", "dead-bug-progression-3", "band-pallof-press", "glute-bridge-single-leg"],
  mobility:  ["thoracic-rotation", "hip-flexor-stretch", "thoracic-extension-foam-roll", "90-90-hip-stretch", "hip-cars", "prone-thoracic-rotation"],
  rehab:     ["pelvic-tilt", "glute-bridge-activation", "dead-bug-progression-1", "clamshell-activation", "diaphragmatic-breathing-core", "bird-dog-rehab"]
};

// ── Duration options ──────────────────────────────────────────────────────────

const DURATIONS = [
  { mins: 15, label: "15 min",  description: "Quick and focused" },
  { mins: 20, label: "20 min",  description: "A proper session" },
  { mins: 30, label: "30 min",  description: "Full programme" }
];

// exercises per duration (approx — actual count varies by exercise length)
const EXERCISE_COUNT = { 15: 4, 20: 5, 30: 7 };

// ── Session builder ───────────────────────────────────────────────────────────

function buildSession(focusId, durationMins) {
  const poolIds     = EXERCISE_POOL_IDS[focusId] || [];
  const pool        = poolIds
    .map(id => EXERCISES.find(ex => ex.id === id))
    .filter(Boolean) // defensive — should never actually drop anything
    // P17. The builder's own gates, and the person's kit.
    .filter(personFilter({ equipment: store.get("equipment") || [] }));
  const conditions  = store.get("conditions")         || [];
  const painScores  = store.get("conditionPainScores") || {};
  const targetCount = EXERCISE_COUNT[durationMins]    || 5;

  // Single source of truth (04 Aug 2026, Phase B) — was a private,
  // duplicated threshold here (pain >= 4 subacute, matching the
  // pre-fix value Phase A corrected everywhere else). Now defers to
  // conditions.js's canonical getActiveConditionIds()/filterByConditions(),
  // same functions workoutGenerator.js already uses for every other
  // session type. Caution-tier exercises (soft block — included but
  // would ideally carry a modification note) are folded into the
  // available pool rather than excluded, matching a hard-block-only
  // policy for now; a dedicated caution-badge UI is a reasonable
  // future addition, not built here — scope stayed to consolidation.
  const activeConditionIds   = getActiveConditionIds(conditions, painScores);
  const { safe, caution }    = filterByConditions(pool, activeConditionIds);
  const available             = [...safe, ...caution];

  // Variety fix (04 Aug 2026, Phase B) — was always the first N items
  // of a fixed-order array, every time, for every user. Shuffled here
  // instead; still bounded by targetCount.
  const shuffled = [...available];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, targetCount);
}

// ── Coach intro for conditions ────────────────────────────────────────────────

function buildConditionNote() {
  const conditions = store.get("conditions")         || [];
  const painScores = store.get("conditionPainScores") || {};

  const relevant = conditions.filter(id => {
    return isSore(painScores[id]) && (
      id.includes("lower-back") || id.includes("hip") ||
      id.includes("abdominal")  || id.includes("sciatica") ||
      id.includes("hamstring")  || id.includes("wrist")
    );
  });

  if (relevant.length === 0) return null;

  // W3-20. Below the acute level (7) nothing is moved out for a sore
  // area -- the filter takes care, it does not exclude -- so the line says
  // what is true: it is sore, go by how it feels, skip what pulls on it.
  // At 7 and above the acute filter does leave moves out, and says so.
  const notes = relevant.map(id => {
    const pain = painScores[id] || 0;
    // W4-9. The one sentence, in the person's word, naming what is left out.
    if (!isAcute(pain)) {
      const names = [...new Set(EXERCISES.filter(e => (e.contraindications || []).includes(`${id}-subacute`)).map(e => e.name))];
      return soreLine(id, pain, names);
    }
    if (id.includes("lower-back")) {
      return "Your lower back is flagging high pain today. I've removed all loaded and rotational exercises. Everything here is gentle.";
    }
    return `Your ${name} is bad today. I've left out the moves marked unsuitable for it at this level. Stop anything that hurts.`;
  }).filter(Boolean);

  return notes.length > 0 ? notes.join(" ") : null;
}

// ── Render ────────────────────────────────────────────────────────────────────

// W6-2. Before a core session starts, a Bad day asks first, as every other
// door does (Library › Core went straight to the session).
const _beforeStart = () => ["focus", "duration", "overview", "intro"].includes(phase);

export function render() {
  if (_beforeStart() && badDayIds().length) return renderBadDayDoor("Before you start");
  if (phase === "focus")    return renderFocusSelector();
  if (phase === "duration") return renderDurationSelector();
  // P17. The shared filters can leave a focus with nothing for somebody.
  if ((phase === "overview" || phase === "intro") && sessionQueue.length === 0) return renderNothingFits();
  if (phase === "overview") return renderSessionOverview();
  if (phase === "intro")    return renderSessionIntro();
  if (phase === "session")  return renderExercise();
  if (phase === "rest")     return renderRest();
  if (phase === "done")     return renderDone();
  return renderFocusSelector();
}

// P17. Honest when nothing fits: say why in their terms, offer another focus.
function renderNothingFits() {
  const focus = FOCUS_TYPES.find(f => f.id === selectedFocus);
  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="cs-nofit-back-btn" aria-label="Back to length">‹ Back</button>` : `<button class="btn btn-ghost" id="cs-nofit-back-btn" aria-label="Back to length">&larr; Back</button>`}
        <h1 class="workout-header-title">${focus?.label || "Core"}</h1>
      </div>
      <div class="card card-coach" role="status">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <div>
          <p class="coach-message-text">Nothing in this focus fits what you've told me &mdash; about the floor, your balance, your legs or your kit.</p>
          <p class="text-sm text-muted" style="margin-top: var(--space-3);">Choose another focus, or go back to Mobility &amp; Conditioning for a session built from what does fit.</p>
        </div>
      </div>
      <button class="btn btn-primary btn-large btn-full" id="cs-refocus-btn" style="margin-top: var(--space-6);">Choose another focus</button>
    </div>
  `;
}

// ── Phase 1: Focus selector ───────────────────────────────────────────────────

function renderFocusSelector() {
  const name = store.get("name") || "";
  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}

      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="cs-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="cs-back-btn" aria-label="Back">
          Exit
        </button>`}
        <h1 class="workout-header-title">Core Session</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">
          ${name ? name + ". " : ""}What kind of core work feels right today?
        </p>
      </div>

      <div class="cs-focus-grid" role="group" aria-label="Choose your core session focus">
        ${FOCUS_TYPES.map(f => `
          <button class="cs-focus-card" data-focus="${f.id}"
                  aria-label="${f.label}: ${f.description}">
            ${_plan() ? `<span class="cs-focus-icon" aria-hidden="true">${lineIcon(_FOCUS_ICON)}</span>` : `<span class="cs-focus-icon" aria-hidden="true">${f.icon}</span>`}
            <span class="cs-focus-label">${f.label}</span>
            <span class="cs-focus-desc">${f.description}</span>
          </button>
        `).join("")}
      </div>

    </div>
  `;
}

// ── Phase 2: Duration selector ────────────────────────────────────────────────

function renderDurationSelector() {
  const focus = FOCUS_TYPES.find(f => f.id === selectedFocus);
  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}

      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="cs-back-btn" aria-label="Back to focus">‹ Back</button>` : `<button class="btn btn-ghost" id="cs-back-btn" aria-label="Back to focus">
          Back
        </button>`}
        <h1 class="workout-header-title">${focus?.label || "Core"}</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">How long have you got?</p>
      </div>

      <div class="cs-duration-grid" role="group" aria-label="Choose session duration">
        ${DURATIONS.map(d => `
          <button class="cs-duration-card" data-mins="${d.mins}"
                  aria-label="${d.label}: ${d.description}">
            <span class="cs-duration-label">${d.label}</span>
            <span class="cs-duration-desc">${d.description}</span>
            <span class="cs-duration-count text-xs text-muted">
              ${EXERCISE_COUNT[d.mins]} exercises
            </span>
          </button>
        `).join("")}
      </div>

    </div>
  `;
}

// ── Phase 3: Session overview — all exercises visible before starting ────────────

function renderSessionOverview() {
  const focus    = FOCUS_TYPES.find(f => f.id === selectedFocus);
  const condNote = buildConditionNote();

  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}

      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="cs-back-btn" aria-label="Back to duration">‹ Back</button>` : `<button class="btn btn-ghost" id="cs-back-btn" aria-label="Back to duration">
          ← Back
        </button>`}
        <h1 class="workout-header-title">${focus?.label || "Core"} — ${selectedMins} min</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-4);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <div>
          <p class="coach-message-text">${focus?.coachIntro || ""}</p>
          ${condNote ? `<p class="text-sm text-muted" style="margin-top: var(--space-3);">${condNote}</p>` : ""}
          <p class="text-sm text-muted" style="margin-top: var(--space-3);">
            ${sessionQueue.length} exercises. You can review them all below before starting.
            Do them in any order that suits your equipment.
          </p>
        </div>
      </div>

      <!-- Exercise list — expandable cards, same pattern as gym programme -->
      <div class="gym-exercises-list" role="list">
        ${sessionQueue.map((ex, i) => `
          <div class="card gym-exercise-card" role="listitem">
            <button class="gym-exercise-header" data-ex-index="${i}"
                    aria-expanded="false"
                    aria-controls="core-ex-detail-${i}"
                    aria-label="${ex.name}: ${ex.sets || ""} sets${ex.reps ? ", " + ex.reps : ""}${ex.holdSeconds > 0 ? ", " + ex.holdSeconds + "s hold" : ""}">
              <div class="gym-exercise-header-left">
                <span class="exercise-role-badge core-overview-badge" aria-hidden="true">
                  ${focus?.label || "Core"}
                </span>
                <div class="gym-card-meta-row">
                  ${ex.sets ? `<span class="meta-tag">${ex.sets} sets</span>` : ""}
                  ${ex.reps ? `<span class="meta-tag">${ex.reps}</span>` : ""}
                  ${ex.holdSeconds > 0 ? `<span class="meta-tag">${ex.holdSeconds}s hold</span>` : ""}
                  ${ex.rest > 0 ? `<span class="meta-tag">rest ${ex.rest}s</span>` : ""}
                  ${ex.tempo ? `<span class="meta-tag">${ex.tempo}</span>` : ""}
                </div>
                <h3 class="gym-exercise-name">${ex.name}</h3>
              </div>
              <span class="gym-card-chevron" aria-hidden="true">▼</span>
            </button>

            <div class="gym-exercise-detail" id="core-ex-detail-${i}" hidden>
              ${renderExerciseCard(ex, { idPrefix: `cs-pre-${i}`, page: "decide" })}  <!-- preview: genuinely pre-start, so Before is correct -->
            </div>
          </div>
        `).join("")}
      </div>

      <button class="btn btn-primary btn-large btn-full" id="cs-start-btn"
              style="margin-top: var(--space-6);">
        Let’s go
      </button>

    </div>
  `;
}

// ── Phase 4: Session intro card (brief, shown after Let's go) ────────────────────

function renderSessionIntro() {
  const focus       = FOCUS_TYPES.find(f => f.id === selectedFocus);
  const condNote    = buildConditionNote();
  const exCount     = sessionQueue.length;

  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}

      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="cs-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="cs-back-btn" aria-label="Exit session">
          Exit
        </button>`}
        <h1 class="workout-header-title">${focus?.label || "Core"} — ${selectedMins} min</h1>
      </div>

      <div class="card card-coach">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <div>
          <p class="coach-message-text">${focus?.coachIntro || ""}</p>
          ${condNote ? `
            <p class="coach-message-text" style="margin-top: var(--space-3);
               font-size: var(--text-sm); color: var(--color-text-muted);">
              ${condNote}
            </p>
          ` : ""}
          <p class="text-sm text-muted" style="margin-top: var(--space-3);">
            ${exCount} exercises. Take your time between each one.
          </p>
        </div>
      </div>

      <button class="btn btn-primary btn-large btn-full" id="cs-start-btn"
              style="margin-top: var(--space-6);">
        Let's go
      </button>

    </div>
  `;
}

// ── Phase 4: Exercise ─────────────────────────────────────────────────────────

function renderExercise() {
  if (currentIndex >= sessionQueue.length) {
    phase = "done";
    return renderDone();
  }

  // SAFETY-GATE, 15 Sep 2026. Before exercise 1 and nowhere else. It sits
  // above the card layer, which is what lets one implementation serve all
  // six session views. isGateDue() goes false the moment the
  // acknowledgement is written, so no view-local flag is needed -- a
  // second source of truth is how a gate fires twice or not at all.
  if (currentIndex === 0 && isGateDue()) {
    return `${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}${renderSafetyGate()}</div>`;
  }

  const ex       = sessionQueue[currentIndex];
  const total    = sessionQueue.length;
  const progress = Math.round((currentIndex / total) * 100);
  const isLast   = currentIndex >= total - 1;
  const hasTimer = ex.holdSeconds > 0;

  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}

      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-exit" id="cs-exit-btn" aria-label="Exit session">Exit</button>` : `<button class="btn btn-ghost" id="cs-exit-btn" aria-label="Exit session">
          Exit
        </button>`}
        <div class="workout-progress-info"
             aria-label="Exercise ${currentIndex + 1} of ${total}">
          <span>${currentIndex + 1} of ${total}</span>
        </div>
      </div>

      <div class="workout-progress-bar" role="progressbar"
           aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"
           aria-label="Session progress, ${progress}%">
        <div class="workout-progress-fill" style="width: ${progress}%"></div>
      </div>

      <div class="card exercise-card">

        <div class="exercise-role-badge main" aria-hidden="true">
          Core — ${FOCUS_TYPES.find(f => f.id === selectedFocus)?.label || ""}
        </div>

        <h1 class="exercise-name">${ex.name}</h1>

        <div class="exercise-meta">
          ${ex.sets ? `<span class="meta-tag">${ex.sets} sets</span>` : ""}
          ${ex.reps ? `<span class="meta-tag">${ex.reps}</span>` : ""}
          ${ex.holdSeconds > 0 ? `<span class="meta-tag">${ex.holdSeconds}s hold</span>` : ""}
          ${ex.rest > 0 ? `<span class="meta-tag">${ex.rest}s rest</span>` : ""}
        </div>

        ${renderExerciseCard(ex, {
          idPrefix: `cs-${ex.id}`,
          page:     currentCardPage,
          lastTime: lastLine(ex),
          doSlot: `
            <p class="exercise-description">${ex.description}</p>

            <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(ex.youtube || (ex.name + " exercise form"))}"
               target="_blank"
               rel="noopener noreferrer"
               class="youtube-link"
               aria-label="Watch how to do ${ex.name} on YouTube (opens in new tab)">
              <span class="youtube-icon" aria-hidden="true">\u25B6\uFE0F</span>
              Watch how to do this
            </a>

            ${hasTimer ? `
              <div class="exercise-target">
                <div class="timer-display">
                  <div class="timer-circle">
                    <span class="timer-value" id="cs-timer-display">
                      ${formatTime(timeRemaining || ex.holdSeconds)}
                    </span>
                    <span class="timer-label">Hold</span>
                  </div>
                </div>
              </div>
            ` : ""}`,
          noteSlot: `
            <!-- LOG-3. Card-shaped view, so the shared block applies. Full
                 field set: core work is loaded and repped like any other
                 strength exercise, unlike yoga's gentle mode. Feedback
                 last, which v10 had the wrong way round. -->
            ${renderLogBlock(ex, `cs-log-${currentIndex}`)}

            ${renderFeedbackControl(ex)}`
        })}

      </div>

      <!-- Actions. Ids unchanged; WHICH renders is what CARD-3 changed.
           Skip is on DECIDE only. -->
      <div class="workout-actions">

        ${currentCardPage === "decide" ? `
          <button class="btn btn-accent btn-large btn-full" id="cs-begin-btn">
            Start this one \u2192
          </button>

          <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-small" id="cs-skip-btn"
                  aria-label="Skip ${ex.name}">
            Skip
          </button>
        ` : ""}

          <!-- CARD-4. The step out of the warnings. DECIDE now leads here
               and this leads on to DO, so moving forward still passes the
               hazards before the instructions -- the property the old
               single-page layout had for free and a separate page could
               easily have lost. -->
        ${currentCardPage === "watch" ? `
          <button class="btn btn-accent btn-large btn-full" id="cs-watch-btn">
            Got it \u2014 show me how \u2192
          </button>
        ` : ""}

        ${currentCardPage === "do" ? `
          ${hasTimer ? `
            <button class="btn btn-large btn-full ${timerRunning ? "btn-secondary" : "btn-accent"}"
                    id="cs-timer-btn"
                    aria-live="polite"
                    aria-label="${timerRunning ? "Pause hold timer" : "Start hold timer"}">
              ${timerRunning ? "Pause" : (timeRemaining > 0 && timeRemaining < ex.holdSeconds ? "Resume" : "Start hold")}
            </button>
          ` : ""}

          <button class="btn btn-primary btn-large btn-full" id="cs-done-btn">
            Done \u2192
          </button>
        ` : ""}

        ${currentCardPage === "note" ? `
          <button class="btn btn-primary btn-large btn-full" id="cs-next-btn">
            ${isLast ? "Finish session" : "Done — Next"}
          </button>
        ` : ""}

      </div>

    </div>
  `;
}

// ── Phase 5: Rest card ────────────────────────────────────────────────────────

/**
 * W2-7. The strip offered after a skip.
 *
 * Deliberately quiet. No heading, no icon, no "why did you skip?" -- the
 * question is already implied, and asking it out loud turns a neutral act
 * into a small interrogation. Naming the exercise matters: "Fewer of
 * these" is meaningless three cards later without it.
 *
 * P4 (Locked): the coach displays, it does not interpret. Neither option
 * says anything about the person -- not "too hard", not "you struggled".
 * They are instructions to the app, phrased as instructions.
 *
 * Binary per the skip/dislike spec section 6: "not a rating system... no
 * stars, no thumbs, no scores." Both choices are reversible in Settings.
 */
// SHARED-1, 15 Aug 2026. The baseline block that used to live here has
// moved to data/session-moments.js, rendered by views/reflect.js.
//
// It was here, and here only, which meant it appeared for one of eleven
// session views. reflect.js is where every session already ends up, so
// it now reaches all of them. Removed rather than left as a second copy:
// two definitions of a coach moment is how they drift apart.

function renderSkipOffer() {
  if (!pendingSkipOffer) return "";
  const name = String(pendingSkipOffer.name || "that one")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  return `
    <div class="cs-skip-offer" role="group"
         aria-label="Tell the coach about skipping ${name}">
      <p class="cs-skip-offer__line">Want me to change how often ${name} comes up?</p>
      <div class="cs-skip-offer__actions">
        <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-small" data-skip-pref="less"
                aria-label="Offer ${name} less often">Less often</button>
        <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-small" data-skip-pref="avoid"
                aria-label="Never offer ${name} again">Not again</button>
        <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-small" data-skip-pref="dismiss"
                aria-label="Leave it as it is">Leave it</button>
      </div>
    </div>
  `;
}

function renderRest() {
  const nextEx = sessionQueue[currentIndex];
  return `
    ${_plan() ? `<div class="view core-session-view is-plan">` : `<div class="view core-session-view">`}
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-exit" id="cs-exit-btn" aria-label="Exit">Exit</button>` : `<button class="btn btn-ghost" id="cs-exit-btn" aria-label="Exit">Exit</button>`}
        <h1 class="workout-header-title">Rest</h1>
      </div>

      <div class="card" style="margin-top: var(--space-6); text-align: center; padding: var(--space-8);">
        <div class="timer-display" style="justify-content: center; margin-bottom: var(--space-4);">
          <div class="timer-circle">
            <span class="timer-value" id="cs-rest-display">
              ${formatTime(restRemaining)}
            </span>
            <span class="timer-label">Rest</span>
          </div>
        </div>
        <p class="text-secondary">
          ${nextEx ? `Up next: ${nextEx.name}` : "Last exercise coming up"}
        </p>
      </div>

      <button class="btn btn-primary btn-full" id="cs-rest-skip-btn"
              style="margin-top: var(--space-4);">
        Skip rest
      </button>
    </div>
  `;
}

// ── Phase 6: Done ─────────────────────────────────────────────────────────────

function renderDone() {
  const name        = store.get("name") || "";
  const focus       = FOCUS_TYPES.find(f => f.id === selectedFocus);
  const exercisesDone = currentIndex;

  // SHARED-1, 15 Aug 2026. The first-session recognition and the daily
  // pacing note used to render here, and here only -- so they reached
  // one of eleven session views. They now live in
  // data/session-moments.js, rendered by views/reflect.js, which every
  // session view routes to, including this one.
  //
  // Removed rather than left as a second copy: two definitions of a
  // coach moment is how they drift apart.

  return `
    <div class="view core-session-view${_plan() ? " is-plan" : ""}"${_plan() ? "" : ` style="text-align: center;"`}>
      <div class="card card-coach" style="margin-top: var(--space-8);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <div>
          ${_plan() ? `<h1 tabindex="-1">That's your core session done.</h1>` : `<h2 style="color: var(--color-primary); margin-bottom: var(--space-2);">
            That's your core session done.
          </h2>`}
          <p class="coach-message-text">
            ${name ? name + " — " : ""}${exercisesDone} exercise${exercisesDone === 1 ? "" : "s"}, ${(() => { const m = elapsedMins() || 1; return `${m} minute${m === 1 ? "" : "s"}`; })()} of ${focus?.label?.toLowerCase() || "core"} work.
            ${selectedFocus === "rehab"
              ? "Consistent gentle work adds up. This matters."
              : selectedFocus === "stability"
              ? "Stability work is quiet work. You won't always feel it during — you'll notice it in everything else you do."
              : "Good work."}
          </p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-6);">
        <button class="btn btn-primary btn-full" id="cs-reflect-btn">
          How did that feel?
        </button>
        <button class="btn ${_plan() ? "btn-secondary" : "btn-ghost"} btn-full" id="cs-home-btn">
          ${_plan() ? "Done" : "Back to today"}
        </button>
      </div>
    </div>
  `;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function startExerciseTimer(holdSecs) {
  if (timerInterval) stopClock(timerInterval);
  timeRemaining = timeRemaining || holdSecs;
  timerRunning  = true;
  timerInterval = runClock(timeRemaining, -1, left => {
    timeRemaining = left;
    const el = document.getElementById("cs-timer-display");
    if (el) el.textContent = formatTime(timeRemaining);
    if (timeRemaining <= 0) {
      stopClock(timerInterval);
      timerInterval = null;
      timerRunning  = false;
      if ("vibrate" in navigator) navigator.vibrate([200, 100, 200]);
      // CARD-3. The hold ending IS the end of the exercise, so NOTE is
      // where the person now is. The one automatic forward move.
      currentCardPage = "note";
      rerender();
    }
  });
}

function pauseExerciseTimer() {
  if (timerInterval) {
    stopClock(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
}

function startRestTimer(seconds, onComplete) {
  restRemaining = seconds;
  if (restInterval) stopClock(restInterval);
  restInterval = runClock(restRemaining, -1, left => {
    restRemaining = left;
    const el = document.getElementById("cs-rest-display");
    if (el) el.textContent = formatTime(restRemaining);
    if (restRemaining <= 0) {
      stopClock(restInterval);
      restInterval = null;
      if ("vibrate" in navigator) navigator.vibrate([100, 50, 100]);
      onComplete();
    }
  });
}

function awardCredits() {
}

function completeExercise() {
  awardCredits();
  const ex = sessionQueue[currentIndex];
  currentIndex++;
  scrollToTop();   // SCROLL-1: a new card starts at the top
  timeRemaining = 0;
  timerRunning  = false;
  currentCardPage = "decide";   // CARD-3. A new exercise starts on DECIDE.
  if (timerInterval) { stopClock(timerInterval); timerInterval = null; }

  if (currentIndex >= sessionQueue.length) {
    // Session complete
    finaliseSession();
    return;
  }

  // Show rest card if rest > 0
  // DURATION-STR, 06 Sep 2026. Was `ex.rest > 0`, and 99 of 551
  // library entries carried rest as TEXT ("60s", "90s active").
  // `"60s" > 0` is false, so the rest timer silently never started --
  // no countdown, no prompt, straight on. The data is numeric now;
  // this coerces as well, so a future non-numeric value means NO
  // TIMER rather than a throw part-way through somebody's session.
  const _rest = Number(ex.rest);
  if (Number.isFinite(_rest) && _rest > 0) {
    phase         = "rest";
    restRemaining = _rest;
    rerender();
    startRestTimer(_rest, () => {
      phase = "session";
      rerender();
    });
  } else {
    phase = "session";
    rerender();
  }
}

function finaliseSession() {

  // 30 Jul 2026 v4 (Core Session data-integrity investigation): stopped
  // spreading `pending` (currentActivityEntry) into this write. Confirmed
  // this session — no route into core-session.js ever sets a genuine
  // pending entry upstream (core isn't in intention.js's ACTIVITIES list
  // at all), so `pending` here was never legitimate same-session data. It
  // was, however, whatever this file's own PREVIOUS completion wrote back
  // (see the re-set below) — meaning two back-to-back Core Sessions not
  // separated by an intention.js visit spread the first entry's `id` into
  // the second, and store.logActivity() honoured `entry.id` if present,
  // producing two real, different completions sharing one activityLog id.
  // Fix: build the entry fresh every time, always let logActivity() assign
  // a new id. The re-set of currentActivityEntry after the write (below)
  // is unchanged and still needed for reflect.js's "How did that feel?"
  // find-by-id flow.
  const nowIso = new Date().toISOString();

  const activityEntry = store.logActivity({
    type:           "core-session",
    source:         "self-directed",
    sessionEnd:     nowIso,
    completedAt:    nowIso,
    status:         "completed",
    durationMins:   elapsedMins(),
    exercisesCount: currentIndex,
    // CONT-3, 12 Aug 2026. This view logged a COUNT and never the ids, so
    // store.logActivity() had nothing to forward to recordExercises() and
    // exerciseHistory never learned a single core exercise. Consequence:
    // continuity-aware selection could not build familiarity from core
    // work, and the drop-in coach question's 21-day window never saw it.
    // Sliced to currentIndex because that is how many were actually done.
    exerciseIds:    sessionQueue.slice(0, currentIndex).map(e => e.id).filter(Boolean),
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
  phase         = "focus";
  selectedFocus = null;
  selectedMins  = null;
  sessionQueue  = [];
  currentIndex  = 0;
  pendingSkipOffer = null;   // W2-7: must not leak between sessions
  timeRemaining = 0;
  timerRunning  = false;
  currentCardPage = "decide";   // CARD-3. Index resets here, so the page must too.
  restRemaining = 0;
  if (timerInterval) { stopClock(timerInterval); timerInterval = null; }
  if (restInterval)  { stopClock(restInterval);  restInterval  = null; }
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
 * 23 Jul 2026 v3 (BUILD-3): REWRITTEN. Two fixes bundled here —
 * (1) migrated to store.logActivity(), matching yoga-session.js v4's
 * confirmed-working pattern, and (2) this function previously referenced
 * an undeclared variable `elapsed` for durationMins. Like yoga-session.js,
 * core-session.js has no running elapsed-time tracker (only per-exercise
 * hold timers) — durationMins is left explicitly null with a comment
 * rather than fabricated. A real elapsed-time tracker would be a
 * separate, larger addition for a future session.
 *
 * 30 Jul 2026 v4 (Core Session data-integrity investigation): stopped
 * spreading `pending` here too, same id-reuse fix and same reasoning as
 * finaliseSession() above.
 */
function savePartialSession() {
  const nowIso = new Date().toISOString();

  const activityEntry = store.logActivity({
    type:           "core-session",
    source:         "self-directed",
    sessionEnd:     nowIso,
    completedAt:    nowIso,
    status:         "partial",
    // 11 Aug 2026 (WOW-1): a real session clock now exists in this file,
    // so a partial exit reports genuine elapsed time instead of null.
    durationMins:   elapsedMins(),
    exercisesCount: currentIndex,
  });

  if (activityEntry) {
    store.set("currentActivityEntry", activityEntry);
  }
}


function rerender() {
  const main = document.getElementById("main-content");
  if (main) {
    main.innerHTML = render();
    onMount();
  }
}

// ── Mount ─────────────────────────────────────────────────────────────────────

export function onMount() {
  if (_beforeStart() && badDayIds().length) {
    wireBadDayDoor(document.getElementById("main-content") || document, resetSession);
    return;
  }
  // SAFETY-GATE. Returns early: with the gate up there is no card, timer
  // or log block on screen, so everything below would bind to nothing.
  if (phase === "session" && currentIndex === 0 && isGateDue()) {
    attachSafetyGate(document.getElementById("app") || document, {
      surface: "core-session",
      onAcknowledge: () => router.navigate("core-session"),
      onLeave:       () => router.navigate("today"),
    });
    return;
  }

  // LOG-3. Re-wired per render; attachLogEvents() guards double-binding.
  if (phase === "session" && sessionQueue[currentIndex]) {
    attachLogEvents(sessionQueue[currentIndex], `cs-log-${currentIndex}`);
    // FEED-1. Self-painting, so no re-render hook is needed.
    attachFeedbackEvents(sessionQueue[currentIndex]);
    attachCardEvents(document.getElementById("app") || document);
  }

  mountSessionGuard({
    isActive: () => phase === "session" || phase === "rest",
    label:    "core session",
    onExit:   () => { savePartialSession(); resetSession(); router.navigate("reflect"); }
  });

  // Back / Exit
  document.getElementById("cs-back-btn")?.addEventListener("click", () => {
    if (phase === "focus") {
      resetSession();
      router.navigate("today");
    } else if (phase === "duration") {
      phase = "focus";
      rerender();
    } else {
      showExitConfirm();
    }
  });

  document.getElementById("cs-exit-btn")?.addEventListener("click", () => {
    showExitConfirm();
  });

  // P17. Nothing fits: back to the focus choice.
  document.getElementById("cs-refocus-btn")?.addEventListener("click", () => {
    phase = "focus"; sessionQueue = []; rerender();
  });
  document.getElementById("cs-nofit-back-btn")?.addEventListener("click", () => {
    phase = "duration"; sessionQueue = []; rerender();
  });

  // Focus cards
  document.querySelectorAll(".cs-focus-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedFocus = btn.dataset.focus;
      phase         = "duration";
      rerender();
    });
  });

  // Duration cards
  document.querySelectorAll(".cs-duration-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedMins = parseInt(btn.dataset.mins);
      sessionQueue = buildSession(selectedFocus, selectedMins);
      phase        = "intro";
      rerender();
    });
  });

  // Start
  document.getElementById("cs-start-btn")?.addEventListener("click", () => {
    currentIndex  = 0;
    pendingSkipOffer = null;   // W2-7: must not leak between sessions
    timeRemaining = 0;
    timerRunning  = false;
    currentCardPage = "decide";   // CARD-3. Every session opens on DECIDE.
    sessionStartTime = Date.now();
    phase         = "session";
    rerender();
  });

  // Exercise timer
  document.getElementById("cs-timer-btn")?.addEventListener("click", () => {
    const ex = sessionQueue[currentIndex];
    if (!timerRunning) {
      startExerciseTimer(ex?.holdSeconds || 0);
    } else {
      pauseExerciseTimer();
    }
    // Update button label
    const btn = document.getElementById("cs-timer-btn");
    if (btn) {
      btn.textContent = timerRunning ? "Pause" : "Resume";
      btn.setAttribute("aria-label", timerRunning ? "Pause hold timer" : "Resume hold timer");
    }
  });

  // CARD-3. Forward, and deliberately without touching the clock.
  document.getElementById("cs-begin-btn")?.addEventListener("click", () => {
    currentCardPage = "watch";
    scrollToTop();
    rerender();
  });

  // CARD-4. WATCH -> DO. Same shape as the handler above it, and
  // deliberately without touching the clock.
  document.getElementById("cs-watch-btn")?.addEventListener("click", () => {
    currentCardPage = "do";
    scrollToTop();
    rerender();
  });

  document.getElementById("cs-done-btn")?.addEventListener("click", () => {
    currentCardPage = "note";
    scrollToTop();
    rerender();
  });

  // Back is announced by the card; the page number has one owner. Bound
  // once -- onMount re-fires on every rerender and #app outlives it.
  const _csRoot = document.getElementById("app") || document;
  if (!_csRoot.__csPageBound) {
    _csRoot.__csPageBound = true;
    _csRoot.addEventListener("xcard:page", ev => {
      // Every view binds this on the shared #app root and none is ever
      // removed, so a handler from a view you visited earlier is still
      // live. Without this prefix check, Back inside one session fires
      // another view's handler and navigates you out of it.
      const _pfx = (ev.detail && ev.detail.prefix) || "";
      if (!_pfx.startsWith("cs-")) return;
      const to = ev.detail && ev.detail.page;
      if (to !== "decide" && to !== "watch" && to !== "do") return;
      currentCardPage = to;
      scrollToTop();
      rerender();
    });
  }

  // Next / complete
  document.getElementById("cs-next-btn")?.addEventListener("click", () => {
    if (timerInterval) { stopClock(timerInterval); timerInterval = null; }
    timerRunning = false;
    completeExercise();
  });

  // Skip
  //
  // ── W2-7 (14 Aug 2026) ────────────────────────────────────────────
  //
  // Skipping used to be silent: the exercise went past and came back
  // next session, and the session after that. exercisePreferences has
  // existed since 04 Aug with the in-session flow marked "separate
  // future work" in the spec. This is that flow.
  //
  // The offer appears AFTER the skip, never before. A skip is not a
  // complaint -- most are "not today", and making somebody justify
  // moving on would turn a neutral act into a small interrogation. So
  // the exercise is skipped first, unconditionally, and then a quiet
  // strip offers two ways to say more. Ignoring it is the default and
  // costs nothing.
  //
  // Binary, per spec section 6: "not a rating system... no stars, no
  // thumbs, no scores." Two buttons, both reversible in Settings.
  document.getElementById("cs-skip-btn")?.addEventListener("click", () => {
    if (timerInterval) { stopClock(timerInterval); timerInterval = null; }
    timerRunning  = false;
    timeRemaining = 0;
    currentCardPage = "decide";   // CARD-3. A new exercise starts on DECIDE.
    const skipped = sessionQueue[currentIndex];
    currentIndex++;
  scrollToTop();   // SCROLL-1: a new card starts at the top
    if (currentIndex >= sessionQueue.length) {
      finaliseSession();
    } else {
      phase = "session";
      pendingSkipOffer = skipped || null;
      rerender();
    }
  });

  // W2-7. Skip-offer answers. Delegated because the strip is rendered
  // conditionally and rerender() replaces the node.
  document.querySelectorAll("[data-skip-pref]").forEach(btn => {
    btn.addEventListener("click", () => {
      const choice = btn.dataset.skipPref;
      const ex = pendingSkipOffer;
      pendingSkipOffer = null;
      if (ex && (choice === "less" || choice === "avoid")) {
        // source 'skip' distinguishes this from a Settings edit, so the
        // two can be told apart later without guessing.
        store.setExercisePreference(ex.id, choice, "skip");
      }
      rerender();
    });
  });

  // Skip rest
  document.getElementById("cs-rest-skip-btn")?.addEventListener("click", () => {
    if (restInterval) { stopClock(restInterval); restInterval = null; }
    phase = "session";
    rerender();
  });

  // Completion buttons
  document.getElementById("cs-reflect-btn")?.addEventListener("click", () => {
    router.navigate("reflect");
  });

  document.getElementById("cs-home-btn")?.addEventListener("click", () => {
    resetSession();
    router.navigate("today");
  });
}
