My personal Portfolio Website

## Build

```bash
npm install
npm run build
```

The site is a fully static export. `next build` writes the files to `out/`.

## Deploy to Cloudflare Pages

Git integration:

- Build command: `npm run build`
- Build output directory: `out`
- Node version: 22 (set in `.node-version`)

Direct upload with Wrangler:

```bash
npm run deploy
```

Response headers and cache rules are in `public/_headers`. Cloudflare Pages copies them to `out/_headers` during the build.
