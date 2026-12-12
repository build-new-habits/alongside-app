/**
 * js/data/recovery-days.js
 * 12 Dec 2026 v1
 *
 * P-9d GYM RECOVERY DAYS (ready-made draft, project knowledge
 * claude/alongside_content_ready-made-sessions_19nov2026_v1.md section 6;
 * Graeme, 24 Nov: in Move to feel better; 12 Dec: "Let's fill in the gaps
 * now"). For people who go to the gym most days and want a gentle day:
 * "rest days that are things like swimming, hydro pool, sauna, steam
 * room, or just go for stretching … in the gym."
 *
 * Three ready-mades, Easy only, reached from Move to feel better's
 * A recovery day row (views/path.js). The sauna and steam room are logged,
 * not guided (Log what I did): there is nothing to coach, and heat carries
 * its own safety advice. Every movement is a library entry or an approved
 * Stretch routine. The Plan only. tools/verify-recovery-days.mjs.
 */
import { ROUTINES } from "./stretch-routines.js";

export const RECOVERY_ROW = Object.freeze({ t: "A recovery day", d: "Easy movement for a day off from training: a stretch, a swim or the pool." });
export const RECOVERY_LINE = "Keep it easy: you should be able to chat the whole time. The sauna and steam room can go in Log what I did.";

const routine = id => (ROUTINES.find(r => r.id === id)?.steps || []).map(s => ({ ...s }));

const R = (o) => {
  const steps = o.steps.map(s => ({ ...s }));
  return Object.freeze({ door: "feel", place: "gym", effort: "easy", style: "gentle", ...o, steps, minutes: steps.reduce((n, s) => n + s.mins, 0) });
};

export const RECOVERY_DAYS = Object.freeze([
  R({ id: "r1", name: "Stretch in the gym", line: "A few easy minutes on the bike, then a long stretch.", position: "floor",
      steps: [{ id: "bike-easy-spin-warmup", mins: 5, note: "Easy" }, ...routine("wb4")] }),
  R({ id: "r2", name: "Easy swim", line: "An easy swim, as far as feels easy, then a stretch on dry land.", position: "standing",
      steps: [{ id: "swim-easy-400", mins: 15, note: "Or as far as feels easy" }, ...routine("l1")] }),
  R({ id: "r3", name: "Pool or hydro pool", line: "Walking in the water, then a stretch on dry land.", position: "standing",
      support: "Stay near the side. In a hydro pool, if you feel dizzy or too warm, get out slowly and have a drink of water.",
      steps: [{ id: "water-walking", mins: 20 }, ...routine("l1")] }),
]);

export const recoveryById = id => RECOVERY_DAYS.find(r => r.id === id) || null;
