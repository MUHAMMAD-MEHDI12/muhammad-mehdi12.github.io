# Muhammad Mehdi — personal academic website

Live at **https://muhammad-mehdi12.github.io**. Built with React + Vite, deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Edit content

Everything you see on the site comes from **`src/data.js`**. Open it, change the text, push, and the site rebuilds automatically (1–2 minutes).

| What | Where in `src/data.js` |
|---|---|
| Name, title, affiliation, one-paragraph bio, "seeking" line | `profile` |
| Email, Google Scholar, ORCID, LinkedIn, GitHub, Hugging Face, CV links | `links` (set `url: ''` to hide one) |
| Research interests | `researchInterests` |
| Current project / thesis | `thesis` |
| News items (newest first) | `news` |
| Publications and manuscripts (BibTeX is generated automatically) | `publications` — fill `doi`, `pdf` or `url` as items get published |
| Projects | `projects` |
| Teaching and mentoring | `teaching` (delete all items to hide the section) |
| Experience and education | `timeline` |
| Skills, certificates, events | `skills`, `certificates`, `events` |
| Contact blurb and postal address | `contact` |

Files: replace `public/Muhammad_Mehdi_CV.pdf` and `public/photo.png` (a 400×400 px or larger square photo looks sharper on retina screens). `public/bg-karakoram.jpg` is the banner; `public/og-image.jpg` is the preview card shown when the link is shared on LinkedIn/WhatsApp/X.

## Placeholders

Anything in `src/data.js` that starts with `[PLACEHOLDER` is shown on the site with an amber **Placeholder** badge so it cannot be missed. Replace the text (or delete the item) and the badge disappears. Search the file for `PLACEHOLDER` to find them all.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Stack and conventions

- React 18 + Vite 6, no UI framework. Fonts (Source Serif 4, Inter) are self-hosted via `@fontsource-variable`, so there are no third-party requests.
- Single page with anchor navigation, scroll-spy, dark mode, print stylesheet.
- SEO: canonical URL, Open Graph/Twitter cards, JSON-LD `Person`, `robots.txt`, `sitemap.xml`, `404.html`.
- Existing project pages (carbonscope-tx, demography-atlas) live in their own repositories and keep working.
