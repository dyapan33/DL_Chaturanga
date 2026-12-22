# Record of Processing Activities (ROPA) & Data Flow Map (UK GDPR Article 30)

**Service:** Valex Chess (`https://valexchess.dletten.com/`) · **Scope:** UK-Only Service · **Document Version:** `1.0`  
**Organisation / Data Controller:** Valex Chess (operated by DLetten) · **Contact:** `support@dletten.com`  
**Named Approver:** D Letten (Publisher & Security Owner) · **Last Reviewed:** 22nd December, 2026 · **Next Scheduled Review:** 22nd December, 2027 (or prior to any release touching AI, multiplayer, or storage)

---

## 1. Data Flow Map

```mermaid
flowchart LR
    User["Player Browser (Local-First PWA)"]
    LocalStore["localStorage / IndexedDB (Games, Theme, Consent, Blocklist, Optional XP)"]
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
| **2. Optional AI Coach** *(Off by Default)* | Natural-language move coaching, custom lesson generation, archive search, game naming, and display-name sanitisation | **Art. 6(1)(a) Explicit Opt-In Consent** (with 13+ / Parent-or-Guardian confirmation & universal AADC safeguards) | Factual chess position fields (FEN, moves, evals) + redacted free-text questions (max 350 chars) | **Vercel** (stateless `/api/Coach` proxy) → **OpenRouter Inc.** (potential UK → US/EEA transfer under **UK IDTA / UK Addendum to EU SCCs** or adequacy) | **Zero retention** on Valex servers; **ZDR** configured on OpenRouter | Off by default; dual-layer PII + child-disclosure redaction (`JS/AiCoach.js` & `api/Coach.js`); client header stripping; `Cache-Control: no-store`; `html: false` Markdown; local model option (`AI_BASE_URL`). |
| **3. Multiplayer, Public Lobby & Tournaments** | Peer-to-peer WebRTC matches, random public matchmaking, and host-run knockout brackets | **Art. 6(1)(b)** Requested multiplayer feature / **Art. 6(1)(f)** Legitimate interests (Fair Play & child safety) | Ephemeral peer/room codes, sanitised 20-char display names, chess moves, live opponent-report packets | **PeerJS Cloud**, **ntfy.sh**, and matched peer opponent | **Live session only** (discarded on disconnect/tab close) | Zero free-text player chat; deterministic + AI name sanitisation; instant **Cancel Search / Leave Match**; under-13 friendly **Report Player** & local blocking; multi-tab analysis lock. |
| **4. Puzzle API (`/api/puzzles`)** | Serve rated chess puzzles by Elo and tactical theme | **Art. 6(1)(b)** Requested gameplay feature / **Art. 6(1)(f)** Abuse prevention (rate limiting) | Standard HTTP request metadata (IP address in transient rate-limiter memory, query params) | **Vercel** serverless runtime | **Transient / RAM only** (60-second sliding rate-limit window; no database) | Read-only (`GET`/`OPTIONS`), per-IP rate limiting (`65 req / 60s`, HTTP `429`), strict CSP & HSTS headers (`vercel.json`). |
| **5. Optional Local Fair Play Telemetry** | Detect external engine use or multi-tab analysis during live multiplayer/tournament matches | **Art. 6(1)(f)** Legitimate interests (Fair Play integrity) | On-device pre-move tab blur counts, paste flags, move think-time variance, engine agreement % | Opponent's browser (compact `FairPlayPulse` over live P2P session only); **never sent to Valex servers** | **Live session only** (summary badge saved locally with match record) | Multi-signal false-positive cap (`≥ 2` signals over `15+` non-book plies); zero central tracking. |
| **6. Support, Safety & Data Rights Enquiries** | Respond to user support questions, player/AI safety reports, and UK GDPR rights requests (within 1 month) | **Art. 6(1)(f)** Legitimate interests / **Art. 6(1)(c)** Legal obligation (statutory rights requests) | Sender email address, display name (if provided), enquiry/report text | **EmailBump** (email processor for `support@dletten.com`) | **1 month**, then deleted (or sooner on request) | No automated profiling; under-13 reminder to ask a parent/trusted adult before emailing; 1-month statutory SLA. |

---

## 3. Version Control & Review Log

| Version | Date | Named Approver | Summary of Changes |
| --- | --- | --- | --- |
| `1.0` | 22nd December, 2026 | D Letten (Publisher & Security Owner) | Initial UK release ROPA and Data Flow Map aligned with `Legal/AiDpia.md`, `Legal/ChildrenRiskAssessment.md`, and `Legal/SecurityAndAccountability.md`. |
