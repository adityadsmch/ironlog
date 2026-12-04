# Iron Log (PWA)

A gym workout tracker that installs on your iPhone like an app and works offline.
No build step and no dependencies: it is plain HTML, CSS and JavaScript.

## Files

| File | What it is |
|---|---|
| `index.html` | App shell, PWA meta tags, settings drawer markup |
| `styles.css` | All styling (iOS look, light and dark mode) |
| `app.js` | All app logic (workouts, history calendar, progress charts, settings, passkey lock) |
| `manifest.webmanifest` | Install info: name, icons, standalone display |
| `sw.js` | Service worker that caches the app for offline use |
| `icons/` | App icons (192, 512, maskable, 180 Apple touch icon, favicon, SVG) |

## Features

Workouts split into editable templates (sample: 6-day modified PPL with targets), exercise library
with search, muscle and equipment filters, set logging with PR badges, streak box, history calendar,
muscle-group volume charts (daily, weekly, monthly), per-exercise benchmarks, profile and body
measurements, backup export and import, passkey lock, haptics and click sounds, reset with confirmation.

## Run it on your iPhone

A PWA must be served over **HTTPS** (opening the files straight from disk will not install or work offline).
The simplest free options:

1. **Netlify Drop:** go to app.netlify.com/drop and drag this whole folder onto the page. You get an HTTPS link.
2. **GitHub Pages:** put these files in a repository, then Settings > Pages > deploy from the main branch.
3. **Cloudflare Pages** or any static host works the same way.

Then on your iPhone:

1. Open the link in **Safari** (it must be Safari for installing).
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open Iron Log from the Home Screen. After the first load it works offline.

## Test on your computer first

From this folder run `python3 -m http.server 8000` and open http://localhost:8000
(service workers are allowed on localhost). Press Ctrl+C to stop.

Automated checks for the streak and XP rules: with the server running, open
http://localhost:8000/tests/ and every line should show a green ✓. The tests switch off saving first,
so they never change your workouts.

## Your data

- Everything is stored in the browser's local storage on that device. Nothing is sent anywhere.
- iOS can clear web data for sites you haven't opened for a long time, and adding the app to the
  Home Screen reduces the risk. **Settings > Backup > Export backup** saves a JSON file (share sheet:
  Files, iCloud Drive, AirDrop). **Import backup** restores it.
- The passkey lock is a gate on that device only. It does not encrypt the stored data.
  Passkeys need the HTTPS site (not localhost files) and Face ID or Touch ID set up on the phone.
- Data is separate per address. If you change the web address of the app, export a backup first and import it on the new one.

## Updating the app

Replace the files on your host. The service worker refreshes cached files in the background,
so the new version appears the next time the app is opened (sometimes after opening it twice).
To force everyone onto a fresh copy, change `CACHE="iron-log-v1"` in `sw.js` to `iron-log-v2`.

## Differences from the version in Claude

The Claude-hosted version could also back up to your Claude account. A standalone site has no
account system, so that is replaced by backup files. Everything else is the same.

## Native iPhone & Mac app

`IronLog-iOS/` contains an Xcode project that packages Iron Log as a native SwiftUI app for
iPhone and Mac (Mac Catalyst), with Face ID / Touch ID lock, native share sheet and haptics.
Open `IronLog-iOS/IronLog.xcodeproj` in Xcode and press ⌘R. See `IronLog-iOS/README.md` for details.
The web files the app bundles live in `IronLog-iOS/IronLog/Web/`.

## Android app (APK)

`IronLog-Android/` wraps the same web files in a full-screen, offline Android WebView (Android 7.0+).
Build it on a Mac with JDK 17 and the Android SDK (platform 34, build-tools 34.0.0) installed:

    IronLog-Android/build.sh

The signed APK is written to `IronLog-Android/build/IronLog.apk`. The signing key is kept outside the repo in
`~/Library/Android/ironlog-release.jks` (password in `ironlog-keystore.pass` next to it). Back both up: updates
must be signed with the same key, or Android won't install them over the old version. Raise `VERSION_CODE`
for each new build, e.g. `VERSION_CODE=2 VERSION_NAME=1.1 IronLog-Android/build.sh`.
