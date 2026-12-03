# One Paper Pro — Android APK (static build)

Capacitor wrapper for the One Paper Pro exam-prep app (306 lessons,
10,793 MCQs, all free). The APK bundles the **static** web app, so it
works fully offline — no server, no login, no network needed.

## What is inside

- **App** — `capacitor.config.js`
  - `appId`: `com.onepaperprep.app`
  - `appName`: `One Paper Pro`
  - `webDir`: `www/` (the static One Paper Pro web app, copied in)
  - `www/` contains `index.html` + `assets/data/` (306 lessons,
    692 sets, 10,793 MCQs) — loaded by relative `fetch()`, so the
    app works with no server and no internet (Google Fonts fall back
    to system fonts offline).
- **Android platform** — `android/` (Capacitor 7.6.11)
- **FLAG_SECURE** — `android/app/src/main/java/com/onepaperprep/app/MainActivity.java`
  sets `WindowManager.LayoutParams.FLAG_SECURE` in `onCreate`, so
  screenshots and screen recording are blocked in the APK. This is
  the only way to block screenshots (the web app cannot).
- **Launcher icon** — the One Paper Pro book icon
  (`android/app/src/main/res/mipmap-*/`), adaptive-icon background
  navy `#0D2B4E`.
- **Version** — `versionCode 1`, `versionName "1.0"`
  (`android/app/build.gradle`).

## How to build (GitHub Actions — the supported way)

The Gradle build does **not** complete in this VM (the Gradle daemon
never answers the client — `DaemonConnectionException` on every
attempt, despite fresh daemon, `--no-daemon`, `-Xmx1024m`, proxy
unset, stale daemon removal). Do not waste time retrying it here.
Build on GitHub Actions instead (free).

### One-time setup (the user does this)

1. Create a free GitHub account (if you do not have one):
   https://github.com/signup
2. Create a **new empty public repository** (e.g. `one-paper-pro-apk`).
   Do not add a README, .gitignore, or license in the GitHub UI —
   leave it completely empty.
3. On this computer, push this folder's contents to that repository:
   ```bash
   cd ~/workspace/exam-prep-app/apk
   git init
   git add .
   git commit -m "One Paper Pro APK (static build)"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/one-paper-pro-apk.git
   git push -u origin main
   ```
   Only the project files are pushed (see `.gitignore` — the local
   JDK, Android SDK, Gradle distribution and `node_modules` are NOT
   pushed; GitHub Actions installs its own).
4. On GitHub, open the repository → **Actions** tab → the
   **"Build APK"** workflow runs automatically on the push.
   (Or run it manually: Actions → Build APK → **Run workflow**.)

### Getting the .apk

1. Wait for the workflow run to finish (green checkmark, a few
   minutes — first run downloads Gradle + the Android SDK).
2. Open the finished run → **Artifacts** → download
   **`one-paper-pro-debug-apk`**.
3. Unzip it — inside is `app-debug.apk`.
4. Install on a phone: copy the file to the phone and tap it
   (allow "Install unknown apps" for the file manager/browser), or
   `adb install app-debug.apk` from a computer.

The APK is a **debug** build (no release keystore). That is enough
to install and use it. For a Play Store release build, use
`assembleRelease` plus a signing key — not set up yet.

## How to build locally (only on a machine where Gradle works)

```bash
cd ~/workspace/exam-prep-app/apk
export JAVA_HOME=$PWD/jdk17
export ANDROID_HOME=$PWD/android-sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME
export GRADLE_USER_HOME=$PWD/.gradle
export PATH=$JAVA_HOME/bin:$PATH
npx cap sync android
./android/gradlew assembleDebug
# APK lands in: android/app/build/outputs/apk/debug/app-debug.apk
```

Note: the local `jdk17/`, `android-sdk/` and `gradle-dist/` folders
are a toolchain installed in this folder for local attempts only.
They are NOT pushed to GitHub (see `.gitignore`).

## Why a static build (not the fullstack app)

The live fullstack app (`one-paper-prep`) is hosted only inside the
Muse environment and cannot be reached by a standalone APK (no
public URL; its actions require a Muse platform viewer assertion).
The static version has no server at all, so bundling it into the
APK removes that blocker entirely. A future fullstack build with
login/premium would need a public server URL set as `server.url`
in `capacitor.config.js` — not applicable to this static APK.

## Status (3 Dec 2026)

- APK project reconfigured for the static version: **done**.
- Static content bundled + verified (306 lessons / 692 sets /
  10,793 MCQs in both `www/` and the Android assets): **done**.
- `cap sync` (local): **works**.
- Built `.apk` file: **not produced yet** — build it on GitHub
  Actions (see above). No APK has been produced in this VM.
