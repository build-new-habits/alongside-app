/**
 * js/views/onboarding/thread.js
 * 19 Dec 2026 v35
 *
 * v35 - Graeme, 19 Dec: the agreement summary shows, with accounts on, what
 *   our server keeps as a list and what it never keeps. Accounts off: unchanged.
 *
 * 04 Dec 2026 v34
 *
 * v34 - N0b ONBOARD-VOICE (Graeme, 3 Dec: approved the getting-started voice
 *   script). With the coach's voice on, One question first and Before we
 *   start each say their line once on arrival (data/onboard-voice.js,
 *   through js/screen-voice.js). Before we start's line only points to the
 *   agreement: it never reads it and never ticks anything. The words stay
 *   on screen; Pause the voice shows only while it plays; an answer, or
 *   leaving, stops it.
 *
 * 26 Nov 2026 v33
 *
 * v33 - P-42 S2. The health line for 16 and 17 ("At 16 you can agree to
 *   this yourself") shows in the 16-17 version only (isSixteen), now that
 *   the developer panel has a 14-15 version too.
 *
 * v32 - P-41 S4 (approved 26 Nov). A 16-17 year old sees "Alongside for
 *   16 and 17" once, before getting started (consent.ageWelcomedAt), and
 *   the health-answers line for their age on the agreements. Adults
 *   unchanged.
 *
 * v31 - P-41 S1. The age answer is recorded from the fields (recordAnswer),
 *   with the version that suits the age. Young versions are closed, so
 *   nothing on screen changes yet.
 *
 * 24 Nov 2026 v30
 *
 * v30 - P-46 S2. _beginThread(): anyone who has not started this conversation
 *   goes to the one-minute start (onboarding/start); someone part-way through
 *   it carries on here, as before. The age question and the agreements stay here.
 *
 * 06 Nov 2026 v29
 *
 * v29 - P-28 FINISH (a fault found by chromium-p28's harness, both tiers).
 *   A step's timer could fire after the thread was left (the first open
 *   sends somebody to getting started; going elsewhere before the coach's
 *   next line arrived), and drawing the next step into a page that had gone
 *   threw "Cannot read properties of null (reading 'appendChild')". A step
 *   now runs only while its thread is on the screen. verify-ob-detached.
 *
 * v28 - W6-9 SMALL-6. Skipping the sore areas says which already-tapped
 *   areas are kept.
 *
 * 17 Oct 2026 v27
 *
 * v27 - W6-6 CONSENT-STAYS (Wave 6: 2.1, 2.11, 2.16). After Continue the
 *   consent form stayed live above the conversation: Continue again started
 *   getting started a second time (a second name box) and rewrote
 *   consent.at. It is replaced by one line saying what was agreed, health
 *   answers included or "not now" (with where to change it), before the
 *   conversation starts.
 *
 * 03 Oct 2026 v26
 *
 * v26 - W5-20 TRUE-WORDS-5. Restore from a file on the consent screen says
 *   Restored and what came across (health answers, the Plan), then Go to
 *   Home; it went to Home with no word.
 *
 * 03 Oct 2026 v25
 *
 * v25 - W5-19 GS-RESUME. Records the step on screen (onboarding.reachedStep)
 *   and, opened again part-way, carries on there. A skip clears an earlier
 *   answer (single-choice steps; what made it hard). The bridge and the
 *   closing do not claim to know their history after a skip or without
 *   health answers. Also W5-17 A11Y-W5: the age and consent screens are out
 *   of the live region and focus their headings; a group of answers is named
 *   by its question.
 *
 * 02 Oct 2026 v24
 *
 * v24 - W5-13. The consent summary says noServerCopy(), qualified while
 *   sending is on.
 *
 * 02 Oct 2026 v23
 *
 * v23 - W4-20. The training-intent answer is acknowledged with what the
 *   person's legs are ready for (capabilityProfile).
 *
 * 02 Oct 2026 v22
 *
 * v22 - W4-19 ONBOARDING-FIRST. The health consent can be declined: only the
 *   Privacy-and-Terms tick is needed to go on, and without the second
 *   nothing health-related is asked (declineHealthConsent). The tick is
 *   short, with what health answers are beside it, under its own heading.
 *   The age question is headed One question first (both were Before we
 *   start); the year is typed; a date not reached says so. No splash on a
 *   return or under Reduce motion. Back inside a sheet offers it again and
 *   records nothing.
 *
 * 02 Oct 2026 v21
 *
 * v21 - W4-12. The consent list names the survey and Share my figures while
 *   sending is on (researchPrivacyLine).
 *
 * 02 Oct 2026 v20
 *
 * v20 - W4-6 RESTORE-MOVE. The consent screen offers "Moving from another
 *   phone? Restore from a file", so a new phone restores straight after the
 *   two consents (it took the whole of getting started before, and Restore
 *   then replaced every answer). The file input is the control itself,
 *   with a visible label, so the picker opens from the tap on every phone.
 *   A restored phone lands on Home with this phone's agreements.
 *
 * 01 Oct 2026 v19
 *
 * v19 - CONSENT-VERSION. POLICY_VERSION comes from data/consent-version.js.
 *
 * 01 Oct 2026 v18
 *
 * v18 - AGE-CHECK. The age gate is live: before consent, a neutral question
 *   (month and year of birth, kept only as 18-or-over yes/no). Under 18
 *   goes to the under-18 screen and nothing else is kept. AGE_GATE_ENABLED
 *   is gone; js/data/age-check.js holds the rule.
 *
 * 01 Oct 2026 v17
 *
 * v17 - PT-2 HEALTH-CONSENT / PT-1. A second tick, for health answers
 *   (explicit consent, recorded as consent.health with its own time and
 *   version); Continue needs both. The bullets are true: answers are kept
 *   on this phone, and an error report goes to Sentry without them.
 *   POLICY_VERSION 2026-10-01.
 *
 * v16 - P0, SCOPE-MINOR. Step 8a (exercise clearance) is gone; its acknowledgement wiring removed.
 *
 * 28 Sep 2026 v15
 *
 * v15 - F7 LANDMARK. role="main" (and its label) removed from the view's
 *   wrapper: index.html's <main> is the one main landmark; a second,
 *   nested inside it, is announced twice and fails landmark rules.
 *
 * v14 - F6, REDUCE-MOTION-ROW. Reduced motion is read from
 *   display-prefs.js prefersReducedMotion(): the device, or the new
 *   Settings switch. Same timings; one reader.
 *
 * 22 Aug 2026 v13
 *   CONSENT-2. The consent gate no longer reaches outside the view, and
 *   no longer has an unguarded dereference.
 *
 *   Five document.getElementById() calls became _thread.querySelector().
 *   The old form depended on the view being attached to the document AND
 *   on ob-consent-* IDs staying globally unique app-wide, enforced by
 *   nothing.
 *
 *   continueBtn.classList.add('is-inactive') had NO optional chaining --
 *   the only unguarded dereference in the function -- so a missing
 *   element threw and ONBOARDING DIED ON THE SCREEN THAT CAPTURES LEGAL
 *   CONSENT. error.hidden was unguarded in two further places.
 *
 *   Failure is now loud: a missing element logs to console.error rather
 *   than passing silently, because somebody using the app with no
 *   consent record is a problem that otherwise looks like nothing.
 *
 *   Behaviour is unchanged when the markup is present. Gated by
 *   tools/verify-consent1.mjs, which drives the real gate.
 *
 * 15 Aug 2026 v12
 *
 * v12 - TARGET-1. Step 12 now writes strategicGoal.setAt. Its only
 *   writer was the skippable programme sheet, so a person who chose
 *   "twice a week" and then skipped step 13 had their answer treated as
 *   though it had never been given.
 *
 * 14 Aug 2026 v11
 *
 * v11 - CARDIAC-1. Step 8a acknowledgement wired.
 *
 * 14 Aug 2026 v10
 *
 * v10 - W3-B. Step 9f acknowledgement wired. trainingIntent is a
 *   top-level field, so _writeStepValue()'s generic store.set path
 *   already handles the write -- only the ack needed adding.
 *
 * 14 Aug 2026 v9
 *
 * v9 - W3-A. Capability steps 9a-9d wired in. Three changes:
 *   _nextStep() now walks past steps whose showIf() does not apply,
 *   reading store fresh at each hop because 9a decides 9b/9d and 9b
 *   decides 9c; _writeStepValue() converts legPower 'skip' to null and
 *   sets capability.askedAt on the first capability answer, without
 *   which every answer is stored and then ignored; and 9a gets a dynamic
 *   acknowledgement that displays the answer without interpreting it.
 *
 * 11 Aug 2026 v8
 *
 * v8 — WOW-0. Consent gate added before Step 1. Live onboarding had
 *   captured NO legal consent record since this file superseded
 *   welcome.js — welcome.js:85-86 was the only writer of consentGiven/
 *   consentAt and its route left router.js VIEW_NAMES in v7. Found by the
 *   PT-W1 store audit, not by anyone noticing.
 *
 *   Affirmative tick, not implied consent (Graeme, 11 Aug). Records
 *   POLICY_VERSION so a later revision does not silently invalidate every
 *   existing record. Skipped entirely once given, so resuming onboarding
 *   never re-asks. Continue uses aria-disabled, never the HTML disabled
 *   attribute — see the note at _renderConsentGate() for why.
 *
 *   AGE_GATE_ENABLED is present and false. Do not flip it until A1.11
 *   (ToS 13+ vs business-doc 16+) is resolved and Natalie's advice lands.
 *
 * 03 Jul 2026 v7
 *
 * v7 — Appendix M fix, applied here for the first time. Graeme reported
 *   the onboarding "Hard Before" chip screen scrolling to the bottom of
 *   the container and hiding the coach's message above (screenshot).
 *   Ground-truthed against this file and confirmed the same root cause
 *   already found and fixed in checkin.js: _scrollToBottom() set
 *   _thread.scrollTop = _thread.scrollHeight unconditionally after
 *   every append — typing indicator, coach bubble, user bubble, every
 *   chip tray, the reflection gate, the Continue button, the Begin
 *   button. Ten call sites, all sharing the one blunt function. This
 *   file had never had the fix applied.
 *
 *   Replaced _scrollToBottom() with _scrollToNewElement(el), calling
 *   el.scrollIntoView({ block: "start" }) on the specific element just
 *   appended — same fix, same reasoning, as checkin.js v5.
 *
 *   Two further fixes applied preventively, without waiting for them to
 *   be separately reported, since they're the exact same shape as two
 *   bugs already found and fixed in checkin.js this session:
 *     1. Step 14 (closing → _showBeginButton) showed a coach bubble
 *        immediately followed by the Begin button, no reading pause —
 *        identical shape to the checkin.js summary/action-buttons bug.
 *        Added a 400ms pause between the coach bubble resolving and the
 *        Begin button wrap being appended.
 *     2. Every .focus() call in this file (8 of them: name input, four
 *        chip trays, the reflection gate, the Continue button, the
 *        sheet-bar open button, the Begin button) lacked
 *        { preventScroll: true } — exactly the gap that let checkin.js's
 *        submit-button focus fight its own deliberate scroll position.
 *        Added to all eight call sites.
 *
 * v6 — Step 11 (equipment) summary reader was reading store.sessionLocation,
 *   a field equipment.js never writes — confirmed against the real
 *   source, which only writes homeEquipment[], gymEquipment[], and the
 *   combined equipment[]. There is no separate "facility name" stored
 *   anywhere; the facility choice is implicit in which equipment IDs
 *   ended up selected. Fixed to read only the combined list.
 *
 * v5 — Fade trigger rule corrected (S3, screenshot review). v3's fix
 *   (moving the fade call into _showCoachBubble) was still wrong: it
 *   faded the first of two back-to-back coach bubbles within the same
 *   step whenever there was no user interaction between them — e.g. an
 *   acknowledgement bubble immediately followed by the next question
 *   (Step 8's conditions ack → Step 9's activity question is the
 *   reported example). Removed the fade call from _showCoachBubble
 *   entirely. The fade is now triggered ONLY from inside genuine
 *   user-interaction handlers — chip taps, text submits, sheet closes,
 *   gate answers, Continue taps — each one calling
 *   _markPreviousStepsPast() explicitly at the exact moment the user's
 *   action is confirmed. See the corrected doc comment on
 *   _markPreviousStepsPast() for the full reasoning.
 *
 * v4 — Two further fixes from screenshot review:
 *   1. Name capitalisation: store.set('name', ...) now capitalises the
 *      first letter before writing, correcting the common case of
 *      someone typing their own name lowercase on a phone keyboard.
 *      Fixed at the point of entry (Step 2 submit handler) so every
 *      other view reading store.get('name') inherits the correction —
 *      not just the thread's own bubbles.
 *   2. Missing interaction gate: Step 2 was advancing straight into
 *      Step 3a with no pause, which is also why the past-fade looked
 *      wrong in the previous screenshot — there was no real step
 *      boundary for it to land in. Added Step 2b: a single light-touch
 *      "Ready to get started?" chip between the name response and Hard
 *      Before. The second half of Step 2's original coach message (the
 *      settings reassurance line) moved here too, so the pacing reads
 *      as two distinct beats instead of one wall of text immediately
 *      followed by another.
 *
 * v3 — Two bugs found in screenshot review:
 *   1. Premature fade: _markPreviousStepsPast() was called at the top of
 *      _runStep, but Step 2's submit handler calls _runStep again
 *      internally right after showing its own coach response — so that
 *      bubble was fading before the user had a chance to read it. Moved
 *      the fade call into _showCoachBubble itself, at the moment typing
 *      begins for new content — the one correct chokepoint, since it's
 *      the exact instant something new is about to become "current".
 *   2. Contrast failure: the fade was implemented as opacity: 0.45 on the
 *      whole bubble. Because the bubble background is already dark,
 *      reducing opacity shrinks the gap between text and background
 *      rather than preserving it — measured contrast dropped to ~3.9:1,
 *      below the WCAG AA 4.5:1 minimum for normal text. Fixed in
 *      onboarding-thread.css v3: solid colour swap instead of opacity.
 *
 * v2 — Post-QA revision:
 *   Step 1 fix: coach-only steps now correctly auto-advance only when
 *     there is genuinely no user input in that step (was previously
 *     firing the Step 2 coach response before the user had typed
 *     their name — wrong order, reported in testing).
 *   Step 4 reworked: was an unconsented, fully auto-revealing five-part
 *     sequence — reported as overwhelming in testing. Now a consent
 *     gate ("read it now, or find it in settings later") followed by
 *     an actively-paced reveal — each part requires an explicit
 *     Continue tap, never a timeout or passive auto-advance, since
 *     silently assuming disengagement is the exact pattern this
 *     product exists to be the antidote to.
 *   Past-step fade added: completed steps' coach bubbles recede to 45%
 *     opacity once the conversation moves past them, applied centrally
 *     at the top of every _runStep call. User bubbles never fade —
 *     they remain the permanent full-opacity record.
 *   Header added: "Alongside: Move" sticky wordmark at top of thread.
 *
 * OB-THREAD — the complete onboarding conversational experience.
 * One screen. The coach speaks first. The relationship begins here.
 *
 * Replaces the entire previous multi-screen onboarding flow.
 * Supersedes: arrival.js, hard-before.js, reflection.js, complete.js,
 *             frequency.js (all retired after this passes QA).
 *
 * Reuses (via sheet-manager.js): goals.js, conditions.js,
 *             equipment.js, plan-select.js — unchanged.
 *
 * Import paths: this file lives at js/views/onboarding/thread.js.
 *   store.js    → ../../store.js
 *   data files  → ../../data/
 *   sheet-mgr   → ./sheet-manager.js
 *
 * Architecture:
 *   - One scrollable thread. Coach bubbles left. User bubbles right.
 *   - Typing indicator before every coach message.
 *   - Inline chips for simple selections (Steps 3a, 3b, 6, 9, 10, 12).
 *   - Inline text input for name (Step 2).
 *   - 95% bottom sheet for complex forms (Steps 7, 8, 11, 13).
 *   - Sequential reveal for Beat 3 reflection (Step 4).
 *   - Begin button fades in after Step 14 coach message.
 *
 * WCAG 2.2 AA:
 *   - All interactive elements ≥ 44px touch target (via CSS).
 *   - Focus management: after each step completes, focus moves to
 *     the next interactive element or the thread scroll area.
 *   - aria-live="polite" on thread scroll area announces new bubbles.
 *   - Chip role="checkbox" (multi) / role="radio" (single) per group.
 *   - prefers-reduced-motion: typing indicator hidden, fade timings
 *     collapsed to 0ms.
 *   - Sheet focus trap handled by sheet-manager.js.
 */
import { isSixteen, welcomeDue, WELCOME_TITLE, WELCOME_LINE, HEALTH_YOUNG } from '../../data/age-version.js';
import { prefersReducedMotion } from '../../display-prefs.js';

import { store }              from '../../store.js';
import { getBeat3Script }     from '../../data/beat3-scripts.js';
import {
  STEPS,
  STEP_ORDER,
  HARD_BEFORE_CHIPS,
  HARD_BEFORE_PHRASE_MAP,
  AGE_CHIPS,
  ACTIVITY_CHIPS,
  ENERGY_CHIPS,
  FREQUENCY_CHIPS,
  FALLBACK_REFLECTION,
  generateSummary,
  generateConditionsAck,
  generateFrequencyAck,
  generateBalanceAck,
  generateIntentAck,
  BALANCE_CHIPS,
  CHAIR_RISE_CHIPS,
  FLOOR_ACCESS_CHIPS,
  LEG_POWER_CHIPS,
  healthAnswersAllowed,
}                             from '../../data/onboarding-thread-data.js';
import { openSheet }          from './sheet-manager.js';
import { HEALTH_TICK, HEALTH_NOTE, HEALTH_WHAT, giveHealthConsent, declineHealthConsent } from '../../data/health-consent.js';
import { ageQuestionHTML, readAnswer, showAgeError, recordAnswer } from '../../data/age-check.js';
import { POLICY_VERSION as CURRENT_POLICY_VERSION } from '../../data/consent-version.js';
import { restoreFromFile } from '../restore-flow.js';
import { onboardClip } from '../../data/onboard-voice.js';                                    // v34 (N0b)
import { speakOnArrival, stopScreenVoice } from '../../screen-voice.js';
import { restoredMessage } from '../../data/restore.js';
import { researchPrivacyLine, noServerCopy, accountListHtml } from '../../data/evidence.js';
import { CONDITIONS, bodyAreasOf } from '../../data/conditions.js';   // W6-9

// ─────────────────────────────────────────────────────────────────────────────
// MOTION PREFERENCE
// ─────────────────────────────────────────────────────────────────────────────

const REDUCED_MOTION = prefersReducedMotion();   // F6: the device, or Settings

// Timing constants — collapsed to near-zero when motion is reduced
const T = {
  TYPING_SHOW:     REDUCED_MOTION ?   0 : 300,   // ms before typing indicator appears
  TYPING_MIN:      REDUCED_MOTION ?   0 : 800,   // ms typing indicator shown minimum
  BUBBLE_DELAY:    REDUCED_MOTION ?   0 : 120,   // ms after typing before bubble appears
  PART_DELAY:      REDUCED_MOTION ?   0 : 1800,  // ms between sequential reveal parts
  PART_FADE:       REDUCED_MOTION ?   0 : 400,   // ms fade per part
  AUTO_ADVANCE:    REDUCED_MOTION ?   0 : 1200,  // ms after last part before advancing
  INPUT_APPEAR:    REDUCED_MOTION ?   0 : 250,   // ms before input bar appears
  CHIP_APPEAR:     REDUCED_MOTION ?   0 : 200,   // ms before chip tray appears
  BEGIN_DELAY:     REDUCED_MOTION ?   0 : 600,   // ms before Begin button appears
  READ_PAUSE:      REDUCED_MOTION ?   0 : 400,   // ms reading pause before an action block appears (v7)
  SCROLL_DELAY:    REDUCED_MOTION ?   0 :  80,   // ms before scroll-to-new-element
};

// ─────────────────────────────────────────────────────────────────────────────
// VIEW FACTORY
// ─────────────────────────────────────────────────────────────────────────────

export function ThreadView(router) {

  // ── State ──────────────────────────────────────────────────────────────────
  let _container   = null;   // root container passed to mount()
  let _thread      = null;   // .ob-thread__scroll element
  let _currentStep = null;   // current step id
  let _skippedHardBefore = false; // true if user chose "I'd rather not say"

  // ── Mount ──────────────────────────────────────────────────────────────────

  function mount(container) {
    _container = container;

    container.innerHTML = `
      <header class="ob-header" aria-label="Alongside: Move">
        <span class="ob-header__wordmark">Alongside: Move</span>
      </header>
      <div class="ob-thread">
        <div class="ob-thread__scroll"
             id="ob-thread-scroll"
             aria-live="polite"
             aria-atomic="false"
             aria-relevant="additions">
        </div>
      </div>
    `;

    _thread = container.querySelector('#ob-thread-scroll');

    // Run splash then begin the conversation
    _runSplash();
  }

  // ── Step 0 — Splash ────────────────────────────────────────────────────────

  function _runSplash() {
    // W4-19. The splash is a first-open moment: not on a return (the age
    // question already answered) and not under Reduce motion. It replayed
    // on every reopen and faded in and out regardless.
    const a = store.get('consent.ageConfirmed');
    if (a === true || a === false || store.get('consent.given') === true || prefersReducedMotion()) {
      _afterSplash();
      return;
    }
    const splash = document.createElement('div');
    splash.className = 'ob-splash';
    splash.setAttribute('aria-hidden', 'true');
    splash.innerHTML = `<span class="ob-splash__wordmark">alongside</span>`;
    document.body.appendChild(splash);

    requestAnimationFrame(() => {
      splash.classList.add('is-visible');
      setTimeout(() => {
        splash.classList.remove('is-visible');
        setTimeout(() => {
          splash.remove();
          _afterSplash();
        }, 400);
      }, STEPS[0].durationMs);
    });
  }

  // 11 Aug 2026 (WOW-0): consent is a gate, not a step. It runs before
  // Step 1 and is skipped entirely once already given, so returning
  // mid-onboarding never re-asks.
  function _afterSplash() {
    if (_needsAge())          _renderAgeGate();
    else if (_needsConsent()) _renderConsentGate();
    else                      _beginThread();
  }

  // ── Consent gate (11 Aug 2026, WOW-0) ──────────────────────────────────────
  //
  // Restores the legal consent record absent from live onboarding since
  // OB-THREAD retired welcome.js. Found by the PT-W1 store audit: nothing
  // has written consentGiven/consentAt since router.js v7.
  //
  // Three deliberate differences from welcome.js's version:
  //
  //  1. AFFIRMATIVE TICK, not implied consent. welcome.js used "By tapping
  //     Start you agree" under the button. Graeme's decision, 11 Aug: an
  //     active registered choice, because implied consent leaves the
  //     "but I didn't know" problem open.
  //
  //  2. aria-disabled, NOT the disabled attribute. Continue stays in the
  //     tab order and stays announced; tapping it untickled explains what
  //     is needed and moves focus to the checkbox. The HTML disabled
  //     attribute removes an element from the tab order entirely, which is
  //     exactly the PT-7 bug found in session-builder-ui.js — a keyboard
  //     or screen-reader user gets a dead control and no explanation. Not
  //     rebuilding that here, of all places.
  //
  //  3. A plain-language summary of what is being agreed to, on the page
  //     itself, above the links. Graeme: people should not have to open a
  //     policy document to know what they just consented to.
  //
  // POLICY_VERSION is recorded with the tick. Without it, any later
  // revision silently invalidates every existing record and there is no
  // way to tell who needs re-consent.
  // CONSENT-VERSION, 01 Oct 2026: the version lives in data/consent-version.js,
  // where the guard that asks again when it changes reads it.
  const POLICY_VERSION = CURRENT_POLICY_VERSION;

  // AGE-CHECK, 01 Oct 2026. The gate is live; the rule is in
  // js/data/age-check.js. Asked before consent, so somebody under 18 is
  // never asked to agree to anything and nothing of theirs is kept.
  function _needsAge() {
    const a = store.get('consent.ageConfirmed');
    return a !== true && a !== false;
  }

  // W5-17. The first screens are pages, not conversation: out of the live
  // region (it read them out whole), which comes back when the thread begins.
  function _quiet() { _thread.removeAttribute('aria-live'); }

  function _renderAgeGate() {
    _quiet();
    _thread.innerHTML = `
      <section class="ob-age" aria-labelledby="ob-age-heading">
        <h1 class="ob-consent__heading" id="ob-age-heading" tabindex="-1">One question first</h1>
        ${ageQuestionHTML('ob-age')}
        <button class="btn btn-primary btn-large btn-full" id="ob-age-continue">Continue</button>
      </section>`;
    _thread.querySelector('#ob-age-continue')?.addEventListener('click', () => {
      const answer = readAnswer(_thread, 'ob-age');
      if (!['adult', 'young', 'under'].includes(answer)) { showAgeError(_thread, 'ob-age', answer); return; }
      // P-41: recorded from the fields, with the version that suits the age.
      recordAnswer(_thread, 'ob-age');
      stopScreenVoice();   // v34
      if (answer === 'under') { router.navigate('under-18'); return; }
      if (_needsConsent()) _renderConsentGate();
      else { _thread.innerHTML = ''; _beginThread(); }
    });
    _thread.querySelector('#ob-age-heading')?.focus();
    speakOnArrival('onboarding/thread', 'thread:age', [onboardClip('age')], _thread.querySelector('#ob-age-heading'));   // v34 (N0b)
  }

  function _needsConsent() {
    return store.get('consent.given') !== true;
  }

  function _renderConsentGate() {
    _quiet();
    _thread.innerHTML = `
      <section class="ob-consent" role="group" aria-labelledby="ob-consent-heading">
        <h1 class="ob-consent__heading" id="ob-consent-heading" tabindex="-1">Before we start</h1>

        <div class="ob-consent__summary">
          <h2 class="ob-consent__subheading">What you are agreeing to</h2>
          <ul class="ob-consent__list">
            <li>Your answers are kept on this phone. ${noServerCopy()} We do not sell them, and we do not share them with advertisers.${accountListHtml()}</li>
            <li>If something in the app breaks, a short error report goes to Sentry, the service we use to fix faults. It says what broke, never what you told me.</li>
            ${researchPrivacyLine() ? `<li>${researchPrivacyLine()}</li>` : ''}
            <li>We use what you tell us to shape your sessions — that is the whole point of asking.</li>
            <li>You can change or delete anything, any time, in Settings, and download a copy of it all.</li>
          </ul>
          <p class="ob-consent__links">
            The full detail is in our
            <a href="https://buildnewhabits.co.uk/privacy/" class="ob-consent__link"
               target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            and
            <a href="https://buildnewhabits.co.uk/terms/" class="ob-consent__link"
               target="_blank" rel="noopener noreferrer">Terms of Service</a>
            (both open in a new tab), or
            <button type="button" class="btn-inline-link" id="ob-consent-inapp">read a summary here</button>.
          </p>
        </div>

        <div class="ob-consent__tick">
          <input type="checkbox" id="ob-consent-check" class="ob-consent__checkbox">
          <label for="ob-consent-check" class="ob-consent__label">
            I have read and agree to the Privacy Policy and Terms of Service.
          </label>
        </div>

        <h2 class="ob-consent__subheading">Your health answers</h2>
        <div class="ob-consent__tick">
          <input type="checkbox" id="ob-consent-health" class="ob-consent__checkbox" aria-describedby="ob-consent-health-what ob-consent-health-note">
          <label for="ob-consent-health" class="ob-consent__label">${HEALTH_TICK}</label>
        </div>
        <p class="ob-consent__note" id="ob-consent-health-what">${HEALTH_WHAT}</p>
        <p class="ob-consent__note" id="ob-consent-health-note">${HEALTH_NOTE}
          This one is up to you: without it I won\u2019t ask about your body or keep check-ins, and I\u2019ll plan sessions carefully. You can say yes later.</p>${isSixteen() ? `
        <p class="ob-consent__note" id="ob-consent-health-young">${HEALTH_YOUNG}</p>` : ''}

        <p class="ob-consent__error" id="ob-consent-error" role="status" hidden>
          Tick the first box to agree to the Privacy Policy and Terms of Service before continuing.
        </p>

        <button class="btn btn-primary btn-large btn-full"
                id="ob-consent-continue"
                aria-disabled="true"
                aria-describedby="ob-consent-error">
          Continue
        </button>

        <div class="ob-consent__restore">
          <p class="ob-consent__note" id="ob-restore-note">Moving from another phone? Tick the boxes you agree to, then choose the file you saved with Download your data. Health answers in it come back only with the second tick.</p>
          <input type="file" id="ob-restore-file" class="ob-consent__file" accept=".json,application/json" aria-describedby="ob-restore-note">
          <label for="ob-restore-file" class="btn btn-ghost btn-full ob-consent__file-label">Restore from a file</label>
          <p class="ob-consent__error" id="ob-restore-msg" role="status" tabindex="-1" hidden></p>
        </div>
      </section>
    `;

    // CONSENT-2, 22 Aug 2026. Scoped to _thread, which is the element
    // the markup above was just written into.
    //
    // These were document.getElementById(). Two problems with that on
    // the one screen where failure is legal rather than functional:
    //
    //   1. It depends on the view being attached to the document. A
    //      harness -- or any future render into a detached node --
    //      returns null for all three and the gate dies.
    //   2. It depends on ob-consent-* IDs staying globally unique across
    //      the whole app, forever, enforced by nothing.
    //
    // And `continueBtn.classList.add()` below had NO optional chaining
    // while every other line in this function did, so a null element
    // threw and ONBOARDING DIED ON THE CONSENT SCREEN. `error.hidden`
    // was unguarded in two more places.
    const check       = _thread.querySelector('#ob-consent-check');
    const health      = _thread.querySelector('#ob-consent-health');
    const continueBtn = _thread.querySelector('#ob-consent-continue');
    const error       = _thread.querySelector('#ob-consent-error');

    // If the gate cannot be wired, say so where it will be seen. Silence
    // here means somebody uses the app with no consent record and
    // nothing looks wrong -- which is the whole reason this is the one
    // failure worth being loud about.
    if (!check || !continueBtn || !error) {
      console.error('CONSENT GATE INCOMPLETE — consent cannot be captured', {
        check: !!check, continueBtn: !!continueBtn, error: !!error
      });
    }

    // W4-19. Only the Privacy-and-Terms tick is needed to go on: the health
    // consent can be declined here, as it can be later (the app works
    // without it, planning carefully and asking nothing health-related).
    const onTick = () => {
      const ok = !!check?.checked;
      continueBtn?.setAttribute('aria-disabled', ok ? 'false' : 'true');
      continueBtn?.classList.toggle('is-inactive', !ok);
      if (ok && error) error.hidden = true;
    };
    check?.addEventListener('change', onTick);
    health?.addEventListener('change', onTick);
    continueBtn?.classList.add('is-inactive');

    _thread.querySelector('#ob-consent-inapp')?.addEventListener('click', () => {
      router.navigate('privacy');
    });

    continueBtn?.addEventListener('click', () => {
      if (!check?.checked) {
        // Not a dead button: say what is needed and put focus where it is.
        if (error) error.hidden = false;
        check?.focus();
        return;
      }
      // W6-6. Once only, however fast the taps.
      if (continueBtn.dataset.agreed) return;
      continueBtn.dataset.agreed = '1';
      const healthYes = !!health?.checked;
      stopScreenVoice();   // v34
      _agree(healthYes);
      // W6-6 (v27). The form becomes one line, so it cannot be sent twice.
      const done = document.createElement('p');
      done.className = 'ob-consent-done';
      done.setAttribute('role', 'status');
      done.textContent = healthYes
        ? 'You agreed to the Privacy Policy and Terms, and to me keeping what you tell me about your health.'
        : 'You agreed to the Privacy Policy and Terms. Health answers: not now. You can change that in Settings.';
      _thread.querySelector('.ob-consent')?.replaceWith(done);
      _beginThread();
    });

    // W4-6. A new phone: both ticks, then the file.
    const restoreInput = _thread.querySelector('#ob-restore-file');
    const restoreMsg   = _thread.querySelector('#ob-restore-msg');
    const sayRestore = msg => {
      if (!restoreMsg) return;
      restoreMsg.textContent = msg; restoreMsg.hidden = false; restoreMsg.focus();
    };
    restoreInput?.addEventListener('change', () => {
      const file = restoreInput.files && restoreInput.files[0];
      if (!file) return;
      if (!check?.checked) {
        restoreInput.value = '';
        sayRestore('Please tick the first box first, then choose the file again.');
        check?.focus();
        return;
      }
      _agree(!!health?.checked);
      restoreFromFile(file, {
        opener: restoreInput,
        onMessage: msg => { restoreInput.value = ''; sayRestore(msg + ' You can choose another file, or press Continue to start afresh.'); },
        onRestored: r => {
          store.set('onboardingComplete', true);
          // W5-20. Say what came across before Home (it said nothing).
          _thread.innerHTML = `
            <section class="ob-consent" aria-labelledby="ob-restored-heading">
              <h1 class="ob-consent__heading" id="ob-restored-heading" tabindex="-1">Restored</h1>
              <p>${restoredMessage(r)}</p>
              <button class="btn btn-primary btn-large btn-full" id="ob-restored-go">Go to Home</button>
            </section>`;
          _thread.querySelector('#ob-restored-go')?.addEventListener('click', () => router.navigate('today'));
          _thread.querySelector('#ob-restored-heading')?.focus();
        },
      });
    });

    // W5-17. Focus on the heading, so the summary is read before the tick.
    _thread.querySelector('#ob-consent-heading')?.focus();
    // v34 (N0b). Points to the agreement; never reads it, never ticks.
    speakOnArrival('onboarding/thread', 'thread:agree', [onboardClip('agree')], _thread.querySelector('#ob-consent-heading'));
  }

  // The consents, recorded with the current versions. W4-19: the health
  // consent given or declined (Not now), as the second tick says.
  function _agree(health = true) {
    store.set('consent.given',         true);
    store.set('consent.at',            new Date().toISOString());
    store.set('consent.policyVersion', POLICY_VERSION);
    if (health) giveHealthConsent();
    else        declineHealthConsent();
  }

  // ── Begin thread — Step 1 ──────────────────────────────────────────────────

  function _beginThread() {
    _thread.setAttribute('aria-live', 'polite');   // W5-17
    // W5-19. Closed part-way and opened again: carry on at the step reached
    // (it started again at the name and asked everything twice).
    const reached = store.get('onboarding.reachedStep');
    if (store.get('onboarding.threadStartedAt') && reached != null &&
        reached !== 1 && reached !== 2 && STEP_ORDER.includes(reached) && STEPS[reached]) {
      _skippedHardBefore = !(store.get('onboarding.hardBeforeSelections') || []).length;
      _showCoachBubble("Welcome back. Let's pick up where we left off.").then(() => _runStep(reached));
      return;
    }
    // P-46 S2. Anyone who has not started this conversation goes to the
    // one-minute start (views/onboarding/start.js). Someone part-way
    // through it carries on above, as before.
    // P-41 S4 (approved 26 Nov): a 16-17 year old sees what is different
    // at their age once, before getting started.
    if (welcomeDue()) { _renderYoungWelcome(); return; }
    router.navigate('onboarding/start', { replace: true });
  }

  function _renderYoungWelcome() {
    _thread.innerHTML = `
      <section class="ob-consent" aria-labelledby="ob-young-h">
        <h1 class="ob-consent__heading" id="ob-young-h" tabindex="-1">${WELCOME_TITLE}</h1>
        <p class="ob-consent__note" id="ob-young-line">${WELCOME_LINE}</p>
        <button class="btn btn-primary btn-large btn-full" id="ob-young-go">Carry on</button>
      </section>`;
    _thread.querySelector('#ob-young-go')?.addEventListener('click', () => {
      store.set('consent.ageWelcomedAt', new Date().toISOString());
      router.navigate('onboarding/start', { replace: true });
    });
    _thread.querySelector('#ob-young-h')?.focus();
  }

  // ── Step runner ────────────────────────────────────────────────────────────

  async function _runStep(stepId) {
    // v29. Left before this step was due: nothing to draw it into.
    if (!_container || !_container.isConnected || !_container.querySelector('.ob-thread')) return;
    _currentStep = stepId;
    const step = STEPS[stepId];
    if (!step) {
      console.error(`ThreadView: no step config for id "${stepId}"`);
      return;
    }
    store.set('onboarding.reachedStep', stepId);   // W5-19

    switch (step.type) {

      case 'coach-only':
        // W5-19. After skipping what made it hard, or with no health
        // answers, the bridge does not claim to know where they have been.
        await _showCoachBubble(
          step.coachNoHistory && (_skippedHardBefore || !healthAnswersAllowed(store.data))
            ? step.coachNoHistory : step.coach);
        // Steps 1 and 5 have no user input — advance automatically.
        // Step 1: coach opens with name question; Step 2 shows the text input.
        // Step 5: bridge into practical questions; Step 6 follows immediately.
        if (stepId === 1 || stepId === 5) {
          _runStep(_nextStep(stepId));
        }
        break;

      case 'inline-text':
        _showTextInput(step);
        break;

      case 'inline-chips-multi':
        await _showCoachBubble(step.coach);
        _showChipsMulti(step);
        break;

      case 'inline-chips-single':
        await _showCoachBubble(step.coach);
        _showChipsSingle(step);
        break;

      case 'inline-chips-primary':
        await _showCoachBubble(step.coach);
        _showChipsPrimary(step);
        break;

      case 'reflection-gate':
        await _runReflectionGate(step);
        break;

      case 'sheet':
        await _showCoachBubble(step.coach);
        _showSheetBar(step);
        break;

      case 'closing':
        await _showCoachBubble(
          ((!healthAnswersAllowed(store.data) && step.coachNoHealth) || step.coach)
            .replace('[name]', store.get('name') || '')
        );
        // v7: reading pause before the Begin button appears — same shape
        // as the checkin.js summary/action-buttons fix. Without this,
        // the button block's own scroll-to-top yanks this final coach
        // message out of view before it can be read.
        await new Promise(resolve => setTimeout(resolve, T.READ_PAUSE));
        _showBeginButton(step);
        break;

      default:
        console.warn(`ThreadView: unknown step type "${step.type}"`);
    }
  }

  // ── Typing indicator ───────────────────────────────────────────────────────

  function _showTyping() {
    const el = document.createElement('div');
    el.className = 'ob-typing';
    el.setAttribute('aria-label', 'Coach is typing');
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <span class="ob-typing__dot" aria-hidden="true"></span>
      <span class="ob-typing__dot" aria-hidden="true"></span>
      <span class="ob-typing__dot" aria-hidden="true"></span>
    `;
    _thread.appendChild(el);
    _scrollToNewElement(el);

    setTimeout(() => el.classList.add('is-visible'), T.TYPING_SHOW);
    return el;
  }

  function _removeTyping(el) {
    el.classList.remove('is-visible');
    setTimeout(() => el.remove(), 200);
  }

  // ── Coach bubble ───────────────────────────────────────────────────────────

  /**
   * Show typing indicator, then replace with a coach bubble.
   * Supports multi-paragraph text via \n\n (renders as separate paragraphs).
   * Returns a promise that resolves when the bubble is visible.
   *
   * IMPORTANT: this function does NOT trigger the past-bubble fade.
   * Earlier versions called _markPreviousStepsPast() here, on the
   * assumption that "about to show new coach content" was the right
   * moment to fade what came before. That was wrong: several steps show
   * two or more coach bubbles back to back with no user interaction
   * between them (e.g. an acknowledgement bubble immediately followed by
   * the next question) — calling the fade here faded the first bubble
   * before the user had even read it, with no action of theirs causing
   * it. The fade must only ever be triggered by genuine user interaction
   * (a chip tap, a sheet closing, a text submit, a gate answer) — see the
   * individual step handlers, each of which calls _markPreviousStepsPast()
   * explicitly at the point the user actually does something.
   */
  function _showCoachBubble(text) {
    return new Promise(resolve => {
      const typing = _showTyping();

      // Calculate a realistic typing delay based on text length
      const words   = (text || '').split(/\s+/).length;
      const typeMs  = Math.min(Math.max(words * 40, T.TYPING_MIN), 3000);

      setTimeout(() => {
        _removeTyping(typing);

        setTimeout(() => {
          const bubble = document.createElement('div');
          bubble.className = 'ob-bubble ob-bubble--coach';
          bubble.innerHTML = _formatCoachText(text);
          _thread.appendChild(bubble);
          _scrollToNewElement(bubble);

          requestAnimationFrame(() => bubble.classList.add('is-visible'));
          resolve();
        }, T.BUBBLE_DELAY);

      }, REDUCED_MOTION ? 0 : typeMs);
    });
  }

  /**
   * Format coach text: \n\n → paragraph breaks, \n → <br>.
   */
  function _formatCoachText(text) {
    if (!text) return '';
    return text
      .split('\n\n')
      .map(para => `<p>${para.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  // ── User bubble ────────────────────────────────────────────────────────────

  function _showUserBubble(text) {
    const bubble = document.createElement('div');
    bubble.className = 'ob-bubble ob-bubble--user';
    bubble.textContent = text;
    _thread.appendChild(bubble);
    _scrollToNewElement(bubble);
    requestAnimationFrame(() => bubble.classList.add('is-visible'));
    return bubble;
  }

  // ── Scroll to newly-appended element ──────────────────────────────────────
  // v7 (Appendix M fix, applied to onboarding). Scrolls so the TOP of the
  // element just appended aligns with the top of the thread's visible
  // area — never a blind jump to container bottom. Replaces the old
  // _scrollToBottom(), which set scrollTop = scrollHeight after every
  // append regardless of what was new, and could hide the very content
  // it was meant to reveal (reported: Hard Before chip screen hid the
  // coach's question above it). See checkin.js v5 for the original fix
  // this mirrors.

  function _scrollToNewElement(el) {
    setTimeout(() => {
      if (!el) return;
      el.scrollIntoView({ block: 'start', behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    }, T.SCROLL_DELAY);
  }

  // ── Next step helper ───────────────────────────────────────────────────────

  function _nextStep(currentId) {
    let idx = STEP_ORDER.indexOf(currentId);
    if (idx === -1) return null;

    // W3-A. A step may declare showIf(storeData). Walk forward past any
    // step that does not apply to this person, rather than rendering it
    // and hiding it -- a hidden-but-present step still takes a turn in
    // the thread and still counts toward progress.
    //
    // store.data is read fresh on each hop, because 9a's answer decides
    // whether 9b and 9d apply and 9b's answer decides whether 9c does.
    while (idx < STEP_ORDER.length - 1) {
      idx += 1;
      const nextId = STEP_ORDER[idx];
      const step   = STEPS[nextId];
      if (!step || typeof step.showIf !== 'function') return nextId;
      let applies;
      try {
        applies = step.showIf(store.data);
      } catch (err) {
        // A predicate that throws must not strand somebody mid-onboarding.
        // Failing OPEN is correct here: these are protective questions, and
        // asking one unnecessarily is a far smaller harm than skipping one
        // that was needed.
        console.warn('[thread] showIf threw for step', nextId, err);
        applies = true;
      }
      if (applies) return nextId;
    }
    return null;
  }

  // ─────────────────────────────────────────────────────────────────────────
  // STEP 2 — Inline text input (name)
  // ─────────────────────────────────────────────────────────────────────────

  function _showTextInput(step) {
    const bar = document.createElement('div');
    bar.className = 'ob-input-bar';
    bar.innerHTML = `
      <input
        class="ob-input-bar__field"
        type="text"
        placeholder="${_esc(step.placeholder || '')}"
        autocomplete="given-name"
        aria-label="Your first name"
        maxlength="50"
      />
      <button class="ob-input-bar__send" aria-label="Send" disabled>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
        </svg>
      </button>
    `;
    _container?.querySelector('.ob-thread')?.appendChild(bar);

    setTimeout(() => bar.classList.add('is-visible'), T.INPUT_APPEAR);

    const field  = bar.querySelector('.ob-input-bar__field');
    const sendBtn = bar.querySelector('.ob-input-bar__send');

    // Enable send only when field has content
    field.addEventListener('input', () => {
      sendBtn.disabled = field.value.trim().length === 0;
    });

    const submit = async () => {
      const name = field.value.trim();
      if (!name) return;

      // Genuine user action — fade everything shown before this point.
      _markPreviousStepsPast();

      // Lock input
      field.disabled  = true;
      sendBtn.disabled = true;
      bar.classList.remove('is-visible');

      // Capitalise before writing to store — corrects the common case of
      // someone typing their own name lowercase on a phone keyboard.
      // Fixed at the point of entry so every other view that reads
      // store.get('name') inherits the correction automatically.
      const displayName = _capitalise(name);
      store.set('name', displayName);

      // User bubble
      _showUserBubble(displayName);

      // Remove input bar after animation
      setTimeout(() => bar.remove(), 300);

      // Coach response (uses name)
      const coachText = step.coach.replace(/\[Name\]/g, displayName);
      await _showCoachBubble(coachText);

      _runStep(_nextStep(step.id));
    };

    sendBtn.addEventListener('click', submit);
    field.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); submit(); }
    });

    // Focus the field
    setTimeout(() => field.focus({ preventScroll: true }), T.INPUT_APPEAR + 50);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // STEP 3a — Multi-select chips (Hard Before)
  // ─────────────────────────────────────────────────────────────────────────

  function _showChipsMulti(step) {
    const selected = new Set();

    const wrap = document.createElement('div');
    wrap.className = 'ob-chips';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'What made it hard before — select all that apply');

    wrap.innerHTML = `
      <div class="ob-chips__wrap" role="group" aria-label="Options">
        ${step.chips.map(chip => `
          <button
            class="ob-chip"
            role="checkbox"
            aria-checked="false"
            data-id="${_esc(chip.id)}"
            aria-label="${_esc(chip.label)}">
            ${_esc(chip.label)}
          </button>
        `).join('')}
        <button
          class="ob-chip ob-chip--skip"
          data-skip="true"
          aria-label="${_esc(step.skipLabel || "I'd rather not say")}">
          ${_esc(step.skipLabel || "I'd rather not say")}
        </button>
      </div>
      <button class="ob-chips__confirm" disabled aria-label="Confirm selections">
        Confirm
      </button>
    `;

    _thread.appendChild(wrap);
    _scrollToNewElement(wrap);
    setTimeout(() => wrap.classList.add('is-visible'), T.CHIP_APPEAR);

    const confirmBtn = wrap.querySelector('.ob-chips__confirm');

    // Chip toggle
    wrap.querySelectorAll('.ob-chip:not(.ob-chip--skip)').forEach(btn => {
      btn.addEventListener('click', () => {
        const id      = btn.dataset.id;
        const checked = btn.getAttribute('aria-checked') === 'true';
        if (checked) {
          selected.delete(id);
          btn.setAttribute('aria-checked', 'false');
          btn.classList.remove('is-selected');
        } else {
          selected.add(id);
          btn.setAttribute('aria-checked', 'true');
          btn.classList.add('is-selected');
        }
        confirmBtn.disabled = selected.size === 0;
      });
    });

    // Skip
    wrap.querySelector('[data-skip]').addEventListener('click', async () => {
      _markPreviousStepsPast();
      _lockChips(wrap);
      _skippedHardBefore = true;
      // W5-19. A skip clears an answer given on an earlier pass.
      store.set('onboarding.hardBeforeSelections', []);
      store.set('onboarding.primaryTerritory', null);
      _showUserBubble("I'd rather not say.");
      // Jump to Step 5 (bridge), skipping 3b and 4
      await _showCoachBubble("That's completely fine. Let's move on.");
      _runStep(5);
    });

    // Confirm
    confirmBtn.addEventListener('click', async () => {
      if (selected.size === 0) return;
      _markPreviousStepsPast();
      _lockChips(wrap);

      const selections = Array.from(selected);

      // Write to store
      store.set('onboarding.hardBeforeSelections', selections);
      store.set('onboarding.hardBeforeShownAt', new Date().toISOString());

      // User bubble — one phrase per selection
      const summaryText = generateSummary('hardBefore', selections);
      _showUserBubble(summaryText);

      // Advance to 3b or skip straight to 4 if only one selection
      if (selections.length === 1) {
        // Auto-write primaryTerritory and skip 3b
        store.set('onboarding.primaryTerritory', selections[0]);
        _runStep(4);
      } else {
        _runStep('3b');
      }
    });

    // Focus first chip
    setTimeout(() => wrap.querySelector('.ob-chip')?.focus({ preventScroll: true }), T.CHIP_APPEAR + 50);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // STEP 3b — Single select from own selections (primary territory)
  // ─────────────────────────────────────────────────────────────────────────

  function _showChipsPrimary(step) {
    // Build chips from the user's Step 3a selections only
    const selections = store.get('onboarding.hardBeforeSelections') || [];
    const chips = selections.map(id => ({
      id,
      label: HARD_BEFORE_PHRASE_MAP[id] || id
    }));

    const wrap = document.createElement('div');
    wrap.className = 'ob-chips';
    wrap.setAttribute('role', 'radiogroup');
    wrap.setAttribute('aria-label', 'Which has been the hardest — choose one');

    wrap.innerHTML = `
      <div class="ob-chips__wrap">
        ${chips.map(chip => `
          <button
            class="ob-chip"
            role="radio"
            aria-checked="false"
            data-id="${_esc(chip.id)}"
            aria-label="${_esc(chip.label)}">
            ${_esc(chip.label)}
          </button>
        `).join('')}
      </div>
    `;

    _thread.appendChild(wrap);
    _scrollToNewElement(wrap);
    setTimeout(() => wrap.classList.add('is-visible'), T.CHIP_APPEAR);

    // Single tap — no confirm button
    wrap.querySelectorAll('.ob-chip').forEach(btn => {
      btn.addEventListener('click', async () => {
        _markPreviousStepsPast();
        _lockChips(wrap);
        const id = btn.dataset.id;
        store.set('onboarding.primaryTerritory', id);

        const phrase = HARD_BEFORE_PHRASE_MAP[id] || id;
        _showUserBubble(phrase);

        _runStep(4);
      });
    });

    setTimeout(() => wrap.querySelector('.ob-chip')?.focus({ preventScroll: true }), T.CHIP_APPEAR + 50);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // STEP 4 — Reflection gate + active sequential reveal (Beat 3)
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * Resolve the Beat 3 script parts for the current user.
   * Falls back to FALLBACK_REFLECTION if Hard Before was skipped or no
   * territory was set.
   */
  function _resolveReflectionParts() {
    if (_skippedHardBefore) return FALLBACK_REFLECTION;
    const territory = store.get('onboarding.primaryTerritory');
    // getBeat3Script expects string[] — wrap in array so getDominantTerritory()
    // returns territory correctly. primaryTerritory is always a single string.
    const script = territory ? getBeat3Script([territory]) : null;
    return script ? script.parts : FALLBACK_REFLECTION;
  }

  /**
   * Step 4 entry point. Shows the consent gate first. The reflection itself
   * only begins once the user actively chooses "Read it now" — never shown
   * unprompted, never auto-advanced past without explicit action.
   */
  async function _runReflectionGate(step) {
    // Record that the reflection was offered, regardless of the answer.
    store.set('onboarding.reflectionShownAt', new Date().toISOString());

    await _showCoachBubble(step.gateText);

    const wrap = document.createElement('div');
    wrap.className = 'ob-gate';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Read your reflection now or later');
    wrap.innerHTML = `
      <div class="ob-gate__wrap">
        <button class="ob-gate__btn ob-gate__btn--primary" data-gate="yes">
          ${_esc(step.gateYesLabel)}
        </button>
        <button class="ob-gate__btn" data-gate="no">
          ${_esc(step.gateNoLabel)}
        </button>
      </div>
    `;
    _thread.appendChild(wrap);
    _scrollToNewElement(wrap);
    setTimeout(() => wrap.classList.add('is-visible'), T.CHIP_APPEAR);

    const lockGate = () => {
      wrap.querySelectorAll('.ob-gate__btn').forEach(b => { b.disabled = true; });
    };

    wrap.querySelector('[data-gate="yes"]').addEventListener('click', async () => {
      _markPreviousStepsPast();
      lockGate();
      _showUserBubble(step.gateYesLabel);
      await _runReflectionParts(step);
    });

    wrap.querySelector('[data-gate="no"]').addEventListener('click', async () => {
      _markPreviousStepsPast();
      lockGate();
      _showUserBubble(step.gateNoLabel);
      await _showCoachBubble(step.declineCoach);
      _runStep(5);
    });

    setTimeout(() => wrap.querySelector('.ob-gate__btn').focus({ preventScroll: true }), T.CHIP_APPEAR + 50);
  }

  /**
   * Active sequential reveal. Part 1 shows automatically after the gate
   * answer. Every subsequent part requires an explicit "Continue" tap —
   * there is no timeout and no passive auto-advance. Going quiet and
   * assuming disengagement is the exact pattern this product promises
   * never to repeat, so the only way forward is the user choosing to
   * continue, every time.
   */
  async function _runReflectionParts(step) {
    const parts = _resolveReflectionParts();

    for (let i = 0; i < parts.length; i++) {
      const typing = _showTyping();
      const typeMs = REDUCED_MOTION ? 0 : T.TYPING_MIN;
      await new Promise(resolve => setTimeout(resolve, typeMs));
      _removeTyping(typing);
      await new Promise(resolve => setTimeout(resolve, T.BUBBLE_DELAY));

      const bubble = document.createElement('div');
      bubble.className = 'ob-bubble ob-bubble--coach ob-bubble--part';
      bubble.innerHTML = _formatCoachText(parts[i]);
      _thread.appendChild(bubble);
      _scrollToNewElement(bubble);
      requestAnimationFrame(() => bubble.classList.add('is-visible'));

      const isLast = i === parts.length - 1;

      if (!isLast) {
        // Wait for explicit Continue tap before revealing the next part.
        await _waitForContinue(step.continueLabel);
      }
    }

    // Brief pause after the final part, then advance — this one is fine
    // to be automatic since there's no further content being withheld.
    await new Promise(resolve => setTimeout(resolve, step.autoAdvanceAfterMs || T.AUTO_ADVANCE));
    _runStep(5);
  }

  /**
   * Show a single "Continue" button under the most recent bubble and
   * resolve the returned promise only when the user taps it.
   */
  function _waitForContinue(label) {
    return new Promise(resolve => {
      const wrap = document.createElement('div');
      wrap.className = 'ob-continue-wrap';
      wrap.innerHTML = `
        <button class="ob-continue-btn" aria-label="${_esc(label)} to the next part">
          ${_esc(label)}
        </button>
      `;
      _thread.appendChild(wrap);
      _scrollToNewElement(wrap);
      setTimeout(() => wrap.classList.add('is-visible'), T.CHIP_APPEAR);

      const btn = wrap.querySelector('.ob-continue-btn');
      setTimeout(() => btn.focus({ preventScroll: true }), T.CHIP_APPEAR + 50);

      btn.addEventListener('click', () => {
        // Genuine user action — fade the part just read. This is the one
        // place progressive within-step fading is intentional: each
        // reflection part recedes only once the user has actively chosen
        // to move past it, never automatically.
        _markPreviousStepsPast();
        wrap.classList.remove('is-visible');
        setTimeout(() => wrap.remove(), 200);
        resolve();
      });
    });
  }

  /**
   * Fade all currently-visible coach bubbles to "past" opacity.
   *
   * RULE: call this only from inside a genuine user-interaction handler —
   * a chip tap, a text submit, a sheet closing, a gate answer, a Continue
   * tap — never automatically inside _showCoachBubble or at step
   * boundaries. Earlier versions tried both of those approaches and both
   * were wrong: calling it at the top of _runStep faded a bubble before
   * the user had read it (some steps call _runStep again internally
   * right after showing their own response); calling it inside
   * _showCoachBubble faded the first of two back-to-back coach bubbles
   * within the same step, with no user action between them at all (an
   * acknowledgement immediately followed by the next question, for
   * example). The only thing that should ever cause a fade is the user
   * actually doing something — see the call sites throughout this file,
   * each placed at the exact moment a user action is confirmed.
   * Idempotent: only targets bubbles not already faded, so it's safe to
   * call more than once without double-fading anything.
   * User bubbles are never faded — they remain the full-opacity record.
   */
  function _markPreviousStepsPast() {
    return new Promise(resolve => {
      const coachBubbles = _thread.querySelectorAll('.ob-bubble--coach:not(.is-past)');
      coachBubbles.forEach(b => b.classList.add('is-past'));
      setTimeout(resolve, REDUCED_MOTION ? 0 : 150);
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // INLINE CHIPS — single select (Steps 6, 9, 10, 12)
  // ─────────────────────────────────────────────────────────────────────────

  /** W5-17. A group is named by the question it answers. */
  function _questionOf(step) {
    const c = typeof step.coach === 'string' ? step.coach : '';
    const q = (c.replace(/\n+/g, ' ').match(/[^.?!]*\?/) || [''])[0].trim();
    return q || 'Choose one';
  }

  function _showChipsSingle(step) {
    const wrap = document.createElement('div');
    wrap.className = 'ob-chips';
    wrap.setAttribute('role', 'radiogroup');
    wrap.setAttribute('aria-label', _questionOf(step));   // W5-17: not "Options for step 9a"

    const hasSkip = !!step.skipLabel;

    wrap.innerHTML = `
      <div class="ob-chips__wrap">
        ${step.chips.map(chip => `
          <button
            class="ob-chip"
            role="radio"
            aria-checked="false"
            data-id="${_esc(chip.id)}"
            aria-label="${_esc(chip.label)}">
            ${_esc(chip.label)}
          </button>
        `).join('')}
        ${hasSkip ? `
          <button
            class="ob-chip ob-chip--skip"
            data-skip="true"
            aria-label="${_esc(step.skipLabel)}">
            ${_esc(step.skipLabel)}
          </button>
        ` : ''}
      </div>
    `;

    _thread.appendChild(wrap);
    _scrollToNewElement(wrap);
    setTimeout(() => wrap.classList.add('is-visible'), T.CHIP_APPEAR);

    // Chip tap — single select, immediate advance
    wrap.querySelectorAll('.ob-chip:not(.ob-chip--skip)').forEach(btn => {
      btn.addEventListener('click', async () => {
        // Genuine user action — this is the exact moment that should
        // fade everything shown before it (e.g. tapping "A little
        // walking" should grey out both the conditions acknowledgement
        // and the activity question above it, not just one or the other).
        _markPreviousStepsPast();
        _lockChips(wrap);
        const id = btn.dataset.id;

        // Write to store (no-ops safely if step.storeField is null —
        // Step 2b is a pacing beat with no real data to collect)
        _writeStepValue(step, id);

        // User bubble: if the step has no summaryType (Step 2b), echo the
        // chip label directly rather than routing through generateSummary,
        // which would return an empty string for an unhandled type.
        const summaryText = step.summaryType
          ? generateSummary(step.summaryType, id)
          : btn.textContent.trim();
        _showUserBubble(summaryText);

        // Coach response
        const ack = await _getCoachAck(step, id, false);
        if (ack) await _showCoachBubble(ack);

        _runStep(_nextStep(step.id));
      });
    });

    // Skip
    if (hasSkip) {
      wrap.querySelector('[data-skip]')?.addEventListener('click', async () => {
        _markPreviousStepsPast();
        _lockChips(wrap);
        // W5-19. A skip clears an answer given on an earlier pass, so the
        // check-in never quotes something they then chose not to say.
        if (step.storeField && step.storeField !== 'strategicGoal.weeklySessionTarget') {
          store.set(step.storeField, null);
        }
        _showUserBubble(step.skipLabel);
        if (step.coachAfter?.skipped) {
          await _showCoachBubble(step.coachAfter.skipped);
        }
        _runStep(_nextStep(step.id));
      });
    }

    setTimeout(() => wrap.querySelector('.ob-chip')?.focus({ preventScroll: true }), T.CHIP_APPEAR + 50);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SHEET BAR — Steps 7, 8, 11, 13
  // ─────────────────────────────────────────────────────────────────────────

  function _showSheetBar(step) {
    const bar = document.createElement('div');
    bar.className = 'ob-sheet-bar';
    bar.innerHTML = `
      <button class="ob-sheet-bar__open" data-action="open">
        ${_esc(step.openLabel || 'Show me')}
      </button>
      ${step.skipLabel ? `
        <button class="ob-sheet-bar__skip" data-action="skip">
          ${_esc(step.skipLabel)}
        </button>
      ` : ''}
    `;
    _container?.querySelector('.ob-thread')?.appendChild(bar);
    setTimeout(() => bar.classList.add('is-visible'), T.INPUT_APPEAR);

    const openBtn = bar.querySelector('[data-action="open"]');
    const skipBtn = bar.querySelector('[data-action="skip"]');

    openBtn.addEventListener('click', async () => {
      bar.classList.remove('is-visible');
      setTimeout(() => bar.remove(), 300);

      openSheet(step.sheetView, async (result) => {
        await _handleSheetResult(step, result);
      }, openBtn);
    });

    skipBtn?.addEventListener('click', async () => {
      bar.classList.remove('is-visible');
      setTimeout(() => bar.remove(), 300);
      await _handleSheetResult(step, { skipped: true });
    });

    // Focus the open button
    setTimeout(() => openBtn.focus({ preventScroll: true }), T.INPUT_APPEAR + 50);
  }

  async function _handleSheetResult(step, result) {
    // Genuine user action — the sheet has closed because the user either
    // completed it or explicitly skipped it. Either way, that's the
    // moment to fade what came before.
    // W4-19. Back inside the sheet answers nothing: offer it again. It
    // recorded "Nothing to flag" and kept any area tapped.
    if (result && result.cancelled) {
      _showSheetBar(step);
      return;
    }

    _markPreviousStepsPast();

    if (result.skipped) {
      _showUserBubble(step.skipLabel || "I'll decide later.");
      // W6-9. Skipping the sore areas keeps any already tapped (Back inside
      // the sheet keeps them, W4-19): say which, rather than nothing.
      const kept = step.storeField === 'conditions' ? bodyAreasOf(store.get('conditions') || []) : [];
      if (kept.length) {
        const names = kept.map(id => (CONDITIONS.find(c => c.id === id) || {}).name || id).map(n => n.toLowerCase());
        const list = names.length < 2 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
        await _showCoachBubble(`I've kept what you'd already tapped: ${list}. You can change that any time in Settings.`);
      } else if (step.coachAfter?.skipped) {
        await _showCoachBubble(step.coachAfter.skipped);
      }
    } else {
      // Read what the view wrote to store and build summary bubble
      const summaryValue = _readStoreForSummary(step);
      const summaryText  = generateSummary(step.summaryType, summaryValue);
      if (summaryText) _showUserBubble(summaryText);

      // plan-select.js calls store.completeOnboarding() — undo that here.
      // Thread.js completes onboarding at Step 14, not Step 13.
      if (step.id === 13) {
        store.data.onboardingComplete = false;
        store.save();
      }

      // Coach acknowledgement
      const ack = await _getCoachAck(step, summaryValue, false);
      if (ack) await _showCoachBubble(ack);
    }

    _runStep(_nextStep(step.id));
  }

  // ─────────────────────────────────────────────────────────────────────────
  // STEP 14 — Begin button
  // ─────────────────────────────────────────────────────────────────────────

  function _showBeginButton(step) {
    // Write threadCompletedAt and complete onboarding
    store.set('onboarding.threadCompletedAt', new Date().toISOString());
    store.completeOnboarding();

    const wrap = document.createElement('div');
    wrap.className = 'ob-begin-wrap';
    wrap.innerHTML = `
      <button class="ob-begin" aria-label="${_esc(step.beginButtonLabel)}">
        ${_esc(step.beginButtonLabel)}
      </button>
    `;
    _thread.appendChild(wrap);
    _scrollToNewElement(wrap);

    const btn = wrap.querySelector('.ob-begin');
    setTimeout(() => btn.classList.add('is-visible'), step.beginButtonDelayMs || 600);
    setTimeout(() => btn.focus({ preventScroll: true }), (step.beginButtonDelayMs || 600) + 100);

    btn.addEventListener('click', () => {
      router.navigate('today');
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // HELPERS
  // ─────────────────────────────────────────────────────────────────────────

  /** Lock a chip tray after selection — prevents double-tap */
  function _lockChips(wrap) {
    wrap.classList.add('is-locked');
    wrap.querySelectorAll('.ob-chip').forEach(btn => {
      btn.disabled = true;
    });
    const confirm = wrap.querySelector('.ob-chips__confirm');
    if (confirm) confirm.disabled = true;
  }

  /** Write a step's answer to store using the step's storeField */
  function _writeStepValue(step, value) {
    if (!step.storeField) return;
    // Convert frequency chip id to integer for weeklySessionTarget
    if (step.storeField === 'strategicGoal.weeklySessionTarget') {
      const n = value === '5plus' ? 5 : parseInt(value, 10);
      store.set(step.storeField, isNaN(n) ? 3 : n);

      // ── TARGET-1 (15 Aug 2026, moment-of-delight audit) ─────────────
      //
      // strategicGoal.setAt records whether the weekly target was ever
      // actually CHOSEN, as opposed to sitting at its default of 3.
      // today.js reads it and shows the denominator only when it is set
      // -- HOME-1, correctly, because persona 2.12 was being shown "1 of
      // 3 this week" against a number he had never agreed to.
      //
      // But the only writer was plan-select.js, which is step 13 and is
      // SKIPPABLE ("Decide later"). So somebody who answered step 12 with
      // "Twice a week" and then skipped the programme sheet had setAt
      // null, and Home showed "1 session this week" -- her own explicit
      // answer invisible, two screens after she gave it.
      //
      // Step 12 IS the moment of choosing. HOME-1's principle was right
      // and its writer was incomplete. plan-select.js still writes setAt
      // too; last one wins and both are true statements about when the
      // person settled on a number.
      store.set('strategicGoal.setAt', new Date().toISOString());
      return;
    }

    // ── W3-A capability writes ────────────────────────────────────────
    if (step.storeField && step.storeField.startsWith('capability.')) {
      // 'skip' is a UI answer, not a capability value. Stored as null so
      // store.js's widened default treats declining exactly like not
      // answering. Writing the string would be truthy and match none of
      // full/limited/none, making legsLoadable false but legsUsable TRUE
      // by accident -- defeating the C1 fail-safe it exists to protect.
      const v = (step.storeField === 'capability.legPower' && value === 'skip')
        ? null
        : value;
      store.set(step.storeField, v);

      // askedAt is the ONLY thing capabilityProfile() reads to tell
      // "answered" from "never asked". Without it every answer above is
      // stored and then ignored, and all six protective branches in
      // session-builder.js stay dead -- which is exactly the state this
      // whole change exists to fix. Set on the first capability answer so
      // it is correct even if the person abandons partway through.
      if (!store.get('capability.askedAt')) {
        store.set('capability.askedAt', new Date().toISOString());
      }
      return;
    }

    store.set(step.storeField, value);
  }

  /**
   * Read the store value needed to build a summary bubble for sheet steps.
   * Each sheet step writes different fields — this maps step id to what to read.
   */
  function _readStoreForSummary(step) {
    switch (step.id) {
      case 7:  {
        // Goals: store.goals[] contains IDs — read labels from goals data
        // generateSummary expects human-readable labels for goals
        // goals.js writes IDs; we pass them and let generateSummary handle it
        return store.get('goals') || [];
      }
      case 8: {
        // Conditions: store.conditions[] contains IDs
        // For the summary we return the IDs — generateSummary maps them
        return store.get('conditions') || [];
      }
      case 11: {
        // Equipment: equipment.js (confirmed against real source) writes
        // homeEquipment[], gymEquipment[], and the combined equipment[]
        // — it never writes sessionLocation, which the previous version
        // of this reader incorrectly assumed. There's no separate
        // "facility name" stored anywhere; the facility choice is
        // implicit in which equipment IDs ended up selected. For the
        // summary bubble we just report the combined list — generateSummary
        // handles an empty list as "bodyweight only" already.
        return {
          facility:  null,
          equipment: store.get('equipment') || []
        };
      }
      case 13: {
        // Programme: read from activeProgramme
        return {
          programmeName: store.get('activeProgramme.programmeName') || '',
          weeklyTarget:  store.get('strategicGoal.weeklySessionTarget') || 3
        };
      }
      default:
        return null;
    }
  }

  /**
   * Build the coach acknowledgement string for a step.
   * Handles static coachAfter strings and dynamic generators.
   */
  async function _getCoachAck(step, value, skipped) {
    if (skipped) return step.coachAfter?.skipped || null;

    // Step 8 — conditions: dynamic ack
    if (step.id === 8) {
      const conditions = store.get('conditions') || [];
      return generateConditionsAck(conditions);
    }

    // Step 12 — frequency: dynamic ack
    if (step.id === 12) {
      return generateFrequencyAck(value);
    }

    // Step 9a — balance: dynamic ack (W3-A)
    if (step.id === '9a') {
      return generateBalanceAck(value);
    }

    // Step 9f — training intent: dynamic ack (W3-B)
    if (step.id === '9f') {
      return generateIntentAck(value, store.capabilityProfile());
    }


    return step.coachAfter?.answered || null;
  }

  /** Escape HTML for safe rendering in innerHTML */
  function _esc(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Capitalise the first letter of a name as typed. People often type
   * their own name lowercase on a phone keyboard without thinking about
   * it — this is purely a display correction, the store keeps whatever
   * the user actually typed unmodified, and this is applied wherever the
   * name is shown back to them (user bubble, coach response, settings).
   */
  function _capitalise(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // ─────────────────────────────────────────────────────────────────────────

  return { mount };
}
