# Privacy Policy

**Last updated 27th December, 2026**

---

This Privacy Notice for Valex Chess operating as Valex Chess ('we', 'us', or 'our'), describes how and why we might access, collect, store, use, and/or share ('process') your personal information when you use our services ('Services'), including when you:
 - Visit our website at https://valexchess.dletten.com/ or any website of ours that links to this Privacy Policy.
 - Use any Services provided by us.
 - Contact us via email or engage with us in other related ways.

Valex Chess is accessible only to users in the United Kingdom. If you have any concerns, contact us at support@dletten.com.

## Controller Role & AI Boundary

- **Valex Chess Publisher as Data Controller:** The publisher of Valex Chess (`support@dletten.com`) is the data controller for app data we process (such as hosting/API routing, support emails, and our privacy and storage disclosures).
- **AI Coach Boundary:** The optional AI Coach is turned off by default. When you choose to enable it (or select a self-hosted local model via `AI_BASE_URL`), you choose what free-text prompts to send and may act as controller for prompt content you enter — while the Valex Chess publisher remains responsible for its own disclosures, opt-in gate, no-logging proxy, and client/server personal-data redaction filter. Please never enter personal data into the AI Coach.

## Summary of Key Points

**_This summary provides key points from our Privacy Policy, but you can find out more details about these topics in the full sections below. You can also use the [table of contents](#table-of-contents) below to find the section you are looking for._**

**What personal information do we process?** We do not process any personal data for standard gameplay. Any personal data inputted into our optional AI Coach is automatically redacted both in your browser and on our server before inference. We do not store any gameplay data on our servers; all game data is local only.

**Do we collect any data from third party sources?** We collect no data from any third parties at all, and we collect **no analytics**.

**How do we process your information?** As of now, we do not process personal information for standard chess play. Support emails sent to support@dletten.com are processed solely to answer your enquiry.

**In what situations and with which parties do we share personal information?** If you explicitly opt in to the AI Coach, redacted prompts are sent to OpenRouter with Zero Data Retention, and redacted bot/coach dialogue lines may be sent to our Hugging Face Space (`Dyapan7/dyausgpt-qwen3-tts` via `/api/Tts`, US region) for optional expressive voice synthesis (with automatic fallback to your browser's local Web Speech API). Multiplayer and zero-account Device-to-Device Sync run via peer-to-peer WebRTC (PeerJS Cloud and ntfy.sh relay for the live session only). During Device-to-Device Sync, your private local profile (bio, profile picture, and banner) is automatically stripped before transfer and reset to default on both devices. Your sanitised display name in multiplayer is not collected or stored by us and is shared only to connect your live match. For chess analysis, your position is analysed locally by an in-browser chess engine running in a sandboxed, isolated Web Worker.

**How do we keep your data safe?** Everything is stored locally on your device via `localStorage` and `IndexedDB`. Support emails sent to support@dletten.com via EmailBump are kept for 1 month, and then deleted.

**What are your rights and how do you exercise your rights?** As a UK user under the UK GDPR and Data Protection Act 2018, you have rights to access, rectify, export, restrict, or erase your data. You can export or delete all local app data anytime in **Settings → Data Management**, and request access or deletion of support emails by contacting support@dletten.com.

### At-a-Glance Data Table

| Data Category | Purpose | Lawful Basis (UK GDPR) | Retention | Recipients |
| --- | --- | --- | --- | --- |
| **Saved Games, Theme & Local Settings** (`localStorage` / `IndexedDB`) | Resume games, keep your chosen theme/pieces/Emotive UI intensity, and save optional progress (XP, streaks, trophies, lessons) | Strictly necessary (games, theme, accessibility, session integrity) / Consent (optional progress & media) | Kept locally on your device until you clear it via **Delete All My Data** | None (stays on your device) |
| **AI Coach Prompts, Chess Positions & Optional Voice Synthesis** *(Optional, Off by Default)* | Generate move explanations, custom lessons, smart search, name sanitisation, and optional expressive voice synthesis | Consent (explicit opt-in) | **Zero retention on our servers** (no prompt/voice logging; Zero Data Retention on OpenRouter) | OpenRouter Inc. (via `/api/Coach`) and Hugging Face Spaces (`Dyapan7/dyausgpt-qwen3-tts`, US region, via `/api/Tts`) |
| **Multiplayer Signaling & Relay Metadata** *(Live Match Only)* | Connect two players or sync tournament brackets (room code, sanitised display name, moves) | Performance of requested feature | **Live session only** (ephemeral; not stored by us) | PeerJS Cloud, ntfy.sh, and your match opponent |
| **Local Fair Play Telemetry** *(Live Match Only)* | Flag suspected multi-tab engine use or abnormal timing locally in your browser | Legitimate interests / Match integrity | **Live session only** (summary attached locally to saved game if storage is enabled) | None (runs 100% on your device) |
| **Web Hosting & CDN Technical Metadata** | Deliver the website, icons, Markdown renderer, and local chess engine worker | Legitimate interests (operating the service) | Standard transient infrastructure logs managed by providers | Vercel, unpkg, jsDelivr, cdnjs (Cloudflare) (`no-referrer` enabled) |
| **Support Emails** (`support@dletten.com`) | Read and reply to your support or privacy enquiry | Legitimate interests / Consent | **1 month**, then deleted (or sooner on request) | EmailBump (email processor) |

## Table of Contents

Here are all the sections in this Privacy Policy.
1. [What information do we collect?](#what-information-do-we-collect)
2. [Contacting Us](#contacting-us)
3. [What Legal Bases do we rely on to process your information?](#what-legal-bases-do-we-rely-on-to-process-your-information)
4. [When and with whom do we share your personal information?](#when-and-with-whom-do-we-share-your-personal-information)
5. [How long do we keep your information?](#how-long-do-we-keep-your-information)
6. [How do we keep your information safe?](#how-do-we-keep-your-information-safe)
7. [What are your privacy rights?](#what-are-your-privacy-rights)
8. [Do Not Track (DNT) Disclosure](#do-not-track-dnt-disclosure)
9. [Do we make updates to this policy?](#do-we-make-updates-to-this-policy)
10. [Cookie and Local Storage Policy](#cookie-and-local-storage-policy)
11. [How to contact us about this policy?](#how-to-contact-us-about-this-policy)

## What information do we collect?

For standard use of Valex Chess, we do not require accounts, do not run analytics, and do not collect personal information you enter into the app. The optional AI Coach is turned off by default; if you opt in, any personal information accidentally entered into prompts is automatically redacted client-side and server-side before being sent to OpenRouter under Zero Data Retention so it is discarded shortly after processing and not used for training. Files you upload for custom chess pieces, custom backgrounds, or your local Stats profile (optional bio, profile picture, and banner) stay strictly local on your device (`localStorage` / `IndexedDB`), are only viewable by you, are never uploaded to our servers, and your local profile (bio, profile picture, and banner) is stripped and reset to default whenever you perform Device-to-Device Sync.

## Contacting Us

- **Contacting Us via Email:** If you email us at support@dletten.com (from any email client such as Outlook, Gmail, or Apple Mail), we receive and store your email address, display name (if provided), and the contents of your message via our email processor (**EmailBump**) solely so we can read and respond to your enquiry, support request, or legal request. We never sell your email address or use it for unsolicited marketing.

## What Legal Bases do we rely on to process your information?

**This is important for UK users.**
Valex Chess is accessible only to users in the United Kingdom. Under the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018, we must explain the valid legal bases we rely on to process personal information:
 - **Consent:** The optional AI Coach is turned off by default. We only send chess positions and redacted coaching questions to our AI provider when you explicitly opt in (in **Settings → Data Management**, **Lessons**, or **Game Review**). You can withdraw consent at any time. Optional browser storage (XP, streaks, trophies, lessons, puzzles, and background media) is likewise governed by your explicit choice on our storage consent gate.
 - **Performance of a Contract / Requested Features:** When you actively join an online multiplayer room, public matchmaking queue, or tournament, ephemeral connection metadata and your sanitised display name are routed solely to establish your live match.
 - **Legitimate Interests:** When you email support@dletten.com, we process your email address and message so we can read and respond to your support or legal enquiry. We also rely on legitimate interests to serve the website securely and run on-device Fair Play match integrity checks.

## When and with whom do we share your personal information?

We do **not** collect any analytics and do **not** sell or share personal data with advertisers. We only rely on the minimal infrastructure services needed to operate Valex Chess (see [ThirdParty.md](ThirdParty.md) and [AiDpia.md](AiDpia.md) for full details):
 - **Third-Party Cloud AI Inference Provider — OpenRouter Inc. (Optional, Opt-In Only):** When you explicitly opt in to the AI Coach, we send only strictly allowlisted fields to OpenRouter under Zero Data Retention:
   - *Factual game-state fields (non-personal):* board position (`Fen`), move notation/lines (`PlayedSan`, `BestMoveSan`, `BestLine`, `RefutationLine`, `Opening`, `Result`, `Moves`, engine evaluation centipawns), coaching mode (`Mode`), and virtual coach persona (`CoachName`, `CoachTrait`, `Variant`, `PlayerSide`).
   - *User-supplied free-text fields (automatically PII-redacted before transmission and again server-side):* your typed coaching question (`Question`, capped at 350 characters), lesson topic (`Topic`), archive search query (`Query`), or display name during moderation (`DisplayName`).
   - *Strictly excluded:* client headers (`Cookie`, `User-Agent`, `X-Forwarded-For`), session IDs, room codes, and personal identifiers are never forwarded.
   - **International Transfer Notice:** AI inference processing may occur **outside the United Kingdom** under an appropriate UK GDPR transfer mechanism (UK IDTA / UK Addendum to EU SCCs or UK adequacy regulations), reviewed against the amended UK GDPR in [AiDpia.md](AiDpia.md). You can disable AI anytime or switch to a self-hosted local model via `AI_BASE_URL`.
 - **PeerJS Cloud & ntfy.sh (Multiplayer Only):** Provide ephemeral peer-to-peer WebRTC signaling and relay transport strictly during active online multiplayer games and tournaments (live session only).
 - **EmailBump:** Processes and stores support emails sent to support@dletten.com.
 - **Vercel:** Hosts the static web application and stateless serverless endpoints (`/api/Coach` and `/api/puzzles`).
 - **Public CDNs (unpkg, jsDelivr, cdnjs):** Deliver open-source client libraries (`Lucide`, `PeerJS`, `markdown-it`, and the local `Stockfish.js` chess engine worker) with `no-referrer` enabled.

## How long do we keep your information?

- **Games, Stats, Streaks, Trophies, Lessons & Themes:** Stored **locally on your device only** (never on our servers). You can export a backup or permanently wipe everything at any time via **Settings → Data Management → Delete All My Data** (or choose **Reject All** so nothing is saved).
- **AI Coach Prompts:** Never logged or stored on our servers; forwarded under Zero Data Retention only if you opt in.
- **Multiplayer Signaling & Local Fair Play Telemetry:** Kept for the **live session only** (local Fair Play summaries are only saved inside your local game archive if you allow storage).
- **Support Emails:** Emails sent to support@dletten.com via EmailBump are kept for **1 month** and then deleted (or deleted sooner upon your request).

## How do we keep your information safe?

We have implemented appropriate and reasonable technical and organisational security measures designed to protect the security of any information we process — including client-side and server-side personal data redaction before any AI request, strict HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`, `Referrer-Policy: no-referrer`), zero prompt logging, rate limiting on public APIs, and local sandboxed engine analysis. However, despite our safeguards and efforts, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure, so you should only access Valex Chess in a safe and secure environment.

## What are your privacy rights?

As a UK user under the UK GDPR and Data Protection Act 2018, you have the right to:
 - **Access** and obtain a copy of any personal information we hold about you;
 - **Rectification** of inaccurate personal information;
 - **Erasure** ("right to be forgotten") of your personal information;
 - **Restriction** of processing or **objection** to processing;
 - **Withdraw consent** at any time (toggling off AI Coach opt-in or changing your storage preference in **Settings → Data Management**); and
 - **Data portability** (exporting your data in machine-readable JSON format).

**How to Exercise Your Rights (In-App & Contact Route):**
- **Self-Service Local Access & Erasure (`JS/Settings.js`):** Because almost all Valex Chess data (games, stats, streaks, trophies, lessons, themes, custom pieces, background media, and consent records) is stored strictly on your device and never on our servers, you can immediately export all of it (**Export All Data** / **Download Consent Record**) or permanently erase all of it (**Delete All My Data**) yourself via **Settings → Data Management** (powered by `JS/Settings.js`).
- **Server-Side & Email Requests (One-Month Response Commitment):** To submit an access, erasure, rectification, restriction, or objection request regarding support emails or any server-side session metadata, email **support@dletten.com** or click **Submit Rights Request** in **Settings → Data Management**. We will acknowledge and respond to all statutory rights requests within **one month** (UK GDPR Article 12) and handle any server-side data within statutory deadlines.

If you are unhappy with our response, you have the right to complain to the UK Information Commissioner's Office (ICO):
 - Website: https://ico.org.uk/make-a-complaint/
 - Helpline: 0303 123 1113
 - Post: Information Commissioner's Office, Wycliffe House, Water Lane, Wilmslow, Cheshire, SK9 5AF

## Do Not Track (DNT) Disclosure

Valex Chess operates locally on your device, collects no analytics, and does not track your online activities over time or across third-party websites. Because we do not engage in cross-site tracking or targeted advertising, our application does not alter its behaviour or respond to browser-based Do Not Track (DNT) signals.

## Do we make updates to this policy?

We may make updates to this privacy policy over time. An updated version will be indicated by an updated revised date at the top of this policy. If we make material changes to this policy, we may notify you and ask you to re-confirm your preferences before continuing. We encourage you to review this policy frequently to be informed of how we are protecting your information.

## Cookie and Local Storage Policy

**Cookie Policy Last Updated: 23rd December, 2026**

Valex Chess uses **no advertising cookies**, **no tracking cookies**, and **no analytics**.

Instead, with your consent, we use browser storage (`localStorage` and `IndexedDB`) strictly on your device to save your games, Elo ratings, streaks, trophies, Academy lessons, custom themes/pieces, uploaded background media, local Fair Play telemetry, and your on-device consent record.
 - **Accept All:** Saves all games, progress, streaks, trophies, lessons, and customisations locally on your device.
 - **Essential Only (Consent-Free Storage):** Strictly limited to **session integrity**, **theme/display preferences**, **saved games**, and your **consent state** — all optional progression, streak, trophy, puzzle, and lesson storage is blocked automatically.
 - **Reject All:** Blocks all browser storage writes for your session — **nothing will be saved** when you close or refresh Valex Chess.

<details open>
<summary><strong>Strictly Necessary (Consent-Free / Essential Only) Keys &amp; Justification</strong></summary>

| Storage Key | Category | Necessity Justification |
| --- | --- | --- |
| `ValexChessStorageConsent_v1`, `ValexChessConsentRecord_v1`, `ValexChessTermsAccepted_v1`, `ValexChessLegalDates_v1`, `ValexChessJitNotices_v1` | Session Integrity &amp; Consent | Required to remember and evidence your storage/consent choices, Terms &amp; Fair Play acceptance, last-accepted policy change dates (so update banners only re-prompt when a policy changes), and acknowledged first-use notices. |
| `ValexFairPlayLock_v1`, `ValexFairPlayMatchLock_v1`, `ValexFairPlaySeal_v1`, `ValexChessBlockedPlayers_v1`, `ValexChessSyncPair_v1` | Session Integrity &amp; Safety | Strictly necessary to prevent multi-tab engine analysis during live multiplayer matches, verify local saved-game integrity, keep locally blocked players out of your matches, and remember your optional peer-to-peer device pairing code. |
| `ValexChessRoom_*`, `ValexChessPublicLobby_*`, `ValexChessTourn_*` | Session Integrity | Ephemeral browser-tab coordination keys strictly necessary to maintain active multiplayer room and tournament sessions. |
| `ValexChessSettings_v1` &amp; `ValexChessCustomPieces_v1` | Theme &amp; Accessibility | Strictly necessary to preserve your explicitly selected Dark/Light theme, font/icon size, border radius, board colours, and custom piece set across page loads. |
| `ValexChessGames_v1` | Saved Games | Strictly necessary to preserve your active and completed chess games locally so matches are not lost on accidental refresh and can be resumed or reviewed. |

</details>

<details>
<summary><strong>Optional Storage Keys (Require "Accept Local Storage")</strong></summary>

All remaining keys — `ValexChessGamify_v1` (XP, levels, trophies, badges), `ValexChessProfile_v1` (private local-only Stats bio, compressed profile picture, and banner — viewable only by you and never uploaded), `ValexChessDailyStreak_v1` (daily streak), `ValexChessInsights_v1` &amp; `ValexChessEloReset_v1` (review insights &amp; Elo reset marker), `ValexChessLessons_v1`, `ValexChessAcademy_v1`, `ValexChessAiLessons_v1` (Academy progress &amp; AI lessons), `ValexChessPuzzleStats_v1` &amp; `ValexChessTailoredPuzzles_v1` (puzzle stats &amp; tailored puzzles), `ValexChessAiOptIn_v1` (AI Coach opt-in), `ValexChessPlayerReports_v1` (local player reports), and `ValexChessMediaDb_v1` (IndexedDB background media) — are **optional** and are only written when you select **Accept All**.

</details>

**On-Device Consent Records (Evidencing Consent Without Identifying You):**
Whenever you set or update your storage preference (`local_storage`) or AI Coach opt-in (`ai_coach`), Valex Chess writes a minimal, timestamped consent record locally on your device (`ValexChessConsentRecord_v1`) containing only **Version** (e.g. `1.0`), **Scope** (`local_storage` or `ai_coach`), **Choice** (`accepted`, `essential`, `rejected`, `opted_in`, or `opted_out`), and **Timestamp** (plus a short local history of changes). This record contains **no personal identifiers** (no name, email address, account ID, IP address, or device fingerprint) and is never transmitted to our servers — evidencing what you consented to, under which policy version, and when, without ever identifying you. You can view, download as JSON, or delete it anytime in **Settings → Data Management**.

## Children's Privacy (Universal Age Appropriate Design Code Standards)

Because Valex Chess is open to all ages in the UK, we apply all ICO **Age Appropriate Design Code (Children's Code)** standards universally to **every user** — high privacy by default, zero ads, zero analytics, zero profiling, zero free-text chat, AI Coach off by default, dual-layer personal data redaction (including age, school, and birthday disclosures), strict AI field minimisation, and child-friendly local blocking and reporting. For optional AI Coach prompts (including any entered by children), the lawful basis is **explicit opt-in consent (UK GDPR Article 6(1)(a))** backed by pre-transmission redaction, zero server logging, and automated guidance-only labelling. Our full assessments are documented in [ChildrenRiskAssessment.md](ChildrenRiskAssessment.md) and [AiDpia.md](AiDpia.md).

## How to contact us about this policy?

Contact us via our support email at support@dletten.com. Valex Chess is a UK-only service.
