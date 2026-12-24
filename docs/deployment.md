# Deployment notes

This project is currently a local-first static app. You can preview it with:

```bash
npm run dev
```

and build it with:

```bash
npm run build
```

## Static hosting

After `npm run build`, deploy the `dist/` directory to any static host, for example:

- Vercel
- Cloudflare Pages
- Netlify
- GitHub Pages, if you choose to publish the code publicly

No server runtime is required for the current version.

## Before you publish

1. Confirm the design in the local preview.
2. Confirm the opening animation feels right.
3. Decide whether the Freedom Wall should be:
   - private to each visitor’s browser, or
   - one shared public wall that everyone sees.

The current build uses browser storage only. If you want a shared wall, add a backend before publishing; otherwise notes will not be visible to other visitors.

## Private files

Never deploy or commit:

- `reference/`
- `public/reference/`
- `public/audio/`
- `.env`
- any local database or exported notes that you do not intend to make public

The local preview and `dist/` build use the private photos in `public/reference/` to match the physical card exactly. Those images are intentionally ignored by Git. If you later want to publish the app, either supply the images through your host’s private storage or replace them with committed artwork that you are allowed to publish.

The background song in `public/audio/` is extracted from the private reference video, so it follows the same rule: Git ignores it, and the deployed site only plays music if the file is supplied locally or through your host’s private storage.
