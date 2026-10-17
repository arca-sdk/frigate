# Frigate mobile app

An Expo (React Native) app for Frigate, built on Frigate's API with its own
UI. It connects to any number of Frigate servers at once, such as one at home
and one at work, and shows their cameras and review items together.

It talks to servers only through the shared packages:

- `@frigate/client` checks a server's API version at `/api/info`, signs in with
  an app session (refresh tokens kept in the device keychain), and makes typed
  API calls.
- `@frigate/contracts` provides the API types, generated from the backend.

## What it does

- **Servers:** add a server by address, check that its API version is one this
  app supports, and sign in. Each server keeps its own session. When a session
  ends (signed out from Frigate's settings, or the password changed), the app
  asks to sign in again.
- **Cameras:** every camera from every server, grouped by server. Frames
  refresh every 10 seconds in the grid and every second on a camera's page.
- **Review:** alerts or detections from all servers, newest first. Opening one
  plays its recording (HLS from `/vod`) and marks it reviewed.

Not yet: live video (phones need a stream format the server doesn't expose
yet), push notifications, and finding servers through the remote access
account.

## Running it

Install from the repository root, then build a development app. The app uses
native modules and config plugins, so it needs a development build rather than
Expo Go.

```bash
pnpm install
cd mobile
pnpm run android   # or: pnpm run ios
```

Android builds need `ANDROID_HOME` pointing at the Android SDK and a JDK 17
or newer. Without a system JDK, use the one bundled with Android Studio:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export JAVA_HOME=/path/to/android-studio/jbr
```

A server must run a Frigate with app sign-in (API version 1 or later). Use its
authenticated address: the remote access (Connect or Tailscale) address, or
`https://<host>:8971`. Plain `http` addresses are allowed for servers on the
local network.

## Checks

```bash
pnpm run typecheck
pnpm run test
CI=1 pnpm exec expo export --platform android --platform ios --output-dir dist
```

The bundle identifier and package name (`com.arcasdk.frigate` in `app.json`)
are placeholders until the app is published.
