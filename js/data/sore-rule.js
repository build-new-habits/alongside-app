/**
 * js/data/sore-rule.js
 * 17 Dec 2026 v2
 * v2 - N9 Q6 (Graeme, 17 Dec: "Agreed"). On a Quite sore day an exercise marked
 *   for that area when Bad is named too, softly (soft: true): the player says
 *   go by how it feels; nothing is hidden or blocked. A move marked for the
 *   area's level today is named as before. Each hit carries that level.
 * 15 Nov 2026 v1
 *
 * P-31 (review, 15 Nov). The one rule for "this exercise works a sore area
 * today", shared by the My exercises player (prescribed-session.js, which
 * warns before the exercise and lets the person choose) and Home's Little
 * and often (little-and-often.js, which says "Works your ..." on the row).
 * It was the player's own _checkContraindication(); one copy means Home and
 * the player can never disagree.
 *
 * For an exercise linked to the shared library (exerciseId), compares its
 * contraindications with today's active sore areas (getActiveConditionIds).
 * Manually added exercises have no library record, so nothing to check.
 * It never hides or blocks anything: it only names the area.
 */

import { store } from "../store.js";
import { getActiveConditionIds, getConditionName, soreLevel } from "./conditions.js";
import { EXERCISES } from "./exercises/index.js";

const byId = new Map(EXERCISES.map(e => [e.id, e]));

/** { conditionName } when this exercise works an area that is sore today, else null. */
export function soreConditionFor(ex) {
  if (!ex || !ex.exerciseId) return null;
  const full = byId.get(ex.exerciseId);
  if (!full || !full.contraindications?.length) return null;
  const conds = store.get("conditions") || [], scores = store.get("conditionPainScores") || {};
  const activeIds = getActiveConditionIds(conds, scores);
  const base = c => c.replace(/-acute$|-subacute$/, "");
  const levelOf = c => soreLevel(scores[base(c)]) || "a-little";
  const hit = full.contraindications.find(c => activeIds.includes(c));
  if (hit) return { conditionName: getConditionName(base(hit)), level: levelOf(hit) };
  // v2, N9 Q6. Quite sore: the moves marked for Bad, named softly.
  const quite = full.contraindications.find(c => /-acute$/.test(c) && conds.includes(base(c)) && soreLevel(scores[base(c)]) === "quite-sore");
  if (quite) return { conditionName: getConditionName(base(quite)), level: "quite-sore", soft: true };
  return null;
}
