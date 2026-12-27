# Information Security Policy, Records Management & Accountability File

**Service:** Valex Chess (`https://valexchess.dletten.com/`) · **Scope:** UK-Only Service · **Document Version:** `1.0`  
**Named Approver:** D Letten (Publisher & Security Owner) · **Last Reviewed:** 27th December, 2026 · **Next Scheduled Review:** 27th December, 2027 · **Full ROPA & Data Flow Map:** [Ropa.md](Ropa.md)

---

## 1. Security Ownership, Organisation Details & ROPA (UK GDPR Article 30)
- **Organisation / Publisher Name:** Valex Chess (operated by DLetten)
- **Contact Details:** `support@dletten.com` · `https://valexchess.dletten.com/` (UK-only service)
- **Designated Security & Data Protection Owner:** Valex Chess Publisher (`support@dletten.com`)
- **Controller / Processor Status:**
  - **Data Controller:** Valex Chess Publisher (`support@dletten.com`) for app operations, hosting/API routing, support emails, and privacy disclosures.
  - **Processors / Infrastructure Providers:** OpenRouter Inc. (optional opt-in AI inference under ZDR), EmailBump (support email processing), Vercel (static hosting & stateless serverless functions), PeerJS Cloud & ntfy.sh (ephemeral live-session multiplayer signaling).
  - **Joint Controller Arrangements:** None currently in place. (For the optional AI Coach, users choose whether to opt in or self-host a local model and may act as controller for free-text prompt content they enter, while the publisher remains responsible for its own disclosures and safeguards.)
- **Pre-Processing DPIA Rule:** No new third-party AI integration or free-text prompt processing may ship until the AI Transfer DPIA ([AiDpia.md](AiDpia.md)) is initiated during planning/design and signed off prior to deployment.
- **Review Cadence:** Reviewed prior to any release touching AI, multiplayer, or storage, and at least annually.

### Record of Processing Activities (ROPA Summary)
| Processing Activity | Controller / Processor | Lawful Basis (UK GDPR) | Data Categories | Recipients & Transfers | Retention |
| --- | --- | --- | --- | --- | --- |
| **Local Chess Gameplay, Settings & Blocking** | Controller: Valex Chess Publisher (on-device only) | Strictly necessary (games, theme, Fair Play, blocklist) / Consent (optional XP, streaks, trophies, lessons) | Game moves, theme settings, optional progress, anonymous consent record | None (browser-local only; no international transfer) | User-controlled until **Delete All My Data** |
| **Optional AI Coach** *(Off by Default)* | Controller: Valex Chess Publisher (routing/disclosures); Processor: OpenRouter Inc. | Art. 6(1)(a) Explicit Opt-In Consent + AADC safeguards | Factual game-state fields + PII-redacted free-text prompts (max 350 chars) | OpenRouter Inc. (potential outside-UK transfer under UK IDTA/Addendum or adequacy; ZDR; zero server logs) | Zero retention on Valex servers |
| **Peer-to-Peer Multiplayer & Tournaments** | Controller: Valex Chess Publisher; Relays: PeerJS Cloud, ntfy.sh | Art. 6(1)(b) Requested feature / Art. 6(1)(f) Fair Play integrity | Ephemeral room codes, sanitised display names, chess moves, local focus/timing telemetry | PeerJS Cloud, ntfy.sh, match opponent | **Live session only** |
| **Support & Data Rights Enquiries** | Controller: Valex Chess Publisher; Processor: EmailBump | Art. 6(1)(f) Legitimate interests / Art. 6(1)(c) Legal obligation (rights requests) | Sender email address, display name (if provided), enquiry text | EmailBump | **1 month**, then deleted |

---

## 2. Written Information Security Policy
1. **Least Data & Local-First Architecture:** Valex Chess operates with zero user accounts, zero central player database, zero analytics, and zero ads. User game history, preferences, and custom assets remain strictly on-device (`localStorage` / `IndexedDB`).
2. **Secret & Key Hygiene:** Runtime API keys (`OPENROUTER_API_KEY`, `HF_TOKEN`) and model/space configuration (`DEFAULT_MODEL`, optional `AI_BASE_URL`, optional `HF_TTS_SPACE_URL`, optional `HF_TTS_ENGINE`) are stored exclusively in server-side Vercel environment variables and are never committed to source control or exposed to frontend code. Any dev-only asset generation keys (such as `ELEVENLABS_API_KEY` in gitignored `.env.local`) are never deployed to production or invoked at runtime.
3. **Transport & Browser Security Controls:** Enforced globally via `vercel.json`:
   - `Strict-Transport-Security` (2-year HSTS with `includeSubDomains; preload`)
   - `Content-Security-Policy` (restricting script, style, media, worker, and connect origins; includes `'wasm-unsafe-eval'` and Hugging Face Hub / `esm.sh` solely for optional local ONNX TTS; `object-src 'none'`; `frame-ancestors 'none'`)
   - `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Permissions-Policy` blocking camera, microphone, geolocation, and payment APIs.
4. **API Hardening & Data Minimisation:**
   - `/api/puzzles` is strictly read-only (`GET`/`OPTIONS`) with per-IP sliding-window rate limiting (`65 req / 60s`, HTTP `429`).
   - `/api/Coach` is stateless, sends `Cache-Control: no-store`, logs zero prompts/responses, strips all client request headers and session identifiers, and runs client + server PII redaction.
5. **Service Worker Hygiene:** `ServiceWorker.js` versions its cache, purges stale caches on `activate`, and never caches non-GET requests, `/api/*` routes, query-string URLs, or `no-store` responses.
6. **Incident & Personal Data Breach Response:** Any suspected security incident or personal data breach is triaged immediately by the Security Owner (`support@dletten.com`). If a notifiable breach affecting personal data occurs, the UK ICO will be notified within **72 hours** in accordance with UK GDPR Article 33, and affected individuals notified without undue delay where high risk exists.

---

## 3. Written Records Management & Retention Policy
| Record Category | Storage Location | Retention Period | Disposal / Erasure Method |
| --- | --- | --- | --- |
| **Saved Games, Themes, Settings, Progress & Consent Records** | User's browser (`localStorage` / `IndexedDB`) | User-controlled (until user clears) | Self-service via **Settings → Data Management → Delete All My Data** (`JS/Settings.js`) or browser storage clearing. |
| **Multiplayer Signaling & Local Fair Play Telemetry** | Ephemeral RAM / WebRTC / ntfy.sh | **Live session only** | Discarded automatically when the match or tab closes. |
| **AI Coach Prompts & Responses** | Stateless proxy (`/api/Coach`) + OpenRouter ZDR | **Zero retention** (no server logs) | Never persisted on Valex Chess servers. |
| **Support & Privacy Rights Emails** (`support@dletten.com`) | EmailBump | **1 month** (or sooner upon request) | Deleted after 1 month or immediately upon verified erasure request. |
| **Compliance & Risk Assessment Records** (`Legal/*.md`) | Project repository | Maintained per release cycle | Versioned in Git and updated prior to relevant feature releases. |

---

## 4. Data Breach Notification Process & Templates (UK GDPR Articles 33 & 34)

Because Valex Chess operates **without user accounts or a central player database**, breach notification follows a clear two-channel process tailored to our architecture:

### Step 1: Containment & Triage (0–24 Hours)
1. Identify the affected surface (Vercel deployment/env vars, `/api/Coach` proxy, `EmailBump` support inbox, or third-party CDN/library).
2. Immediately rotate/revoke any compromised credentials (`OPENROUTER_API_KEY`) or disable `/api/Coach` by unsetting env vars.
3. Record incident timeline, affected data categories, and approximate scope in this accountability file.

### Step 2: UK ICO Notification (Within 72 Hours — UK GDPR Article 33)
- If the breach involves personal data and is likely to result in a risk to individuals' rights and freedoms, submit a notification to the UK ICO within **72 hours** at `https://ico.org.uk/for-organisations/report-a-breach/` (Helpline: `0303 123 1113`).

### Step 3: Notifying Affected Individuals (UK GDPR Article 34)
- **Channel A — Support Email Breach (`EmailBump`, last 1 month):** Email affected senders **directly** from `support@dletten.com` using Template A below.
- **Channel B — Website / Hosting / API Breach (Zero-Account Service):** Because Valex Chess holds **no user email addresses or contact details**, direct individual notification is impossible. Pursuant to **UK GDPR Article 34(3)(c)**, publish a prominent **Public Security Notice** on `https://valexchess.dletten.com/` and in the public GitHub repository using Template B below.

### Template A — Direct Email Breach Notice (Support Inbox)
> **Subject:** Important Security Notice regarding your email to Valex Chess (`support@dletten.com`)
>
> Hello,
>
> On [Date], we became aware of a security incident affecting our support email processor (EmailBump) that may have exposed support emails sent to `support@dletten.com` between [Start Date] and [End Date].
>
> **What happened & what data was involved:** [Brief plain-English summary — e.g. email address and message contents]. Valex Chess does not store user accounts, passwords, or payment details.
>
> **What we have done:** [Containment actions taken and whether the UK ICO has been notified].
>
> **What you can do:** Be cautious of unexpected phishing emails referencing Valex Chess. If you have questions or want your email deleted immediately, reply to `support@dletten.com`.
>
> — Valex Chess Security Owner (`support@dletten.com`)

### Template B — Public Website Security Notice (UK GDPR Art. 34(3)(c))
> **Public Security Notice ([Date]):** On [Date], we identified and resolved a security incident affecting [Component — e.g. `/api/Coach` or third-party CDN asset] between [Start Time UTC] and [End Time UTC]. Because Valex Chess has no user accounts and holds no user email addresses, we are publishing this notice directly on `https://valexchess.dletten.com/`.
> - **Data potentially affected:** [Factual description; note that local games/settings stay in your browser].
> - **Actions taken:** [Credential rotation / rollback / UK ICO notification if applicable].
> - **Recommended steps:** Refresh the app to load the latest Service Worker cache, and contact `support@dletten.com` with any questions.
