/**
 * tools/verify-mhra-wording.mjs
 * 18 Dec 2026 v2
 *
 * v2 - N14 SAFETY-SIGNPOST: 7b re-pointed, not loosened. The red-flag wording
 *   moved again on 18 Dec (one stop for everyone), so the version must be the
 *   29 Nov one or later, never earlier.
 *
 * 29 Nov 2026 v1
 *
 * MHRA-WORDING (Graeme, 29 Nov: "If the wording makes it hard to launch
 * under MHRA then it needs to change, surely?"). The intended purpose
 * statement (BNH-Files, Compliance (our own route), 29 Nov 2026 v2,
 * section 5, W1 to W14) lists the app's words that leaned towards a
 * medical purpose. This check holds each change.
 *
 *   1. No user-facing string in js/ says the retired words (comments
 *      stripped): the old scope sentence, "minor aches", "sore or
 *      injured", "Pain Running Down the Leg", "Achilles Tendon",
 *      "Front of the Shin", "seems to help you most", "about an
 *      injury", "in the clinic", "is doing something", "doing its
 *      work", "It's better now", "It's back", "Lose weight" as a label,
 *      and "sciatica" / "rehab" / "clinic" as search words.
 *   2. The scope statement and Share your plan say the new sentence.
 *   3. The renamed areas keep their ids, so every leave-out still holds.
 *   4. The weight line is 2 lb a week (0.907 kg) and still refuses.
 *   5. Stretch for stiffness asks for feedback; answer ids unchanged.
 *   6. A programme session keeps no soreness levels, and an old one is
 *      dropped on load (Schema v1.146), driving the store and the
 *      engine's real write path.
 *   7. The red-flag introduction says "sore", and its version moved.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { createRequire as __cr } from "node:module";
const __require = __cr(import.meta.url);
const { JSDOM } = __require("jsdom");
const dom = new JSDOM("<!doctype html><body></body>", { url: "https://x/" });
globalThis.window = dom.window; globalThis.document = dom.window.document;
for (const k of ["navigator", "localStorage", "HTMLElement", "Node", "CustomEvent", "Event"])
  Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true });

const ROOT = new URL("../", import.meta.url);
let fails = 0, passes = 0;
const ok = (name, cond, detail = "") => {
  console.log(`  ${cond ? "PASS" : "FAIL"}  ${name}`);
  if (cond) passes++; else { fails++; if (detail) console.log(`        ${detail}`); }
};
const files = [];
const walk = d => { for (const f of readdirSync(d)) { const p = d + "/" + f; if (statSync(p).isDirectory()) walk(p); else if (p.endsWith(".js")) files.push(p); } };
walk(new URL("js", ROOT).pathname);
const code = f => readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/\s\/\/ .*$/gm, "");
const src = f => code(new URL(f, ROOT).pathname);

// 1. Retired words, in strings only (the text between quotes or backticks).
const strings = f => (code(f).match(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g) || []).join("\n");
const BANNED = [
  /likely to make them worse/i, /minor aches/i, /sore or injured/i, /Pain Running Down the Leg/i,
  /Achilles Tendon/, /Front of the Shin/, /seems to help you most/i, /about an injury/i,
  /in the clinic/i, /is doing something/i, /doing its work/i, /It's better now/i, /\bIt's back\b/,
  /label:\s*'Lose weight'/,
];
for (const re of BANNED) {
  const hits = files.filter(f => re.test(re.source.startsWith("label") ? code(f) : strings(f))).map(f => f.split("/js/")[1]);
  ok(`1. no screen says ${re.source}`, hits.length === 0, hits.join(", "));
}
const msSrc = src("js/data/muscle-search.js");
ok("1b. \"sciatica\" is not a search word (the area keeps its id; its words are places)", !/:\s*\[[^\]]*["']sciatica["']/.test(msSrc) && !/leg nerve pain/.test(msSrc) && /"sciatica":\s*\["lower back and back of the leg"/.test(msSrc));
const guides = src("js/data/guides.js");
ok("1c. \"rehab\" and \"clinic\" are not help search words", !/["']rehab["']/.test(guides) && !/["']clinic["']/.test(guides));

// 2. The new scope sentence.
const scope = await import(new URL("js/data/scope-statement.js", ROOT).href);
ok("2a. the scope statement says what the app does", scope.SCOPE_BODY === "It plans round areas you tell it are sore, by leaving out movements that load them. It isn't designed around medical conditions.", scope.SCOPE_BODY);
const share = await import(new URL("js/data/plan-share.js", ROOT).href);
ok("2b. Share your plan carries the same sentence", share.SCOPE.includes("It plans round areas you tell it are sore, by leaving out movements that load them."), share.SCOPE);

// 3. Renamed areas, ids kept.
const { CONDITIONS } = await import(new URL("js/data/conditions.js", ROOT).href);
const byId = Object.fromEntries(CONDITIONS.map(c => [c.id, c.name]));
ok("3a. sciatica id is a place: Lower Back and Back of the Leg", byId.sciatica === "Lower Back and Back of the Leg", byId.sciatica);
ok("3b. achilles id is Back of the Ankle", byId.achilles === "Back of the Ankle", byId.achilles);
ok("3c. shin-splints id is Front of the Lower Leg", byId["shin-splints"] === "Front of the Lower Leg", byId["shin-splints"]);

// 4. The weight line.
const wt = await import(new URL("js/data/weight-targets.js", ROOT).href);
ok("4a. the refusal line is 2 lb a week (0.907 kg)", Math.abs(wt.RATE_REFUSE - 0.907) < 0.001, String(wt.RATE_REFUSE));
const wtSrc = readFileSync(new URL("js/data/weight-targets.js", ROOT), "utf8");
ok("4b. it is still the line the refusal uses", /RATE_REFUSE/.test(wtSrc.replace(/export const RATE_REFUSE[^\n]*/, "")));

// 5. Stretch for stiffness.
const st = await import(new URL("js/data/stretch-stiffness.js", ROOT).href);
ok("5a. the answers are Good / OK / Not for me, ids unchanged", JSON.stringify(st.AFTER.options) === JSON.stringify([["Good", "easier"], ["OK", "same"], ["Not for me", "worse"]]), JSON.stringify(st.AFTER.options));
ok("5b. the question is about the session", st.afterQuestion("Hips") === "How did that hips stretch feel?" && !/feel now/.test(st.afterQuestion("Hips")), st.afterQuestion("Hips"));
ok("5c. no answer claims it helped", !/helped/i.test(Object.values(st.AFTER).join(" ")));

// 6. No soreness kept with a programme session.
const { store } = await import(new URL("js/store.js", ROOT).href);
localStorage.clear();
localStorage.setItem("alongside_user", JSON.stringify({ progressLog: [{ date: "2026-11-01T10:00:00Z", conditionScores: { knee: 6 }, energyAtCheckin: 5 }] }));
store.init();
const old = store.get("progressLog")[0] || {};
ok("6a. an old soreness record is dropped on load", !("conditionScores" in old) && old.energyAtCheckin === 5, JSON.stringify(old));
store.set("activeProgramme", { programmeId: "p1", currentWeek: 1, currentPhase: "build" });
store.set("conditionPainScores", { knee: 6 });
const eng = await import(new URL("js/data/programmeEngine.js", ROOT).href);
const rec = eng.recordSession || eng.default?.recordSession;
if (typeof rec === "function") {
  rec({ focus: "strength", energy: 5, durationMinutes: 20, exerciseCount: 4, conditionScores: { knee: 6 } });
  const last = store.get("progressLog").slice(-1)[0] || {};
  ok("6b. a new programme session keeps no soreness levels", !("conditionScores" in last) && last.focus === "strength", JSON.stringify(last));
} else ok("6b. the engine's write path is reachable", false, "recordSession not exported");
ok("6c. the gym programme no longer passes them", !/conditionScores/.test(src("js/views/gym-programme.js")));

// 7. Red flag.
const rf = await import(new URL("js/data/red-flag.js", ROOT).href);
const rfSrc = src("js/data/red-flag.js");
ok("7a. the introduction says \"sore\"", /You've marked an area as sore, so before you exercise/.test(rfSrc));
ok("7b. its version moved, so everyone is asked again", rf.RED_FLAG_VERSION >= "2026-11-29.1" && /^\d{4}-\d{2}-\d{2}\.\d+$/.test(rf.RED_FLAG_VERSION), rf.RED_FLAG_VERSION);

console.log(`\nVERIFY-MHRA-WORDING: ${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
