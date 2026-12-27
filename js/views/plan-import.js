/**
 * js/views/plan-import.js
 * 27 Dec 2026 v10
 *
 * v10 - MANY-A-DAY (Graeme, 27 Dec: "I copied and pasted the daily morning
 *   and 3 gym sessions ... then choose the days, then I have to re-choose the
 *   days. That's not helpful or smart"). Which days?: a day can go to any
 *   number of lists (giving Tuesday to Gym A took it off Morning 15, without
 *   a word); each list has Every day; the days the plan gave are chosen
 *   already, and the screen comes straight up when it gave them all; a list
 *   already in the week shows its days. What a day has stays: the list goes
 *   with it. The review says which days it read.
 *
 * 18 Dec 2026 v9
 *
 * v9 - N12 PLAN-INTO-WEEK (N9 Q3; mock-up 17 Dec, Graeme: "Like the mock up",
 *   and yes to offering it for any plan with 2 or more lists not On Home).
 *   Added to My exercises offers Choose their days; Which days? has one row
 *   of days a list (a day already planned says what it is, and what choosing
 *   it replaces); Put them in my week makes each chosen day that list (a My
 *   exercises day, as if chosen by hand), and with no week yet the others are
 *   rest. Not now and Back change nothing.
 *
 * 17 Dec 2026 v8
 *
 * v8 - N10 INTERVALS. A timed line whose note says intervals ("finisher: 30s
 *   hard, 60s easy, repeat") is added with `intervals` (Schema v1.149), with
 *   or without the yes to health answers; the note follows the health rule.
 *
 * 17 Dec 2026 v7
 *
 * v7 - N9 Q2 (Graeme, 17 Dec: "Agreed"). Without the yes to health answers,
 *   the line saying a plan's notes aren't kept is at the top of Here's what I
 *   read, before anything is ticked (it was at the bottom). The rule itself
 *   is unchanged.
 *
 * 17 Dec 2026 v6
 *
 * v6 - N9 PHYSIO-WALK (Graeme, 16 Dec). (e) LIST-WORDS: Here's what I read
 *   counts lists, not days ("56 exercises in 8 lists"), and asks for a
 *   Name for this list (a plan's parts are lists: Coffee Snack, Desk
 *   Break). (f) EVERY-DAY-POINTER: Added to My exercises says, in one line,
 *   that a list done every day goes On Home in My exercises
 *   (EVERY_DAY_LINE, data/little-and-often.js; Your week says the same).
 *   The paste hint says "Lists or sessions on their own line".
 *
 * 24 Nov 2026 v5
 *
 * v5 - P-44 S4. A link sent back by a physio or trainer, pasted here, opens
 *   What your physio or trainer changed (not read as a plan).
 *
 * v4 - P-25 HOW-TO GUIDES. Guide markers only: Your plan (plan-text), Read
 *   my plan (read-plan), Add the ticked ones (add-ticked) and Put them into
 *   your week (into-week). Nothing else changes.
 *
 * v3 - P-33 PLAN-SHARE. A day read with "On Home: mornings" (as Share your
 *   plan writes it) says so under its name, and adding it puts that list
 *   On Home for that part of the day (P-31), so a plan shared with a
 *   physio or trainer comes back as it went.
 *
 * v2 - STAGE PATH Session 9 (CLOSE; P-12 F5; Graeme, 31 Oct: "‹ Back"). On
 *   the Plan, every way back says "‹ Back" (it said "← Back", "← My
 *   exercises" and the step's name), its spoken name saying where it goes.
 *   Free's page (See the Plan) unchanged.
 *
 * 05 Oct 2026 v1
 *
 * D-7 PLAN-IMPORT. "Add a plan you already have" (the Plan). Paste a plan
 * from a trainer, a class, another app or an AI; the app finds the
 * exercises with rules (data/plan-reader.js), shows what it read, and adds
 * what the person ticks to My exercises, each day as its own group.
 * If it cannot read much, it offers a template to take back to whoever
 * wrote the plan.
 *
 * Screens, each with an h1 that takes focus:
 *   paste     what it takes in (the health rules, always shown), the box,
 *             Read my plan, Get the template
 *   review    each day: its name (editable), each exercise with what it
 *             matched, Which is it? for a near match, the amount (editable),
 *             a tick; what was not taken in; Add to My exercises
 *   done      what was added; Open My exercises, Put them into your week
 *   template  the template, Copy, and what to do with it
 *
 * The pasted text lives only in this screen's memory and is dropped when
 * the plan is added or the screen is left (health rule H2).
 *
 * WCAG 2.2 AA: real checkboxes, radios and inputs with labels; groups in
 * fieldsets with legends; errors in role="alert" and focused; a status
 * line for what happened; nothing by colour alone.
 */

import { store } from "../store.js";
import { isPremium } from "../auth.js";
import { healthAllowed } from "../data/health-consent.js";
import { lineIcon } from "../data/line-icons.js";
import { setOnHome, onHomeFor, EVERY_DAY_LINE } from "../data/little-and-often.js";
import { DAY_KEYS, DAY_NAMES, DAY_SHORT, sanitizeWeekShape, sessionsOf, setSessions, dropUnused, ownTemplateIn, MAX_A_DAY } from "../data/week-shape-model.js";
import { readIntervals } from "../data/intervals.js";

/** N10. A timed line whose note says intervals (30s hard, 60s easy, repeat): kept as intervals, not a health answer. */
function timedIntervals(a, note) {
  const iv = a && a.secs ? readIntervals(note) : null;
  return iv && iv.reduce((s, p) => s + p.secs, 0) < a.secs ? { intervals: iv } : {};
}

/** v3 (P-33). How a day's On Home choice reads. */
const ON_HOME_WORDS = { morning: "mornings", evening: "evenings", any: "any time" };
import {
  readPlan, findAmount, amountOk, amountText, repsString, exerciseById, HEALTH_LINES, TEMPLATE, LIMITS,
} from "../data/plan-reader.js";

const esc = s => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function PlanImportView(router) {
  let root = null;
  let screen = "paste";
  let text = "";          // H2: in memory only
  let plan = null;        // what readPlan found, with the person's edits
  let added = null;       // { count, days }
  let picks = null;       // v10: list -> [days], on Which days?
  let status = "";
  let error = "";

  function mount(container) {
    root = container;
    screen = "paste"; plan = null; added = null; status = ""; error = "";
    render();
  }

  function go(next, msg = "") { if (next !== "days") picks = null; else if (!picks) picks = startPicks(); screen = next; status = msg; error = ""; render(); }   // N12: leaving Which days? forgets its taps

  function header(label, back) {
    return `<div class="yw-header"><button class="btn btn-ghost yw-back plan-back" data-back="${back}">‹ Back</button></div>`;
  }

  function rulesCard() {
    return `<section class="look-card yw-card pi-rules" aria-labelledby="pi-rules-h">
      <h2 class="yw-card__h" id="pi-rules-h">What I take in</h2>
      <ul class="pi-rules__list">
        <li>${esc(HEALTH_LINES.takes)}</li>
        <li>${esc(HEALTH_LINES.stays)}</li>
        <li>${esc(HEALTH_LINES.yours)}</li>
        <li>${esc(HEALTH_LINES.kept)}</li>
      </ul>
    </section>`;
  }

  function render() {
    if (!root) return;
    if (!isPremium()) {
      root.innerHTML = `<div class="view yw-view">
        <div class="yw-header"><button class="btn btn-ghost yw-back" data-route-to="today">← Home</button></div>
        <h1 class="yw-title" tabindex="-1">Add a plan you already have</h1>
        <p class="yw-sub">Bringing in a plan you already have, and giving its days a place in your week, is part of the Plan.</p>
        <button class="btn btn-primary btn-large btn-full" data-route-to="upgrade">See the Plan</button>
      </div>`;
      wire(); return;
    }
    const body = screen === "review" ? renderReview()
      : screen === "done" ? renderDone()
      : screen === "days" ? renderDays()
      : screen === "template" ? renderTemplate()
      : renderPaste();
    root.innerHTML = `<div class="view yw-view pi-view">${body}<p class="sr-only" role="status" id="pi-status">${esc(status)}</p></div>`;
    wire();
    root.querySelector(".yw-title")?.focus?.({ preventScroll: true });
  }

  // ── paste ───────────────────────────────────────────────────────────
  function renderPaste() {
    return `
      <div class="yw-header"><button class="btn btn-ghost yw-back plan-back" data-route-to="back">‹ Back</button></div>
      <h1 class="yw-title" tabindex="-1">Add a plan you already have</h1>
      <p class="yw-sub">From a trainer, a class, another app or an AI. Paste it below and I'll find the exercises in it.</p>
      ${rulesCard()}
      <label class="yw-label" for="pi-text">Your plan</label>
      <textarea class="yw-input pi-text" id="pi-text" data-guide-target="plan-text" rows="10" maxlength="${LIMITS.text}" aria-describedby="pi-text-hint pi-error"
        autocomplete="off" spellcheck="false">${esc(text)}</textarea>
      <p class="yw-hint" id="pi-text-hint">One exercise to a line works best, with its amount: "Goblet squat 3 x 10". Lists or sessions on their own line: "Session A".</p>
      <p class="yw-error" id="pi-error" role="alert">${esc(error)}</p>
      <button class="btn btn-primary btn-large btn-full" id="pi-read" data-guide-target="read-plan">Read my plan</button>
      <button class="yw-way" data-go="template">
        <span class="kind-tile k-blue">${lineIcon("list")}</span>
        <span class="yw-way__text"><span class="yw-way__name">Get the template</span>
          <span class="yw-way__line">Send it to whoever wrote your plan, a trainer or an AI, to write it out in a form I can read.</span></span>
      </button>`;
  }

  // ── review ──────────────────────────────────────────────────────────
  function renderReview() {
    const ownGroups = new Set((store.get("prescribedExercises") || []).map(e => e.group).filter(Boolean));
    const n = plan.days.reduce((k, d) => k + d.items.length, 0);
    return `
      ${header("Back", "paste")}
      <h1 class="yw-title" tabindex="-1">Here's what I read</h1>
      <p class="yw-sub">${n} exercise${n === 1 ? "" : "s"} in ${plan.days.length} ${plan.days.length === 1 ? "list" : "lists"}. The ticked ones go into My exercises, each list under its own name. Amounts are sets x reps, or sets x seconds.</p>
      ${!healthAllowed() && plan.days.some(d => d.items.some(i => i.note)) ? `<p class="yw-note" id="pi-notes-kept">Notes from the plan are kept only if you have said I can keep health answers, as with notes you type into My exercises.</p>` : ""}
      ${!plan.readable ? `
        <section class="look-card yw-card" aria-labelledby="pi-hard-h">
          <h2 class="yw-card__h" id="pi-hard-h">I couldn't read much of this</h2>
          <p class="yw-card__p">The template shows whoever wrote it how to set it out so I can.</p>
          <button class="btn btn-secondary" data-go="template">Get the template</button>
        </section>` : ""}
      <section class="look-card yw-card" aria-label="What I take in">
        <p class="yw-card__p">${esc(HEALTH_LINES.takes)} ${esc(HEALTH_LINES.stays)}</p>
      </section>
      ${plan.days.map((d, di) => `
        <section class="pi-day" aria-labelledby="pi-day-h-${di}">
          <h2 class="pi-day__h" id="pi-day-h-${di}">${esc(d.name)}</h2>
          <label class="yw-label" for="pi-day-${di}">Name for this list</label>
          <input class="yw-input" id="pi-day-${di}" data-dayname="${di}" maxlength="40" value="${esc(d.name)}" autocomplete="off">
          ${ownGroups.has(d.name) ? `<p class="yw-note">${esc(d.name)} is already in My exercises: adding replaces it.</p>` : ""}
          ${d.on ? `<p class="yw-note">${esc(dayWords(d.on))}, as the plan says.</p>` : ""}
          ${d.onHome ? `<p class="yw-note">On Home, ${esc(ON_HOME_WORDS[d.onHome] || "any time")}, as the plan says.</p>` : ""}
          <ul class="pi-items">${d.items.map((it, ii) => renderItem(it, di, ii)).join("")}</ul>
        </section>`).join("")}
      ${plan.notRead.length ? `
        <details class="look-card yw-card pi-not">
          <summary>Not taken in (${plan.notRead.length})</summary>
          <ul>${plan.notRead.map(l => `<li>${esc(l)}</li>`).join("")}</ul>
        </details>` : ""}
      <p class="yw-error" id="pi-error" role="alert">${esc(error)}</p>
      <button class="btn btn-primary btn-large btn-full" id="pi-add" data-guide-target="add-ticked">Add the ticked ones to My exercises</button>`;
  }

  function renderItem(it, di, ii) {
    const key = `${di}-${ii}`;
    const lib = it.chosen ? exerciseById(it.chosen) : null;
    const shown = lib ? lib.name : it.name;
    const kind = it.match.kind;
    return `<li class="pi-item${it.take ? " is-on" : ""}">
      <div class="pi-item__take">
        <input type="checkbox" id="pi-take-${key}" data-take="${key}" ${it.take ? "checked" : ""}>
        <label for="pi-take-${key}"><span class="pi-item__name">${esc(shown)}</span></label>
      </div>
      <p class="pi-item__line">You wrote: ${esc(it.line)}</p>
      ${kind === "choose" ? `
        <fieldset class="pi-choose">
          <legend>Which is it?</legend>
          ${it.match.choices.map(id => `<label class="pi-radio"><input type="radio" name="pi-ch-${key}" value="${esc(id)}" data-choose="${key}" ${it.chosen === id ? "checked" : ""}> ${esc(exerciseById(id)?.name || id)}</label>`).join("")}
          <label class="pi-radio"><input type="radio" name="pi-ch-${key}" value="" data-choose="${key}" ${it.take && !it.chosen ? "checked" : ""}> None of these: keep it as I wrote it</label>
        </fieldset>` : ""}
      ${kind === "own" ? `<p class="pi-item__what">I don't know this one. Tick it to keep it as you wrote it: there is no how-to or picture, and I can't tell whether it loads a sore area.</p>` : ""}
      <div class="pi-amt-row">
        <label class="yw-label" for="pi-amt-${key}">Amount</label>
        <input class="yw-input pi-amt" id="pi-amt-${key}" data-amt="${key}" value="${esc(it.amountText)}" autocomplete="off"${it.defaulted || !it.ok ? ` aria-describedby="pi-amt-note-${key}"` : ""}>
      </div>
      ${it.defaulted ? `<p class="yw-hint" id="pi-amt-note-${key}">No amount given: this is the usual for it.</p>`
        : !it.ok ? `<p class="yw-hint pi-warn" id="pi-amt-note-${key}">Check the amount: it is outside what I'd expect.</p>` : ""}
    </li>`;
  }

  // ── done ────────────────────────────────────────────────────────────
  function renderDone() {
    return `
      <div class="yw-header"><button class="btn btn-ghost yw-back plan-back" data-route-to="prescribed" aria-label="Back to My exercises">‹ Back</button></div>
      <h1 class="yw-title" tabindex="-1">Added to My exercises</h1>
      <p class="yw-sub">${added.count} exercise${added.count === 1 ? "" : "s"}, in ${added.days.map(esc).join(", ")}.</p>
      <p class="yw-sub">${esc(HEALTH_LINES.yours)}</p>
      ${(offer().length >= 2 || offer().some(g => added.on[g])) ? `
      <section class="look-card yw-card" aria-labelledby="pi-offer-h">
        <h2 class="yw-card__h" id="pi-offer-h">Your plan has ${offer().length} list${offer().length === 1 ? "" : "s"}</h2>
        <p class="yw-card__p">${esc(andList(offer()))}. Put them on days in your week?</p>
        <button class="btn btn-primary btn-large btn-full" data-go="days" data-guide-target="into-week">Choose their days</button>
      </section>` : ""}
      <p class="yw-hint" id="pi-every-day">${EVERY_DAY_LINE}</p>
      ${(offer().length >= 2 || offer().some(g => added.on[g])) ? "" : `<button class="btn btn-primary btn-large btn-full" data-route-to="your-week" data-guide-target="into-week">Put them into your week</button>`}
      <button class="btn btn-secondary btn-full" data-route-to="prescribed">Open My exercises</button>
      <button class="btn btn-ghost btn-full" data-go="paste">Add another plan</button>`;
  }

  // ── N12: which days ─────────────────────────────────────────────────
  /** The lists just added that aren't On Home: the ones that could go on days. */
  function offer() { return added ? added.days.filter(g => !onHomeFor(g) || onHomeFor(g) === "off") : []; }
  /** v10. The days in words: Every day, or Monday and Thursday. */
  const dayWords = ds => ds.length === 7 ? "Every day" : andList(ds.map(d => DAY_NAMES[d]));
  /** v10. What is chosen to begin with: the plan's own days, else the days the list has in the week already. */
  function startPicks() {
    const w = store.get("weekShape");
    return Object.fromEntries(offer().map(g => [g, added.on[g] ? [...added.on[g]] : w ? DAY_KEYS.filter(d => sessionsOf(w, d).some(id => w.templates[id]?.own === g)) : []]));
  }
  const andList = a => a.length < 2 ? (a[0] || "") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;
  /** What a day of Your week holds besides these lists, in words, or "". */
  function dayNow(w, d) {
    const mine = offer();
    return w ? andList(sessionsOf(w, d).map(id => w.templates[id]).filter(t => !mine.includes(t.own)).map(t => t.name)) : "";
  }
  function renderDays() {
    const w = store.get("weekShape");
    const said = offer().filter(g => added.on[g]).length;
    const both = DAY_KEYS.filter(d => dayNow(w, d) && offer().some(g => picks[g].includes(d)));
    return `
      ${header("Back", "done")}
      <h1 class="yw-title" tabindex="-1">Which days?</h1>
      <p class="yw-sub">${!said ? "Tap the days for each list." : said === offer().length ? "These are the days in your plan. Change any you like." : "The days your plan gave are chosen. Tap the rest."} A day can have more than one.${w ? "" : " Days you leave empty are rest."}</p>
      ${offer().map((g, gi) => {
        const mine = picks[g];
        return `<section class="look-card yw-card" role="group" aria-labelledby="pi-dg-${gi}">
          <h2 class="yw-card__h" id="pi-dg-${gi}">${esc(g)}</h2>
          <div class="yw-chips">
            <button class="yw-chip${mine.length === 7 ? " is-on" : ""}" data-pick-every="${esc(g)}" aria-pressed="${mine.length === 7}">Every day</button>
            ${DAY_KEYS.map(d => {
            const on = mine.includes(d), busy = dayNow(w, d);
            return `<button class="yw-chip${on ? " is-on" : ""}${busy ? " pi-busy" : ""}" data-pick-day="${d}" data-pick-list="${esc(g)}" aria-pressed="${on}">${DAY_SHORT[d]}${busy ? `<span class="sr-only">, has ${esc(busy)}</span>` : ""}</button>`;
          }).join("")}</div>
          ${mine.length ? "" : `<p class="yw-hint">Not on a day: it stays in My exercises.</p>`}
        </section>`;
      }).join("")}
      ${both.map(d => `<p class="yw-note">${DAY_NAMES[d]} has ${esc(dayNow(w, d))} already. It keeps that too.</p>`).join("")}
      <p class="yw-error" id="pi-error" role="alert">${esc(error)}</p>
      <button class="btn btn-primary btn-large btn-full" id="pi-days-save">Put them in my week</button>
      <button class="btn btn-ghost btn-full" data-go="done">Not now</button>`;
  }

  /** The chosen days into Your week: each list goes with whatever else the day holds; with no week yet, the rest are rest. */
  function saveDays() {
    if (!offer().some(g => picks[g].length)) return fail("Choose a day for at least one, or tap Not now.", "[data-pick-day]");
    const had = store.get("weekShape");
    const w = had ? JSON.parse(JSON.stringify(had)) : { templates: {}, days: Object.fromEntries(DAY_KEYS.map(d => [d, "rest"])), setAt: new Date().toISOString().slice(0, 10) };
    const lists = offer();
    // Its place in the day is its place in the plan; what was there already keeps its place, first.
    const next = {};
    for (const d of DAY_KEYS) {
      const was = sessionsOf(w, d);
      const stay = was.filter(id => { const own = w.templates[id].own; return !lists.includes(own) || picks[own].includes(d); });
      const come = lists.filter(g => picks[g].includes(d)).map(g => ownTemplateIn(w, g)).filter(id => !stay.includes(id));
      if (stay.length + come.length > MAX_A_DAY) return fail(`${DAY_NAMES[d]} would have more than ${MAX_A_DAY} sessions, which is the most a day holds. Take one off.`, "[data-pick-day]");
      next[d] = { was, ids: [...stay, ...come] };
    }
    for (const d of DAY_KEYS) if (next[d].ids.length || next[d].was.length) setSessions(w, d, next[d].ids);
    const saved = sanitizeWeekShape(dropUnused(w));
    if (!saved) return fail("That week couldn't be saved. Try again.", "#pi-days-save");
    store.set("weekShape", saved);
    const said = lists.filter(g => picks[g].length).map(g => `${g} ${picks[g].length === 7 ? "every day" : `on ${andList(DAY_KEYS.filter(d => picks[g].includes(d)).map(d => DAY_NAMES[d]))}`}`);
    router.weekNote = `${said.some(x => / and /.test(x)) || lists.some(g => picks[g].length === 7) ? said.join("; ") : andList(said)}.`;
    picks = null;
    router.navigate("your-week");
  }

  // ── template ────────────────────────────────────────────────────────
  function renderTemplate() {
    return `
      ${header("Back", plan ? "review" : "paste")}
      <h1 class="yw-title" tabindex="-1">A template for your plan</h1>
      <p class="yw-sub">Send this to whoever wrote your plan, a trainer or an AI you use, and ask them to write the plan out this way. Then paste what comes back.</p>
      <label class="yw-label" for="pi-template">The template</label>
      <textarea class="yw-input pi-text pi-template" id="pi-template" rows="14" readonly>${esc(TEMPLATE)}</textarea>
      <button class="btn btn-primary btn-large btn-full" id="pi-copy">Copy the template</button>
      ${typeof navigator !== "undefined" && navigator.share ? `<button class="btn btn-secondary btn-full" id="pi-share">Share the template</button>` : ""}
      <p class="yw-hint">Lines starting with # or e.g. are instructions and an example; I skip them.</p>`;
  }

  // ── wiring ──────────────────────────────────────────────────────────
  function wire() {
    const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
    $$("[data-route-to]").forEach(b => b.addEventListener("click", () => {
      const to = b.dataset.routeTo;
      if (to === "back") { if (router.back) router.back(); else router.navigate("your-week"); return; }
      router.navigate(to);
    }));
    $$("[data-back]").forEach(b => b.addEventListener("click", () => go(b.dataset.back)));
    $$("[data-go]").forEach(b => b.addEventListener("click", () => { keepText(); go(b.dataset.go); }));
    const keepText = () => { const t = $("#pi-text:not(.pi-template)"); if (t) text = t.value; };

    $("#pi-read")?.addEventListener("click", () => {
      keepText();
      if (!text.trim()) return fail("Paste your plan into the box first.", "#pi-text");
      // P-44 S4. A link from a physio or trainer (back), or the one sent (out): not a plan to read.
      if (/(^|[#=\s])v1\.[A-Za-z0-9_-]{8,}/.test(text.trim())) {
        router.planBack = text.trim(); text = "";
        return router.navigate("plan-link-back");
      }
      plan = readPlan(text);
      for (const d of plan.days) for (const it of d.items) {
        it.chosen = it.match.kind === "matched" ? it.match.id : null;
        it.amountText = amountText(it.amount);
      }
      if (!plan.days.length) {
        plan = null;
        return fail("I couldn't find any exercises in that. The template shows how to set it out so I can.", "#pi-text");
      }
      go("review", `I read ${plan.days.reduce((k, d) => k + d.items.length, 0)} exercises.`);
    });

    // review
    const itemOf = key => { const [di, ii] = key.split("-").map(Number); return plan.days[di].items[ii]; };
    $$("[data-take]").forEach(b => b.addEventListener("change", () => {
      const it = itemOf(b.dataset.take); it.take = b.checked;
      b.closest(".pi-item")?.classList.toggle("is-on", b.checked);
    }));
    $$("[data-choose]").forEach(b => b.addEventListener("change", () => {
      const it = itemOf(b.dataset.choose); it.chosen = b.value || null; it.take = true;
      const box = root.querySelector(`#pi-take-${b.dataset.choose}`);
      if (box) box.checked = true;
      b.closest(".pi-item")?.classList.add("is-on");
      const name = b.closest(".pi-item")?.querySelector(".pi-item__name");
      if (name) name.textContent = it.chosen ? (exerciseById(it.chosen)?.name || it.name) : it.name;
    }));
    $$("[data-amt]").forEach(b => b.addEventListener("input", () => { itemOf(b.dataset.amt).amountText = b.value; }));
    $$("[data-dayname]").forEach(b => b.addEventListener("input", () => { plan.days[+b.dataset.dayname].name = b.value.replace(/[<>]/g, "").trim().slice(0, 40); }));
    $("#pi-add")?.addEventListener("click", addTicked);
    // v10. A day can go to any number of lists.
    $$("[data-pick-day]").forEach(b => b.addEventListener("click", () => {
      const d = b.dataset.pickDay, g = b.dataset.pickList;
      picks[g] = picks[g].includes(d) ? picks[g].filter(x => x !== d) : [...picks[g], d];
      error = ""; render();
      [...root.querySelectorAll("[data-pick-day]")].find(x => x.dataset.pickDay === d && x.dataset.pickList === g)?.focus();
    }));
    $$("[data-pick-every]").forEach(b => b.addEventListener("click", () => {
      const g = b.dataset.pickEvery;
      picks[g] = picks[g].length === 7 ? [] : [...DAY_KEYS];
      error = ""; render();
      [...root.querySelectorAll("[data-pick-every]")].find(x => x.dataset.pickEvery === g)?.focus();
    }));
    $("#pi-days-save")?.addEventListener("click", saveDays);

    // template
    $("#pi-copy")?.addEventListener("click", async () => {
      const box = $("#pi-template");
      let done = false;
      try { await navigator.clipboard.writeText(TEMPLATE); done = true; } catch { /* fall back below */ }
      if (!done && box) { box.focus(); box.select(); try { done = document.execCommand && document.execCommand("copy"); } catch { done = false; } }
      setStatus(done ? "Copied. Paste it into a message, or into your AI chat." : "The template is selected: copy it from the box.");
    });
    $("#pi-share")?.addEventListener("click", () => { navigator.share({ title: "Alongside plan template", text: TEMPLATE }).catch(() => {}); });
  }

  function setStatus(msg) { status = msg; const el = root.querySelector("#pi-status"); if (el) el.textContent = msg; }

  function fail(msg, focusSel) {
    error = msg;
    const el = root.querySelector("#pi-error"); if (el) el.textContent = msg;
    root.querySelector(focusSel)?.focus();
  }

  function addTicked() {
    const keepNotes = healthAllowed();
    const entries = [], days = [];
    let n = 0;
    for (const [di, d] of plan.days.entries()) {
      const name = (d.name || "").trim();
      if (!name) return fail("Give each day a name.", `#pi-day-${di}`);
      for (const [ii, it] of d.items.entries()) {
        if (!it.take) continue;
        const a = findAmount(it.amountText);
        if (!a || !amountOk(a)) return fail(`Check the amount for ${it.name}: sets x reps, or sets x seconds.`, `#pi-amt-${di}-${ii}`);
        const lib = it.chosen ? exerciseById(it.chosen) : null;
        entries.push({
          id: `px-${Date.now()}-${n++}`,
          exerciseId: lib ? lib.id : null,
          name: (lib ? lib.name : it.name).replace(/[<>]/g, "").slice(0, 60),
          description: "", frequency: "", active: true, completedToday: false, completedAt: null,
          addedAt: new Date().toISOString(),
          sets: a.sets || 1,
          ...(repsString(a) ? { reps: repsString(a) } : {}),
          ...(keepNotes && it.note ? { notes: it.note.slice(0, 200) } : {}),
          ...timedIntervals(a, it.note),
          group: name,
        });
      }
      if (d.items.some(i => i.take)) days.push(name);
    }
    if (!entries.length) return fail("Tick at least one exercise to add.", "[data-take]");
    // A day already there is replaced by the one just read.
    const kept = (store.get("prescribedExercises") || []).filter(e => !days.includes(e.group));
    store.set("prescribedExercises", [...kept, ...entries]);
    // v3 (P-33). On Home, as the plan says, for each day added under its (maybe renamed) name.
    for (const d of plan.days) {
      const name = (d.name || "").trim();
      if (d.onHome && days.includes(name)) setOnHome(name, d.onHome);
    }
    added = { count: entries.length, days, on: Object.fromEntries(plan.days.filter(d => d.on && days.includes((d.name || "").trim())).map(d => [d.name.trim(), d.on])) };
    text = ""; plan = null;   // H2: the pasted words go
    // v10. The plan said when, for every list: straight to its days, chosen already.
    go(offer().length && offer().every(g => added.on[g]) ? "days" : "done", `Added ${entries.length} exercises to My exercises.`);
  }

  function onUnmount() { root = null; text = ""; plan = null; }

  return { mount, onUnmount };
}
