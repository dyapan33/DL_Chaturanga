# Web Permissions & Browser APIs — Valex Chess

**Last Updated:** 27th December, 2026 · **Scope:** UK-Only Service · **Contact:** `support@dletten.com`

Valex Chess requests **no invasive hardware permissions**. All sensitive browser permissions are explicitly disabled at the HTTP header level via `Permissions-Policy` in [vercel.json](../vercel.json).

---

## 1. Explicitly Blocked Permissions (`Permissions-Policy`)
The following permissions are **never requested** and are actively blocked by HTTP headers:

| Permission | Policy | Notes |
| --- | --- | --- |
| **Camera** | `camera=()` (Blocked) | Never accessed. |
| **Microphone** | `microphone=()` (Blocked) | Never accessed. |
| **Geolocation** | `geolocation=()` (Blocked) | Never accessed. |
| **Payment Handler** | `payment=()` (Blocked) | Valex Chess has no payments or microtransactions. |
| **Push Notifications** | Not requested | Valex Chess never requests browser notification permissions. |

---

## 2. Browser APIs & Optional Capabilities Used

| Capability / API | Where Used | Triggered By | Purpose & Data Handling |
| --- | --- | --- | --- |
| **Clipboard Write (`navigator.clipboard.writeText`)** | `BotSelector.js`, `MoveList.js`, `Main.js` | User click only | Copies room invite links, tournament codes, PGN move lists, or FEN strings when you click a Copy button. Valex Chess **never reads** from your clipboard. |
| **File Picker (`<input type="file">`)** | `Main.js`, `Settings.js`, `StatsDashboard.js` | User click only | Lets you select local images/videos for custom chess pieces, glassmorphism backgrounds, your private local Stats profile picture/banner, or `.json` theme/backup files. Files stay strictly on your device, are only viewable by you, are never uploaded to our servers, and your local profile (bio, profile picture, and banner) is stripped and reset to default during Device-to-Device Sync. |
| **Local Storage & IndexedDB (`localStorage`, `indexedDB`)** | `StorageKeys.js`, `Settings.js`, `GameStore.js`, `StatsDashboard.js`, `Gamification.js`, `Lessons.js`, `Puzzles.js` | User consent choice | Stores games, themes, custom pieces, background media, and optional progress locally on your device. Governed by the blocking storage consent gate (**Accept Local Storage**, **Essential Only**, or **Reject All**) and erasable anytime via **Settings → Data Management → Delete All My Data**. |
| **Audio Output (`Assets/Sounds/*.wav`, `Web Audio API`, `speechSynthesis`)** | `Feedback.js`, `KokoroTts.js`, `Main.js` | User interaction / toggle | Plays pre-generated static `.wav` board/expression sound effects (with local Web Audio API fallback) and provides optional text-to-speech narration for Game Reviews and Bot/Coach lines. Can be muted anytime from the sidebar audio toggle. |
| **Reduced Motion (`prefers-reduced-motion`)** | `EmotiveEngine.js`, `Settings.js`, `Style.css` | Automatic / Settings Studio | Automatically downgrades Emotive UI animations and particle bursts when the operating system requests reduced motion; also configurable manually via **Settings → Emotive UI** (`Full`, `Subtle`, or `Off`). |
| **Vibration (`navigator.vibrate`)** | `Feedback.js` | Gameplay events (mobile) | Provides subtle haptic feedback on moves, captures, and checks on supported mobile devices. |
| **BroadcastChannel (`BroadcastChannel`)** | `FairPlay.js`, `Multiplayer.js`, `PublicLobby.js`, `Tournament.js` | Active multiplayer / tabs | Coordinates local multi-tab Fair Play locks and same-browser multiplayer/tournament tabs strictly inside your own browser. |
| **Service Worker (`navigator.serviceWorker`)** | `Main.js`, `ServiceWorker.js` | Automatic (HTTP/HTTPS) | Caches static app assets for offline PWA play. Never caches `/api/*` endpoints, AI Coach replies, or free-text user input. |
| **Web Workers (`Worker`)** | `ChessBot.js`, `GameReview.js` | Bots / Analysis / Review | Runs the client-side chess engine in an isolated local browser worker thread. |
