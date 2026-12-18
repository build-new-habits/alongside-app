/**
 * js/views/arc-setup.js
 * 18 Dec 2026 v10
 *
 * v10 - N13 PHYSIO-ARC. Change it first (What your physio or trainer
 *   changed) opens here with their suggestion filled in (arcSetupSuggest):
 *   a fresh arc, the whole list of aims so the suggested one shows, its
 *   strands and how you'd know. Nothing changes until Yes, that's mine; then,
 *   if the aim is still theirs, provenance "assigned" and suggestedBy.
 *
 * 13 Dec 2026 v9
 *
 * v9 - The weight and shape aims (adultOnly, released 13 Dec) are never
 *   offered in the 16-17 version, in the suggestions or the full list (CAP
 *   Code 13.3). Every other aim is shown as before.
 *
 * 23 Nov 2026 v8
 *
 * v8 - P-39 S4. What matters most in Making my Move leads: its aims come
 *   first on "What do you want to be able to do?", with one line saying
 *   why. Nothing is removed (None of these still shows everything).
 *
 * v7 - P-25 HOW-TO GUIDES. Guide markers only: the aims (aims), what feeds
 *   it (strands), Continue (continue), Skip for now (skip) and Yes, that's
 *   mine (yes-mine). Nothing else changes.
 *
 * 06 Nov 2026 v6
 *
 * v6 - P-28 S5 (E, said lightly; wording A6 approved 05 Nov). Under the
 *   aims: "Whatever you're working towards, In Step makes room for the
 *   people around you too." With In Step's icon; nothing to press.
 *
 * v5 - STAGE PATH Session 9 (CLOSE; P-12 F5; Graeme, 31 Oct: "‹ Back"). On
 *   the Plan only: "‹ Back" (it said "← Back"), no house beside it, the
 *   question in the Plan's look, and None of these, Skip for now and Start
 *   again drawn as buttons (they were bare words). Free unchanged.
 *
 * 04 Oct 2026 v4
 *
 * v4 - D-3 ARC-HOME (device test, 04 Oct). The arc screen can change the
 *   arc it shows, so this view takes a mode from it (arcSetupMode(), read
 *   once at mount):
 *     strands - What feeds it, with the arc's own strands already chosen;
 *               Save keeps the arc (same aim, same week);
 *     marker  - How would you know it was happening, with their words in
 *               the box; Save keeps the arc;
 *     fresh   - all four questions, the current aim already chosen (keep
 *               it or pick another); "Yes, that's mine" starts it again
 *               from week 1 (startedAt is today), which is what a renewed
 *               or new arc is.
 *   In strands and marker, Back returns to the arc without saving. With
 *   no mode (setting one up from nothing) nothing has changed. The current
 *   aim is always in the list, even when today's situations would not
 *   offer it, and so are the arc's own strands (shown, so they can be
 *   taken off, never kept unseen).
 *
 * 02 Oct 2026 v3
 *
 * v3 - W5-15. Aims are offered with the listed areas (aims about the back
 *   lead only with a back listed); the strand step says only body strands
 *   lean sessions, the others light from practice.
 *
 * 28 Sep 2026 v2
 *
 * v2 - F7 LANDMARK. role="main" (and its label) removed from the view's
 *   wrapper: index.html's <main> is the one main landmark; a second,
 *   nested inside it, is announced twice and fails landmark rules.
 *
 * ARC-3-SETUP. The four questions that build an arc.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  THE MODEL IS DECOMPOSITION, NOT SMART
 * ─────────────────────────────────────────────────────────────────────
 *
 * From how a coach actually works. They do not help somebody phrase a
 * goal, they take one apart: "improve your sprint start" becomes the
 * start, the strength under it, the reactivity that triggers it, and how
 * you are at the line.
 *
 *   What do you want to be able to do?   -> specific, as a CAPABILITY
 *   How would you know it was happening? -> replaces "measurable"
 *   What feeds it?                       -> up to three strands
 *   Is this yours?                       -> replaces "relevant"
 *
 * THERE IS NO "BY WHEN", AND THERE NEVER WILL BE. A date is a thing you
 * fail on a Tuesday. verify-arc3.mjs fails if one appears.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  WHY THIS IS THE FIRST PREMIUM EXPERIENCE
 * ─────────────────────────────────────────────────────────────────────
 *
 * Graeme, 3 Sep: upgrading should not reveal a pre-filled arc. The arc
 * should be built WITH the person, and this conversation is the thing
 * worth paying for. So the aim is never guessed from their old goals,
 * even though we could -- being asked is the product.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  ONE SCREEN, ONE QUESTION
 * ─────────────────────────────────────────────────────────────────────
 *
 * Four steps rather than one long form. This is the one place in the app
 * where extra screens are correct: each asks a single thing, which is
 * what the psychological specification requires, and a form asking all
 * four at once would read as an intake questionnaire -- the exact
 * register this product exists to avoid.
 */

import { store } from "../store.js";
import { isPremium } from "../auth.js";
import { AIMS, STRANDS, aimById, strandsForAim, situationsFor, aimsFor } from "../data/aims.js";
import { aimsForMost, purposeById } from "../data/my-move.js";
import { bodyAreasOf } from "../data/conditions.js";
import { isYoung } from "../data/age-version.js";
import { PURPOSE_LINES } from "../data/empathy-transfer.js";
import { lineIcon } from "../data/line-icons.js";

const esc = s => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

// D-3. How the next mount starts: null (setting one up), "strands",
// "marker" or "fresh". Set by the arc screen just before it navigates
// here, read once at mount, never stored.
let _nextMode = null;
export function arcSetupMode(mode) {
  _nextMode = ["strands", "marker", "fresh"].includes(mode) ? mode : null;
}

// N13. A physio or trainer's suggestion to start from, read once at mount.
let _nextSuggest = null;
export function arcSetupSuggest(s) { _nextSuggest = s && s.aimId ? s : null; }

export function ArcSetupView(router) {

  let step    = 1;
  let aimId   = null;
  let chosen  = [];
  let marker  = "";
  let showAll = false;   // "none of these" -- the whole vocabulary, always one tap away
  let mode    = null;    // D-3

  let suggest = null;    // N13
  // D-3. Start from the arc that is there, in the mode the arc screen asked for.
  {
    mode = _nextMode; _nextMode = null;
    const arc = store.get("arc") || {};
    if (mode && arc.aimId) {
      aimId  = arc.aimId;
      chosen = mode === "fresh" ? [] : (arc.strands || []).slice();
      marker = mode === "fresh" ? "" : (arc.marker || "");
      step   = mode === "strands" ? 2 : mode === "marker" ? 3 : 1;
    } else {
      mode = null;
    }
    // N13. Change it first: their suggestion, as a fresh arc to look over.
    suggest = _nextSuggest; _nextSuggest = null;
    if (suggest) { mode = "fresh"; aimId = suggest.aimId; chosen = suggest.strands.slice(); marker = suggest.marker || ""; step = 1; showAll = true; }
  }
  const editing = () => mode === "strands" || mode === "marker";

  function mount(container) { render(container); }

  function render(container) {
    const plan = isPremium();
    container.innerHTML = `
      <div class="mc-view${plan ? " is-plan" : ""}">
        <div class="mc-header">
          ${plan ? `<button class="btn btn-ghost plan-back" id="as-back-btn">‹ Back</button>` : `<button class="btn btn-ghost" id="as-back-btn" aria-label="Back">&larr; Back</button>`}
          <span class="mc-header-title">${mode === "fresh" ? "A fresh arc" : "Your arc"}</span>
        </div>
        ${step === 1 ? stepAim()
        : step === 2 ? stepStrands()
        : step === 3 ? stepMarker()
        : stepConfirm()}
      </div>`;
    wire(container);
    // One question per screen means the heading is the question, so it
    // is what a screen reader should land on.
    container.querySelector("h1")?.focus?.();
  }

  // ── 1. The capability ────────────────────────────────────────────
  function stepAim() {
    // SITUATIONS, 03 Sep 2026. v1 showed all fifteen aims to everybody,
    // so a sprinter and a seventy-six-year-old got the same menu.
    // Graeme: "if you're asking more than ten questions to anybody
    // you're asking too many."
    //
    // What is shown is derived from what the app already knows -- age
    // band, activity level, conditions, whether they are coming back
    // from something. Nothing is asked again.
    //
    // NOTHING IS EVER REMOVED FOR AGE OR CONDITION, with one exception set by
    // law, not judgement: the weight and shape aims (adultOnly) are never shown
    // in the 16-17 version (CAP Code 13.3; 13 Dec). "None of these"
    // opens the whole vocabulary, and it is present on every render.
    // Deciding what somebody is allowed to want is the judgement this
    // audience already gets everywhere else.
    let shown = showAll ? AIMS.list : aimsFor(situationsFor(store), 8, bodyAreasOf(store.get("conditions") || []));
    // P-39 S4. What matters most to them (Making my Move) leads, in its order.
    const first = showAll ? [] : aimsForMost().map(aimById).filter(Boolean);
    if (first.length) shown = [...first, ...shown.filter(a => !first.some(f => f.id === a.id))].slice(0, 8);
    const mostWord = first.length ? purposeById(store.get("myMove").most)?.short : null;
    // D-3. The aim already chosen is always there to keep.
    if (aimId && !shown.some(a => a.id === aimId) && aimById(aimId)) shown = [aimById(aimId), ...shown];
    // 13 Dec. The weight and shape aims are for adults only (CAP Code 13.3).
    if (isYoung()) shown = shown.filter(a => !a.adultOnly);

    return `
      <h1 class="as-question" tabindex="-1">What do you want to be able to do?</h1>
      <p class="as-help">
        Something you'd notice yourself doing. Not a number \u2014 a thing.
      </p>${mostWord ? `
      <p class="as-help" id="as-most">The first ones fit what you said matters most: ${esc(mostWord)}.</p>` : ""}
      <div class="as-options" role="group" aria-label="Choose one" data-guide-target="aims">
        ${shown.map(a => `
          <button class="as-option ${aimId === a.id ? "as-option--on" : ""}"
                  data-aim="${a.id}" aria-pressed="${aimId === a.id}">
            ${esc(a.label)}
          </button>`).join("")}
      </div>
      <p class="as-help instep-purpose" id="as-instep"><span class="instep-eyebrow" aria-hidden="true">${lineIcon("instep", 18)}</span>${esc(PURPOSE_LINES.arcSetup)}</p>

      ${showAll ? `
        <p class="as-count">Everything I can hold for you.</p>
      ` : `
        <button class="btn ${isPremium() ? "btn-secondary" : "btn-ghost"} btn-full" id="as-all-btn">
          None of these \u2014 show me everything
        </button>
      `}

      <button class="btn btn-primary btn-large btn-full" id="as-next-btn" data-guide-target="continue" ${aimId ? "" : "disabled"}>
        Continue
      </button>`;
  }

  // ── 2. What feeds it ─────────────────────────────────────────────
  function stepStrands() {
    let cands = strandsForAim(aimId);
    // D-3. A strand already in the arc is shown even when this aim would
    // not offer it now, so it can be seen and taken off, never kept unseen.
    const extra = chosen.filter(id => !cands.some(c => c.id === id) && STRANDS[id])
      .map(id => ({ ...STRANDS[id], id }));
    cands = [...extra, ...cands];
    const full  = chosen.length >= AIMS.maxStrands;
    return `
      <h1 class="as-question" tabindex="-1">What feeds it?</h1>
      <p class="as-help">
        Pick up to ${AIMS.maxStrands}. The body ones are what I'll lean your sessions towards; the others light up on Progress when you do a breathing or mindful practice.
      </p>
      <div class="as-options" role="group" aria-label="Choose up to ${AIMS.maxStrands}" data-guide-target="strands">
        ${cands.map(s => {
          const on = chosen.includes(s.id);
          return `
          <button class="as-option ${on ? "as-option--on" : ""}"
                  data-strand="${s.id}"
                  aria-pressed="${on}"
                  ${!on && full ? "disabled" : ""}>
            ${esc(s.label)}
            ${s.kind === "mind" ? `<span class="as-kind">not a movement</span>` : ""}
          </button>`;
        }).join("")}
      </div>
      <p class="as-count" aria-live="polite">${chosen.length} of ${AIMS.maxStrands} chosen</p>
      ${editing() ? `
      <button class="btn btn-primary btn-large btn-full" id="as-save-btn" ${chosen.length ? "" : "disabled"}>
        Save
      </button>` : `
      <button class="btn btn-primary btn-large btn-full" id="as-next-btn" data-guide-target="continue" ${chosen.length ? "" : "disabled"}>
        Continue
      </button>`}`;
  }

  // ── 3. How they would know ───────────────────────────────────────
  function stepMarker() {
    return `
      <h1 class="as-question" tabindex="-1">How would you know it was happening?</h1>
      <p class="as-help">
        In your words. Nothing measures this and nothing checks it \u2014 I'll just
        read it back to you now and then.
      </p>
      <label class="as-label" for="as-marker">What you'd notice</label>
      <textarea class="as-input" id="as-marker" rows="4"
                placeholder="Getting up off the floor without thinking about it first">${esc(marker)}</textarea>
      ${editing() ? `
      <button class="btn btn-primary btn-large btn-full" id="as-save-btn">Save</button>` : `
      <button class="btn btn-primary btn-large btn-full" id="as-next-btn" data-guide-target="continue">Continue</button>
      <button class="btn ${isPremium() ? "btn-secondary" : "btn-ghost"} btn-full" id="as-skip-btn" data-guide-target="skip">Skip for now</button>`}`;
  }

  // ── 4. Is this yours ─────────────────────────────────────────────
  function stepConfirm() {
    const aim  = aimById(aimId);
    const labs = chosen.map(id => (STRANDS[id] || {}).label).filter(Boolean);
    return `
      <h1 class="as-question" tabindex="-1">Is this yours?</h1>
      <p class="as-help">
        An aim somebody else picked for you \u2014 a doctor, a partner, an older
        version of you \u2014 is the kind that gets abandoned. This one should be
        yours.
      </p>

      <div class="as-summary">
        <p class="as-summary-aim">${esc(aim ? aim.label : "")}</p>
        <p class="as-summary-strands">${labs.map(esc).join(" \u00B7 ")}</p>
        ${marker.trim() ? `<p class="as-summary-marker">\u201C${esc(marker.trim())}\u201D</p>` : ""}
      </div>

      <p class="as-help">
        No dates, nothing to keep up with. Change it or stop it whenever you like.
      </p>

      <button class="btn btn-primary btn-large btn-full" id="as-start-btn" data-guide-target="yes-mine">Yes, that's mine</button>
      <button class="btn ${isPremium() ? "btn-secondary" : "btn-ghost"} btn-full" id="as-restart-btn">Start again</button>`;
  }

  function wire(container) {
    container.querySelector("#as-back-btn")?.addEventListener("click", () => {
      // D-3. Changing one part: Back is back to the arc, nothing saved.
      if (editing()) { router.navigate("stretch-arc", { fromBack: true }); return; }
      if (step > 1) { step -= 1; render(container); }
      else router.navigate("stretch-arc", { fromBack: true });
    });

    container.querySelector("#as-all-btn")?.addEventListener("click", () => {
      showAll = true;
      render(container);
    });

    container.querySelectorAll("[data-aim]").forEach(btn => {
      btn.addEventListener("click", () => {
        // Changing the aim clears strands: they belong to the aim, and
        // silently keeping ones the new aim does not offer would leave
        // an arc whose parts do not match.
        if (aimId !== btn.dataset.aim) chosen = [];
        aimId = btn.dataset.aim;
        render(container);
      });
    });

    container.querySelectorAll("[data-strand]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.strand;
        if (chosen.includes(id)) chosen = chosen.filter(s => s !== id);
        else if (chosen.length < AIMS.maxStrands) chosen.push(id);
        render(container);
      });
    });

    const ta = container.querySelector("#as-marker");
    ta?.addEventListener("input", () => { marker = ta.value; });

    container.querySelector("#as-next-btn")?.addEventListener("click", () => {
      if (step === 3 && ta) marker = ta.value;
      step += 1;
      render(container);
    });

    container.querySelector("#as-skip-btn")?.addEventListener("click", () => {
      marker = "";
      step = 4;
      render(container);
    });

    container.querySelector("#as-restart-btn")?.addEventListener("click", () => {
      step = 1; aimId = null; chosen = []; marker = "";
      render(container);
    });

    // D-3. Save one changed part: the same arc, the same aim, the same week.
    container.querySelector("#as-save-btn")?.addEventListener("click", () => {
      if (step === 3 && ta) marker = ta.value;
      const arc = store.get("arc") || {};
      store.set("arc", { ...arc, strands: chosen.slice(), marker: marker.trim() });
      router.navigate("stretch-arc");
    });

    container.querySelector("#as-start-btn")?.addEventListener("click", () => {
      const today = new Date().toISOString().split("T")[0];
      const arc   = store.get("arc") || {};
      store.set("arc", {
        ...arc,
        aimId,
        strands:    chosen.slice(),
        marker:     marker.trim(),
        active:     true,
        // N13. Still the aim they suggested: theirs, and who.
        provenance: suggest && aimId === suggest.aimId ? "assigned" : "self",
        suggestedBy: suggest && aimId === suggest.aimId && suggest.by ? suggest.by : undefined,
        acceptedAt: today,
        // Kept if one exists: restarting is a continuation, not a reset.
        // D-3. Except a fresh arc, asked for by name: it starts at week 1.
        startedAt:   mode === "fresh" ? today : (arc.startedAt || today),
        zonesWorked: arc.zonesWorked || {},
      });
      router.navigate("stretch-arc");
    });
  }

  return { mount };
}
