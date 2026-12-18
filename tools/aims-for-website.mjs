/**
 * tools/aims-for-website.mjs
 * 18 Dec 2026 v1
 *
 * N13 PHYSIO-ARC. The website's edit-plan page lets a physio or trainer
 * suggest an arc, so it needs the app's aims and what feeds each (ids and
 * labels only). This writes them, from js/data/aims.js, to
 * ../website/edit-plan/aims-list.js. Run it after any change to the aims:
 *
 *   node tools/aims-for-website.mjs          write the website's copy
 *   node tools/aims-for-website.mjs --check  exit 1 if the copy is not the same
 *
 * verify-physio-arc runs the check in the suite. Not a gate itself.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";

export async function aimsList() {
  const { AIMS, STRANDS } = await import(new URL("../js/data/aims.js", import.meta.url).href);
  return AIMS.list.map(a => ({ id: a.id, label: a.label, ...(a.adultOnly ? { adultOnly: true } : {}),
    strands: a.strands.filter(s => STRANDS[s] && STRANDS[s].label).map(s => ({ id: s, label: STRANDS[s].label })) }));
}
export async function aimsFile() {
  return `/*\n * edit-plan/aims-list.js\n * 18 Dec 2026 v1\n * Made by the app's tools/aims-for-website.mjs from its js/data/aims.js.\n * Do not edit by hand: run that tool. The aims and what feeds each, ids and\n * labels only, for Suggest an arc (N13).\n */\nexport const AIMS_LIST = ${JSON.stringify(await aimsList(), null, 1)};\n`;
}
const TARGET = new URL("../../website/edit-plan/aims-list.js", import.meta.url);
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const want = await aimsFile();
  if (process.argv.includes("--check")) {
    const ok = existsSync(TARGET) && readFileSync(TARGET, "utf8") === want;
    console.log(ok ? "OK: the website's aims are the app's" : "STALE: run node tools/aims-for-website.mjs");
    process.exit(ok ? 0 : 1);
  }
  writeFileSync(TARGET, want);
  console.log("Wrote", TARGET.pathname);
}
