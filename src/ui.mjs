// Shared pieces: text picker, links, logo, page frame.
import { services } from './services.mjs';
import { sectors } from './sectors.mjs';
import { looks, type, common } from './looks.mjs';

export const SITE = 'https://itekx.co';
export const PHONE = '972522962373';
export const MAIL = 'omar.soliman306@gmail.com';
export const LANGS = { ar: 'عربي', he: 'עברית', en: 'English' };
export const PAGES = ['', 'web', 'apps', 'systems', 'ai', 'automation', 'design', 'video', 'sectors', 'work'];

// The logo, redrawn from the brand files: two pink pieces and the word.
export const LEFT = 'M79 92L209 92L80 225.3L219 405L88 405L0 295L0 169Z', RIGHT = 'M223.5 0L352.5 0L430 115L430 278L347.5 405L219 405L365 200Z';
const WORD = 'M501.1 302.6L501.1 111.5L545.3 111.5L545.3 302.6ZM648.5 304.8Q622.6 304.8 608.1 291.4Q593.6 278.3 593.6 252.1L593.6 123.2L636.2 123.2L636.2 251.5Q636.2 260.8 641.1 265.7Q646.1 270.9 654.5 270.9Q664.6 270.9 671.7 265.5L683.2 295.5Q676.6 300.1 667.6 302.3Q658.3 304.8 648.5 304.8ZM571 188.5L571 155.7L672.8 155.7L672.8 188.5ZM775.9 304.8Q750.8 304.8 732 295Q712.9 285.1 702.5 267.9Q692.1 251 692.1 229.2Q692.1 207.1 702.5 189.9Q712.6 172.9 730.4 163.1Q748.1 153.5 770.5 153.5Q792.1 153.5 809.5 162.6Q826.7 171.8 836.8 188.8Q846.9 206 846.9 229.7Q846.9 232.2 846.7 235.2Q846.4 238.4 846.1 241.2L726.8 241.2L726.8 216.3L823.7 216.3L807.3 223.7Q807.3 212.2 802.7 203.8Q798.1 195.3 789.9 190.4Q781.7 185.8 770.8 185.8Q759.8 185.8 751.6 190.4Q743.2 195.3 738.5 203.8Q733.9 212.5 733.9 224.2L733.9 230.8Q733.9 242.8 739.4 251.8Q744.6 261.1 754.4 265.7Q763.9 270.7 777 270.7Q788.8 270.7 797.8 267.1Q806.5 263.6 813.9 256.5L836.6 281Q826.5 292.5 811.2 298.5Q795.9 304.8 775.9 304.8ZM910.3 272.6L911.4 220.7L979.9 155.7L1030.7 155.7L964.9 222.6L942.8 240.6ZM875.1 302.6L875.1 100L917.6 100L917.6 302.6ZM984.5 302.6L934.8 240.9L961.6 207.9L1036.1 302.6ZM1031.3 302.6L1097.1 216.3L1096.3 239.8L1033.2 155.7L1081 155.7L1120.8 210.6L1102.8 211.1L1144 155.7L1189.4 155.7L1126 239L1126 216.1L1191.5 302.6L1143.2 302.6L1101.5 244.2L1119.2 246.6L1077.7 302.6Z';

export const path = (lang, page = '') => `/${lang === 'ar' ? '' : `${lang}/`}${page ? `${page}/` : ''}`;
// A list of exactly three strings is one text in three languages; anything else is walked through.
const isText = (v) => Array.isArray(v) && v.length === 3 && v.every((x) => typeof x === 'string');
export const local = (v, i) => isText(v) ? v[i] : Array.isArray(v) ? v.map((x) => local(x, i)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, local(x, i)])) : v;

export function kit(lang) {
  const i = ['ar', 'he', 'en'].indexOf(lang);
  const t = (...v) => (v.length === 1 ? v[0] : v)[i];
  const ltr = (s) => `<bdi dir="ltr">${s}</bdi>`;
  const ext = 'target="_blank" rel="noopener"';
  const img = (name, w, h, alt = '', lazy = true) => `<img src="/img/${name}.webp" width="${w}" height="${h}" alt="${alt}"${lazy ? ' loading="lazy"' : ''}>`;
  const out = '<svg class="out" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  const logo = `<svg class="logo" viewBox="0 0 1192 405" role="img" aria-label="Itekx"><path class="m" d="${LEFT}${RIGHT}"/><path d="${WORD}"/></svg>`;
  const href = (page) => path(lang, page);
  const name = (id) => t(services.find((s) => s.id === id).name);
  const secs = sectors.map((s) => {
    const o = local(s, i);
    o.k = { ...local(looks[s.id], i), font: type[s.id][i] };
    o.sys[1] = o.sys[1].map((r) => r.length === 3 ? [r[0] + r[1], r[2]] : r);
    return o;
  });
  const u = local(common, i);
  return { u, i, lang, t, ltr, ext, img, out, logo, href, name, secs };
}

export function frame(k, { page, title, desc, body, data }) {
  const { lang, t, logo, href, name, secs } = k;
  const full = page ? `${title} | Itekx` : title;
  const langs = Object.entries(LANGS).filter(([l]) => l !== lang)
    .map(([l, n]) => `<a class="lang" href="${path(l, page)}" lang="${l}" hreflang="${l}">${n}</a>`).join('');
  const at = (p) => p === page ? ' aria-current="page"' : '';
  const servicesWord = t('الخدمات', 'שירותים', 'Services'), sectorsWord = t('القطاعات', 'תחומים', 'Sectors'), workWord = t('أعمالنا', 'עבודות', 'Work');
  const how = t('كيف بنشتغل', 'איך עובדים', 'How we work'), talk = t('احكي معنا', 'דברו איתנו', 'Talk to us');
  const list = services.map((s) => `<li><a href="${href(s.id)}"${at(s.id)}><b>${t(s.name)}</b><span>${t(s.lead)}</span></a></li>`).join('');
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${lang === 'en' ? 'ltr' : 'rtl'}">
<head>
<meta charset="utf-8">
<title>${full}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}${href(page)}">
${Object.keys(LANGS).map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${path(l, page)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}${path('ar', page)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${href(page)}">
<meta property="og:title" content="${full}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${SITE}/img/share-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#07040b">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${{ ar: 'IBM+Plex+Sans+Arabic', he: 'IBM+Plex+Sans+Hebrew', en: 'IBM+Plex+Sans' }[lang]}:wght@400;500;600;700&family=Montserrat:wght@600;700&display=swap">
<link rel="stylesheet" href="/assets/style.css">
<link rel="stylesheet" href="/assets/scene.css">
<script>document.documentElement.classList.add('js')</script>
${page ? '' : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Itekx', url: `${SITE}/`, logo: `${SITE}/img/logo.svg`, image: `${SITE}/img/share-${lang}.jpg`, telephone: `+${PHONE}`, email: MAIL, areaServed: 'IL', availableLanguage: ['ar', 'he', 'en'], founder: { '@type': 'Person', name: 'Omar Suleiman' } })}</script>\n`}</head>
<body data-page="${page || 'home'}">
<a class="skip" href="#main">${t('تخطّي إلى المحتوى', 'דילוג לתוכן', 'Skip to content')}</a>
<div class="nav"><a class="home" href="${page ? href('') : '#top'}" aria-label="Itekx">${logo}</a>
  <nav aria-label="${t('التنقل', 'ניווט', 'Main')}"><button type="button" popovertarget="menu" class="more">${servicesWord}</button><a href="${href('sectors')}"${at('sectors')}>${sectorsWord}</a><a href="${href('work')}"${at('work')}>${workWord}</a><a href="${href('')}#how">${how}</a></nav>
  <span class="langs">${langs}</span><a class="btn" href="#contact">${talk}</a>
  <button type="button" popovertarget="menu" class="burger" aria-label="${t('القائمة', 'תפריט', 'Menu')}"><i></i><i></i></button></div>
<div id="menu" popover><div class="in"><ul class="ms">${list}</ul>
  <div class="m2"><p><a href="${href('sectors')}"${at('sectors')}>${sectorsWord}</a></p><ul>${secs.map((s) => `<li><a href="${href('sectors')}#${s.id}">${s.name}</a></li>`).join('')}</ul>
  <p><a href="${href('work')}"${at('work')}>${workWord}</a></p><p><a href="${href('')}#how">${how}</a></p><p class="ml">${langs}</p></div></div></div>

<main id="main">
${body}
</main>

<div class="cart" id="cart" hidden><p><b></b> <span>${t('بطلبك', 'בבקשה שלכם', 'in your request')}</span></p><button type="button" class="clear">${t('مسح', 'ניקוי', 'Clear')}</button><a class="btn" href="#contact">${t('كمّل الطلب', 'המשך לבקשה', 'Finish the request')}</a></div>

<footer><div class="in"><div>${logo}<p>${t('مواقع، تطبيقات، أنظمة، ذكاء اصطناعي، أوتوميشن، تصميم وفيديو.', 'אתרים, אפליקציות, מערכות, AI, אוטומציות, עיצוב ווידאו.', 'Websites, apps, systems, AI, automations, design and video.')}</p><p>${langs}</p></div>
  <ul>${services.map((s) => `<li><a href="${href(s.id)}">${name(s.id)}</a></li>`).join('')}</ul>
  <ul class="fs">${secs.map((s) => `<li><a href="${href('sectors')}#${s.id}">${s.name}</a></li>`).join('')}</ul>
  <ul><li><a href="${href('work')}">${workWord}</a></li><li><a href="${href('')}#how">${how}</a></li><li><a href="https://wa.me/${PHONE}" target="_blank" rel="noopener">${t('واتساب', 'וואטסאפ', 'WhatsApp')}</a></li><li><a href="mailto:${MAIL}">${t('إيميل', 'מייל', 'Email')}</a></li></ul></div></footer>

<dialog id="film"><button type="button" class="close" aria-label="${t('إغلاق', 'סגירה', 'Close')}">✕</button><video controls playsinline width="540" height="960"></video></dialog>
${data ? `<script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n` : ''}<script type="module" src="/assets/app.js"></script>
</body>
</html>
`;
}
