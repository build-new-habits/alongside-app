/**
 * js/session-clock.js
 * 04 Dec 2026 v1
 *
 * N0 TIMER-CLOCK. One small clock for every session timer.
 *
 * WHAT WAS WRONG (Graeme, 3 Dec 2026): "the timer stops when I come out of
 * the app to change music ... it was nearly 3 seconds out after 5 minutes."
 * Most timers counted by `timeRemaining--` or `elapsed++`, once for each
 * setInterval tick. A phone freezes or slows a page's ticks while another
 * app is in front, so the count stopped; and ticks arrive late, so the
 * count ran about 1% slow.
 *
 * HOW THIS FIXES IT. A clock remembers the moment it started (Date.now()).
 * Its reading is the true time since then, so a countdown keeps the moment
 * it ends and a count-up keeps when it started, less any time paused.
 * The interval only redraws from the clock. When the page is shown again
 * (visibilitychange), every running clock redraws at once.
 *
 * Ticks are a floor, never ahead of the clock: in a browser the k-th tick
 * never comes before k periods have passed, so the true time always wins
 * there. Counting ticks as a floor lets a check drive a clock by ticks
 * alone, as the existing timer checks do.
 *
 * Pause keeps what the clock reads (holdClock), and resumeClock carries on
 * from it. A screen that pauses by stopping and restarting its timer passes
 * its seconds left back in as `from`, which is the same thing.
 *
 * Honest limit: a web app can't sound a buzz or chime at the exact second
 * while another app is in front (the phone holds the page back). The time
 * on screen is right the moment the person comes back.
 */

const _clocks = new Map();

/**
 * Start a clock and its redraw.
 *   from   - seconds left (countdown) or seconds so far (count-up)
 *   dir    - -1 counts down (never below 0), +1 counts up
 *   onTick - called with the clock's reading, each tick and on coming back
 *   every  - the tick, in ms (In Step's ring moves every 250 ms)
 * Returns the interval's id: stop it with stopClock(id).
 */
export function runClock(from, dir, onTick, every = 1000) {
  const c = { from: Number(from) || 0, t0: Date.now(), ticks: 0, held: false };
  const step = every / 1000;
  c.read = () => {
    if (c.held) return c.from;
    const n = Math.max(c.ticks, Math.floor((Date.now() - c.t0) / every));
    const moved = n * step;
    return dir < 0 ? Math.max(0, c.from - moved) : c.from + moved;
  };
  c.fire = () => { if (!c.held) onTick(c.read()); };
  const id = setInterval(() => { if (c.held) return; c.ticks++; onTick(c.read()); }, every);
  _clocks.set(id, c);
  return id;
}

/** Stop a clock for good (clears its interval). Safe with null. */
export function stopClock(id) {
  if (id == null) return;
  clearInterval(id);
  _clocks.delete(id);
}

/** Pause: the reading stays where it is. */
export function holdClock(id) {
  const c = _clocks.get(id);
  if (!c || c.held) return;
  c.from = c.read();
  c.held = true;
}

/** Carry on from where holdClock left it. */
export function resumeClock(id) {
  const c = _clocks.get(id);
  if (!c || !c.held) return;
  c.t0 = Date.now();
  c.ticks = 0;
  c.held = false;
}

/** Redraw every running clock now (the page was shown again). */
export function redrawClocks() {
  for (const c of [..._clocks.values()]) c.fire();
}

if (typeof document !== "undefined" && document.addEventListener) {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "hidden") redrawClocks();
  });
}
