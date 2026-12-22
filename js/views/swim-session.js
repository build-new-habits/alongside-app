/**
 * swim-session.js - Guided Swim Session
 *
 * 21 Dec 2026 v13
 *
 * v13 - SCREEN-TOP (Graeme, 21 Dec). Says which step it is on (markStep), so
 *   each step opens at the top (js/screen-top.js). Nothing else changes.
 *
 * 12 Dec 2026 v12
 *
 * v12 - HEALTH-CLAIMS (Graeme, 12 Dec). The sore lower back note no longer
 *   says the back benefits or that backstroke decompresses the spine.
 *   Old words archived in BNH-Files. Gate verify-session-claims.
 *
 * 04 Dec 2026 v11
 *
 * v11 - N0 TIMER-CLOCK. The session's time keeps true time, in the
 *   background too (session-clock.js): it counts up from the start, less any
 *   time paused, and each tick (or coming back to the app) only redraws.
 *
 * 31 Oct 2026 v10
 *
 * v10 - STAGE PATH Session 9 (CLOSE; P-12 F4, F5; Graeme, 31 Oct: "‹ Back,
 *   Exit in a session", "24 px, left"). On the Plan only: before the swim
 *   starts the way back says "‹ Back" (the first screen said Exit); once it
 *   has started, Exit; the house is not drawn beside either; the done
 *   screen's heading is the page heading at the left (it was a centred
 *   line), and its last button says Done (it said "Back to today"; it
 *   still goes there). Free unchanged.
 *
 * 31 Oct 2026 v9
 *
 * v9 - STAGE PATH Session 8 (P-8; P-12, Graeme 29 Oct: the new look is the
 *   Plan's only, "It's the same thing, but it doesn't look like it"). On the
 *   Plan this room takes the new look: the heading at the left at the page
 *   size, the coach's words without the avatar card, and line icons in place
 *   of the emoji (is-plan, path.css). One tier check (_plan); Free's render
 *   is unchanged, byte for byte.
 *
 * 18 Oct 2026 v8
 *
 * v8 - OLD-CREDITS-TIDY (Graeme, 18 Oct: "You do those things"). The
 *   older per-session credit count is no longer written (totalCredits,
 *   lastWorkoutCredits, lastWorkoutName, an entry's creditsEarned): nothing
 *   read it since August. The social action credits (community.credits,
 *   store.logActivity) are unchanged. As it was: BNH-Files
 *   Archive/DEVICE-662/OLD-CREDITS-TIDY.
 *
 * 04 Oct 2026 v7
 *
 * v7 - W6-2 and W6-5. Before a swim starts a Bad day asks first. Exit pauses
 *   and Stay in session carries on. The exit card offers to save or not.
 *
 * 30 Sep 2026 v6
 *
 * v6 - W3-20. The "+N credits" line is gone: a count nothing uses, beside a
 *   Community page that counts one credit per session (two on the Plan).
 *
 * v5 - P25. A leftover entry from the last session is not spread into
 *   this one: store.pendingActivityEntry() decides (id and exercises
 *   were carried over).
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
 * 23 Jul 2026 v3
 *
 * CHANGELOG
 * 23 Jul 2026 v3 - BUILD-3 exit-guard audit fix. onExit (mountSessionGuard)
 *   was navigating to reflect.js without ever calling savePartialSession()
 *   first - the on-screen Exit button (showExitConfirm) called it
 *   correctly, but the device back-gesture path silently dropped partial
 *   progress. Fixed to match yoga-session.js v4's confirmed-working
 *   pattern exactly. Bundled while the file was open: endSession() and
 *   savePartialSession() migrated from direct activityLog writes to
 *   store.logActivity() (dedupe-guarded shared path, store.js v10).
 * 19 May 2026 v2 - prior version.
 *
 * Stroke selector, session type (steady or intervals), 4 durations.
 * Timed session with timed coaching prompts. Condition-aware.
 *
 * Strokes: freestyle | breaststroke | backstroke | mixed
 * Types: steady | intervals
 * Durations: 20 / 30 / 40 / 60 minutes
 *
 * Route: swim-session
 * Nav: hidden (session view)
 * Credits: 50 base + 10 per prompt dismissed
 */

import { markStep } from "../screen-top.js";
import { store } from "../store.js";
import { isPremium } from "../auth.js";
import { lineIcon } from "../data/line-icons.js";

// STAGE PATH P-8 / P-12. The Plan's look: one tier check, a class and line icons.
const _plan = () => isPremium();
const _planCls = () => (_plan() ? " is-plan" : "");
const _icon = t => (_plan() ? lineIcon("swim", 22) : t.icon);
import { isGateDue, renderSafetyGate, attachSafetyGate } from "../safety-gate.js";
import { renderLogBlock, attachLogEvents } from "../session-log.js";
import { mountSessionGuard, dismountSessionGuard } from "../session-guard.js";
import { runClock, stopClock, holdClock, resumeClock } from "../session-clock.js";   // N0 TIMER-CLOCK
import { badDayIds, renderBadDayDoor, wireBadDayDoor } from "./bad-day-door.js";

export const centered = false;

// ── State ─────────────────────────────────────────────────────────────────────
let phase          = "stroke";  // "stroke" | "type" | "duration" | "overview" | "swimming" | "done"
let selectedStroke = null;
let selectedType   = null;
let selectedMins   = null;
let sessionTimer   = null;
let elapsed        = 0;
let paused         = false;
let sessionStarted = false;
let promptIndex    = 0;
let activePrompt   = null;

const STROKES = [
  { id: "freestyle",    label: "Freestyle",    icon: "\uD83C\uDFCA", description: "Front crawl — most efficient stroke for fitness" },
  { id: "breaststroke", label: "Breaststroke", icon: "\uD83D\uDC38", description: "Lower intensity, good for technique focus" },
  { id: "backstroke",   label: "Backstroke",   icon: "\u2B07\uFE0F",  description: "Great for posture and upper back" },
  { id: "mixed",        label: "Mixed",        icon: "\uD83C\uDF00",  description: "Rotate strokes each length" },
];

const SESSION_TYPES = [
  { id: "steady",    label: "Steady swim",  icon: "\uD83C\uDF0A", description: "Consistent effort throughout" },
  { id: "intervals", label: "Intervals",   icon: "\u26A1",        description: "Hard lengths, easy lengths alternating" },
];

const DURATIONS = [
  { mins: 20, label: "20 min" },
  { mins: 30, label: "30 min" },
  { mins: 40, label: "40 min" },
  { mins: 60, label: "60 min" },
];

const PROMPTS = {
  steady: [
    { text: "Check your stroke rate. Steady and controlled is better than fast and sloppy.", action: "On it" },
    { text: "Breathe on every two strokes if freestyle. Every three if comfortable.", action: "Breathing" },
    { text: "Reach long on each stroke. Full extension before the pull.", action: "Extending" },
    { text: "Kick from the hip, not the knee. Ankles loose.", action: "Adjusted" },
    { text: "Halfway. Maintain your effort level.", action: "Holding it" },
    { text: "Focus on your turns. A clean turn saves energy.", action: "On it" },
    { text: "You are building cardiovascular fitness and muscular endurance simultaneously.", action: "Keep going" },
  ],
  intervals: [
    { text: "Hard length now. Push the effort to about 80%.", action: "Working" },
    { text: "Easy length. Technical focus only.", action: "Easy now" },
    { text: "Hard again. Maintain your form even when tired.", action: "Pushing" },
    { text: "Easy. Use this to recover fully.", action: "Recovering" },
    { text: "Keep alternating. The contrast between effort and recovery is the training.", action: "On it" },
    { text: "Final hard efforts. Everything you have left.", action: "Final push" },
    { text: "Easy to the finish. Smooth strokes.", action: "Easing in" },
  ]
};

function formatMMSS(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function buildConditionNote() {
  const conditions = store.get("conditions")          || [];
  const painScores = store.get("conditionPainScores") || {};
  const notes = [];
  conditions.forEach(id => {
    const pain = painScores[id] || 0;
    if (pain < 3) return;
    if (id.includes("shoulder")) notes.push("With your shoulder, avoid butterfly and high-intensity freestyle. Breaststroke or backstroke are safer today.");
    if (id.includes("lower-back")) notes.push("Many people find swimming a comfortable way to move with a sore lower back. Backstroke keeps your back long, with the water holding you.");
    if (id.includes("knee")) notes.push("Avoid breaststroke kick if your knee is painful \u2014 it places stress on the medial ligament. Freestyle kick is fine.");
  });
  return notes.length > 0 ? notes.join(" ") : null;
}

// W6-2. Before a swim starts, a Bad day asks first, as every other door does.
const _beforeStart = () => ["stroke", "type", "duration", "overview"].includes(phase) || (phase === "swimming" && !sessionStarted);

export function render() {
  if (_beforeStart() && badDayIds().length) return renderBadDayDoor("Before you swim");
  if (phase === "stroke")   return renderStrokeSelector();
  if (phase === "type")     return renderTypeSelector();
  if (phase === "duration") return renderDurationSelector();
  // SAFETY-GATE, GATE-ALL 16 Sep 2026. On the OVERVIEW phase, not the
  // active one. These are continuous activities with no indexed first
  // exercise, so "before exercise 1" has no meaning here -- the honest
  // equivalent is the last screen before the movement starts.
  if (phase === "overview" && isGateDue()) {
    return `<div class="view">${renderSafetyGate()}</div>`;
  }
  if (phase === "overview") return renderSwimOverview();
  if (phase === "swimming") return renderSwimming();
  if (phase === "done")     return renderDone();
  return renderStrokeSelector();
}

function renderStrokeSelector() {
  const name = store.get("name") || "";
  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ss-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ss-back-btn" aria-label="Exit">Exit</button>`}
        <h1 class="workout-header-title">Swim</h1>
      </div>
      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">${name ? name + ". " : ""}What stroke today?</p>
      </div>
      <div class="ws-type-grid" role="group" aria-label="Choose stroke">
        ${STROKES.map(s => `
          <button class="ws-type-card" data-stroke="${s.id}" aria-label="${s.label}: ${s.description}">
            <span class="ws-type-icon" aria-hidden="true">${_icon(s)}</span>
            <span class="ws-type-label">${s.label}</span>
            <span class="ws-type-desc">${s.description}</span>
          </button>
        `).join("")}
      </div>
    </div>`;
}

function renderTypeSelector() {
  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ss-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ss-back-btn" aria-label="Back">Back</button>`}
        <h1 class="workout-header-title">Swim</h1>
      </div>
      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">Steady or intervals?</p>
      </div>
      <div class="ws-type-grid" role="group" aria-label="Choose session type">
        ${SESSION_TYPES.map(t => `
          <button class="ws-type-card" data-session-type="${t.id}" aria-label="${t.label}: ${t.description}">
            <span class="ws-type-icon" aria-hidden="true">${_icon(t)}</span>
            <span class="ws-type-label">${t.label}</span>
            <span class="ws-type-desc">${t.description}</span>
          </button>
        `).join("")}
      </div>
    </div>`;
}

function renderDurationSelector() {
  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ss-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ss-back-btn" aria-label="Back">Back</button>`}
        <h1 class="workout-header-title">Swim</h1>
      </div>
      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">How long today?</p>
      </div>
      <div class="ws-duration-grid" role="group" aria-label="Choose duration">
        ${DURATIONS.map(d => `
          <button class="ws-duration-card" data-mins="${d.mins}" aria-label="${d.label}">
            <span class="ws-duration-label">${d.label}</span>
          </button>
        `).join("")}
      </div>
    </div>`;
}

function renderSwimOverview() {
  const stroke = STROKES.find(s => s.id === selectedStroke);
  const stype  = SESSION_TYPES.find(t => t.id === selectedType);
  const prompts = PROMPTS[selectedType] || PROMPTS.steady;
  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ss-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ss-back-btn" aria-label="Back">\u2190 Back</button>`}
        <h1 class="workout-header-title">${stroke?.label || "Swim"} \u2014 ${selectedMins} min</h1>
      </div>
      <div class="card card-coach" style="margin-bottom: var(--space-4);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">${stype?.label || "Swim"} session. ${selectedMins} minutes. I will check in with prompts as you swim.</p>
        <p class="text-sm text-muted" style="margin-top: var(--space-2);">
          ${prompts.length} prompts during your session. You can dismiss each one to continue.
        </p>
      </div>
      <div class="card" style="padding: var(--space-4);">
        <h3 style="font-size: var(--text-sm); color: var(--color-primary); margin-bottom: var(--space-3);">What I will prompt you with</h3>
        <div style="display: flex; flex-direction: column; gap: var(--space-3);">
          ${prompts.slice(0, 4).map(p => `
            <div style="border-left: 2px solid var(--color-border); padding-left: var(--space-3);">
              <p class="text-sm text-secondary">${p.text}</p>
            </div>
          `).join("")}
        </div>
      </div>
      <button class="btn btn-primary btn-large btn-full" id="ss-start-swim-btn" style="margin-top: var(--space-6);">Let\u2019s go</button>
    </div>
  `;
}

function renderSwimming() {
  const totalSecs = selectedMins * 60;
  const remaining = Math.max(0, totalSecs - elapsed);
  const pct       = Math.round((elapsed / totalSecs) * 100);
  const stroke    = STROKES.find(s => s.id === selectedStroke);
  const condNote  = buildConditionNote();

  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-exit" id="ss-exit-btn" aria-label="End session">Exit</button>` : `<button class="btn btn-ghost" id="ss-exit-btn" aria-label="End session">Exit</button>`}
        <h1 class="workout-header-title">${stroke?.label || "Swim"}</h1>
      </div>
      <div class="workout-progress-bar" role="progressbar"
           aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <div class="workout-progress-fill" style="width: ${pct}%"></div>
      </div>
      <div class="ws-timer-block">
        <div class="ws-timer-value" id="ss-timer-display">${formatMMSS(remaining)}</div>
        <div class="ws-timer-label">remaining</div>
      </div>
      ${activePrompt ? `
        <div class="card ws-prompt-card" role="status" aria-live="polite">
          <p class="ws-prompt-text">${activePrompt.text}</p>
          <button class="btn btn-ghost btn-sm ws-prompt-dismiss" id="ss-prompt-dismiss"
                  aria-label="Acknowledge">
            ${activePrompt.action || "Got it"}
          </button>
        </div>
      ` : `
        <div class="card ws-active-card">
          <p class="text-secondary text-sm" style="text-align: center; padding: var(--space-2) 0;">
            ${!sessionStarted
              ? (condNote || "I\u2019ll check in with you as you swim.")
              : "Keep going. I\u2019ll check in along the way."}
          </p>
        </div>
      `}
      <div class="ws-controls">
        ${!sessionStarted
          ? `<button class="btn btn-primary btn-large btn-full" id="ss-start-btn">Start swim</button>`
          : `<button class="btn ${paused ? "btn-primary" : "btn-secondary"} btn-large btn-full"
                     id="ss-pause-btn" aria-label="${paused ? "Resume" : "Pause"}">
               ${paused ? "Resume" : "Pause"}
             </button>`}
      </div>
    </div>`;
}

// LOG-4. These views log against the ACTIVITY, not an exercise -- there is
// no exercise object here and store.logLift() is keyed by id. A stable
// synthetic id per activity type means "last time" is a real comparable
// note rather than one orphaned entry per session.
const LOG_SUBJECT = { id: "activity-swim", name: "Swim", equipment: [] };

function renderDone() {
  const name = store.get("name") || "";
  const mins = Math.floor(elapsed / 60);
  return `
    <div class="view walk-session-view${_planCls()}"${_plan() ? "" : ` style="text-align: center;"`}>
      <div class="card card-coach" style="margin-top: var(--space-8);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <div>
          ${_plan() ? `<h1 tabindex="-1">Swim done.</h1>` : `<h2 style="color: var(--color-primary); margin-bottom: var(--space-2);">Swim done.</h2>`}
          <p class="coach-message-text">
            ${name ? name + " \u2014 " : ""}${mins} minutes in the water. Swimming trains the cardiovascular system and the whole body simultaneously. Good session.
          </p>
        </div>
      </div>
      ${renderLogBlock(LOG_SUBJECT, "swim-log", "lengths")}

      <div style="display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-6);">
        <button class="btn btn-primary btn-full" id="ss-reflect-btn">How did that feel?</button>
        ${_plan() ? `<button class="btn btn-secondary btn-full" id="ss-home-btn">Done</button>` : `<button class="btn btn-ghost btn-full" id="ss-home-btn">Back to today</button>`}
      </div>
    </div>`;
}

// N0 TIMER-CLOCK. Pausing holds the clock where it is; carrying on starts
// it again from there, so time paused is never counted.
function setPaused(v) {
  paused = !!v;
  if (paused) holdClock(sessionTimer); else resumeClock(sessionTimer);
}

function startSession() {
  sessionStarted = true;
  paused         = false;
  const totalSecs  = selectedMins * 60;
  const freqSecs   = selectedType === "intervals" ? 4 * 60 : 8 * 60;
  let nextPromptAt = freqSecs;

  sessionTimer = runClock(elapsed, 1, now => {
    if (paused) return;
    elapsed = now;
    const remaining = Math.max(0, totalSecs - elapsed);
    const timerEl = document.getElementById("ss-timer-display");
    if (timerEl) timerEl.textContent = formatMMSS(remaining);
    const bar = document.querySelector(".workout-progress-fill");
    if (bar) bar.style.width = `${Math.min(100, Math.round((elapsed / totalSecs) * 100))}%`;

    if (elapsed >= nextPromptAt && !activePrompt && elapsed < totalSecs - 120) {
      const pool = PROMPTS[selectedType] || PROMPTS.steady;
      activePrompt = pool[promptIndex % pool.length];
      promptIndex++;
      nextPromptAt += freqSecs;
      if ("vibrate" in navigator) navigator.vibrate([100, 50, 100]);
      rerender();
    }
    if (elapsed >= totalSecs) endSession();
  });
  rerender();
}

function endSession() {
  if (sessionTimer) { stopClock(sessionTimer); sessionTimer = null; }

  // 23 Jul 2026 v3 (BUILD-3): migrated to store.logActivity(), matching
  // yoga-session.js v4's confirmed-working pattern.
  // P25. Only a genuinely pending entry: the leftover of the last
  // session carried its id and exercises into this one.
  const pending = store.pendingActivityEntry();
  const nowIso  = new Date().toISOString();

  const activityEntry = store.logActivity({
    ...(pending || { type: "swim", source: "self-directed" }),
    type:          "swim",
    sessionEnd:    nowIso,
    completedAt:   nowIso,
    status:        "completed",
    durationMins:  Math.floor(elapsed / 60),
  });

  if (activityEntry) {
    store.set("currentActivityEntry", activityEntry);
  }

  phase = "done";
  rerender();
}

function resetSession() {
  dismountSessionGuard();
  if (sessionTimer) { stopClock(sessionTimer); sessionTimer = null; }
  phase = "stroke"; selectedStroke = null; selectedType = null;
  selectedMins = null; elapsed = 0; paused = false;
  sessionStarted = false; promptIndex = 0; activePrompt = null;
}

// ── Exit confirmation overlay ──────────────────────────────────────────────
// Shown when user taps Exit during an active session.
// Replaces browser confirm() with a coach-voiced in-app card.

function showExitConfirm() {
  // W6-5. Paused, not stopped: Stay in session carries on where it was.
  // (It cleared the timer, and Stay only removed the card, so the session
  // froze: no prompts, no end, and a part saved for the whole.)
  const wasPaused = paused;
  setPaused(true);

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
          Hold on — leave this swim? You can save what you’ve done so far, or leave without saving it.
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
        <button class="btn btn-ghost btn-full session-exit-discard" id="exit-confirm-discard"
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
    paused = wasPaused;   // W6-5
    setPaused(paused);    // N0 TIMER-CLOCK: the clock carries on too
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

// 23 Jul 2026 v3 (BUILD-3): migrated to store.logActivity(), matching
// yoga-session.js v4's confirmed-working pattern. `elapsed` is a genuine
// running counter in this file, so durationMins is computed for real.
function savePartialSession() {
  // P25. Only a genuinely pending entry: the leftover of the last
  // session carried its id and exercises into this one.
  const pending = store.pendingActivityEntry();
  const nowIso  = new Date().toISOString();

  const activityEntry = store.logActivity({
    ...(pending || { type: "swim", source: "self-directed" }),
    type:          "swim",
    sessionEnd:    nowIso,
    completedAt:   nowIso,
    status:        "partial",
    durationMins:  Math.floor(elapsed / 60),
  });

  if (activityEntry) {
    store.set("currentActivityEntry", activityEntry);
  }
}


function rerender() {
  const main = document.getElementById("main-content");
  if (main) { main.innerHTML = render(); onMount(); }
}

export function onMount() {
  markStep(phase);   // SCREEN-TOP
  if (_beforeStart() && badDayIds().length) {
    wireBadDayDoor(document.getElementById("main-content") || document, resetSession);
    return;
  }
  // SAFETY-GATE. Bound before the session controls; with the gate up
  // there is no overview, timer or log block for them to find.
  if (phase === "overview" && isGateDue()) {
    attachSafetyGate(document.getElementById("app") || document, {
      surface: "swim-session",
      onAcknowledge: () => router.navigate("swim-session"),
      onLeave:       () => router.navigate("today"),
    });
    return;
  }

  // LOG-4. Only present on the done screen; attachLogEvents() no-ops when
  // the block is absent and guards double-binding when it is not.
  attachLogEvents(LOG_SUBJECT, "swim-log");

  mountSessionGuard({
    isActive: () => phase === "swimming" && sessionStarted,
    label:    "swim",
    onExit:   () => { savePartialSession(); resetSession(); router.navigate("reflect"); }
  });
  document.getElementById("ss-back-btn")?.addEventListener("click", () => {
    if (phase === "stroke")   { resetSession(); router.navigate("today"); }
    else if (phase === "type")     { phase = "stroke";   rerender(); }
    else if (phase === "duration") { phase = "type";     rerender(); }
    else if (phase === "overview") { phase = "duration"; rerender(); }
  });
  document.getElementById("ss-exit-btn")?.addEventListener("click", showExitConfirm);
  document.querySelectorAll("[data-stroke]").forEach(btn => {
    btn.addEventListener("click", () => { selectedStroke = btn.dataset.stroke; phase = "type"; rerender(); });
  });
  document.querySelectorAll("[data-session-type]").forEach(btn => {
    btn.addEventListener("click", () => { selectedType = btn.dataset.sessionType; phase = "duration"; rerender(); });
  });
  document.querySelectorAll(".ws-duration-card").forEach(btn => {
    btn.addEventListener("click", () => { selectedMins = parseInt(btn.dataset.mins); phase = "overview"; rerender(); });
  });
  document.getElementById("ss-start-btn")?.addEventListener("click", startSession);
  document.getElementById("ss-start-swim-btn")?.addEventListener("click", () => { phase = "swimming"; rerender(); });
  document.getElementById("ss-pause-btn")?.addEventListener("click", () => { setPaused(!paused); rerender(); });
  document.getElementById("ss-prompt-dismiss")?.addEventListener("click", () => { activePrompt = null; rerender();
  });
  document.getElementById("ss-reflect-btn")?.addEventListener("click", () => { resetSession(); router.navigate("reflect"); });
  document.getElementById("ss-home-btn")?.addEventListener("click", () => { resetSession(); router.navigate("today"); });
}
