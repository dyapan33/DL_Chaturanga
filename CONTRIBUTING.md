# Contributing to Valex Chess

Thank you for your interest in contributing to **Valex Chess**! This guide sets out the rules, coding standards, AI usage requirements, and review process for all contributions to `github.com/dyapan33/DL_Chaturanga`.

By participating in this repository, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md) and our [AI Contribution Policy](AI_POLICY.md).

---

## 1. Core Project Principles (Non-Negotiable)

Every contribution must preserve Valex Chess's foundational design commitments:

* **Zero Sign-Up & Zero Ads:** Never introduce user accounts, login walls, tracking cookies, analytics SDKs, or advertisements.
* **Local-First Privacy:** Gameplay, settings, stats, themes, and custom uploads stay on the user's device (`localStorage` / `IndexedDB`, centralised in `JS/StorageKeys.js`).
* **Child-Safe & Zero Player Chat:** Never add player-to-player text chat, voice chat, or unmoderated user-generated content in multiplayer or tournaments.
* **Optional, Off-by-Default AI:** External AI features (`/api/Coach`, `/api/Tts`) must remain strictly optional, stateless, PII-redacted, and off by default where applicable.

---

## 2. Mandatory Coding & File Standards

All code contributions **must** follow [StylingGuide/StylingGuide.md](StylingGuide/StylingGuide.md).

---

## 3. AI-Assisted Contributions

We allow responsible AI assistance under **Mandatory Disclosure & Human Accountability**. See [AI_POLICY.md](AI_POLICY.md) for full rules. In short:

1. **Disclose AI usage** clearly in the Pull Request template (which tools were used and on which files/sections).
2. **Own every line:** You must read, understand, and personally test every line you submit.
3. **Zero AI slop:** Unreviewed drive-by PRs, mass-generated refactors, and AI-spammed issues will be closed without review.

---

## 4. Legal, Privacy & Asset Requirements

If your pull request adds or modifies **any** third-party CDN, API endpoint, browser permission, storage key, or bundled asset (audio, icons, artwork, datasets), you **must**:

1. Update [Legal/ThirdParty.md](Legal/ThirdParty.md) and [Legal/ThirdPartyNotices.md](Legal/ThirdPartyNotices.md) with accurate licence and attribution details.
2. Update [Legal/Permissions.md](Legal/Permissions.md), [Legal/PrivacyPolicy.md](Legal/PrivacyPolicy.md), and `vercel.json` `Content-Security-Policy` headers where applicable.
3. Confirm all bundled assets are **BSD 3-Clause compatible** (e.g., original work, CC0, MIT, ISC, Apache 2.0, or explicitly approved attribution). Never commit unlicensed or proprietary assets.
4. Bump `ValexCacheName` in `ServiceWorker.js` when modifying cached static assets so PWA users receive updates cleanly.

---

## 5. Submitting a Pull Request

1. **Discuss large changes first:** Open a [Feature Request](.github/ISSUE_TEMPLATE/feature_request.yml) before undertaking major architectural rewrites.
2. **Fork & branch cleanly:** Keep PRs focused on a single feature or bug fix.
3. **Verify locally before opening a PR:**
   * Run `node --check` on every modified `.js` file (`JS/*.js`, `api/*.js`, `ServiceWorker.js`).
   * Verify `vercel.json` and `Manifest.json` are valid JSON.
   * Test manually in both desktop and mobile viewports (Dark mode, Light mode, and Glassmorphism where UI is affected).
   * Confirm zero secrets, `.env` files, or API keys are included.
4. **Complete the PR template:** Fill out every section of `.github/PULL_REQUEST_TEMPLATE.md`, including the AI Usage Disclosure.

---

## 6. Contributor Licensing (Inbound = Outbound)

Valex Chess is licensed under the **BSD 3-Clause License** ([LICENSE](LICENSE)).

By submitting a pull request, patch, or other contribution to this repository, you agree that:
* Your contribution is licensed to the project and all downstream users under the **BSD 3-Clause License** (`LICENSE`).
* You have the legal right to submit the contribution (including any AI-assisted portions) without violating any third-party copyright, licence, or confidentiality obligation.
