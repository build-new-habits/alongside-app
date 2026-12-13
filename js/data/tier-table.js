/**
 * js/data/tier-table.js
 * 13 Dec 2026 v12
 *
 * v12 - IMPACT-HIDDEN (Graeme, 13 Dec). The Your impact row is in the table
 *   only while Your impact is shown (data/impact-shown.js).
 *
 * 08 Dec 2026 v11
 *
 * v11 - N4b HOW-TO GUIDES. tierTableHtml takes an optional guide marker
 *   (data-guide-target) for the table, so the guide "What's the difference
 *   between Free and the Plan?" can ring it in Settings › Your plan. The
 *   rows and their words are unchanged.
 *
 * v10 - N1 WORDING FIXES (Graeme's "yes, before testers", 2 Dec). The impact
 *   row is "Your impact" (was Where the five percent goes): no five percent
 *   promise until charity agreements exist. What it compares is unchanged
 *   (once on Free, twice on the Plan). The old words are kept in BNH-Files Archive/N1_wording-fixes-part-1_03dec2026.
 *
 * 24 Nov 2026 v9
 *
 * v9 - P-46 S4 FREE HOME. Home on Free is the coach, today: check in for
 *   today's session, Something gentler, six ready-made sessions and Log what
 *   I did. Choosing any kind of session went to the Plan. Log what I did is
 *   on Home, not in the Library (the Library's shelves are the Plan's).
 *
 * 28 Oct 2026 v8
 *
 * v8 - STAGE PATH P-4. Home on the Plan is purpose first (mock-up v9,
 *   approved 28 Oct): four doors by what you came for and one suggestion
 *   for today. The three ways in are no longer Home's; I know what I want
 *   and Make it up as I go stay the Plan's, reached from a door's How
 *   (Session 5). The website says the same (verify-website 4b).
 *
 * v7 - D-11 PROGRESS-SHARE. Progress: Free has today and the last 7, 14
 *   or 30 days, and ways to share them (a picture, a certificate, a report
 *   or text); the Plan the same and 90 days, with the arc read back.
 *
 * v6 - W5-20 TRUE-WORDS-5. I know what I want is the Plan's: Free says Not
 *   included (it said Free had it). Make it up as I go's Free line names Log
 *   what I did, in the Library.
 *
 * 02 Oct 2026 v5
 *
 * v5 - W4-20. Mindful awareness, not movement.
 *
 * 30 Sep 2026 v4
 *
 * v4 - W3-13. Coming back, Free: a session the phone closed can still
 *   be saved (Save what you did on Home). Carrying on stays the Plan's.
 *
 * v3 - P26 (persona finding W2-20). A weight row. Weight tracking is the
 *   Plan's (WEIGHT-1b) and "Lose weight" is offered only with it on (spec
 *   section 8), so "Lose weight" could not be chosen on Free -- and the
 *   Plan page never said weight tracking was there. Proof: verify-plan-
 *   claims 3.weight.
 *
 * v2 - P0, SCOPE-MINOR. The progress row no longer offers "what you have
 *   told me at check-in": the per-area charts were removed.
 *
 * SMOOTH-P5. Free and the Plan: the one table everything must agree with.
 * Spec 4.11.
 *
 * WHY A FILE. The upgrade page, Settings › Your plan and the Plan's own
 * acknowledgement each described the Plan in their own words, and C2 was
 * the result: a claim withdrawn from one page on 13 Aug stood on another
 * for six weeks. Now the pages RENDER from these rows, and
 * tools/verify-plan-claims.mjs drives the app on both tiers and checks
 * every row is true -- a row that cannot be proved is a row that goes.
 *
 * EACH ROW
 *   free / plan  what each tier gets, in the words a person reads
 *   same         true when both tiers get the same thing (Wellbeing and
 *                safety must always be `same`: they are never paywalled)
 *   says         for rows that differ: the sentence the upgrade page uses
 *   proof        which gate proves it, so the next person can check
 *
 * Website copy is not in this repo. When it is published, it is checked
 * against this file (the price already is: verify-price).
 */

import { IMPACT_SHOWN } from "./impact-shown.js";

export const TIER_TABLE = [
  {
    id: "home",
    area: "Home",
    free: "Check in for today\u2019s session, or something gentler, six ready-made sessions, and Log what I did",
    plan: "Four doors, by what you came for: get stronger, keep moving, stretch or move to feel better, and one suggestion for today from your check-in",
    says: "Home asks what you came for: get stronger, keep moving, stretch or move to feel better, with one suggestion for today from your check-in.",
    proof: "verify-plan-claims 3.home, verify-plan-home-path",
  },
  {
    id: "checkin",
    area: "Check-in",
    same: true,
    free: "Three quick questions: energy, mood, and anything sore. The session changes when your day does",
    plan: "The same three questions",
    proof: "verify-checkin-three",
  },
  {
    id: "plan",
    area: "After you check in",
    free: "One suggested session with every exercise named, and Start",
    plan: "The full plan: swap any exercise, choose something different, see what you lifted last time",
    says: "After you check in you see the whole plan, and you can swap any exercise or choose something different.",
    proof: "verify-plan-claims 3.plan, verify-plan-list",
  },
  {
    id: "know-what",
    area: "I know what I want",
    // W5-20: the door is the Plan's (Home on Free has no such door).
    free: "Not included. Home on Free has six ready-made sessions",
    plan: "Pick the kind of session and how long yourself, and save sessions to start again",
    says: "Sessions you put together can be saved and started again.",
    proof: "verify-plan-claims 3.saved, verify-saved1",
  },
  {
    id: "as-you-go",
    area: "Make it up as I go",
    free: "Not included. Log what I did, on Home, records anything you did",
    plan: "Log each move and set as you go, and it counts as a full session",
    says: "Make it up as you go: log each move and set as you do it, and it counts as a full session.",
    proof: "verify-plan-claims 3.freestyle, verify-freestyle",
  },
  {
    id: "arc",
    area: "Where you are heading",
    free: "Each session meets you where you are today",
    plan: "You tell the coach where you are heading, and it builds towards it",
    says: "You tell the coach where you're heading — something you want to be able to do, or just a direction — and it builds towards it.",
    proof: "verify-plan-claims 3.arc, verify-arc-door",
  },
  {
    id: "progress",
    area: "Progress",
    free: "Your sessions today and over the last 7, 14 or 30 days, and ways to share them",
    plan: "The same, and 90 days, with your arc read back to you: what has come up and your logged weights",
    says: "Progress reads your arc back to you: what has come up, and what your logged weights show.",
    proof: "verify-plan-claims 3.progress, verify-progress-agree",
  },
  {
    id: "weight",
    area: "Weight",
    free: "Not included",
    plan: "Weight tracking, off unless you turn it on; then losing weight can be a goal",
    says: "Weight tracking, off unless you turn it on, and only you see it; with it on, losing weight can be one of your goals.",
    proof: "verify-plan-claims 3.weight, verify-small-ones 5",
  },
  {
    id: "coming-back",
    area: "Coming back",
    free: "A gentler start after time away; a session the phone closed can still be saved",
    plan: "The same, and a session you left part-way carries on where you stopped",
    says: "Leave a session part-way and carry on later, exactly where you stopped.",
    proof: "verify-plan-claims 3.coming-back, verify-home-plan",
  },
  // IMPACT-HIDDEN (13 Dec): the line about Your impact only while it is shown.
  ...(IMPACT_SHOWN ? [
  {
    id: "impact",
    area: "Your impact",
    free: "Each session you finish counts once",
    plan: "Each session you finish counts twice",
    says: "Every session you finish counts twice towards Your impact.",
    proof: "verify-plan-claims 3.impact (community-impact.js perSession)",
  }]
  : []),
  {
    id: "wellbeing",
    area: "Wellbeing",
    same: true,
    free: "Everything: breathing, mindful awareness, the journal, In Step",
    plan: "Everything, the same",
    proof: "verify-plan-claims 3.wellbeing",
  },
  {
    id: "safety",
    area: "Safety",
    same: true,
    free: "Everything that keeps you safe, always",
    plan: "Everything, the same",
    proof: "verify-plan-claims 3.safety",
  },
];

/** The sentences the upgrade page offers: only what the Plan adds. */
export const PLAN_ADDS = (() => {
  // The arc first: it is what the Plan IS. Then what it changes about a
  // session, then the rest. Every differing row appears exactly once.
  const lead = ["arc", "progress", "plan", "coming-back"];
  const diff = TIER_TABLE.filter(r => !r.same);
  return [...lead.map(id => diff.find(r => r.id === id)), ...diff.filter(r => !lead.includes(r.id))]
    .filter(Boolean).map(r => r.says);
})();

/** What free keeps, said plainly beside the offer. */
export const FREE_KEEPS = TIER_TABLE.filter(r => r.same);

/** The table as an accessible HTML table, for Settings › Your plan. */
export function tierTableHtml(esc = s => String(s), { guide = "" } = {}) {
  // Explicit roles, because a phone lays the rows out as stacked cards
  // (settings.css) and a table restyled with display:block can lose its
  // semantics in some browsers. The column names ride on data-label so a
  // stacked cell still says which tier it is.
  return `
    <table class="tier-table" role="table"${guide ? ` data-guide-target="${esc(guide)}"` : ""}>
      <caption class="tier-table__caption">Free and the Plan, side by side</caption>
      <thead role="rowgroup">
        <tr role="row"><th scope="col" role="columnheader"><span class="sr-only">What</span></th><th scope="col" role="columnheader">Free</th><th scope="col" role="columnheader">The Plan</th></tr>
      </thead>
      <tbody role="rowgroup">
        ${TIER_TABLE.map(r => `
          <tr role="row" data-tier-row="${r.id}">
            <th scope="row" role="rowheader">${esc(r.area)}</th>
            <td role="cell" data-label="Free">${esc(r.free)}</td>
            <td role="cell" data-label="The Plan">${esc(r.plan)}</td>
          </tr>`).join("")}
      </tbody>
    </table>`;
}
