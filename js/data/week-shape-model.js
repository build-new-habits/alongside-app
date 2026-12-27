/**
 * js/data/week-shape-model.js
 * 27 Dec 2026 v11
 *
 * v11 - MANY-A-DAY (Graeme, 27 Dec: "I should be able to hold multiple
 *   sessions in a day ... a morning stretch or physio exercises ... then a
 *   lunchtime mindful walk, then a gym session in one day"). Schema v1.153.
 *   sessions: { [day]: [templateId, ...] }, in the person's order, two to
 *   MAX_A_DAY; absent for a day with one. days[d] stays what it was: the
 *   day's plan, and of several the one the day is mostly for (mainOf: a
 *   session before a list, a list before a walk; then the one on fewest
 *   days, so Gym A rather than a daily list). lists (v10) is read and
 *   turned into sessions, and no longer written. walk: a day plan may be a
 *   walk (WALKS), opened as that walk. sessionsOf(), setSessions(),
 *   daysOf(), dropUnused(), nameOf(): every reader and writer uses these.
 *   daysIn(): the days a phrase names ("every day", "Tue and Thu").
 *
 * 17 Dec 2026 v10
 *
 * v10 - N11 DAY-PLUS-LIST (N9 Q5; Graeme, 17 Dec: "A"). A week may carry
 *   `lists`: for a day, one list of My exercises to do as well as what the
 *   day is (Monday: Session A, and Daily Hips and Back). A group name of 1 to
 *   40 characters per day key; anything else is dropped (Schema v1.150).
 *
 * 12 Dec 2026 v9
 *
 * v9 - P-9d WEEK ROTATIONS (ready-made draft section 3; Graeme, 24 Nov: offered
 *   in Your week as a starting shape; 12 Dec: "Let's fill in the gaps now").
 *   Five gym weeks, by how many days you go (two, three, four, five, every
 *   day), each a ready-made week like the others (group: "gym"): upper and
 *   lower focus days that still touch the whole body, never the same focus
 *   on two days running, a cardio and core day, and recovery days for every
 *   day. No new field: day plans as they already are (focus mix,
 *   intensity, minutes, place, extras), so no schema change.
 *
 * 26 Nov 2026 v8
 *
 * v8 - P-37 S2. sanitizeDaySetChoices() (Schema v1.142): the coach's
 *   morning and evening sets remember where and how long.
 *
 * v7 - P-37 S1. sanitizeOnHomeDays() and sanitizeOnHomeTurns() (Schema
 *   v1.141): Choose the days for a Mornings or Evenings list, and whose
 *   turn it is when lists take turns.
 *
 * v6 - P-31 LITTLE-AND-OFTEN and CHANGE-TODAY, schema (Schema v1.125;
 *   mock-up v5 approved by Graeme, 14 Nov: "Spec and build the code").
 *   Two new shapes, made safe here because this file has no store:
 *   sanitizeOnHome() for myExercisesOnHome (which lists from My exercises
 *   show on Home under Little and often, and when: Any time, Mornings,
 *   Evenings) and sanitizeWeekChanges() for weekChanges (this week's
 *   changes from Change today: a day playing another day's plan, a day
 *   whose plan moved, Little and often instead, Rest today, Something
 *   else). A change from an earlier week reads as none.
 *
 * v5 - P-26 ONE-BUILD-PAGE, schema first (Schema v1.121). A day plan may be
 *   one of the person's saved sessions: saved, the saved session's id
 *   ("When's it for? Every week, on..."), played as they built it, as own
 *   is for My exercises. Kept only when it looks like a saved session's id
 *   (own_...); absent otherwise. Whether that session still exists is the
 *   reader's to check (this file has no store). mixLine() and detailLine()
 *   say what such a day is.
 *
 * v4 - P-21 TRENDS-WEEK (mock-up approved 01 Nov, Graeme: "Yes, build it";
 *   other days "Ordinary sessions"). A day plan may follow a fitness trend:
 *   trend { id, day? } where id is one of WEEK_TRENDS and day is, for
 *   zone2, "easy" or "hard", and for snack, a quality (legs, pull, middle,
 *   balance, breath). Kept only when valid; absent otherwise (Schema
 *   v1.119). weekFromTrend() fills a week from a trend's own rules: Zone 2
 *   easy days with one harder day mid-week; HILIT and Hybrid on at most two
 *   of the days picked, reformer-style on at most three, never on days side
 *   by side (the week repeats, so Sunday is beside Monday); Mix it up on one
 *   day; a week of snacks on every day, a different thing each day. The
 *   other days picked are ordinary sessions, changeable as any day is.
 *
 * v3 - P-19 TRENDS-SCHEMA (Schema v1.117). A fourth level, Hard, in the
 *   talk test's words as approved 01 Nov (Graeme: "Add Hard as a 4th
 *   level"): "You can only say a few words at a time." The three earlier
 *   levels are unchanged. The fitness-trend recipes (P-20) mark their hard
 *   days with it; anyone can choose it for a day in Your week.
 *
 * v2 - D-7 PLAN-IMPORT. A day plan may be the person's own list: own is a
 *   group of My exercises (a plan day, "Session A") or "all". That day is
 *   played as written; its mix is not used.
 *
 * D-6 WEEK-SHAPE. The shape of a person's week, as data: what each day is
 * for. No store, no DOM: store.js validates with sanitizeWeekShape() and
 * everything else reads through js/data/week-shape.js.
 *
 * Graeme, 05 Oct: "I would like to go to the gym every day this week, but I
 * don't want to do everything ... Monday upper body and some gentle trunk,
 * mostly upper ... then the coach can create whatever it does based on
 * that." And later: intensity on the day; favourites (his cable Pallof
 * press); not doing only one area all week.
 *
 * ── THE SHAPE ──────────────────────────────────────────────────────────
 *
 *   weekShape = {
 *     templates: { [id]: {
 *       id, name,                         "Upper day"
 *       mix: [{ focus, level }],          up to four; level 0 a little,
 *                                         1 some, 2 mostly
 *       intensity: "gentle"|"steady"|"moderate"|"hard",
 *       mins: 10|20|30|40|50|60,
 *       place: "home"|"gym"|"outside",
 *       extras: ["sauna", "hydro-pool", ...],   after the session, if wanted
 *       favourites: [exerciseId, ...]     in, when they fit
 *       own: groupName | "all" | null      D-7: the day is My exercises,
 *                                          played as written
 *       trend: { id, day? } | absent      P-21: the day follows a fitness
 *                                          trend (see WEEK_TRENDS)
 *     } },
 *     days: { mon..sun: templateId | "rest" | null },
 *     setAt: ISO date the week was first set,
 *     dismissed: { [gapKey]: "YYYY-MM-DD" }  a balance line left for that week
 *   }
 *
 * The week is a PATTERN, not a calendar: it repeats until changed. It
 * keeps no score. A day not done is simply not done.
 */

export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
export const DAY_NAMES = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
export const DAY_SHORT = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };

/**
 * What a day can hold. `type` is the session type the builder makes for it;
 * balance has no session type of its own, so it draws from BALANCE_IDS.
 * `group` is what the week's balance line looks at.
 */
export const FOCUSES = [
  { id: "upper",    label: "Upper body",     type: "upper",    group: "upper",   kind: "amber",  icon: "strength" },
  { id: "legs",     label: "Legs",           type: "lower",    group: "legs",    kind: "amber",  icon: "walk" },
  { id: "glutes",   label: "Glutes",         type: "glute",    group: "legs",    kind: "amber",  icon: "run" },
  { id: "full",     label: "Full body",      type: "full",     group: "full",    kind: "amber",  icon: "strength" },
  { id: "trunk",    label: "Core and trunk", type: "core",     group: "trunk",   kind: "amber",  icon: "instep" },
  { id: "balance",  label: "Balance",        type: null,       group: "balance", kind: "violet", icon: "mobility" },
  { id: "mobility", label: "Mobility",       type: "mobility", group: "stretch", kind: "violet", icon: "mobility" },
  { id: "stretch",  label: "Stretching",     type: "stretch",  group: "stretch", kind: "violet", icon: "yoga" },
  { id: "cardio",   label: "Cardio",         type: "cardio",   group: "cardio",  kind: "blue",   icon: "run" },
];
export const focusById = id => FOCUSES.find(f => f.id === id) || null;

export const LEVELS = ["A little", "Some", "Mostly"];
/** How much of the main part each level takes, relative to the others. */
export const LEVEL_WEIGHT = [1, 2, 3];

export const INTENSITIES = [
  { id: "gentle",   label: "Gentle",   line: "Easy all the way. You could chat throughout." },
  { id: "steady",   label: "Steady",   line: "Working, but you could still talk in short sentences." },
  { id: "moderate", label: "Moderate", line: "The last reps take effort: two or three left in you." },
  { id: "hard",     label: "Hard",     line: "You can only say a few words at a time." },
];
export const intensityById = id => INTENSITIES.find(i => i.id === id) || INTENSITIES[1];

export const LENGTHS = [10, 20, 30, 40, 50, 60];
export const PLACES = [
  { id: "home", label: "Home" }, { id: "gym", label: "Gym" }, { id: "outside", label: "Outside" },
];
export const EXTRAS = [
  { id: "sauna",      label: "Sauna" },
  { id: "hydro-pool", label: "Hydro pool" },
  { id: "steam-room", label: "Steam room" },
  { id: "swim",       label: "A swim" },
  { id: "walk",       label: "A walk" },
];

/**
 * Balance work for a balance focus, easiest first. Standing or floor,
 * mostly no kit; the two with kit are kept only where that kit is.
 */
export const BALANCE_IDS = [
  "balance-single-leg-hold", "single-leg-calf-raise", "standing-hip-abduction",
  "y-balance-reach", "yoga-tree-pose", "single-leg-deadlift-rehab",
  "rehab-ankle-proprioception", "step-down-eccentric", "dumbbell-single-leg-deadlift",
  "gym-balance-board-hold",
];

const MAX_MIX = 4;
const MAX_TEMPLATES = 42;   // v11: six a day, every day different
/** v11. The most sessions a day holds. */
export const MAX_A_DAY = 6;
const MAX_FAVOURITES = 6;
const NAME_MAX = 40;

const _str = (s, n) => (typeof s === "string" ? s.replace(/[<>]/g, "").trim().slice(0, n) : "");
const _id = s => (typeof s === "string" && /^[a-z0-9-]{1,40}$/.test(s) ? s : null);
/** P-26. A saved session's id, as saved-sessions.js makes them (own_<ISO time>_<4 letters>). */
const _savedId = s => (typeof s === "string" && /^own_[0-9A-Za-z:.\-]{1,40}_[a-z0-9]{1,8}$/.test(s) ? s : null);

/** v11. The walks a day can hold: walk-session.js's own types. */
export const WALKS = Object.freeze([
  { id: "mindful", label: "Mindful walk" }, { id: "gentle", label: "Gentle walk" },
  { id: "brisk", label: "Brisk walk" }, { id: "nature", label: "Nature walk" },
]);
export const walkById = id => WALKS.find(w => w.id === id) || null;

/** A template made safe: unknown values dropped, missing ones defaulted. */
export function sanitizeTemplate(t, id) {
  if (!t || typeof t !== "object") return null;
  const tid = _id(t.id) || _id(id);
  if (!tid) return null;
  const seen = new Set();
  const mix = (Array.isArray(t.mix) ? t.mix : [])
    .filter(m => m && focusById(m.focus) && !seen.has(m.focus) && seen.add(m.focus))
    .map(m => ({ focus: m.focus, level: [0, 1, 2].includes(m.level) ? m.level : 1 }))
    .slice(0, MAX_MIX);
  return {
    id: tid,
    name: _str(t.name, NAME_MAX) || "My day",
    mix: mix.length ? mix : [{ focus: "full", level: 2 }],
    intensity: INTENSITIES.some(i => i.id === t.intensity) ? t.intensity : "steady",
    mins: LENGTHS.includes(t.mins) ? t.mins : 30,
    place: PLACES.some(p => p.id === t.place) ? t.place : "gym",
    extras: (Array.isArray(t.extras) ? t.extras : []).filter((e, i, a) => EXTRAS.some(x => x.id === e) && a.indexOf(e) === i),
    favourites: (Array.isArray(t.favourites) ? t.favourites : []).filter((f, i, a) => _id(f) && a.indexOf(f) === i).slice(0, MAX_FAVOURITES),
    own: _str(t.own, NAME_MAX) || null,
    ...(cleanTrend(t.trend) ? { trend: cleanTrend(t.trend) } : {}),
    ...(_savedId(t.saved) ? { saved: t.saved } : {}),
    ...(walkById(t.walk) ? { walk: t.walk } : {}),
  };
}

// ── P-21: a day that follows a fitness trend ───────────────────────────

/** The trends a week can follow, each with its rule for the week (approved 01 Nov). */
export const WEEK_TRENDS = Object.freeze({
  zone2:    { name: "Zone 2, mostly easy",                 line: "Mostly easy, with one harder day.", most: 7 },
  hilit:    { name: "HILIT: hard work, no jumping",        line: "Two days a week at most.", most: 2 },
  hybrid:   { name: "Hybrid training",                     line: "Two days a week at most.", most: 2 },
  reformer: { name: "Reformer-style Pilates, with a band", line: "Up to three days a week.", most: 3 },
  cross:    { name: "Mix it up",                           line: "One day a week, something different from what you do most.", most: 1 },
  snack:    { name: "A week of snacks",                    line: "Ten minutes a day, a different thing each day.", most: 7 },
});
const SNACK_DAYS = ["legs", "pull", "middle", "balance", "breath"];
const SNACK_NAMES = { legs: "Snack: legs", pull: "Snack: a pull", middle: "Snack: your middle", balance: "Snack: balance", breath: "Snack: out of breath" };

/** A trend on a day plan made safe, or null. */
export function cleanTrend(tr) {
  if (!tr || typeof tr !== "object" || !Object.prototype.hasOwnProperty.call(WEEK_TRENDS, tr.id)) return null;
  if (tr.id === "zone2") return { id: "zone2", day: tr.day === "hard" ? "hard" : "easy" };
  if (tr.id === "snack") return SNACK_DAYS.includes(tr.day) ? { id: "snack", day: tr.day } : null;
  return { id: tr.id };
}

/** The day plan for one trend day. */
export function trendTemplate(id, tr, { activity = null } = {}) {
  const outside = ["walk", "run", "cycle", "swim"].includes(activity);
  const shapes = {
    zone2:    () => tr.day === "hard"
      ? ["Zone 2: the harder day", [["cardio", 2]], "hard", 30, outside ? "outside" : "gym"]
      : ["Zone 2: an easy day", [["cardio", 2]], "gentle", 30, outside ? "outside" : "gym"],
    hilit:    () => ["HILIT: hard work, no jumping", [["full", 2]], "hard", 30, "home"],
    hybrid:   () => ["Hybrid training", [["full", 2]], "hard", 40, "gym"],
    reformer: () => ["Reformer-style Pilates", [["trunk", 2]], "steady", 30, "home"],
    cross:    () => ["Mix it up", [["cardio", 2]], "gentle", 30, "gym"],
    snack:    () => [SNACK_NAMES[tr.day], [[{ legs: "legs", pull: "upper", middle: "trunk", balance: "balance", breath: "cardio" }[tr.day], 2]],
                     tr.day === "breath" ? "hard" : "steady", 10, "home"],
  };
  const [name, mix, intensity, mins, place] = shapes[tr.id]();
  return sanitizeTemplate({ id, name, mix: mix.map(([focus, level]) => ({ focus, level })), intensity, mins, place, trend: tr });
}

/** An ordinary day for the other days picked: the person's usual for Mix it up, else a whole-body session. */
function ordinaryTemplate(id, trendId, activity) {
  if (trendId === "cross") {
    const usual = {
      run: ["A run", [["cardio", 2]], "steady", 30, "outside"], walk: ["A walk", [["cardio", 2]], "steady", 30, "outside"],
      cycle: ["A ride", [["cardio", 2]], "steady", 30, "outside"], swim: ["A swim", [["cardio", 2]], "steady", 30, "outside"],
      workout: ["Strength", [["full", 2], ["trunk", 1]], "moderate", 30, "gym"], yoga: ["Yoga or Pilates", [["mobility", 2], ["trunk", 1]], "steady", 30, "home"],
    }[activity];
    if (usual) { const [name, mix, intensity, mins, place] = usual; return sanitizeTemplate({ id, name, mix: mix.map(([focus, level]) => ({ focus, level })), intensity, mins, place }); }
  }
  return sanitizeTemplate({ id, name: "Whole body", mix: [{ focus: "full", level: 2 }], intensity: "steady", mins: 30, place: trendId === "hybrid" ? "gym" : "home" });
}

/** Days side by side, the week repeating (Sunday is beside Monday). */
export function besideDays(a, b) {
  const i = DAY_KEYS.indexOf(a), j = DAY_KEYS.indexOf(b);
  const d = Math.abs(i - j);
  return d === 1 || d === 6;
}

/**
 * The days a trend takes from those picked: never side by side when it has
 * a most of three or fewer, at most its most; spread, starting from the first.
 */
export function trendDays(trendId, picked) {
  const rule = WEEK_TRENDS[trendId];
  const days = DAY_KEYS.filter(d => picked.includes(d));
  if (!rule) return [];
  if (rule.most === 1) return days.length ? [days[Math.floor((days.length - 1) / 2)]] : [];
  if (rule.most >= 7) return days;
  const out = [];
  for (const d of days) {
    if (out.length >= rule.most) break;
    if (out.some(x => besideDays(x, d))) continue;
    out.push(d);
  }
  return out;
}

/**
 * P-21. A week filled from a trend's rules, as a weekShape. activity: Zone 2's
 * activity, or Mix it up's main activity. null when no day was picked.
 */
export function weekFromTrend(trendId, picked, { activity = null } = {}, today = new Date()) {
  if (!WEEK_TRENDS[trendId] || !Array.isArray(picked) || !picked.length) return null;
  const days = Object.fromEntries(DAY_KEYS.map(d => [d, "rest"]));
  const templates = {};
  const mine = trendDays(trendId, picked);
  const sorted = DAY_KEYS.filter(d => picked.includes(d));
  if (trendId === "zone2") {
    templates["trend-easy"] = trendTemplate("trend-easy", { id: "zone2", day: "easy" }, { activity });
    const hardDay = sorted.length >= 2 ? sorted[Math.floor((sorted.length - 1) / 2)] : null;
    if (hardDay) templates["trend-hard"] = trendTemplate("trend-hard", { id: "zone2", day: "hard" }, { activity });
    for (const d of sorted) days[d] = d === hardDay ? "trend-hard" : "trend-easy";
  } else if (trendId === "snack") {
    sorted.forEach((d, i) => {
      const q = SNACK_DAYS[i % SNACK_DAYS.length];
      const id = `snack-${q}`;
      templates[id] = templates[id] || trendTemplate(id, { id: "snack", day: q });
      days[d] = id;
    });
  } else {
    templates["trend-day"] = trendTemplate("trend-day", { id: trendId }, { activity });
    const rest = sorted.filter(d => !mine.includes(d));
    if (rest.length) templates["usual-day"] = ordinaryTemplate("usual-day", trendId, activity);
    for (const d of sorted) days[d] = mine.includes(d) ? "trend-day" : "usual-day";
  }
  return sanitizeWeekShape({ templates, days, setAt: today.toISOString().slice(0, 10) });
}

// ── v11 MANY-A-DAY ─────────────────────────────────────────────────────

/** The day's sessions, as day plan ids, in the person's order ([] on a rest day or with nothing planned). */
export function sessionsOf(w, day) {
  const v = w && w.days && w.days[day];
  if (!v || v === "rest") return [];
  const many = w.sessions && w.sessions[day];
  return Array.isArray(many) && many.length > 1 ? [...many] : [v];
}

/** The days a day plan is on, in week order. */
export const daysOf = (w, id) => DAY_KEYS.filter(d => sessionsOf(w, d).includes(id));

/** Of several, the one the day is mostly for: a session, then a list, then a walk; then the one on fewest days. */
function mainOf(ids, templates, uses) {
  const rank = id => (templates[id].walk ? 2 : templates[id].own ? 1 : 0);
  return [...ids].sort((a, b) => rank(a) - rank(b) || uses(a) - uses(b) || ids.indexOf(a) - ids.indexOf(b))[0];
}

/** Say what a day holds, on a week being edited. None: a rest day. Changes w. */
export function setSessions(w, day, ids) {
  const list = [...new Set(ids)].filter(id => w.templates[id]).slice(0, MAX_A_DAY);
  w.sessions = { ...(w.sessions || {}) };
  w.days[day] = list[0] || "rest";
  if (list.length > 1) w.sessions[day] = list; else delete w.sessions[day];
  return w;
}

/** Day plans no day uses any more are let go. Changes w. */
export function dropUnused(w) {
  const used = new Set(DAY_KEYS.flatMap(d => sessionsOf(w, d)));
  for (const id of Object.keys(w.templates)) if (!used.has(id)) delete w.templates[id];
  return w;
}

/** The day plan for one list of My exercises, made if the week has none. Changes w; its id. */
export function ownTemplateIn(w, group) {
  const had = Object.values(w.templates).find(t => t.own === group);
  if (had) return had.id;
  const t = { ...newTemplate(Object.keys(w.templates), group), own: group };
  w.templates[t.id] = t;
  return t.id;
}

const _DAY_WORD = "(?:mon(?:day)?s?|tue(?:s(?:day)?)?s?|wed(?:nesday|s)?s?|thu(?:r(?:s(?:day)?)?)?s?|fri(?:day)?s?|sat(?:urday)?s?|sun(?:day)?s?)";
const _DAYS_RE = new RegExp(`^${_DAY_WORD}(?:\\s*(?:,|&|\\+|/|\\band\\b)+\\s*(?:and\\s+)?${_DAY_WORD})*$`, "i");
const _RANGE_RE = new RegExp(`^(${_DAY_WORD})\\s*(?:-|–|—|to)\\s*(${_DAY_WORD})$`, "i");
const _key3 = s => DAY_KEYS.find(k => s.toLowerCase().startsWith(k)) || null;
/**
 * The days a phrase names, or null when it is anything else: "every day",
 * "daily", "weekdays", "Tuesday", "Tue and Thu", "Mon, Wed, Fri", "Mon-Fri".
 * The whole phrase has to be days, so nothing is guessed from a sentence.
 */
export function daysIn(phrase) {
  const t = String(phrase || "").trim().replace(/^(?:days?\s*[:\-–—]|on\b|(?:each|every)(?!\s*day\b))\s*/i, "").replace(/[.\s]+$/, "").trim();
  if (/^(?:every\s*day|daily|each\s+day|all\s+week|7\s+days(?:\s+a\s+week)?)$/i.test(t)) return [...DAY_KEYS];
  if (/^(?:week\s*days?)$/i.test(t)) return DAY_KEYS.slice(0, 5);
  if (/^(?:week\s*ends?)$/i.test(t)) return DAY_KEYS.slice(5);
  const r = t.match(_RANGE_RE);
  if (r) {
    const a = DAY_KEYS.indexOf(_key3(r[1])), b = DAY_KEYS.indexOf(_key3(r[2]));
    return DAY_KEYS.filter((_, i) => (a <= b ? i >= a && i <= b : i >= a || i <= b));
  }
  if (!_DAYS_RE.test(t)) return null;
  const said = (t.match(new RegExp(_DAY_WORD, "gi")) || []).map(_key3);
  return DAY_KEYS.filter(d => said.includes(d));
}

/** The whole week made safe, or null when there is no usable week. */
export function sanitizeWeekShape(w) {
  if (!w || typeof w !== "object") return null;
  const templates = {};
  for (const [k, t] of Object.entries(w.templates || {}).slice(0, MAX_TEMPLATES)) {
    const s = sanitizeTemplate(t, k);
    if (s) templates[s.id] = s;
  }
  const days = {};
  for (const d of DAY_KEYS) {
    const v = w.days && w.days[d];
    days[d] = v === "rest" ? "rest" : (v && templates[v] ? v : null);
  }
  // v11. Several a day. days[d] wins when the two disagree, so a writer that
  // only knows days is never undone by an old list. v10's lists come in here.
  const many = {};
  for (const d of DAY_KEYS) {
    const said = (Array.isArray(w.sessions && w.sessions[d]) ? w.sessions[d] : []).filter((id, i, a) => typeof id === "string" && templates[id] && a.indexOf(id) === i);
    let ids = days[d] && days[d] !== "rest" ? (said.includes(days[d]) ? said : [days[d]]) : [];
    const g = w.lists && w.lists[d];
    if (typeof g === "string" && _str(g, NAME_MAX) && g.length <= NAME_MAX && !ids.some(id => templates[id].own === g)) {
      if (Object.keys(templates).length < MAX_TEMPLATES || Object.values(templates).some(t => t.own === g)) ids = [...ids, ownTemplateIn({ templates }, g)];
    }
    ids = ids.slice(0, MAX_A_DAY);
    if (ids.length) days[d] = ids[0];
    if (ids.length > 1) many[d] = ids;
  }
  const uses = id => DAY_KEYS.filter(d => (many[d] || [days[d]]).includes(id)).length;
  for (const d of Object.keys(many)) days[d] = mainOf(many[d], templates, uses);
  if (!Object.values(days).some(Boolean)) return null;
  const dismissed = {};
  for (const [k, v] of Object.entries(w.dismissed || {})) {
    if (/^[a-z]{1,12}$/.test(k) && /^\d{4}-\d{2}-\d{2}$/.test(String(v))) dismissed[k] = v;
  }
  return {
    templates, days, dismissed, sessions: many,
    setAt: /^\d{4}-\d{2}-\d{2}/.test(String(w.setAt || "")) ? String(w.setAt).slice(0, 10) : null,
  };
}

/** A request from Home for today's plan, made safe. */
export function sanitizeWeekDayRequest(r) {
  if (!r || typeof r !== "object") return null;
  if (!DAY_KEYS.includes(r.day) || !_id(r.templateId)) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(r.on || ""))) return null;
  return { day: r.day, templateId: r.templateId, on: r.on, short: r.short === true };
}

// ── Ready-made weeks ───────────────────────────────────────────────────

const T = (id, name, mix, intensity, mins, place, extras = []) =>
  ({ id, name, mix: mix.map(([focus, level]) => ({ focus, level })), intensity, mins, place, extras, favourites: [] });

export const READY_WEEKS = [
  {
    id: "rotation",
    name: "Three-way rotation",
    line: "Strength, then your base (core, balance, mobility), then steady cardio, round again.",
    templates: [
      T("strength", "Strength", [["full", 2], ["trunk", 1]], "moderate", 30, "gym"),
      T("base", "Your base", [["trunk", 2], ["balance", 1], ["mobility", 1]], "steady", 30, "gym"),
      T("steady-cardio", "Steady cardio", [["cardio", 2], ["stretch", 0]], "steady", 30, "gym"),
    ],
    days: { mon: "strength", tue: "base", wed: "steady-cardio", thu: "strength", fri: "base", sat: "steady-cardio", sun: "rest" },
  },
  {
    id: "upper-lower",
    name: "Upper, lower and a walk",
    line: "Upper body and legs on alternate days, a walk in between.",
    templates: [
      T("upper-day", "Upper day", [["upper", 2], ["trunk", 1], ["stretch", 0]], "moderate", 30, "gym"),
      T("lower-day", "Lower day", [["legs", 2], ["trunk", 1], ["stretch", 0]], "moderate", 30, "gym"),
      T("walk-day", "A walk", [["cardio", 2]], "gentle", 30, "outside"),
    ],
    days: { mon: "upper-day", tue: "walk-day", wed: "lower-day", thu: "rest", fri: "upper-day", sat: "lower-day", sun: "walk-day" },
  },
  {
    id: "gentle",
    name: "A gentle week",
    line: "Short, easy movement and walks, with rest in between.",
    templates: [
      T("gentle-move", "Gentle movement", [["mobility", 2], ["trunk", 1]], "gentle", 20, "home"),
      T("gentle-walk", "A gentle walk", [["cardio", 2]], "gentle", 20, "outside"),
    ],
    days: { mon: "gentle-move", tue: "gentle-walk", wed: "rest", thu: "gentle-move", fri: "gentle-walk", sat: "rest", sun: "rest" },
  },
  // ── P-9d week rotations: gym weeks, by how many days you go ──────────
  ...gymWeeks(),
];

/**
 * P-9d. The draft's rotations (section 3). Upper and lower focus days are
 * full-body with a focus, so every group gets two turns a week; never the
 * same focus on two days running; at least one day between strength days
 * when there are three. Days not named are left open (null), for anything.
 */
function gymWeeks() {
  const up = () => T("upper-focus", "Upper focus", [["upper", 2], ["legs", 1], ["trunk", 1]], "moderate", 40, "gym");
  const lo = () => T("lower-focus", "Lower focus", [["legs", 2], ["upper", 1], ["trunk", 1]], "moderate", 40, "gym");
  const cc = () => T("cardio-core", "Cardio and core", [["cardio", 2], ["trunk", 1]], "steady", 40, "gym");
  const rec = () => T("recovery-day", "Recovery day", [["stretch", 2], ["cardio", 0]], "gentle", 30, "gym", ["swim", "hydro-pool", "sauna"]);
  return [
    { id: "gym-2", group: "gym", name: "Two gym days", line: "Upper focus, then lower focus. Each still works your whole body.",
      templates: [up(), lo()], days: { mon: "upper-focus", tue: null, wed: null, thu: "lower-focus", fri: null, sat: null, sun: null } },
    { id: "gym-3", group: "gym", name: "Three gym days", line: "Upper focus, cardio and core, lower focus, with a day between.",
      templates: [up(), cc(), lo()], days: { mon: "upper-focus", tue: null, wed: "cardio-core", thu: null, fri: "lower-focus", sat: null, sun: null } },
    { id: "gym-4", group: "gym", name: "Four gym days", line: "Upper, lower, a rest, then upper and lower again.",
      templates: [up(), lo()], days: { mon: "upper-focus", tue: "lower-focus", wed: "rest", thu: "upper-focus", fri: "lower-focus", sat: null, sun: null } },
    { id: "gym-5", group: "gym", name: "Five gym days", line: "Upper, lower, cardio and core, upper, lower. Never the same focus two days running.",
      templates: [up(), lo(), cc()], days: { mon: "upper-focus", tue: "lower-focus", wed: "cardio-core", thu: "upper-focus", fri: "lower-focus", sat: null, sun: null } },
    { id: "gym-7", group: "gym", name: "Every day at the gym", line: "Five days as above, and two recovery days: a stretch, a swim or the pool.",
      templates: [up(), lo(), cc(), rec()], days: { mon: "upper-focus", tue: "lower-focus", wed: "cardio-core", thu: "upper-focus", fri: "lower-focus", sat: "recovery-day", sun: "recovery-day" } },
  ];
}

/** A ready-made week as a weekShape, with a date. */
export function weekFromReady(id, today = new Date()) {
  const r = READY_WEEKS.find(w => w.id === id);
  if (!r) return null;
  const templates = Object.fromEntries(r.templates.map(t => [t.id, JSON.parse(JSON.stringify(t))]));
  return sanitizeWeekShape({ templates, days: { ...r.days }, setAt: today.toISOString().slice(0, 10) });
}

/** A new, empty-ish day plan with a fresh id. */
export function newTemplate(existingIds = [], name = "My day") {
  let n = 1;
  while (existingIds.includes(`day-${n}`)) n++;
  return sanitizeTemplate({ id: `day-${n}`, name, mix: [{ focus: "full", level: 2 }], intensity: "steady", mins: 30, place: "gym" });
}

/** "Mostly upper body · some core and trunk · a little stretching" */
export function mixLine(t) {
  if (!t) return "";
  if (t.trend) return `From your trend: ${WEEK_TRENDS[t.trend.id].name}`;
  if (t.saved) return "A session you built";
  if (t.walk) return ["mindful", "nature"].includes(t.walk) ? "Something to notice as you go" : "Any length you like";
  if (t.own) return t.own === "all" ? "Your own list: all of My exercises" : `Your own list: ${t.own}`;
  const parts = [...t.mix].sort((a, b) => b.level - a.level)
    .map(m => `${LEVELS[m.level].toLowerCase()} ${focusById(m.focus).label.toLowerCase()}`);
  const s = parts.join(" · ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** "Moderate · 30 min · gym" */
export function detailLine(t) {
  if (!t) return "";
  if (t.own) return "As you wrote it";
  if (t.saved) return "As you built it";
  if (t.walk) return "You choose how long when you start";
  return `${intensityById(t.intensity).label} · ${t.mins} min · ${PLACES.find(p => p.id === t.place)?.label.toLowerCase() || ""}`;
}


// ── P-31. Little and often, and Change today ──────────────────────────

/** When a list from My exercises shows on Home (absent: not on Home). */
export const ON_HOME = ["any", "morning", "evening"];
const MAX_ON_HOME = 40;

/** myExercisesOnHome made safe: { "<group name>": "any"|"morning"|"evening" }. */
/**
 * P-37 (Schema v1.141). Which days a Mornings or Evenings list shows on
 * (Choose the days): { "<list name>": ["mon", ...] }. A list not here takes
 * turns. Only lists that are on Home for mornings or evenings keep days;
 * days are known day keys, each once, in week order; none means take turns.
 */
export function sanitizeOnHomeDays(o, onHome = {}) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return {};
  const out = {};
  for (const [k, v] of Object.entries(o).slice(0, MAX_ON_HOME)) {
    const name = String(k).replace(/[<>]/g, "").trim().slice(0, 40);
    if (!name || !["morning", "evening"].includes(onHome[name]) || !Array.isArray(v)) continue;
    const days = DAY_KEYS.filter(d => v.includes(d));
    if (days.length) out[name] = days;
  }
  return out;
}

/**
 * P-37 (Schema v1.141). Whose turn it is, for mornings and for evenings:
 * { morning?: { group, doneOn }, evening?: { group, doneOn } }. doneOn is
 * the local day the list was finished (YYYY-MM-DD) or null. Anything else
 * is dropped; a list no longer taking turns is let go by its reader.
 */
export function sanitizeOnHomeTurns(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return {};
  const out = {};
  for (const part of ["morning", "evening"]) {
    const t = o[part];
    if (!t || typeof t !== "object") continue;
    const group = String(t.group || "").replace(/[<>]/g, "").trim().slice(0, 40);
    if (!group) continue;
    out[part] = { group, doneOn: typeof t.doneOn === "string" && /^\d{4}-\d{2}-\d{2}$/.test(t.doneOn) ? t.doneOn : null };
  }
  return out;
}

/** P-37 S2. The coach's sets: { morning?: { area, mins }, evening?: { area, mins } }. */
export const DAY_SET_AREAS = Object.freeze(["hips", "lower-back", "shoulders", "all"]);
export const DAY_SET_MINS = Object.freeze([5, 10, 15]);
export function sanitizeDaySetChoices(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return {};
  const out = {};
  for (const part of ["morning", "evening"]) {
    const t = o[part];
    if (!t || typeof t !== "object") continue;
    const area = DAY_SET_AREAS.includes(t.area) ? t.area : null;
    const mins = DAY_SET_MINS.includes(Number(t.mins)) ? Number(t.mins) : null;
    if (area || mins) out[part] = { area: area || "all", mins: mins || 10 };
  }
  return out;
}

export function sanitizeOnHome(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return {};
  const out = {};
  for (const [k, v] of Object.entries(o).slice(0, MAX_ON_HOME)) {
    const name = String(k).replace(/[<>]/g, "").trim().slice(0, 40);
    if (name && ON_HOME.includes(v)) out[name] = v;
  }
  return out;
}

/**
 * What a day of this week can be changed to. plan: it plays another day's
 * plan (value, from); moved: its plan went to another day (value, to);
 * little: Little and often instead; rest: Rest today; else: Something else
 * (no plan from the week today). caught marks a plan done to catch up.
 */
export const CHANGE_KINDS = ["plan", "moved", "little", "rest", "else"];

/** The local Monday of this date's week, YYYY-MM-DD. */
export function mondayOf(d = new Date()) {
  const m = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
  return `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}-${String(m.getDate()).padStart(2, "0")}`;
}

/**
 * weekChanges made safe against the week it changes: { week, days } or
 * null. Only this week's are kept (week is its Monday); a day whose plan
 * is no longer in the week, or whose other day is itself, is dropped.
 */
export function sanitizeWeekChanges(c, week, today = new Date()) {
  if (!c || typeof c !== "object" || !week || !week.templates) return null;
  const monday = mondayOf(today);
  if (c.week !== monday) return null;
  const days = {};
  for (const d of DAY_KEYS) {
    const x = c.days && c.days[d];
    if (!x || typeof x !== "object" || !CHANGE_KINDS.includes(x.kind)) continue;
    if (x.kind === "plan" || x.kind === "moved") {
      const other = x.kind === "plan" ? x.from : x.to;
      if (!_id(x.value) || !week.templates[x.value] || !DAY_KEYS.includes(other) || other === d) continue;
      days[d] = { kind: x.kind, value: x.value, [x.kind === "plan" ? "from" : "to"]: other };
      if (x.kind === "plan" && x.add === true) days[d].add = true;   // v11: as well as the day's own
      if (x.caught === true) days[d].caught = true;
    } else {
      days[d] = { kind: x.kind };
    }
  }
  return Object.keys(days).length ? { week: monday, days } : null;
}
