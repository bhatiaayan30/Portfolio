# Ayan Bhatia | Software Engineer Portfolio

![Ayan Bhatia Portfolio Preview](./public/og-image.png)

Personal portfolio built with **React** and **Vite**, showcasing backend engineering work, applied AI/ML projects, and verified credentials.

## Highlights

- **Interactive Project Cards & Case Studies:** Custom UI previews (including an interactive `1× Bicubic` vs. `4× SRGAN` hover comparison) paired with modal case studies featuring clickable 4-stage system architecture pipelines and keyboard navigation (`←` / `→` / `Esc`).
- **Guided Credentials Explorer:** Split-pane track navigator and issuer filter bar organizing 22 credentials across Cloud, Networking, Security, AI, Analytics, Business, and Languages, with direct links to official verification pages and certificate PDFs.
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
│   ├── CaseStudy.jsx    # Accessible case study modal with architecture pipeline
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
