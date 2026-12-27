/**
 * walk-session.js - Coached Walk Session
 *
 * 27 Dec 2026 v16
 *
 * v16 - MANY-A-DAY (Graeme, 27 Dec). openWalk(type): Home opens the walk
 *   Your week names, its kind chosen; how long is asked next.
 *
 * 21 Dec 2026 v15
 *
 * v15 - SCREEN-TOP (Graeme, 21 Dec). Says which step it is on (markStep), so
 *   each step opens at the top (js/screen-top.js). Nothing else changes.
 *
 * 12 Dec 2026 v14
 *
 * v14 - HEALTH-CLAIMS (Graeme, 12 Dec). The Nature walk's coach opening
 *   no longer claims lower blood pressure, cortisol or quick research-backed
 *   effects: "Walking outside can be good for you in many ways, and has
 *   many health benefits." Old words archived in BNH-Files. Gate
 *   verify-session-claims.
 *
 * 04 Dec 2026 v13
 *
 * v13 - N0 TIMER-CLOCK. The session's time keeps true time, in the
 *   background too (session-clock.js): it counts up from the start, less any
 *   time paused, and each tick (or coming back to the app) only redraws.
 *
 * 31 Oct 2026 v12
 *
 * v12 - STAGE PATH Session 9 (CLOSE; P-12 F4, F5; Graeme, 31 Oct: "‹ Back,
 *   Exit in a session", "24 px, left"). On the Plan only: before the walk
 *   starts the way back says "‹ Back" (the first screen said Exit); once it
 *   has started, Exit; the house is not drawn beside either; the done
 *   screen's heading is the page heading at the left (it was a centred
 *   line), and its last button says Done (it said "Back to today"; it
 *   still goes there). Free unchanged.
 *
 * 31 Oct 2026 v11
 *
 * v11 - STAGE PATH Session 8 (P-8; P-12, Graeme 29 Oct: the new look is the
 *   Plan's only, "It's the same thing, but it doesn't look like it"). On the
 *   Plan this room takes the new look: the heading at the left at the page
 *   size, the coach's words without the avatar card, and line icons in place
 *   of the emoji (is-plan, path.css). One tier check (_plan); Free's render
 *   is unchanged, byte for byte.
 *
 * 18 Oct 2026 v10
 *
 * v10 - OLD-CREDITS-TIDY (Graeme, 18 Oct: "You do those things"). The
 *   older per-session credit count is no longer written (totalCredits,
 *   lastWorkoutCredits, lastWorkoutName, an entry's creditsEarned): nothing
 *   read it since August. The social action credits (community.credits,
 *   store.logActivity) are unchanged. As it was: BNH-Files
 *   Archive/DEVICE-662/OLD-CREDITS-TIDY.
 *
 * 17 Oct 2026 v9
 *
 * v9 - W6-15 SCOPE-WORDS (Graeme, 17 Oct: "these are fine"). The heel and arch note names
 *   the area, not a diagnosis, and claims nothing about what aggravates it.
 *
 * 04 Oct 2026 v8
 *
 * v8 - W6-2 and W6-5. Before a walk starts a Bad day asks first. Exit pauses
 *   and Stay in session carries on (Exit stopped the timer for good). The
 *   exit card offers to save or not, with no won't be saved line.
 *
 * 02 Oct 2026 v7
 *
 * v7 - W4-9 SORE-WORDS. A sore leg area is the classifier's isSore()
 *   (data/conditions.js).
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
 *   Also fixed: endSession() never set status:"completed" (every other
 *   session view does) - found while the file was open for this audit.
 * 19 May 2026 v2 - prior version.
 *
 * A coached walking session with noticing prompts delivered at intervals.
 * Not an exercise sequence — a single timed walk with the coach appearing
 * alongside the user at set moments.
 *
 * Walk types:
 *   gentle    — easy pace, low energy, recovery or rest-day movement
 *   mindful   — noticing prompts every 5 minutes, sensory anchors
 *   brisk     — elevated pace, cardiovascular focus, coach pacing cues
 *   nature    — outdoor-aware prompts, nature noticing, grounding
 *
 * Durations: 15 / 20 / 30 / 45 minutes
 *
 * Session flow:
 *   1. Walk type selector
 *   2. Duration selector
 *   3. Coach opening card + start
 *   4. Active walk — large timer, prompt cards appear at intervals
 *      (Vibration API pulse before each prompt)
 *   5. Cool-down prompt at 2 minutes remaining
 *   6. Completion screen
 *
 * Prompts are delivered via text cards. The Vibration API signals a new
 * prompt is available — the user glances at the screen to read it.
 * This is the PWA ceiling for mid-activity coaching (Phase 5 adds audio).
 *
 * Route: "walk-session"
 * Nav: hidden (session view)
 * Credits: 40 base + 10 per completed prompt interaction
 */

import { WALKS } from "../data/week-shape-model.js";
import { markStep } from "../screen-top.js";
import { store } from "../store.js";
import { isPremium } from "../auth.js";
import { lineIcon } from "../data/line-icons.js";

// STAGE PATH P-8 / P-12. The Plan's look: one tier check, a class and line icons.
const _plan = () => isPremium();
const _planCls = () => (_plan() ? " is-plan" : "");
const _icon = t => (_plan() ? lineIcon("walk", 22) : t.icon);
import { isSore } from "../data/conditions.js";
import { isGateDue, renderSafetyGate, attachSafetyGate } from "../safety-gate.js";
import { renderLogBlock, attachLogEvents } from "../session-log.js";
import { mountSessionGuard, dismountSessionGuard } from "../session-guard.js";
import { runClock, stopClock, holdClock, resumeClock } from "../session-clock.js";   // N0 TIMER-CLOCK
import { badDayIds, renderBadDayDoor, wireBadDayDoor } from "./bad-day-door.js";

export const centered = false;

// ── Session state ─────────────────────────────────────────────────────────────
let phase          = "type";     // "type" | "duration" | "overview" | "walking" | "done"
let selectedType   = null;
let selectedMins   = null;
let sessionTimer   = null;       // counts total elapsed seconds
let elapsed        = 0;
let promptInterval = null;
let nextPromptAt   = 0;          // seconds elapsed when next prompt fires
let promptIndex    = 0;
let activePrompt   = null;       // currently displayed prompt object
let sessionStarted = false;
let paused         = false;

// ── Walk type definitions ─────────────────────────────────────────────────────

const WALK_TYPES = [
  {
    id:          "gentle",
    label:       "Gentle walk",
    icon:        "\uD83D\uDEB6",
    description: "Easy pace. Good for low-energy days, recovery, or just getting out.",
    coachOpening: "A gentle walk is never nothing. Movement at any pace still counts — it still matters to your body and your mind. No targets today. Just move.",
    promptFrequency: 8,
    colour:      "var(--color-primary)"
  },
  {
    id:          "mindful",
    label:       "Mindful walk",
    icon:        "\uD83C\uDF43",
    description: "Noticing prompts every few minutes. Walk with your senses open.",
    coachOpening: "This walk is about noticing. Not achieving, not tracking, just noticing what's around you and what's happening inside you. I'll check in every few minutes with something to pay attention to.",
    promptFrequency: 5,
    colour:      "#34D399"
  },
  {
    id:          "brisk",
    label:       "Brisk walk",
    icon:        "\uD83D\uDCAA",
    description: "Elevated pace. Cardiovascular benefit, coach pacing cues.",
    coachOpening: "Brisk walking raises your heart rate, improves cardiovascular fitness, and burns more than you'd think. Aim to feel warm and slightly breathless but still able to speak in short sentences.",
    promptFrequency: 7,
    colour:      "#818CF8"
  },
  {
    id:          "nature",
    label:       "Nature walk",
    icon:        "\uD83C\uDF33",
    description: "Outdoor-aware prompts. Connecting with what's around you.",
    coachOpening: "Walking outside can be good for you in many ways, and has many health benefits. I'll prompt you to notice what's around you as you go.",
    promptFrequency: 6,
    colour:      "#86EFAC"
  }
];

// ── Duration options ──────────────────────────────────────────────────────────

const DURATIONS = [
  { mins: 15, label: "15 min",  description: "Short and sharp"    },
  { mins: 20, label: "20 min",  description: "Standard walk"      },
  { mins: 30, label: "30 min",  description: "Proper session"     },
  { mins: 45, label: "45 min",  description: "Long walk"          }
];

// ── Prompt libraries ──────────────────────────────────────────────────────────

const PROMPTS = {

  gentle: [
    { text: "Notice how your body feels as you walk. Not good or bad — just notice.", action: "Notice" },
    { text: "Let your pace be exactly what it is. There is no right speed today.", action: "Keep going" },
    { text: "Your arms, your legs, the ground beneath you. Just this, right now.", action: "Keep going" },
    { text: "If thoughts come, let them. You don't have to act on them. Just walk.", action: "Keep going" },
    { text: "How does the air feel? Temperature, movement, texture.", action: "Notice" },
    { text: "You are doing something good for yourself. That is worth acknowledging.", action: "Keep going" },
    { text: "Gentle movement like this is genuinely good medicine. You're doing it.", action: "Keep going" },
  ],

  mindful: [
    { text: "What are five things you can see right now? Really look — not just a glance.", action: "I noticed" },
    { text: "What sounds are there? Close ones, distant ones, ones you almost missed.", action: "I heard them" },
    { text: "Feel your feet as they make contact with the ground. The texture, the pressure, the shift of weight.", action: "I felt it" },
    { text: "What can you smell? Even if it's nothing much — the air itself has a quality.", action: "I noticed" },
    { text: "Notice the temperature on your skin. Where do you feel it most?", action: "I noticed" },
    { text: "Watch how you're moving. Arms, hips, stride. Notice without judging.", action: "I noticed" },
    { text: "If your mind has been busy, that's fine. Just bring it back to where you are right now.", action: "I'm back" },
    { text: "What's one thing around you that you haven't looked at properly before?", action: "Found one" },
    { text: "Notice the rhythm of your breathing as you walk. Don't change it — just feel it.", action: "I feel it" },
  ],

  brisk: [
    { text: "Check your pace. You should feel warm, slightly breathless, but able to speak a few words.", action: "On it" },
    { text: "Arms driving — bend them to 90 degrees, let them swing naturally from the shoulder.", action: "Adjusted" },
    { text: "Posture check — head up, shoulders back and relaxed, core gently engaged.", action: "Adjusted" },
    { text: "Heel-to-toe strike. Land on your heel, roll through to push off from the toes.", action: "Got it" },
    { text: "You're building cardiovascular fitness right now. This effort is doing real work.", action: "Keep going" },
    { text: "Step count — try to slightly increase your cadence for the next two minutes.", action: "Picking up" },
    { text: "Breathing — try to breathe in for 3 steps, out for 3 steps. Rhythmic breathing improves endurance.", action: "Trying it" },
    { text: "You're more than halfway. Maintain the pace — don't ease off yet.", action: "Holding it" },
  ],

  nature: [
    { text: "Look up. What's in the sky right now? Cloud shapes, light, movement.", action: "I looked" },
    { text: "Find something alive — a plant, a tree, an animal, a bird. Just notice it exists.", action: "Found one" },
    { text: "What's the light doing right now? Where is it coming from, what does it touch?", action: "I see it" },
    { text: "The ground you're walking on — what's it made of? What's underneath your feet?", action: "I noticed" },
    { text: "Listen for natural sounds — wind, water, birds, rustling. Can you separate them?", action: "Listening" },
    { text: "Notice the scale of what's around you. Something very small. Something very large.", action: "I see them" },
    { text: "Touch something if you can — bark, a leaf, grass. Notice its texture fully.", action: "I did" },
    { text: "What season does this feel like right now? What tells you?", action: "I noticed" },
    { text: "Find a colour you haven't thought about today. Let it land properly.", action: "Found it" },
  ]
};

// Cooldown prompt — appears at 2 minutes remaining for all types
const COOLDOWN_PROMPT = {
  text: "Two minutes left. Start to ease your pace gradually. Let your breathing settle.",
  action: "Easing down",
  isCooldown: true
};

// ── Condition note ────────────────────────────────────────────────────────────

function buildConditionNote() {
  const conditions = store.get("conditions")          || [];
  const painScores = store.get("conditionPainScores")  || {};

  const legPain = ["knee", "ankle-foot", "hamstring", "shin-splints",
                   "achilles", "hip", "plantar-fasciitis", "calves"];
  const affected = conditions.filter(id =>
    legPain.some(c => id.startsWith(c)) && isSore(painScores[id])
  );

  if (affected.length === 0) return null;

  const notes = [];
  if (affected.some(id => id.startsWith("knee"))) {
    notes.push("Your knee has some discomfort today. Avoid downhill sections if possible, keep pace gentle.");
  }
  if (affected.some(id => id.startsWith("achilles") || id.startsWith("shin"))) {
    notes.push("With your lower leg, walk on flatter ground today and avoid hard heel strikes.");
  }
  if (affected.some(id => id.startsWith("plantar"))) {
    notes.push("With your heel or arch, take 2-3 minutes to warm up slowly before picking up pace.");
  }
  if (affected.some(id => id.startsWith("hamstring"))) {
    notes.push("Your hamstring is flagging some discomfort. Keep the pace easy and avoid any uphill that stretches it.");
  }
  return notes.length > 0 ? notes.join(" ") : null;
}

// ── Render ────────────────────────────────────────────────────────────────────

// W6-2 LIBRARY-BAD-DAY. Before a walk starts, a Bad day asks first, as
// every other door does (it started at once, saying "some discomfort").
const _beforeStart = () => ["type", "duration", "overview"].includes(phase) || (phase === "walking" && !sessionStarted);

export function render() {
  if (_beforeStart() && badDayIds().length) return renderBadDayDoor("Before you walk");
  if (phase === "type")     return renderTypeSelector();
  if (phase === "duration") return renderDurationSelector();
  // SAFETY-GATE, GATE-ALL 16 Sep 2026. On the OVERVIEW phase, not the
  // active one. These are continuous activities with no indexed first
  // exercise, so "before exercise 1" has no meaning here -- the honest
  // equivalent is the last screen before the movement starts.
  if (phase === "overview" && isGateDue()) {
    return `<div class="view">${renderSafetyGate()}</div>`;
  }
  if (phase === "overview")  return renderWalkOverview();
  if (phase === "walking")  return renderWalking();
  if (phase === "done")     return renderDone();
  return renderTypeSelector();
}

// ── Type selector ─────────────────────────────────────────────────────────────

function renderTypeSelector() {
  const name = store.get("name") || "";
  return `
    <div class="view walk-session-view${_planCls()}">

      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ws-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ws-back-btn" aria-label="Exit">
          Exit
        </button>`}
        <h1 class="workout-header-title">Walk</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt=""
             class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">
          ${name ? name + ". " : ""}What kind of walk feels right today?
        </p>
      </div>

      <div class="ws-type-grid" role="group" aria-label="Choose your walk type">
        ${WALK_TYPES.map(t => `
          <button class="ws-type-card" data-type="${t.id}"
                  aria-label="${t.label}: ${t.description}">
            <span class="ws-type-icon" aria-hidden="true">${_icon(t)}</span>
            <span class="ws-type-label">${t.label}</span>
            <span class="ws-type-desc">${t.description}</span>
          </button>
        `).join("")}
      </div>

    </div>
  `;
}

// ── Duration selector ─────────────────────────────────────────────────────────

// ── Walk overview ─────────────────────────────────────────────────────────────

function renderWalkOverview() {
  const wt      = WALK_TYPES.find(t => t.id === selectedType);
  const prompts = PROMPTS[selectedType] || PROMPTS.gentle;

  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ws-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ws-back-btn" aria-label="Back">\u2190 Back</button>`}
        <h1 class="workout-header-title">${wt?.label || "Walk"} \u2014 ${selectedMins} min</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-4);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">${wt?.coachOpening || "Your walk is ready."}</p>
        <p class="text-sm text-muted" style="margin-top: var(--space-2);">
          I will check in with ${prompts.length} prompts along the way.
          There is a 2-minute warm-up walk to start and a cooldown in the final 3 minutes.
        </p>
      </div>

      <div class="card" style="padding: var(--space-4);">
        <h3 style="font-size: var(--text-sm); color: var(--color-primary); margin-bottom: var(--space-3);">
          What I will prompt you with
        </h3>
        <div style="display: flex; flex-direction: column; gap: var(--space-3);">
          ${prompts.slice(0, 5).map(p => `
            <div style="border-left: 2px solid var(--color-border); padding-left: var(--space-3);">
              <p class="text-sm text-secondary">${p.text}</p>
            </div>
          `).join("")}
          ${prompts.length > 5 ? `
            <p class="text-xs text-muted">+ ${prompts.length - 5} more prompts during your walk</p>
          ` : ""}
        </div>
      </div>

      <button class="btn btn-primary btn-large btn-full" id="ws-start-btn"
              style="margin-top: var(--space-6);">
        Let\u2019s go
      </button>
    </div>
  `;
}

function renderDurationSelector() {
  const wt = WALK_TYPES.find(t => t.id === selectedType);
  return `
    <div class="view walk-session-view${_planCls()}">

      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="ws-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="ws-back-btn" aria-label="Back">
          Back
        </button>`}
        <h1 class="workout-header-title">${wt?.label || "Walk"}</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt=""
             class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">How long have you got?</p>
      </div>

      <div class="ws-duration-grid" role="group" aria-label="Choose walk duration">
        ${DURATIONS.map(d => `
          <button class="ws-duration-card" data-mins="${d.mins}"
                  aria-label="${d.label}: ${d.description}">
            <span class="ws-duration-label">${d.label}</span>
            <span class="ws-duration-desc">${d.description}</span>
          </button>
        `).join("")}
      </div>

    </div>
  `;
}

// ── Active walking screen ─────────────────────────────────────────────────────

function renderWalking() {
  const wt          = WALK_TYPES.find(t => t.id === selectedType);
  const totalSecs   = selectedMins * 60;
  const remaining   = Math.max(0, totalSecs - elapsed);
  const pct         = Math.round((elapsed / totalSecs) * 100);
  const condNote    = buildConditionNote();

  return `
    <div class="view walk-session-view${_planCls()}">

      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-exit" id="ws-exit-btn" aria-label="Exit session">Exit</button>` : `<button class="btn btn-ghost" id="ws-exit-btn" aria-label="Exit session">
          Exit
        </button>`}
        <h1 class="workout-header-title">${wt?.label || "Walk"}</h1>
      </div>

      <!-- Progress bar -->
      <div class="workout-progress-bar" role="progressbar"
           aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"
           aria-label="Walk progress, ${pct}%">
        <div class="workout-progress-fill" style="width: ${pct}%"></div>
      </div>

      <!-- Main timer -->
      <div class="ws-timer-block" aria-live="polite" aria-atomic="true"
           aria-label="${formatMMSS(remaining)} remaining">
        <div class="ws-timer-value" id="ws-timer-display">
          ${formatMMSS(remaining)}
        </div>
        <div class="ws-timer-label">remaining</div>
      </div>

      <!-- Active prompt card -->
      ${activePrompt ? `
        <div class="card ws-prompt-card ${activePrompt.isCooldown ? "ws-prompt-card--cooldown" : ""}"
             role="status" aria-live="polite">
          <p class="ws-prompt-text">${activePrompt.text}</p>
          <button class="btn btn-ghost btn-sm ws-prompt-dismiss"
                  id="ws-prompt-dismiss-btn"
                  aria-label="Dismiss prompt">
            ${activePrompt.action || "Got it"}
          </button>
        </div>
      ` : `
        <div class="card ws-active-card">
          <p class="text-secondary text-sm" style="text-align: center; padding: var(--space-2) 0;">
            ${!sessionStarted
              ? (wt?.coachOpening || "")
              : (condNote && elapsed < 10
                  ? condNote
                  : "Keep going. I'll check in with you along the way.")}
          </p>
        </div>
      `}

      <!-- Controls -->
      <div class="ws-controls">
        ${!sessionStarted ? `
          <button class="btn btn-primary btn-large btn-full" id="ws-start-btn">
            Start walk
          </button>
        ` : `
          <button class="btn ${paused ? "btn-primary" : "btn-secondary"} btn-large btn-full"
                  id="ws-pause-btn"
                  aria-label="${paused ? "Resume walk" : "Pause walk"}">
            ${paused ? "Resume" : "Pause"}
          </button>
        `}
      </div>

    </div>
  `;
}

// ── Done screen ───────────────────────────────────────────────────────────────

// LOG-4. These views log against the ACTIVITY, not an exercise -- there is
// no exercise object here and store.logLift() is keyed by id. A stable
// synthetic id per activity type means "last time" is a real comparable
// note rather than one orphaned entry per session.
const LOG_SUBJECT = { id: "activity-walk", name: "Walk", equipment: [] };

function renderDone() {
  const name     = store.get("name") || "";
  const wt       = WALK_TYPES.find(t => t.id === selectedType);
  const actualMin = Math.floor(elapsed / 60);

  const completions = {
    gentle: "A gentle walk done. That is real movement and it counts.",
    mindful: "You moved and you noticed. Both matter. The world is still there when you look for it.",
    brisk:  "That was proper cardiovascular work. Your heart rate was up, your lungs were working. Good session.",
    nature: "Time outside. Time noticing what's around you. That does something to the nervous system that nothing else quite does."
  };

  return `
    <div class="view walk-session-view${_planCls()}"${_plan() ? "" : ` style="text-align: center;"`}>

      <div class="card card-coach" style="margin-top: var(--space-8);">
        <img src="assets/images/logo-icon-192.png" alt=""
             class="coach-icon-small" aria-hidden="true">
        <div>
          ${_plan() ? `<h1 tabindex="-1">Walk done.</h1>` : `<h2 style="color: var(--color-primary); margin-bottom: var(--space-2);">
            Walk done.
          </h2>`}
          <p class="coach-message-text">
            ${name ? name + " — " : ""}${actualMin} minutes. ${completions[selectedType] || "Well done."}
          </p>
        </div>
      </div>

      ${renderLogBlock(LOG_SUBJECT, "walk-log", "distance")}

      <div style="display: flex; flex-direction: column; gap: var(--space-3);
                  margin-top: var(--space-6);">
        <button class="btn btn-primary btn-full" id="ws-reflect-btn">
          How did that feel?
        </button>
        ${_plan() ? `<button class="btn btn-secondary btn-full" id="ws-home-btn">Done</button>` : `<button class="btn btn-ghost btn-full" id="ws-home-btn">
          Back to today
        </button>`}
      </div>

    </div>
  `;
}

// ── Timer and prompt engine ───────────────────────────────────────────────────

// N0 TIMER-CLOCK. Pausing holds the clock where it is; carrying on starts
// it again from there, so time paused is never counted.
function setPaused(v) {
  paused = !!v;
  if (paused) holdClock(sessionTimer); else resumeClock(sessionTimer);
}

function startSession() {
  sessionStarted = true;
  paused         = false;

  const totalSecs       = selectedMins * 60;
  const wt              = WALK_TYPES.find(t => t.id === selectedType);
  const freqMins        = wt?.promptFrequency || 6;
  nextPromptAt          = freqMins * 60;
  promptIndex           = 0;

  sessionTimer = runClock(elapsed, 1, now => {
    if (paused) return;

    const was = elapsed;
    elapsed = now;

    // Update timer display without full rerender
    const el = document.getElementById("ws-timer-display");
    if (el) {
      const remaining = Math.max(0, totalSecs - elapsed);
      el.textContent  = formatMMSS(remaining);
    }

    // Update progress bar
    const bar = document.querySelector(".workout-progress-fill");
    if (bar) {
      const pct = Math.min(100, Math.round((elapsed / totalSecs) * 100));
      bar.style.width = `${pct}%`;
      bar.closest(".workout-progress-bar")
        ?.setAttribute("aria-valuenow", pct);
    }

    // Cooldown at 2 minutes remaining
    // N0: crossing the mark, so time away can't step over it.
    if (was < totalSecs - 120 && elapsed >= totalSecs - 120 && !activePrompt) {
      firePrompt(COOLDOWN_PROMPT);
    }

    // Regular prompts
    if (elapsed >= nextPromptAt && elapsed < totalSecs - 120 && !activePrompt) {
      const pool   = PROMPTS[selectedType] || PROMPTS.gentle;
      const prompt = pool[promptIndex % pool.length];
      promptIndex++;
      nextPromptAt += (wt?.promptFrequency || 6) * 60;
      firePrompt(prompt);
    }

    // Session complete
    if (elapsed >= totalSecs) {
      endSession();
    }
  });
}

function firePrompt(prompt) {
  activePrompt = prompt;
  if ("vibrate" in navigator) navigator.vibrate([100, 50, 100]);
  // Re-render just the prompt area
  rerenderPromptArea();
}

function dismissPrompt() {
  // Award credits for engaging with a prompt
  if (activePrompt && !activePrompt.isCooldown) {
  }
  activePrompt = null;
  rerenderPromptArea();
}

function rerenderPromptArea() {
  // Replace just the prompt card without killing the timer
  const main = document.getElementById("main-content");
  if (main) {
    main.innerHTML = render();
    onMount();
  }
}

function pauseSession() {
  setPaused(true);
  rerenderPromptArea();
}

function resumeSession() {
  setPaused(false);
  rerenderPromptArea();
}

function endSession() {
  if (sessionTimer) { stopClock(sessionTimer); sessionTimer = null; }

  // 23 Jul 2026 v3 (BUILD-3): migrated to store.logActivity(), matching
  // yoga-session.js v4's confirmed-working pattern. Also fixed: this
  // function never set status:"completed" (every other session view
  // does) - bundled fix, found while the file was open for the exit-
  // guard audit.
  // P25. Only a genuinely pending entry: the leftover of the last
  // session carried its id and exercises into this one.
  const pending = store.pendingActivityEntry();
  const nowIso  = new Date().toISOString();

  const activityEntry = store.logActivity({
    ...(pending || { type: "walk", source: "self-directed" }),
    type:          "walk",
    sessionEnd:    nowIso,
    completedAt:   nowIso,
    status:        "completed",
    durationMins:  Math.floor(elapsed / 60),
  });

  if (activityEntry) {
    store.set("currentActivityEntry", activityEntry);
  }


  phase = "done";
  rerenderPromptArea();
}

function resetSession() {
  dismountSessionGuard();
  if (sessionTimer) { stopClock(sessionTimer); sessionTimer = null; }
  phase          = "type";
  selectedType   = null;
  selectedMins   = null;
  elapsed        = 0;
  promptIndex    = 0;
  nextPromptAt   = 0;
  activePrompt   = null;
  sessionStarted = false;
  paused         = false;
}

function formatMMSS(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// ── Mount ─────────────────────────────────────────────────────────────────────

/** MANY-A-DAY. Home opens the walk Your week names: its kind chosen, how long next. */
export function openWalk(type) {
  resetSession();
  if (WALKS.some(w => w.id === type) && WALK_TYPES.some(t => t.id === type)) { selectedType = type; phase = "duration"; }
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
      surface: "walk-session",
      onAcknowledge: () => router.navigate("walk-session"),
      onLeave:       () => router.navigate("today"),
    });
    return;
  }

  // LOG-4. Only present on the done screen; attachLogEvents() no-ops when
  // the block is absent and guards double-binding when it is not.
  attachLogEvents(LOG_SUBJECT, "walk-log");

  mountSessionGuard({
    isActive: () => phase === "walking" && sessionStarted,
    label:    "walk",
    onExit:   () => { savePartialSession(); resetSession(); router.navigate("reflect"); }
  });

  // Back / exit
  document.getElementById("ws-back-btn")?.addEventListener("click", () => {
    if (phase === "type") {
      resetSession();
      router.navigate("today");
    } else if (phase === "duration") {
      phase = "type";
      rerender();
    }
  });

  document.getElementById("ws-exit-btn")?.addEventListener("click", () => {
    showExitConfirm();
  });

  // Type cards
  document.querySelectorAll(".ws-type-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedType = btn.dataset.type;
      phase        = "duration";
      rerender();
    });
  });

  // Duration cards
  document.querySelectorAll(".ws-duration-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedMins = parseInt(btn.dataset.mins);
      phase        = "walking";
      rerender();
    });
  });

  // Start
  document.getElementById("ws-start-btn")?.addEventListener("click", () => {
    startSession();
    rerenderPromptArea();
  });

  // Pause / resume
  document.getElementById("ws-pause-btn")?.addEventListener("click", () => {
    if (paused) resumeSession();
    else pauseSession();
  });

  // Dismiss prompt
  document.getElementById("ws-prompt-dismiss-btn")?.addEventListener("click", () => {
    dismissPrompt();
  });

  // Done screen
  document.getElementById("ws-reflect-btn")?.addEventListener("click", () => {
    resetSession();
    router.navigate("reflect");
  });

  document.getElementById("ws-home-btn")?.addEventListener("click", () => {
    resetSession();
    router.navigate("today");
  });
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
          Hold on — leave this walk? You can save what you’ve done so far, or leave without saving it.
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
    ...(pending || { type: "walk", source: "self-directed" }),
    type:          "walk",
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
  if (main) {
    main.innerHTML = render();
    onMount();
  }
}
