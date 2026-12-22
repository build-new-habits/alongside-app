/**
 * js/screen-top.js
 * 21 Dec 2026 v1
 *
 * SCREEN-TOP (Graeme, 21 Dec, on his phone: "When going to a new screen in
 * anything it rarely takes you to the top of the screen. It should always
 * take you to the top of the screen."). The router opens every route at the
 * top (router.js v6, v34), but many screens are steps drawn inside one view
 * (a page of Settings, a day in Your week, a list of practices, a breathing
 * practice, a class), and those kept the scroll of the step before.
 *
 * One rule, for the whole app and for screens not written yet: when the
 * page's heading (h1) is replaced by one that says something else, that is a
 * new screen, and it opens at the top.
 *
 * Some screens keep one heading over several steps (Swim: which stroke, what
 * kind, how long; Breathing Practice, chosen then started). Those say which
 * step they are on (markStep, kept off the page's markup), or name the class's part; a changed
 * step is a new screen too.
 *
 * NOT a new screen, so nothing moves: the same heading drawn again (a choice
 * ticked, a taste opened, an error shown), or the same heading element with
 * its words changed. The check-in and other conversations keep one heading
 * and scroll themselves.
 *
 * It runs after the view's own code (a MutationObserver), so a smooth scroll
 * that a focus() had started is cancelled, as router.js v34. The guide's
 * box scrolls to its button later (guide.js, 60 ms), so it still wins.
 */

const words = el => (el?.textContent || "").replace(/\s+/g, " ").trim();

/** Which step this is, where one heading covers several; "" where it doesn't say. */
const stepOf = root => root.firstElementChild?.screenStep || words(root.querySelector(".class-player__section"));

/** Said by a screen whose heading stays the same from step to step. */
export function markStep(step) {
  const el = document.getElementById("main-content")?.firstElementChild;
  if (el) el.screenStep = String(step);
}

export function initScreenTop(root = document.getElementById("main-content")) {
  if (!root || typeof MutationObserver === "undefined") return null;
  let el = root.querySelector("h1"), said = words(el), step = stepOf(root);
  const look = () => {
    const now = root.querySelector("h1");
    if (!now) return;                       // between screens, or a screen with no heading yet
    const nowSays = words(now), nowStep = stepOf(root);
    const fresh = (now !== el && nowSays !== said) || nowStep !== step;
    el = now; said = nowSays; step = nowStep;
    if (fresh) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };
  const seen = new MutationObserver(look);
  seen.observe(root, { childList: true, subtree: true });
  return seen;
}
