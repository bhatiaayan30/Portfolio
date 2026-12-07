# Ayan Bhatia | Software Engineer Portfolio

![Ayan Bhatia Portfolio Preview](./public/og-image.png)

Personal portfolio built with **React** and **Vite**, showcasing backend engineering work, applied AI/ML projects, and verified credentials.

## Highlights

- **Interactive Project Cards & Case Studies:** Custom UI previews (including an interactive `1× Bicubic` vs. `4× SRGAN` drag comparison) linking to prerendered case-study pages (`/work/<slug>/`) with a 4-stage system architecture flow, related skills and credentials.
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
│   ├── main.jsx         # Application entry point
│   └── style.css        # Light/dark tokens, layout, and responsive styles
└── index.html           # Metadata, Open Graph tags, and theme initialization
```

## Local Development

```bash
npm install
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
