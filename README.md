# BUP website

Vite, React and TypeScript site for BUP, the Builders Utility Program — a web app that
renders Minecraft builds. Dark theme with a pixel block headline, a features showcase, a get-started
section, a pricing section and legal pages.

## Run

Needs Node.js 20 or newer.

```
npm install
npm run dev
```

The dev server listens on port 5173 by default. For production use `npm run build`; the finished
site is the `dist` folder. Routes are handled in the browser, so the host must send unknown paths
to index.html — the build writes a `404.html` copy so GitHub Pages does this automatically.

## Edit content

Everything you will want to change sits in `src/content`.

- settings.json — name, site address (`url`), tagline, description, contact links, and the
  `app` block (its `path` on this site and the short note under the button)
- home.json — the hero text and the closing call to action
- features.json — the "what it does" cards (icon, title, text)
- launch.json — the get-started heading, requirements and note
- pricing.json — the pricing heading and every plan (name, price, features, button, optional link)
- legal.json — the legal tabs; legal/*.md holds the privacy, terms and EULA text

The logo files are in `public` (logo.svg, favicon, icons). App screenshots are in `public/shots`.

## The app itself

`public/app` holds the built BUP web app, served at `/app/`. Do not edit it here: it is replaced by
`npm run deploy` in the private `bup-app` repo.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to
`main`. In the repo: Settings → Pages → Build and deployment → Source = **GitHub Actions**.

For a custom domain, set it in Settings → Pages (that creates the CNAME and provisions HTTPS), and
set `url` in settings.json to the same address before building, so the SEO files use it. The site
is built for the domain root (`/`).

## Notes

- `npm run build` first runs tools/seo.mjs, which writes sitemap.xml, robots.txt, llms.txt,
  llms-full.txt and the meta tags in index.html from the content above, then copies index.html to
  404.html. Set `url` in settings.json to your real address first.
- Prices, the Discord link and the legal pages are drafts. Replace them and have the legal text
  reviewed before launch.
- The palette block textures in public/bp come from blockpalettes.com and belong to Mojang Studios.
  The credits page lists them.
- The live browser renderer was removed at the client's request. Its code is kept locally in
  removed-render and is git-ignored, not built.
