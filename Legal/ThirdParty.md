# Third-Party Services, Libraries & CDNs

**Last Updated:** 27th December, 2026 · **Contact:** `support@dletten.com`

Valex Chess (`Index.html`, `Play.html`, and `Legal.html`) is designed to be local-first, zero-signup, and ad-free. Below is the complete list of third-party services, Content Delivery Networks (CDNs), and open-source libraries used by the application, what data they receive, and how to disable or self-host them.

---

## 1. Hosting & Serverless Infrastructure
| Service | Purpose | Data Sent | Notes |
| --- | --- | --- | --- |
| **Vercel** | Static web hosting and serverless functions (`/api/Coach`, `/api/puzzles`) | Standard HTTP request metadata (IP address, user agent, requested path) | Enforces security headers via `vercel.json` and rate limiting on `/api/puzzles`. |

---

## 2. Content Delivery Networks (CDNs)
The following public CDNs deliver client-side JavaScript libraries to the browser. As with any CDN, your browser sends standard HTTP headers (IP address, user agent); `Index.html` sets `<meta name="referrer" content="no-referrer">` to strip referrer headers.

| CDN | Asset Loaded | Library & License | Purpose |
| --- | --- | --- | --- |
| **unpkg** (`https://unpkg.com`) | `lucide@0.469.0` | Lucide Icons (ISC License) | UI vector icons |
| **unpkg** (`https://unpkg.com`) | `peerjs@1.5.4/dist/peerjs.min.js` | PeerJS (MIT License) | Peer-to-peer WebRTC multiplayer and device sync client |
| **jsDelivr** (`https://cdn.jsdelivr.net`) | `markdown-it@14.1.0/dist/markdown-it.min.js` | markdown-it (MIT License) | Safe HTML-disabled Markdown rendering for coach replies |
| **cdnjs (Cloudflare)** (`https://cdnjs.cloudflare.com`) | `stockfish.js/10.0.2/stockfish.js` | Stockfish.js (GPL-3.0 License) | Client-side chess engine running locally inside a browser Web Worker for bots, move analysis, and game reviews |

---

## 3. Multiplayer Signaling & Relay Services
Used **only** when you actively create/join an online multiplayer room, enter the public matchmaking queue, or host/join a multiplayer tournament. Offline play against bots, puzzles, lessons, and game reviews never contact these services.

| Service | Endpoints | Purpose | Data Sent |
| --- | --- | --- | --- |
| **PeerJS Cloud** | `https://*.peerjs.com`, `wss://*.peerjs.com` | WebRTC peer discovery & handshake signaling | Ephemeral peer ID and WebRTC SDP/ICE signaling metadata |
| **ntfy.sh** | `https://ntfy.sh`, `wss://ntfy.sh` | Real-time pub/sub relay fallback for room handshakes, public matchmaking queue, and tournament bracket updates | Ephemeral room/tournament codes, sanitised display names, and chess moves |

---

## 4. Optional AI Coaching & Expressive Voice Providers (Opt-In Only)
Both the AI Coach and external expressive voice generation are **disabled by default** (`ValexIsAiCoachOptedIn() === false`). No requests are sent unless a user explicitly opts in via **Settings → Data Management**, **Lessons**, or **Game Review**.

| Service | Endpoint | Purpose | Data Sent |
| --- | --- | --- | --- |
| **OpenRouter** *(default, configurable)* | `https://openrouter.ai/api/v1/chat/completions` (proxied via `/api/Coach`) | Optional natural-language coaching, custom lesson generation, game naming, archive search, and multiplayer name sanitisation | Chess positions (FEN), move lists, engine evaluation facts, and redacted user coaching questions (users are warned never to enter personal data) |
| **Hugging Face Spaces** (`Dyapan7/dyausgpt-qwen3-tts` or configurable Kokoro-82M Space, US region) | `https://dyapan7-dyausgpt-qwen3-tts.hf.space` (proxied via `/api/Tts`; supports `HF_TTS_ENGINE=kokoro`) | Optional expressive text-to-speech voice synthesis for bot and coach dialogue (falls back automatically to local browser Web Speech API) | PII-redacted chess dialogue text (max 350 chars), voice/speaker ID, and speed/style preset; authenticated server-side via `HF_TOKEN` |
| **Hugging Face Hub / jsDelivr / esm.sh** *(Opt-in local neural TTS only)* | `https://huggingface.co`, `https://*.hf.co`, `https://cdn.jsdelivr.net`, `https://esm.sh` | Optional local in-browser **hexgrad/Kokoro-82M** (`onnx-community/Kokoro-82M-v1.0-ONNX` via `kokoro-js`) when explicitly triggered via `JS/KokoroTts.js` (not auto-loaded on page load) | Standard CDN/model-download HTTP request metadata only; synthesis runs 100% locally in-browser once cached |

- **No Prompt or Voice Logging:** `/api/Coach` and `/api/Tts` are stateless, send `Cache-Control: no-store`, and never log prompts, text, or responses. `/api/Tts` is rate-limited (`35 req / 60s`).
- **Device-to-Device Sync (`JS/DeviceSync.js`):** Uses **PeerJS Cloud** signaling solely to connect two of your own devices directly over WebRTC for permanent two-way backup sync (live session only; zero server storage). Your private local profile (`ValexChessProfile_v1`: bio, profile picture, and banner) is automatically stripped before transfer and reset to default on both devices.
- **Self-Hosting / Local Models:** Set `AI_BASE_URL` (e.g., Ollama `http://localhost:11434/v1/chat/completions`) and `DEFAULT_MODEL` to keep 100% of AI inference on your own machine, or leave `OPENROUTER_API_KEY` / `HF_TOKEN` unset to disable external AI/TTS entirely. See [README.md](../README.md) for setup details.

---

## 5. Support Email Processing
| Service | Purpose | Data Sent | Retention |
| --- | --- | --- | --- |
| **EmailBump** | Receives and processes support and legal enquiries sent to `support@dletten.com` | Your email address, display name (if provided), and message contents when you email us | Retained for 1 month and then deleted (or deleted sooner upon request) |

---

## 6. Browser-Native APIs (No Third-Party Servers)
The following features run entirely inside your browser without contacting any external service:
- **localStorage & IndexedDB:** Stores saved games, stats, Elo history, streaks, trophies, lessons & openings progress, themes, Emotive UI intensity (`full` / `subtle` / `off`), custom pieces, private local-only profile (bio, profile picture, banner — reset on device sync), uploaded background media, and on-device consent records (centralised in `JS/StorageKeys.js`).
- **Local Static ECO Openings Database (`Data/OpeningsBank.json`):** Bundled CC0 Public Domain database of 3,865 ECO chess openings loaded statically for offline Opening Explorer search and live opening detection (zero external runtime calls).
- **Static Sound Effects (`Assets/Sounds/*.wav`), Web Audio API & Web Speech API:** Plays pre-generated static `.wav` sound effects (created offline with ElevenLabs; zero runtime calls to ElevenLabs) with procedural Web Audio API fallback and optional spoken coach narration locally on your device.
- **BroadcastChannel API:** Coordinates local multi-tab Fair Play match locks strictly between tabs in your own browser.
- **Service Worker (`ServiceWorker.js`):** Caches static app assets for offline PWA use; never caches `/api/*` responses or free-text user input.
