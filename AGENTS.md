# AGENTS.md

Static portfolio for Roald Ignacio. GitHub Pages serves these files as-is. There is no build step.

## Run locally

From the repo root:

```bash
npx --yes serve .
```

`python3 -m http.server 4173` also works. Do not install `node-sass`, Bower, Bootstrap, or jQuery.

## Layout

- `index.html` — the page
- `css/styles.css` — tokens from the design system, light and dark
- `js/site.js` — theme, menu, year, lazy motion
- `js/vendor/` — GSAP and ScrollTrigger, loaded only after `#projects` scrolls into view
- `fonts/` — latin WOFF2 subsets (SIL OFL). Preload Archivo 700 only
- `images/favicons/` — icons. `images/og.webp` — social image
- `design-system/roald-ignacio/MASTER.md` — UI UX Pro Max design system (source of truth)
- `design-system/roald-ignacio/pages/home.md` — overrides for this single page
- `robots.bak` — not a live robots file. `sitemap.xml` — `https://roaldjap.github.io/`

When changing the UI, read MASTER, then the home override. The home file wins where they disagree.

## Rules

- Never deploy, and never push or merge to `master` or `gh-pages`, unless Roald says so. The live site deploys from those branches. Do not add a Pages deploy workflow or change Pages settings.
- Never rename `robots.bak` to `robots.txt`. That file blocks the whole site.
- No personal data: do not add a phone number, address, or email beyond what is already public in the repo. Do not put contact details back in the page.
- Do not invent projects, stats, employers, or testimonials. Unpublished work stays a clearly marked placeholder (`Project coming soon` / `Placeholder`).
- He is not looking for work. No hire-me or open-to-work call to action.
- Respect `prefers-reduced-motion`: no animation, no smooth scroll, no GSAP. The page must already be readable.
- Keep mobile Lighthouse at 90 or above on performance, accessibility, best practices, and SEO. No render-blocking scripts. No Google Fonts stylesheet. Modern images (WebP or AVIF) with dimensions. Lean fonts only.
