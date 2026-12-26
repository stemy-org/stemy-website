# STEMY website

React + Vite + GSAP (ScrollTrigger) rebuild of stemy.org.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

## Where things live
- `src/data.js` – all content: stats, programs, leadership, members, sponsors, links. Edit here to update the site.
- `src/lib/gsap.js` – shared scroll effects driven by `data-split`, `data-reveal`, `data-stagger`, `data-parallax`, `data-spin`, `data-count`.
- `src/components/InkFilm.jsx` – the homepage opening: a pinned, scroll-scrubbed film in five hand-inked SVG panels.
- `src/components/Ink.jsx` – shared ink pieces: SVG textures (`InkDefs`), manga speed lines, inked photos, program "issue" covers.
- `src/pages/Home.jsx` – the film, then mission word reveal, horizontal comic-strip story, program covers, current event, join CTA.
- `preview.html` – the whole site in one file (no install). Keep it in sync when you change `src/`.

## Look: "Ink edition"
Paper, black ink, halftone dots and hatching, with STEMY green as the one bold accent. Real photos are shown inked (grayscale + halftone) and their colour comes back on hover. Pages open like comic covers; sections are panels, narration boxes and speech bubbles.

## Structure changes from the old site
- **Fellows → Members.** `/members` now holds the leadership team, every member, and the "Become a member" application section. Old `/fellows` and `/fellows-team` URLs redirect there.
- Removed outdated content (2023 journal submissions, 2022–23 mentorship forms, "kits available fall 2021", last-year workshop plans, the old Women's History Month page).
- Photos and journal PDFs come from the old Wix site until they are saved into `src/assets/` (see below). Saved copies are used automatically.

## Publishing (GitHub Pages)
- `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. It copies `index.html` to `404.html` so links like `/members` work.
- `public/CNAME` tells GitHub Pages the site lives at `stemy.org`.
- **Before pointing stemy.org away from Wix**, run **Actions → "Save photos from Wix" → Run workflow** once. It copies every photo and PDF into `src/assets/`, commits them and republishes.
- `public/_redirects` is only for Netlify and is ignored by GitHub Pages.
