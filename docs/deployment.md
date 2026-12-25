# Deployment notes

The app is a static Vite build, so it can be hosted on GitHub Pages. The only server-side piece is the optional Supabase project that backs the shared Freedom Wall.

## Build locally

```bash
npm run dev
npm run build
npm run preview
```

`npm run build` outputs the static site to `dist/`. Because the site is served from a GitHub Pages project path, production builds use `/xmas-card-4-aly/` as their `base` (see `vite.config.ts`). `vite preview` serves the production build at `http://127.0.0.1:4173/xmas-card-4-aly/`.

## GitHub Pages deployment

The repository includes `.github/workflows/deploy.yml`, which builds and deploys on every push to `main` (and can be triggered manually from the Actions tab).

One-time setup:

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. This one-time step is required before the first workflow run can deploy.
3. Optional, for the shared Freedom Wall: create a Supabase project and run `supabase/schema.sql` in its SQL editor. Then add repository variables under **Settings → Secrets and variables → Actions → Variables**:
   - `VITE_SUPABASE_URL` — your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` — your Supabase anon/public key

   These are baked into the static bundle at build time. The anon key is meant to be public; never use the `service_role` key here. Without these variables the site still builds and the wall falls back to browser storage.
4. Push to `main` or re-run the workflow after adding the variables. The site is published at `https://<user>.github.io/xmas-card-4-aly/`.

The deploy workflow runs `npm test` before building, so a failing test blocks the publish.

## Static hosting elsewhere

After `npm run build`, deploy `dist/` to any static host (Vercel, Cloudflare Pages, Netlify). If the site is served from a domain root instead of a repository subpath, change the production `base` in `vite.config.ts` to `'/'`.

## Audio

`public/audio/mistletoe.mp3` is committed and published with the site. Vite copies it to `dist/audio/`, so the background song can play on GitHub Pages.

## Private files

Never deploy or commit:

- `reference/`
- `public/reference/`
- `.env`
- any local database or exported notes that you do not intend to make public

The local `.env` is ignored by Git. The reference folder is private and is not part of the published build.
