/*
 * tools/verify-android-icon.mjs
 * 21 Dec 2026 v1
 *
 * ANDROID-ICON (Graeme, 21 Dec: "It's installed, but without the logo icon").
 * The Android project is made fresh on every build and starts with
 * Capacitor's placeholder icon. This proves the real icon files exist at the
 * right sizes and that the build copies them in after `cap add` and before
 * `cap sync`. Self-check: a workflow with the copy line removed must fail.
 */
import { readFileSync, existsSync } from "node:fs";
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log("  PASS  " + m); } else { fail++; console.log("  FAIL  " + m); } };
function pngSize(p) { const b = readFileSync(p); return [b.readUInt32BE(16), b.readUInt32BE(20)]; }
const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [d, m] of Object.entries(dens)) {
  for (const [f, dp] of [["ic_launcher", 48], ["ic_launcher_round", 48], ["ic_launcher_foreground", 108]]) {
    const p = `native/android-res/mipmap-${d}/${f}.png`, want = Math.round(dp * m);
    ok(existsSync(p) && pngSize(p)[0] === want && pngSize(p)[1] === want, `${p} is ${want} by ${want}`);
  }
}
const bgx = readFileSync("native/android-res/values/ic_launcher_background.xml", "utf8");
ok(/<color name="ic_launcher_background">#0F1629<\/color>/.test(bgx), "adaptive background is the icon's navy #0F1629");
function copiesIcon(wf) {
  const add = wf.indexOf("npx cap add android"), cp = wf.indexOf("cp -r android-res/. android/app/src/main/res/"), sync = wf.indexOf("npx cap sync android");
  return add >= 0 && cp > add && sync > cp;
}
const wf = readFileSync(".github/workflows/build-android.yml", "utf8");
ok(copiesIcon(wf), "the build copies the icon in after cap add and before cap sync");
ok(!copiesIcon(wf.replace("cp -r android-res/. android/app/src/main/res/", "")), "self-check: without the copy line the check fails");
ok(!copiesIcon(wf.replace("npx cap add android", "npx cap sync android\n").replace(/npx cap sync android(?![\s\S]*npx cap sync android)/, "")), "self-check: wrong order fails");
console.log(`\nVERIFY-ANDROID-ICON: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
