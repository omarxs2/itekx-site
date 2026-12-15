// Builds ten pages in three languages, and sitemap.xml. Arabic lives at /, Hebrew at /he/, English at /en/.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from './src/pages.mjs';
import { SITE, LANGS, PAGES, path } from './src/ui.mjs';

// scene.css is loaded on every page, so a class name of the scene must not be used by the pages themselves.
// Once ".pt" was, and the text of the seven services fell under their pictures. Shared on purpose: the names below.
const shared = new Set(['in', 'live', 'bar', 'after', 'band', 'bs', 'mini', 'o-chat', 'o-sys', 'pst', 'tile', 'top', 'log', 'a', 'q', 'bt', 'on', 'msg', 'desk', 'two', 'side']);
const used = new Set([...(readFileSync('src/pages.mjs', 'utf8') + readFileSync('src/ui.mjs', 'utf8')).matchAll(/class="([^"$]*)/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean));
const clash = new Set([...readFileSync('assets/scene.css', 'utf8').replace(/\/\*.*?\*\//gs, '').matchAll(/\.([a-z][\w-]*)(?=[^{}]*\{)/gi)].map((m) => m[1]).filter((c) => used.has(c) && !shared.has(c)));
if (clash.size) throw new Error(`scene.css styles a class that the pages use too: ${[...clash].join(', ')}`);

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
