/**
 * views/plan-link-back.js
 * 18 Dec 2026 v5
 *
 * v5 - The suggested arc's lines have their own spacing (.plb-arc__line):
 *   share-view's .pr-range pulls up under a heading, so the aim overlapped
 *   What feeds it (seen in Chromium on the merged v797).
 *
 * 18 Dec 2026 v4
 *
 * v4 - N13 PHYSIO-ARC (Graeme, 18 Dec). A back link may carry a suggested arc
 *   (data/arc-suggest.js suggestionFrom: the app's aims only, never the arc
 *   they already have). After the exercise changes are used or kept (or at
 *   once, when there are none), They suggest an arc: the aim, what feeds it,
 *   how you'd know, who; Take it (a fresh arc, week 1), Change it first (the
 *   arc's set-up, filled in), Leave it. Nothing changes without a tap.
 *
 * 24 Nov 2026 v3
 *
 * v3 - P-46 S6 WORDS. Fewer words before the first button (spec §7: about
 *   15). The meaning kept; anything about safety unchanged.
 *
 * 24 Nov 2026 v2
 *
 * v2 - P-45 THE LIVE LINK. Opened from changes that came through a live
 *   link (router.planBackInbox, "<link>:<msg>"): used or kept, they leave
 *   the waiting list; so do changes that can't be read or change nothing.
 *
 * P-44 THE PHYSIO LINK, S4 BACK (spec docs/specs/alongside_physio-link_23nov2026_v1.md
 * section 3; Graeme, 24 Nov: "Yes please"). The link a physio or trainer
 * sent back, opened from the link itself (app.js) or pasted into Add a plan
 * you already have. The code arrives on router.planBack and is never kept.
 *
 * What they changed, each change in words, all ticked; their line at the
 * top. Use all of it, or the ones ticked, or Keep my list. Using them keeps
 * the list as it was (store.setOwnPrevious) for Put back my old list, 30
 * days. Their notes are kept only with the health consent. The Plan only:
 * Free is told it is the Plan's and nothing is kept.
 *
 * showNotHere(): the app opened by the link with nobody set up in it (an
 * iPhone opens Safari, which keeps none of the Home Screen app's data): say
 * so, offer Copy this link, or set up here instead.
 *
 * WCAG 2.2 AA: one h1 that takes focus; the changes in a fieldset of real
 * checkboxes; the count said in a status line; nothing relies on colour.
 */

import { store } from "../store.js";
import { isPremium } from "../auth.js";
import { healthAllowed } from "../data/health-consent.js";
import { exerciseById } from "../data/plan-reader.js";
import { decodePlan, changesFrom, applyChanges } from "../data/plan-link.js";
import { suggestionFrom, takeSuggestion } from "../data/arc-suggest.js";
import { STRANDS } from "../data/aims.js";
import { arcSetupSuggest } from "./arc-setup.js";

const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const dayOf = iso => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long" });

export function PlanLinkBackView(router) {
  let root = null;
  let code = null;
  let plan = null, changes = [], ticked = new Set();
  let state = "reading";      // reading | bad | out | none | choose | done | kept | arc | free
  let sugg = null;            // v4: their suggested arc, checked, or null
  let arcState = "offer";     // v4: offer | taken | left
  let used = 0;
  let inboxKey = null;        // P-45: from the live link's waiting list
  const done = () => { if (inboxKey) { store.removeLiveInbox(inboxKey); inboxKey = null; } };

  async function mount(el) {
    root = el;
    code = router.planBack || null;
    router.planBack = null;
    inboxKey = router.planBackInbox || null;
    router.planBackInbox = null;
    if (!isPremium()) { state = "free"; render(); return; }
    render();
    const r = await decodePlan(code);
    if (!r.ok) state = "bad";
    else if (r.plan.t !== "back") state = "out";
    else {
      plan = r.plan;
      changes = changesFrom(store.get("prescribedExercises") || [], plan);
      ticked = new Set(changes.map(c => c.id));
      sugg = suggestionFrom(plan.arc); arcState = "offer";
      state = changes.length ? "choose" : sugg ? "arc" : "none";
    }
    if (state !== "choose" && state !== "arc") done();
    render();
  }

  function shell(h1, body) {
    return `<div class="view share-view is-plan">
      <button class="btn btn-ghost pr-back plan-back" id="plb-home" aria-label="Back to Home">‹ Back</button>
      <h1 class="share-title" tabindex="-1">${esc(h1)}</h1>${body}</div>`;
  }

  function render() {
    if (!root) return;
    const acts = (...b) => `<div class="sp-acts">${b.join("")}</div>`;
    const btn = (id, label, primary = false, extra = "") => `<button class="btn ${primary ? "btn-primary" : "btn-secondary"} btn-large btn-full" id="${id}"${extra}>${esc(label)}</button>`;
    let html;
    if (state === "free") html = shell("Changes to your exercises", `<p class="pr-range">These links are part of the Plan. Nothing from the link has been kept.</p>
      ${acts(btn("plb-upgrade", "See the Plan", true), btn("plb-own", "My exercises"))}`);
    else if (state === "reading") html = shell("Changes to your exercises", `<p class="pr-range" role="status">Reading the link…</p>`);
    else if (state === "bad") html = shell("Changes to your exercises", `<p class="pr-range">This link is not complete. Ask for it to be sent again.</p>
      ${acts(btn("plb-own", "My exercises", true))}
      <p class="pr-range">Links from Alongside: Move are long. If it was cut short in a message, ask them to use Copy the link or Email it.</p>`);
    else if (state === "out") html = shell("Changes to your exercises", `<p class="pr-range">This is the link you sent, so it has no changes in it yet. When they press Send back, they get a new link to send you.</p>${acts(btn("plb-own", "My exercises", true))}`);
    else if (state === "none") html = shell("Nothing to change", `<p class="pr-range">${plan.say ? `They wrote: “${esc(plan.say)}” ` : ""}Your exercises already match what they sent back${plan.of ? ` for your list from ${esc(dayOf(plan.of))}` : ""}.</p>${acts(btn("plb-own", "My exercises", true))}`);
    else if (state === "done") html = shell("Your exercises are changed", `<p class="pr-range">${used === 1 ? "One change used." : `${used} changes used.`} Your list as it was is kept for 30 days: <strong>My exercises › Put back my old list</strong>.</p>${arcCard()}${acts(btn("plb-own", "My exercises", !sugg || arcState !== "offer"))}`);
    else if (state === "kept") html = shell("Your list is as it was", `<p class="pr-range">None of their changes to your exercises were used.</p>${arcCard()}${acts(btn("plb-own", "My exercises", arcState !== "offer"))}`);
    else if (state === "arc") html = shell("What your physio or trainer suggested", `${plan.say ? `<figure class="plb-say"><figcaption>They wrote</figcaption><blockquote>${esc(plan.say)}</blockquote></figure>` : ""}<p class="pr-range">Your exercises already match what they sent back.</p>${arcCard()}${acts(btn("plb-own", "My exercises", arcState !== "offer"))}`);
    else {
      const n = ticked.size, all = n === changes.length;
      const noteLost = !healthAllowed() && changes.some(c => c.back && c.back.nt);
      html = shell("What your physio or trainer changed", `
        <p class="pr-range">Changes to your list${plan.of ? ` from ${esc(dayOf(plan.of))}` : ""}, sent back on ${esc(dayOf(plan.at))}. Untick any you don’t want.</p>
        ${plan.say ? `<figure class="plb-say"><figcaption>They wrote</figcaption><blockquote>${esc(plan.say)}</blockquote></figure>` : ""}
        <fieldset class="sh-group sh-parts"><legend class="sh-legend">${changes.length === 1 ? "1 change" : `${changes.length} changes`}</legend>
          ${changes.map((c, i) => `<label class="sh-part"><input type="checkbox" id="plb-c-${i}" data-change="${esc(c.id)}"${ticked.has(c.id) ? " checked" : ""}>
            <span>${c.kind === "changed" ? `<span class="plb-kind">Changed.</span> ` : ""}${esc(c.text)}</span></label>`).join("")}
        </fieldset>
        ${sugg ? `<p class="sp-left" id="plb-arc-next">They also suggest an arc. You’ll see it next.</p>` : ""}
        ${noteLost ? `<p class="sp-left">Their notes are shown here but not kept, because you’ve said the app can’t keep health answers (Settings › Your data).</p>` : ""}
        <p class="sh-status" id="plb-status" role="status" aria-live="polite"></p>
        ${acts(btn("plb-use", n === 0 ? "Tick at least one to use" : all ? "Use all of it" : `Use the ${n} ticked`, true, n === 0 ? " disabled" : ""), btn("plb-keep", "Keep my list"))}`);
    }
    root.innerHTML = html;
    wire();
  }

  /** v4. Their suggested arc, to take, change first, or leave. */
  function arcCard() {
    if (!sugg) return "";
    if (arcState === "taken") return `<p class="sp-left" role="status" id="plb-arc-done">Your arc is now: ${esc(sugg.aim.label)}. It starts at week 1.</p>`;
    if (arcState === "left") return `<p class="sp-left" role="status" id="plb-arc-done">Their suggested arc is left. Your arc is as it was.</p>`;
    const cur = store.get("arc") || {};
    const feeds = sugg.strands.map(id => STRANDS[id].label).join(" \u00b7 ");
    return `<section class="sh-group" id="plb-arc" aria-labelledby="plb-arc-h">
      <h2 class="sh-legend" id="plb-arc-h">${sugg.by ? `${esc(sugg.by)} suggests an arc` : "They suggest an arc"}</h2>
      <p class="plb-arc__line"><strong>${esc(sugg.aim.label)}</strong></p>
      <p class="plb-arc__line">What feeds it: ${esc(feeds)}</p>
      ${sugg.marker ? `<p class="plb-arc__line">How you’d know: “${esc(sugg.marker)}”</p>` : ""}
      <p class="sp-left">${cur.active && cur.aimId ? "Taking it starts a fresh arc, from week 1, in place of the one you have." : "You haven’t set an arc yet."} It’s your choice.</p>
      <div class="sp-acts">
        <button class="btn btn-primary btn-large btn-full" id="plb-arc-take">Take it</button>
        <button class="btn btn-secondary btn-large btn-full" id="plb-arc-change">Change it first</button>
        <button class="btn btn-ghost btn-full" id="plb-arc-leave">Leave it</button>
      </div></section>`;
  }

  function focusTitle() { root?.querySelector("h1")?.focus(); }

  function use() {
    const own = store.get("prescribedExercises") || [];
    const ids = changes.filter(c => ticked.has(c.id)).map(c => c.id);
    if (!ids.length) return;
    store.setOwnPrevious(own.length ? own : null);
    store.set("prescribedExercises", applyChanges(own, plan, ids, { notes: healthAllowed(), known: id => !!exerciseById(id) }));
    used = ids.length; state = "done"; done(); render(); focusTitle();
  }

  function wire() {
    const q = s => root.querySelector(s);
    q("#plb-home")?.addEventListener("click", () => router.navigate("today"));
    q("#plb-own")?.addEventListener("click", () => router.navigate("prescribed"));
    q("#plb-keep")?.addEventListener("click", () => { done(); if (sugg) { state = "kept"; render(); focusTitle(); } else router.navigate("prescribed"); });
    // v4. Their suggested arc.
    q("#plb-arc-take")?.addEventListener("click", () => { takeSuggestion(sugg); arcState = "taken"; done(); render(); root.querySelector("#plb-arc-done")?.setAttribute("tabindex", "-1"); root.querySelector("#plb-arc-done")?.focus(); });
    q("#plb-arc-leave")?.addEventListener("click", () => { arcState = "left"; done(); render(); root.querySelector("#plb-arc-done")?.setAttribute("tabindex", "-1"); root.querySelector("#plb-arc-done")?.focus(); });
    q("#plb-arc-change")?.addEventListener("click", () => { done(); arcSetupSuggest(sugg); router.navigate("arc-setup"); });
    q("#plb-upgrade")?.addEventListener("click", () => router.navigate("upgrade"));
    q("#plb-use")?.addEventListener("click", use);
    root.querySelectorAll("[data-change]").forEach((cb, i) => cb.addEventListener("change", () => {
      if (cb.checked) ticked.add(cb.dataset.change); else ticked.delete(cb.dataset.change);
      render();
      root.querySelector(`#plb-c-${i}`)?.focus();
      const s = root.querySelector("#plb-status");
      if (s) setTimeout(() => { s.textContent = `${ticked.size} of ${changes.length} ticked.`; }, 30);
    }));
    if (!root.contains(document.activeElement)) focusTitle();
  }

  function onUnmount() { root = null; }
  return { mount, onUnmount };
}

/**
 * The link opened where nobody is set up (spec section 6). Rendered into
 * el by app.js before any screen; onSetUp() carries on to onboarding.
 */
export function showNotHere(el, link, onSetUp) {
  el.innerHTML = `<div class="view share-view">
    <h1 class="share-title" tabindex="-1">Changes to your exercises</h1>
    <p class="pr-range">This link has changes to someone’s exercises from their physio or trainer. Alongside: Move isn’t set up in this browser, so there’s nothing here to change.</p>
    <p class="pr-range">On an iPhone, the app on your Home Screen keeps its own data. <strong>Copy this link</strong>, open Alongside: Move from your Home Screen, and paste it into <strong>My exercises › Add a plan you already have</strong>.</p>
    <p class="sh-status" id="plb-status" role="status" aria-live="polite"></p>
    <div class="sp-acts">
      <button class="btn btn-primary btn-large btn-full" id="plb-copy">Copy this link</button>
      <button class="btn btn-secondary btn-large btn-full" id="plb-setup">Set up Alongside: Move here instead</button>
    </div></div>`;
  el.querySelector("#plb-copy").addEventListener("click", async () => {
    const s = el.querySelector("#plb-status");
    try { await navigator.clipboard.writeText(link); s.textContent = "Link copied. Now open Alongside: Move from your Home Screen."; }
    catch { s.textContent = "Copying is not allowed here. Press and hold the address bar to copy the link."; }
  });
  el.querySelector("#plb-setup").addEventListener("click", () => onSetUp());
  el.querySelector("h1").focus();
}
