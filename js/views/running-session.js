/**
 * running-session.js - Guided Running Session
 *
 * 21 Dec 2026 v21
 *
 * v21 - SCREEN-TOP (Graeme, 21 Dec). Says which step it is on (markStep), so
 *   each step opens at the top (js/screen-top.js). Nothing else changes.
 *
 * 31 Oct 2026 v20
 *
 * v20 - STAGE PATH Session 9 (CLOSE; P-12 F4, F5; Graeme, 31 Oct: "‹ Back,
 *   Exit in a session", "24 px, left"). On the Plan only: before the run
 *   starts the way back says "‹ Back" (the first screen said Exit); once it
 *   has started, Exit; the house is not drawn beside either; the done
 *   screen's heading is the page heading at the left (it was a centred
 *   line), and its last button says Done (it said "Back to today"; it
 *   still goes there). Free unchanged.
 *
 * 31 Oct 2026 v19
 *
 * v19 - STAGE PATH Session 8 (P-8; P-12, Graeme 29 Oct: the new look is the
 *   Plan's only, "It's the same thing, but it doesn't look like it"). On the
 *   Plan this room takes the new look: the heading at the left at the page
 *   size, the coach's words without the avatar card, and line icons in place
 *   of the emoji (is-plan, path.css). One tier check (_plan); Free's render
 *   is unchanged, byte for byte.
 *
 * 18 Oct 2026 v18
 *
 * v18 - OLD-CREDITS-TIDY (Graeme, 18 Oct: "You do those things"). The
 *   older per-session credit count is no longer written (totalCredits,
 *   lastWorkoutCredits, lastWorkoutName, an entry's creditsEarned): nothing
 *   read it since August. The social action credits (community.credits,
 *   store.logActivity) are unchanged. As it was: BNH-Files
 *   Archive/DEVICE-662/OLD-CREDITS-TIDY.
 *
 * 17 Oct 2026 v17
 *
 * v17 - W6-16 ("make everything match"). The Bad-day line before a run is
 *   the one every other door says: "Your knee is bad today" (it said "I can
 *   see Knee is really difficult today", in the list's name).
 *
 * 17 Oct 2026 v16
 *
 * v16 - W6-4 (Wave 6, persona 2.1). After Delete my health answers,
 *   Settings says "I will plan carefully: ... nothing with impact". Intervals
 *   are off until the answers are given again, and the run says why.
 *
 * 04 Oct 2026 v15
 *
 * v15 - W6-5 RUN-STAY. Exit pauses and Stay in session carries on, the
 *   card's minutes not counted (the run froze). An untapped prompt clears
 *   after a minute so the next comes. The progress bar's value and name
 *   follow the run; no frozen You have N left sentence.
 *
 * 03 Oct 2026 v14
 *
 * v14 - W5-20 TRUE-WORDS-5. Leaving a run: no "this run won't be saved"
 *   above Exit and save progress; it says you can save what you've done or
 *   leave without saving it.
 *
 * 03 Oct 2026 v13
 *
 * v13 - W5-17 A11Y-W5. The run timer is no longer a live region, so a screen
 *   reader is not read the time every second; the prompts still are.
 *
 * 02 Oct 2026 v12
 *
 * v12 - W5-14 SORE-DOORS-2. Sore areas said in the person's word (soreLine),
 *   on the overview and during the run, with no instructions about the area;
 *   a Bad day asks the one Bad-day choice (views/bad-day-door.js) before any
 *   run.
 *
 * 02 Oct 2026 v11
 *
 * v11 - W5-12. The overview says how many prompts the run will give and
 *   lists those (promptsGiven): it said "9 times" and listed lines such as
 *   "Halfway" that a short run never plays.
 *
 * 02 Oct 2026 v10
 *
 * v10 - W4-9 SORE-WORDS. Sore-area tests from data/conditions.js (isSore,
 *   isAcute); no number compared here.
 *
 * 30 Sep 2026 v9
 *
 * v9 - W3-21 NAV-SMALL. onUnmount: leaving the Run door before a run has
 *   started lets go of the choices, so it opens on What kind of run next
 *   time, not on an answer from days ago (persona 2.16). A run under way
 *   is left alone.
 *
 * v8 - W3-20 TRUE-WORDS. The interval script is built from the length
 *   (intervalScript): 45 and 60 minutes used the 30-minute one, so "Last
 *   one" came at 21 minutes. No "Everything you have left". And the
 *   "+N credits earned" line is gone (a count nothing uses).
 *
 * v7 - W3-2 RUN-SORE (Wave 3, persona 2.1). The Run door reads today. A
 *   sore area at Bad asks Rest today or Something gentler first, in the
 *   coach's own words, and both go to the coach's screen with the choice
 *   recorded (the severe-day choice lived only on the coach's route). A
 *   note that says no intervals today removes Intervals and says why.
 *   No push-through lines; the foot note no longer names a condition.
 *   verify-run-sore.
 *
 * v6 - P25. A leftover entry from the last session is not spread into
 *   this one: store.pendingActivityEntry() decides (id and exercises
 *   were carried over).
 *
 * 08 Sep 2026 v5
 *
 * v5 - A11Y-HEADER. The .workout-header-title span is an h1. It was a
 *   span in 11 views and a heading in none, while the rest of the app
 *   uses 48 h1 and 67 h2 -- the screen's title, styled and read as one,
 *   existing in presentation only. WCAG 2.2 AA 1.3.1. Nothing moves:
 *   session-shared.css v8 adds margin:0, which an h1 needs and a span
 *   does not.
 *
 * 03 Aug 2026 v4
 *
 * CHANGELOG
 * 03 Aug 2026 v4 - Wake Lock + resumable session pilot (blueprint
 *   alongside_blueprint_wakelock-resume_03aug2026_v1.md). Root cause
 *   from real on-device use: elapsed time was tick-counted, not
 *   wall-clock-anchored, so screen-lock/backgrounding throttled the
 *   setInterval and silently broke prompts, vibration, pause/resume,
 *   and a refresh lost all progress. Fixed: elapsed is now computed
 *   fresh from timestamps every tick via session-resume.js's
 *   computeElapsedSeconds(). Session state checkpointed to store at
 *   start/pause/resume/prompt via checkpointSession(); on cold mount,
 *   getResumableSession() offers a coach-voiced resume-or-fresh choice
 *   if an interrupted run is found (reuses .session-exit-* CSS as-is,
 *   no new styles needed). Wake Lock requested on start/resume,
 *   released on end/exit, re-requested on visibilitychange (best-effort
 *   layer, not a substitute for the above - confirmed broken in
 *   installed iOS PWAs until iOS 18.4, and dropped instantly on any
 *   backgrounding regardless). Also fixed: interval-structure work/
 *   recovery cues matched on exact equality (elapsed === at), fragile
 *   even without backgrounding - now a >= check against
 *   firedStructureIndices so a missed tick can't silently skip a cue.
 * 23 Jul 2026 v3 - BUILD-3 exit-guard audit fix. onExit (mountSessionGuard)
 *   was navigating to reflect.js without ever calling savePartialSession()
 *   first - the on-screen Exit button (showExitConfirm) called it
 *   correctly, but the device back-gesture path silently dropped partial
 *   progress. Fixed to match yoga-session.js v4's confirmed-working
 *   pattern exactly. Bundled while the file was open: endSession() and
 *   savePartialSession() migrated from direct activityLog writes to
 *   store.logActivity() (dedupe-guarded shared path, store.js v10).
 *
 * v1.1 (16 May 2026):
 *   - Warmup end → running transition card added (replaces "Keep going.")
 *   - Zone-awareness prompt tier added (heart rate / talk test prompts)
 *   - Phase transition cards for warmup→run, run→cooldown
 *   - "Keep going." default card replaced with contextual coach message
 *   - reflect.js after session routes to Progress not Today
 *
 * Three run types, four durations. Condition-aware pacing cues.
 * Vibration API prompts at timed intervals during the run.
 * Timed session with coach prompts appearing mid-run.
 *
 * Run types:
 *   easy       — conversational pace, recovery-friendly
 *   intervals  — work/rest alternating, effort-based
 *   long       — steady long slow distance, endurance focus
 *
 * Durations: 20 / 30 / 45 / 60 minutes
 *
 * Session flow:
 *   1. Run type selector
 *   2. Duration selector
 *   3. Condition note + warmup prompt (2 min walk)
 *   4. Active run — large timer, coach prompts at intervals
 *   5. Cooldown prompt (final 3 min)
 *   6. Completion screen
 *
 * Route: running-session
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
const _icon = t => (_plan() ? lineIcon("run", 22) : t.icon);
import { isGateDue, renderSafetyGate, attachSafetyGate } from "../safety-gate.js";
import { renderLogBlock, attachLogEvents } from "../session-log.js";
import { mountSessionGuard, dismountSessionGuard } from "../session-guard.js";
import { checkpointSession, getResumableSession, clearCheckpoint, computeElapsedSeconds } from "../session-resume.js";
import { getConditionName, isSore, isAcute, isBad, soreLine, bodyAreasOf, areaWords } from "../data/conditions.js";
import { badDayIds, renderBadDayDoor, wireBadDayDoor } from "./bad-day-door.js";
import { safetyLineFor } from "../data/purpose.js";

export const centered = false;

// ── State ─────────────────────────────────────────────────────────────────────
let phase          = "type";  // "type" | "resume" | "duration" | "overview" | "running" | "done"
let selectedType   = null;
let selectedMins   = null;
let sessionTimer   = null;
let elapsed        = 0;
let paused         = false;
let sessionStarted = false;
let promptIndex    = 0;
let activePrompt   = null;
let promptShownAt  = 0;      // W6-5: the elapsed second a prompt was shown
let inWarmup       = true;   // first 2 min = warmup walk
let inCooldown     = false;  // last 3 min = cooldown walk

// 03 Aug 2026 v4 - Wake Lock + resumable session state
let sessionStartedAt        = null;        // epoch ms, wall-clock anchor for elapsed calc
let totalPausedMs           = 0;
let pausedAt                = null;        // epoch ms, set while paused
let firedStructureIndices   = new Set();   // interval-structure cue indices already fired
let wakeLockSentinel        = null;
let visibilityListenerAdded = false;
let resumeCheckDone         = false;
let pendingResume           = null;        // checkpoint object while resume-prompt is showing

const WARMUP_SECS  = 120;
const COOLDOWN_SECS = 180;

// ── Run type definitions ──────────────────────────────────────────────────────

const RUN_TYPES = [
  {
    id:            "easy",
    label:         "Easy run",
    icon:          "\uD83D\uDEB6",
    description:   "Conversational pace. You should be able to speak a sentence comfortably.",
    coachOpening:  "Easy runs are not junk miles. They build your aerobic base, aid recovery, and should make up the majority of your running. Conversational pace — if you cannot speak a sentence, slow down.",
    promptFreq:    7,
  },
  {
    id:            "intervals",
    label:         "Intervals",
    icon:          "\u26A1",
    description:   "Work hard, recover, repeat. Effort-based — use your perceived exertion.",
    coachOpening:  "Intervals improve your cardiovascular fitness and running economy more efficiently than steady running. The recovery periods are part of the session, not a rest from it. Effort on the hard sections, genuine recovery on the easy.",
    promptFreq:    5,
  },
  {
    id:            "long",
    label:         "Long run",
    icon:          "\uD83C\uDFD5\uFE0F",
    description:   "Slow and steady. Building endurance and mental resilience.",
    coachOpening:  "Long runs are where endurance is built. The pace should feel almost too slow — that is correct. Your body is adapting at the cellular level on long easy runs in a way that faster running cannot replicate.",
    promptFreq:    10,
  }
];

const DURATIONS = [
  { mins: 20, label: "20 min", description: "Short session" },
  { mins: 30, label: "30 min", description: "Standard run"  },
  { mins: 45, label: "45 min", description: "Longer run"    },
  { mins: 60, label: "60 min", description: "Long run"      },
];

// ── Prompt libraries ──────────────────────────────────────────────────────────

const PROMPTS = {
  easy: [
    { text: "Check your pace. Can you hold a conversation? If yes, you are running correctly.", action: "On it" },
    { text: "Zone 2 check — if you are breathing hard enough that talking is difficult, you have crossed into a zone where this run has a time limit. Slow down and you can run much longer, and get better results from it.", action: "Slowing slightly" },
    { text: "Relax your shoulders. Drop them away from your ears. Unclench your hands.", action: "Relaxed" },
    { text: "Notice your breathing. It should be rhythmic and controlled — not gasping.", action: "Breathing well" },
    { text: "How do your feet feel on the ground? Light and quick, not heavy and plodding.", action: "Light feet" },
    { text: "You are building your aerobic base right now. This work compounds over weeks and months.", action: "Keep going" },
    { text: "Head up. Eyes on the horizon, not the ground.", action: "Head up" },
    { text: "Arms at 90 degrees, driving forward and back — not crossing the midline.", action: "Arms right" },
    { text: "You are more than halfway. Maintain your pace.", action: "Holding it" },
  ],
  intervals: [
    { text: "Work phase coming up in 30 seconds. Build to about 80% effort — hard but sustainable.", action: "Ready" },
    { text: "That was the hard part of this one. Now recover fully: slow right down and let your breathing settle before the next.", action: "Recovering fully" },
    { text: "Recovery now. Slow right down. This is active recovery, not rest.", action: "Recovering" },
    { text: "Next effort in 30 seconds. Controlled breathing during the recovery.", action: "Ready" },
    { text: "Push the effort now. 80-85% — uncomfortable but not maximal.", action: "Working" },
    { text: "Recovery. Drop the pace completely. Let the heart rate come down.", action: "Recovering" },
    { text: "Halfway through the intervals. Your form matters more when you are tired.", action: "Keep form" },
    { text: "Last effort coming. Hard but controlled.", action: "Last effort" },
    { text: "All done. Easy to the finish from here.", action: "Easing in" },
  ],
  long: [
    { text: "The pace should feel almost embarrassingly slow. That is correct. Trust the process.", action: "Trusting it" },
    { text: "Zone check: long runs only work if they stay easy. If you have drifted into breathing harder than a sentence at a time, the adaptation you are after is not happening. Drop the pace.", action: "Dropping pace" },
    { text: "Long runs teach your body to use fat as fuel. This cannot happen if you go too fast.", action: "Keep easy" },
    { text: "Check in with how you feel. Not the time, not the distance — how do you feel?", action: "I noticed" },
    { text: "Relax everything above the waist. Tension there costs energy.", action: "Relaxed" },
    { text: "You are building something real today. Adaptations that will serve you for months.", action: "Keep going" },
    { text: "Halfway. The second half is where long runs are actually run. Settle in.", action: "Settled" },
    { text: "What are you noticing around you? A long run is also time outside.", action: "Noticing" },
    { text: "Three miles to go. Your legs know how to do this. Let them.", action: "Trusting it" },
  ]
};

const WARMUP_PROMPT = {
  text: "Start with 2 minutes of brisk walking to warm up the legs and raise your heart rate gently before running.",
  action: "Walking now",
  isWarmup: true
};

const COOLDOWN_PROMPT = {
  text: "Three minutes to go. Start easing down to a walk. Let your heart rate settle before you stop completely.",
  action: "Cooling down",
  isCooldown: true
};

/**
 * W3-20. The interval script, built from the length asked. 45 and 60
 * minutes used the 30-minute script, so "Last one" came at 21 minutes
 * with half the run to go. Five minutes easy; two-minute efforts with
 * recovery (90 s at 20 minutes, two minutes otherwise); the last effort
 * starts at least five minutes before the end, so there is an easy
 * finish; the last is called the last and nothing after it is an effort.
 * No "everything you have left": hard but controlled, every time.
 */
const ORDINAL = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth", "Eleventh", "Twelfth"];
export function intervalScript(mins) {
  const total = Number(mins) * 60, work = 120, rest = Number(mins) <= 20 ? 90 : 120;
  const starts = [];
  for (let at = 300; at <= total - 300; at += work + rest) starts.push(at);
  const out = [];
  starts.forEach((at, i) => {
    const last = i === starts.length - 1;
    out.push({ at, type: "work", text: last ? "Last effort. Hard but controlled."
                                          : i === 0 ? "First effort. 80% -- hard but controlled." : `${ORDINAL[i] || "Next"} effort.` });
    if (!last) out.push({ at: at + work, type: "recover", text: i === 0 ? "Recover. Walk or very easy jog." : "Recover." });
  });
  if (starts.length) out.push({ at: starts[starts.length - 1] + work, type: "easy", text: "Easy to the finish from here." });
  return out;
}

// ── Condition notes ───────────────────────────────────────────────────────────

/**
 * W3-2. Sore areas at Bad today (the coach's severe threshold, 7). The
 * severe-day choice is asked here too, before any run.
 */
function severeToday() {
  const conditions = store.get("conditions")          || [];
  const painScores = store.get("conditionPainScores") || {};
  return conditions.filter(id => isAcute(painScores[id])).sort();
}

/** W3-2. A note that rules out intervals takes Intervals off the list. */
function intervalsOffReason() {
  // W6-4 (v16). Careful planning after the health answers were deleted.
  try {
    if (store.capabilityProfile().careful) return "Intervals are off for now: you deleted what you told me about your body, so I\u2019m planning carefully. Easy or long, at a pace you could talk at. Tell me again in Settings and they come back.";
  } catch { /* no profile: as before */ }
  const conditions = store.get("conditions")          || [];
  const painScores = store.get("conditionPainScores") || {};
  const id = conditions.find(c => c.includes("hamstring") && isSore(painScores[c]));
  return id ? `Intervals are off today: your ${getConditionName(id).toLowerCase()} is sore, so easy or long, at a pace you could talk at.` : null;
}

function renderSevereToday(ids) {
  // W6-16 "make everything match": the person's area words, as every
  // other Bad-day door says them (bad-day-door.js, coach-proposal.js).
  const names  = ids.map(areaWords);
  const plural = names.length > 1;
  const joined = names.length === 1 ? names[0]
    : names.length === 2 ? `${names[0]} and ${names[1]}`
    : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="rs-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="rs-back-btn" aria-label="Exit">Exit</button>`}
        <h1 class="workout-header-title">Before you run</h1>
      </div>
      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <p class="coach-message-text">Your ${joined} ${plural ? "are" : "is"} bad today. I can't give you medical support \u2014 that isn't something I can do. What I can do is keep today gentle, or we can call it a rest day. ${safetyLineFor(plural ? "them" : "it")}</p>
      </div>
      <div class="ws-type-grid" role="group" aria-label="Rest or something gentler">
        <button class="ws-type-card" data-severe-run="rest">
          <span class="ws-type-label">Rest today</span>
          <span class="ws-type-desc">Nothing pushed today \u2014 the right call some days</span>
        </button>
        <button class="ws-type-card" data-severe-run="adapt">
          <span class="ws-type-label">Something gentler</span>
          <span class="ws-type-desc">Something gentler, that asks less of the sore area</span>
        </button>
      </div>
    </div>`;
}

// W5-14 SORE-DOORS-2. One sentence per sore area, below Bad, in the
// person's own word (soreLine), as every other door says it. It said
// "Your hamstring needs attention", "Your lower back is flagging. Engage
// your core lightly..." -- instructions about an area the app cannot see.
function buildConditionNote() {
  const conditions = bodyAreasOf(store.get("conditions") || []);
  const painScores = store.get("conditionPainScores") || {};
  const lines = conditions
    .filter(id => isSore(painScores[id]) && !isBad(painScores[id]))
    .map(id => soreLine(id, painScores[id], []).replace(/ Nothing is left out for it today, so skip anything that hurts it\.$/, " Ease off or walk if it hurts."));
  return lines.length ? lines.join(" ") : null;
}

// ── Render ────────────────────────────────────────────────────────────────────

export function render() {

  // W5-14. The Bad-day choice in the one wording (views/bad-day-door.js),
  // before anything that leads to a run.
  if (["type", "duration", "overview"].includes(phase) && badDayIds().length) return renderBadDayDoor("Before you run");
  if (phase === "type")     return renderTypeSelector();
  if (phase === "resume")   return renderResumePrompt();
  if (phase === "duration") return renderDurationSelector();
  // SAFETY-GATE, GATE-ALL 16 Sep 2026. On the OVERVIEW phase, not the
  // active one. These are continuous activities with no indexed first
  // exercise, so "before exercise 1" has no meaning here -- the honest
  // equivalent is the last screen before the movement starts.
  if (phase === "overview" && isGateDue()) {
    return `<div class="view">${renderSafetyGate()}</div>`;
  }
  if (phase === "overview")  return renderRunOverview();
  if (phase === "running")  return renderRunning();
  if (phase === "done")     return renderDone();
  return renderTypeSelector();
}

// 03 Aug 2026 v4 - coach-voiced resume-or-fresh choice, shown on cold mount
// when session-resume.js finds an interrupted run. Reuses .session-exit-*
// CSS as-is (session-guard.css v2) - same visual language as the exit
// confirmation card, no new styles needed.
function renderResumePrompt() {
  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="session-exit-overlay" role="dialog" aria-modal="true"
           aria-label="Resume interrupted run">
        <div class="session-exit-card">
          <div class="session-exit-coach-row">
            <img src="assets/images/logo-icon-192.png" alt=""
                 class="coach-icon-small" aria-hidden="true">
            <p class="session-exit-coach-text">
              Looks like your run got interrupted. Want to pick up where you left off, or start fresh?
            </p>
          </div>
          <div class="session-exit-actions">
            <button class="btn btn-primary btn-full" id="rs-resume-btn"
                    aria-label="Resume your run">
              Resume run
            </button>
            <button class="btn btn-ghost btn-full" id="rs-start-fresh-btn"
                    aria-label="Start a fresh run">
              Start fresh
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderTypeSelector() {
  const name = store.get("name") || "";
  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="rs-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="rs-back-btn" aria-label="Exit">Exit</button>`}
        <h1 class="workout-header-title">Run</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt=""
             class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">
          ${name ? name + ". " : ""}What kind of run today?
        </p>
      </div>

      ${intervalsOffReason() ? `<p class="text-sm text-secondary" style="margin-bottom: var(--space-4);">${intervalsOffReason()}</p>` : ""}
      <div class="ws-type-grid" role="group" aria-label="Choose run type">
        ${RUN_TYPES.filter(t => !(t.id === "intervals" && intervalsOffReason())).map(t => `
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

/**
 * W5-12. The prompts an easy or long run will actually give: one every
 * promptFreq minutes, none in the cooldown, in the order the run plays
 * them. The overview said "I will prompt you 9 times" (the whole list) and
 * a 20-minute run gave 2.
 */
export function promptsGiven(type, mins) {
  const rt = RUN_TYPES.find(t => t.id === type);
  const freq = (rt?.promptFreq || 7) * 60;
  const pool = PROMPTS[type] || PROMPTS.easy;
  const out = [];
  for (let at = freq, i = 0; at < mins * 60 - COOLDOWN_SECS; at += freq, i++) out.push(pool[i % pool.length]);
  return out;
}

// ── Run overview ──────────────────────────────────────────────────────────────

function renderRunOverview() {
  const rt      = RUN_TYPES.find(t => t.id === selectedType);
  // W3-20. For intervals, what will actually be said: the script for this
  // length (the prompt list is not played on an interval run).
  const prompts = selectedType === "intervals"
    ? intervalScript(selectedMins).map(p => ({ text: p.text, action: p.type === "work" ? "Working" : "Recovering" }))
    : promptsGiven(selectedType, selectedMins);

  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="rs-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="rs-back-btn" aria-label="Back">\u2190 Back</button>`}
        <h1 class="workout-header-title">${rt?.label || "Run"} \u2014 ${selectedMins} min</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-4);">
        <img src="assets/images/logo-icon-192.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">${rt?.coachOpening || "Your run is ready."}</p>
        <p class="text-sm text-muted" style="margin-top: var(--space-2);">
          ${buildConditionNote() ? `${buildConditionNote()} ` : ""}2-minute warm-up walk to start. ${prompts.length ? `I will prompt you ${prompts.length === 1 ? "once" : `${prompts.length} times`} during the run.` : "No prompts on a run this short: just the walk in and out."}
          Cooldown walk in the final 3 minutes.
        </p>
      </div>

      <div class="card" style="padding: var(--space-4);">
        <h3 style="font-size: var(--text-sm); color: var(--color-primary); margin-bottom: var(--space-3);">
          What I will prompt you with
        </h3>
        <div style="display: flex; flex-direction: column; gap: var(--space-3);">
          ${prompts.slice(0, 4).map(p => `
            <div style="border-left: 2px solid var(--color-border); padding-left: var(--space-3);">
              <p class="text-sm text-secondary">${p.text}</p>
            </div>
          `).join("")}
          ${prompts.length > 4 ? `
            <p class="text-xs text-muted">+ ${prompts.length - 4} more prompts during your run</p>
          ` : ""}
        </div>
      </div>

      <button class="btn btn-primary btn-large btn-full" id="rs-start-btn"
              style="margin-top: var(--space-6);">
        Let\u2019s go
      </button>
    </div>
  `;
}

function renderDurationSelector() {
  const rt = RUN_TYPES.find(t => t.id === selectedType);
  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-back" id="rs-back-btn" aria-label="Back">‹ Back</button>` : `<button class="btn btn-ghost" id="rs-back-btn" aria-label="Back">Back</button>`}
        <h1 class="workout-header-title">${rt?.label || "Run"}</h1>
      </div>

      <div class="card card-coach" style="margin-bottom: var(--space-5);">
        <img src="assets/images/logo-icon-192.png" alt=""
             class="coach-icon-small" aria-hidden="true">
        <p class="coach-message-text">How long today?</p>
      </div>

      <div class="ws-duration-grid" role="group" aria-label="Choose run duration">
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

function renderRunning() {
  const rt          = RUN_TYPES.find(t => t.id === selectedType);
  const totalSecs   = selectedMins * 60;
  const remaining   = Math.max(0, totalSecs - elapsed);
  const pct         = Math.round((elapsed / totalSecs) * 100);
  const condNote    = buildConditionNote();

  const phaseLabel  = inWarmup   ? "Warm-up walk"
                    : inCooldown ? "Cooling down"
                    : rt?.label  || "Running";

  return `
    <div class="view walk-session-view${_planCls()}">
      <div class="workout-header">
        ${_plan() ? `<button class="btn btn-ghost plan-exit" id="rs-exit-btn" aria-label="End run">Exit</button>` : `<button class="btn btn-ghost" id="rs-exit-btn" aria-label="End run">Exit</button>`}
        <h1 class="workout-header-title">${phaseLabel}</h1>
      </div>

      <div class="workout-progress-bar" role="progressbar"
           aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"
           aria-label="Run progress ${pct}%">
        <div class="workout-progress-fill" style="width: ${pct}%"></div>
      </div>

      <div class="ws-timer-block" role="timer">
        <div class="ws-timer-value" id="rs-timer-display">
          ${formatMMSS(remaining)}
        </div>
        <div class="ws-timer-label">remaining</div>
      </div>

      ${activePrompt ? `
        <div class="card ws-prompt-card ${activePrompt.isCooldown ? "ws-prompt-card--cooldown" : ""} ${activePrompt.isWarmup ? "ws-prompt-card--warmup" : ""}"
             role="status" aria-live="polite">
          <p class="ws-prompt-text">${activePrompt.text}</p>
          <button class="btn btn-ghost btn-sm ws-prompt-dismiss"
                  id="rs-prompt-dismiss"
                  aria-label="Acknowledge prompt">
            ${activePrompt.action || "Got it"}
          </button>
        </div>
      ` : `
        <div class="card ws-active-card">
          ${!sessionStarted ? `
            <div>
              <p class="coach-message-text">${rt?.coachOpening || ""}</p>
              ${condNote ? `<p class="text-sm text-muted" style="margin-top: var(--space-3);">${condNote}</p>` : ""}
            </div>
          ` : inWarmup ? `
            <div>
              <p class="coach-message-text" style="font-weight: var(--font-semibold);">
                Warm-up walk
              </p>
              <p class="text-secondary text-sm" style="margin-top: var(--space-2);">
                Walk briskly for 2 minutes. Let the legs wake up and the heart rate rise gently before you run. The first two minutes of running always feel harder than the rest — a proper warm-up changes that.
              </p>
            </div>
          ` : inCooldown ? `
            <div>
              <p class="coach-message-text" style="font-weight: var(--font-semibold);">
                Cooling down
              </p>
              <p class="text-secondary text-sm" style="margin-top: var(--space-2);">
                Ease down to a walk now. Let the heart rate settle gradually before you stop completely. Do not just halt — the cool-down walk is part of the session.
              </p>
            </div>
          ` : `
            <div>
              <p class="coach-message-text" style="font-weight: var(--font-semibold);">
                Running now
              </p>
              <p class="text-secondary text-sm" style="margin-top: var(--space-2);">
                Settle into your pace. I will check in with you as you go.
                ${selectedType === "easy" ? " Conversational pace — if talking is hard, slow down." : ""}
                ${selectedType === "long" ? " Almost embarrassingly slow is exactly right." : ""}
              </p>
            </div>
          `}
        </div>
      `}

      <div class="ws-controls">
        ${!sessionStarted ? `
          <button class="btn btn-primary btn-large btn-full" id="rs-start-btn">
            Start run
          </button>
        ` : `
          <button class="btn ${paused ? "btn-primary" : "btn-secondary"} btn-large btn-full"
                  id="rs-pause-btn"
                  aria-label="${paused ? "Resume run" : "Pause run"}">
            ${paused ? "Resume" : "Pause"}
          </button>
        `}
      </div>
    </div>
  `;
}

// LOG-4. These views log against the ACTIVITY, not an exercise -- there is
// no exercise object here and store.logLift() is keyed by id. A stable
// synthetic id per activity type means "last time" is a real comparable
// note rather than one orphaned entry per session.
const LOG_SUBJECT = { id: "activity-run", name: "Run", equipment: [] };

function renderDone() {
  const name = store.get("name") || "";
  const rt   = RUN_TYPES.find(t => t.id === selectedType);
  const mins = Math.floor(elapsed / 60);

  const completions = {
    easy:      "An easy run done. You have trained your aerobic system today. That work is in the bank.",
    intervals: "Intervals done. Hard efforts with proper recovery between them — that is the whole of it.",
    long:      "Long run done. That is the kind of session that compounds over months. Well run."
  };

  return `
    <div class="view walk-session-view${_planCls()}"${_plan() ? "" : ` style="text-align: center;"`}>
      <div class="card card-coach" style="margin-top: var(--space-8);">
        <img src="assets/images/logo-icon-192.png" alt=""
             class="coach-icon-small" aria-hidden="true">
        <div>
          ${_plan() ? `<h1 tabindex="-1">Run done.</h1>` : `<h2 style="color: var(--color-primary); margin-bottom: var(--space-2);">
            Run done.
          </h2>`}
          <p class="coach-message-text">
            ${name ? name + " \u2014 " : ""}${mins} minutes. ${completions[selectedType] || "Well done."}
          </p>
        </div>
      </div>

      ${renderLogBlock(LOG_SUBJECT, "run-log", "distance")}

      <div style="display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-6);">
        <button class="btn btn-primary btn-full" id="rs-reflect-btn">
          How did that feel?
        </button>
        ${_plan() ? `<button class="btn btn-secondary btn-full" id="rs-home-btn">Done</button>` : `<button class="btn btn-ghost btn-full" id="rs-home-btn">
          Back to today
        </button>`}
      </div>
    </div>
  `;
}

// ── Session engine ────────────────────────────────────────────────────────────

function startSession() {
  sessionStarted = true;
  paused         = false;
  inWarmup       = true;
  inCooldown     = false;
  elapsed        = 0;

  // 03 Aug 2026 v4 - wall-clock anchor, not tick-counted
  sessionStartedAt      = Date.now();
  totalPausedMs         = 0;
  pausedAt              = null;
  promptIndex           = 0;
  firedStructureIndices = new Set();

  checkpointSession("run", {
    selectedType,
    selectedMins,
    startedAt:              new Date(sessionStartedAt).toISOString(),
    totalPausedMs:          0,
    promptIndex:            0,
    firedStructureIndices:  [],
  });

  requestWakeLock();

  // Show warmup card immediately
  activePrompt = WARMUP_PROMPT;
  rerender();

  runTimer();
}

// 03 Aug 2026 v4 - extracted from startSession() so resumeSession() can
// restart the interval without duplicating the tick logic. elapsed is
// recomputed from timestamps every tick (session-resume.js), not
// incremented - so a throttled/delayed tick can never drift: whenever
// the next tick does fire, it immediately shows the true elapsed time.
function runTimer() {
  const totalSecs = selectedMins * 60;
  const rt        = RUN_TYPES.find(t => t.id === selectedType);
  const freqSecs  = (rt?.promptFreq || 7) * 60;

  // On a fresh start, elapsed is 0, so this is just freqSecs. On resume,
  // jump to the next upcoming threshold from *now* - don't replay any
  // prompts that would have fired during the gap.
  let nextPromptAt = elapsed > 0
    ? (Math.floor(elapsed / freqSecs) + 1) * freqSecs
    : freqSecs;

  if (sessionTimer) { clearInterval(sessionTimer); sessionTimer = null; }

  sessionTimer = setInterval(() => {
    if (paused) return;

    elapsed = computeElapsedSeconds(
      { startedAt: new Date(sessionStartedAt).toISOString(), totalPausedMs },
      null
    );

    // Update timer display without full rerender
    const timerEl = document.getElementById("rs-timer-display");
    const remaining = Math.max(0, totalSecs - elapsed);
    if (timerEl) timerEl.textContent = formatMMSS(remaining);

    // Update progress bar
    const bar = document.querySelector(".workout-progress-fill");
    if (bar) {
      const pct = Math.min(100, Math.round((elapsed / totalSecs) * 100));
      bar.style.width = `${pct}%`;
      // W6-5: the bar's value and name follow it (they were fixed at render).
      const pb = bar.closest(".workout-progress-bar");
      if (pb) { pb.setAttribute("aria-valuenow", pct); pb.setAttribute("aria-label", `Run progress ${pct}%`); }
    }

    // W6-5. A prompt left untapped clears itself after a minute, so the
    // next one can come (each waited for the last to be tapped, so a runner
    // who never looked got none). The cooldown stays until it is tapped.
    if (activePrompt && !activePrompt.isCooldown && elapsed - promptShownAt >= 60) {
      activePrompt = null;
      rerender();
    }

    // Warmup ends at WARMUP_SECS — show transition prompt
    if (inWarmup && elapsed >= WARMUP_SECS) {
      inWarmup = false;
      firePrompt({
        text: "Time to run. " + (selectedType === "easy"
          ? "Easy pace — you should be able to speak a sentence without gasping. If you cannot, slow down. You have " + formatMMSS(selectedMins * 60 - elapsed) + " ahead of you."
          : selectedType === "long"
          ? "Long run pace now — almost too slow feels about right. You have " + formatMMSS(selectedMins * 60 - elapsed) + " ahead. Settle in."
          : "First effort coming in 5 minutes. For now, settle into an easy jog."),
        action: "Running now"
      });
    }

    // Cooldown triggers at COOLDOWN_SECS before end
    if (!inCooldown && elapsed >= totalSecs - COOLDOWN_SECS) {
      inCooldown = true;
      firePrompt(COOLDOWN_PROMPT);
    }

    // Interval structure prompts (if interval run)
    // 03 Aug 2026 v4 - was exact-equality (elapsed === s.at), fragile even
    // without backgrounding since a single missed/delayed tick skipped a
    // cue silently. Now >= against a fired-index set, so a late tick still
    // catches up correctly instead of dropping the cue.
    if (selectedType === "intervals") {
      const structure = intervalScript(selectedMins);   // W3-20
      let upcomingIdx = -1;
      for (let i = 0; i < structure.length; i++) {
        if (elapsed >= structure[i].at && !firedStructureIndices.has(i)) { upcomingIdx = i; break; }
      }
      if (upcomingIdx !== -1 && !inWarmup && !inCooldown) {
        firedStructureIndices.add(upcomingIdx);
        const upcoming = structure[upcomingIdx];
        firePrompt({ text: upcoming.text, action: upcoming.type === "work" ? "Working" : "Recovering" });
      }
    } else if (elapsed >= nextPromptAt && elapsed < totalSecs - COOLDOWN_SECS && !activePrompt) {
      // Regular prompts for easy and long runs
      const pool   = PROMPTS[selectedType] || PROMPTS.easy;
      const prompt = pool[promptIndex % pool.length];
      promptIndex++;
      nextPromptAt += freqSecs;
      firePrompt(prompt);
    }

    // Session complete
    if (elapsed >= totalSecs) {
      endSession();
    }
  }, 1000);
}

// 03 Aug 2026 v4 - now checkpoints on every prompt fire, so a resume
// picks up from the correct promptIndex/firedStructureIndices rather
// than replaying from the start.
function firePrompt(prompt) {
  activePrompt = prompt;
  promptShownAt = elapsed;   // W6-5
  if ("vibrate" in navigator) navigator.vibrate([100, 50, 100]);
  checkpointSession("run", {
    selectedType,
    selectedMins,
    startedAt:              new Date(sessionStartedAt).toISOString(),
    totalPausedMs,
    promptIndex,
    firedStructureIndices:  Array.from(firedStructureIndices),
  });
  rerender();
}

// ── Wake Lock (03 Aug 2026 v4) ───────────────────────────────────────────────
// Best-effort layer, not a substitute for the resumable-session fix above:
// the lock is dropped instantly on backgrounding/screen-lock by the OS, and
// was broken entirely in installed iOS PWAs until iOS 18.4. Feature-detected
// and wrapped in try/catch - a refusal (low battery, user preference, older
// browser) is silent by design, the resumable state protects the user either way.

async function requestWakeLock() {
  if (!("wakeLock" in navigator)) return;
  try {
    wakeLockSentinel = await navigator.wakeLock.request("screen");
  } catch (err) {
    wakeLockSentinel = null;
  }
}

function releaseWakeLock() {
  if (wakeLockSentinel) {
    wakeLockSentinel.release().catch(() => {});
    wakeLockSentinel = null;
  }
}

// Browser drops the lock on backgrounding and won't restore it on its own -
// re-request when the tab regains focus, if a run is still actively going.
function handleVisibilityChange() {
  if (document.visibilityState === "visible" && phase === "running" && !paused) {
    requestWakeLock();
  }
}

function dismissPrompt() {
  if (activePrompt && !activePrompt.isCooldown && !activePrompt.isWarmup) {
  }
  activePrompt = null;
  rerender();
}

// 03 Aug 2026 v4 - tracks real pause duration (totalPausedMs) so elapsed
// stays accurate against wall-clock time, and re-checkpoints + re-requests
// Wake Lock on resume (both may have been dropped while paused/backgrounded).
function pauseSession() {
  paused = !paused;
  if (paused) {
    pausedAt = Date.now();
  } else {
    if (pausedAt) {
      totalPausedMs += Date.now() - pausedAt;
      pausedAt = null;
    }
    checkpointSession("run", {
      selectedType,
      selectedMins,
      startedAt:              new Date(sessionStartedAt).toISOString(),
      totalPausedMs,
      promptIndex,
      firedStructureIndices:  Array.from(firedStructureIndices),
    });
    requestWakeLock();
  }
  rerender();
}

function endSession() {
  if (sessionTimer) { clearInterval(sessionTimer); sessionTimer = null; }
  releaseWakeLock();

  // 23 Jul 2026 v3 (BUILD-3): migrated to store.logActivity(), matching
  // yoga-session.js v4's confirmed-working pattern.
  // P25. Only a genuinely pending entry: the leftover of the last
  // session carried its id and exercises into this one.
  const pending = store.pendingActivityEntry();
  const nowIso  = new Date().toISOString();

  const activityEntry = store.logActivity({
    ...(pending || { type: "run", source: "self-directed" }),
    type:          "run",
    sessionEnd:    nowIso,
    completedAt:   nowIso,
    status:        "completed",
    durationMins:  Math.floor(elapsed / 60),
  });

  if (activityEntry) {
    store.set("currentActivityEntry", activityEntry);
  }

  // 03 Aug 2026 v4 - genuine completion, nothing left to resume
  clearCheckpoint();

  phase = "done";
  rerender();
}

function resetSession() {
  dismountSessionGuard();
  if (sessionTimer) { clearInterval(sessionTimer); sessionTimer = null; }
  releaseWakeLock();
  if (visibilityListenerAdded) {
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    visibilityListenerAdded = false;
  }
  phase          = "type";
  selectedType   = null;
  selectedMins   = null;
  elapsed        = 0;
  paused         = false;
  sessionStarted = false;
  promptIndex    = 0;
  activePrompt   = null;
  inWarmup       = true;
  inCooldown     = false;
  // 03 Aug 2026 v4
  sessionStartedAt      = null;
  totalPausedMs         = 0;
  pausedAt              = null;
  firedStructureIndices = new Set();
  resumeCheckDone       = false;
  pendingResume         = null;
}

/** W3-21. Called by the router on the way out. Never ends a run in progress. */
export function onUnmount() {
  if (phase === "running" || sessionStarted) return;
  resetSession();
}

function formatMMSS(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// ── Exit confirmation overlay ──────────────────────────────────────────────
// Shown when user taps Exit during an active session.
// Replaces browser confirm() with a coach-voiced in-app card.

function showExitConfirm() {
  // W6-5. Paused, not stopped: Stay in session carries on where it was,
  // and the minutes on the card are not counted. (It cleared the timer and
  // Stay only removed the card: no prompts, no cooldown, no end.)
  const pausedByExit = !paused;
  if (pausedByExit) { paused = true; pausedAt = Date.now(); }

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
          Hold on — leave this run? You can save what you’ve done so far, or leave without saving it.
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
    if (pausedByExit) {   // W6-5
      if (pausedAt) { totalPausedMs += Date.now() - pausedAt; pausedAt = null; }
      paused = false;
    }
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
    ...(pending || { type: "run", source: "self-directed" }),
    type:          "run",
    sessionEnd:    nowIso,
    completedAt:   nowIso,
    status:        "partial",
    durationMins:  Math.floor(elapsed / 60),
  });

  if (activityEntry) {
    store.set("currentActivityEntry", activityEntry);
  }

  // 03 Aug 2026 v4 - deliberate exit-and-save; progress is already in
  // activityLog, nothing left to offer resuming. resetSession() (always
  // called right after this) handles releasing the Wake Lock.
  clearCheckpoint();
}


function rerender() {
  const main = document.getElementById("main-content");
  if (main) { main.innerHTML = render(); onMount(); }
}

// ── Mount ─────────────────────────────────────────────────────────────────────

export function onMount() {
  markStep(phase);   // SCREEN-TOP
  // W5-14. The Bad-day choice (views/bad-day-door.js).
  if (["type", "duration", "overview"].includes(phase) && badDayIds().length) {
    wireBadDayDoor(document.getElementById("main-content") || document, resetSession);
    return;
  }
  // SAFETY-GATE. Bound before the session controls; with the gate up
  // there is no overview, timer or log block for them to find.
  if (phase === "overview" && isGateDue()) {
    attachSafetyGate(document.getElementById("app") || document, {
      surface: "running-session",
      onAcknowledge: () => router.navigate("running-session"),
      onLeave:       () => router.navigate("today"),
    });
    return;
  }

  // LOG-4. Only present on the done screen; attachLogEvents() no-ops when
  // the block is absent and guards double-binding when it is not.
  attachLogEvents(LOG_SUBJECT, "run-log");

  // 03 Aug 2026 v4 - visibilitychange listener persists across rerenders
  // within this view's lifecycle; guard so it's only added once, since
  // onMount() runs on every rerender (pause, prompt, etc), not just cold
  // mount.
  if (!visibilityListenerAdded) {
    document.addEventListener("visibilitychange", handleVisibilityChange);
    visibilityListenerAdded = true;
  }

  // 03 Aug 2026 v4 - on cold mount only (not sub-sequent rerenders),
  // check for an interrupted run before showing the normal picker.
  if (phase === "type" && !sessionStarted && !resumeCheckDone) {
    resumeCheckDone = true;
    const resumable = getResumableSession("run");
    if (resumable) {
      pendingResume = resumable;
      phase = "resume";
      rerender();
      return;
    }
  }

  mountSessionGuard({
    isActive: () => phase === "running",
    label:    "run",
    onExit:   () => { savePartialSession(); resetSession(); router.navigate("reflect"); }
  });
  document.getElementById("rs-back-btn")?.addEventListener("click", () => {
    if (phase === "type")     { resetSession(); router.navigate("today"); }
    else if (phase === "duration") { phase = "type";     rerender(); }
    else if (phase === "overview") { phase = "duration"; rerender(); }
  });

  document.getElementById("rs-exit-btn")?.addEventListener("click", () => {
    showExitConfirm();
  });

  // W3-2. The severe-day choice, recorded as the coach's route records it.
  document.querySelectorAll("[data-severe-run]").forEach(btn => {
    btn.addEventListener("click", () => {
      const ids = severeToday();
      store.recordSeverePainChoice(ids, btn.dataset.severeRun);
      resetSession();
      router.navigate("coach-proposal");
    });
  });

  document.querySelectorAll(".ws-type-card[data-type]").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedType = btn.dataset.type;
      phase        = "duration";
      rerender();
    });
  });

  document.querySelectorAll(".ws-duration-card").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedMins = parseInt(btn.dataset.mins);
      phase        = "overview";
      rerender();
    });
  });

  document.getElementById("rs-start-btn")?.addEventListener("click", () => {
    if (phase === "overview") { phase = "running"; rerender(); }
    else startSession();
  });

  document.getElementById("rs-pause-btn")?.addEventListener("click", pauseSession);

  document.getElementById("rs-prompt-dismiss")?.addEventListener("click", dismissPrompt);

  document.getElementById("rs-reflect-btn")?.addEventListener("click", () => {
    resetSession();
    router.navigate("reflect");
  });

  document.getElementById("rs-home-btn")?.addEventListener("click", () => {
    resetSession();
    router.navigate("today");
  });

  document.getElementById("rs-resume-btn")?.addEventListener("click", resumeSession);
  document.getElementById("rs-start-fresh-btn")?.addEventListener("click", startFreshFromResume);
}

// 03 Aug 2026 v4 - restores full session state from a checkpoint and
// resumes the timer. elapsed is computed fresh from the checkpoint's
// timestamps, not trusted from any stored "elapsed" value (there isn't
// one) - this is the same computation runTimer()'s ticks use throughout.
function resumeSession() {
  const cp = pendingResume;
  if (!cp) { phase = "type"; rerender(); return; }

  selectedType           = cp.selectedType;
  selectedMins            = cp.selectedMins;
  sessionStartedAt        = new Date(cp.startedAt).getTime();
  totalPausedMs           = cp.totalPausedMs || 0;
  pausedAt                = null;
  promptIndex             = cp.promptIndex || 0;
  firedStructureIndices   = new Set(cp.firedStructureIndices || []);
  sessionStarted          = true;
  paused                  = false;
  activePrompt            = null;
  pendingResume           = null;

  elapsed = computeElapsedSeconds(
    { startedAt: cp.startedAt, totalPausedMs },
    null
  );

  const totalSecs = selectedMins * 60;
  inWarmup   = elapsed < WARMUP_SECS;
  inCooldown = elapsed >= totalSecs - COOLDOWN_SECS;

  phase = "running";
  requestWakeLock();
  rerender();
  runTimer();
}

function startFreshFromResume() {
  clearCheckpoint();
  pendingResume = null;
  phase = "type";
  rerender();
}
