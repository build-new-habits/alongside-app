/**
 * js/views/breathing-session.js - Guided Breathing Session
 *
 * 11 Dec 2026 v18
 *
 * v18 - N4h HOW-TO GUIDES, Wellbeing. A guide marker for How do I…? F6:
 *   the picker's list of types (bs-types). And one fix the guides found:
 *   leaving Breathing from a type's lengths, before starting, kept that
 *   page, so the next tap on Wellbeing's Breathing opened those lengths,
 *   not the five types the tile names, and a guide walking to a type
 *   (F1, F4, F6) could not find it. Leaving from the lengths now goes back
 *   to the types. Nothing had started, so nothing is lost; a running or
 *   finished session is untouched.
 *
 * 10 Dec 2026 v17
 *
 * v17 - N4g HOW-TO GUIDES, Wellbeing, support first. Guide markers only,
 *   for How do I…? F1: each type on the picker (bs-type-<id>, for example
 *   bs-type-exhale; letters only, so 4-7-8 has none, as markers are
 *   letters, colons and dashes everywhere) and the lengths (bs-durations).
 *   Nothing on screen changes.
 *
 * 04 Dec 2026 v16
 *
 * v16 - N0 TIMER-CLOCK. The session's time keeps true time, in the
 *   background too (session-clock.js); the breath phases stay as ticks
 *   inside it.
 *
 * 24 Nov 2026 v15
 *
 * v15 - P-46 S6 WORDS. Fewer words before the first button (spec §7: about
 *   15). The meaning kept; anything about safety unchanged.
 *
 * 31 Oct 2026 v14
 *
 * v14 - P-13 rooms, the mind rooms first (Graeme, 31 Oct). On the Plan only,
 *   the one look (Session 9): the heading 24 px at the left; "‹ Back" before
 *   the practice and Exit during it, with no house beside either; line icons
 *   for the five practices (they were symbols); the practice's name as the
 *   heading while it runs, and "Breathing done." as the heading when it
 *   ends (both had none); the last button says Done. Free unchanged. The
 *   look only: planLook (js/plan-look.js), never the tier, in a Wellbeing
 *   room (verify-plan-claims); verify-one-look TEST 6 proves the controls
 *   are the same on both tiers.
 *
 * 18 Oct 2026 v13
 *
 * v13 - OLD-CREDITS-TIDY (Graeme, 18 Oct: "You do those things"). The
 *   older per-session credit count is no longer written (totalCredits,
 *   lastWorkoutCredits, lastWorkoutName, an entry's creditsEarned): nothing
 *   read it since August. The social action credits (community.credits,
 *   store.logActivity) are unchanged. As it was: BNH-Files
 *   Archive/DEVICE-662/OLD-CREDITS-TIDY.
 *
 * 17 Oct 2026 v12
 *
 * v12 - W6-9 SMALL-6. Left part-way, a practice is saved as partial with the
 *   minutes done (40 seconds of a 5-minute practice was saved as 5,
 *   completed). "Your phone buzzes" only where it can.
 *
 * 03 Oct 2026 v11
 *
 * v11 - W5-21 SMALL-5 and W5-20 TRUE-WORDS-5. On the practice screen, with
 *   Vibration on, it says the phone buzzes at each change and where to turn
 *   it off (the first one buzzed with no word). Back to Wellbeing, as the
 *   tab is named (was Noticing).
 *
 * 03 Oct 2026 v10
 *
 * v10 - W5-17 A11Y-W5. Time remaining is no longer a live region (it was
 *   read every second); each phase change still is.
 *
 * 02 Oct 2026 v9
 *
 * v9 - W4-18. The breath circle stays still under Reduce motion (it grew and
 *   shrank regardless).
 *
 * 30 Sep 2026 v8
 *
 * v8 - W3-20. The "+N credits" line is gone: a count nothing uses, beside a
 *   Community page that counts one credit per session (two on the Plan).
 *
 * v7 - P23. The safety note before a practice is worded for a practice
 *   ("Before your practice"), not for an exercise.
 *
 * 28 Sep 2026 v6
 *
 * v6 - SMOOTH-P4b. startBreathing(type, mins): Wellbeing's "Suggested
 *   now" Start goes straight into a running practice -- one tap, no
 *   picker, no duration step (spec 4.9). The safety gate still stands in
 *   front when it is due, exactly as on the picker route, and the
 *   practice starts once it is acknowledged.
 *
 * 28 Sep 2026 v5
 *
 * v5 - BREATH-CLAIMS (Smooth Path P0, C1). Every type's tagline,
 *   description and coach line now says what to do, plainly. They named
 *   a real person and institution ("Dr Andrew Weil's technique",
 *   "Researched at Stanford") and made body claims the app cannot stand
 *   behind: parasympathetic system, CO2 levels, HRV, vagus nerve, "the
 *   fastest known way to reduce stress". Same class as WEB-CLAIMS. The
 *   breathing patterns themselves are unchanged. The closing line no
 *   longer tells people what their nervous system will remember.
 *   See tools/verify-wellbeing-claims.mjs.
 *
 * 08 Sep 2026 v4
 *
 * v4 - A11Y-HEADER. The .workout-header-title span is an h1. It was a
 *   span in 11 views and a heading in none, while the rest of the app
 *   uses 48 h1 and 67 h2 -- the screen's title, styled and read as one,
 *   existing in presentation only. WCAG 2.2 AA 1.3.1. Nothing moves:
 *   session-shared.css v8 adds margin:0, which an h1 needs and a span
 *   does not.
 *
 * 15 Aug 2026 v3
 *
 * v3 - SHARED-1. Renders the end-of-session moments, so a first
 *   session that happens to be a breathing session is still marked.
 *
 * 23 Jul 2026 v2
 *
 * CHANGELOG
 * 23 Jul 2026 v2 - BUILD-3 Section 4. This file never imported
 *   session-guard.js, so the device back gesture during an active
 *   session bypassed the on-screen Exit button's existing partial-save
 *   logic (elapsed >= 30s -> logSession()) entirely - no warning, no
 *   save. Wired mountSessionGuard() to reuse that same threshold and
 *   function on the back-gesture path. On-screen button behaviour
 *   (instant exit, no confirmation card) is unchanged by design - only
 *   the back gesture, the previously-unprotected path, now shows a
 *   confirmation.
 * 21 May 2026 v1 - prior version.
 *
 * Five breathing types. All durations (1, 2, 3, 5, 10 minutes).
 * Guided visual + timer. Vibration API pulse on phase transitions.
 *
 * Breathing types:
 *   1. Box breathing       — 4s in / 4s hold / 4s out / 4s hold
 *   2. 4-7-8               — 4s in / 7s hold / 8s out
 *   3. Physiological sigh  — 2x in (nose) / long out (mouth)
 *   4. Resonance           — 5.5s in / 5.5s out (HRV optimised)
 *   5. Extended exhale     — 4s in / 6s out
 *
 * Route: "breathing-session"
 * Nav: hidden (session view)
 * Credits: 10 per minute completed
 */

import { store }  from "../store.js";
import { planLook } from "../plan-look.js";
import { lineIcon } from "../data/line-icons.js";
import { prefersReducedMotion, getDisplayPref, canVibrate } from "../display-prefs.js";
import { isGateDue, renderSafetyGate, attachSafetyGate } from "../safety-gate.js";
// SHARED-1. This view does not route to reflect.js, so it renders the
// moments itself. No exerciseIds: a breathing session has nothing to ask
// how it felt, so the baseline correctly does not appear, and mindful
// activity is uncapped so the pacing note does not either. What DOES
// appear is the first-session recognition -- persona 2.11 enters the
// product through this door and her first session must be marked.
import { renderSessionMoments } from "../data/session-moments.js";
import { router } from "../router.js";
import { mountSessionGuard, dismountSessionGuard } from "../session-guard.js";
import { runClock, stopClock } from "../session-clock.js";   // N0 TIMER-CLOCK

export const centered = false;

// ── State ─────────────────────────────────────────────────────────────────────
let phase          = "picker";    // "picker" | "duration" | "session" | "done"
let selectedType   = null;
let selectedMins   = null;
let sessionInterval = null;
let phaseInterval  = null;
let elapsed        = 0;           // total seconds elapsed
let totalSeconds   = 0;
let currentPhase   = null;        // current breath phase label
let phaseRemaining = 0;           // seconds left in current breath phase
let phaseIndex     = 0;           // index within breath cycle

// ── Breathing type definitions ────────────────────────────────────────────────

const TYPES = [
  {
    id:          "box",
    label:       "Box breathing",
    icon:        "◻",
    tagline:     "Even and steady",
    description: "Even counts: in, hold, out, hold. Four each.",
    coachIntro:  "Breathe in for 4, hold for 4, out for 4, hold for 4. Four even sides. If a count feels long, make all four shorter.",
    cycle: [
      { label: "Breathe in",  seconds: 4, cue: "Inhale slowly through your nose" },
      { label: "Hold",        seconds: 4, cue: "Chest open, shoulders down" },
      { label: "Breathe out", seconds: 4, cue: "Exhale fully and steadily" },
      { label: "Hold",        seconds: 4, cue: "Pause before the next breath" }
    ]
  },
  {
    id:          "478",
    label:       "4-7-8",
    icon:        "✦",
    tagline:     "A long, slow out-breath",
    description: "In for 4, hold for 7, out for 8. A longer hold and a long, slow out-breath.",
    coachIntro:  "4 in, 7 hold, 8 out. It can feel slow at first. If the hold is too long, shorten it — nothing needs to strain.",
    cycle: [
      { label: "Breathe in",  seconds: 4,  cue: "In through your nose, quietly" },
      { label: "Hold",        seconds: 7,  cue: "Hold gently — do not strain" },
      { label: "Breathe out", seconds: 8,  cue: "Out through your mouth, like a slow sigh" }
    ]
  },
  {
    id:          "sigh",
    label:       "Physiological sigh",
    icon:        "∿",
    tagline:     "Two in, one long out",
    description: "Two breaths in through the nose, the second a short top-up, then one long breath out.",
    coachIntro:  "Two short breaths in through the nose, the second one topping up the first, then a long breath out. You do this naturally sometimes without noticing.",
    cycle: [
      { label: "Inhale",        seconds: 2, cue: "In through your nose" },
      { label: "Top up",        seconds: 1, cue: "One more short inhale — fill the lungs" },
      { label: "Long exhale",   seconds: 6, cue: "Out slowly — let everything go" },
      { label: "Rest",          seconds: 2, cue: "Natural pause before the next breath" }
    ]
  },
  {
    id:          "resonance",
    label:       "Resonance breathing",
    icon:        "≋",
    tagline:     "Slow and even",
    description: "About five and a half seconds in, five and a half seconds out.",
    coachIntro:  "5.5 seconds in, 5.5 seconds out. Let it feel like a wave, rising and falling without effort.",
    cycle: [
      { label: "Breathe in",  seconds: 5.5, cue: "In through your nose, smooth and steady" },
      { label: "Breathe out", seconds: 5.5, cue: "Out through your nose or mouth, equally steady" }
    ]
  },
  {
    id:          "exhale",
    label:       "Extended exhale",
    icon:        "⟶",
    tagline:     "Out for longer than in",
    description: "Four seconds in, six seconds out.",
    coachIntro:  "Four seconds in, six seconds out. Let the out-breath lead.",
    cycle: [
      { label: "Breathe in",  seconds: 4, cue: "In through your nose" },
      { label: "Breathe out", seconds: 6, cue: "Out slowly — longer than the in-breath" }
    ]
  }
];

const DURATIONS = [
  { mins: 1,  label: "1 min",  desc: "Quick reset" },
  { mins: 2,  label: "2 min",  desc: "Short practice" },
  { mins: 3,  label: "3 min",  desc: "A real session" },
  { mins: 5,  label: "5 min",  desc: "Recommended" },
  { mins: 10, label: "10 min", desc: "Deep practice" }
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function vibrate(pattern) {
  if ("vibrate" in navigator) navigator.vibrate(pattern);
}

// ── Session engine ────────────────────────────────────────────────────────────

function startSession() {
  const type = TYPES.find(t => t.id === selectedType);
  if (!type) return;

  elapsed        = 0;
  totalSeconds   = selectedMins * 60;
  phaseIndex     = 0;
  phaseRemaining = type.cycle[0].seconds;
  currentPhase   = type.cycle[0];

  // Master clock — ticks every second. N0 TIMER-CLOCK: it reads the true
  // time since the start (session-clock.js), in the background too. The
  // breath phases below stay as ticks inside it.
  sessionInterval = runClock(0, 1, now => {
    elapsed = now;

    // Update overall progress bar
    const pct = Math.min(100, Math.round((elapsed / totalSeconds) * 100));
    const bar = document.getElementById("bs-progress-fill");
    if (bar) bar.style.width = pct + "%";

    // Update time remaining
    const remaining = Math.max(0, totalSeconds - elapsed);
    const el = document.getElementById("bs-time-remaining");
    if (el) el.textContent = formatTime(remaining);


    if (elapsed >= totalSeconds) {
      stopClock(sessionInterval);
      clearInterval(phaseInterval);
      sessionInterval = null;
      phaseInterval   = null;
      logSession();
      phase = "done";
      rerender();
      vibrate([200, 100, 200, 100, 200]);
    }
  });

  // Phase clock — advances breath cycle
  startPhase(type);
}

function startPhase(type) {
  const cycle = type.cycle;

  function tick() {
    const duration = cycle[phaseIndex].seconds;
    phaseRemaining = duration;
    currentPhase   = cycle[phaseIndex];

    // Announce phase to screen reader
    const phaseEl = document.getElementById("bs-phase-label");
    if (phaseEl) phaseEl.textContent = currentPhase.label;
    const cueEl = document.getElementById("bs-phase-cue");
    if (cueEl) cueEl.textContent = currentPhase.cue;

    // Animate the breath circle
    updateBreathCircle(currentPhase.label, duration);

    vibrate(50);

    phaseInterval = setInterval(() => {
      phaseRemaining--;
      const phasePct = Math.max(0, Math.round((phaseRemaining / duration) * 100));
      const fill = document.getElementById("bs-phase-fill");
      if (fill) fill.style.height = phasePct + "%";

      if (phaseRemaining <= 0) {
        clearInterval(phaseInterval);
        phaseIndex = (phaseIndex + 1) % cycle.length;
        tick();
      }
    }, 1000);
  }

  tick();
}

export function updateBreathCircle(phaseLabel, duration) {
  const circle = document.getElementById("bs-breath-circle");
  if (!circle) return;
  // W4-18. Under Reduce motion (the phone's or Display's) the circle stays
  // still; the phase words and the timer carry the breath.
  if (prefersReducedMotion()) {
    circle.style.transition = "none";
    circle.style.transform = "scale(1)";
    return;
  }
  const label = phaseLabel.toLowerCase();
  if (label.includes("in") || label.includes("inhale") || label.includes("top")) {
    circle.style.transform = "scale(1.35)";
    circle.style.transition = `transform ${duration}s ease-in-out`;
  } else if (label.includes("out") || label.includes("exhale")) {
    circle.style.transform = "scale(0.75)";
    circle.style.transition = `transform ${duration}s ease-in-out`;
  } else {
    // Hold / rest — stay at current size
    circle.style.transition = "none";
  }
}

// W6-9. Left part-way: saved as what was done (it was saved as the full
// length, completed, after 40 seconds). Finished: the full length.
function logSession(partialSeconds = null) {
  // PT-6, 12 Aug 2026. This wrote straight to activityLog with
  // store.set(), bypassing store.logActivity() and therefore all three
  // of its guards:
  //
  //   1. The 10-second dedupe window, which exists specifically to stop
  //      the duplicate-write bug found in session B3-3. This function is
  //      called from THREE places (the completion handler and two exit
  //      paths at :460 and :503), so it was the most exposed of the
  //      bypassing views, not the least.
  //   2. The empty-partial guard added in store.js v24 after Graeme
  //      backed straight out of a session and it saved anyway.
  //   3. The exerciseHistory write, so breathing practices never became
  //      familiar and continuity-aware selection could not see them.
  //
  // Same fields, same id shape, one shared write path.
  const today = new Date().toISOString().split("T")[0];
  const nowIso = new Date().toISOString();
  store.logActivity({
    id:           today + "-breathing-" + Math.random().toString(36).slice(2, 6),
    date:         today,
    type:         "mindfulness",
    name:         `${TYPES.find(t => t.id === selectedType)?.label || "Breathing"} — ${partialSeconds == null ? selectedMins : Math.max(1, Math.round(partialSeconds / 60))} min`,
    durationMins: partialSeconds == null ? selectedMins : Math.max(1, Math.round(partialSeconds / 60)),
    source:       "self-directed",
    status:       partialSeconds == null ? "completed" : "partial",
    completedAt:  nowIso,
    sessionEnd:   nowIso
  });

}

function resetSession() {
  dismountSessionGuard();
  if (sessionInterval) { stopClock(sessionInterval); sessionInterval = null; }
  if (phaseInterval)   { clearInterval(phaseInterval);   phaseInterval   = null; }
  phase        = "picker";
  selectedType = null;
  selectedMins = null;
  elapsed      = 0;
}

/** The practices, for Wellbeing's suggestion to name. */
export const BREATHING_TYPES = TYPES;

/** Set when a practice is started from outside; onMount starts the clock. */
let pendingStart = false;

/**
 * SMOOTH-P4b. Start a practice from Wellbeing in one tap. Sets the
 * choice, then navigates; onMount begins the session once the screen
 * (or the safety gate in front of it) is up.
 */
export function startBreathing(typeId, mins) {
  if (!TYPES.some(t => t.id === typeId)) return false;
  resetSession();
  selectedType = typeId;
  selectedMins = Number(mins) || 3;
  phase        = "session";
  pendingStart = true;
  router.navigate("breathing-session");
  return true;
}

// ── Render ────────────────────────────────────────────────────────────────────

export function render() {
  if (phase === "picker")   return renderPicker();
  if (phase === "duration") return renderDuration();
  // SAFETY-GATE, GATE-ALL 16 Sep 2026. Breathing is IN, and it is the
  // one that reads oddly. It is in because the text says stop if
  // something hurts and get seen if it persists, and somebody lying on
  // their back breathing is not a place where that stops being true. A
  // list that trims the quiet ones invites the next person to trim
  // further.
  if (phase === "session" && isGateDue()) {
    return `<div class="view">${renderSafetyGate({ practice: true })}</div>`;
  }
  if (phase === "session")  return renderSession();
  if (phase === "done")     return renderDone();
  return renderPicker();
}

// v14. The Plan's look: one place for the way back and the root's class.
const _look = () => (planLook() ? " is-plan" : "");
const _back = (label, free) => (planLook() ? `<button class="btn btn-ghost plan-back" id="bs-back-btn" aria-label="${label}">‹ Back</button>` : free);

function renderPicker() {
  return `
    <div class="view breathing-view${_look()}">

      <div class="workout-header">
        ${_back("Back to Wellbeing", `<button class="btn btn-ghost" id="bs-back-btn" aria-label="Back to Wellbeing">
          ← Back
        </button>`)}
        <h1 class="workout-header-title">Breathing</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-128.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">
          Choose one. The best one is the one you'll do.
        </p>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-3);" data-guide-target="bs-types">
        ${TYPES.map(t => `
          <button class="card bs-type-card" data-type="${t.id}"${/^[a-z]+$/.test(t.id) ? ` data-guide-target="bs-type-${t.id}"` : ""}
                  style="display: flex; align-items: flex-start; gap: var(--space-4); text-align: left; width: 100%; cursor: pointer; background: var(--color-surface);"
                  aria-label="${t.label}: ${t.tagline}">
            ${planLook() ? `<span class="kind-tile k-green" aria-hidden="true">${lineIcon("breath")}</span>` : `<span style="font-size: 1.75rem; flex-shrink: 0; line-height: 1.2; margin-top: 2px;" aria-hidden="true">${t.icon}</span>`}
            <div style="flex: 1; min-width: 0;">
              <p style="font-size: var(--text-base); font-weight: var(--font-semibold); margin-bottom: var(--space-1);">${t.label}</p>
              <p class="text-secondary" style="font-size: var(--text-sm); margin-bottom: var(--space-1);">${t.tagline}</p>
              <p class="text-muted" style="font-size: var(--text-xs);">${t.description}</p>
            </div>
            <span style="color: var(--color-primary); font-size: 1.25rem; flex-shrink: 0; margin-top: 2px;" aria-hidden="true">›</span>
          </button>
        `).join("")}
      </div>

    </div>
  `;
}

function renderDuration() {
  const type = TYPES.find(t => t.id === selectedType);
  return `
    <div class="view breathing-view${_look()}">

      <div class="workout-header">
        ${_back("Back to type picker", `<button class="btn btn-ghost" id="bs-back-btn" aria-label="Back to type picker">
          ← Back
        </button>`)}
        <h1 class="workout-header-title">${type?.label || "Breathing"}</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-128.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">${type?.coachIntro || ""}</p>
      </div>

      <p class="text-secondary text-sm" style="margin-bottom: var(--space-3);">
        How long would you like to practice?
      </p>

      <div style="display: flex; flex-direction: column; gap: var(--space-3);"
           role="group" aria-label="Choose duration" data-guide-target="bs-durations">
        ${DURATIONS.map(d => `
          <button class="card bs-duration-btn" data-mins="${d.mins}"
                  style="display: flex; align-items: center; justify-content: space-between; text-align: left; width: 100%; cursor: pointer;"
                  aria-label="${d.label}: ${d.desc}">
            <div>
              <span style="font-size: var(--text-lg); font-weight: var(--font-semibold);">${d.label}</span>
              <span class="text-secondary" style="font-size: var(--text-sm); margin-left: var(--space-2);">${d.desc}</span>
            </div>
            ${d.mins === 5 ? '<span style="font-size: var(--text-xs); color: var(--color-primary);">Recommended</span>' : ""}
          </button>
        `).join("")}
      </div>

    </div>
  `;
}

function renderSession() {
  const type = TYPES.find(t => t.id === selectedType);
  const firstPhase = type?.cycle[0];
  return `
    <div class="view breathing-view breathing-view--session${_look()}">

      <!-- Progress bar across top -->
      <div class="bs-top-progress" role="progressbar"
           aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"
           aria-label="Breathing session progress">
        <div class="bs-progress-fill" id="bs-progress-fill" style="width: 0%"></div>
      </div>

      <div class="bs-session-header">
        ${planLook() ? `<button class="btn btn-ghost btn-small plan-exit" id="bs-exit-btn" aria-label="Exit breathing session">Exit</button>` : `<button class="btn btn-ghost btn-small" id="bs-exit-btn" aria-label="Exit breathing session">
          Exit
        </button>`}
        <span class="text-sm text-muted" id="bs-time-remaining" role="timer">
          ${formatTime(selectedMins * 60)}
        </span>
      </div>
      ${planLook() ? `<h1>${type?.label || "Breathing"}</h1>` : ""}
      ${getDisplayPref("vibration") !== "off" && canVibrate() ? `
      <p class="text-muted text-sm" style="text-align: center; margin: var(--space-2) 0 0;">
        Your phone buzzes gently at each change of breath. You can turn that off in Settings, Display, Vibration.
      </p>` : ""}

      <!-- Breath circle -->
      <div class="bs-circle-container" aria-hidden="true">
        <div class="bs-breath-circle" id="bs-breath-circle"></div>
      </div>

      <!-- Phase label and cue -->
      <div class="bs-phase-info" aria-live="polite" aria-atomic="true">
        <p class="bs-phase-label" id="bs-phase-label">
          ${firstPhase?.label || "Breathe in"}
        </p>
        <p class="bs-phase-cue text-sm text-muted" id="bs-phase-cue">
          ${firstPhase?.cue || ""}
        </p>
      </div>

      <!-- Session type label -->
      <p class="text-xs text-muted" style="text-align: center; margin-top: var(--space-4);">
        ${type?.label || ""}
      </p>

    </div>
  `;
}

function renderDone() {
  const type = TYPES.find(t => t.id === selectedType);
  const name = store.get("name") || "";
  return `
    <div class="view breathing-view${_look()}"${planLook() ? "" : ` style="text-align: center;"`}>
      ${planLook() ? `<h1 tabindex="-1">Breathing done.</h1>` : ""}

      ${renderSessionMoments({})}

      <div class="card card-coach" style="margin-top: var(--space-8);">
        <img src="assets/images/logo-icon-128.png" alt="" class="coach-icon-small" aria-hidden="true">
        <div>
          <p class="coach-message-text">
            ${name ? name + " — " : ""}${selectedMins} ${selectedMins === 1 ? "minute" : "minutes"} of ${type?.label?.toLowerCase() || "breathing"}.
            That time was yours.
          </p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-6);">
        <button class="btn btn-primary btn-full" id="bs-again-btn">
          Another session
        </button>
        ${planLook() ? `<button class="btn btn-secondary btn-full" id="bs-home-btn" aria-label="Done, back to Wellbeing">Done</button>` : `<button class="btn btn-ghost btn-full" id="bs-home-btn">
          Back to Wellbeing
        </button>`}
      </div>

    </div>
  `;
}

// ── Rerender ──────────────────────────────────────────────────────────────────

function rerender() {
  const main = document.getElementById("main-content");
  if (main) {
    main.innerHTML = render();
    onMount();
  }
}

// ── Mount ─────────────────────────────────────────────────────────────────────

export function onMount() {
  // SAFETY-GATE, GATE-ALL. Early return -- with the gate up there is no
  // breathing UI for anything below to bind to.
  if (phase === "session" && isGateDue()) {
    attachSafetyGate(document.getElementById("app") || document, {
      surface: "breathing-session",
      onAcknowledge: () => rerender(),
      onLeave:       () => router.navigate("today"),
    });
    return;
  }

  // 23 Jul 2026 v2 (BUILD-3 Section 4): this file never imported
  // session-guard.js, so the device back gesture during an active session
  // bypassed the on-screen Exit button's existing partial-save logic
  // (elapsed >= 30s -> logSession()) entirely - no warning, no save.
  // Wired here to reuse that same threshold and function on the
  // back-gesture path. On-screen Exit button behaviour (instant exit, no
  // confirmation card) is unchanged by design - only the back gesture,
  // the previously-unprotected path, now shows a confirmation.
  mountSessionGuard({
    isActive: () => phase === "session",
    label:    "breathing session",
    onExit:   () => {
      if (elapsed >= 30) logSession(elapsed);
      resetSession();
      router.navigate("noticing");
    }
  });

  // SMOOTH-P4b. Started from Wellbeing: the clock begins now, once.
  if (phase === "session" && pendingStart && !sessionInterval) {
    pendingStart = false;
    requestAnimationFrame(() => startSession());
  }

  // Back button
  document.getElementById("bs-back-btn")?.addEventListener("click", () => {
    if (phase === "picker") {
      router.navigate("noticing");
    } else {
      phase = phase === "duration" ? "picker" : "picker";
      rerender();
    }
  });

  // Type selection
  document.querySelectorAll(".bs-type-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedType = btn.dataset.type;
      phase        = "duration";
      rerender();
    });
  });

  // Duration selection — start session
  document.querySelectorAll(".bs-duration-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedMins = parseInt(btn.dataset.mins);
      phase        = "session";
      rerender();
      // Start after render so DOM is ready
      requestAnimationFrame(() => startSession());
    });
  });

  // Exit during session
  document.getElementById("bs-exit-btn")?.addEventListener("click", () => {
    if (sessionInterval) stopClock(sessionInterval);
    if (phaseInterval)   clearInterval(phaseInterval);
    sessionInterval = null;
    phaseInterval   = null;
    // Log partial if >30 seconds elapsed
    if (elapsed >= 30) logSession(elapsed);
    resetSession();
    router.navigate("noticing");
  });

  // Done screen
  document.getElementById("bs-again-btn")?.addEventListener("click", () => {
    resetSession();
    rerender();
  });

  document.getElementById("bs-home-btn")?.addEventListener("click", () => {
    resetSession();
    router.navigate("noticing");
  });
}

// Called by router.navigate() before leaving this view — stops active timers
export function onUnmount() {
  if (sessionInterval) { stopClock(sessionInterval); sessionInterval = null; }
  if (phaseInterval)   { clearInterval(phaseInterval);   phaseInterval   = null; }
  // v18. Lengths left before starting: next time, Breathing opens on its types.
  if (phase === "duration") { phase = "picker"; selectedType = null; selectedMins = null; }
}
