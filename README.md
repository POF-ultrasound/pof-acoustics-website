# POF Acoustics website

Source of the public website of the ultrasound & acoustics team in the [Physics of Fluids group](https://pof.tnw.utwente.nl), University of Twente.

- **Live (temporary address):** https://pof-ultrasound.github.io/pof-acoustics-website/
- **Final address:** pof-acoustics.utwente.nl (requested, not live yet; see [Using a custom domain](#using-a-custom-domain-eg-pof-acousticsutwentenl))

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
- `.github/workflows/deploy.yml` builds `main` and publishes it to the `gh-pages` branch, which is served by GitHub Pages. Each run also attaches `site-for-ut-portal`, a build for the domain root that can be uploaded by hand if the UT domain cannot point to GitHub.
- `.github/workflows/preview.yml` publishes each pull request under `pr-preview/pr-<n>/` and removes it when the PR closes.
- `scripts/make-proteus-thumb.mjs` regenerates the PROTEUS card image. Run it with `node`.

## Using a custom domain (e.g. pof-acoustics.utwente.nl)

1. **DNS:** at the domain's DNS provider (for `*.utwente.nl`: ask UT ICT), create a CNAME record from the domain to `pof-ultrasound.github.io`.
2. **Repository variable:** in Settings → Secrets and variables → Actions → Variables, add `CUSTOM_DOMAIN` with the bare domain, e.g. `pof-acoustics.utwente.nl` (no `https://`, no trailing slash).
3. **Deploy:** run the Deploy workflow (Actions → Deploy → Run workflow) or merge anything into `main`. The build then targets the domain root and writes the `CNAME` file GitHub Pages needs; PR previews move to `https://<domain>/pr-preview/pr-<n>/`.
4. **HTTPS:** in Settings → Pages, check that the custom domain shows as verified, then tick "Enforce HTTPS" (the certificate can take up to an hour after DNS propagates).

To go back to the github.io address, delete the `CUSTOM_DOMAIN` variable and redeploy. Don't add `public/CNAME` by hand: the workflow handles it, and a stale file would redirect the site to a domain that may not resolve.

## Licence

Code: MIT. Text: CC BY 4.0. Photos and logos: all rights reserved. See [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
