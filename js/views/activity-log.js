/**
 * activity-log.js - Universal Activity Logging View
 * 08 Dec 2026 v10
 *
 * v10 - N4c HOW-TO GUIDES. Guide markers only: what you did (log-pick)
 *   and Save activity (log-save), for B7 on both tiers. Nothing on screen
 *   changes.
 *
 * 24 Nov 2026 v9
 *
 * v9 - P-46 S6 WORDS. Fewer words before the first button (spec §7: about
 *   15). The meaning kept; anything about safety unchanged.
 *
 * 06 Nov 2026 v8
 *
 * v8 - P-28 S4. Opened from Outside's Log it after a walk, run or ride, it
 *   keeps how the session was taken (Just go or Take three with you) on the
 *   entry as guideMe (Schema v1.123). Nothing on screen changes.
 *
 * v7 - P-27 TIDY (Graeme, 05 Nov: "One picker"). The Library's own grid is
 *   gone; this is the one picker, so it gains what only that grid had:
 *   Mindful and gentle (Yoga, Pilates, Stretching, Meditation) and
 *   Something else. Types "yoga", "stretch" and "mindful" were already
 *   known everywhere; "pilates" and "other" are new (labels, kind, colour
 *   in the same release; Schema v1.122). Both tiers.
 *
 * v6 - P-20 session 4 (Graeme, 01 Nov). "Body Balance" is a branded class's
 *   name (a trademark, as HYROX is): the choice is now "Yoga or Pilates
 *   class", on both tiers, its id kept so past entries still read right.
 *   The Plan's list also offers Reformer class (reformer-class), under
 *   Classes. Free gains nothing.
 *
 * 31 Oct 2026 v5
 *
 * v5 - STAGE PATH Session 8 (P-8; P-12, Graeme 29 Oct: the new look is the
 *   Plan's only, "It's the same thing, but it doesn't look like it"). On the
 *   Plan this room takes the new look: the heading at the left at the page
 *   size, the coach's words without the avatar card, and line icons in place
 *   of the emoji (is-plan, path.css). One tier check (_plan); Free's render
 *   is unchanged, byte for byte.
 *   Arriving from a door's Outside (path.js, Log it), the activity is
 *   already chosen (presetLogActivity, as from the Library).
 *
 * 18 Oct 2026 v4
 *
 * v4 - OLD-CREDITS-TIDY (Graeme, 18 Oct: "You do those things"). The
 *   older per-session credit count is no longer written (totalCredits,
 *   lastWorkoutCredits, lastWorkoutName, an entry's creditsEarned): nothing
 *   read it since August. The social action credits (community.credits,
 *   store.logActivity) are unchanged. As it was: BNH-Files
 *   Archive/DEVICE-662/OLD-CREDITS-TIDY.
 *
 * 17 Oct 2026 v3
 *
 * v3 - W6-9 SMALL-6. The Library's choice arrives chosen (handed over in
 *   memory; the key it read was never written), and leaving goes back where
 *   it came from (it ended in Settings).
 *
 * 29 Sep 2026 v2
 *
 * v2 - P26 (persona finding W2-20). A Strength group with "Gym or
 *   weights": the log had cardio, classes, sport and outdoor, and nothing
 *   for the gym. Logged as type "gym", which pacing counts;
 *   activity-labels reads a hand-logged one as "a gym session".
 *
 * v0.1 — Stub (S4-3 full build pending)
 *
 * Allows manual logging of any Tier 2 activity.
 * Full build includes: activity type picker, duration, intensity,
 * feel rating, coach reflection, activityLog write.
 */

import { store } from "../store.js";
import { isPremium } from "../auth.js";
import { lineIcon } from "../data/line-icons.js";

// STAGE PATH P-8 / P-12. The Plan's look: one tier check, a class and line icons.
const _plan = () => isPremium();
const _planCls = () => (_plan() ? " is-plan" : "");
const PLAN_ICON = { yoga: "yoga", pilates: "yoga", stretch: "mobility", mindful: "mind", other: "plus", run: "run", walk: "walk", cycle: "cycle", swim: "swim", row: "wave", gym: "gym", "body-balance": "yoga", "reformer-class": "yoga", spin: "cycle",
  boxing: "strength", hiit: "strength", class: "classes", tennis: "outside", football: "outside", golf: "outside", sport: "outside",
  hike: "mountain", "outdoor-cycle": "cycle", outdoor: "outside" };
const _icon = item => (_plan() ? lineIcon(PLAN_ICON[item.id] || "outside", 22) : item.icon);

export const centered = false;

// Pre-set activity type if navigated from Library
let activityType = null;

// W6-9. The Library's choice, handed over in memory (the Library wrote
// "pendingLogActivity", a name this screen never read, so the activity
// was forgotten). Matched by the words on the Library's card.
let _preset = null;
const LIBRARY_WORDS = { "spin class": "spin", "hiit": "hiit", "outdoor cycle": "outdoor-cycle", "body balance": "body-balance" };
/** v6. The groups this person sees: Reformer class is the Plan's. */
const _groups = () => ACTIVITY_GROUPS.map(g => ({ ...g, items: g.items.filter(i => !i.planOnly || _plan()) }));
let _presetWay = null;   // P-28: "just" | "three", from Outside's Log it
export function presetLogActivity(label, { guideMe = null } = {}) {
  _presetWay = ["just", "guide", "three"].includes(guideMe) ? guideMe : null;
  const l = String(label || "").trim().toLowerCase();
  const all = ACTIVITY_GROUPS.flatMap(g => g.items);
  const hit = all.find(i => i.label.toLowerCase() === l) || all.find(i => i.id === LIBRARY_WORDS[l]);
  _preset = hit ? hit.id : null;
}

const ACTIVITY_GROUPS = [
  { group: "Cardio", items: [
    { id: "run", label: "Run", icon: "\uD83C\uDFC3" },
    { id: "walk", label: "Walk", icon: "\uD83D\uDEB6" },
    { id: "cycle", label: "Cycle", icon: "\uD83D\uDEB4" },
    { id: "swim", label: "Swim", icon: "\uD83C\uDFCA" },
    { id: "row", label: "Row", icon: "\uD83D\uDEA3" },
  ]},
  { group: "Strength", items: [
    { id: "gym", label: "Gym or weights", icon: "\uD83C\uDFCB\uFE0F" },
  ]},
  { group: "Classes", items: [
    { id: "body-balance", label: "Yoga or Pilates class", icon: "\uD83E\uDDD8" },
    { id: "reformer-class", label: "Reformer class", icon: "\uD83E\uDDD8", planOnly: true },
    { id: "spin", label: "Spin / cycle class", icon: "\uD83D\uDEB4" },
    { id: "boxing", label: "Boxing", icon: "\uD83E\uDD4A" },
    { id: "hiit", label: "HIIT / circuits", icon: "\uD83D\uDD25" },
    { id: "class", label: "Other class", icon: "\uD83C\uDFE5" },
  ]},
  { group: "Sport", items: [
    { id: "tennis", label: "Tennis", icon: "\uD83C\uDFBE" },
    { id: "football", label: "Football", icon: "\u26BD" },
    { id: "golf", label: "Golf", icon: "\u26F3" },
    { id: "sport", label: "Other sport", icon: "\uD83C\uDFC6" },
  ]},
  { group: "Outdoor", items: [
    { id: "hike", label: "Hike", icon: "\u26F0" },
    { id: "outdoor-cycle", label: "Outdoor cycle", icon: "\uD83D\uDEB4" },
    { id: "outdoor", label: "Other outdoor", icon: "\uD83C\uDF32" },
  ]},
  { group: "Mindful and gentle", items: [
    { id: "yoga", label: "Yoga", icon: "\uD83E\uDDD8" },
    { id: "pilates", label: "Pilates", icon: "\uD83E\uDDD8" },
    { id: "stretch", label: "Stretching", icon: "\uD83C\uDF3F" },
    { id: "mindful", label: "Meditation", icon: "\uD83D\uDE4F" },
    { id: "other", label: "Something else", icon: "\u2754" },
  ]},
];

const FEEL_LABELS = ["Very easy", "Easy", "Manageable", "Challenging", "Very hard"];

let selectedType   = null;
let durationMins   = 30;
let feelRating     = 3;
let logSaved       = false;

export function render() {
  activityType = _preset;
  if (activityType) selectedType = activityType;

  if (logSaved) return renderSaved();

  return `
    <div class="view activity-log-view${_planCls()}">
      <div class="view-header">
        <h1>Log an Activity</h1>
      </div>

      <div class="card card-coach" style="margin-bottom:var(--space-5);">
        <img src="assets/images/logo-icon-128.png" alt="" class="coach-icon-small" aria-hidden="true">
        <p>What did you do? I’ll use it in what I suggest next.</p>
      </div>

      ${!selectedType ? renderTypePicker() : renderLogForm()}
    </div>
  `;
}

function renderTypePicker() {
  return `
    <div class="activity-log-picker" data-guide-target="log-pick">
      ${_groups().map(group => `
        <h3 class="activity-group-heading">${group.group}</h3>
        <div class="activity-type-grid">
          ${group.items.map(item => `
            <button class="activity-type-card" data-type="${item.id}"
                    aria-label="${item.label}">
              <span aria-hidden="true">${_icon(item)}</span>
              <span>${item.label}</span>
            </button>
          `).join("")}
        </div>
      `).join("")}
    </div>
  `;
}

function renderLogForm() {
  const typeLabel = ACTIVITY_GROUPS
    .flatMap(g => g.items)
    .find(i => i.id === selectedType)?.label || selectedType;

  return `
    <div class="activity-log-form">
      <div class="activity-log-selected">
        <span class="activity-log-type">${typeLabel}</span>
        <button class="btn btn-ghost btn-small" id="activity-change-btn">Change</button>
      </div>

      <div class="card" style="margin-top:var(--space-4);">
        <div class="form-field">
          <label class="form-label">How long? (minutes)</label>
          <div class="activity-duration-row">
            <button class="checkin-sleep-btn" id="dur-minus" aria-label="Less">&#8722;</button>
            <div style="flex:1;text-align:center;">
              <span class="checkin-sleep-number" id="dur-display">${durationMins}</span>
              <span class="checkin-sleep-unit">mins</span>
            </div>
            <button class="checkin-sleep-btn" id="dur-plus" aria-label="More">&#43;</button>
          </div>
        </div>

        <div class="form-field" style="margin-top:var(--space-4);">
          <label class="form-label" for="activity-feel-slider">
            How did it feel?
            <span id="activity-feel-label" class="text-muted"> — ${FEEL_LABELS[feelRating - 1]}</span>
          </label>
          <input type="range" id="activity-feel-slider"
                 class="checkin-slider"
                 min="1" max="5" step="1" value="${feelRating}"
                 aria-label="How did it feel, 1 very easy to 5 very hard"
                 aria-valuetext="${FEEL_LABELS[feelRating - 1]}">
          <div class="checkin-slider-ends" aria-hidden="true">
            <span>Very easy</span><span>Very hard</span>
          </div>
        </div>
      </div>

      <button class="btn btn-primary btn-large btn-full" id="activity-save-btn" data-guide-target="log-save"
              style="margin-top:var(--space-5);">
        Save activity
      </button>
      <button class="btn btn-ghost btn-full" id="activity-cancel-btn"
              style="margin-top:var(--space-3);">
        Cancel
      </button>
    </div>
  `;
}

function renderSaved() {
  return `
    <div class="view activity-log-view${_planCls()}">
      <div class="card card-coach" style="margin-top:var(--space-8);">
        <img src="assets/images/logo-icon-128.png" alt="" class="coach-icon-small" aria-hidden="true">
        <div>
          <h3>Logged.</h3>
          <p>Good work. I will factor that in next time I suggest something.</p>
        </div>
      </div>
      <button class="btn btn-primary btn-full" id="activity-done-btn"
              style="margin-top:var(--space-5);">
        Done
      </button>
    </div>
  `;
}

export function onMount() {
  _preset = null; // W6-9: read once

  // Type picker
  document.querySelectorAll(".activity-type-card").forEach(card => {
    card.addEventListener("click", () => {
      selectedType = card.dataset.type;
      rerender();
    });
  });

  // Change type
  document.getElementById("activity-change-btn")?.addEventListener("click", () => {
    selectedType = null;
    rerender();
  });

  // Duration
  document.getElementById("dur-minus")?.addEventListener("click", () => {
    durationMins = Math.max(5, durationMins - 5);
    const el = document.getElementById("dur-display");
    if (el) el.textContent = durationMins;
  });
  document.getElementById("dur-plus")?.addEventListener("click", () => {
    durationMins = Math.min(180, durationMins + 5);
    const el = document.getElementById("dur-display");
    if (el) el.textContent = durationMins;
  });

  // Feel slider
  const feelSlider = document.getElementById("activity-feel-slider");
  const feelLabel  = document.getElementById("activity-feel-label");
  if (feelSlider && feelLabel) {
    feelSlider.addEventListener("input", () => {
      feelRating = parseInt(feelSlider.value);
      feelLabel.textContent = " \u2014 " + FEEL_LABELS[feelRating - 1];
      feelSlider.setAttribute("aria-valuetext", FEEL_LABELS[feelRating - 1]);
    });
  }

  // Save
  document.getElementById("activity-save-btn")?.addEventListener("click", () => {
    if (!selectedType) return;

    // PT-6 / PT-3, 12 Aug 2026. Bypassed store.logActivity(), and wrote
    // `duration` and `loggedAt` where progress.js reads `durationMins`
    // and `completedAt`.
    //
    // This is the worst place for that fault to sit: it is the screen
    // where somebody manually logs a session they were pleased with -- a
    // swim, a long walk, a game of football -- and Progress then counted
    // every one of them as zero minutes. Somebody deliberately telling
    // the app what they did, and the app not hearing it.
    const nowIso = new Date().toISOString();
    store.logActivity({
      id:            "act-" + Date.now(),
      type:          selectedType,
      name:          ACTIVITY_GROUPS.flatMap(g => g.items).find(i => i.id === selectedType)?.label || selectedType,
      source:        "self-logged",
      status:        "completed",
      durationMins:  durationMins,
      feel:          FEEL_LABELS[feelRating - 1].toLowerCase().replace(" ", "-"),
      completedAt:   nowIso,
      sessionEnd:    nowIso,
      // P-28. How an outdoor session was taken, when it came from Outside.
      ...(_presetWay && ["walk", "run", "cycle"].includes(selectedType) ? { guideMe: _presetWay } : {}),
    });
    _presetWay = null;

    logSaved = true;
    rerender();
  });

  // Done / cancel
  function goBack() {
    logSaved = false; selectedType = null;
    // W6-9. Back where they came from (it ended in Settings: the key it
    // read was never written).
    if (router.history && router.history.length) router.back();
    else router.navigate("library");
  }
  document.getElementById("activity-done-btn")?.addEventListener("click", goBack);
  document.getElementById("activity-cancel-btn")?.addEventListener("click", goBack);
}

function rerender() {
  const main = document.getElementById("main-content");
  if (main) { main.innerHTML = render(); onMount(); }
}
