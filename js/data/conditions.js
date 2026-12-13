/**
 * conditions.js — Condition definitions for onboarding and check-in
 *
 * 13 Dec 2026 v1.15
 *   S3 SAFE-QUITESORE (Graeme, 13 Dec: "Don't wait for the reviewer"; draft
 *   Product/alongside_quite_sore_leave_out_draft_07nov2026_v1.md, checked
 *   independently 13 Dec against Silbernagel 2007, Smith 2017, NICE NG59
 *   and PEACE & LOVE). At Quite sore, an area also gets `<id>-quite`, and a
 *   move marked to avoid for that area when Bad is left out too if it is
 *   impact, carries an external load, is difficulty 4 or more, or energy 7
 *   or more (quiteSoreLeavesOut). Everything else stays, with easier
 *   options pointed out. Bad is unchanged. Both tiers.
 *
 * 29 Nov 2026 v1.14
 *   MHRA-WORDING (29 Nov 2026): W2, W8. Area names are places on the body, not symptoms or tissues. Ids unchanged, so every leave-out still applies.
 *
 * v1.13 - P-41 S2 rule 3. In the 16-17 version, soreLine() for the knee,
 *   heel or back of the heel adds that pain which keeps coming back is
 *   worth showing a GP or physio (data/age-version.js growthNote). Adults
 *   unchanged.
 *
 * 17 Oct 2026 v1.12
 *
 * v1.12 - W6-15 SCOPE-WORDS (Graeme, 17 Oct: "these are fine"). The sore-area list names
 *   body areas, never a diagnosis: Shin Splints, IT Band, Plantar
 *   Fasciitis and Sciatica are Front of the Shin, Outside of the Thigh /
 *   Knee, Heel / Arch of the Foot and Pain Running Down the Leg. Ids
 *   unchanged.
 *
 * 02 Oct 2026 v1.11
 *
 * v1.11 - W5-14. soreLine() takes the plan's names: a move left out that
 *   shares a word with one in the plan is told apart ("Supine Spinal Twist
 *   is a different move, in your plan").
 *
 * 02 Oct 2026 v1.10
 *
 * v1.10 - W4-10 TIREDNESS-PROMISE. EVERYDAY_STATES moved here from
 *   onboarding-thread-data.js, with isEveryday, bodyAreasOf and everydayOf,
 *   so getting started, Settings and the Plan's arcs tell a sore area from
 *   an everyday state the same way.
 *
 * 02 Oct 2026 v1.9
 *   W4-9 SORE-WORDS (Wave 4 trace). ONE place for how sore is sore. The
 *   check-in's three words and their scores (SORE_LEVELS), which word a
 *   score is (soreWord), and the lines every door filters on, as named
 *   numbers: sore from 3, quite sore from 6, acute from 7, bad from 8.
 *   getActiveConditionIds() now tags every sore area below the acute line
 *   "-subacute" (it did so only from 6, and only for some areas, while the
 *   builder did from 4 and Yoga not at all), so "A little" leaves out the
 *   same moves at every door. No other file compares a sore score with a
 *   number (verify-sore-words). areaWords() and soreLine() give the one
 *   sentence a door says about a sore area, in the person's own word.
 *
 * 01 Oct 2026 v1.8
 *   PT-3. Perimenopause and Menopause are no longer sore areas: everyday
 *   states (W3-4), and nothing planned around them.
 *
 * 29 Sep 2026 v1.7
 *   P0, SCOPE-MINOR (Graeme, 29 Sep). Alongside works around minor aches
 *   and injuries; it is not designed around medical conditions. Removed as
 *   choices: heart condition, osteoporosis, fibromyalgia, hypermobility,
 *   breathing / asthma, pelvic floor, ME / CFS, long covid, something
 *   else (RETIRED_CONDITIONS, data/scope-statement.js). Their rules go
 *   with them: the ME/CFS and long covid exclusion and the hypermobility
 *   stretch rule. 'Anxiety / Stress sensitivity' is now 'Stress'.
 *
 * 06 Sep 2026 v1.6
 *   CR-1. `chronic-fatigue` split into `persistent-fatigue`, `me-cfs`
 *   and `long-covid`. See the block comment at the GENERAL HEALTH entries.
 *
 *   SOURCE: written answers from a named physiotherapist, 06 Sep 2026,
 *   on the nine-questions document. Stated precisely, because this file
 *   has already had to correct itself once on exactly this point: she
 *   declined the reviewer role and declined to be named. These are her
 *   steers, NOT clinical sign-off, and nothing here is cleared. Her
 *   position on ME/CFS is supported by NICE NG206 and the ME
 *   Association's activity and exercise guidance, both of which she
 *   cited. Two of the nine questions she did not answer at all.
 *
 *   EXCLUDED_CONDITIONS below is the only new rule. It does not decide
 *   what is wrong with anybody; it records which conditions this app
 *   declines to build sessions around.
 *
 * 16 Aug 2026 v1.5
 *   HYPER-1. Clinical guidance, 16 Aug: hypermobility/EDS must strictly
 *   avoid end-range passive stretching.
 *
 *   SOURCE, stated precisely because it matters: an AI-generated
 *   clinical review, cross-checked across several models by Graeme. NOT
 *   a named physiotherapist, and not clinically signed off. Human
 *   physiotherapy review is scheduled before public launch. An earlier
 *   version of this comment said "Physiotherapist review, verbatim" —
 *   that was wrong, and it was wrong in the exact way this file's own
 *   §10 blueprint entry warns about: clinical authority attached to
 *   something that had not earned it. getExerciseSafetyTier()
 *   now returns 'avoid' for stretch-pattern exercises when hypermobility
 *   is declared.
 *
 *   Closes a real gap rather than adding a nicety: hypermobility
 *   appeared in the avoid/caution lists of ZERO of 551 exercises, so
 *   every exercise returned 'safe' for it. The condition was collected,
 *   it triggered the clearance question, and then it changed nothing.
 *   chronic-fatigue, fibromyalgia and osteoporosis are in the same state
 *   and are deliberately NOT fixed here — the reviewer gave specific
 *   guidance for hypermobility only. See the rehab front door blueprint
 *   §10.
 *
 * 04 Aug 2026 v1.4
 *   Pain Input Redesign, same day as v1.3's threshold fix. New
 *   getPainBand(score) — the one canonical source of pain-severity
 *   display bands (none 0-2, mild 3-5, moderate 6-7, severe 8-10) for
 *   check-in sliders and coach messaging. Explicitly documented as
 *   separate from getActiveConditionIds()/getZoneStatus()'s 2-tier
 *   subacute/acute exercise-safety system above — different purpose,
 *   not required to align at every boundary (see that function's own
 *   comment for the known pain==7 edge case, now genuinely reachable
 *   via the slider rather than theoretical). Removed dead code
 *   getPainContext() — confirmed uncalled anywhere in js/, itself a
 *   fourth private severity-threshold duplicate, still carrying the
 *   pre-fix pain >= 4 value. Superseded by getPainBand().
 *
 * 04 Aug 2026 v1.3
 *   Home Nav & Conditions Redesign, Phase A (blueprint
 *   alongside_blueprint_home-navigation-conditions_04aug2026_v1.md).
 *   Single-source-of-truth severity threshold fix: subacute band raised
 *   from pain >= 4 to pain >= 6 in both getActiveConditionIds() and
 *   getZoneStatus(), to match checkin.js's existing Moderate boundary
 *   (level > 5). This is the canonical function workoutGenerator.js
 *   depends on for every session, not just Core Sessions — fixing only
 *   core-session.js's now-removed private copy of this logic (Phase B)
 *   would have created a new mismatch instead of closing the real one.
 *   Confirmed with Graeme before widening scope beyond the original
 *   single-file assumption. Acute/severe threshold (pain >= 7) left
 *   unchanged — not part of this decision. Note: this leaves a minor
 *   boundary edge case at exactly pain == 7, where checkin.js still
 *   labels it "Moderate" (level <= 7) but this file now treats it as
 *   acute (pain >= 7) — flagged, not fixed, out of this session's
 *   decided scope.
 *
 * v1.2 — Full conditions list from spec (Doc 06b)
 *   - 16 new conditions added (hamstring, glutes, calves, chest-pecs,
 *     biceps-triceps, abdominals, it-band, achilles, shin-splints,
 *     sciatica, plantar-fasciitis, fibromyalgia, hypermobility,
 *     osteoporosis, pelvic-floor, cardiovascular-condition)
 *   - Phase-aware condition variants:
 *       hamstring-acute      used as contraindication in exercises
 *       hamstring-subacute   used as contraindication in exercises
 *       achilles-acute       used as contraindication in exercises
 *       achilles-subacute    used as contraindication in exercises
 *       knee-acute           used as contraindication in exercises
 *       lower-back-acute     used as contraindication in exercises
 *       shoulder-acute       used as contraindication in exercises
 *       ankle-foot-acute     used as contraindication in exercises
 *       wrist-elbow-acute    used as contraindication in exercises
 *       hip-acute            used as contraindication in exercises
 *       shin-splints-acute   used as contraindication in exercises
 *       sciatica-acute       used as contraindication in exercises
 *     These are derived from the base condition + today's pain score.
 *     They are never shown to users — only used internally by the filter.
 *
 * PHASE MAPPING
 *   pain 1–3 → base ID only (e.g. 'hamstring')
 *   pain 4–6 → base + subacute variant (e.g. 'hamstring', 'hamstring-subacute')
 *   pain 7+  → base + acute variant (e.g. 'hamstring', 'hamstring-acute')
 *
 * The workout generator calls getActiveConditionIds(conditions, painScores)
 * to convert user conditions + today's pain into the expanded ID set
 * that exercise contraindications reference.
 */
import { growthNote } from "./age-version.js";

// ─────────────────────────────────────────────────────────────
// CONDITIONS SHOWN TO USERS IN ONBOARDING / SETTINGS
// ─────────────────────────────────────────────────────────────

/**
 * CHECKIN-2a. What a person can add to their check-in mid-programme.
 *
 * Derived from `zone` rather than hand-listed, so the picker cannot drift
 * out of step with the catalogue as it grows. Everything musculoskeletal
 * qualifies; `systemic` does not, because "something else sore today" is
 * the wrong frame for anxiety, menopause or fibromyalgia -- those are not
 * things that flare on a Tuesday and settle by Friday, and offering them
 * here would invite somebody to declare a long-term condition through a
 * door meant for a tweaked shoulder.
 *
 * PELVIC FLOOR IS THE EXPLICIT EXCEPTION (Graeme's call, 29 Aug). It sits
 * in `systemic` in the catalogue but it is a genuinely reportable area
 * that can be sore on a given day, and excluding it would be a silence
 * that reads as squeamishness. It carries no special wording -- it is
 * listed in the same neutral form as every other entry, which is the
 * whole point.
 *
 * `other` and the severity pseudo-entries are excluded: an id that
 * resolves to no real body area produces a slider that saves and silently
 * never fires a caution.
 */
export const SORE_AREA_PICKER_EXCEPTIONS = [];   // P0: pelvic floor retired

export function soreAreaOptions(alreadyActive = []) {
  const taken = new Set(alreadyActive);
  return CONDITIONS
    .filter(c => c.zone !== "systemic" || SORE_AREA_PICKER_EXCEPTIONS.includes(c.id))
    .filter(c => c.id !== "other")
    .filter(c => !taken.has(c.id))
    .map(c => ({ id: c.id, name: c.name, icon: c.icon }));
}

export const CONDITIONS = [

  // MUSCULOSKELETAL — LOWER BODY
  { id: 'hamstring',        name: 'Hamstring',              icon: '🦵', area: 'lower',    hasPhase: true, zone: 'lower-limb' },
  { id: 'knee',             name: 'Knee',                   icon: '🦵', area: 'lower',    hasPhase: true, zone: 'lower-limb' },
  { id: 'hip',              name: 'Hip',                    icon: '🦴', area: 'lower',    hasPhase: true, zone: 'lower-limb' },
  { id: 'ankle-foot',       name: 'Ankle / Foot',           icon: '🦶', area: 'lower',    hasPhase: true, zone: 'lower-limb' },
  { id: 'glutes',           name: 'Glutes / Buttocks',      icon: '🍑', area: 'lower',    hasPhase: true, zone: 'lower-limb' },
  { id: 'calves',           name: 'Calves / Lower Leg',     icon: '🦵', area: 'lower',    hasPhase: false, zone: 'lower-limb' },
  { id: 'achilles',         name: 'Back of the Ankle',      icon: '🦶', area: 'lower',    hasPhase: true, zone: 'lower-limb' },
  { id: 'shin-splints',     name: 'Front of the Lower Leg', icon: '🦵', area: 'lower',    hasPhase: true, zone: 'lower-limb' },
  { id: 'it-band',          name: 'Outside of the Thigh / Knee', icon: '🦵', area: 'lower',    hasPhase: false, zone: 'lower-limb' },
  { id: 'plantar-fasciitis',name: 'Heel / Arch of the Foot', icon: '🦶', area: 'lower',    hasPhase: false, zone: 'lower-limb' },
  { id: 'sciatica',         name: 'Lower Back and Back of the Leg', icon: '⚡', area: 'lower',    hasPhase: true, zone: 'spine' },

  // MUSCULOSKELETAL — BACK
  { id: 'lower-back',       name: 'Lower Back',             icon: '🔙', area: 'back',     hasPhase: true, zone: 'spine' },
  { id: 'upper-back',       name: 'Upper Back / Neck',      icon: '🔙', area: 'back',     hasPhase: true, zone: 'spine' },

  // MUSCULOSKELETAL — UPPER BODY
  { id: 'shoulder',         name: 'Shoulder',               icon: '💪', area: 'upper',    hasPhase: true, zone: 'upper-limb' },
  { id: 'wrist-elbow',      name: 'Wrist / Elbow',          icon: '✋', area: 'upper',    hasPhase: true, zone: 'upper-limb' },
  { id: 'chest-pecs',       name: 'Chest / Pecs',           icon: '💪', area: 'upper',    hasPhase: false, zone: 'upper-limb' },
  { id: 'biceps-triceps',   name: 'Biceps / Triceps',       icon: '💪', area: 'upper',    hasPhase: false, zone: 'upper-limb' },
  { id: 'abdominals',       name: 'Abdominals / Core',      icon: '🫁', area: 'upper',    hasPhase: false, zone: 'spine' },

  // GENERAL HEALTH
  // CR-1, 06 Sep 2026. `chronic-fatigue` was ONE id covering TWO
  // populations, and a single decision was wrong for one of them.
  // Split on the physiotherapist's steer of 06 Sep: persistent tiredness
  // and ME/CFS are not the same thing, and long covid belongs with the
  // second group, not the first.
  //
  // WHY THE SPLIT IS THE SAFE DIRECTION. Move's central mechanic is
  // adapting today's session to how you feel today. For ME/CFS and long
  // covid that mechanic is the hazard, not the feature -- post-exertional
  // malaise is not load intolerance, and a session that feels fine can
  // cost days. `me-cfs` and `long-covid` therefore route to an exclusion,
  // not to a gentler session. `persistent-fatigue` keeps the adaptive
  // model, which it is well suited to.
  //
  // NOT a screening tool. The app does not decide which of these a person
  // has and must never try to. It offers three honest labels and takes
  // the answer at face value.
  { id: 'persistent-fatigue', name: 'Ongoing tiredness or low energy', icon: '😴', area: 'general', hasPhase: false, zone: 'systemic' },
  { id: 'anxiety',          name: 'Stress', icon: '😰', area: 'general', hasPhase: false, zone: 'systemic' },

  // HORMONAL -- PT-3, 01 Oct 2026. Perimenopause and Menopause removed:
  // everyday states, not sore areas (W3-4), and nothing planned around
  // them. A stored one is dropped on load (store.js _dropRetired).

  // CATCH-ALL
];

// ─────────────────────────────────────────────────────────────
// P0 (29 Sep 2026): the ME/CFS and long covid exclusion is gone with
// the conditions. The app no longer asks about medical conditions at
// all; the scope statement (data/scope-statement.js) tells everybody to
// speak to a professional instead. These stay as no-ops so a stored id
// from an older install can never reach a session builder as a rule.
// W4-10, 02 Oct 2026. Everyday states: listed in getting started, but not
// sore areas. Nothing a session builder reads plans around them; the
// check-in's energy is what makes a day gentler. They are said apart from
// the sore areas everywhere (getting started, Settings, the Plan's arcs).
export const EVERYDAY_STATES = new Set(['persistent-fatigue', 'anxiety', 'perimenopause', 'menopause']);
export const isEveryday = id => EVERYDAY_STATES.has(id);
export const bodyAreasOf = (ids = []) => (ids || []).filter(id => !EVERYDAY_STATES.has(id));
export const everydayOf  = (ids = []) => (ids || []).filter(id => EVERYDAY_STATES.has(id));

export const EXCLUDED_CONDITIONS = new Set();
export function hasExcludedCondition() { return false; }
export function getExcludedConditions() { return []; }

// ─────────────────────────────────────────────────────────────
// PHASE-AWARE VARIANTS
//
// Conditions that have phase-aware exercise contraindications
// get expanded based on the user's reported pain score today.
//
// W4-9 (02 Oct 2026): from the one classifier below.
// below 3   → no answer. Only the base ID.
// 3 to 6    → subacute: "A little" (4) and "Quite sore" (6). Base + subacute.
// 7 to 10   → acute: "Bad" (8). Base + acute.
//
// Exercises list these variants in their contraindications[] array.
// e.g. Nordic curl: contraindications: ['hamstring-acute', 'hamstring-subacute']
//      Running: contraindications: ['hamstring-acute']
// ─────────────────────────────────────────────────────────────

// W4-9. PHASE_AWARE_CONDITIONS removed: every sore area is tagged now, so
// "A little" means the same at every door (getActiveConditionIds below).

/**
 * Convert user conditions + today's pain scores into the full set
 * of condition IDs that exercise contraindications can reference.
 *
 * @param {string[]} conditionIds  — from store.get('conditions')
 * @param {Object}   painScores    — { 'hamstring': 6, 'knee': 2, ... }
 *                                    from today's check-in
 * @returns {string[]} expanded set of condition IDs
 *
 * Example:
 *   conditionIds = ['hamstring', 'knee']
 *   painScores   = { hamstring: 8, knee: 2 }
 *   → returns ['hamstring', 'hamstring-acute', 'knee']
 */

/**
 * Get the severity status of each body zone for today's check-in.
 * Used by today.js to show severe-zone coach messaging.
 *
 * Returns an object: { 'lower-limb': 'severe'|'moderate'|'mild'|null, ... }
 * Zone is 'severe' if any condition in it has pain >= 7
 * Zone is 'moderate' if any condition has pain 6 (matches checkin.js's
 *   Moderate boundary, level > 5 — see 04 Aug 2026 v1.3 changelog)
 * Zone is 'mild' if any condition has pain 1-5
 * Zone is null if no conditions in it
 *
 * Special: if BOTH lower-limb AND spine are severe → returns combinedSevere: true
 *
 * @param {string[]} conditionIds  — user's conditions
 * @param {Object}   painScores    — { conditionId: 0-10 }
 * @returns {Object} zoneStatus
 */
// ── W4-9. How sore is sore: the one classifier. ──────────────────────────
/** The check-in's three answers. checkin.js and know-what.js offer these. */
export const SORE_LEVELS = Object.freeze([
  Object.freeze({ id: 'a-little',   label: 'A little',   value: 4 }),
  Object.freeze({ id: 'quite-sore', label: 'Quite sore', value: 6 }),
  Object.freeze({ id: 'bad',        label: 'Bad',        value: 8 }),
]);
/** The lines, as numbers, here and nowhere else. */
export const SORE_FROM  = 3;   // below this a score is no answer (getPainBand's "None")
export const QUITE_FROM = 6;   // "Quite sore"
export const ACUTE_FROM = 7;   // acute-safe variants (protective; 04 Aug decision)
export const BAD_FROM   = 8;   // "Bad": no training session, the gentle choice (17 Aug decision)

export const isSore = score => (score ?? 0) >= SORE_FROM;
export const isAcute = score => (score ?? 0) >= ACUTE_FROM;
export const isBad = score => (score ?? 0) >= BAD_FROM;
/** 'a-little' | 'quite-sore' | 'bad' | null */
export function soreLevel(score) {
  if (!isSore(score)) return null;
  if (isBad(score)) return 'bad';
  return (score >= QUITE_FROM) ? 'quite-sore' : 'a-little';
}
/** "A little" | "Quite sore" | "Bad" | null — the person's own word. */
export const soreWord = score => (SORE_LEVELS.find(l => l.id === soreLevel(score)) || {}).label || null;

/** "lower back", "knee", "IT band": a condition's name for mid-sentence. */
export function areaWords(id) {
  const name = (getCondition(String(id).replace(/-(acute|subacute)$/, '')) || {}).name || String(id).replace(/-/g, ' ');
  return name.split(' ').map(w => (w.length > 1 && w === w.toUpperCase()) ? w : w.toLowerCase()).join(' ');
}

/**
 * The one sentence a door says about an area sore today (below Bad):
 * the person's own word, and what that changed, named.
 * leftOutNames: the moves left out for it today (from the library), or [].
 */
export function soreLine(id, score, leftOutNames = [], { planNames = [] } = {}) {
  const word = (soreWord(score) || 'A little').toLowerCase();
  const sore = word === 'a little' ? 'a little sore' : word;
  const area = areaWords(id);
  const n = leftOutNames.length;
  const left = n > 3
    ? `${n} movements that could make it worse are left out today; skip anything else that hurts it.`
    : n
      ? `${_joinList(leftOutNames)} ${n === 1 ? 'is' : 'are'} left out today; skip anything else that hurts it.`
      : `Nothing is left out for it today, so skip anything that hurts it.`;
  // W5-14. A move left out that could be taken for one in the plan
  // ("Spine Twist is left out" above "Supine Spinal Twist") is told apart.
  const _words = n => String(n).toLowerCase().split(/[^a-z]+/).filter(w => w.length >= 4);
  const alike = n <= 3 ? planNames.filter(p => leftOutNames.some(l => _words(l).some(w => _words(p).includes(w)))) : [];
  const apart = alike.length ? ` ${_joinList(alike)} ${alike.length === 1 ? 'is a different move' : 'are different moves'}, in your plan.` : '';
  // P-41 S2 rule 3: in the 16-17 version, knee and heel pain that keeps
  // coming back is worth showing a GP or physio (growthNote; '' otherwise).
  const growth = growthNote(id);
  return `You said your ${area} is ${sore} today. ${left}${apart}${growth ? ` ${growth}` : ''}`;
}
function _joinList(a) { return a.length < 2 ? (a[0] || '') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`; }

export function getZoneStatus(conditionIds = [], painScores = {}) {
  const zoneMax = {};

  for (const id of conditionIds) {
    const cond = CONDITIONS.find(c => c.id === id);
    if (!cond) continue;
    const zone = cond.zone || 'systemic';
    const pain = painScores[id] ?? 0;
    if (pain === 0) continue;

    const severity = isAcute(pain) ? 'severe' : pain >= QUITE_FROM ? 'moderate' : 'mild';
    const order = { severe: 3, moderate: 2, mild: 1 };

    if (!zoneMax[zone] || order[severity] > order[zoneMax[zone]]) {
      zoneMax[zone] = severity;
    }
  }

  // Flag the combined-severe case — both lower-limb and spine severe → rest day
  const combinedSevere =
    zoneMax['lower-limb'] === 'severe' && zoneMax['spine'] === 'severe';

  return { ...zoneMax, combinedSevere };
}

export function getActiveConditionIds(conditionIds = [], painScores = {}) {
  // W4-9. Every door's tags, from the one classifier: an area sore today
  // below the acute line is "-subacute"; from the acute line, "-acute".
  const active = new Set(conditionIds);
  for (const id of conditionIds) {
    const pain = painScores[id] ?? 0;
    if (isAcute(pain))     active.add(`${id}-acute`);
    else if (isSore(pain)) active.add(`${id}-subacute`);
    // S3. Quite sore (not yet Bad): the rule below leaves out the harder of
    // the moves marked for Bad.
    if (soreLevel(pain) === 'quite-sore') active.add(`${id}-quite`);
  }
  return [...active];
}

// ─────────────────────────────────────────────────────────────
// CAUTION TIER — conditions that allow exercise with modification
//
// These are used by the 3-tier filter in index.js.
// Any condition ID (including phase variants) not in AVOID_CONDITIONS
// but listed here triggers caution mode: exercise is shown but
// deprioritised and a modification note is surfaced.
// ─────────────────────────────────────────────────────────────

/**
 * S3 SAFE-QUITESORE (13 Dec). True when an area is Quite sore today and this
 * move is marked to avoid for that area when Bad AND is one of: impact; an
 * external load; difficulty 4 or more; energy 7 or more. Landing forces and
 * loads are the hardest things to scale down mid-set, and harder moves leave
 * least room to ease off. Gentle, bodyweight moves stay (staying active with
 * pain kept acceptable usually helps more than resting the area completely:
 * NICE NG59; Dubois and Esculier 2020).
 */
export const QUITE_LOAD_KIT = /^(dumbbells?|kettlebells?|barbell|barbell-pad|medicine-ball|sandbag|landmine|sled|weighted-vest|ankle-weights|cable-machine|ab-wheel|[a-z-]+-machine)$/;
export function quiteSoreLeavesOut(exercise, activeConditions) {
  const active = activeConditions instanceof Set ? [...activeConditions] : (activeConditions || []);
  const quite = active.filter(c => typeof c === 'string' && c.endsWith('-quite')).map(c => c.slice(0, -6));
  if (!quite.length || !exercise) return false;
  const avoid = exercise.avoid || exercise.contraindications || [];
  if (!quite.some(a => avoid.includes(`${a}-acute`))) return false;
  const kit = exercise.equipment || [];
  return exercise.impact === true || kit.some(k => QUITE_LOAD_KIT.test(k))
    || (exercise.difficultyLevel || 0) >= 4 || (exercise.energyRequired || 0) >= 7;
}

/**
 * Returns whether an exercise should be fully blocked (avoid)
 * or shown with caution, given the user's active condition IDs.
 *
 * Used by filterByConditions() in exercises/index.js.
 *
 * @param {Object}   exercise        — exercise object from the database
 * @param {string[]} activeConditions — from getActiveConditionIds()
 * @returns {'avoid' | 'caution' | 'safe'}
 */
export function getExerciseSafetyTier(exercise, activeConditions) {
  if (!activeConditions || activeConditions.length === 0) return 'safe';

  // ── HYPER-1, 16 Aug 2026. ─────────────────────────────────────────
  //
  // SOURCE: AI-generated clinical review, cross-checked across several
  // models. NOT a named physiotherapist. Human review before public
  // launch. Quoted as written:
  //
  //   "Hypermobility/EDS: Focus on active control, proprioception, and
  //    closed-chain stability, strictly avoiding end-range passive
  //    stretching."
  //
  // The rule is kept despite the unverified source because the direction
  // of its error is safe: it withholds 30 stretches from one group and
  // leaves 521 exercises available. A wrong exclusion costs somebody
  // some stretching. A wrong inclusion costs somebody a joint.
  //
  // Implemented as a RULE rather than as a tag on individual entries,
  // for two reasons. One entry-by-entry pass would be thirty separate
  // clinical claims made by me; this is one claim, made by the
  // reviewer, applied consistently. And a rule cannot drift as the
  // library grows -- a stretch added next month is covered on the day
  // it is added, where a hand-tagged list silently stops being true.
  //
  // WHY THIS EXISTED AS A GAP AT ALL. Before today, `hypermobility`
  // appeared in the avoid/caution list of exactly ZERO of the 551
  // exercises, so every exercise in the library returned 'safe' for it.
  // The condition was collected at onboarding, it triggered the
  // exercise-clearance question, and then it changed nothing. Same for
  // chronic-fatigue, fibromyalgia and osteoporosis -- see the rehab
  // front door blueprint §10; those three are NOT fixed here, because
  // the reviewer gave specific guidance only for this one and inventing
  // the rest would be worse than leaving them open.
  //
  // THE PROXY, STATED HONESTLY. `movementPattern: 'stretch'` is not the
  // same claim as "end-range passive stretching" -- some stretches are
  // mid-range. It is the closest thing the data can express today, and
  // it errs toward excluding a safe exercise rather than serving an
  // unsafe one, which is the right direction for the error. Sharpening
  // it needs a field the library does not have.

  const avoid   = exercise.avoid   || exercise.contraindications || [];
  const caution = exercise.caution || [];

  // Hard block: any active condition matches the avoid list
  if (avoid.some(c => activeConditions.includes(c))) return 'avoid';
  // S3. Quite sore: the harder of the moves marked for Bad.
  if (quiteSoreLeavesOut(exercise, activeConditions)) return 'avoid';

  // Soft block: any active condition matches the caution list
  if (caution.some(c => activeConditions.includes(c))) return 'caution';

  return 'safe';
}

// ─────────────────────────────────────────────────────────────
// LOOKUP HELPERS
// ─────────────────────────────────────────────────────────────

/**
 * Get a condition definition by ID (base IDs only — not phase variants)
 */
export function getCondition(id) {
  return CONDITIONS.find(c => c.id === id);
}

/**
 * Get display name for a condition ID
 * Handles phase variant IDs gracefully (strips suffix)
 */
export function getConditionName(id) {
  // Strip phase suffix if present
  const baseId = id.replace(/-(acute|subacute)$/, '');
  const condition = getCondition(baseId);
  if (!condition) return id;

  // Add phase suffix to display name when relevant
  if (id.endsWith('-acute'))    return `${condition.name} (acute)`;
  if (id.endsWith('-subacute')) return `${condition.name} (subacute)`;
  return condition.name;
}

/**
 * Get all conditions for a given area
 * Used by body-map UI to group conditions
 */
export function getConditionsByArea(area) {
  return CONDITIONS.filter(c => c.area === area);
}

/**
 * Canonical pain-severity band + label, for DISPLAY purposes only
 * (check-in slider live-label, coach acknowledgment messaging).
 *
 * Deliberately a separate, 4-tier system from getActiveConditionIds()/
 * getZoneStatus() above, which is a 2-tier system (subacute/acute) for
 * exercise-contraindication filtering — a different purpose, coarser on
 * purpose. The two systems are NOT required to align at every boundary:
 * pain 7 displays as "Moderate" here but already gets acute-level
 * exercise caution above (pain >= 7) — that's a deliberate, previously
 * signed-off decision (04 Aug 2026, Home Nav Phase A), not a bug. Flag
 * to Graeme if this should ever be unified; not touched here.
 *
 * Bands match what checkin.js's and checkin-mini.js's chip UIs already
 * used before this file existed: none 0-2, mild 3-5, moderate 6-7,
 * severe 8-10.
 *
 * @param {number} score — 0-10
 * @returns {{ id: string, label: string }}
 */
export function getPainBand(score) {
  const s = score ?? 0;
  if (s <= 2) return { id: 'none',     label: 'None' };
  if (s <= 5) return { id: 'mild',     label: 'Mild' };
  if (s <= 7) return { id: 'moderate', label: 'Moderate' };
  return       { id: 'severe',   label: 'Severe' };
}
