/**
 * privacy.js - Privacy and Terms (in-app summary)
 * 19 Dec 2026 v14
 *
 * v14 - Graeme, 19 Dec: with accounts on, what our server keeps as a list,
 *   and what it never keeps (evidence.js accountListHtml), after Where your
 *   answers are kept. Accounts off: unchanged.
 *
 * 03 Dec 2026 v13
 *
 * v13 - N1 WORDING FIXES (Graeme's "yes, before testers", 2 Dec). What the app
 *   keeps no longer mentions sleep (the check-in stopped asking, checkin.js
 *   v33). Correct it no longer says anything can be changed: it names what
 *   Settings changes, and that a journal entry can only be deleted. The old words are kept in BNH-Files Archive/N1_wording-fixes-part-1_03dec2026.
 *
 * 26 Nov 2026 v12
 *
 * v12 - P-41 S4. A 16-17 phone sees what the app keeps at their age first
 *   (approved 26 Nov). Adults unchanged.
 *
 * 24 Nov 2026 v11
 *
 * v11 - P-46 S6 WORDS. Fewer words before the first button (spec §7: about
 *   15). The meaning kept; anything about safety unchanged.
 *
 * 31 Oct 2026 v10
 *
 * v10 - STAGE PATH Session 9 (CLOSE; P-12 F5; Graeme, 31 Oct: "‹ Back"). On
 *   the Plan only: "‹ Back" (it said "Back"), no house beside it, the
 *   heading in the Plan's look, and the Privacy Policy and Terms of Service
 *   drawn as pills (they were underlined words). Free unchanged; the
 *   under-18 summary is never the Plan's.
 *
 * 17 Oct 2026 v9
 *
 * v9 - W6-16. The under-18 summary names the site the app is on
 *   and the home-screen step (it named one fixed address); the heading
 *   takes focus; the policy links say they open in a new tab.
 *
 * 02 Oct 2026 v8
 *
 * v8 - W5-13. Where answers are kept says noServerCopy(): with sending on it
 *   says research answers you choose to send go to a server.
 *
 * 02 Oct 2026 v7
 *
 * v7 - W4-17. Somebody under 18 gets their own summary: only that they said
 *   they are under 18 is kept, and how to remove it. Not the adult list, not
 *   Settings.
 *
 * 02 Oct 2026 v6
 *
 * v6 - W4-12. Where your answers are kept names the survey and Share my
 *   figures while sending is on (researchPrivacyLine from evidence.js).
 *
 * 01 Oct 2026 v5
 *
 * v5 - PT-3 TRUE-PRIVACY-WORDS. Every line checked against what the app
 *   does (facts sheet, 30 Sep). Out: "Health conditions" (sore areas since
 *   P0), "our servers" (there are none), "We never store more than we
 *   need" (not provable), "we will notify you" (nothing could). In: where
 *   it is kept (this phone, no account), Sentry and what it carries, the
 *   journal and weight, health answers' own consent, the scope statement,
 *   and every way to download or delete.
 *
 * v4 - SMOOTH-P4c. Your rights say how to use them: access and taking
 *   your data with you are Settings > Download your data (a file of
 *   everything, journal included, made and kept on the device); deleting
 *   is Reset all data. Self-serve, both -- the same wording goes to the
 *   solicitor in the Privacy Policy v4 (12g).
 *
 * v3 - SCOPE-1. Terms name the conditions this app is not designed to
 *   guide exercise for, on the reviewing physiotherapist's advice.
 *
 * 11 Aug 2026 v2
 *
 * v2 — WOW-0. Two factual corrections and a reframe.
 *
 *   CORRECTION 1: the footer said "Build New Habits Ltd". The business is
 *   an unregistered sole trader — there is no limited company. The same
 *   error was fixed on the website on 03 Aug and missed here.
 *
 *   CORRECTION 2: the footer said "ICO registered". It is not. ICO
 *   registration is gated on HMRC sole-trader registration completing
 *   (BIZ-1, still open). Telling users their data is held under an ICO
 *   registration that does not exist is a false statement in the one
 *   screen where accuracy matters most. Removed, not softened.
 *
 *   REFRAME: this screen is now explicitly labelled a SUMMARY, with the
 *   canonical documents on the website. Previously it read as if it were
 *   the policy itself, which meant the consent gate would have been
 *   pointing at a summary while asking people to agree to a document.
 *
 * Reached from the consent gate's "read a summary here" link and from
 * Settings. Returns to previous view on back tap.
 */

import { isYoung, PRIVACY_YOUNG } from "../data/age-version.js";
import { scopeStatementHTML } from "../data/scope-statement.js";
import { researchPrivacyLine, noServerCopy, accountListHtml } from "../data/evidence.js";
import { declaredUnder18 } from "../data/age-check.js";
import { isPremium } from "../auth.js";

export const centered = false;

/**
 * W4-17. For somebody who said they are under 18, the summary says what is
 * true for them: one thing is kept. The adult summary listed check-ins and
 * a journal they never gave, and sent them to Settings, which shows only
 * the under-18 page.
 */
// W6-16. The site the app is on, as the under-18 screen says it.
const _host = () => (typeof location !== "undefined" && location.host) || "this app\u2019s site";

function under18() {
  return `
    <div class="view privacy-view">
      <div class="view-header privacy-header">
        <button class="btn btn-ghost privacy-back-btn" onclick="history.back()"
                aria-label="Go back">Back</button>
        <h1>Privacy &amp; Terms</h1>
      </div>
      <div class="privacy-section card">
        <h2 class="privacy-heading">What this phone keeps about you</h2>
        <p class="text-secondary">Only one thing: that you said you are under 18, and when.
          Nothing else you told the app is kept, and nothing is sent anywhere because of you.</p>
        <p class="text-secondary" style="margin-top: var(--space-3);">If something in the app
          breaks, a short error report goes to Sentry, the service we use to fix faults. It says
          what broke, never anything about you.</p>
        <p class="text-secondary" style="margin-top: var(--space-3);">To remove that one thing,
          clear this app\u2019s data in your phone\u2019s browser settings (the site is
          ${_host()}), and if you added Alongside to your home screen, remove it from there
          too.</p>
      </div>
    </div>`;
}

export function render() {
  if (declaredUnder18()) return under18();
  const plan = isPremium();
  return `
    <div class="view privacy-view${plan ? " is-plan" : ""}">

      <div class="view-header privacy-header">
        ${plan ? `<button class="btn btn-ghost privacy-back-btn plan-back" onclick="history.back()"
                aria-label="Go back">‹ Back</button>` : `<button class="btn btn-ghost privacy-back-btn" onclick="history.back()"
                aria-label="Go back">Back</button>`}
        <h1>Privacy &amp; Terms</h1>
      </div>

${isYoung() ? `      <div class="privacy-section card" id="privacy-young">
        <h2 class="privacy-heading">What this app keeps, at 16 and 17</h2>
        <p class="text-secondary">${PRIVACY_YOUNG}</p>
      </div>
` : ""}      <div class="privacy-section card">
        <h2 class="privacy-heading">This is a summary</h2>
        <p class="text-secondary">
          Below, in plain English. The full versions are on our website:
        </p>
        ${plan ? `<p class="privacy-docs">
          <a class="plan-link" href="https://buildnewhabits.co.uk/privacy/"
             target="_blank" rel="noopener noreferrer" aria-label="Privacy Policy (opens in a new tab)">Privacy Policy</a>
          <a class="plan-link" href="https://buildnewhabits.co.uk/terms/"
             target="_blank" rel="noopener noreferrer" aria-label="Terms of Service (opens in a new tab)">Terms of Service</a>
        </p>` : `<p style="margin-top: var(--space-3);">
          <a href="https://buildnewhabits.co.uk/privacy/"
             style="color: var(--color-primary); text-decoration: underline;"
             target="_blank" rel="noopener noreferrer" aria-label="Privacy Policy (opens in a new tab)">Privacy Policy</a>
          &middot;
          <a href="https://buildnewhabits.co.uk/terms/"
             style="color: var(--color-primary); text-decoration: underline;"
             target="_blank" rel="noopener noreferrer" aria-label="Terms of Service (opens in a new tab)">Terms of Service</a>
        </p>`}
        <p class="text-secondary text-sm" style="margin-top: var(--space-3);">
          Both open in a new tab. If the two ever disagree, the website version is
          the one that counts.
        </p>
      </div>

      <div class="privacy-section card">
        <h2 class="privacy-heading">Where your answers are kept</h2>
        <p class="text-secondary">
          On this phone, in the app&rsquo;s own storage. ${noServerCopy()} If you delete the app or clear its data, it is gone.
        </p>${accountListHtml("text-secondary")}
        <p class="text-secondary" style="margin-top: var(--space-3);">
          If something in the app breaks, a short error report goes to Sentry, the
          service we use to fix faults, in Frankfurt. It says what broke and on which
          screen, never what you told me. The app itself is delivered from GitHub
          Pages, like any website. Links you tap, such as &ldquo;Watch how to do
          this&rdquo;, open another site.
        </p>
        ${researchPrivacyLine() ? `<p class="text-secondary" style="margin-top: var(--space-3);">${researchPrivacyLine()}</p>` : ""}
      </div>

      <div class="privacy-section card">
        <h2 class="privacy-heading">What the app keeps</h2>
        <ul class="privacy-list">
          <li>Your name and age group, if you give them, so the coach can talk to you properly</li>
          <li>Your health answers, which you agree to separately: what&rsquo;s sore and how much, your check-ins (energy and mood), so sessions leave out what is likely to make things worse</li>
          <li>What you told me about balance and getting up and down, so sessions are safe for you</li>
          <li>Your weight, only if you turn it on (Settings &rsaquo; Weight tracking). Only you see it</li>
          <li>Your journal. Only you can read it; the coach never reads it</li>
          <li>Your sessions, lifts, saved sessions, equipment and goals, so the coach can build on what you have done</li>
        </ul>
      </div>

      <div class="privacy-section card">
        <h2 class="privacy-heading">What we never do</h2>
        <ul class="privacy-list">
          <li>We never sell your data to anyone</li>
          <li>We never share your data with advertisers</li>
          <li>We never use your data to make decisions about you outside of Alongside</li>
        </ul>
      </div>

      <div class="privacy-section card">
        <h2 class="privacy-heading">Your rights, and how to use them</h2>
        <ul class="privacy-list">
          <li><strong>See it all:</strong> Settings &rsaquo; <strong>Download your data</strong> makes a file of everything the app keeps, your journal included, on this phone</li>
          <li><strong>Correct it:</strong> your details, sore areas and goals can be changed in Settings. A journal entry can&rsquo;t be changed, only deleted</li>
          <li><strong>Delete your health answers:</strong> Settings &rsaquo; <strong>Delete my health answers</strong>. I will ask before keeping any again</li>
          <li><strong>Delete a journal entry:</strong> Wellbeing &rsaquo; Your reflections &rsaquo; Delete</li>
          <li><strong>Delete everything:</strong> Settings &rsaquo; <strong>Reset all data</strong></li>
        </ul>
        <p class="text-secondary text-sm" style="margin-top: var(--space-3);">
          For anything else, write to hello@buildnewhabits.co.uk.
        </p>
      </div>

      <div class="privacy-section card">
        <h2 class="privacy-heading">Terms of Service</h2>
        ${scopeStatementHTML({ heading: "h3", id: "privacy-scope" })}
        <p class="text-secondary" style="margin-top: var(--space-3);">
          Alongside is a movement companion, not a medical service. Its sessions and
          suggestions are general, and not a substitute for professional medical
          advice, diagnosis or treatment.
        </p>
        <p class="text-secondary" style="margin-top: var(--space-3);">
          Alongside is a general movement app. It is not designed for, and should
          not be used to guide exercise for, conditions where individual clinical
          judgement is required — including ME/CFS, long COVID, Ehlers-Danlos
          syndromes and hypermobility spectrum disorders, and pain that is not
          under control. Exercise in these circumstances can make symptoms
          worse, and what is safe differs from person to person in ways a general
          app cannot account for. If this describes you, please seek individual
          guidance from a specialist team or an exercise professional rather than
          relying on this app.
        </p>
        <p class="text-secondary" style="margin-top: var(--space-3);">
          By using Alongside you agree to use it in accordance with these terms. The
          current terms are always the ones on our website.
        </p>
      </div>

      <div class="privacy-section">
        <p class="text-secondary text-sm text-center">
          Questions? Contact us at hello@buildnewhabits.co.uk
        </p>
        <p class="text-secondary text-sm text-center" style="margin-top: var(--space-2);">
          Build New Habits &middot; Somerset, United Kingdom
        </p>
      </div>

    </div>
  `;
}

export function onMount() {
  // W6-16. The heading takes focus, as every other screen's does.
  const h = document.querySelector(".privacy-view h1");
  if (h) { h.setAttribute("tabindex", "-1"); h.focus(); }
}
