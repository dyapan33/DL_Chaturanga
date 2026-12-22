# Illegal Harms Risk Assessment (UK Online Safety Act 2023)

**Service:** Valex Chess (`https://valexchess.dletten.com/`) · **Scope:** UK-Only Service · **Document Version:** `1.0`  
**Named Approver:** D Letten (Publisher & Security Owner) · **Last Reviewed:** 22nd December, 2026 · **Next Scheduled Review:** 22nd December, 2027 · **Contact:** `support@dletten.com`

---

## 1. Scope & Service Architecture

Under the **United Kingdom Online Safety Act 2023 (Ofcom Illegal Harms Codes of Practice)**, this assessment evaluates user-to-user risk across Valex Chess's multiplayer modules:
- **`JS/PublicLobby.js`** — PeerJS & ntfy.sh matchmaking queue pairing players with random opponents.
- **`JS/Multiplayer.js`** — Private room creation/joining and peer-to-peer WebRTC live chess matches.
- **`JS/Tournament.js`** — Host-run knockout brackets over PeerJS & ntfy.sh.

**Structural Risk-Reduction Baseline:** Valex Chess has **zero user accounts**, **zero user profiles**, **zero friend lists**, **zero file/image sharing**, and **zero free-text player-to-player chat**. The only user-supplied string ever transmitted between players is a short (max 20-character) display name.

---

## 2. Illegal Harms & Multiplayer Risk Matrix

| Module | Exposure / Harm Vector | Pre-Mitigation Risk | Technical & Operational Safeguards Implemented | Residual Risk |
| --- | --- | --- | --- | --- |
| **`JS/PublicLobby.js`** (Random Stranger Matchmaking) | **Stranger contact / grooming / solicitation:** Malicious users attempting to pass off-platform contact details (emails, URLs, phone numbers, `@handles`) via display names, or repeatedly matching with a target. | Medium | No chat box or messaging channel; deterministic stripping of emails, URLs, and contact symbols + optional AI display-name sanitisation (`Mode: 'sanitize_name'`); **1-click Cancel Search**; **1-click Report Player** immediately adds the peer to `ValexChessBlockedPlayers_v1`, causing `PublicLobby.js` to skip all future seeks/matches from that player. | **Low** |
| **`JS/Multiplayer.js`** (Private Rooms & Live P2P Matches) | **Harassment, hate speech, abuse via display names:** Offensive, threatening, or hateful display names shown on the opponent banner. | Medium | Automated name sanitisation before joining; **under-13 friendly Report Player** button immediately masks the opponent's name as `"Blocked Player"`, blocks them locally, offers **1-click Leave Match** with zero penalty, and generates a pre-filled `mailto:support@dletten.com` report (prompting under-13s to ask a parent/trusted adult first). | **Low** |
| **`JS/Multiplayer.js` & `JS/Tournament.js`** (Live Competitive Integrity) | **Cheating / Fair Play abuse / sandbagging:** Use of external chess engines, multi-tab analysis boards, or local storage tampering during live matches. | Medium | Automatic `BroadcastChannel` + `localStorage` **multi-tab analysis lock** during live matches; opponent-side think-time variance and engine-agreement telemetry (`JS/FairPlay.js`); FNV-1a record integrity sealing; multi-signal rating voiding (`Score >= 75` over `15+` non-book plies); live Tournament Host **PlayerReport** alerts + **1-click Disqualify**. | **Low** |

---

## 3. How Users Report, Block & Exit Instantly

1. **In-Match Report & Block:** Click **Report Player** on the multiplayer opponent banner → select a plain-English reason (*Unfair Play / Cheating*, *Mean or Bad Name*, *Not Moving / Quitting*, *Something Else*). The opponent is immediately blocked locally, masked as `"Blocked Player"`, skipped in future Public Lobby matchmaking, and flagged to the Tournament Host (if in a tournament).
2. **Escalation to Publisher:** The report panel provides a 1-click **Send Email Report** button (`mailto:support@dletten.com`) pre-filled with a PII-free incident and Fair Play summary, plus an explicit reminder for under-13 users to ask a parent or trusted adult before emailing.
3. **Instant Exit:** Players can click **Cancel Search**, **Leave Match**, or **Leave Tournament** at any moment with zero dark-pattern prompts.
4. **Manage Safety Controls:** Open **Settings → Safety & Blocking** (`JS/Main.js`) at any time to review or unblock locally blocked players, email a saved report, or clear local reports.

---

## 4. Conclusions & Governance Sign-Off

- **Overall Conclusion:** Because Valex Chess eliminates player-to-player chat, profiles, and media uploads by design and enforces automated display-name sanitisation, instant local blocking/masking, Fair Play telemetry, and plain-English reporting, the residual risk of illegal harms (including grooming, harassment, hate speech, and cheating) across `PublicLobby.js`, `Multiplayer.js`, and `Tournament.js` is assessed as **Low** and **Proportionate** under the UK Online Safety Act 2023.
- **Companion Assessments:** Read alongside [ChildrenRiskAssessment.md](ChildrenRiskAssessment.md) (OSA Children's Risk & ICO AADC) and [AiDpia.md](AiDpia.md).

### Review & Approval Log
| Version | Review Date | Next Review Due | Named Approver | Outcome |
| --- | --- | --- | --- | --- |
| `1.0` | 22nd December, 2026 | 22nd December, 2027 | D Letten (Publisher & Security Owner) | **Approved for UK Release** |
