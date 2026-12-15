/**
 * tools/verify-gift-plan.mjs
 * 15 Dec 2026 v1
 *
 * N8 GIFT-PLAN (queue N8, answered by Graeme 15 Dec 2026: "The free Plans
 * are for me, my family, and perhaps some others forever … I need the
 * correct way. Not a hashed way", then "Yes please" to the account route).
 * A free Plan on the account, for good: Graeme marks the account in
 * Supabase; signing in turns the Plan on, with no card, no code and nothing
 * renewing. Switched off with accounts (13a). Drives the real modules and
 * screens (data/account.js with a stand-in Supabase, views/upgrade.js
 * render and onMount, Settings › Your plan through SettingsView).
 *
 *   1  Schema v1.148: account.gift, only true, only with a userId
 *   2  Switched off (the real setting): nothing is read, nothing changes
 *   3  Signing in with a gift account: the Plan on, nothing paid, no code
 *   4  It stays: no Play purchase, a lapsed one, a trial's end; no notice
 *   5  Settings › Your plan says it is a gift; no Paid, Renews or Manage
 *      unless they also pay
 *   6  Never asked to pay: Keep the Plan and the Plan's page, even with
 *      payments switched on in the Android app
 *   7  The mark removed: back to Free, everything kept
 *   8  The server side: the gift column, nobody but Graeme sets it, and
 *      play_expire() leaves a gift on the Plan
 *   9  The words: nothing about health, no pressure
 *
 * Red on alongside-v790 (the gift mark is dropped on load; nothing reads it).
 */
import { agreed } from "./agreed.mjs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");
const dom = new JSDOM('<!doctype html><body><div id="app"><main id="main-content"></main><nav id="bottom-nav"></nav></div><div id="sr-announcer"></div></body>', { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event", "MouseEvent", "KeyboardEvent", "Blob"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });
dom.window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
dom.window.scrollTo = () => {}; globalThis.scrollTo = () => {}; dom.window.HTMLElement.prototype.scrollIntoView = () => {};
for (const [k, v] of [["requestAnimationFrame", cb => setTimeout(() => cb(Date.now()), 0)], ["cancelAnimationFrame", id => clearTimeout(id)]]) {
  dom.window[k] = v; Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
}
globalThis.history = dom.window.history; globalThis.location = dom.window.location;
globalThis.CSS = { escape: s => String(s).replace(/"/g, '\\"') };
globalThis.Audio = class { addEventListener() {} play() { return Promise.resolve(); } pause() {} };
let globalFetches = 0;
globalThis.fetch = async () => { globalFetches++; return { ok: false, status: 0, json: async () => null }; };

const fs = await import("node:fs");
const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const exists = f => fs.existsSync(new URL("../" + f, import.meta.url));
let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${String(detail).slice(0, 300)}`); }
};
async function block(name, fn) { try { await fn(); } catch (e) { ok(`${name}: ran without throwing`, false, e.stack?.split("\n").slice(0, 3).join(" | ")); } }
const wait = ms => new Promise(r => setTimeout(r, ms));

const B = new URL("../js/", import.meta.url).href;
const { store } = await import(B + "store.js");
const { router } = await import(B + "router.js");
window.router = router;
const navs = []; router.navigate = r => { navs.push(r); }; router.back = () => navs.push("back");
const A = await import(B + "data/account.js");
const M = await import(B + "data/account-model.js");
const TR = await import(B + "data/plan-trial.js");
const P = await import(B + "data/play-billing.js");
const UP = await import(B + "views/upgrade.js");
const W = await import(B + "data/pay-words.js");
const { SettingsView } = await import(B + "views/settings.js");
const { settingsFind } = await import(new URL("./settings-open.mjs", import.meta.url).href);
const { server } = await import(new URL("./account-stub.mjs", import.meta.url).href);

const main = document.getElementById("main-content");
const T = el => ((el || main).textContent || "").replace(/\s+/g, " ").trim();
const $ = s => main.querySelector(s);
const tap = el => el?.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
const at = (y, m, d, h = 9) => new Date(y, m - 1, d, h, 0, 0);
const CONFIG = { url: "https://abcdefghij.supabase.co", anonKey: "public-anon-key-0123456789abcdef" };
const GIFT = "Your Plan is a gift from Build New Habits.";
const NOTHING = "There’s nothing to pay, and nothing renews.";
const UID = "0b1c2d3e-4f50-4a6b-8c7d-000000000001";

function person() {
  localStorage.clear(); store.init(); agreed(store);
  store.set("onboardingComplete", true); store.set("name", "Sam"); store.set("tier", "free"); store.set("planTrial", {});
  store.set("consent", { ...(store.get("consent") || {}), ageConfirmed: true, ageGroup: "adult" });
  store.set("journalEntries", [{ id: "j1", text: "A good walk" }]);
  Object.defineProperty(dom.window.navigator, "onLine", { value: true, configurable: true });
  delete window.Capacitor; P._configureForTest({}); A._configureForTest(null, null);
}
/** Signed in through the stand-in Supabase; the row as Graeme left it. */
async function signedInWith(rowExtra, now = at(2026, 12, 15)) {
  const srv = server();
  // Graeme marks the account in Supabase: the row carries its mark as soon as it exists.
  const base = srv.fetch;
  srv.fetch = async (url, init) => { const r = await base(url, init); for (const k of Object.keys(srv.rows)) Object.assign(srv.rows[k], rowExtra); return r; };
  A._configureForTest(CONFIG, srv.fetch);
  await A.sendCode("sam@example.com", now);
  const v = await A.verifyCode(srv.code, new Date(now.getTime() + 30000));
  return { srv, v, id: Object.keys(srv.users)[0] };
}
const openPlan = async () => {
  document.querySelectorAll(".gift-settings-host").forEach(n => n.remove());
  const s = document.createElement("div"); s.className = "gift-settings-host"; document.body.appendChild(s);
  SettingsView(router).mount(s); await wait(20);
  tap(settingsFind(s, '[data-open="about-plan"]')); await wait(20);
  return s;
};
const keep = () => { router.upgradeStage = "keep"; main.innerHTML = UP.render(); UP.onMount(); };
const page = () => { router.upgradeStage = null; main.innerHTML = UP.render(); UP.onMount(); };

// ══ 1 ══
console.log("\n1. Schema v1.148: account.gift");
await block("1", async () => {
  const s = M.sanitizeAccount;
  const whole = { email: "sam@example.com", userId: UID, signedInAt: "2026-12-15T09:00:00.000Z", tier: "free" };
  ok("1a. a signed-in account keeps gift: true", s({ ...whole, gift: true }).gift === true, JSON.stringify(s({ ...whole, gift: true })));
  ok("1b. only true: \"yes\", 1 and false are dropped", !("gift" in s({ ...whole, gift: "yes" })) && !("gift" in s({ ...whole, gift: 1 })) && !("gift" in s({ ...whole, gift: false })));
  ok("1c. never without a userId", !("gift" in s({ email: "sam@example.com", gift: true })));
  ok("1d. an account with no gift is as before (same fields)", JSON.stringify(Object.keys(s(whole))) === '["email","userId","signedInAt","tier"]');
  localStorage.clear(); localStorage.setItem(store.STORAGE_KEY, JSON.stringify({ account: { ...whole, gift: "true" } })); store.init();
  ok("1e. the store cleans it on load", !("gift" in store.get("account")) && store.get("account").userId === UID);
  ok("1f. giftActive: only a signed-in account with the mark", M.giftActive({ ...whole, gift: true }) === true && M.giftActive(whole) === false && M.giftActive({ gift: true }) === false && M.giftActive(null) === false);
  const sc = read("docs/Schema.md");
  ok("1g. Schema.md v1.148 describes account.gift", /v1\.148, 15 Dec 2026 — N8 GIFT-PLAN/.test(sc) && /\*\*`account\.gift`\*\*/.test(sc));
  ok("1h. Restore keeps this phone's account, never the file's (unchanged)", /picked\.account = JSON\.parse\(JSON\.stringify\(here\.account \|\| \{\}\)\)/.test(read("js/data/restore.js")));
});

// ══ 2 ══
console.log("\n2. Switched off: nothing changes");
await block("2", async () => {
  ok("2a. accounts are switched off in the app's own setting", /export const ACCOUNTS = Object\.freeze\(\{ url: "", anonKey: "" \}\);/.test(read("js/data/account-config.js")));
  person(); globalFetches = 0;
  ok("2b. off: checkAccount says off, giftOn() is false", (await A.checkAccount(at(2026, 12, 15))) === "off" && A.giftOn() === false);
  ok("2c. nothing went to the web", globalFetches === 0);
  page();
  ok("2d. the Plan's page on Free is as before (no gift words)", !T().includes(GIFT) && !$("#upgrade-gift"));
  const s = await openPlan();
  ok("2e. Settings › Your plan on Free is as before", T(s.querySelector(".settings-plan-current__tier")) === "Free" && !s.querySelector("#settings-gift"));
  person(); store.set("tier", "personal");
  const s2 = await openPlan();
  ok("2f. on the Plan (no gift): exactly as before", /In the beta you pay nothing\./.test(T(s2)) && !s2.querySelector("#settings-gift"));
});

// ══ 3 ══
console.log("\n3. Signing in with a gift account");
await block("3", async () => {
  person();
  const { srv, v } = await signedInWith({ gift: true });
  ok("3a. signs in as anyone does", v.ok === true && A.signedIn(), JSON.stringify(v));
  ok("3b. the Plan is on, from the server's mark", store.get("tier") === "personal" && store.get("account").gift === true && A.giftOn() === true);
  ok("3c. no trial was started for it", JSON.stringify(TR.trial()) === "{}" && !srv.log.some(l => /start_my_trial/.test(l.path)));
  ok("3d. nothing was paid: no Play payment on the phone", JSON.stringify(store.get("planPayment") || {}) === "{}");
  ok("3e. no code or card asked for: only the sign-in calls and the account read", srv.log.every(l => ["/auth/v1/otp", "/auth/v1/verify", "/rest/v1/accounts"].includes(l.path)), srv.log.map(l => l.path).join(","));
  const readCall = srv.log.find(l => l.path === "/rest/v1/accounts");
  ok("3f. the account read asks for the gift mark", /[?&]select=[^&]*\bgift\b/.test(readCall?.url || ""), readCall?.url);
  ok("3g. the server's tier stays free: a gift is not a payment", srv.rows[Object.keys(srv.rows)[0]].tier === "free" && store.get("account").tier === "free");
  person();
  await signedInWith({});
  ok("3h. an account without the mark: Free, as before", store.get("tier") === "free" && !("gift" in store.get("account")) && A.giftOn() === false);
});

// ══ 4 ══
console.log("\n4. It stays, for good");
await block("4", async () => {
  person();
  await signedInWith({ gift: true });
  ok("4a. the next open checks again: still the Plan", (await A.checkAccount(at(2027, 6, 1))) === "checked" && store.get("tier") === "personal");
  store.set("planPayment", { via: "play", period: "monthly", until: "2026-11-30", renewing: false });   // once paid, long run out
  ok("4b. with a lapsed Google Play payment: still the Plan", (await A.checkAccount(at(2027, 6, 1))) === "checked" && store.get("tier") === "personal");
  // The Android app's own check: no purchase left, the lapsed payment cleared, the gift kept.
  window.Capacitor = { isNativePlatform: () => true, Plugins: { NativePurchases: { async getPurchases() { return { purchases: [] }; } } } };
  P._configureForTest({ payments: { on: true }, config: CONFIG, fetchImpl: async () => ({ ok: true, status: 200, json: async () => ({}) }), plugin: { async getPurchases() { return { purchases: [] }; } } });
  const r = await P.checkPlayPlan(at(2027, 6, 1));
  ok("4c. the Android app's Play check finds nothing paid: still the Plan", r === "none" && store.get("tier") === "personal" && JSON.stringify(store.get("planPayment")) === "{}", `${r} ${store.get("tier")}`);
  delete window.Capacitor; P._configureForTest({});
  // A trial that was running when the mark was set: it ends on its day, the Plan stays, and no notice.
  store.set("planTrial", { startedAt: "2027-05-20T09:00:00.000Z", endsOn: "2027-06-03" });
  ok("4d. no trial notice for a gift (nothing is ending)", TR.noticeDue(at(2027, 6, 1)) === false);
  TR.checkTrial(at(2027, 6, 3));
  ok("4e. the trial's end day: the trial ends, the Plan stays", TR.trial().endedHow === "ended" && store.get("tier") === "personal");
  ok("4f. no Try the Plan offer: canStartTrial is false", TR.canStartTrial() === false);
  // Reversal: the same trial without a gift goes back to Free, and gets its notice.
  person(); store.set("tier", "personal"); store.set("planTrial", { startedAt: "2027-05-20T09:00:00.000Z", endsOn: "2027-06-03" });
  ok("4g. without a gift, the notice is due as before", TR.noticeDue(at(2027, 6, 1)) === true);
  TR.checkTrial(at(2027, 6, 3));
  ok("4h. without a gift, the trial's end goes back to Free as before", store.get("tier") === "free");
});

// ══ 5 ══
console.log("\n5. Settings › Your plan");
await block("5", async () => {
  person();
  await signedInWith({ gift: true });
  let s = await openPlan();
  ok("5a. You are on Plan", T(s.querySelector(".settings-plan-current__tier")) === "Plan");
  ok("5b. says it is a gift, and that nothing is paid or renews", T(s.querySelector("#settings-gift")) === `${GIFT} ${NOTHING}`, T(s.querySelector("#settings-gift")));
  ok("5c. no Paid, no Renews, no Manage in Google Play, no beta lines", !/Paid through|Renews on|Manage in Google Play|In the beta you pay nothing|aren't live yet/.test(T(s)) && !s.querySelector("#settings-manage-play"));
  ok("5d. no trial lines and no Keep the Plan", !s.querySelector("#settings-trial") && !s.querySelector('[data-action="trial-keep"]'));
  store.set("planPayment", { via: "play", period: "yearly", until: "2027-12-14", renewing: true });
  s = await openPlan();
  ok("5e. also paying through Google Play: the gift line and the Play block, so they can cancel", T(s.querySelector("#settings-gift")) === GIFT && /The Plan, yearly\. Renews on 14 December 2027\./.test(T(s.querySelector("#settings-play-paid"))) && !!s.querySelector("#settings-manage-play"));
  ok("5f. ...and not 'nothing to pay' beside a payment", !T(s).includes(NOTHING));
});

// ══ 6 ══
console.log("\n6. Never asked to pay");
await block("6", async () => {
  person();
  await signedInWith({ gift: true });
  // Payments switched on, in the Android app with Play ready: the strongest case.
  const plugin = { async getProducts() { return { products: [] }; }, async purchaseProduct() { throw new Error("asked to pay"); }, async getPurchases() { return { purchases: [] }; } };
  window.Capacitor = { isNativePlatform: () => true, Plugins: { NativePurchases: plugin } };
  P._configureForTest({ payments: { on: true }, config: CONFIG, fetchImpl: async () => ({ ok: true, status: 200, json: async () => ({}) }), plugin });
  keep();
  ok("6a. Keep the Plan: You have a Plan, and the gift line", T($("h1")) === "You have a Plan." && T($("#upgrade-gift")).includes(GIFT) && T($("#upgrade-gift")).includes(NOTHING));
  ok("6b. no price, no choice, no pay button, no Not open yet", !$("#keep-pay-form") && !$("#keep-pay-play") && !$("#keep-not-yet") && !/£|a year|a month/.test(T()));
  ok("6c. Manage your plan goes to Settings", (tap($('[data-action="upgrade-settings"]')), navs.at(-1) === "settings"));
  page();
  ok("6d. the Plan's page: the same, not In the beta you pay nothing", !!$("#upgrade-gift") && !/In the beta you pay nothing/.test(T()));
  store.set("planTrial", { startedAt: "2026-12-10T09:00:00.000Z", endsOn: "2026-12-24" });
  page();
  ok("6e. even with a trial running: no trial page, no Keep the Plan button", !!$("#upgrade-gift") && !$("#upgrade-keep") && !/trying the Plan/.test(T()));
  delete window.Capacitor; P._configureForTest({});
  // Reversal: the same person without the mark, payments on: the pay screen is there.
  person(); window.Capacitor = { isNativePlatform: () => true, Plugins: { NativePurchases: plugin } };
  P._configureForTest({ payments: { on: true }, config: CONFIG, fetchImpl: async () => ({ ok: true, status: 200, json: async () => ({}) }), plugin });
  keep();
  ok("6f. without a gift (payments on, in the app), Keep the Plan asks to pay as before", !!$("#keep-pay-play") && !$("#upgrade-gift"));
  delete window.Capacitor; P._configureForTest({});
});

// ══ 7 ══
console.log("\n7. The mark removed");
await block("7", async () => {
  person();
  const { srv, id } = await signedInWith({ gift: true });
  store.set("planTrial", {});
  const fresh = server(); Object.assign(fresh.users, srv.users); Object.assign(fresh.tokens, srv.tokens); fresh.rows[id] = { tier: "free", gift: false };
  A._configureForTest(CONFIG, fresh.fetch);
  ok("7a. the next check puts the phone back on Free", (await A.checkAccount(at(2027, 1, 5))) === "checked" && store.get("tier") === "free" && A.giftOn() === false && !("gift" in store.get("account")));
  ok("7b. everything kept: the journal and the account", store.get("journalEntries")?.[0]?.text === "A good walk" && store.get("account").userId === id);
  ok("7c. a trial isn't started or used up by it", JSON.stringify(TR.trial()) === "{}");
  const s = await openPlan();
  ok("7d. Settings shows Free as anyone else", T(s.querySelector(".settings-plan-current__tier")) === "Free" && !s.querySelector("#settings-gift"));
  person();
  const g = await signedInWith({ gift: true });
  await A.deleteAccount(at(2027, 1, 5));
  ok("7e. deleting the account: back to Free, the journal kept", store.get("tier") === "free" && store.get("journalEntries")?.[0]?.text === "A good walk" && JSON.stringify(store.get("account")) === "{}");
  void g;
});

// ══ 8 ══
console.log("\n8. The server side");
await block("8", async () => {
  ok("8a. docs/accounts/gift.sql exists", exists("docs/accounts/gift.sql"));
  const g = exists("docs/accounts/gift.sql") ? read("docs/accounts/gift.sql") : "";
  ok("8b. it adds gift: true or false, false for everyone to begin with", /add column if not exists gift boolean not null default false/.test(g));
  ok("8c. nobody signed in can write the table", /revoke insert, update, delete on public\.accounts from anon, authenticated/.test(g) && !/grant[^;]*(update|insert)[^;]*accounts/i.test(g));
  ok("8d. no end date, no code, no card: one mark", !/(code|card|ends?_on|until)\s+(text|date|timestamptz)/i.test(g));
  const p = read("docs/payments/play.sql");
  const fn = (p.match(/create or replace function public\.play_expire\(\)[\s\S]*?end \$\$;/) || [""])[0];
  ok("8e. play_expire() never puts a gift account back on Free", /and not a\.gift/.test(fn));
  ok("8f. play.sql still runs on its own (adds the column if gift.sql wasn't run)", /add column if not exists gift boolean not null default false/.test(p));
  ok("8g. the app reads the mark with the rest of the account", /select=tier,gift,/.test(read("js/data/account-client.js")));
  ok("8h. the real PostgreSQL check exists (pg-gift-check, outside the loop)", exists("tools/pg-gift-check.mjs"));
});

// ══ 9 ══
console.log("\n9. The words");
await block("9", async () => {
  ok("9a. the words are in pay-words.js, once", W.WORDS.gift === GIFT && W.WORDS.giftNothing === NOTHING);
  const all = W.WORDS.gift + " " + W.WORDS.giftNothing;
  ok("9b. nothing about health", !/\b(treat|improv|reduc|heal|cure|condition|symptom)/i.test(all));
  ok("9c. no pressure, no countdown", !/hurry|last chance|best value|don.t miss|limited|streak|\bonly\b|days? left/i.test(all));
  const strip = f => read(f).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  ok("9d. not typed in the views (one place)", !strip("js/views/upgrade.js").includes("a gift from Build New Habits") && !strip("js/views/settings.js").includes("a gift from Build New Habits"));
});

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails === 0 ? 0 : 1);
