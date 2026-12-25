# Kimchi’s Christmas Notebook

An interactive, hand-drawn-style Christmas notebook card built with React, Vite, TypeScript, Motion, and CSS 3D transforms. It is deployed as a static site on GitHub Pages with an optional Supabase backend for the shared Freedom Wall.

## Local preview

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## What it does

- Shows a closed Christmas notebook cover.
- Opens like the physical card when you click the cover or drag the lower-left corner.
- Reveals the inside spread with the ornament garland, layered tree, and letter.
- Turns the letter page to a dedicated Freedom Wall page.
- Shows the Freedom Wall as a shared, one-way vertical feed with the writer’s name and date when Supabase is configured (browser-only fallback otherwise).
- Shows a pixel-art Christmas crew (Santa, reindeer, snowman, tree, gifts, and more) dancing around the notebook as soon as the page opens, and tries to start the background song right away (retrying on the first tap, click, or key press when the browser blocks autoplay).
- Remembers whether the notebook is open and which page you were on, so reloading the site keeps you where you left off.
- Supports keyboard open/close and reduced-motion preferences.

## Scripts

```bash
npm run dev         # Start the local preview server
npm run build       # Type-check and build the production bundle
npm run preview     # Preview the production build locally
npm run test        # Run the Vitest test suite
npm run typecheck   # Run TypeScript without emitting files
```

## Private reference material

The `reference/` folder is private and is excluded by `.gitignore`. Never commit it, publish it, or copy its raw files into `src/`.

The real `.env` file is also ignored. Only `.env.example` is committed. `REFERENCE_DIR=reference` is a local-only convenience for future tooling; the app itself does not read or bundle the reference assets.

## Freedom Wall storage

The Freedom Wall is a shared, one-way vertical feed on its own notebook page. Each message shows the writer's name and the date it was posted.

- **With Supabase configured:** messages are stored in `public.wall_notes` and visible to every visitor, on any device.
- **Without Supabase:** messages are saved in the browser’s `localStorage` and only visible on that device.

See `docs/shared-wall.md` for Supabase setup and the two `VITE_SUPABASE_*` variables.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which tests, builds, and publishes the site to GitHub Pages. The background song in `public/audio/mistletoe.mp3` is committed and included in the deployed build.

See `docs/deployment.md` for the one-time Pages and Supabase variable setup.

## Design notes

The cute sketchbook pass is documented in `docs/design.md`. It adds a warm desk scene, hand-drawn controls, paper-style Freedom Wall notes, and subtle paper-bend motion while keeping the physical reference card as the main artwork.
