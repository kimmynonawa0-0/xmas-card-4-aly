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
- Reveals the inside spread with the ornament garland, layered tree, letter, and Freedom Wall.
- Lets you edit the card text inline and save it in this browser.
- Opens the Freedom Wall after pressing the wall button, then stores notes in this browser.
- Supports keyboard open/close, Escape to close the wall dialog, and reduced-motion preferences.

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

This first version stores Freedom Wall notes in the browser’s `localStorage`. That means:

- Notes survive page reloads on the same device.
- Notes are not shared between different visitors.
- If you later want one public, shared wall, the project will need a backend before publishing.

## Deployment

Run:

```bash
npm run build
```

Then deploy the generated `dist/` folder to any static host. See `docs/deployment.md` for notes about hosting and about when a backend is required.

## Design notes

The cute sketchbook pass is documented in `docs/design.md`. It adds a warm desk scene, hand-drawn controls, paper-style Freedom Wall notes, and subtle paper-bend motion while keeping the physical reference card as the main artwork.
