# Ask Ayan Audit and Improvement Report

**Date:** December 13, 2026  
**Scope:** Retrieval, Groq API behavior, fallback answers, contact-data handling, UI feedback, and regression coverage.

## Executive summary

Ask Ayan was updated to answer paraphrased and compound recruiter questions from the existing verified fact cards, while keeping unsupported claims bounded. The existing portfolio, resume, repository, and GitHub facts remain in the knowledge base. The main improvements target retrieval precision, contact privacy, reliable Groq output handling, and clearer local fallback behavior.

**Code-level self-rating: 9.5/10.** Runtime behavior still needs a local check with the configured Groq key and model; no test suite or build was run for this audit because Ayan planned to test locally.

## Changes made

### Retrieval and grounded answers

- Expanded the Groq system instructions to require first-person answers, an immediate direct response, and concise Markdown bullets. Broad, technical, comparative, and role-fit prompts should synthesize relevant facts rather than fail because wording differs from curated examples.
- Preserved the full existing knowledge base and source-specific distinctions across portfolio case studies, resume statements, repository READMEs, and GitHub profile descriptions.
- Raised the answer token budget for more complete responses. Output normalization removes unsupported or unsafe claims and now stops at complete bullets rather than cutting through a bullet.
- Added exact multiword capability matching. For example, “React Native” no longer matches the shorter “React” skill; Google Cloud Run is attributed to the documented repository README rather than treated as a general proficiency claim.
- Added an offline fallback for undocumented behavioral examples, such as tight-deadline experience, without turning them into fake skills or claims.

### Contact privacy and source validation

- Split email and phone facts so a request for one detail sends only that detail to Groq. The combined contact card is reserved for explicit requests for contact details.
- Suppressed contact facts in technical questions about email or phone pipelines, APIs, validation, and related workflows.
- Added output redaction as a second safeguard if Groq returns an unrequested email or phone number.
- Restricted invalid-citation fallback to source facts actually supplied to the model. This prevents an unrelated answer from linking to a hidden contact card.

### UI and request handling

- Replaced “portfolio facts” status text with “profile facts,” matching the sources used by Ask Ayan.
- Added a clear question-length message in the UI. The API now rejects requests longer than 400 characters instead of silently truncating and changing their meaning.
- Kept the existing local fact fallback and Groq failure-category diagnostics.

## Regression coverage added

The local regression script now includes checks for:

- Multiword skill matching, including React Native, React.js, and Google Cloud Run.
- Resume-linked evidence for resume-only tools and spoken-language details.
- Unknown skills and undocumented behavioral examples.
- Contact privacy in model context and generated output, including phone-only and email-only requests.
- Contact-data suppression in technical email questions.
- Invalid source IDs, Groq JSON-schema retry, API-key isolation, and overlong question rejection.

## Local verification

The regression script and build were not executed during this audit. After reviewing this report, run:

```powershell
npm run test:ask
npm run dev
```

For Groq-backed local responses, configure `GROQ_API_KEY` in `.env.local` as described in the project README. Try paraphrases, compound questions, unsupported skills, email-pipeline questions, and explicit phone/email questions. Confirm that only the requested contact detail appears.

## Files changed or added

- `api/ask.mjs` — Groq prompt, request validation, contact-data filtering, answer normalization, and source fallback.
- `src/knowledge.mjs` — availability/social/contact facts, retrieval hints, skill matching, and local fallback answers.
- `src/HeroAsk.jsx` — accurate provider/fallback messaging and question-length feedback.
- `scripts/test-ask.mjs` — regression coverage for retrieval, privacy, fallbacks, and API behavior.
- `README.md` — Ask Ayan retrieval and local test documentation.
