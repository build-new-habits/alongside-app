/**
 * data/scope-statement.js
 * 09 Dec 2026 v3
 *
 * v3 - N4e HOW-TO GUIDES. scopeStatementHTML takes an optional guide marker
 *   (data-guide-target), for How do I…? D2 in Settings › Sore areas. The
 *   words are unchanged.
 *
 * 29 Nov 2026 v2
 *   MHRA-WORDING (29 Nov 2026): W1, W6. The scope sentence says what the app does, not what it achieves for an ache, and no longer defines users by minor aches (intended purpose statement v2, BNH-Files).
 *
 * P0, SCOPE-MINOR. What Alongside is for, said once and shown everywhere
 * it matters. Graeme, 29 Sep 2026: "The app is just there as an adaptive
 * source for people who carry minor injuries ... let's make sure we've
 * got the wording that points someone to a professional, not to the
 * app."
 *
 * Decision record: Documents/Admin/alongside_scope_minor-injury_29sep2026_v1.md
 *
 * One source. Onboarding, Settings and the one-time notice all import
 * these strings; a second copy would drift, and this is the sentence the
 * whole product's positioning rests on.
 */

export const SCOPE_TITLE = "Alongside is for everyday fitness.";

export const SCOPE_BODY =
  "It plans round areas you tell it are sore, by leaving out movements " +
  "that load them. It isn't designed around medical conditions.";

export const SCOPE_ADVICE =
  "If you have a medical condition, or anything is persisting, getting " +
  "worse or hurting, stop and speak to a GP, physio or other medical " +
  "professional.";

/**
 * Conditions the app no longer offers (P0a). A stored one is dropped on
 * load (store.js) and the person sees the statement once.
 */
export const RETIRED_CONDITIONS = Object.freeze([
  "cardiovascular-condition", "osteoporosis", "fibromyalgia", "hypermobility",
  "breathing", "pelvic-floor", "me-cfs", "long-covid", "other",
]);

/** The statement as one block of HTML, for any screen that shows it. */
export function scopeStatementHTML({ heading = "h2", id = "scope-statement", guide = "" } = {}) {
  return `
    <section class="scope-statement" aria-labelledby="${id}-h" data-scope-statement${guide ? ` data-guide-target="${guide}"` : ""}>
      <${heading} class="scope-statement__title" id="${id}-h">${SCOPE_TITLE}</${heading}>
      <p class="scope-statement__body">${SCOPE_BODY}</p>
      <p class="scope-statement__advice">${SCOPE_ADVICE}</p>
    </section>`;
}
