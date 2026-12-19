// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';

// A Clinovate dashboard is kept on the dev branch only (see src/data/dashboard.js): the folder rule below applies only
// when its files are here. There is none yet.
const dashboard = existsSync('./public/clinovate/dashboard/index.html');

export default defineConfig({
  // Live domain. Used for canonical links, Open Graph URLs/images, robots.txt and sitemap.xml.
  // A preview deploy can override it with SITE_URL (in .env or the host's environment).
  site: process.env.SITE_URL || 'https://clinovate.tech',
  // The dashboard is plain files in public/clinovate/dashboard. Vercel serves its folder address from index.html; the dev
  // server doesn't, so this does the same there.
  vite: { plugins: dashboard ? [{ name: 'clinovate-dashboard-index', configureServer(server) {
    server.middlewares.use((req, _res, next) => { if (req.url) req.url = req.url.replace(/^\/clinovate\/dashboard\/?(?=\?|$)/, '/clinovate/dashboard/index.html'); next(); });
  } }] : [] },
});
