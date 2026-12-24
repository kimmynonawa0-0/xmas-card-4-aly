# Kimchi’s Christmas Notebook

An interactive, hand-drawn-style Christmas notebook card built with React, Vite, TypeScript, Motion, and CSS 3D transforms.

## Local preview

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

The project is intentionally local-first. Nothing is published or deployed until you explicitly approve it.

## What it does

- Shows a closed Christmas notebook cover.
- Opens like the physical card when you click the cover or drag the lower-left corner.
- Reveals the inside spread with the ornament garland, layered tree, and letter.
- Lets you edit the card text inline and save it in this browser.
- Turns the letter page to a dedicated Freedom Wall page.
- Shows the Freedom Wall as a shared, one-way vertical feed with the writer’s name and date.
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

For the local preview, the app copies the three reference photos into `public/reference/`. That folder is also excluded by `.gitignore`, so the exact card design is visible locally and in `dist/`, but the images are never committed.

The real `.env` file is also ignored. Only `.env.example` is committed. `REFERENCE_DIR=reference` is a local-only convenience for future tooling; the app itself does not read or bundle the reference assets.

## Freedom Wall storage

The Freedom Wall is a shared, one-way vertical feed on its own notebook page. Each message shows the writer's name and the date it was posted.

This first version stores Freedom Wall messages in the browser’s `localStorage` when no backend is configured. That means:

- Notes survive page reloads on the same device.
- Notes are not shared between different visitors.

For a real shared wall, follow `docs/shared-wall.md` and add Supabase credentials to your local `.env`.

## Deployment

Run:

```bash
npm run build
```

Then deploy the generated `dist/` folder to any static host. See `docs/deployment.md` for notes about hosting and about when a backend is required.

## Design notes

The cute sketchbook pass is documented in `docs/design.md`. It adds a warm desk scene, hand-drawn controls, paper-style Freedom Wall notes, and subtle paper-bend motion while keeping the physical reference card as the main artwork.
