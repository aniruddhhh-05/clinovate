// sitemap.xml built from the pages in src/pages (404 and the noindex login and thank-you pages excluded). Needs the live domain (SITE_URL) for absolute URLs;
// without it the sitemap is empty and robots.txt doesn't advertise it.
const pages = Object.keys(import.meta.glob('./*.astro'))
  .map((f) => f.replace('./', '').replace('.astro', ''))
  .filter((name) => !['404', 'login', 'thank-you'].includes(name))
  .map((name) => (name === 'index' ? '/' : `/${name}`));

export function GET({ site }) {
  const urls = site ? pages.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n') : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
