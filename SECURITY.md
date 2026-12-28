# Security Policy — Valex Chess

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, report them privately using either:
1. **GitHub Private Vulnerability Reporting** (Security tab → *Report a vulnerability* on `github.com/dyapan33/DL_Chaturanga`), or
2. **Email:** `support@dletten.com` with the subject `[Security] Valex Chess — <brief summary>`.

Please include:
* A clear description of the vulnerability and affected file(s) or endpoint(s).
* Concrete, human-verified steps to reproduce (or a minimal proof-of-concept).
* The potential security or privacy impact.

> **No AI-Generated Junk Security Reports:** Automated scanner dumps and unverified AI-generated vulnerability reports without a real, reproducible impact will be closed without response. See [AI_POLICY.md](AI_POLICY.md).

---

## Response & Disclosure Process

* **Triage:** We aim to acknowledge valid security reports within **48 hours** and provide an initial assessment promptly.
* **Containment & Breach Handling:** Security incidents and personal data breaches are handled under our written process in [Legal/SecurityAndAccountability.md](Legal/SecurityAndAccountability.md) (including UK ICO 72-hour notification where applicable).
* **Coordinated Disclosure:** Please allow reasonable time for a fix to be deployed before public disclosure.

---

## In-Scope Security Areas

* Cross-site scripting (XSS) in Markdown rendering, display names, or custom uploads.
* Content-Security-Policy (CSP) or header bypasses in `vercel.json`.
* Serverless proxy abuse or rate-limit bypasses in `/api/Coach`, `/api/Tts`, or `/api/puzzles`.
* Personal-data redaction bypasses in `JS/AiCoach.js` or `api/Coach.js`.
* Secret exposure or unintended caching of `/api/*` responses in `ServiceWorker.js`.
* Multiplayer Fair Play tampering or child-safety / zero-chat bypasses.
