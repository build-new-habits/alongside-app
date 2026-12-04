/**
 * js/screen-voice.js
 * 04 Dec 2026 v1
 *
 * N0b ONBOARD-VOICE. A screen's line, spoken once on arrival, exactly as
 * In Step speaks (views/in-step.js voice()): through playLine
 * (coach-audio.js), so nothing plays with the coach's voice off (off by
 * default) or without the line's recording, and the words are always on
 * the screen whatever happens.
 *
 *   speakOnArrival(view, key, ids, anchor)  call each time a screen is
 *       drawn. key names the screen ("start:where"); ids are its clips,
 *       played one after the other (Where will you move?, then So I keep
 *       it safe); anchor is the element Pause the voice goes after.
 *       Drawn again while it is the same screen (a choice redraws it):
 *       nothing restarts. A different screen: the last line stops.
 *   Nothing plays twice: a clip that has played is not played again
 *       until the app is opened again (Back, then Next, is quiet).
 *   Pause the voice is put in after the anchor only once sound has
 *       started ("Voice paused" once pressed), and taken out when the line
 *       ends. With the voice off, or once it has spoken, the screen is
 *       exactly as it was, element for element.
 *   stopScreenVoice()  the screen is answered or left.
 *   Leaving the view (another screen mounts) stops it by itself.
 */
import { playLine, stopLine, audioReady } from "./coach-audio.js";

const _played = new Set();   // clip ids that have played since the app opened
let _cur = null;             // { view, key, handle, speaking, paused }

const _show = () => !!(_cur && (_cur.speaking || _cur.paused));
const _button = () => _show()
  ? `<button type="button" class="btn btn-secondary btn-full instep-pause sv-pause" data-sv-pause${_cur.paused ? " disabled" : ""}>${_cur.paused ? "Voice paused" : "Pause the voice"}</button>`
  : "";

function _pause() {
  if (!_cur) return;
  _cur.paused = true; _cur.speaking = false; _cur.tok = null;
  const h = _cur.handle; _cur.handle = null;
  if (h) { try { h.stop(); } catch { /* */ } } else stopLine();
  _sync();
}

/** The button is on the screen only while the line plays (or is paused). */
function _sync() {
  if (typeof document === "undefined") return;
  document.querySelectorAll("[data-sv-slot]").forEach(s => { if (!_cur || s !== _cur.slot) s.remove(); });
  if (!_cur) return;
  const html = _button();
  if (!html) { _cur.slot?.remove(); _cur.slot = null; return; }
  if (!_cur.slot || !_cur.slot.isConnected) {
    if (!_cur.anchor || !_cur.anchor.isConnected) return;
    const slot = document.createElement("div");
    slot.className = "sv-slot"; slot.setAttribute("data-sv-slot", "");
    _cur.anchor.insertAdjacentElement("afterend", slot);
    _cur.slot = slot;
  }
  const slot = _cur.slot;
  if (slot.innerHTML === html) return;
  const hadFocus = slot.contains(document.activeElement);
  slot.innerHTML = html;
  const b = slot.querySelector("[data-sv-pause]");
  b?.addEventListener("click", _pause);
  if (hadFocus) b?.focus();
}

/** Quiet: the screen was answered or left. */
export function stopScreenVoice() {
  const c = _cur; _cur = null;
  if (c) { c.tok = null; c.slot?.remove(); }
  if (c && c.handle) { try { c.handle.stop(); } catch { /* */ } }
  _sync();
}

/** The screen has been drawn: its line, once. Never throws. */
export async function speakOnArrival(view, key, ids = [], anchor = null) {
  if (_cur && _cur.key === key && _cur.view === view) { _cur.anchor = anchor; _cur.slot = null; _sync(); return; }   // the same screen, redrawn
  stopScreenVoice();
  const cur = { view, key, handle: null, speaking: false, paused: false, anchor, slot: null };
  _cur = cur;
  try { await audioReady(); } catch { /* no list: nothing plays */ }
  const queue = ids.filter(id => id && !_played.has(id));
  const next = () => {
    if (_cur !== cur || cur.paused) return;
    const id = queue.shift();
    if (!id) { cur.speaking = false; _sync(); return; }
    const tok = {}; cur.tok = tok;   // this clip, and no other, may move the queue on
    const h = playLine(id, {
      title: "Alongside",
      onPlaying: () => { if (_cur === cur && cur.tok === tok) { cur.speaking = true; _sync(); } },
      onEnd: () => { if (_cur === cur && cur.tok === tok) { cur.tok = null; cur.speaking = false; cur.handle = null; _sync(); next(); } },
    });
    if (h) _played.add(id);
    if (h && cur.tok === tok) cur.handle = h; else if (!h && cur.tok === tok) { cur.tok = null; next(); }
  };
  try { next(); } catch { /* never block a screen */ }
  _sync();
}

/** For the checks: forget what has played (a fresh app open). */
export function _resetScreenVoice() { stopScreenVoice(); _played.clear(); }

// Leaving the view: another view mounting stops the line.
if (typeof document !== "undefined" && document.addEventListener) {
  document.addEventListener("alongside:mounted", e => {
    if (_cur && e?.detail?.view !== _cur.view) stopScreenVoice();
  });
}
