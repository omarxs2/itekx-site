// Builds ten pages in three languages, and sitemap.xml. Arabic lives at /, Hebrew at /he/, English at /en/.
import { mkdirSync, writeFileSync } from 'node:fs';
import { build } from './src/pages.mjs';
import { SITE, LANGS, PAGES, path } from './src/ui.mjs';

const urls = [];
for (const lang of Object.keys(LANGS)) for (const page of PAGES) {
  const dir = `.${path(lang, page)}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}index.html`, build(lang, page));
  urls.push(`<url><loc>${SITE}${path(lang, page)}</loc></url>`);
}
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`built ${urls.length} pages`);
