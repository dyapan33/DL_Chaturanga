# AI Coach Data Protection Impact Assessment (DPIA) & Transfer Risk Assessment

**Service:** Valex Chess (`https://valexchess.dletten.com/`) · **Scope:** UK-Only Service · **Document Version:** `1.0`  
**Named Approver:** D Letten (Publisher & Security Owner) · **Last Reviewed:** 23rd December, 2026 · **Next Scheduled Review:** 23rd December, 2027 · **Contact:** `support@dletten.com`

---

## 1. Processing Overview, Lawful Basis & Children's AI Governance
- **Feature:** Optional, opt-in AI Coach (`/api/Coach`, `JS/AiCoach.js`) providing natural-language chess move explanations, custom lesson generation, archive search, game titling, and multiplayer display-name sanitisation.
- **Default State:** **Off by default** (`ValexIsAiCoachOptedIn() === false`). Core chess gameplay, bots, puzzles, lessons, and local engine evaluations work fully without AI.
- **Data Sent When Opted In:** Chess board position (FEN), move history/engine lines, and redacted free-text user coaching questions (strictly capped at 350 characters).
- **Lawful Basis (Including Children's Prompts):** Processing relies on **UK GDPR Article 6(1)(a) Explicit Opt-In Consent**, applied universally with ICO Age Appropriate Design Code (AADC) protections. Because Valex Chess uses no accounts or age-verification gates (data minimisation), **every user — including children — receives enhanced child-grade safeguards before any AI processing begins**, with plain-English under-13 reminders to never enter personal data and to ask a parent or trusted adult before emailing support.
- **Extra Safeguards Applied Before Children's AI Data Is Processed:**
  1. **Enhanced Data Minimisation:** `api/Coach.js` enforces a strict field allowlist, strips all incoming client headers, session IDs, and opponent display names, and caps free-text prompts at 350 characters.
  2. **Child-Specific Dual-Layer PII Redaction:** Both `JS/AiCoach.js` (pre-transmission in the browser) and `api/Coach.js` (server-side before forwarding) automatically redact emails, phones, URLs, IPs, cards, IDs, tokens, `@handles`, personal name/address/password phrases, **and child-specific disclosures (age, school name, and birthday phrases)**.
  3. **Strict Domain Guardrails & XSS Prevention:** System prompt restricts replies to chess coaching grounded in engine facts; `markdown-it` renders with `html: false`.
  4. **Ongoing Monitoring & Redress:** Automated guidance-only labels appear on every AI reply; 1-click **Report AI Response** routes reports to `support@dletten.com` for Security Owner triage, and automated compliance tests verify redaction and opt-in gating before releases.

---

## 2. International Data Transfers & Legal Mechanism
- **AI & Voice Provider Category:** Third-party cloud LLM inference router (**OpenRouter Inc.** by default via `/api/Coach`) and optional expressive text-to-speech synthesis (**Hugging Face Spaces** `Dyapan7/dyausgpt-qwen3-tts` via `/api/Tts`, US region, with automatic local Web Speech API fallback).
- **Cross-Border Processing:** Inference processing may occur **outside the United Kingdom** (including the United States or EEA depending on upstream model routing).
- **Transfer Mechanism (UK GDPR Chapter V):** Where personal data is inadvertently included despite warnings and redaction, transfers rely on **UK adequacy regulations** (where the destination is covered by UK adequacy) or the **UK International Data Transfer Agreement (IDTA) / UK Addendum to the EU Standard Contractual Clauses (SCCs)** incorporated into the provider's data processing terms, supplemented by technical safeguards below.

---

## 3. Technical & Organisational Safeguards
| Risk | Safeguard Implemented |
| --- | --- |
| **Accidental PII in free-text prompts** | Explicit personal-data warnings at every input + **dual-layer Prompt Redaction Filter** (client-side in `JS/AiCoach.js` before leaving the browser AND server-side in `api/Coach.js` before forwarding) stripping emails, phones, URLs, IPs, cards, IDs, tokens, `@handles`, and personal phrases. |
| **Server-side retention or logging** | `api/Coach.js` is stateless, sends `Cache-Control: no-store`, and contains **zero prompt/response logging**. `ServiceWorker.js` never caches `/api/*` or free-text query URLs. |
| **Upstream provider retention / training** | Configured for **Zero Data Retention (ZDR)** on OpenRouter so prompts are discarded immediately after inference and not used for model training; TLS encryption in transit. |
| **Over-reliance on AI output** | All AI Coach and Game Review coaching outputs are clearly labelled as **automated guidance only — may be inaccurate and is not professional advice or a definitive ruling**, with a 1-click **Report AI Response** button. |

---

## 4. Local Model Switching & Full AI Opt-Out
Users and self-hosters can eliminate third-party/cross-border AI transfers entirely at any time:
1. **Disable AI Completely:** Leave **AI Coach Opt-In** turned **OFF** in **Settings → Data Management** (or leave `OPENROUTER_API_KEY` / `DEFAULT_MODEL` unset on the server).
2. **Switch to a Local Model:** Set `AI_BASE_URL` to any local OpenAI-compatible server (e.g., Ollama `http://localhost:11434/v1/chat/completions` or LM Studio `http://localhost:1234/v1/chat/completions`) and set `DEFAULT_MODEL` to your local model name — keeping 100% of inference on-device with zero international transfers.

---

## 5. Agreed AI Data Transfer Specification & Pre-Processing Governance

### A. Agreed Data Fields Sent to the AI Provider (`api/Coach.js` Allowlist)
| Field Category | Exact Allowed Fields | Redaction & Minimisation Rule |
| --- | --- | --- |
| **Factual Game-State Data (Non-Personal)** | `Mode`, `Fen`, `PlayedSan`, `BestMoveSan`, `BestLine`, `RefutationLine`, `CoachName`, `CoachTrait`, `Variant`, `PlayerSide`, `Classification`, `Opening`, `Result`, `Moves`, `DropCp`, `EvalBeforeCp`, `EvalAfterCp`, `StudentCp`, `TargetMoves` | Structured chess data only; no user identifiers. |
| **User-Supplied Free-Text Data** | `Question` (max 350 chars), `Topic`, `Query`, `DisplayName` (`sanitize_name` mode only), `PlayerHistoryDigest`, `GamesCatalog`, `MistakeSummary`, `MentalTricks`, `LessonTitle`, `DrillGoal`, `PlayedMovesSan` | Passed through dual-layer **Prompt Redaction Filter** (client-side `JS/AiCoach.js` + server-side `api/Coach.js`) stripping emails, phones, URLs, IPs, cards, IDs, tokens, `@handles`, personal phrases, and child age/school/birthday disclosures. |
| **Explicitly Blocked / Stripped** | Incoming HTTP headers (`Cookie`, `User-Agent`, `X-Forwarded-For`), session IDs, room codes, account IDs, arbitrary extra keys | Dropped automatically before upstream `fetch()`. |

### B. DPIA Lifecycle Procedure (Begins Before Any AI Processing)
- This DPIA **starts before any free-text prompt processing occurs** and runs continuously alongside planning, design, and deployment of any third-party AI integration.
- In production, the AI Coach remains **OFF by default** (`ValexIsAiCoachOptedIn() === false`) and is only enabled after DPIA review sign-off. Any new AI provider, model change affecting data routing, or new free-text prompt mode triggers a mandatory DPIA update before deployment.

### C. Amended UK GDPR Review Sign-Off
- **Reviewed Against:** Amended UK GDPR (Article 6(1)(a) lawful basis, Article 8 / AADC children's safeguards, Articles 12–22 user rights & 1-month response commitment, Article 25 DPbD, and Chapter V international transfer mechanisms).
- **Confirmation:** All third-party AI transfer controls, children's safeguards, lawful bases, and rights-handling routes are verified in code (`JS/AiCoach.js`, `api/Coach.js`, `JS/StorageKeys.js`, `JS/Settings.js`) and mirrored accurately in [PrivacyPolicy.md](PrivacyPolicy.md).

---

## 6. Data Protection by Design & Default (DPbD) Pre-Release Review Log

Before any release touching **AI**, **multiplayer**, or **browser storage**, the Security Owner (`support@dletten.com`) completes a documented DPbD review and records the outcome here:

| Release / Date | Scope Reviewed | Key DPbD Controls Verified | Outcome |
| --- | --- | --- | --- |
| **v1.0 UK Launch (23rd December, 2026)** | AI Coach (`api/Coach.js`, `JS/AiCoach.js`), Multiplayer & Tournaments (`PublicLobby.js`, `Multiplayer.js`, `Tournament.js`), Local Storage, Legal Banners & PWA (`StorageKeys.js`, `LegalBanners.js`, `Settings.js`, `ServiceWorker.js`) | AI opt-in OFF by default + 13+/parent-guardian gate; dual-layer PII redaction + zero prompt logging + minimal field allowlist & header stripping; blocking Cookie + Privacy/Terms change-date banners (`Index.html` & `Play.html`) + essential-only allowlist + on-device anonymous consent records; local blocklist + under-13 friendly reporting; `ServiceWorker.js` `/api/*` cache exclusion; `vercel.json` CSP/HSTS headers; `robots.txt` + `noindex` on app/legal subpages. | **Approved for UK Release** |
