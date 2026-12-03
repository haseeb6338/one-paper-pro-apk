// @ts-check
/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: "com.onepaperprep.app",
  appName: "One Paper Pro",
  webDir: "www",
  // STATIC BUILD (3 Dec 2026): the APK bundles the static One Paper Pro
  // web app (www/) — all 306 lessons / 10,793 MCQs are embedded as local
  // JSON (assets/data/) and loaded by relative fetch(). No server, no
  // login, no viewer assertion, no network needed (Google Fonts fall back
  // to system fonts offline). The app works fully offline.
  // No `server.url` — do NOT point this at a remote URL; the bundled
  // copy IS the app. (A future fullstack build with login/premium would
  // need a public server URL set here instead.)
  android: {
    allowMixedContent: false,
  },
};

module.exports = config;
