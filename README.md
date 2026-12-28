<p align="center">
    <img src="Assets/Logo/ValexLogo.svg" alt="Valex Chess Logo" width="120">
</p>

# Valex Chess

Valex Chess is a free, zero-signup, ad-free chess web app & PWA featuring adaptive local bots, peer-to-peer multiplayer & host-run tournaments, tactical puzzles, 40 interactive chess lessons, automated local engine game reviews, and full theme customisation.

> **Disclaimer & License:** Valex Chess is provided **"AS IS"** without warranty of any kind under the [BSD 3-Clause License](LICENSE). `Valex Elo` and `Elo (FIDE Formula)` are unofficial local rating estimates unaffiliated with FIDE. See [Marketing.md](Marketing.md) for factual feature descriptions and [Legal/ChildrenRiskAssessment.md](Legal/ChildrenRiskAssessment.md) for our UK AADC risk assessment.

---

## AI Coach: Provider, Privacy, Retention & Local Models

The optional AI Coach runs through a single stateless serverless proxy ([api/Coach.js](api/Coach.js)) and is **disabled by default** in the browser until a user explicitly opts in (**Settings → Data Management** or inside **Lessons** / **Game Review**).

| Setting | Details |
| --- | --- |
| **Default Provider** | OpenRouter (`https://openrouter.ai/api/v1/chat/completions`) via `OPENROUTER_API_KEY` |
| **Model** | Set strictly via the `DEFAULT_MODEL` environment variable (never hardcoded in source) |
| **Region** | Serverless proxy runs in your configured Vercel deployment region; inference routes through your configured provider |
| **Retention & Logging** | `api/Coach.js` is completely stateless, sends `Cache-Control: no-store`, and **never logs user prompts, questions, or AI responses**. Enable **Zero Data Retention (ZDR)** in your OpenRouter privacy settings to enforce zero upstream retention. |
| **Personal Data** | Users are warned in-app never to enter personal data (real names, emails, phone numbers, addresses, or passwords) into the AI Coach. |

### Switching to a Local Model (Ollama, LM Studio, vLLM)
Point `api/Coach.js` at any local OpenAI-compatible chat completions endpoint by setting two environment variables:

```env
AI_BASE_URL=http://localhost:11434/v1/chat/completions
DEFAULT_MODEL=llama3.2
```

- `OPENROUTER_API_KEY` is optional when `AI_BASE_URL` points to `localhost` or `127.0.0.1`.
- All prompts stay 100% on your machine with zero external API calls.

### Disabling AI Entirely
- **For players:** Leave **AI Coach Opt-In** turned **OFF** (the default) in **Settings → Data Management**. Every board, bot, puzzle, lesson walkthrough, game review engine evaluation, and local name sanitizer continues working fully offline.
- **For self-hosters / deployments:** Leave `OPENROUTER_API_KEY` and `DEFAULT_MODEL` unset. `/api/Coach` will cleanly return HTTP `503` and the frontend will automatically fall back to local non-AI features.

---

## Privacy, Storage & Fair Play
- **Local-First Storage:** All saved games, stats, streaks, trophies, lessons, and themes live in browser `localStorage` and `IndexedDB` (all keys centralised in [JS/StorageKeys.js](JS/StorageKeys.js)). Users can export, import, or permanently erase all data via **Settings → Data Management → Delete All My Data**.
- **Fair Play Disclosure:** Multiplayer and tournament Fair Play telemetry (multi-tab lock, timing variance, post-game move patterns) runs locally in the browser with no external personal tracking.
- **Legal Pages:** Standalone [Privacy.html](Privacy.html), [Terms.html](Terms.html), and [Legal.html](Legal.html) are linked from **Settings → Legal**.

---

## Contributing, AI Policy & Security
- **Contributing Guide:** See [CONTRIBUTING.md](CONTRIBUTING.md) for coding standards ([StylingGuide/StylingGuide.md](StylingGuide/StylingGuide.md)), local verification steps, and BSD 3-Clause (Inbound = Outbound) licensing terms.
- **AI Contribution Policy:** AI-assisted contributions are allowed with **mandatory PR disclosure and full human accountability** — see [AI_POLICY.md](AI_POLICY.md).
- **Community & Security:** Please follow our [Code of Conduct](CODE_OF_CONDUCT.md) and report security issues privately per [SECURITY.md](SECURITY.md).

---

## Pre-Release Legal & Privacy Checklist

Before shipping any release that adds or changes an **SDK, CDN, AI provider/model, storage key, or multiplayer/tournament feature**, the Security Owner (`support@dletten.com`) must complete and record:
- [ ] Re-check [Legal/PrivacyPolicy.md](Legal/PrivacyPolicy.md) (data categories, lawful bases, retention, and transfer notices).
- [ ] Re-check the centralised storage/cookie key list in [JS/StorageKeys.js](JS/StorageKeys.js) and the Essential vs. Optional table in [Legal/PrivacyPolicy.md](Legal/PrivacyPolicy.md).
- [ ] Update [Legal/ThirdParty.md](Legal/ThirdParty.md), [Legal/PERMISSIONS.md](Legal/PERMISSIONS.md), and `vercel.json` CSP/security headers if any external URL or browser API changed.
- [ ] Re-verify [Legal/ChildrenRiskAssessment.md](Legal/ChildrenRiskAssessment.md) and [Legal/AiDpia.md](Legal/AiDpia.md) (logging the pre-release DPbD outcome).
- [ ] Re-verify [Marketing.md](Marketing.md) to ensure all feature, rating, and "free" claims remain factual and consistent with [LICENSE](LICENSE).
