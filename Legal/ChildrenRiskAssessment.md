# Online Safety Risk Assessments (Illegal Harms & Children's Risk — UK OSA 2023 & ICO AADC)

**Service:** Valex Chess (`https://valexchess.dletten.com/`) · **Scope:** UK-Only Service · **Document Version:** `1.0`  
**Named Approver:** D Letten (Publisher & Security Owner) · **Last Reviewed:** 23rd December, 2026 · **Next Scheduled Review:** 23rd December, 2027 · **Contact:** `support@dletten.com`

---

## 1. Universal Application of the ICO Age Appropriate Design Code (AADC)

Because Valex Chess is a free, zero-signup chess platform open to players of all ages, **all ICO Age Appropriate Design Code (Children's Code) standards are applied universally to every user** rather than only to verified children:

- **High Privacy by Default:** Zero accounts, zero analytics, zero ads, zero behavioural profiling, and zero tracking cookies.
- **Data Minimisation:** Consent-free storage is strictly restricted to session integrity, local safety blocklists, theme/accessibility, and saved games; all optional progression requires explicit consent.
- **AI Coach Off by Default:** External AI coaching requires explicit opt-in, is protected by client-side and server-side personal-data redaction, never logs prompts, and renders Markdown with raw HTML disabled (`html: false`).
- **No Geolocation or Dark-Pattern Nudges:** Geolocation, camera, microphone, and payment APIs are blocked via `Permissions-Policy`; no paid loot boxes or microtransactions exist.
- **Non-Manipulative Streaks (AADC Standard 13):** Daily and Game Streaks use zero push notifications, zero nagging emails, and a 100% free automatic 1-day freeze (no paid streak-savers), and are disabled automatically under Essential Only or Reject All storage consent.

---

## 2. Illegal Harms Risk Assessment (`PublicLobby.js`, `Multiplayer.js`, `Tournament.js`)

Under the **UK Online Safety Act 2023 (Ofcom Illegal Harms Codes)**, we have assessed how Valex Chess's peer-to-peer multiplayer modules could be misused and implemented proportionate technical and operational safeguards:

| Surface / File | Potential Harm Vector | Likelihood & Severity (Pre-Mitigation) | Proportionate Safeguards Implemented | Residual Risk |
| --- | --- | --- | --- | --- |
| **`JS/PublicLobby.js`** (Stranger matchmaking via PeerJS & ntfy.sh) | **Contact / grooming risk:** Strangers attempting to exchange off-platform contact details (emails, URLs, social handles) via display names; unwanted repeat pairing. | Medium / Medium | **Zero free-text player-to-player chat**; **zero user profiles, friend lists, or file sharing**; deterministic stripping of emails, URLs, and symbols from display names + optional AI name moderation (`Mode: 'sanitize_name'`); **instant Cancel Search / Leave Lobby** button; **1-click local Block** skips blocked seekers permanently in `PublicLobby.js`. | Low |
| **`JS/Multiplayer.js`** (Private rooms & P2P WebRTC matches) | **Harassment / hate speech / offensive names** displayed on the opponent banner; **cheating / Fair Play abuse** (external engines or multi-tab analysis). | Medium / Low–Medium | Display-name sanitisation before room creation/join; **under-13 friendly Report Player** button immediately blocks the opponent, masks their name as `"Blocked Player"`, offers **1-click Leave Match** and pre-filled `mailto:support@dletten.com` report; on-device **Fair Play** multi-tab lock & timing/move telemetry. | Low |
| **`JS/Tournament.js`** (Host-run knockout brackets) | **Harassment, offensive names, or cheating** in multi-player brackets. | Low–Medium / Low–Medium | Sanitised names on host/join; blocked players masked as `"Blocked Player"`; live **PlayerReport** alerts sent directly to the Tournament Host with a red warning pill and **1-click Host Disqualify**; instant **Leave Tournament** button. | Low |

---

## 3. Children's Risk Assessment Under the UK Online Safety Act (OSA)

Because Valex Chess is likely to be accessed by children (including under-13s), this assessment specifically evaluates **stranger multiplayer** and **AI Coach free-text interaction**:

### A. Stranger Multiplayer Risk
- **Risk:** Children matched with unknown players in `PublicLobby.js` or `Tournament.js` could encounter mean/inappropriate display names or attempts to share contact details.
- **Safeguards:** No chat box exists anywhere in multiplayer (only legal chess moves and a short 20-character sanitised display name are exchanged); emails/URLs are stripped automatically; children can **Cancel Search / Leave Match** instantly at any time and use the plain-English **Report Player** control (*Unfair Play / Cheating*, *Mean or Bad Name*, *Not Moving / Quitting*, *Something Else*) to immediately hide the name and block the opponent.

### B. AI Coach Free-Text Chat Risk
- **Risk:** An under-13 user opting into the AI Coach ("Ask Coach Why?" or "AI Lesson Creator") could enter personal data or receive an unexpected/inappropriate AI reply.
- **Safeguards:**
  - **Off by default** (`ValexIsAiCoachOptedIn() === false`), gated behind explicit opt-in with a first-use just-in-time privacy notice.
  - **Strict chess-grounded system prompt** (`api/Coach.js`) scoped strictly to chess positions and engine lines; **HTML disabled** (`html: false`) in `markdown-it` to prevent XSS/injected links.
  - **Dual-layer Prompt Redaction Filter** (client-side in `JS/AiCoach.js` + server-side in `api/Coach.js`) strips emails, phones, URLs, IPs, cards, IDs, tokens, `@handles`, and personal self-disclosure phrases before inference.
  - **1-click Report AI Response** button directly under AI Coach replies (with an under-13 reminder to ask a parent or trusted adult before emailing `support@dletten.com`).

### C. Age Assurance & Parental Consent Rationale
- **Why No Invasive Age-ID Gate Is Used:** Collecting ages, dates of birth, or government IDs would introduce high-risk personal data collection where none currently exists (contrary to UK GDPR data minimisation), and every user already receives universal AADC child-safe defaults.
- **Proportionate Confirmation Gate:** Before enabling the optional AI Coach (in Settings, Lessons, or Game Review), users must actively tick a clear **13+ or Parent/Guardian Permission** confirmation box. Under-13 reporting controls also explicitly prompt children to ask a parent or trusted adult before emailing `support@dletten.com`.
- **Compensating Safeguards:** Universal AADC defaults, zero free-text player chat, zero ads/analytics/profiling, dual-layer PII + child-disclosure (age/school/birthday) redaction, AI off by default, and instant local blocking & name masking.

---

## 4. Reporting, Blocking & Instant Exit Routes (Summary)

1. **Report & Block a Player:** Click **Report Player** on the multiplayer opponent banner → pick a plain-English reason → opponent is immediately blocked locally, masked as `"Blocked Player"`, skipped in future Public Matchmaking, reported to the Tournament Host (if in a tournament), and you get 1-click **Leave Match** + **Send Email Report** (`support@dletten.com`).
2. **Manage Blocked Players & Reports:** Open **Settings → Safety & Blocking** to unblock players, email a saved report, or clear local reports.
3. **Report an AI Response:** Click **Report AI Response** directly beneath any AI Coach reply to open a pre-filled, PII-free incident email to `support@dletten.com`.
4. **Leave a Lobby or Match Instantly:** Click **Cancel Search** (Public Lobby), **Leave Match**, or **Leave Tournament** at any time with zero penalty or dark-pattern confirmation traps.

---

## 5. ICO Best Interests of the Child Self-Assessment

Following the ICO **Best Interests Framework** (Children's Code Standard 1), we evaluated how Valex Chess serves the best interests of child users across safety, development, and autonomy:

| Best Interests Pillar | Assessment of Valex Chess | Controls & Evidence |
| --- | --- | --- |
| **Educational & Developmental Value** | High positive benefit: teaches logical reasoning, chess tactics, strategy, and sportsmanship through 40 structured interactive lessons, puzzles, and automated move explanations. | 40-lesson Academy, local engine reviews, plain-English move descriptions. |
| **Safety in Public Lobby & Multiplayer** | Low residual risk: no player-to-player chat, no user profiles, no friend lists, no file/image sharing. | Deterministic + AI display-name sanitisation, instant **Cancel Search / Leave Match**, under-13 friendly **Report Player** with immediate local block & `"Blocked Player"` masking. |
| **Safety in AI Coach Interactions** | Low residual risk: off by default, chess-only domain guardrails, and automated guidance-only disclaimers. | Explicit 13+ / Parent-or-Guardian opt-in checkbox, dual-layer PII + child-disclosure redaction, zero server logging, `html: false` Markdown, 1-click **Report AI Response**. |
| **Freedom from Commercial Exploitation & Nudges** | Zero commercial pressure: no ads, no analytics, no profiling, no subscriptions, no paid loot boxes, and no push-notification nag loops. | 100% free automatic 1-day streak freeze; optional storage disabled under Essential Only / Reject All. |
| **Parental Transparency & Control** | Parents can inspect, export, or erase all on-device data in seconds without needing an account password or email verification. | **Settings → Data Management** (**Export All Data**, **Delete All My Data**, **Browser Storage Consent**, **AI Coach Opt-In**). |

---

## 6. Release Record
- **Assessment Version:** `1.0`
- **Date Completed:** 23rd December, 2026
- **Kept With Release Record:** Stored in repository at `Legal/ChildrenRiskAssessment.md` and referenced in `Legal/PrivacyPolicy.md` and `Terms.html`.
- **Next Scheduled Review:** Prior to launching any new user-to-user feature (e.g. chat, accounts, cloud sync) or within 12 months, whichever comes first.
