/**
 * native/tools/copy-web.mjs
 * 21 Dec 2026 v2
 *
 * v2 - STATUS-BAR (Graeme, 21 Dec, on his phone: the back link and Help sat
 *   under the clock and battery). One change to the shell's COPY of
 *   index.html, never the web page itself: viewport-fit=cover becomes
 *   viewport-fit=contain, so Capacitor (SystemBars, insetsHandling native)
 *   keeps the app below the status bar and above the navigation bar on every
 *   Android version. Everything else is copied unchanged.
 *
 * 12 Dec 2026 v1
 *
 * N6 WRAP (13b). Copies the web app, unchanged, into native/www for the
 * Android shell. Only what the app itself loads: the page, its styles, code,
 * images and the coach's finished recordings. Never the checks (tools/), the
 * notes (docs/), the recordings' raw uploads (audio/raw/) or this folder.
 *
 *   node native/tools/copy-web.mjs        (from anywhere)
 */
import { cpSync, rmSync, mkdirSync, existsSync, statSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const WWW = path.resolve(HERE, "../www");

export const COPY = ["index.html", "manifest.json", "messages.json", "sw.js", "css", "js", "assets", "audio"];
export const LEAVE = ["audio/raw", "audio/README.md"];

rmSync(WWW, { recursive: true, force: true });
mkdirSync(WWW, { recursive: true });
for (const p of COPY) {
  const from = path.join(ROOT, p);
  if (!existsSync(from)) { console.error(`missing: ${p}`); process.exit(1); }
  cpSync(from, path.join(WWW, p), {
    recursive: true,
    filter: src => !LEAVE.some(l => path.relative(ROOT, src).replace(/\\/g, "/") === l),
  });
}
if (!statSync(path.join(WWW, "index.html")).isFile()) process.exit(1);
const page = path.join(WWW, "index.html");
const html = readFileSync(page, "utf8");
if ((html.match(/viewport-fit=cover/g) || []).length !== 1) { console.error("index.html: expected one viewport-fit=cover"); process.exit(1); }
writeFileSync(page, html.replace("viewport-fit=cover", "viewport-fit=contain"));
console.log(`copied ${COPY.length} parts of the web app into native/www`);
