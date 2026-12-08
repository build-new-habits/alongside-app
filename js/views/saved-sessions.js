/**
 * js/views/saved-sessions.js
 * 08 Dec 2026 v14
 *
 * v14 - N4c HOW-TO GUIDES. Guide marker only: Build a session
 *   (saved-build, for B6), in both of the Plan's states. Nothing on screen
 *   changes.
 *
 * 05 Nov 2026 v13
 *
 * v13 - P-27 TIDY (Graeme, 05 Nov). The empty list's Start today's session
 *   is Home's Let me choose for you (startCoachChoice), not a session of the
 *   builder's own choosing (it built Core while Home offered something else).
 *
 * 02 Nov 2026 v12
 *
 * v12 - P-26 ONE-BUILD-PAGE (Graeme, 02 Nov: Build a session opens from
 *   Library › Saved sessions, and from Edit on any saved session). On the
 *   Plan: a Build a session button under the heading, whether or not any
 *   are kept; Edit opens Build a session with that session (router.
 *   buildStart.editId) in place of the old builder's preview. Free
 *   unchanged (no saved sessions, so no Edit and no button).
 *
 * v11 - STAGE PATH Session 9 (CLOSE; P-12 F3, F4; Graeme, 31 Oct: "24 px,
 *   left"). On the Plan only: the heading at the page size (it was 32 px;
 *   .is-plan), and Edit, Delete and Delete it drawn as buttons (they were
 *   bare words). Free unchanged.
 *
 * 29 Oct 2026 v10
 *
 * v10 - STAGE PATH Session 6 (P-12: one proposal shape on the Plan). Start
 *   on the Plan opens the session as a proposal first (views/path.js: each
 *   movement with its figure and Swap, then Start), as every other way to a
 *   session now does; it starts with its own doses. Free: no saved sessions.
 *
 * v9 - STAGE PATH Session 5 (P-5). Reached from a door on the Plan's Home
 *   (views/path.js sets router.savedStart = { purpose, place }, read once),
 *   the list shows the sessions kept for that door and place, and the ones
 *   kept before doors existed (no purpose: every door's, blueprint C3).
 *   When any are left out, one button shows them all. If none fit, all are
 *   shown. Opened any other way, it is exactly as it was.
 *
 * 17 Oct 2026 v8
 *
 * v8 - D662-7 (Graeme's device check, 13 Oct). Each session's button says
 *   Start; the name is above it and in the button's name for a screen
 *   reader. A long name ("Tuesday 30th September 26") wrapped the button.
 *
 * 13 Oct 2026 v7
 *
 * v7 - A-7 EMPTY-AND-FIRST and A-9 ONE-NAME (Stage AWARD). Headed "Saved
 *   sessions" (was "Your own sessions", one of three names; glossary
 *   decision 1). Empty on the Plan: "Nothing kept yet", where saving is
 *   (Keep to repeat, on the finish; it said "a save on the preview
 *   screen"), and Start today's session. Free's words unchanged.
 *
 *
 * v6 - P21, PLAYERS (persona finding W2-17). Start plays in the coach's
 *   player (workout), one card a move, not the four-page session screen.
 *   "Last done" is read from the log (lastDoneOf) and counted in calendar
 *   days; starting a session no longer marks it done.
 *
 * 28 Sep 2026 v5
 *
 * v5 - Work list 8, OWN-LIST. Find a saved session when you have lots.
 *   From six saved, a labelled search field above the list narrows it
 *   as you type -- by the session's name or by a movement in it, so
 *   "goblet" finds the one with the goblet squat. Newest first holds as
 *   it narrows. The count ("2 of 20 sessions") is said once, politely,
 *   after typing settles, not on every keystroke. Nothing matching says
 *   so and offers Clear the search. The search survives a delete and
 *   is cleared when you leave. Filtering hides rows rather than
 *   re-rendering, so the field keeps focus and the caret. verify-own-list.
 *
 * v4 - SMOOTH-P3b. The movement count is what still exists, not what was
 *   saved (OWN-1, which had been fixed only on Home's card). Reached now
 *   from "Or one you saved (n)" on I know what I want.
 *
 * 08 Sep 2026 v3
 *
 * v3 - SAVED-2. Edit and delete, on Graeme's decision.
 *
 *   Edit hands off to the builder's preview; nothing is edited here.
 *   Delete asks first, in two taps, because nothing here is recoverable
 *   and every row looks alike.
 *
 *   Every control names the SESSION in its accessible name -- four rows
 *   of "Edit" and "Delete" are four identical announcements to somebody
 *   tabbing through, and one of them is destructive. WCAG 2.2 AA 2.4.6.
 *
 *   Focus is moved deliberately at each step: to the confirmation when
 *   it opens, back to the Delete button if they keep it, and to the
 *   heading when the row they were standing in has gone. The h1 carries
 *   tabindex="-1" for that last one, or .focus() is a no-op and focus
 *   falls to the top of the document.
 *
 * 08 Sep 2026 v2
 *
 * v2 - SAVED-1b. A session whose movements have ALL been retired offered
 *   a Start button that did nothing. The handler ends
 *   `if (!exercises.length) return;` -- a silent no-op -- and the warning
 *   above it said the session "will start without them", so the copy
 *   promised precisely what the button refused. A dead control with no
 *   explanation is the shape STUCK-1 was. Found by mounting this view
 *   with ids that resolve to nothing.
 *
 *   No button now, and a line that says why. The row stays: it is still
 *   the person's session, and making it vanish answers a question they
 *   did not ask.
 *
 *   The same silent return sits in today.js's copy of this handler, on
 *   the Home room's featured session. Logged, not changed here.
 *
 * SAVED-1. The list the Your own room has been counting all along.
 *
 * ── WHAT WAS WRONG ─────────────────────────────────────────────────────
 *
 * YOUR-OWN (06 Sep) shipped saving from the build preview and showed the
 * NEWEST saved session on Home, with the rest behind a counted button --
 * "Your other 2 sessions". That button carried
 * `data-route="session-builder"`. It opened the BUILDER: a screen for
 * making a new session, reached by tapping a control that names sessions
 * you already have.
 *
 * And there was nowhere for it to go instead. `savedSessions` was
 * referenced in exactly one file, `today.js`. No list view existed, no
 * route pointed at one, and nothing in the app could show you something
 * you saved a fortnight ago. Graeme, on a handset: "I can't seem to be
 * able to save my own series of sessions. No place for history to exist
 * of recall."
 *
 * A room that counts things it will not show you is worse than one that
 * plainly does not have them, because the count is a promise.
 *
 * ── WHAT THIS IS ───────────────────────────────────────────────────────
 *
 * Every saved session, newest first, in the order `savedSessions()`
 * already returns them. Each one starts from here by the same path
 * today.js uses -- resolve ids against the LIVE library, mark it used,
 * write `generatedSession`, go. One start path, not two: a second copy
 * would be a second thing to keep in step with a library that changes.
 *
 * MISSING MOVEMENTS ARE SAID OUT LOUD. `resolveSavedSession()` has
 * always returned `missing` alongside the exercises, for a reason
 * written into that module: "a session that quietly comes back four
 * movements shorter than the person wrote is worse than one that says
 * so." Its only caller, today.js, destructures `{ exercises }` and drops
 * `missing` on the floor. This view honours what that module already
 * says it does. (today.js is not changed here -- that is its own fix,
 * logged, and this file is not the place to make it silently.)
 *
 * NO DELETE. `deleteSavedSession()` exists in the module with no caller
 * anywhere, and a list is the obvious home for it. It is deliberately
 * not wired up: adding a destructive control to somebody's own authored
 * work is a product decision, not an implementation one. Raised as an
 * option instead.
 *
 * ── TIER ───────────────────────────────────────────────────────────────
 *
 * `savedSessions()` returns [] for a free account by design -- free
 * composes freely, the Plan is what KEEPS it (R4, 20 Aug, which reversed
 * TIER-G on exactly that point). So [] has two entirely different
 * meanings and they must not share a screen. "You have not saved
 * anything yet" told to somebody who cannot save is a lie, and
 * "Upgrade to keep sessions" told to somebody who simply has none is a
 * sales pitch answering a question they did not ask.
 *
 * ── THE TOP-RIGHT CORNER ───────────────────────────────────────────────
 *
 * Nothing is placed there. The escape hatch is fixed, top-right,
 * z-index 10000, and STUCK-1 (08 Sep) was a screen that could not be
 * left because a close control was put under it. The header here follows
 * activity-log.js: h1 on the left, no corner control, nothing to
 * collide. If anything is ever added to that corner on this screen it
 * goes in the `corners` list in verify-hatchoverlap.mjs.
 */

import { daysAgo } from "../data/activity-labels.js";
import { store } from '../store.js';
// 18 Aug 2026, library.js v6. Imported explicitly rather than read as a
// bare name off app.js's window.router: that works in a browser and
// fails anywhere else, which is how verify-prac1 reported the Library's
// navigation broken and was right about the mechanism.
import { router } from '../router.js';
import { doorOfSaved } from './path.js';
import { startCoachChoice } from './plan-home.js';   // P-27
import { isPremium } from '../auth.js';
import {
  savedSessions,
  resolveSavedSession,
  lastDoneOf,
  deleteSavedSession
} from '../data/saved-sessions.js';

/**
 * SAVED-2, 08 Sep 2026. The id whose delete is awaiting confirmation, or
 * null. Ephemeral: deliberately module state and not a store field,
 * because a half-finished confirmation is not something to survive a
 * reload -- coming back to the app to find a delete still poised over a
 * session would be alarming for no gain.
 */
let confirmingDeleteId = null;

/**
 * OWN-LIST. What the person has typed into Find a session. Module state,
 * like confirmingDeleteId: it survives a delete's repaint, and onUnmount
 * clears it, so coming back starts with the whole list.
 */
let query = '';
let announceTimer = null;

/** A search field only once the list is long enough to need one. */
const SEARCH_FROM = 6;

const _norm = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();

/** Everything a person might search a session by: its name and its movements. */
function _haystack(rec) {
  const { exercises } = resolveSavedSession(rec);
  return _norm([rec.name, ...exercises.map(e => e.name)].join(' | '));
}

function _countText(matching, total) {
  if (!_norm(query)) return '';
  return matching ? `${matching} of ${total} sessions` : 'No sessions match';
}

export const centered = false;

function _esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * "3 days ago" rather than a date. The question somebody asks of their
 * own list is how long it has been, not which Tuesday it was.
 */
function _agoLabel(iso) {
  if (!iso) return null;
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return null;
  // P21. Calendar days, as people count them (activity-labels.daysAgo).
  const days = daysAgo(iso);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 7)  return `${days} days ago`;
  if (days < 14) return 'last week';
  if (days < 61) return `${Math.floor(days / 7)} weeks ago`;
  return `${Math.floor(days / 30)} months ago`;
}

function _row(rec) {
  const { exercises, missing } = resolveSavedSession(rec);
  // OWN-1 on the list, 28 Sep 2026. The count was exerciseIds.length --
  // what was SAVED, not what still exists. OWN-1 fixed this on Home's
  // Your own card on 08 Sep and left this copy; with the card gone
  // (SMOOTH-P3a) this list is the only place it is said. Found when
  // verify-yourown 4b moved here.
  const count = exercises.length;

  // SAVED-1b, 08 Sep 2026. EVERY movement gone is not the same as some.
  //
  // The start handler ends `if (!exercises.length) return;` -- a silent
  // no-op. Tapping Start on a session whose movements have all been
  // retired did NOTHING: no navigation, no message, nothing on screen.
  // A dead control with no explanation, which is the shape STUCK-1 was.
  //
  // Worse, the warning above it said the session "will start without
  // them", so the copy promised exactly what the button would not do.
  //
  // So: no Start button when there is nothing to start, and a line that
  // says so plainly. The row stays -- the session is still the person's,
  // and hiding it would answer a question they did not ask.
  const runnable = exercises.length > 0;
  // P21. From the log: finished, not merely started.
  const lastDone = lastDoneOf(rec);

  const facts = [
    rec.durationMins ? `${rec.durationMins} minutes` : null,
    `${count} movement${count === 1 ? '' : 's'}`,
    lastDone ? `Last done ${_agoLabel(lastDone)}` : 'Not done yet'
  ].filter(Boolean);

  // The accessible name carries the same facts the eye gets from the
  // list beneath the title, because a screen reader landing on this
  // button otherwise hears a name with no idea how long it is or
  // whether it has ever been done. WCAG 2.2 AA 2.4.6.
  const startLabel = `Start ${rec.name}. ${facts.join('. ')}.`;

  // Reuses the club-room classes rather than introducing a saved-row set.
  // Those styles already encode the decisions this list needs and the
  // reasons are written into club-rooms.css: facts STACKED one per line
  // because a middle-dot meta string scans as one blob, and .club-room__go
  // carrying a 44px floor for WCAG 2.2 AA 2.5.8 Target Size. A parallel
  // set of classes would be a second set to keep in step with those, and
  // the first divergence would be silent.
  //
  // The name is an <h2> so this list is navigable by heading, which is
  // how a screen reader user moves through a list of things they are
  // looking for one of. It carries the club-room__name class, so it
  // looks identical to the room it was reached from.
  const hay = _haystack(rec);
  const hide = _norm(query) && !hay.includes(_norm(query));
  return `
    <li class="club-room" data-search="${_esc(hay)}"${hide ? ' hidden' : ''}>
      <h2 class="club-room__name">${_esc(rec.name)}</h2>
      <ul class="club-room__facts">
        ${facts.map(f => `<li>${_esc(f)}</li>`).join('')}
      </ul>
      ${!runnable ? `
        <p class="ps-contra-flag" role="status">
          None of the movements in this one are in the library any more,
          so there is nothing left to start. It is still here, and still
          yours — nothing has been deleted.
        </p>
      ` : missing > 0 ? `
        <p class="ps-contra-flag" role="status">
          ${missing} movement${missing === 1 ? '' : 's'} from this session
          ${missing === 1 ? 'is' : 'are'} no longer in the library, so it
          will start without ${missing === 1 ? 'it' : 'them'}.
        </p>
      ` : ''}
      ${runnable ? `
        <button class="btn btn-primary btn-full club-room__go"
                data-saved-id="${_esc(rec.id)}"
                aria-label="${_esc(startLabel)}">
          Start
        </button>
      ` : ''}

      <!--
        SAVED-2. Edit and delete, on Graeme's decision: saved sessions
        should be editable and deletable.

        Every control names the SESSION in its accessible name. Four rows
        of "Edit" and "Delete" are four identical announcements to
        somebody tabbing through, and choosing the wrong one here is
        destructive. WCAG 2.2 AA 2.4.6.
      -->
      ${confirmingDeleteId === rec.id ? `
        <div class="saved-row__confirm" role="group"
             aria-label="Confirm deleting ${_esc(rec.name)}">
          <p class="saved-row__confirm-text" role="status">
            Delete ${_esc(rec.name)}? This cannot be undone.
          </p>
          <button class="btn btn-secondary btn-full"
                  data-delete-cancel="${_esc(rec.id)}"
                  aria-label="Keep ${_esc(rec.name)}">Keep it</button>
          <button class="btn ${isPremium() ? 'btn-secondary' : 'btn-ghost'} btn-full saved-row__danger"
                  data-delete-confirm="${_esc(rec.id)}"
                  aria-label="Yes, delete ${_esc(rec.name)} permanently">
            Delete it
          </button>
        </div>
      ` : `
        <div class="saved-row__actions">
          <button class="btn ${isPremium() ? 'btn-secondary' : 'btn-ghost'}" data-edit-id="${_esc(rec.id)}"
                  aria-label="Edit ${_esc(rec.name)}">Edit</button>
          <button class="btn ${isPremium() ? 'btn-secondary' : 'btn-ghost'}" data-delete-id="${_esc(rec.id)}"
                  aria-label="Delete ${_esc(rec.name)}">Delete</button>
        </div>
      `}
    </li>
  `;
}

// P-5. The door this list was opened from, if any (router.savedStart, read once; cleared on leaving).
let doorFilter = null;
const _fits = (r, f) => (r.purpose == null || r.purpose === f.purpose) && (!f.place || r.place == null || r.place === f.place);

export function render() {
  if (router.savedStart) { doorFilter = router.savedStart; router.savedStart = null; }
  const all = savedSessions();
  const fit = doorFilter ? all.filter(r => _fits(r, doorFilter)) : all;
  const list = fit.length ? fit : all;
  const hidden = all.length - list.length;

  // Two different empty states. See the TIER note in the file header.
  if (!list.length) {
    return isPremium()
      ? `
        <div class="view saved-sessions-view is-plan">
          <div class="view-header">
            <!-- SAVED-2. tabindex="-1" so focus can be SENT here after a delete
             removes the row the person was standing in. Without it .focus()
             is a no-op and focus falls to the top of the document, which on
             a long list means starting the page again. Negative, so it never
             enters the tab order. All three states carry it: a heading that
             is focusable on one screen and not another is a difference with
             no reason behind it. -->
        <h1 tabindex="-1">Saved sessions</h1>
            <button type="button" class="btn btn-secondary saved-build" id="saved-build" data-guide-target="saved-build">Build a session</button>
          </div>
          <!-- A-7 (v7). Heading, one line, one action. It pointed to "a save
               on the preview screen"; since A-5 the save is the finish's
               Keep to repeat. -->
          <section class="card own-empty" aria-labelledby="own-empty-h">
            <h2 id="own-empty-h" class="own-empty__h">Nothing kept yet</h2>
            <p>When a session goes well, choose Keep to repeat when you finish, and it will be here.</p>
            <button class="btn btn-primary" id="saved-empty-start">Start today’s session</button>
          </section>
        </div>
      `
      : `
        <div class="view saved-sessions-view">
          <div class="view-header">
            <h1 tabindex="-1">Saved sessions</h1>
          </div>
          <div class="card">
            <p>You can build your own sessions on any plan. Keeping them is
               part of the Plan tier, so this list stays empty until then.</p>
          </div>
        </div>
      `;
  }

  // OWN-LIST. A list shrunk below the threshold loses its field, so the
  // search it held goes too -- a filter nobody can see is a trap.
  const searchable = list.length >= SEARCH_FROM;
  if (!searchable) query = '';
  const q = _norm(query);
  const matching = q ? list.filter(r => _haystack(r).includes(q)).length : list.length;

  return `
    <div class="view saved-sessions-view${isPremium() ? ' is-plan' : ''}">
      <div class="view-header">
        <h1 tabindex="-1">Saved sessions</h1>
        <p class="text-secondary">
          ${hidden ? `${list.length} kept for this, newest first.` : `${list.length} saved, newest first.`}
        </p>
        ${hidden ? `<button type="button" class="btn btn-secondary" data-own-all>Show all ${all.length}</button>` : ''}
        ${isPremium() ? '<button type="button" class="btn btn-secondary saved-build" id="saved-build" data-guide-target="saved-build">Build a session</button>' : ''}
      </div>

      ${searchable ? `
        <div class="own-search" role="search">
          <label for="own-search" class="own-search__label">Find a session</label>
          <input id="own-search" type="search" class="form-input own-search__input"
                 autocomplete="off" autocapitalize="none" spellcheck="false"
                 enterkeyhint="search"
                 placeholder="A name, or a movement in it"
                 aria-describedby="own-count"
                 value="${_esc(query)}">
          <p id="own-count" class="own-search__count" aria-live="polite"
             data-own-count>${_esc(_countText(matching, list.length))}</p>
        </div>
      ` : ''}

      <div class="card own-search__none" data-own-none${q && !matching ? '' : ' hidden'}>
        <p>No saved session has “<span data-own-q>${_esc(query.trim())}</span>” in its name or its movements.</p>
        <button type="button" class="btn btn-secondary" data-own-clear>Clear the search</button>
      </div>

      <ul class="club-rooms" style="list-style:none;padding:0;">
        ${list.map(_row).join('')}
      </ul>
    </div>
  `;
}

export function onMount() {
  const root = document.getElementById('main-content');
  if (!root) return;

  // A-7 (v7). The empty list's one action: the coach's session, through
  // today's check-in when there has not been one (Home's Tell me what to do).
  root.querySelector('#saved-empty-start')?.addEventListener('click', () => startCoachChoice(router));

  // OWN-LIST. Filter in place: hiding rows, not repainting, so the field
  // keeps its focus and caret while somebody types.
  const field = root.querySelector('#own-search');
  const applyFilter = () => {
    const q = _norm(query);
    const rows = [...root.querySelectorAll('.club-rooms > li[data-search]')];
    let matching = 0;
    rows.forEach(li => {
      const hit = !q || li.dataset.search.includes(q);
      li.hidden = !hit;
      if (hit) matching++;
    });
    const none = root.querySelector('[data-own-none]');
    if (none) {
      none.hidden = !(q && matching === 0);
      const shownQ = none.querySelector('[data-own-q]');
      if (shownQ) shownQ.textContent = query.trim();
    }
    // Said once, after typing settles: a live region rewritten on every
    // keystroke is read out on every keystroke.
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => {
      const live = root.querySelector('[data-own-count]');
      if (live) live.textContent = _countText(matching, rows.length);
    }, 400);
  };
  field?.addEventListener('input', () => { query = field.value; applyFilter(); });
  root.querySelector('[data-own-clear]')?.addEventListener('click', () => {
    query = '';
    if (field) { field.value = ''; field.focus(); }
    applyFilter();
  });

  // SAVED-1. The same start path today.js uses, deliberately identical:
  // resolve against the LIVE library so a saved session picks up safety
  // corrections instead of carrying a frozen copy of the database, mark
  // it used, then hand over. An exercise that has since gone is dropped
  // and the session still starts -- refusing would punish somebody for a
  // library change they did not make.
  root.querySelectorAll('[data-saved-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rec = savedSessions().find(s => s.id === btn.dataset.savedId);
      if (!rec) return;
      // P-6 / P-12. The Plan: the proposal first (figures and Swap), then the player.
      if (isPremium()) { router.pathStart = { door: doorOfSaved(rec), saved: rec.id }; router.navigate('path'); return; }
      const { exercises } = resolveSavedSession(rec);
      if (!exercises.length) return;
      // P21: starting is not doing; "last done" comes from the log.
      store.set('generatedSession', {
        session: {
          id:          rec.sessionType || 'own',
          title:       rec.name,
          duration:    rec.durationMins ? `${rec.durationMins} mins` : null,
          exercises,
          sessionType: rec.sessionType || null
        },
        builtAt: new Date().toISOString(),
        inputs:  { savedSessionId: rec.id }
      });
      store.set('usingGeneratedSession', true);
      // P21. One player: the coach's, one card a move.
      router.navigate('workout');
    });
  });

  // SAVED-2 ──────────────────────────────────────────────────────────
  const refresh = () => {
    root.innerHTML = render();
    onMount();
  };

  // P-5. Show all: the door's filter goes, the whole list shows.
  root.querySelector('[data-own-all]')?.addEventListener('click', () => {
    doorFilter = null;
    refresh();
    root.querySelector('h1')?.focus();
  });

  // P-26. Build a session, the Plan's one page for building and saving.
  root.querySelector('#saved-build')?.addEventListener('click', () => {
    router.buildStart = { returnTo: 'saved-sessions' };
    router.navigate('build-session');
  });

  // EDIT. On the Plan (P-26), Build a session with this session in it.
  // Otherwise it hands off to the builder's preview, as before.
  root.querySelectorAll('[data-edit-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (isPremium()) { router.buildStart = { editId: btn.dataset.editId, returnTo: 'saved-sessions' }; router.navigate('build-session'); return; }
      store.set('sessionBuilderPreselect', {
        mode: 'edit',
        savedSessionId: btn.dataset.editId,
        returnTo: 'saved-sessions'
      });
      router.navigate('session-builder');
    });
  });

  // DELETE, in two taps. Deleting somebody's own authored work on a
  // single tap, in a list where every row looks alike, is how a session
  // goes without them meaning it -- and nothing here is recoverable.
  root.querySelectorAll('[data-delete-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      confirmingDeleteId = btn.dataset.deleteId;
      refresh();
      // Move focus to the confirmation. Without this the announcement
      // sits in a region nobody has been sent to, and a keyboard user is
      // left where a button they pressed no longer exists.
      root.querySelector('[data-delete-cancel]')?.focus();
    });
  });

  root.querySelectorAll('[data-delete-cancel]').forEach(btn => {
    btn.addEventListener('click', () => {
      confirmingDeleteId = null;
      refresh();
      root.querySelector(`[data-delete-id="${btn.dataset.deleteCancel}"]`)?.focus();
    });
  });

  root.querySelectorAll('[data-delete-confirm]').forEach(btn => {
    btn.addEventListener('click', () => {
      deleteSavedSession(btn.dataset.deleteConfirm);
      confirmingDeleteId = null;
      refresh();
      // The row the focus was in has gone. Send it to the heading rather
      // than letting it fall to the top of the document, which on a list
      // this long means starting the page again.
      root.querySelector('h1')?.focus();
    });
  });
}

/** OWN-LIST. Leaving clears the search, so coming back shows everything. */
export function onUnmount() {
  query = '';
  doorFilter = null;
  confirmingDeleteId = null;
  clearTimeout(announceTimer);
}
