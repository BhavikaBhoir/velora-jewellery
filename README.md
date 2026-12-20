# VÉLORA — Fine Jewellery

A dark, cinematic luxury jewellery website built for a UI design & animation challenge.
React 19 + Vite · Framer Motion · GSAP ScrollTrigger · Lucide.

## Run locally
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build → dist/
npm run preview      # serve the production build
npm run check:images # HEAD-check every photo URL (run this on your own machine)
```

## Deploy to Netlify
1. Push this folder to a GitHub repository.
2. Netlify → **Add new site → Import an existing project** → pick the repo.
3. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`, Node 22).
4. Deploy. Your live URL appears when the build finishes.

## Structure
```
src/
  App.jsx                 page assembly, preloader hand-off, scroll progress
  data/content.js         ALL copy + photography (swap photos here)
  lib/                    gsap registration, shared easing
  components/
    Preloader, Cursor, Nav, Hero, Maison, Collections,
    Craft (pinned GSAP story), Campaign (parallax), Promise,
    Journal, Newsletter, Footer, Img (lazy + fallback), Reveal (motion primitives)
  index.css               tokens + all styles
```

## Motion system
- **Framer Motion**: preloader, nav, mobile menu, buttons, hover states, text/line reveals, clip-path image reveals, hero mouse parallax.
- **GSAP + ScrollTrigger**: pinned craftsmanship story, campaign parallax, per-image scroll parallax.
- One easing curve everywhere; one animation system per element.
- `prefers-reduced-motion`: no pinning, parallax or looping; content simply appears. All ScrollTriggers are created inside `gsap.matchMedia()` and reverted on unmount.

## Photography
Photos are Unsplash URLs declared in `src/data/content.js`, each with an optional `fallback`.
If one fails to load the site shows its fallback photo, then a dark placeholder — never a broken icon.
To swap a photo, change its `id`; `focus` controls the macro crop used in the craftsmanship section.
