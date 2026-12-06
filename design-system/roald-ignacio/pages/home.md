# Home — page override

This file overrides `design-system/roald-ignacio/MASTER.md` for the single portfolio page. Read MASTER first, then apply only the deviations below.

## Page shape

One static document. There is no second route, so the MASTER motion preset (GSAP Flip page transition) does not apply. Do not add Flip, pinning, parallax, or scroll-jacking.

Reading order, top to bottom:

1. Intro hook — hero with the name as HTML text and the fixed tagline.
2. Projects — placeholder cards only.
3. About — the fixed biography.
4. Footer.

Do not invent a problem / journey / solution story, a hire-me or open-to-work climax, stats, employers, testimonials, or project case studies. "See projects" scrolls to the projects section. LinkedIn is the only external profile CTA.

## Shape vs. interaction

Follow the Brutalism key effect for shape: 0px corners, visible borders, bold type (700), a visible grid, large blocks. The generic 8px / 12px radii in the MASTER button and card snippets lose to that.

Follow the MASTER anti-pattern for interaction timing: hover and press feedback use 150–300ms. Do not use instant state changes. Do not use layout-shifting scale on hover. `translateY` on buttons is acceptable because it does not reflow the page.

## Motion actually used

- Hero: one CSS entrance on the blue "Interface / API" panel (transform only). The name and tagline stay visible for LCP. Do not SplitText the tagline.
- Projects: GSAP + ScrollTrigger stagger on `.project-card` (`y: 24`, `0.5s`, stagger `0.08`, `power2.out`, start `top 85%`). Load both scripts lazily, after the section intersects, and only when `prefers-reduced-motion: no-preference`.
- Scroll progress bar: CSS `animation-timeline: scroll(root)`. Remove it under reduced motion.
- `prefers-reduced-motion: reduce`: no animation, no smooth scroll, no GSAP. Content is in its final readable state. Cards are visible without JavaScript.

## Performance exceptions to the MASTER CSS import

Do not add the Google Fonts `@import`. It is render-blocking. Self-host latin WOFF2 subsets with `font-display: swap`, and preload only Archivo 700 (the heading / LCP face).

## Dark theme

Same zinc and blue palette, inverted:

| Role | Light | Dark |
|------|-------|------|
| Background | `#FAFAFA` | `#09090B` |
| Foreground | `#09090B` | `#FAFAFA` |
| Card | `#FFFFFF` | `#18181B` |
| Muted foreground | `#475569` | `#C4CBD4` |
| Accent fill | `#2563EB` | `#2563EB` |
| Accent text | `#2563EB` | `#93C5FD` |

`#2563EB` on `#09090B` is about 3.9:1, so it is a fill with white text, not body text, in dark mode. Accent text uses `#93C5FD` (about 11:1 on `#09090B`).
