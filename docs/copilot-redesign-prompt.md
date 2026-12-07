You are working in the local clone of roaldjap/roaldjap.github.io (static GitHub Pages site, no build step). Goal: redesign the single page so it has real attitude and keeps the owner's own signature look. Work step by step, and keep output short: no long explanations, no big installs.

HARD RULES (never break)
- Work only on a NEW LOCAL branch. Never push, never open a PR, never touch master or gh-pages, never add deploy workflows.
- Static site only. No frameworks, no bundlers, no jQuery/Bootstrap/Bower. Plain HTML/CSS/JS. Libraries only if self-hosted in js/vendor/.
- Respect prefers-reduced-motion: with "reduce", no scroll animation, no smooth scroll, no parallax; the page is just static and readable.
- Mobile Lighthouse performance >= 90 (also keep accessibility/best-practices/SEO >= 90). No render-blocking JS, no Google Fonts stylesheet (self-host WOFF2, latin subset, 2-3 files max), images in WebP/AVIF with width/height.
- No phone, address, email, QR/vCard or tel:/mailto: links on the page. Remove the old ph phone in any HTML comment. Do not publish vcard.vcf's numbers anywhere.
- Do not invent projects, stats, employers, testimonials or dates. Use only the copy below.
- NO projects section for now: no project cards, no project names, no "coming soon", no #projects links. (Projects get added later in a separate pass.)
- Never rename robots.bak to robots.txt (it blocks the whole site).
- No "hire me / open to work" language. Tone: professional, a bit wry, plain.
- Keep AGENTS.md updated at the end (stack, run command, file layout, these rules).

STEP 1 - branch + assets
1. `git fetch origin`. Create local branch `redesign/attitude` from `origin/redesign/2026-refresh` (it already has the lean, fast base: no Bootstrap/jQuery, fonts/, og images, sitemap, AGENTS.md).
2. Restore the owner's original artwork from master (commit 30ab827) into images/:
   `git checkout 30ab827 -- images/ROALD-IGNACIO.png images/roald-solo.png images/about-bg.jpg images/work-bg.jpg images/diamonds.png images/r-logo.svg`
   Then convert the big ones to WebP (and AVIF if easy) with whatever is already installed (cwebp, or `npx --yes sharp-cli`). Keep the transparent PNG->WebP alpha. Record width/height.
3. Look at the images once so you know what they are: name graphic (pale grey, 2 lines), cutout portrait, near-black tunnel photo, dark desk-objects photo with an "R" watermark, white translucent diamond pattern.

STEP 2 - art direction: "darkroom monochrome"
This is the owner's look, evolved, not a new template. Do NOT use zinc+blue brutalism, purple gradients, Inter/Roboto/Space Grotesk, identical rounded cards, or all-caps eyebrow labels on everything.
- Palette (CSS variables on :root, easy to change): the whole page is greyscale photographic, like a darkroom contact sheet. Tones per section: hero #ffffff -> #f6f6f6 -> #dddddd; about ~#2e2e2e; desk transition band ~#3a3a3a; contact #505050; footer #3e3e3e. One optional accent token `--accent` defaulting to none (accent off); I may enable one later.
- Type: Montserrat 800 uppercase for headings (big, ~clamp(2.4rem, 7vw, 5rem), tracking 2px); Libre Baskerville italic for the bio/quote voice; Montserrat 400 for body; nav small uppercase with 2px tracking. Self-host these.
- Texture: add a subtle film-grain overlay (tiny static noise PNG/SVG, opacity ~.06, pointer-events none) so the greys feel printed, not flat.
- Min text size 12px everywhere, using foreground colour (not faint grey) for anything informative. Contrast AA.

STEP 3 - signature elements to PRESERVE and ELEVATE (name them in your code comments)
A. SCROLL COLOR BLENDING (the most important one). The page tone must blend continuously as you scroll, not jump:
   white hero -> dark tunnel (about) -> desk photo (a short content-free transition band between about and contact) -> grey diamonds (contact).
   Implementation: put `data-bg` and `data-ink` on each <section>. Drive CSS variables --bg and --ink with a scrubbed interpolation between adjacent sections (the colour at scroll position p between section i and i+1 is a mix of both). Prefer native CSS: `@supports (animation-timeline: view())` with one view-timeline per section and `animation-range` (declare animation-timeline AFTER the animation shorthand, and give a non-zero animation-duration for Firefox). Fallback when unsupported: GSAP ScrollTrigger with scrub: true (self-hosted, loaded after first paint via requestIdleCallback/defer). Text colour must flip with the background at ~50% blend so contrast always passes.
B. PHOTO LAYERS CROSSFADE instead of `background-attachment: fixed` (broken on iOS, hurts perf): make 3 fixed-position layers (tunnel, desk, diamonds), each opacity-scrubbed against its section, using only opacity and transform.
C. HERO POSTER: the ROALD IGNACIO name graphic sits behind the cutout portrait (ROALD-IGNACIO.png behind roald-solo.png), both pale and washed, like the original. Make the name live inside <h1> as an <img alt="Roald Ignacio"> so SEO/screen readers still get it. Motion: name moves slower than the portrait (parallax, translateY ~ -8% vs -3% over the first viewport), name opacity goes from ~.14 to ~.5 as you scroll toward About, portrait gets a slow scale 1 -> 1.04. The hero tagline sits below and must NOT repeat the name.
D. SCROLL CUE: pulsing down arrow + "SCROLL TO SEE MORE" (12px, 4px tracking, fade loop), hidden once the user scrolls.
E. NAV: transparent at top; after ~1 viewport it becomes a rgba(197,197,197,.9) bar with dark text, with the R monogram (r-logo.svg) shrinking and darkening at the same time. Sun/moon icon button for theme with aria-label ("switch to dark theme" / "switch to light theme") and aria-pressed; on mobile it lives inside the menu. Footer stays dark in dark mode too (2px top border).
F. SECTION HEADINGS: big uppercase heading + the chunky 75x10 bar under it. The bar draws in left-to-right when the heading enters view.
G. ABOUT VOICE: two columns: a narrow Libre Baskerville italic column + a wide Montserrat column. Keep the self-aware line-through: the old role "front-end developer / designer" struck out with the strike animating in once, next to the current one. Do not mention a city other than Christchurch.
H. NO PROJECTS SECTION yet. The desk photo (with the R watermark) becomes a ~60vh content-free transition band between About and Contact so the tonal journey still has its middle step. Nav links: About, Contact only.
I. CONTACT: same diamond pattern, centred. NO email/phone/QR. Buttons only: LinkedIn and GitHub.
J. Keep favicons/manifest, canonical, sitemap.xml, https OG/Twitter tags.

STEP 4 - motion specs (CSS-first, transform/opacity only, 60fps)
- Page load: hero poster fades in 600ms; the tagline reveals line by line (clip/translateY 100% -> 0, 80ms stagger, ease cubic-bezier(.2,.7,.2,1)).
- Scroll: effects A-C scrubbed to scroll (no time-based easing). Reveal-on-enter for headings/bars/paragraphs: 500ms, translateY 24px -> 0, once.
- Hover: buttons invert (fill <-> outline) in 150ms.
- Optional LAST step, only if Lighthouse stays >= 90: Lenis (lerp .1) for fine-pointer, no-reduced-motion users only, synced with ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(t => lenis.raf(t*1000))` + `gsap.ticker.lagSmoothing(0)`. Otherwise skip Lenis.
- Everything above sits behind `@media (prefers-reduced-motion: no-preference)` (CSS) or `gsap.matchMedia` (JS).

STEP 5 - content (keep in ONE clearly marked block at the top of index.html so it is easy to swap)
- Title: "Roald Ignacio - Full-Stack Developer in Christchurch, NZ"
- Meta description: "Full-stack developer in Christchurch, New Zealand, with front-end and design roots. Web apps from the interface to the API."
- Hero tagline: "Full-stack developer with a designer's eye. I build web apps that feel good to use and hold up underneath, from the interface to the api." (no repeated name, no repeated location)
- Hero buttons: "LinkedIn" (primary) -> https://linkedin.com/in/roignacio , "GitHub" -> https://github.com/roaldjap
- About (right column): "I started in front-end and design, and now work across the stack, so I care about how an app feels and how it's built. Arts, design, games and technology keep me inspired. Always up for talking about web apps, design or games - find me on LinkedIn." Left column: "Hello, I'm Roald Ignacio, [struck: front-end developer / designer] full-stack developer in Christchurch, New Zealand."
- Contact heading "FIND ME", one neutral line: "I'm on LinkedIn and GitHub."

STEP 6 - verify locally (no deploy)
1. `npx --yes serve .` (or `python3 -m http.server 4173`) and open it. Check desktop and a 390px viewport: hero, scroll through all sections (blend should be smooth in both directions; confirm there is no projects section or #projects link), dark mode, menu, keyboard focus.
2. Check with DevTools "prefers-reduced-motion: reduce": static and readable.
3. Run mobile Lighthouse once on the local server: `npx --yes lighthouse http://localhost:4173 --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --quiet --chrome-flags="--headless"`. Fix anything under 90 (compress images, drop effects before dropping the blend).
4. `grep -riE "tel:|mailto:|\+64|vcf" index.html` must return nothing.

STEP 7 - finish
Update AGENTS.md (stack, how to run, file layout, the hard rules above). Commit to the local branch `redesign/attitude` in small commits. Do NOT push. Then reply with: files changed, Lighthouse scores, and anything you skipped. Max 10 lines.
