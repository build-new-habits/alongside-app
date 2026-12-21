<!-- 21 Dec 2026 v1 -->
# Android app icon

Made from `assets/images/logo-icon-512.png`, the same icon the web app puts on the home screen, never redrawn. The Android project is made fresh on every build (`npx cap add android`), which starts with Capacitor's placeholder icon; the workflow copies this folder over `android/app/src/main/res/` straight after, before `cap sync`.

- `mipmap-*/ic_launcher.png`, `ic_launcher_round.png`: older Android (48 dp).
- `mipmap-*/ic_launcher_foreground.png`: adaptive icon (108 dp, art at 72 dp so no phone's mask cuts the figures).
- `values/ic_launcher_background.xml`: the adaptive icon's background, #0F1629 (the icon's own navy).

To change the icon: change `logo-icon-512.png`, then regenerate these files (the script is in the 21 Dec 2026 ANDROID-ICON commit message).
