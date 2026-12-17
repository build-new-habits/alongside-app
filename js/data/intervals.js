/**
 * js/data/intervals.js
 * 17 Dec 2026 v1
 *
 * N10 INTERVALS (N9 Q4; Graeme, 17 Dec: "A - I think so"). A timed exercise
 * in My exercises can be played as intervals: "30s hard, 60s easy, repeat"
 * over Session A's 8-minute finisher. The player counts each part with the
 * same true-time clock as everything else (session-clock.js), says which part
 * it is, and sounds at each change.
 *
 * Stored on the exercise as `intervals` (Schema v1.149): 2 to 4 parts, each
 * { secs, word }, repeated until the exercise's time is up. A timing only, so
 * it is not a health answer and is kept with or without the yes to health
 * answers (the note it came from may not be). Anything the reader is not sure
 * of is not read: it stays a note, as before.
 *
 * No imports: store.js uses sanitizeIntervals on load.
 */

/** The words a part may have, and how the player says each. */
export const INTERVAL_WORDS = {
  hard: "Hard", easy: "Easy", fast: "Fast", slow: "Slow", sprint: "Sprint",
  recover: "Recover", recovery: "Recover", rest: "Rest", work: "Work",
  steady: "Steady", brisk: "Brisk", push: "Push",
};
const MIN_SECS = 5, MAX_SECS = 600;

/** A stored value, cleaned: 2 to 4 parts of { secs (5 to 600), word }, else null. */
export function sanitizeIntervals(v) {
  if (!Array.isArray(v) || v.length < 2 || v.length > 4) return null;
  const parts = v.map(p => (p && typeof p === "object" && Number.isInteger(p.secs) && p.secs >= MIN_SECS && p.secs <= MAX_SECS && Object.prototype.hasOwnProperty.call(INTERVAL_WORDS, p.word)) ? { secs: p.secs, word: p.word } : null);
  return parts.every(Boolean) ? parts : null;
}

const PART = /(\d{1,3})\s*(s|secs?|seconds?|m|mins?|minutes?)\s+(hard|easy|fast|slow|sprint|recovery|recover|rest|work|steady|brisk|push)\b/gi;

/**
 * Intervals in a note, or null. Read only when sure: two to four parts, each
 * a time and one of the words, at least two different words, and the note
 * says they repeat ("repeat", "x 6", "rounds", "intervals", "alternate").
 */
export function readIntervals(text) {
  if (typeof text !== "string" || text.length > 300) return null;
  const parts = [];
  for (const m of text.matchAll(PART)) {
    const n = Number(m[1]), unit = m[2].toLowerCase();
    const secs = unit.startsWith("m") ? n * 60 : n;
    parts.push({ secs, word: m[3].toLowerCase() === "recovery" ? "recover" : m[3].toLowerCase() });
  }
  if (parts.length < 2 || parts.length > 4) return null;
  if (new Set(parts.map(p => p.word)).size < 2) return null;
  if (!/\b(repeat|repeated|rounds?|intervals?|alternate|alternating)\b|\b(x|×)\s*\d/i.test(text)) return null;
  return sanitizeIntervals(parts);
}

/** An exercise's intervals: the stored ones, else read from its note. */
export const intervalsFor = ex => (ex && (sanitizeIntervals(ex.intervals) || readIntervals(ex.notes))) || null;

/** Where the count is: { index, word, left } at `elapsed` seconds into the exercise. */
export function intervalAt(parts, elapsed) {
  const cycle = parts.reduce((a, p) => a + p.secs, 0);
  let t = Math.max(0, Math.floor(elapsed)) % cycle;
  for (let i = 0; i < parts.length; i++) {
    if (t < parts[i].secs) return { index: i, word: parts[i].word, left: parts[i].secs - t };
    t -= parts[i].secs;
  }
  return { index: 0, word: parts[0].word, left: parts[0].secs };
}

/** The plan in words: "30 seconds hard, then 60 seconds easy, over and over." */
export function intervalsLine(parts) {
  const say = s => s % 60 === 0 ? `${s / 60} minute${s === 60 ? "" : "s"}` : `${s} seconds`;
  const bits = parts.map(p => `${say(p.secs)} ${INTERVAL_WORDS[p.word].toLowerCase()}`);
  return `${bits.slice(0, -1).join(", ")}, then ${bits[bits.length - 1]}, over and over.`;
}
