/**
 * js/data/arc-suggest.js
 * 18 Dec 2026 v1
 *
 * N13 PHYSIO-ARC (spec BNH-Files Product/alongside_physio_arc_spec_17dec2026_v1.md;
 * Graeme, 18 Dec: yes; a fresh arc from week 1; Your arc off by default in
 * the link; say who suggested it). A physio or trainer's suggested arc, from
 * the link they send back (data/plan-link.js v4 `arc`), checked against the
 * app's own aims, and taken only when the person says so.
 *
 *   suggestionFrom(linkArc)  -> { aimId, aim, strands, marker, by } or null:
 *                              null when the aim isn't the app's, none of its
 *                              strands belong to it, it is adults only in a
 *                              young version, or it is the arc they already have.
 *   takeSuggestion(s, now)   -> writes the arc: a fresh arc (week 1),
 *                              provenance "assigned", suggestedBy (Schema v1.152).
 *   arcOut(arc)              -> the arc for an out link ({ a, s, m }), or null.
 */
import { store } from "../store.js";
import { aimById, STRANDS } from "./aims.js";
import { isYoung } from "./age-version.js";

const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

export function suggestionFrom(linkArc, current = store.get("arc") || {}) {
  if (!linkArc || typeof linkArc !== "object") return null;
  const aim = aimById(linkArc.a);
  if (!aim || (aim.adultOnly && isYoung())) return null;
  const strands = (Array.isArray(linkArc.s) ? linkArc.s : []).filter(id => aim.strands.includes(id) && STRANDS[id]).slice(0, 3);
  if (!strands.length) return null;
  const marker = typeof linkArc.m === "string" ? linkArc.m.slice(0, 120) : "";
  const by = typeof linkArc.b === "string" ? linkArc.b.trim().slice(0, 40) : "";
  if (current.active && current.aimId === aim.id && same(current.strands || [], strands) && (current.marker || "") === marker) return null;
  return { aimId: aim.id, aim, strands, marker, by };
}

/** Take it: a fresh arc from the suggestion, as the arc's own Start does with a fresh arc. */
export function takeSuggestion(s, now = new Date()) {
  const today = now.toISOString().split("T")[0];
  const arc = store.get("arc") || {};
  const next = {
    ...arc,
    aimId: s.aimId, strands: s.strands.slice(), marker: s.marker || "",
    active: true, provenance: "assigned", acceptedAt: today, startedAt: today,
    zonesWorked: arc.zonesWorked || {},
  };
  if (s.by) next.suggestedBy = s.by; else delete next.suggestedBy;
  store.set("arc", next);
}

/** The person's arc for an out link, when they switch Your arc on. */
export function arcOut(arc = store.get("arc") || {}) {
  if (!arc.active || !arc.aimId || !Array.isArray(arc.strands) || !arc.strands.length) return null;
  return { a: arc.aimId, s: arc.strands.slice(0, 3), ...(arc.marker ? { m: String(arc.marker).slice(0, 120) } : {}) };
}

/** "Suggested by Sam, on 18 December" or "Suggested by your physio or trainer, on …", or "". */
export function suggestedLine(arc = store.get("arc") || {}) {
  if (arc.provenance !== "assigned") return "";
  const when = arc.acceptedAt ? new Date(`${arc.acceptedAt}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long" }) : "";
  return `Suggested by ${arc.suggestedBy || "your physio or trainer"}${when ? `, on ${when}` : ""}.`;
}
