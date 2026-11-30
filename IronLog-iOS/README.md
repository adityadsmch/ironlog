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

## Native iOS app

`IronLog.xcodeproj` wraps the web app in a native SwiftUI iPhone app (iOS 16+). The web files in
`IronLog/Web/` are bundled into the app, so it runs fully offline with no server.

| Web feature | In the iOS app |
|---|---|
| localStorage data | Kept in the app's own container (`ironlog://app` origin), survives relaunches |
| Passkey lock | Face ID / Touch ID / passcode via LocalAuthentication |
| Export backup | Native share sheet (Files, AirDrop, Mail, …) |
| Haptics | Native iPhone haptic feedback |
| Service worker, "Add to Home Screen" card | Turned off (not needed in a native app) |

The JavaScript side detects the app with `NATIVE` in `app.js` and talks to Swift through
`window.webkit.messageHandlers.ironlog` (see `IronLog/NativeBridge.swift`). The web version is unchanged.

**Run in the Simulator:** open `IronLog.xcodeproj` in Xcode, pick an iPhone simulator, press ⌘R.

**Run on your iPhone:**
1. Xcode → Settings → Accounts → add your Apple ID.
2. Select the IronLog target → Signing & Capabilities → choose your Team, and change the
   Bundle Identifier from `com.ironlog.app` to something unique (e.g. `com.yourname.ironlog`).
3. Plug in your iPhone, enable Developer Mode on it (Settings → Privacy & Security), select it in Xcode, press ⌘R.

With a free Apple ID the app works for 7 days before you need to run it from Xcode again; a paid
Apple Developer account ($99/yr) removes that limit and lets you ship to TestFlight / the App Store.

**Updating the web app:** edit the files in `IronLog/Web/` and rebuild.

## Mac desktop app

The same Xcode target also builds a native Mac app (Mac Catalyst), so the iPhone and Mac apps share
one codebase. In Xcode choose **My Mac (Mac Catalyst)** as the run destination and press ⌘R, or:

    xcodebuild -project IronLog.xcodeproj -scheme IronLog -configuration Release \
      -destination 'platform=macOS,variant=Mac Catalyst' build

It's signed to run locally on this Mac (no Apple account needed). On the Mac the lock uses Touch ID
or your Mac password, and the window opens phone-sized (resizable between 400 and 720 pt wide).
