/**
 * js/move-voice.js
 * 31 Dec 2026 v1
 *
 * GUIDE-THE-MOVE (row 13t). The coach talks you through an exercise: the
 * set-up when you reach it, then between sets, then when it's done. Shared
 * by the coach's sessions (views/workout.js) and My exercises
 * (views/prescribed-session.js).
 *
 * The Plan only, only with the coach's voice on (Settings › Display), and
 * only for an exercise whose lines are written and recorded
 * (data/move-voice.js). Otherwise nothing here shows, plays or changes.
 *
 * The words are always on the card while they are spoken. Pause the voice
 * stops it for that line; Hear it again plays it. Tapping on (a set, a
 * timer, Next, Skip) stops it, so nobody has to wait for the coach. After a
 * set it speaks, goes quiet for the rest, then says "Ready for the next set
 * when you are." once; it never starts a set or hurries anyone. Nothing is
 * stored.
 */
import { isPremium } from "./auth.js";
import { playLine, stopLine, voiceOn, hasLine, prefetchLines } from "./coach-audio.js";
import { moveLinesFor, MOVE_ANY } from "./data/move-voice.js";

let _cur = null;          // { key, lines, speaking }
let _run = 0;             // each new thing said, or a stop, ends the one before
let _said = new Set();    // the moments already spoken in this session
let _asked = false;       // the full "How did it feel?" is asked once a session
let _count = 0;           // finished exercises, so the short endings take turns
let _rest = null;

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/** Whether the coach talks through this exercise, here and now. */
export function moveVoiceOn(exercise) {
  const l = moveLinesFor(exercise);
  return !!(l && isPremium() && voiceOn() && hasLine(l.setup.audio));
}

/** Quiet, at once: nothing queued and no "ready" to come. The words stay on the card. */
export function quietMoveVoice() {
  _run++;
  clearTimeout(_rest); _rest = null;
  if (_cur && _cur.speaking) { _cur.speaking = false; stopLine(); }
}

/** A session starts or ends: quiet, and nothing remembered. */
export function resetMoveVoice() {
  quietMoveVoice();
  _cur = null; _said = new Set(); _asked = false; _count = 0;
}

function _say(key, lines) {
  quietMoveVoice();
  const list = lines.filter(l => l && hasLine(l.audio));
  if (!list.length) return;
  _cur = { key, lines: list, speaking: false };
  const run = _run;
  const next = i => {
    if (run !== _run) return;
    if (i >= list.length) { _cur.speaking = false; _sync(); return; }
    _cur.speaking = true;
    const h = playLine(list[i].audio, { title: "Your coach", onEnd: () => next(i + 1) });
    if (!h) { _cur.speaking = false; }
    _sync();
  };
  next(0);
}

/** You reach an exercise: the set-up, once. `note`: it has the person's own note, which comes first. */
export function sayMoveSetup(exercise, key, { note = false, before = [] } = {}) {
  if (!moveVoiceOn(exercise) || _said.has("s" + key)) return;
  _said.add("s" + key);
  const l = moveLinesFor(exercise);
  prefetchLines([...l.after, ...Object.values(MOVE_ANY)].map(x => x.audio));
  _say(key, [...before, l.setup, note ? MOVE_ANY.note : null]);
}

/** A set is done and more are left: where you may have felt it. restSecs: say "ready" after that long (0: never). */
export function sayMoveBetween(exercise, key, setDone, sets, { restSecs = 0 } = {}) {
  if (!moveVoiceOn(exercise)) return;
  const line = moveLinesFor(exercise).after[setDone - 1];
  if (line) { _said.add("a" + key); _say(key, [line]); } else quietMoveVoice();
  if (restSecs > 0) {
    const run = _run;
    _rest = setTimeout(() => { if (run === _run) _say(key, [setDone + 1 >= sets ? MOVE_ANY.onemore : MOVE_ANY.ready]); }, restSecs * 1000);
  }
}

/** What to say as an exercise ends: its own line if it has not been said (one set, or a hold), then the ending. */
export function moveEnding(exercise, key, { last = false, ask = true } = {}) {
  if (!moveVoiceOn(exercise)) return [];
  const own = !_said.has("a" + key) ? moveLinesFor(exercise).after[0] || null : null;
  _count++;
  let end;
  if (last) end = MOVE_ANY.finished;
  else if (ask && !_asked && moveLinesFor(exercise).after.length) { _asked = true; end = MOVE_ANY.howFelt; }
  else end = _count % 2 ? MOVE_ANY.doneA : MOVE_ANY.doneB;
  return [own, end].filter(Boolean);
}
/** A hold or a stretch has just ended (My exercises): where you may have felt it, once. */
export function sayMoveAfter(exercise, key) {
  if (!moveVoiceOn(exercise) || _said.has("a" + key)) return;
  _said.add("a" + key);
  _say(key, [moveLinesFor(exercise).after[0]]);
}
/** Says these lines on a screen that shows them itself (the end of My exercises), once. */
export function sayMoveLines(key, lines) {
  if (_said.has("l" + key)) return;
  _said.add("l" + key);
  _say(key, lines);
}
/** The exercise is done and still on the screen: the ending, once. */
export function sayMoveDone(exercise, key, opts = {}) {
  if (!moveVoiceOn(exercise) || _said.has("d" + key)) return;
  _said.add("d" + key);
  _say(key, moveEnding(exercise, key, opts));
}

function _sync() {
  const b = document.getElementById("mv-btn"), t = document.getElementById("mv-words");
  if (t && _cur) t.textContent = _cur.lines.map(l => l.text).join(" ");
  if (b && _cur) b.textContent = _cur.speaking ? "Pause the voice" : "Hear it again";
}

/** The coach's words, on the exercise's screen. "" when the coach isn't talking through this one. */
export function renderMoveVoice(exercise, key) {
  if (!moveVoiceOn(exercise)) return "";
  const mine = _cur && _cur.key === key ? _cur : { lines: [moveLinesFor(exercise).setup], speaking: false };
  return `<div class="card mv-card" id="mv-card" role="group" aria-label="Your coach">
      <button type="button" class="btn btn-secondary btn-full" id="mv-btn">${mine.speaking ? "Pause the voice" : "Hear it again"}</button>
      <p id="mv-words">${esc(mine.lines.map(l => l.text).join(" "))}</p>
    </div>`;
}

/** Wires the card (call after each render). */
export function wireMoveVoice(exercise, key) {
  document.getElementById("mv-btn")?.addEventListener("click", () => {
    if (_cur && _cur.key === key && _cur.speaking) { quietMoveVoice(); _sync(); return; }
    _say(key, _cur && _cur.key === key ? _cur.lines : [moveLinesFor(exercise)?.setup]);
  });
}

// Leaving the two players by any way (a link, back, the bottom bar): quiet.
if (typeof document !== "undefined" && document.addEventListener) {
  document.addEventListener("alongside:mounted", e => {
    if (!["workout", "prescribed-session"].includes(e.detail?.view)) { if (_cur) resetMoveVoice(); }
  });
}
