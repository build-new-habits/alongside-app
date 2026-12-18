/**
 * js/views/red-flag.js
 * 18 Dec 2026 v5
 *
 * v5 - N14 SAFETY-SIGNPOST. One stop screen for everyone, whatever they
 *   answered: get checked, Call NHS 111 and Call 999 to tap, and the
 *   unconditional emergency line. A stop saved before N14 ("emergency" or
 *   "advice") shows the same screen.
 *
 * 17 Oct 2026 v4
 *
 * v4 - W6-14 RED-FLAG-REPEAT. When the questions come back, one line
 *   under the introduction says why (data/red-flag.js repeatReason()): a
 *   new area, changed wording, or a month. The first time, none.
 *
 * 29 Sep 2026 v3
 *
 * v3 - P26, A WAY OUT (persona finding W2-20). The questions had no way
 *   out but answering. "Not now" goes Home without answering: nothing is
 *   recorded, the session asked for is dropped (not left to open later),
 *   and the screen comes first again next time.
 *
 * v2 - F7 LANDMARK. role="main" (and its label) removed from the view's
 *   wrapper: index.html's <main> is the one main landmark; a second,
 *   nested inside it, is announced twice and fails landmark rules.
 *
 * RED-FLAG. The "before you start" safety screen and its stop. The
 * rules, the wording and the reasons are in js/data/red-flag.js; this
 * file only shows them.
 *
 * Three phases:
 *   ask     the three questions, one answer each (No / Yes / I'm not
 *           sure), nothing preselected. Continue is never disabled: an
 *           unanswered question says so and takes focus (3.3.1).
 *   stop    the message for the level, a way to call, the unconditional
 *           emergency line, what is still open (Wellbeing), and the
 *           self-clear with its confirmation.
 *   (clear) nothing flagged: straight on to where they were going.
 *
 * REGISTER. This is deliberately the one place in the product that
 * sounds like this (review pack, 16 Aug). Plain, short, no warmth that
 * could read as "it's probably fine", no alarm beyond what the answer
 * calls for.
 *
 * Keyboard and screen reader: each question is a radiogroup built from
 * native radio inputs, so arrow keys and the announced state are the
 * browser's own. Headings in order; focus moves to the heading of each
 * phase.
 */

import {
  RED_FLAG_QUESTIONS, RED_FLAG_ANSWERS, RED_FLAG_INTRO, RED_FLAG_ALWAYS,
  RED_FLAG_MESSAGES, RED_FLAG_CLEAR_CONFIRM,
  redFlagStop, recordScreen, clearRedFlag, takePendingRoute, repeatReason,
} from "../data/red-flag.js";

export function RedFlagView(router) {
  let answers = {};
  let error   = "";
  let clearError = "";

  function mount(container) {
    const stop = redFlagStop();
    container.innerHTML = stop ? renderStop(stop) : renderAsk();
    stop ? attachStop(container) : attachAsk(container);
    container.querySelector("h1")?.focus();
  }

  function renderAsk() {
    return `
      <div class="view rf-view">
        <h1 class="rf-title" id="rf-title" tabindex="-1">Before you start</h1>
        <p class="rf-intro">${RED_FLAG_INTRO}</p>
        ${(() => { const why = repeatReason(); return why ? `<p class="rf-intro rf-why">${why}</p>` : ""; })()}
        <form class="rf-form" novalidate>
          ${RED_FLAG_QUESTIONS.map((q, i) => `
            <fieldset class="rf-q" id="rf-${q.id}">
              <legend class="rf-q__text"><span class="rf-q__n">${i + 1}.</span> ${q.text}</legend>
              <div class="rf-q__answers">
                ${RED_FLAG_ANSWERS.map(a => `
                  <label class="rf-answer">
                    <input type="radio" name="${q.id}" value="${a.v}" ${answers[q.id] === a.v ? "checked" : ""}>
                    <span>${a.l}</span>
                  </label>`).join("")}
              </div>
            </fieldset>`).join("")}
          <p class="rf-error" id="rf-error" role="alert">${error}</p>
          <button type="submit" class="btn btn-primary btn-large btn-full" id="rf-continue">Continue</button>
          <button type="button" class="btn btn-ghost btn-full" id="rf-not-now">Not now</button>
        </form>
        <p class="rf-always">${RED_FLAG_ALWAYS}</p>
      </div>`;
  }

  function attachAsk(container) {
    const form = container.querySelector(".rf-form");
    form?.addEventListener("change", e => {
      if (e.target.name) answers[e.target.name] = e.target.value;
    });
    container.querySelector("#rf-not-now")?.addEventListener("click", () => {
      // Nothing recorded: not answering is not an answer. The session
      // asked for is dropped, so it does not open by itself later.
      takePendingRoute();
      answers = {}; error = "";
      router.navigate("today");
    });
    form?.addEventListener("submit", e => {
      e.preventDefault();
      const missing = RED_FLAG_QUESTIONS.find(q => !answers[q.id]);
      if (missing) {
        error = "Please answer each question. “I’m not sure” is a fine answer.";
        const el = container.querySelector("#rf-error");
        if (el) el.textContent = error;
        container.querySelector(`#rf-${missing.id} input`)?.focus();
        return;
      }
      error = "";
      const level = recordScreen(answers);
      if (level) { mount(container); return; }
      router.navigate(takePendingRoute() || "today");
    });
  }

  function renderStop() {
    // N14: one stop for everyone, whatever the level saved; no sorting by severity.
    const m = RED_FLAG_MESSAGES.stop;
    const call = `<a class="btn btn-primary btn-large btn-full rf-call" href="tel:111">Call NHS 111</a>
        <a class="btn btn-secondary btn-full rf-call" href="tel:999">Call 999</a>`;
    return `
      <div class="view rf-view rf-view--stop">
        <h1 class="rf-title" id="rf-title" tabindex="-1">${m.title}</h1>
        <p class="rf-body">${m.body}</p>
        ${call}
        <p class="rf-always">${RED_FLAG_ALWAYS}</p>
        <p class="rf-still">Exercise is paused until you've been checked. Breathing and quiet practices in Wellbeing are still here if they help.</p>
        <button class="btn btn-secondary btn-full" id="rf-wellbeing">Go to Wellbeing</button>
        <button class="btn btn-ghost btn-full" id="rf-home">Home</button>

        <details class="rf-clear">
          <summary class="rf-clear__summary">I've been checked since</summary>
          <label class="rf-clear__confirm" for="rf-clear-box">
            <input type="checkbox" id="rf-clear-box">
            <span>${RED_FLAG_CLEAR_CONFIRM}</span>
          </label>
          <p class="rf-error" id="rf-clear-error" role="alert">${clearError}</p>
          <button class="btn btn-secondary btn-full" id="rf-clear-btn">Carry on exercising</button>
        </details>
      </div>`;
  }

  function attachStop(container) {
    container.querySelector("#rf-wellbeing")?.addEventListener("click", () => router.navigate("noticing"));
    container.querySelector("#rf-home")?.addEventListener("click", () => router.navigate("today"));
    const box = container.querySelector("#rf-clear-box");
    box?.addEventListener("change", () => {
      clearError = "";
      const el = container.querySelector("#rf-clear-error");
      if (el) el.textContent = "";
    });
    container.querySelector("#rf-clear-btn")?.addEventListener("click", () => {
      if (!box?.checked) {
        clearError = "Please confirm you've been checked before carrying on.";
        const el = container.querySelector("#rf-clear-error");
        if (el) el.textContent = clearError;
        box?.focus();
        return;
      }
      clearRedFlag();
      router.navigate(takePendingRoute() || "today");
    });
  }

  function onUnmount() { answers = {}; error = ""; clearError = ""; }

  return { mount, onUnmount };
}
