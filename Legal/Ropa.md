# Record of Processing Activities (ROPA) & Data Flow Map (UK GDPR Article 30)

**Service:** Valex Chess (`https://valexchess.dletten.com/`) · **Scope:** UK-Only Service · **Document Version:** `1.0`  
**Organisation / Data Controller:** Valex Chess (operated by DLetten) · **Contact:** `support@dletten.com`  
**Named Approver:** D Letten (Publisher & Security Owner) · **Last Reviewed:** 24th December, 2026 · **Next Scheduled Review:** 24th December, 2027 (or prior to any release touching AI, multiplayer, or storage)

---

## 1. Data Flow Map

```mermaid
flowchart LR
    User["Player Browser (Local-First PWA)"]
    LocalStore["localStorage / IndexedDB (Games, Theme, Consent, Blocklist, Local Profile, Optional XP)"]
    Worker["Local Chess Engine Web Worker (cdnjs Stockfish.js)"]
    PuzzleApi["Vercel /api/puzzles (Read-Only, Rate-Limited)"]
    Relay["PeerJS Cloud & ntfy.sh (Live-Session Signaling Only)"]
    CoachApi["Vercel /api/Coach (Stateless, Zero Logs, Header Strip)"]
    OpenRouter["OpenRouter Inc. (Opt-In Only, ZDR, UK Addendum / SCCs)"]
    EmailBump["EmailBump (support@dletten.com, 1-Month Retention)"]

    User -->|"Strictly necessary / Opt-in local keys"| LocalStore
    User -->|"Offline board evaluation"| Worker
    User -->|"GET puzzle by Elo / theme"| PuzzleApi
    User -->|"Multiplayer / Public Lobby only"| Relay
    User -->|"Opt-in + 13+/Parental Gate + Redacted Prompt"| CoachApi
    CoachApi -->|"Minimal FEN + Redacted Prompt"| OpenRouter
    User -->|"Voluntary support / rights email"| EmailBump
```

---

## 2. Record of Processing Activities (ROPA)

| Processing Activity | Purpose | Lawful Basis (UK GDPR) | Data Categories | Recipients & International Transfers | Retention Period | Technical & Organisational Safeguards |
| --- | --- | --- | --- | --- | --- | --- |
| **1. Local Chess Gameplay, Settings, Consent & Safety Blocklist** | Play chess locally, persist games, themes, anonymous consent choices, and local player blocks | Strictly Necessary (PECR Reg. 6(4)) for games, theme, Fair Play, consent & blocklist; **Art. 6(1)(a) Consent** for optional XP, streaks, trophies, lessons & custom media | Chess move histories, theme/board settings, local blocklist, anonymous timestamped consent record, optional progression | **None** (100% browser-local; zero server transfer) | User-controlled until **Settings → Data Management → Delete All My Data** | Runtime `Storage.prototype.setItem` consent enforcement (`JS/StorageKeys.js`); FNV-1a integrity seals (`JS/FairPlay.js`); self-service JSON export & erasure. |
| **2. Optional AI Coach & Expressive Voice** *(Off by Default)* | Natural-language move coaching, custom lesson generation, archive search, game naming, display-name sanitisation, and optional expressive TTS voice synthesis | **Art. 6(1)(a) Explicit Opt-In Consent** (with 13+ / Parent-or-Guardian confirmation & universal AADC safeguards) | Factual chess position fields (FEN, moves, evals), redacted free-text questions (max 350 chars), and redacted dialogue text for TTS | **Vercel** (`/api/Coach`, `/api/Tts`) → **OpenRouter Inc.** & **Hugging Face Spaces** (`Dyapan7/dyausgpt-qwen3-tts`, US region) under **UK IDTA / UK Addendum to EU SCCs** or adequacy | **Zero retention** on Valex servers; ZDR on OpenRouter | Off by default; dual-layer PII + child-disclosure redaction; server-side `HF_TOKEN` & `OPENROUTER_API_KEY`; rate limiting (`35 req / 60s` on `/api/Tts`); `Cache-Control: no-store`; automatic browser Web Speech API fallback. |
| **3. Multiplayer, Public Lobby, Tournaments & Device Sync** | Peer-to-peer WebRTC matches, random public matchmaking, host-run knockout brackets, and user-initiated permanent two-way zero-account device sync (`JS/DeviceSync.js`) | **Art. 6(1)(b)** Requested feature / **Art. 6(1)(f)** Legitimate interests (Fair Play & child safety) | Ephemeral peer/room/sync codes, sanitised 20-char display names, chess moves, live opponent-report packets, and user-initiated P2P backup bundles (excluding local profile bio/picture/banner) | **PeerJS Cloud**, **ntfy.sh**, and matched peer opponent or your second device | **Live session only** (discarded on disconnect/tab close) | Zero free-text player chat; deterministic + AI name sanitisation; instant **Cancel Search / Leave Match**; under-13 friendly **Report Player** & local blocking; multi-tab analysis lock; 6-character sync pairing codes; local profile (`ValexChessProfile_v1`) stripped before transfer and reset on both devices. |
| **4. Puzzle API (`/api/puzzles`)** | Serve rated chess puzzles by Elo and tactical theme | **Art. 6(1)(b)** Requested gameplay feature / **Art. 6(1)(f)** Abuse prevention (rate limiting) | Standard HTTP request metadata (IP address in transient rate-limiter memory, query params) | **Vercel** serverless runtime | **Transient / RAM only** (60-second sliding rate-limit window; no database) | Read-only (`GET`/`OPTIONS`), per-IP rate limiting (`65 req / 60s`, HTTP `429`), strict CSP & HSTS headers (`vercel.json`). |
| **5. Optional Local Fair Play Telemetry** | Detect external engine use or multi-tab analysis during live multiplayer/tournament matches | **Art. 6(1)(f)** Legitimate interests (Fair Play integrity) | On-device pre-move tab blur counts, paste flags, move think-time variance, engine agreement % | Opponent's browser (compact `FairPlayPulse` over live P2P session only); **never sent to Valex servers** | **Live session only** (summary badge saved locally with match record) | Multi-signal false-positive cap (`≥ 2` signals over `15+` non-book plies); zero central tracking. |
| **6. Support, Safety & Data Rights Enquiries** | Respond to user support questions, player/AI safety reports, and UK GDPR rights requests (within 1 month) | **Art. 6(1)(f)** Legitimate interests / **Art. 6(1)(c)** Legal obligation (statutory rights requests) | Sender email address, display name (if provided), enquiry/report text | **EmailBump** (email processor for `support@dletten.com`) | **1 month**, then deleted (or sooner on request) | No automated profiling; under-13 reminder to ask a parent/trusted adult before emailing; 1-month statutory SLA. |

---

## 3. Version Control & Review Log

| Version | Date | Named Approver | Summary of Changes |
| --- | --- | --- | --- |
| `1.0` | 23rd December, 2026 | D Letten (Publisher & Security Owner) | Initial UK release ROPA and Data Flow Map aligned with `Legal/AiDpia.md`, `Legal/ChildrenRiskAssessment.md`, `Legal/IllegalHarmsAssessment.md`, and `Legal/SecurityAndAccountability.md`. |
| `1.1` | 24th December, 2026 | D Letten (Publisher & Security Owner) | Documented permanent two-way WebRTC device sync with local profile (`ValexChessProfile_v1`) stripping/reset, bundled CC0 ECO openings database, and expanded Academy (40 core lessons + 12 interactive openings + optional Chess Basics). |
