# Ayan Bhatia | Software Engineer Portfolio

![Ayan Bhatia Portfolio Preview](./public/og-image.png)

Personal portfolio built with **React** and **Vite**, showcasing backend engineering work, applied AI/ML projects, and verified credentials.

## Highlights

- **Interactive Project Cards & Case Studies:** Custom UI previews (including an interactive `1× Bicubic` vs. `4× SRGAN` drag comparison) linking to prerendered case-study pages (`/work/<slug>/`) with a 4-stage system architecture flow and project-specific technology chips.
- **Ask Ayan (RAG + Groq):** Retrieves the most relevant verified portfolio facts, sends only that context to Groq, and links generated answers back to their proof. Successful responses are labeled as Groq-generated.
- **Hero Request Trace:** A distributed-trace waterfall (Backend, Applied AI, Cloud, Testing) that auto-walks through each area of work and links to the matching proof.
- **Guided Credentials Explorer:** Split-pane track navigator and issuer filter bar organizing 22 credentials across Cloud, Networking, Security, AI, Analytics, Business, and Languages, with direct links to available certificate PDFs.
- **Thoughtful UX Details:** Light and dark mode with pre-paint persistence, scrollspy navigation, scroll progress indicator, click-to-copy contact links (`Email`, `LinkedIn`, `GitHub`), and responsive mobile layouts.

## Tech Stack

- **Frontend:** React 18, Vite 6
- **Icons:** Lucide React
- **Styling:** Custom CSS with light/dark theme tokens (`Manrope` & `DM Mono`)

## Project Structure

```text
Portfolio/
├── public/
│   ├── Ayan-Bhatia-Resume.pdf
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── App.jsx          # Main layout, scrollspy, project previews, credentials explorer
│   ├── CaseStudyPage.jsx # Prerendered /work/<slug>/ case-study route
│   ├── HeroTrace.jsx    # Interactive hero trace waterfall
│   ├── data.js          # Projects, credentials, tracks, and profile links
│   ├── knowledge.mjs    # Ask Ayan facts, suggestions, and retrieval
│   ├── main.jsx         # Application entry point
│   └── style.css        # Light/dark tokens, layout, and responsive styles
├── api/
│   └── ask.mjs          # Server-side model calls and answer/source validation
└── index.html           # Metadata, Open Graph tags, and theme initialization
```

## Ask Ayan Retrieval

Ask Ayan uses a small RAG-style flow: `knowledge.mjs` stores verified fact cards plus curated question phrasings, and a lightweight retriever ranks facts for direct questions. For compound, role-fit, comparative, repository, or weakly matched questions, `/api/ask` supplies the full non-sensitive fact set so a partial keyword match cannot hide evidence needed for a grounded synthesis. Email and phone facts are kept separate and included only for the specific contact detail requested; the combined card is reserved for explicit requests for contact details. Groq returns a concise first-person answer and source IDs; the server validates those IDs and links answers to case studies, code, the demo, or the Contact section where relevant.

Portfolio case studies, the resume PDF, repository READMEs, and GitHub profile self-descriptions are kept as separate sources. If they differ, Ask Ayan names the source for each claim instead of combining technologies or implying that a listed tool was demonstrated in a project.

The default `openai/gpt-oss-120b` model uses Groq Structured Outputs in strict JSON Schema mode and retries once in JSON Object mode if Groq rejects the schema. Other configured models use JSON Object mode. Groq answers are labeled in the UI; if the API is unavailable, Ask Ayan shows verified local facts and a safe diagnostic message for the failure category.

This portfolio does not fine-tune a model. The fact set is small and changes with the portfolio, so retrieval is easier to update and keeps grades, dates, and project results tied to their source.

Groq is the required answer provider. Set `GROQ_API_KEY` in Vercel's project environment variables for deployment. To develop locally, copy `.env.example` to `.env.local` and add the key; the Vite dev middleware serves the same `/api/ask` handler locally. Keep the key in the server environment and never prefix it with `VITE_`. `GROQ_ASK_MODEL` defaults to `openai/gpt-oss-120b`; set it to another supported Groq chat model if needed. Free-tier availability and limits depend on the Groq account.

Run `npm run test:ask` for retrieval, compound skill matching, unsupported-skill and undocumented-behavior fallbacks, contact privacy, source attribution, source-ID validation, Groq schema retry, and secret-isolation regression checks. Questions longer than 400 characters are rejected instead of silently truncated, and answer limits preserve complete bullets.

## Local Development

```bash
npm install
Copy-Item .env.example .env.local
# Add your Groq key to .env.local, then:
npm run dev
```

To create a production build:

```bash
npm run build
```

## Connect

- **GitHub:** [github.com/bhatiaayan30](https://github.com/bhatiaayan30)
- **LinkedIn:** [linkedin.com/in/bhatiaayan30](https://linkedin.com/in/bhatiaayan30)
- **Email:** [Bhatiaayan30@gmail.com](mailto:Bhatiaayan30@gmail.com)
