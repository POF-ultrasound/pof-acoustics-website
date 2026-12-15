# POF Acoustics website

Source of the public website of the ultrasound & acoustics team in the [Physics of Fluids group](https://pof.tnw.utwente.nl), University of Twente.

- **Live:** https://pof-acoustics.tnw.utwente.nl (hosted on the UT Plesk server; see [Hosting](#hosting))

## I want to…

| Task | Where |
|---|---|
| Add news, a person, a paper, a tool or a position | [CONTRIBUTING.md](CONTRIBUTING.md): copy a template, open a pull request |
| Change colours, fonts or the background | `src/styles/theme.css` and `src/site.config.ts` |
| Change the title, email or address | `src/site.config.ts` |
| Understand the design decisions | [docs/website-spec.md](docs/website-spec.md) |

## How changes go live

1. Make a branch, edit Markdown/YAML in `src/content/`, and open a pull request.
2. A bot comments a **preview link** on the PR (`…/pr-preview/pr-<n>/`). Check your change there.
3. One teammate approves, then you merge. `main` cannot be pushed to directly.
4. The site redeploys automatically within a couple of minutes. It also rebuilds every Monday, so expired positions disappear.

## Viewing the site on your computer

Requires [Node.js](https://nodejs.org) 24 (or 22.23.4+) (macOS: `brew install node`).

```bash
npm install        # once, or after package.json changes
npm run dev        # live preview at http://localhost:4321, refreshes as you edit
```

To check the exact production build instead:

```bash
npm run build && npm run preview
```

## How it works

- Static site built with [Astro](https://astro.build). There are no external requests, cookies or analytics, and fonts are self-hosted.
- `.github/workflows/deploy.yml` builds `main` and publishes it to the `gh-pages` branch, which the UT Plesk server deploys.
- `.github/workflows/preview.yml` publishes each pull request under `pr-preview/pr-<n>/` and removes it when the PR closes.
- `scripts/make-proteus-thumb.mjs` regenerates the PROTEUS card image. Run it with `node`.

## Hosting

The site is served from the UT Plesk server at https://pof-acoustics.tnw.utwente.nl.

- **Build:** the repository variable `CUSTOM_DOMAIN` (Settings → Secrets and variables → Actions → Variables) is set to `pof-acoustics.tnw.utwente.nl`. Builds then target the domain root, and PR previews land at `https://pof-acoustics.tnw.utwente.nl/pr-preview/pr-<n>/`.
- **Plesk:** in Websites & Domains → Git, the repository deploys the **`gh-pages`** branch (not `main`, which is only source code) to `httpdocs`, in automatic mode.
- **Webhook:** the Plesk webhook URL (shown in the Plesk Git settings) is registered under GitHub Settings → Webhooks for push events. Every push to `gh-pages` then redeploys the site within a minute.
- `public/.htaccess` serves the site's own 404 page and disables directory listings.

If the site stops updating, check that the Deploy workflow succeeded, then click **Pull updates** in Plesk. If old files linger, empty `httpdocs` and deploy again: Plesk adds and overwrites files but does not delete them.

## Licence

Code: MIT. Text: CC BY 4.0. Photos and logos: all rights reserved. See [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
