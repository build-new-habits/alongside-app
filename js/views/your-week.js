/**
 * js/views/your-week.js
 * 27 Dec 2026 v15
 *
 * v15 - MANY-A-DAY (Graeme, 27 Dec: "I should be able to hold multiple
 *   sessions in a day"). A day's screen lists what is on it, in order: pick
 *   one to change it below, move it earlier, put it on every day, or take it
 *   off; Add to this day adds a list, a walk, a session or another day's plan,
 *   on a rest day too.
 *   What this day is gains A walk. The day's row names every session, each
 *   ticked when done. Replaces N11's one list beside a day. The day's name
 *   never breaks in the middle ("We / d", on Graeme's phone).
 *
 * 18 Dec 2026 v14
 *
 * v14 - N12 PLAN-INTO-WEEK. Arriving from Add a plan you already have's Which
 *   days?, the week says once, at the top, what went where (router.weekNote).
 *
 * 17 Dec 2026 v13
 *
 * v13 - N11 DAY-PLUS-LIST (N9 Q5; Graeme, 17 Dec: "A"). A day's screen gains
 *   And a list from My exercises (None, or one list), saved with the day
 *   (weekShape.lists); the day's row says "And <list>"; Home shows it that
 *   day. The every-day line (v12) moves to this choice, on any kind of day.
 *
 * 17 Dec 2026 v12
 *
 * v12 - N9 PHYSIO-WALK (f) EVERY-DAY-POINTER (Graeme, 16 Dec). A day holds
 *   one thing: on a day's My exercises choice, one line (EVERY_DAY_LINE)
 *   says a list done every day goes On Home, in My exercises.
 *
 * 12 Dec 2026 v11
 *
 * v11 - P-9d WEEK ROTATIONS (Graeme, 12 Dec: "Let's fill in the gaps now").
 *   The start screen gains Or a gym week, by how many days you go: two,
 *   three, four, five or every day (week-shape-model.js v9), each a
 *   ready-made week, chosen and changed like the others.
 *
 * 08 Dec 2026 v10
 *
 * v10 - PHYSIO-JOURNEY (Graeme, 8 Dec). A guide marker only on Change the
 *   week (yw-change), for How do I…? C4; nothing on screen changes.
 *
 * 26 Nov 2026 v9
 *
 * v9 - P-37 S3. Each day's row adds a quiet line for the lists on Home
 *   (Mornings: Wake-up hips · Evenings: takes turns), and Every day, as
 *   well sums them up, with Change these in My exercises. Nothing counted.
 *   A day's button is named by its own words (the aria-label said
 *   "Monday: …" while the row showed "Mon …": axe
 *   label-content-name-mismatch), and today's day key no longer leans on a
 *   light colour that failed contrast in the light scheme.
 *
 * 26 Nov 2026 v8
 *
 * v8 - P-41 S2 rule 4. In the 16-17 version How hard says two hard days a
 *   week at most, and a day is not saved as Hard if that would make three.
 *   Adults unchanged.
 *
 * 24 Nov 2026 v7
 *
 * v7 - P-46 S6 WORDS. Fewer words before the first button (spec §7: about
 *   15). The meaning kept; anything about safety unchanged.
 *
 * 15 Nov 2026 v6
 *
 * v6 - P-25 HOW-TO GUIDES. Guide markers only: Build it with me
 *   (build-with-me), the days to move (days) and Continue (continue), the
 *   week's days (day-row), My exercises (day-own), Which of My exercises
 *   (day-which) and Save {day} (save-day). Nothing else changes.
 *
 * 02 Nov 2026 v5
 *
 * v5 - P-26 ONE-BUILD-PAGE. A day can be a session the person built and
 *   saved for every week on that day (Build a session, "Every week, on…";
 *   templates[].saved). Its row says so (the keep icon, "A session you
 *   built", "As you built it"); its own screen names the session and offers
 *   Change this session (Build a session, editing it), and A session, My
 *   exercises or Rest turn the day into something else, as for any day.
 *
 * v4 - P-21 TRENDS-WEEK (mock-up v1 approved 01 Nov, Graeme: "Yes, build
 *   it"; other days "Ordinary sessions"). Plan your week gains Follow a
 *   fitness trend: which trend, then (Zone 2) the activity to keep easy or
 *   (Mix it up) what you do most, then which days; the week is filled by
 *   the trend's own rules (week-shape-model.js weekFromTrend), and the
 *   trend is started if it is not followed already. A trend day says so on
 *   its own screen and can be made an ordinary session. Free's page (See
 *   the Plan) unchanged.
 *
 * v3 - STAGE PATH Session 9 (CLOSE; P-12 F5; Graeme, 31 Oct: "‹ Back"). On
 *   the Plan, every way back says "‹ Back" (it said "← Home", "← Your
 *   week", "← Back"), its spoken name saying where it goes. Free's page
 *   (See the Plan) unchanged.
 *
 * 05 Oct 2026 v2
 *
 * v2 - D-7 PLAN-IMPORT. "Add a plan you already have" opens the import.
 *   A day can be "My exercises": a day of an imported plan ("Session A")
 *   or all of them, played as written, alongside "A session" and "Rest".
 *
 * D-6 WEEK-SHAPE. "Your week" (the Plan). Graeme, 05 Oct: plan what each
 * day is for, and let the coach build each session inside it. Approved on
 * the "Alongside Your Week" mock-up ("looks good on the face of it. It
 * will obviously need to count against the arc and progress").
 *
 * Screens, one at a time, each with its own h1 that takes focus:
 *   start  no week yet, or "Change the week": Build it with me, a
 *          ready-made week, or (coming next) add a plan you already have
 *   pick   Build it with me: which days you want to move
 *   week   the seven days, what each is for and whether it is done this
 *          week, favourites, and the one gap the week leaves (Add / Leave)
 *   day    one day: a session or rest; its day plan's mix (a little / some
 *          / mostly), how hard, how long, where, extras after, favourites.
 *          Edits are a draft until Save; Back saves nothing.
 *
 * Nothing keeps score: a day not done is simply not done. The data is
 * weekShape (data/week-shape-model.js); the logic is data/week-shape.js.
 *
 * WCAG 2.2 AA: every choice is a real button with aria-pressed inside a
 * labelled group, or a labelled input; a status line (role="status")
 * says what was saved; colour is never the only cue (the chosen chip is
 * bold with a thicker border).
 */

import { store } from "../store.js";
import { weekRoutines } from "../data/little-and-often.js";
import { isYoung, hardDaysInWeek, HARD_DAYS_MOST, HARD_DAYS_LINE } from "../data/age-version.js";
import { isPremium } from "../auth.js";
import { lineIcon } from "../data/line-icons.js";
import { EXERCISES } from "../data/exercises/index.js";
import {
  DAY_KEYS, DAY_NAMES, DAY_SHORT, FOCUSES, focusById, LEVELS, INTENSITIES, LENGTHS, PLACES, EXTRAS,
  READY_WEEKS, weekFromReady, newTemplate, sanitizeWeekShape, mixLine, detailLine,
  WEEK_TRENDS, weekFromTrend, WALKS, walkById, MAX_A_DAY, sessionsOf, daysOf, setSessions, dropUnused, ownTemplateIn,
} from "../data/week-shape-model.js";
import { ZONE2_ACTIVITIES, MAIN_ACTIVITIES, mainActivityFrom } from "../data/trend-recipes.js";
import { weekDates, dayKeyOf, doneThisWeek, balanceGap, addGap, leaveGap, primaryFocus, ownGroups, sessionsDone } from "../data/week-shape.js";

const esc = s => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clone = o => JSON.parse(JSON.stringify(o));
const byId = new Map(EXERCISES.map(e => [e.id, e]));
const byName = new Map(EXERCISES.map(e => [e.name.toLowerCase(), e]));

export function YourWeekView(router) {
  let root = null;
  let screen = null;       // start | pick | week | day
  let dayKey = null;       // the day being edited
  let draft = null;        // the week being edited on the day screen
  let curId = null;        // of the day's sessions, the one shown below
  let status = "";
  let weekNote = "";      // N12: "Session A on Monday, …", from Add a plan you already have
  let picked = [];         // days chosen on the pick screen
  let trendPick = null;    // P-21: { id, activity } while following a trend into the week

  function mount(container) {
    root = container;
    screen = store.get("weekShape") ? "week" : "start";
    // N12. What Which days? put in, said once at the top of the week.
    weekNote = router.weekNote || ""; router.weekNote = null;
    render();
  }

  function go(next, msg = "") { screen = next; status = msg; render(); }

  function render() {
    if (!root) return;
    if (!isPremium()) {
      root.innerHTML = `
        <div class="view yw-view">
          ${header("Home", "today")}
          <h1 class="yw-title" tabindex="-1">Your week</h1>
          <p class="yw-sub">Planning your week, and having each day's session built inside it, is part of the Plan.</p>
          <button class="btn btn-primary btn-large btn-full" data-go-route="upgrade">See the Plan</button>
        </div>`;
      wire();
      return;
    }
    const body = screen === "start" ? renderStart()
      : screen === "trend" ? renderTrend()
      : screen === "tact" ? renderTrendActivity()
      : screen === "pick" ? renderPick()
      : screen === "day" ? renderDay()
      : renderWeek();
    root.innerHTML = `<div class="view yw-view">${body}<p class="sr-only" role="status" id="yw-status">${esc(status)}</p></div>`;
    wire();
    root.querySelector(".yw-title")?.focus?.({ preventScroll: true });
  }

  function header(label, route, back) {
    if (isPremium()) return `<div class="yw-header">
      <button class="btn btn-ghost yw-back plan-back" ${back ? `data-back="${back}"` : `data-go-route="${route}"`} aria-label="Back to ${esc(label === "Back" ? "the start" : label)}">‹ Back</button>
    </div>`;
    return `<div class="yw-header">
      <button class="btn btn-ghost yw-back" ${back ? `data-back="${back}"` : `data-go-route="${route}"`}>← ${esc(label)}</button>
    </div>`;
  }

  // ── start ───────────────────────────────────────────────────────────
  function renderStart() {
    const has = !!store.get("weekShape");
    return `
      ${has ? header("Your week", null, "week") : header("Home", "today")}
      <h1 class="yw-title" tabindex="-1">Plan your week</h1>
      <p class="yw-sub">You say what each day is for. I fit each session to the day.</p>
      ${has ? `<p class="yw-note">Choosing one of these replaces your week as it is now.</p>` : ""}
      <button class="yw-way" data-start="build" data-guide-target="build-with-me">
        <span class="kind-tile k-teal">${lineIcon("pencil")}</span>
        <span class="yw-way__text"><span class="yw-way__name">Build it with me</span>
          <span class="yw-way__line">Which days you want to move, then what each one is for.</span></span>
      </button>
      <button class="yw-way" data-trendway="1">
        <span class="kind-tile k-blue">${lineIcon("fresh")}</span>
        <span class="yw-way__text"><span class="yw-way__name">Follow a fitness trend</span>
          <span class="yw-way__line">Zone 2, HILIT, Hybrid training, reformer-style, Mix it up, or a week of snacks. I fill the week by its rules.</span></span>
      </button>
      <h2 class="look-label" id="yw-ready-h">Or start from a ready-made week</h2>
      <div class="yw-ready" role="group" aria-labelledby="yw-ready-h">
        ${READY_WEEKS.filter(r => r.group !== "gym").map(r => `
          <button class="yw-way" data-ready="${r.id}">
            <span class="kind-tile k-amber">${lineIcon("list")}</span>
            <span class="yw-way__text"><span class="yw-way__name">${esc(r.name)}</span>
              <span class="yw-way__line">${esc(r.line)}</span></span>
          </button>`).join("")}
      </div>
      <h2 class="look-label" id="yw-gym-h">Or a gym week, by how many days you go</h2>
      <div class="yw-ready" role="group" aria-labelledby="yw-gym-h" data-guide-target="yw-gym-weeks">
        ${READY_WEEKS.filter(r => r.group === "gym").map(r => `
          <button class="yw-way" data-ready="${r.id}">
            <span class="kind-tile k-amber">${lineIcon("strength")}</span>
            <span class="yw-way__text"><span class="yw-way__name">${esc(r.name)}</span>
              <span class="yw-way__line">${esc(r.line)}</span></span>
          </button>`).join("")}
      </div>
      <button class="yw-way" data-go-route="plan-import">
        <span class="kind-tile k-blue">${lineIcon("plus")}</span>
        <span class="yw-way__text"><span class="yw-way__name">Add a plan you already have</span>
          <span class="yw-way__line">From a trainer, a class or another app: paste it in and I'll find the exercises. Then give its days a place in your week.</span></span>
      </button>
      <p class="yw-foot">Change any day, any time. Missing a day is fine: the week does not keep score.</p>`;
  }

  // ── P-21: follow a trend ────────────────────────────────────────────
  function renderTrend() {
    return `
      ${header("Back", null, "start")}
      <h1 class="yw-title" tabindex="-1">Which trend?</h1>
      ${Object.entries(WEEK_TRENDS).map(([id, x]) => `
        <button class="yw-way" data-trend="${id}">
          <span class="kind-tile k-${["zone2", "cross"].includes(id) ? "blue" : "amber"}">${lineIcon(["zone2", "cross"].includes(id) ? "run" : "strength")}</span>
          <span class="yw-way__text"><span class="yw-way__name">${esc(x.name)}</span>
            <span class="yw-way__line">${esc(x.line)}</span></span>
        </button>`).join("")}`;
  }
  function renderTrendActivity() {
    const z2 = trendPick?.id === "zone2";
    const list = z2 ? ZONE2_ACTIVITIES : MAIN_ACTIVITIES;
    return `
      ${header("Back", null, "trend")}
      <h1 class="yw-title" tabindex="-1">${z2 ? "Which do you want to keep easy?" : "What do you do most?"}</h1>
      <p class="yw-sub">${z2 ? "Zone 2 is mostly easy days of one activity, with one harder day from week 5." : "Mix it up swaps one day of it for something that uses your body differently."}</p>
      <div class="yw-chips" role="group" aria-label="${z2 ? "Activity" : "What you do most"}">
        ${list.map(a => `<button class="yw-chip${trendPick?.activity === a.id ? " is-on" : ""}" data-tact="${a.id}" aria-pressed="${trendPick?.activity === a.id}">${esc(a.label)}</button>`).join("")}
      </div>`;
  }

  // ── pick ────────────────────────────────────────────────────────────
  function renderPick() {
    return `
      ${header("Back", null, trendPick ? (["zone2", "cross"].includes(trendPick.id) ? "tact" : "trend") : "start")}
      <h1 class="yw-title" tabindex="-1">Which days do you want to move?</h1>
      <p class="yw-sub">The others are rest. Rest counts.${trendPick ? ` ${esc(trendNote(trendPick.id))}` : ""}</p>
      <div class="yw-chips" role="group" aria-label="Days to move" data-guide-target="days">
        ${DAY_KEYS.map(d => `<button class="yw-chip${picked.includes(d) ? " is-on" : ""}" data-pick="${d}" aria-pressed="${picked.includes(d)}">${DAY_NAMES[d]}</button>`).join("")}
      </div>
      <p class="yw-error" id="yw-pick-error" role="alert"></p>
      <button class="btn btn-primary btn-large btn-full" id="yw-pick-go" data-guide-target="continue">Continue</button>`;
  }

  function trendNote(id) {
    return { hilit: "HILIT takes two of them at most, never side by side; the others are ordinary sessions.",
             hybrid: "Hybrid training takes two of them at most, never side by side; the others are ordinary sessions.",
             reformer: "Reformer-style takes three of them at most, never side by side; the others are ordinary sessions.",
             cross: "Mix it up takes one of them; the others are what you usually do.",
             zone2: "All easy, with one harder day mid-week.",
             snack: "A ten-minute snack each day, a different thing each day." }[id] || "";
  }

  // ── week ────────────────────────────────────────────────────────────
  function renderWeek() {
    const w = store.get("weekShape");
    const dates = weekDates();
    const done = doneThisWeek();
    const today = dayKeyOf();
    const span = `${dates[0].date.getDate()} to ${dates[6].date.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}`;
    const favs = [...new Set(Object.values(w.templates).flatMap(t => t.favourites || []))];
    const gap = balanceGap();
    const routines = weekRoutines();   // P-37 S3
    return `
      <div class="yw-header">
        <button class="btn btn-ghost yw-back plan-back" data-go-route="today" aria-label="Back to Home">‹ Back</button>
        <button class="btn btn-secondary yw-change" data-back="start" data-guide-target="yw-change">Change the week</button>
      </div>
      <h1 class="yw-title" tabindex="-1">Your week</h1>
      ${weekNote ? `<p class="yw-note" role="status" id="yw-week-note">${esc(weekNote)}</p>` : ""}
      <p class="yw-sub">${esc(span)}. I build each day inside it.</p>
      <ol class="yw-days look-card" aria-label="Each day" data-guide-target="day-row">
        ${DAY_KEYS.map(d => {
          const v = w.days[d];
          const t = v && v !== "rest" ? w.templates[v] : null;
          const f = t ? (t.own ? { kind: "teal", icon: "list" } : t.saved ? { kind: "teal", icon: "keep" } : primaryFocus(t)) : null;
          const kind = t ? f.kind : v === "rest" ? "green" : "slate";
          const icon = t ? f.icon : v === "rest" ? "rest" : "plus";
          const many = sessionsOf(w, d).map(id => w.templates[id]);
          const name = t ? t.name : v === "rest" ? "Rest" : "Nothing planned";
          const isToday = d === today;
          const rl = routines.days[d] || "";
          // P-37 S3: the button's name is its own words (no aria-label), so what is
          // read out starts with what is seen (axe label-content-name-mismatch).
          return `<li><button class="yw-day" data-day="${d}">
            <span class="sr-only">${DAY_NAMES[d]}${isToday ? ", today" : ""}: </span>
            <span class="yw-day__key${isToday ? " is-today" : ""}" aria-hidden="true">${DAY_SHORT[d]}</span>
            <span class="kind-tile kind-tile--sm k-${kind}">${lineIcon(icon, 20)}</span>
            <span class="yw-day__text">
              ${many.length > 1 ? renderMany(d, dates) : `<span class="yw-day__name">${esc(name)}</span>`}
              ${many.length > 1 ? "" : t ? `<span class="yw-day__line">${esc(mixLine(t))}</span><span class="yw-day__line">${esc(detailLine(t))}</span>`
                  : v === "rest" ? `<span class="yw-day__line">Rest counts.</span>` : `<span class="yw-day__line">Tap to say what this day is for.</span>`}
              ${rl ? `<span class="yw-day__line yw-day__routines">${esc(rl)}</span>` : ""}
              ${isToday ? `<span class="yw-tag yw-tag--today" aria-hidden="true">Today</span>` : ""}
            </span>
            ${done[d] ? `<span class="yw-done">${lineIcon("tick", 18)} Done</span>` : ""}
            <span class="sr-only">. Change</span>
          </button></li>`;
        }).join("")}
      </ol>
      ${routines.summary.length ? `
      <section class="look-card yw-card" aria-labelledby="yw-every-h">
        <h2 class="yw-card__h" id="yw-every-h">Every day, as well</h2>
        <dl class="yw-every">${routines.summary.map(x => `<dt>${esc(x.part)}</dt><dd>${esc(x.line)}</dd>`).join("")}</dl>
        <button class="path-link yw-every__change" data-go-route="prescribed">Change these in My exercises</button>
      </section>` : ""}
      ${favs.length ? `
      <section class="look-card yw-card" aria-labelledby="yw-fav-h">
        <h2 class="yw-card__h" id="yw-fav-h">Always in, when it fits</h2>
        <p class="yw-card__p">${favs.map(id => esc(byId.get(id)?.name || id)).join(" · ")}</p>
      </section>` : ""}
      ${gap ? `
      <section class="look-card yw-card" aria-labelledby="yw-gap-h">
        <h2 class="yw-card__h" id="yw-gap-h">Across the week</h2>
        <p class="yw-card__p">Nothing yet for ${esc(gap.label)}. Add a little to ${esc(gap.template.name)} (${gap.days.map(k => DAY_SHORT[k]).join(", ")})?</p>
        <div class="yw-row">
          <button class="btn btn-secondary" id="yw-gap-add">Add to ${esc(gap.template.name)}</button>
          <button class="btn btn-ghost" id="yw-gap-leave">Leave it</button>
        </div>
      </section>` : ""}`;
  }

  /** A day with several: each by name, in order, ticked when done that day. */
  function renderMany(d, dates) {
    const w = store.get("weekShape");
    const list = sessionsOf(w, d).map(id => ({ id, template: w.templates[id] }));
    const iso = dates.find(x => x.key === d).iso;
    const did = sessionsDone(list, iso);
    return list.map((s, i) => `<span class="yw-day__name yw-day__many">${esc(s.template.name)}${did.has(s.id) ? ` <span class="yw-day__tick">${lineIcon("tick", 16)}<span class="sr-only">done</span></span>` : ""}${i < list.length - 1 ? '<span class="sr-only">, then </span>' : ""}</span>`).join("");
  }

  // ── day ─────────────────────────────────────────────────────────────
  function renderDay() {
    const ids = sessionsOf(draft, dayKey);
    if (!ids.includes(curId)) curId = ids[0] || null;
    const v = draft.days[dayKey];
    const t = curId ? draft.templates[curId] : null;
    const usedOn = t ? daysOf(draft, t.id) : [];
    const others = Object.values(draft.templates).filter(x => !ids.includes(x.id));
    const btn = (attr, on, label, cls = "yw-chip") => `<button class="${cls}${on ? " is-on" : ""}" ${attr} aria-pressed="${on}">${label}</button>`;
    return `
      ${header("Your week", null, "week")}
      <h1 class="yw-title" tabindex="-1">${DAY_NAMES[dayKey]}</h1>
      ${t ? renderOnDay(ids) : ""}
      ${ids.length > 1 ? `<h2 class="yw-title2" id="yw-this-h">${esc(t.name)}</h2>` : ""}
      ${t && t.trend ? `<p class="yw-note" id="yw-trend-note">This day follows ${esc(WEEK_TRENDS[t.trend.id].name)}: ${esc(t.name)}. On the day, Home opens it.</p>
        <button class="btn btn-secondary" id="yw-untrend">Make it an ordinary session</button>` : ""}
      ${t && t.saved ? `<p class="yw-note" id="yw-saved-note">This day is a session you built: ${esc(t.name)}. On the day, Home opens it as you built it.</p>
        <button class="btn btn-secondary" id="yw-edit-saved">Change this session</button>` : ""}
      <div class="yw-chips" role="group" aria-label="${ids.length > 1 ? "This one is" : "This day is"}">
        ${btn('data-kind="session"', !!t && !t.own && !t.saved && !t.walk, "A session")}
        ${btn('data-kind="own" data-guide-target="day-own"', !!(t && t.own), "My exercises")}
        ${btn('data-kind="walk"', !!(t && t.walk), "A walk")}
        ${ids.length > 1 ? "" : btn('data-kind="rest"', v === "rest", "Rest")}
      </div>
      ${others.length && t && ids.length === 1 ? `
        <h2 class="look-label" id="yw-use-h">Or use another day's plan</h2>
        <div class="yw-chips" role="group" aria-labelledby="yw-use-h">
          ${others.map(o => `<button class="yw-chip" data-use="${o.id}">${esc(o.name)}</button>`).join("")}
        </div>` : ""}
      ${t ? (t.own ? renderOwn(t, usedOn) : t.saved ? "" : t.walk ? renderWalk(t, usedOn) : renderEditor(t, usedOn)) : ""}
      ${renderAdd(ids, others)}
      <button class="btn btn-primary btn-large btn-full" id="yw-save" data-guide-target="save-day">Save ${DAY_NAMES[dayKey]}</button>
      <p class="yw-foot">Back saves nothing.</p>`;
  }

  /** What is on this day, in order. With one, only the way to put it on every day. */
  function renderOnDay(ids) {
    const every = t => {
      const all = daysOf(draft, t.id).length === 7;
      return `<button class="yw-chip${all ? " is-on" : ""}" data-every="${t.id}"${t.id === curId ? ' data-guide-target="day-every"' : ""} aria-pressed="${all}">Every day<span class="sr-only">: ${esc(t.name)}</span></button>`;
    };
    const ts = ids.map(id => draft.templates[id]);
    if (ts.length === 1) return ts[0].own || ts[0].walk || ts[0].saved ? `<div class="yw-chips" id="yw-on-h" tabindex="-1">${every(ts[0])}</div>` : "";
    return `
      <section class="look-card yw-card" aria-labelledby="yw-on-h">
        <h2 class="yw-card__h" id="yw-on-h" tabindex="-1">On this day, in order</h2>
        <ol class="yw-on">
          ${ts.map((t, i) => `<li class="yw-on__item${t.id === curId ? " is-on" : ""}">
            <button class="yw-on__name" data-cur="${t.id}" aria-pressed="${t.id === curId}">${esc(t.name)}</button>
            <div class="yw-on__do">
              ${every(t)}
              ${i ? `<button class="btn btn-ghost yw-inline" data-up="${t.id}" aria-label="Move earlier: ${esc(t.name)}">Move earlier</button>` : ""}
              <button class="btn btn-ghost yw-inline" data-off="${t.id}" aria-label="Take off: ${esc(t.name)}">Take off</button>
            </div></li>`).join("")}
        </ol>
        <p class="yw-hint">Tap a name to change it below.</p>
      </section>`;
  }

  /** Add to this day: another list, a walk, a session, or another day's plan. */
  function renderAdd(ids, others) {
    if (ids.length >= MAX_A_DAY) return `<p class="yw-note">That's ${MAX_A_DAY}, the most a day holds.</p>`;
    const has = g => ids.some(id => draft.templates[id].own === g);
    const lists = ownGroups().filter(g => !has(g));
    const plans = others.filter(o => !o.own);   // a list is offered as a list
    return `
      <section class="look-card yw-card" aria-labelledby="yw-add2-h">
        <h2 class="yw-card__h" id="yw-add2-h">Add to this day</h2>
        <div class="yw-chips" role="group" aria-labelledby="yw-add2-h" data-guide-target="day-add">
          ${lists.map(g => `<button class="yw-chip" data-add-own="${esc(g)}">+ ${esc(g)}</button>`).join("")}
          ${plans.map(o => `<button class="yw-chip" data-add-plan="${o.id}">+ ${esc(o.name)}</button>`).join("")}
          <button class="yw-chip" data-add="walk">+ A walk</button>
          <button class="yw-chip" data-add="session">+ A new session</button>
        </div>
      </section>`;
  }

  /** A walk: which kind, and its name. How long is asked when it starts. */
  function renderWalk(t, usedOn) {
    return `
      ${usedOn.length > 1 && usedOn.length < 7 ? `<p class="yw-note">Used on ${usedOn.map(k => DAY_NAMES[k]).join(" and ")}.</p>` : ""}
      <section class="look-card yw-card" aria-labelledby="yw-walk-h">
        <h2 class="yw-card__h" id="yw-walk-h">Which walk</h2>
        <div class="yw-chips" role="group" aria-labelledby="yw-walk-h">
          ${WALKS.map(w => `<button class="yw-chip${t.walk === w.id ? " is-on" : ""}" data-walk="${w.id}" aria-pressed="${t.walk === w.id}">${w.label}</button>`).join("")}
        </div>
        <p class="yw-hint">You choose how long when you start.</p>
      </section>
      <label class="yw-label" for="yw-name">Name</label>
      <input class="yw-input" id="yw-name" maxlength="40" value="${esc(t.name)}" autocomplete="off">`;
  }

  /** D-7. A day that is the person's own list: which part, and its name. */
  function renderOwn(t, usedOn) {
    const groups = ownGroups();
    const any = (store.get("prescribedExercises") || []).length > 0;
    const btn = (attr, on, label) => `<button class="yw-chip${on ? " is-on" : ""}" ${attr} aria-pressed="${on}">${label}</button>`;
    return `
      ${usedOn.length > 1 && usedOn.length < 7 ? `<p class="yw-note">Used on ${usedOn.map(k => DAY_NAMES[k]).join(" and ")}.</p>` : ""}
      <section class="look-card yw-card" aria-labelledby="yw-own-h">
        <h2 class="yw-card__h" id="yw-own-h">Which of My exercises</h2>
        ${any ? `
          <div class="yw-chips" role="group" aria-labelledby="yw-own-h" data-guide-target="day-which">
            ${groups.map(g => btn(`data-own="${esc(g)}"`, t.own === g, esc(g))).join("")}
            ${btn('data-own="all"', t.own === "all", "All of them")}
          </div>
          <p class="yw-hint">Played as you wrote them. On a sore day I say which ones load the sore area, and you choose.</p>`
        : `<p class="yw-card__p">There is nothing in My exercises yet.</p>
           <button class="btn btn-secondary" data-go-route="plan-import">Add a plan you already have</button>`}
      </section>
      <label class="yw-label" for="yw-name">Name</label>
      <input class="yw-input" id="yw-name" maxlength="40" value="${esc(t.name)}" autocomplete="off">`;
  }

  function renderEditor(t, usedOn) {
    const btn = (attr, on, label, cls = "yw-chip") => `<button class="${cls}${on ? " is-on" : ""}" ${attr} aria-pressed="${on}">${label}</button>`;
    const absent = FOCUSES.filter(f => !t.mix.some(m => m.focus === f.id));
    const favs = t.favourites || [];
    return `
      ${usedOn.length > 1 ? `
        <p class="yw-note">This plan is used on ${usedOn.map(k => DAY_NAMES[k]).join(" and ")}: a change here changes ${usedOn.length > 2 ? "all of them" : "both"}.
          <button class="btn btn-ghost yw-inline" id="yw-own">Change ${DAY_NAMES[dayKey]} only</button></p>` : ""}
      <label class="yw-label" for="yw-name">Name</label>
      <input class="yw-input" id="yw-name" maxlength="40" value="${esc(t.name)}" autocomplete="off">

      <section class="look-card yw-card" aria-labelledby="yw-mix-h">
        <h2 class="yw-card__h" id="yw-mix-h">What's in it</h2>
        ${t.mix.map(m => {
          const f = focusById(m.focus);
          return `<div class="yw-mix" role="group" aria-label="${esc(f.label)}">
            <div class="yw-mix__head"><span class="yw-mix__name">${esc(f.label)}</span>
              ${t.mix.length > 1 ? `<button class="btn btn-ghost yw-inline" data-unmix="${f.id}" aria-label="Take out ${esc(f.label)}">Take out</button>` : ""}</div>
            <div class="yw-seg">${LEVELS.map((l, i) => btn(`data-mix="${f.id}" data-level="${i}"`, m.level === i, l, "yw-seg__btn")).join("")}</div>
          </div>`;
        }).join("")}
        ${t.mix.length < 4 ? `
          <h3 class="look-label" id="yw-add-h">Add something</h3>
          <div class="yw-chips" role="group" aria-labelledby="yw-add-h">
            ${absent.map(f => `<button class="yw-chip" data-addmix="${f.id}">+ ${esc(f.label)}</button>`).join("")}
          </div>` : ""}
        <p class="yw-hint">Mostly has the most of the main part, some less, a little one exercise or so. Stretching and mobility go in the cool-down.</p>
      </section>

      <section class="look-card yw-card" aria-labelledby="yw-int-h">
        <h2 class="yw-card__h" id="yw-int-h">How hard</h2>
        ${isYoung() ? `<p class="yw-sub" id="yw-int-young">${esc(HARD_DAYS_LINE)}</p>` : ""}
        <p class="yw-error" id="yw-int-error" role="alert"></p>
        <div class="yw-stack" role="group" aria-labelledby="yw-int-h">
          ${INTENSITIES.map(i => `<button class="yw-int${t.intensity === i.id ? " is-on" : ""}" data-int="${i.id}" aria-pressed="${t.intensity === i.id}">
            <span class="yw-int__name">${i.label}</span><span class="yw-int__line">${esc(i.line)}</span></button>`).join("")}
        </div>
      </section>

      <section class="look-card yw-card" aria-labelledby="yw-len-h">
        <h2 class="yw-card__h" id="yw-len-h">How long, and where</h2>
        <div class="yw-chips" role="group" aria-label="How long">
          ${LENGTHS.map(n => btn(`data-mins="${n}"`, t.mins === n, `${n} min`)).join("")}
        </div>
        <div class="yw-chips" role="group" aria-label="Where">
          ${PLACES.map(p => btn(`data-place="${p.id}"`, t.place === p.id, p.label)).join("")}
        </div>
      </section>

      <section class="look-card yw-card" aria-labelledby="yw-ext-h">
        <h2 class="yw-card__h" id="yw-ext-h">After, if you like</h2>
        <div class="yw-chips" role="group" aria-labelledby="yw-ext-h">
          ${EXTRAS.map(x => btn(`data-extra="${x.id}"`, t.extras.includes(x.id), x.label)).join("")}
        </div>
      </section>

      <section class="look-card yw-card" aria-labelledby="yw-favs-h">
        <h2 class="yw-card__h" id="yw-favs-h">Always in, when it fits</h2>
        ${favs.length ? `<ul class="yw-favs">${favs.map(id => `<li><span>${esc(byId.get(id)?.name || id)}</span>
          <button class="btn btn-ghost yw-inline" data-unfav="${id}" aria-label="Take out ${esc(byId.get(id)?.name || id)}">Take out</button></li>`).join("")}</ul>`
          : `<p class="yw-hint">An exercise you like to do whenever this day comes round.</p>`}
        ${favs.length < 6 ? `
          <label class="yw-label" for="yw-fav-in">Add an exercise</label>
          <div class="yw-row">
            <input class="yw-input" id="yw-fav-in" list="yw-fav-list" autocomplete="off" placeholder="Start typing a name">
            <button class="btn btn-secondary" id="yw-fav-add">Add</button>
          </div>
          <datalist id="yw-fav-list">${EXERCISES.map(e => `<option value="${esc(e.name)}"></option>`).join("")}</datalist>
          <p class="yw-error" id="yw-fav-error" role="alert"></p>` : ""}
      </section>`;
  }

  // ── wiring ──────────────────────────────────────────────────────────
  function wire() {
    const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
    $$("[data-go-route]").forEach(b => b.addEventListener("click", () => router.navigate(b.dataset.goRoute)));
    // P-26. A day that is a session they built: change it where it was built.
    $("#yw-edit-saved")?.addEventListener("click", () => { const t = cur(); if (!t?.saved) return; router.buildStart = { editId: t.saved, returnTo: "your-week" }; router.navigate("build-session"); });
    $$("[data-back]").forEach(b => b.addEventListener("click", () => { draft = null; go(b.dataset.back); }));

    // start
    $$("[data-start]").forEach(b => b.addEventListener("click", () => { picked = []; trendPick = null; go("pick"); }));
    // P-21. Follow a fitness trend: which, then the activity where it needs one, then the days.
    $$("[data-trendway]").forEach(b => b.addEventListener("click", () => { trendPick = null; go("trend"); }));
    $$("[data-trend]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.trend;
      const had = (store.get("trends") || []).find(x => x && x.id === id);
      trendPick = { id, activity: had?.activity || (id === "cross" ? mainActivityFrom(store.get("activityLog") || []) : null) };
      picked = [];
      go(["zone2", "cross"].includes(id) ? "tact" : "pick");
    }));
    $$("[data-tact]").forEach(b => b.addEventListener("click", () => { trendPick = { ...trendPick, activity: b.dataset.tact }; go("pick"); }));
    $$("[data-ready]").forEach(b => b.addEventListener("click", () => {
      store.set("weekShape", weekFromReady(b.dataset.ready));
      go("week", `${READY_WEEKS.find(r => r.id === b.dataset.ready)?.name} is your week. Tap any day to change it.`);
    }));

    // pick
    $$("[data-pick]").forEach(b => b.addEventListener("click", () => {
      const d = b.dataset.pick;
      picked = picked.includes(d) ? picked.filter(x => x !== d) : [...picked, d];
      render();
      root.querySelector(`[data-pick="${d}"]`)?.focus();
    }));
    $("#yw-pick-go")?.addEventListener("click", () => {
      if (!picked.length) {
        const e = $("#yw-pick-error"); if (e) e.textContent = "Choose at least one day.";
        root.querySelector("[data-pick]")?.focus();
        return;
      }
      if (trendPick) {
        const w = weekFromTrend(trendPick.id, picked, { activity: trendPick.activity });
        if (!w) return;
        const storeId = trendPick.id === "snack" ? null : trendPick.id;
        if (storeId) {
          const had = (store.get("trends") || []).find(x => x && x.id === storeId);
          if (!had) store.startTrend(storeId, trendPick.activity || null);
          else if (trendPick.activity && had.activity !== trendPick.activity) store.changeTrendActivity(storeId, trendPick.activity);
        }
        store.set("weekShape", w);
        const name = WEEK_TRENDS[trendPick.id].name;
        trendPick = null;
        go("week", `${name} is your week. Tap any day to change it.`);
        return;
      }
      const templates = {}, days = {};
      for (const d of DAY_KEYS) {
        if (picked.includes(d)) {
          const t = newTemplate(Object.keys(templates), `${DAY_NAMES[d]} plan`);
          templates[t.id] = t; days[d] = t.id;
        } else days[d] = "rest";
      }
      store.set("weekShape", sanitizeWeekShape({ templates, days, setAt: new Date().toISOString().slice(0, 10) }));
      go("week", "Your week is set. Tap each day to say what it is for.");
    });

    // week
    $$("[data-day]").forEach(b => b.addEventListener("click", () => {
      dayKey = b.dataset.day;
      draft = clone(store.get("weekShape")); curId = null;
      if (!draft.days[dayKey]) {
        const t = newTemplate(Object.keys(draft.templates), `${DAY_NAMES[dayKey]} plan`);
        draft.templates[t.id] = t; setSessions(draft, dayKey, [t.id]);
      }
      go("day");
    }));
    $("#yw-gap-add")?.addEventListener("click", () => {
      const gap = balanceGap(); addGap(gap);
      go("week", gap ? `Added a little ${focusById(gap.focus).label.toLowerCase()} to ${gap.template.name}.` : "");
    });
    $("#yw-gap-leave")?.addEventListener("click", () => { leaveGap(balanceGap()); go("week", "Left as it is this week."); });

    // day
    const ids = () => sessionsOf(draft, dayKey);
    const cur = () => (draft && ids().includes(curId) ? draft.templates[curId] : null);
    // The one shown below becomes another plan, in the same place in the day.
    const swapCur = id => { const l = ids(); setSessions(draft, dayKey, l.length ? l.map(x => (x === curId ? id : x)) : [id]); curId = id; };
    const addOne = id => { setSessions(draft, dayKey, [...ids(), id]); curId = id; };
    const made = (name, extra = {}) => { const t = { ...newTemplate(Object.keys(draft.templates), name), ...extra }; draft.templates[t.id] = t; return t.id; };
    // P-21. A trend day made ordinary: a copy for this day, without the trend.
    $("#yw-untrend")?.addEventListener("click", () => {
      const c = cur(); if (!c) return;
      const copy = { ...clone(c), id: newTemplate(Object.keys(draft.templates)).id, name: `${DAY_NAMES[dayKey]} plan` };
      delete copy.trend;
      draft.templates[copy.id] = copy; swapCur(copy.id);
      render(); root.querySelector("#yw-name")?.focus();
    });
    // The name is kept as it is typed, into the plan on screen; reading it
    // at redraw instead wrote it into whichever plan was on screen next
    // (found by verify-your-week 3g: Tuesday's name onto Monday's plan).
    $("#yw-name")?.addEventListener("input", e => { const t = cur(); if (t) t.name = e.target.value.slice(0, 40); });
    const keepName = () => { const t = cur(); if (t) t.name = t.name.trim() || `${DAY_NAMES[dayKey]} plan`; };
    const redraw = (focusSel) => { render(); if (focusSel) root.querySelector(focusSel)?.focus(); };
    $$("[data-kind]").forEach(b => b.addEventListener("click", () => {
      keepName();
      const k = b.dataset.kind, c = cur();
      if (k === "rest") { setSessions(draft, dayKey, []); curId = null; }
      else if (k === "session" && (!c || c.own || c.saved || c.walk)) swapCur(made(`${DAY_NAMES[dayKey]} plan`));
      else if (k === "own" && !(c && c.own)) {
        // D-7. A day of an imported plan, one not on this day already; else all of them.
        const g = ownGroups().find(x => !ids().some(id => draft.templates[id].own === x)) || null;
        swapCur(g ? ownTemplateIn(draft, g) : made("My exercises", { own: "all" }));
      } else if (k === "walk" && !(c && c.walk)) swapCur(made("Mindful walk", { walk: "mindful" }));
      redraw(`[data-kind="${k}"]`);
    }));
    $$("[data-own]").forEach(b => b.addEventListener("click", () => {
      const t = cur(); if (!t) return;
      const was = t.own;
      if (was === b.dataset.own) return;
      // Which list this day has, not what other days have: a list shared with another day is left as it is there.
      if (daysOf(draft, t.id).length > 1) {
        const g = b.dataset.own;
        swapCur(g === "all" ? made("My exercises", { own: "all" }) : ownTemplateIn(draft, g));
        redraw(null);
        [...root.querySelectorAll("[data-own]")].find(x => x.dataset.own === g)?.focus();
        return;
      }
      t.own = b.dataset.own;
      // The name follows the choice until the person has named it.
      if (!t.name || t.name === was || t.name === "My exercises" || t.name === "All of them") t.name = t.own === "all" ? "My exercises" : t.own;
      redraw(null);
      [...root.querySelectorAll("[data-own]")].find(x => x.dataset.own === t.own)?.focus();
    }));
    // MANY-A-DAY. What is on the day: which is shown, its order, every day, off, and as well.
    const after = () => { redraw(null); (root.querySelector("#yw-on-h") || root.querySelector("#yw-name"))?.focus(); };
    $$("[data-cur]").forEach(b => b.addEventListener("click", () => { keepName(); curId = b.dataset.cur; redraw(`[data-cur="${curId}"]`); }));
    $$("[data-up]").forEach(b => b.addEventListener("click", () => {
      keepName();
      const l = ids(), i = l.indexOf(b.dataset.up), id = l[i];
      l.splice(i, 1); l.splice(i - 1, 0, id);
      setSessions(draft, dayKey, l);
      redraw(null); setStatus(`${draft.templates[id].name} is number ${i}.`);
      (root.querySelector(`[data-up="${id}"]`) || root.querySelector(`[data-cur="${id}"]`))?.focus();
    }));
    $$("[data-off]").forEach(b => b.addEventListener("click", () => {
      keepName(); const name = draft.templates[b.dataset.off].name;
      setSessions(draft, dayKey, ids().filter(id => id !== b.dataset.off));
      after(); setStatus(`${name} is off ${DAY_NAMES[dayKey]}.`);
    }));
    $$("[data-every]").forEach(b => b.addEventListener("click", () => {
      keepName();
      const id = b.dataset.every, all = daysOf(draft, id).length === 7;
      const full = all ? [] : DAY_KEYS.filter(d => !sessionsOf(draft, d).includes(id) && sessionsOf(draft, d).length >= MAX_A_DAY);
      for (const d of DAY_KEYS) {
        if (d === dayKey || full.includes(d)) continue;
        const l = sessionsOf(draft, d);
        // On: first in the day where this day has it first, else last. Off: this day keeps it.
        if (all) setSessions(draft, d, l.filter(x => x !== id));
        else if (!l.includes(id)) setSessions(draft, d, ids()[0] === id ? [id, ...l] : [...l, id]);
      }
      redraw(`[data-every="${id}"]`);
      setStatus(all ? `Only on ${DAY_NAMES[dayKey]} now.` : full.length ? `On every day but ${full.map(d => DAY_NAMES[d]).join(" and ")}, which ${full.length > 1 ? "are" : "is"} full.` : "On every day.");
    }));
    $$("[data-add-own]").forEach(b => b.addEventListener("click", () => { keepName(); addOne(ownTemplateIn(draft, b.dataset.addOwn)); after(); }));
    $$("[data-add-plan]").forEach(b => b.addEventListener("click", () => { keepName(); addOne(b.dataset.addPlan); after(); }));
    $$("[data-add]").forEach(b => b.addEventListener("click", () => {
      keepName();
      addOne(b.dataset.add === "walk" ? made("Mindful walk", { walk: "mindful" }) : made(`${DAY_NAMES[dayKey]} plan`));
      after();
    }));
    $$("[data-walk]").forEach(b => b.addEventListener("click", () => {
      const t = cur(), was = walkById(t.walk).label;
      t.walk = b.dataset.walk;
      if (!t.name || t.name === was) t.name = walkById(t.walk).label;   // the name follows until the person has named it
      redraw(`[data-walk="${t.walk}"]`);
    }));
    $$("[data-use]").forEach(b => b.addEventListener("click", () => { keepName(); swapCur(b.dataset.use); redraw("#yw-name"); }));
    $("#yw-own")?.addEventListener("click", () => {
      keepName();
      const t = cur();
      const copy = { ...clone(t), id: newTemplate(Object.keys(draft.templates)).id, name: `${t.name} (${DAY_SHORT[dayKey]})` };
      draft.templates[copy.id] = copy; swapCur(copy.id);
      redraw("#yw-name");
    });
    $$("[data-mix]").forEach(b => b.addEventListener("click", () => {
      const m = cur().mix.find(x => x.focus === b.dataset.mix); m.level = Number(b.dataset.level);
      redraw(`[data-mix="${b.dataset.mix}"][data-level="${b.dataset.level}"]`);
    }));
    $$("[data-unmix]").forEach(b => b.addEventListener("click", () => {
      const t = cur(); t.mix = t.mix.filter(x => x.focus !== b.dataset.unmix); redraw("#yw-mix-h");
    }));
    $$("[data-addmix]").forEach(b => b.addEventListener("click", () => {
      const t = cur(); if (t.mix.length < 4) t.mix.push({ focus: b.dataset.addmix, level: 1 });
      redraw(`[data-mix="${b.dataset.addmix}"][data-level="1"]`);
    }));
    $$("[data-int]").forEach(b => b.addEventListener("click", () => { cur().intensity = b.dataset.int; redraw(`[data-int="${b.dataset.int}"]`); }));
    $$("[data-mins]").forEach(b => b.addEventListener("click", () => { cur().mins = Number(b.dataset.mins); redraw(`[data-mins="${b.dataset.mins}"]`); }));
    $$("[data-place]").forEach(b => b.addEventListener("click", () => { cur().place = b.dataset.place; redraw(`[data-place="${b.dataset.place}"]`); }));
    $$("[data-extra]").forEach(b => b.addEventListener("click", () => {
      const t = cur(), x = b.dataset.extra;
      t.extras = t.extras.includes(x) ? t.extras.filter(e => e !== x) : [...t.extras, x];
      redraw(`[data-extra="${x}"]`);
    }));
    $$("[data-unfav]").forEach(b => b.addEventListener("click", () => {
      const t = cur(); t.favourites = t.favourites.filter(f => f !== b.dataset.unfav); redraw("#yw-favs-h");
    }));
    $("#yw-fav-add")?.addEventListener("click", () => {
      const inp = $("#yw-fav-in");
      const ex = byName.get((inp?.value || "").trim().toLowerCase());
      if (!ex) { const e = $("#yw-fav-error"); if (e) e.textContent = "Choose an exercise from the list."; inp?.focus(); return; }
      const t = cur(); if (!t.favourites.includes(ex.id)) t.favourites.push(ex.id);
      redraw("#yw-fav-in");
    });
    $("#yw-save")?.addEventListener("click", () => {
      keepName();
      // Day plans no day uses any more are let go.
      const saved = sanitizeWeekShape(dropUnused(draft));
      // P-41 S2 rule 4: two hard days a week at most in the 16-17 version.
      if (saved && isYoung() && hardDaysInWeek(saved) > HARD_DAYS_MOST) {
        // MANY-A-DAY: the hard one, if another of the day's is on screen.
        const hard = ids().find(id => draft.templates[id].intensity === "hard" && !draft.templates[id].own && !draft.templates[id].walk && !draft.templates[id].saved);
        if (!$("#yw-int-error") && hard) { curId = hard; render(); }
        const e = root.querySelector("#yw-int-error");
        if (e) e.textContent = "That would be more than two hard days this week. Choose an easier level for this day.";
        root.querySelector("#yw-int-h")?.scrollIntoView?.({ block: "center" });
        return;
      }
      if (saved) store.set("weekShape", saved);
      const name = DAY_NAMES[dayKey];
      draft = null;
      go("week", `Saved ${name}.`);
    });
  }

  function setStatus(msg) { status = msg; const el = root?.querySelector("#yw-status"); if (el) el.textContent = msg; }

  function onUnmount() { root = null; }

  return { mount, onUnmount };
}
