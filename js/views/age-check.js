/**
 * js/views/age-check.js
 * 04 Dec 2026 v6
 *
 * v6 - N0b ONBOARD-VOICE. The same screen as getting started's One question
 *   first, so the same line, once on arrival, with the coach's voice on
 *   (js/screen-voice.js). An answer, or leaving, stops it.
 *
 * 25 Nov 2026 v5
 *
 * v5 - P-41 S1. The answer is recorded from the fields (recordAnswer), with
 *   the version that suits the age. Young versions are closed, so nothing
 *   on screen changes yet.
 *
 * 17 Oct 2026 v4
 *
 * v4 - W6-16. After the answer the question is replaced in the
 *   history, so one Back leaves (it took two).
 *
 * 02 Oct 2026 v3
 *
 * v3 - W5-5 (safeguarding reviewers to read). Under 18 is recorded at
 *   Continue and goes straight to the under-18 screen, which holds the
 *   warning and Download. "I typed the date wrong" is gone: it invited a
 *   child to change the answer.
 *
 * 02 Oct 2026 v2
 *
 * v2 - W4-17 U18-TRUE. Somebody under 18 with sessions, check-ins or a
 *   journal on the phone from before the age question is told what will be
 *   deleted and offered Download a copy before anything is deleted (and I
 *   typed the date wrong). A date not reached yet: "That date hasn't
 *   happened yet".
 *
 * 01 Oct 2026 v1
 *
 * AGE-CHECK. Asked once of an install from before the check existed
 * (consent given, age never asked). New installs are asked in onboarding,
 * before anything else. Reached only through the guard in
 * router.navigate(); see js/data/age-check.js.
 *
 * A11Y. A fieldset with a legend; each select has its own label; Continue
 * is never disabled -- unanswered, it says what is needed and moves focus
 * to the first empty field (3.3.1). The heading takes focus on arrival.
 */
import { ageQuestionHTML, readAnswer, showAgeError, recordAnswer, takePendingRoute } from "../data/age-check.js";
import { onboardClip } from "../data/onboard-voice.js";
import { speakOnArrival, stopScreenVoice } from "../screen-voice.js";

export function AgeCheckView(router) {
  let root = null;

  function ask() {
    root.innerHTML = `
      <div class="view age-view">
        <h1 class="age-title" id="age-title" tabindex="-1">One question first</h1>
        ${ageQuestionHTML("age")}
        <button class="btn btn-primary btn-large btn-full" id="age-continue">Continue</button>
      </div>`;
    root.querySelector("#age-continue").addEventListener("click", () => {
      const a = readAnswer(root, "age");
      if (!["adult", "young", "under"].includes(a)) { showAgeError(root, "age", a); return; }
      stopScreenVoice();   // v6
      // W6-16. Replaced, not stacked: one Back leaves the screen after the
      // answer (it took two, the first landing on the answered question).
      // P-41: recorded from the fields, with the version that suits the age.
      if (a !== "under") { recordAnswer(root, "age"); router.navigate(takePendingRoute() || "today", { replace: true }); return; }
      // W5-5. Recorded now, and it stands: the under-18 screen warns about
      // anything this phone holds, offers a copy, then deletes it. There is
      // no way back to change the answer (the warning here offered one).
      recordAnswer(root, "age");
      takePendingRoute();
      router.navigate("under-18", { replace: true });
    });
    root.querySelector("#age-title")?.focus();
    speakOnArrival("age-check", "age-check:age", [onboardClip("age")], root.querySelector("#age-title"));
  }

  function mount(container) { root = container; ask(); }
  return { mount };
}
