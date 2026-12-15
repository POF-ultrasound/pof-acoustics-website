// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE_PATH are set in CI (see .github/workflows/);
// PR previews are served under /pr-preview/pr-<n>/.
export default defineConfig({
  site: process.env.SITE ?? 'https://pof-acoustics.tnw.utwente.nl',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: {
    // Photos are processed at build time; no remote images are fetched.
    remotePatterns: [],
  },
  devToolbar: { enabled: false },
});
