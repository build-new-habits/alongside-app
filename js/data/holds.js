/**
 * js/data/holds.js
 * 12 Dec 2026 v1
 *
 * P-38 HOLDS (Graeme, 22 Nov: "Add holds now, but more than just worn out
 * spaces. It should be a genuine option, especially for those with less
 * mobility."; 12 Dec: "Release them now"). Content: BNH-Files
 * Product/alongside_content_holds_12dec2026_v1.md, sections 2, 3 and 6a.
 *
 * Get stronger > Where are you? > Which part of you? > How would you like
 * it? > Holds > How would you like to do them? Four ways, chosen by the
 * person and never assumed: sitting in a chair, lying down, standing with
 * a wall or chair to hold, standing or on the floor. Each way, for each
 * part, is a short list of holds from the library and the ten new ones
 * (data/exercises/hold_movements.js). Home and the gym are the same,
 * because holds need almost no kit; the gym adds the Suitcase Hold to
 * Core and Whole body standing.
 *
 * No warm-up or stretch is added: every hold is gentle, and the person
 * chooses how hard to press. (The draft said a warm-up and a stretch
 * would be added as Ready-made sessions add theirs; left out so the
 * sitting and lying ways stay sitting and lying throughout.)
 *
 * The Plan only. tools/verify-holds.mjs holds this file and the screens.
 */

/** Said on the question screen and on every holds session (draft section 3). */
export const HOLD_BREATH = "Breathe normally. Never hold your breath.";
export const HOLD_HOW_HARD = "You choose how hard to press. Start gently, about half of your effort.";
export const HOLD_BP = "If you've been told to keep an eye on your blood pressure, or you have a heart condition, check with your GP or practice nurse before doing holds.";

export const HOLDS_ROW = Object.freeze({ t: "Holds", d: "Push or hold still. You choose how hard." });
export const HOLDS_QUESTION = "How would you like to do them?";
export const HOLDS_LINE = "Every hold has a sitting or lying way to do it. Choose what suits you today.";

/** The four ways, in the order shown. */
export const WAYS = Object.freeze([
  { id: "sit",     label: "Sitting in a chair",                    position: "seated" },
  { id: "lie",     label: "Lying down",                            position: "floor" },
  { id: "support", label: "Standing, with a wall or chair to hold", position: "standing" },
  { id: "stand",   label: "Standing or on the floor",              position: "standing" },
]);

// A step: reps, or seconds (side: each side).
const R = (id, sets, reps) => ({ id, sets, reps: String(reps), rest: 30 });
const S = (id, sets, secs, side = false) => ({ id, sets, secs, rest: 45, ...(side ? { reps: "each side" } : {}) });

const LOWER = {
  sit:     [R("seated-knee-straighten-hold", 2, "5 each side"), R("seated-cushion-squeeze", 2, 10), R("hamstring-isometric-hold", 2, "5 each side")],
  lie:     [R("lying-thigh-tighten", 2, "10 each side"), S("glute-bridge-hold", 3, 15), R("glute-squeeze-isometric", 2, 10)],
  support: [R("supported-squat-hold", 2, 5), R("supported-heel-raise-hold", 2, 8), S("isometric-wall-sit", 3, 20)],
  stand:   [S("isometric-wall-sit", 3, 30), S("balance-single-leg-hold", 2, 20, true), S("glute-bridge-hold", 3, 15)],
};
const UPPER = {
  sit:     [S("seated-isometric-press", 3, 20), R("seated-towel-pull-hold", 2, 5), R("seated-chair-push-hold", 2, 8)],
  lie:     [],
  support: [R("wall-press-hold", 2, 5), R("grip-strength-towel", 2, "10 each side"), R("hypermobility-shoulder-packing", 2, 10)],
  stand:   [S("bear-hold", 3, 20), R("wall-press-hold", 2, 5)],
};
const CORE = {
  sit:     [R("seated-tall-brace-hold", 3, 5), S("seated-isometric-press", 2, 20)],
  lie:     [S("isometric-hollow-hold", 3, 15), S("glute-bridge-hold", 3, 15)],
  support: [R("seated-tall-brace-hold", 3, 5), R("wall-press-hold", 2, 5)],
  stand:   [S("plank", 3, 20), S("side-plank-modified", 2, 15, true), S("bear-hold", 3, 20)],
};
const WHOLE = {
  sit:     [R("seated-knee-straighten-hold", 2, "5 each side"), R("seated-towel-pull-hold", 2, 5), R("seated-tall-brace-hold", 2, 5), S("seated-isometric-press", 2, 20)],
  lie:     [R("lying-thigh-tighten", 2, "10 each side"), S("glute-bridge-hold", 3, 15), S("isometric-hollow-hold", 2, 15)],
  support: [R("supported-squat-hold", 2, 5), R("wall-press-hold", 2, 5), R("supported-heel-raise-hold", 2, 8)],
  stand:   [S("isometric-wall-sit", 2, 30), S("plank", 2, 20), S("side-plank-modified", 2, 15, true), S("bear-hold", 2, 20)],
};
export const HOLDS = Object.freeze({ lower: LOWER, upper: UPPER, core: CORE, whole: WHOLE });

/** Gym only, added to standing core and whole body (it needs a dumbbell). */
const GYM_EXTRA = { core: [S("dumbbell-suitcase-hold", 2, 25, true)], whole: [S("dumbbell-suitcase-hold", 2, 25, true)] };

/** The steps for a part, a way and a place. */
export function holdsFor(part, way, place = "home") {
  const base = (HOLDS[part] || HOLDS.whole)[way] || [];
  const extra = place === "gym" && way === "stand" ? (GYM_EXTRA[part] || []) : [];
  return [...base, ...extra].map(s => ({ ...s }));
}

/** The words for a step's amount, as the plan screen says it. */
export function holdDose(st) {
  if (st.secs) return `${st.sets} × ${st.secs} seconds${st.reps === "each side" ? " each side" : ""}`;
  return `${st.sets} × ${st.reps}`;
}

const PART_WORDS = { lower: "lower body", upper: "upper body", core: "core", whole: "whole body" };

/** Seconds, roughly: a rep's hold plus 3 s to set up; a timed hold as it is; rests; 30 s between moves. */
function stepSecs(st, holdOf) {
  const sides = /each side/.test(String(st.reps || "")) ? 2 : 1;
  const per = st.secs ? st.secs * sides : (parseInt(st.reps, 10) || 5) * ((holdOf(st.id) || 5) + 3) * sides;
  return st.sets * per + Math.max(0, st.sets - 1) * st.rest + 30;
}

/**
 * One holds session as a practice the plan screen and the one player take
 * (path.js prog and startPractice). holdOf(id) gives an entry's holdSeconds.
 */
export function holdsSession(part, way, place = "home", holdOf = () => 5) {
  const w = WAYS.find(x => x.id === way);
  const steps = holdsFor(part, way, place).map(st => ({ ...st, dose: holdDose(st) }));
  if (!w || !steps.length) return null;
  const secs = steps.reduce((n, st) => n + stepSecs(st, holdOf), 0);
  return {
    id: `holds-${part}-${way}`, name: `Holds for your ${PART_WORDS[part] || "whole body"}`,
    line: `${w.label}.`, place, part, holds: true,
    minutes: Math.max(5, Math.round(secs / 60)),
    sessionType: part === "whole" ? "full" : part,
    style: "exercise", position: w.position,
    support: `${HOLD_BREATH} ${HOLD_HOW_HARD}`,
    steps,
  };
}
