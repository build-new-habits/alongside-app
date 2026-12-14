/**
 * js/data/pay-buttons.js
 * 14 Dec 2026 v1
 *
 * N7b PLAY-BILLING (row 14, route B). Which pay buttons Keep the Plan may
 * show, decided in one place (spec v2, part 2, and Screen 1's trial rule,
 * Graeme's B of 13 Dec: "nobody gives up free days by paying early"). Pure:
 * it reads nothing, so the screen (N7d) and the gates ask the same question.
 * Nothing on screen uses it yet: N7d draws the buttons.
 *
 *   payButtons({ paymentsOn, inShell, serverReady, accountsOn, young, trial, today })
 *     -> { play, web, line, payFrom }
 *
 *   paymentsOn   PAYMENTS.on (payments-config.js); false today
 *   inShell      the Android app (native-shell.js inShell())
 *   serverReady  the Supabase project is set up (account-config.js), so a
 *                Google Play purchase can be checked before the Plan turns on
 *   accountsOn   email accounts switched on (account.js accountsOn()), so a
 *                website payment can reach this phone
 *   young        an under-18 version (age-version.js: !canBuy())
 *   trial        planTrial; today: the local day, "YYYY-MM-DD"
 *
 *   line  "notOpen"  Not open yet (as today)
 *         "young"    BUY_YOUNG_LINE, unchanged, no buttons
 *         "payFrom"  a trial with 3 or more days left: You can pay from <payFrom>
 *         "noGap"    a trial in its last two days: the Plan carries on, no gap
 *         null       buttons, nothing more to say
 */

export const PAY_FROM_DAYS_LEFT = 2;   // the same two days as the trial's one notice (plan-trial.js)

const dayStart = s => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
const DAY = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
const shift = (s, n) => new Date(dayStart(s) + n * 86400000).toISOString().slice(0, 10);

export function payButtons({ paymentsOn = false, inShell = false, serverReady = false, accountsOn = false, young = false, trial = {}, today = "" } = {}) {
  const none = line => ({ play: false, web: false, line, payFrom: null });
  if (paymentsOn !== true) return none("notOpen");
  if (young) return none("young");
  const play = inShell === true && serverReady === true;
  const web = accountsOn === true;
  if (!play && !web) return none("notOpen");

  const t = trial && typeof trial === "object" ? trial : {};
  const running = !!t.startedAt && !t.endedAt && DAY(t.endsOn) && DAY(today) && today < t.endsOn;
  if (running) {
    const left = Math.round((dayStart(t.endsOn) - dayStart(today)) / 86400000);
    if (left > PAY_FROM_DAYS_LEFT) return { play: false, web: false, line: "payFrom", payFrom: shift(t.endsOn, -PAY_FROM_DAYS_LEFT) };
    return { play, web, line: "noGap", payFrom: null };
  }
  return { play, web, line: null, payFrom: null };
}
