/*
 * tools/verify-android-statusbar.mjs
 * 21 Dec 2026 v1
 *
 * STATUS-BAR (Graeme, 21 Dec, screenshots from the Android test app: the
 * "← Settings" link sat under the clock and Help sat on the battery icons).
 * Android 15 and later draw apps edge to edge, and the page asks for
 * viewport-fit=cover, so Capacitor put the page under the bars.
 *
 *   A. The shell's COPY of index.html says viewport-fit=contain; the web
 *      page itself still says cover (the web app is unchanged).
 *   B. Capacitor is told the same (SystemBars: native insets, hint contain,
 *      light icons), so the page is kept between the bars from the start.
 *   C. The strip behind the bars is the app's navy with light icons, so it
 *      never shows a white band (styles.xml and alongside_colors.xml), and
 *      the build copies them in.
 * Self-checks: a cover copy, a cover hint and a white strip each fail.
 */
import { readFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log("  PASS  " + m); } else { fail++; console.log("  FAIL  " + m); } };

console.log("A. the shell's copy of the page");
execFileSync(process.execPath, ["native/tools/copy-web.mjs"], { stdio: "pipe" });
const shellPage = readFileSync("native/www/index.html", "utf8");
rmSync("native/www", { recursive: true, force: true });
const webPage = readFileSync("index.html", "utf8");
const fit = h => (h.match(/viewport-fit=(\w+)/) || [])[1];
ok(fit(shellPage) === "contain", "A1 the Android copy says viewport-fit=contain");
ok(fit(webPage) === "cover", "A2 the web page itself is unchanged (cover)");
ok(shellPage.replace("viewport-fit=contain", "viewport-fit=cover") === webPage, "A3 nothing else in the copy differs");
ok(fit(webPage) !== "contain", "A-self: the web page alone would fail A1");

console.log("\nB. Capacitor's settings");
const cfg = JSON.parse(readFileSync("native/capacitor.config.json", "utf8"));
const sb = cfg.plugins?.SystemBars || {};
const goodB = s => s.insetsHandling === "native" && s.initialViewportFitValueHint === "contain" && s.style === "DARK";
ok(goodB(sb), "B1 SystemBars: insets handled natively, hint contain, light icons (DARK)");
ok(!goodB({ ...sb, initialViewportFitValueHint: "cover" }), "B-self: a cover hint fails");

console.log("\nC. the strip behind the bars");
const styles = readFileSync("native/android-res/values/styles.xml", "utf8");
const colours = readFileSync("native/android-res/values/alongside_colors.xml", "utf8");
const goodC = (st, co) => /<style name="AppTheme\.NoActionBar"[\s\S]*?<item name="android:windowBackground">@color\/alongside_bars<\/item>[\s\S]*?<\/style>/.test(st)
  && /<item name="android:windowLightStatusBar">false<\/item>/.test(st)
  && /<color name="alongside_bars">#0F172A<\/color>/.test(co);
ok(goodC(styles, colours), "C1 the window behind the bars is the app's navy #0F172A, with light icons");
ok(/AppTheme\.NoActionBarLaunch/.test(styles) && /<style name="AppTheme" /.test(styles), "C2 Capacitor's other styles are kept");
ok(!goodC(styles, colours.replace("#0F172A", "#FFFFFF")), "C-self: a white strip fails");
const wf = readFileSync(".github/workflows/build-android.yml", "utf8");
ok(wf.indexOf("cp -r android-res/. android/app/src/main/res/") > wf.indexOf("npx cap add android"), "C3 the build copies them in after cap add");

console.log(`\nVERIFY-ANDROID-STATUSBAR: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
