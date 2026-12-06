# Ayan Bhatia - Portfolio Website

A responsive React + Vite portfolio with light/dark themes, project case studies, and a credentials list. Ready for Vercel or any static host.

## Run locally

1. Install Node.js (LTS).
2. Run `npm install` in this folder.
3. Run `npm run dev` and open the URL Vite prints.
4. Run `npm run build` to check the production build.

## Where to edit things

| What | Where |
| --- | --- |
| Projects, credentials, email and profile links | `src/data.js` |
| Page layout and text (hero, about, experience) | `src/App.jsx` |
| Project case-study dialog | `src/CaseStudy.jsx` |
| Colours, fonts, spacing, dark mode | `src/style.css` (tokens at the top) |
| Page title, description, link-preview tags | `index.html` |
| Résumé download | `public/Ayan-Bhatia-Resume.pdf` |

**Project screenshots:** put an image in `public/projects/` and add `image: '/projects/your-file.png'` to the project in `src/data.js`. The card switches from the placeholder icon to your image automatically.

## Deploy to Vercel

1. Push this project to a GitHub repository (`node_modules` and `dist` are already ignored).
2. In Vercel choose **Add New → Project** and import the repository.
3. Framework preset: Vite; build command: `npm run build`; output directory: `dist`.
4. Deploy. Vercel redeploys on every push.

No server or environment variables are required.

## Before sharing publicly

- Add a link-preview image: a 1200×630 PNG, referenced by `og:image` in `index.html` (needs your final domain).
- Decide whether the résumé PDF should keep your phone number, since the PDF is publicly downloadable.
- Re-check credential dates and verification links; certificates without a public verification URL open their certificate PDF directly on Google Drive.
- Re-read every metric and claim so you are comfortable explaining each one in an interview.
