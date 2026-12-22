# Third-Party Services, Libraries & CDNs

Valex Chess is designed to be local-first, zero-signup, and ad-free. Below is the complete list of third-party services, Content Delivery Networks (CDNs), and open-source libraries used by the application, what data they receive, and how to disable or self-host them.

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
| **unpkg** (`https://unpkg.com`) | `lucide@latest` | Lucide Icons (ISC License) | UI vector icons |
| **unpkg** (`https://unpkg.com`) | `peerjs@latest/dist/peerjs.min.js` | PeerJS (MIT License) | Peer-to-peer WebRTC multiplayer client |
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

## 4. Optional AI Coaching Provider (Opt-In Only)
The AI Coach is **disabled by default** (`ValexIsAiCoachOptedIn() === false`). No requests are sent unless a user explicitly opts in via **Settings → Data Management**, **Lessons**, or **Game Review**.

| Service | Endpoint | Purpose | Data Sent |
| --- | --- | --- | --- |
| **OpenRouter** *(default, configurable)* | `https://openrouter.ai/api/v1/chat/completions` (proxied via `/api/Coach`) | Optional natural-language coaching, custom lesson generation, game naming, archive search, and multiplayer name sanitisation | Chess positions (FEN), move lists, engine evaluation facts, and user coaching questions (users are warned never to enter personal data) |

- **No Prompt Logging:** `/api/Coach` is stateless, sends `Cache-Control: no-store`, and never logs prompts or responses.
- **Self-Hosting / Local Models:** Set `AI_BASE_URL` (e.g., Ollama `http://localhost:11434/v1/chat/completions`) and `DEFAULT_MODEL` to keep 100% of AI inference on your own machine, or leave them unset to disable AI entirely. See [README.md](README.md) for setup details.

---

## 5. Support Email Processing
| Service | Purpose | Data Sent | Retention |
| --- | --- | --- | --- |
| **EmailBump** | Receives and processes support and legal enquiries sent to `support@dletten.com` | Your email address, display name (if provided), and message contents when you email us | Retained for 1 month and then deleted (or deleted sooner upon request) |

---

## 6. Browser-Native APIs (No Third-Party Servers)
The following features run entirely inside your browser without contacting any external service:
- **localStorage & IndexedDB:** Stores saved games, stats, Elo history, streaks, trophies, lessons, themes, custom pieces, uploaded background media, and on-device consent records (centralised in `JS/StorageKeys.js`).
- **Web Audio API & Web Speech API:** Synthesises board sound effects and optional spoken coach narration locally on your device.
- **BroadcastChannel API:** Coordinates local multi-tab Fair Play match locks strictly between tabs in your own browser.
- **Service Worker (`ServiceWorker.js`):** Caches static app assets for offline PWA use; never caches `/api/*` responses or free-text user input.
