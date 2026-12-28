import { defineConfig } from 'astro/config';

// SITE_URL og BASE_PATH settes av GitHub Actions ved publisering.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
});
