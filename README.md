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

Ask Ayan uses a small RAG-style flow: `knowledge.mjs` stores verified facts, a lightweight retriever ranks the relevant facts, and `/api/ask` sends those facts to Groq's chat completions API. Groq generates the answer; the server validates the source IDs before returning the answer and links to supporting sections. The browser does not generate substitute answers if Groq is unavailable.

This portfolio does not fine-tune a model. The fact set is small and changes with the portfolio, so retrieval is easier to update and keeps grades, dates, and project results tied to their source.

Groq is the required answer provider. Set `GROQ_API_KEY` in Vercel's project environment variables for deployment. To develop locally, copy `.env.example` to `.env.local` and add the key; the Vite dev middleware serves the same `/api/ask` handler locally. Keep the key in the server environment and never prefix it with `VITE_`. `GROQ_ASK_MODEL` defaults to `openai/gpt-oss-120b`, Groq's recommended replacement for the deprecated Llama 3.3 70B Versatile model. Free-tier availability and limits depend on the Groq account.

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
