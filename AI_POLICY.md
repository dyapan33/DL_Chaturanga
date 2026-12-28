# AI Contribution Policy — Valex Chess

Valex Chess welcomes thoughtful, high-quality contributions — including those assisted by AI tools — **provided that a human contributor remains fully accountable for every line submitted**.

This policy regulates the use of generative AI tools (such as GitHub Copilot, Claude, Gemini, ChatGPT, Cursor, Codex, or image/audio generators) across Pull Requests, Issues, and Assets in `github.com/dyapan33/DL_Chaturanga`.

---

## 1. Permitted Use (Mandatory Disclosure & Human Accountability)

You **may** use AI coding assistants to help research, draft, refactor, or test a contribution **only if all of the following conditions are met**:

1. **Mandatory Disclosure:** You must explicitly disclose AI usage in the **AI Usage Disclosure** section of the Pull Request template, naming the tool(s) used and summarizing which parts were AI-assisted.
2. **Full Human Understanding:** You must have personally read and understood every line of code, CSS, or documentation in your diff. If a reviewer asks why a line works a certain way, *"the AI wrote it"* is not an acceptable answer.
3. **Real Local Verification:** You must personally run and verify your changes (e.g., `node --check`, browser testing on desktop and mobile) — never submit untested AI output.
4. **Project Standards Compliance:** AI output must be edited to strictly follow [StylingGuide/StylingGuide.md](StylingGuide/StylingGuide.md) (4-space indentation, PascalCase, named constants, stylesheet separation) and Valex Chess's privacy, zero-chat, and local-first architecture.

---

## 2. Strictly Prohibited ("Zero AI Slop" Rules)

The following will be **closed immediately without review**, and repeated violations may result in a repository block:

* **Undisclosed AI Contributions:** Submitting AI-generated code while claiming no AI was used, or deleting the AI Disclosure section from the PR template.
* **Drive-By / Automated Bot PRs:** Unsolicited, mass-generated, or fully automated PRs (e.g., unsolicited typo/refactor spam or autonomous agents opening PRs without human review).
* **AI-Generated Issue & Security Spam:** Unverified AI-hallucinated bug reports, fake vulnerability reports, or wall-of-text feature requests that have not been reproduced or thought through by a human.
* **Unverified AI Media & Assets:** Committing AI-generated images, audio, or datasets that carry restrictive licences, non-commercial-only terms, or unclear provenance without prior maintainer approval and full attribution in [Legal/ThirdPartyNotices.md](Legal/ThirdPartyNotices.md).
* **Secret / PII Leakage:** Never paste private keys, `.env` files, or user data into external AI tools when working on this repository.

---

## 3. Licensing & Provenance

Under our [Contributing Guide](CONTRIBUTING.md#6-contributor-licensing-inbound--outbound), all accepted contributions are licensed under the **BSD 3-Clause License** ([LICENSE](LICENSE)). By submitting AI-assisted code or assets, you warrant that your submission does not knowingly reproduce copyrighted third-party code under incompatible licences (such as GPL/AGPL/proprietary code).

---

## 4. Enforcement

Maintainers (`@dyapan33`) reserve full discretion to request explanations, ask for rewrites, or close any Pull Request or Issue that violates this policy or creates disproportionate review burden.
