// Draws one business (a sector + a name) as a site, an app, a bot, a system, an automation, a post and a reel.
// Each sector has its own site and its own app; the content and the colours come from src/looks.mjs as S.k.
// Used twice: by the build for the first paint, and in the browser when the visitor types.
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const initial = (s) => [...s.trim().replace(/^ال(?=\S)/, '')][0] || '';

// One sign per sector, drawn in two colours: the text colour and --g (the ground behind it).
const st = (d, w = 7, c = 'currentColor') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cut = 'var(--g,#fff)';
const signs = {
  food: `<path d="M8 48h84c0 20-12 34-26 38v6H34v-6C20 82 8 68 8 48Z"/>${st('M33 38c-6-8 6-13 0-24M50 38c-6-8 6-13 0-24M67 38c-6-8 6-13 0-24', 6)}`,
  shops: `<path d="M17 34h66l7 58H10Z"/>${st('M34 48V30a16 16 0 0 1 32 0v4', 7)}${st('M34 48v-3M66 48v-3', 7, cut)}`,
  clinics: `<path d="M50 90C18 68 6 50 6 34 6 19 18 10 29 10c9 0 17 5 21 13 4-8 12-13 21-13 11 0 23 9 23 24 0 16-12 34-44 56Z"/>${st('M18 47h17l8-15 12 30 8-15h19', 6, cut)}`,
  beauty: `${st('M35 63 73 10M65 63 27 10', 9)}${st('M26 66a13 13 0 1 0 .1 0ZM74 66a13 13 0 1 0 .1 0Z', 7)}<circle cx="50" cy="42" r="3.4" fill="${cut}"/>`,
  garages: `<path d="M4 66V52c0-5 3-8 8-9l13-4 12-15c3-4 7-6 12-6h18c6 0 10 2 13 7l8 14 4 2c4 1 6 4 6 8v17Z"/><path fill="${cut}" d="M37 39l8-10c2-2 3-3 6-3h4v13ZM62 26h5c4 0 5 1 7 4l5 9H62Z"/><circle cx="27" cy="68" r="14" fill="${cut}"/><circle cx="74" cy="68" r="14" fill="${cut}"/><circle cx="27" cy="68" r="9"/><circle cx="74" cy="68" r="9"/>`,
  building: `<path d="M24 92V18h9v74ZM6 18h86v8H6ZM10 86h38v7H10ZM60 48h28v21H60Z"/>${st('M28 5 10 19M29 5l57 14M29 4v14M74 26v21', 4)}`,
  offices: `<path d="M6 26a7 7 0 0 1 7-7h24l10 11h40a7 7 0 0 1 7 7v44a7 7 0 0 1-7 7H13a7 7 0 0 1-7-7Z"/>${st('m34 59 12 12 22-25', 8, cut)}`,
  learning: `<path d="M50 16 2 38l48 22 48-22ZM21 54v19c14 15 44 15 58 0V54L50 67Z"/>${st('M91 42v30', 6)}`,
  events: `${st('M36 42a24 24 0 1 0 .1 0ZM64 42a24 24 0 1 0 .1 0Z', 7)}<path d="m22 18 8-10h13l8 10-14 18Z"/>`,
  community: `<circle cx="50" cy="27" r="14"/><path d="M25 88c0-24 10-40 25-40s25 16 25 40ZM3 82c0-17 6-29 16-29 4 0 7 2 9 5-6 7-9 15-9 24ZM97 82c0-17-6-29-16-29-4 0-7 2-9 5 6 7 9 15 9 24Z"/><circle cx="18" cy="40" r="10"/><circle cx="82" cy="40" r="10"/>`,
};
export const sign = (S) => `<svg class="sign" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${signs[S.id]}</svg>`;

// ---------- shared pieces ----------
let U = {};
export const words = (u) => { U = u; };
export const vars = (S) => { const { bg, ink, acc, on, s2, two, sys: cs } = S.k.pal; return `--c:${S.c};--cs:${cs};--kb:${bg};--ki:${ink};--ka:${acc};--ko:${on};--ks:${s2};--k2:${two || acc};--df:'${S.k.font[0]}';--dw:${S.k.font[1]}`; };
const fit = (n) => `--len:${Math.max(6, [...n].length)}`;

const icons = {
  bag: 'M6 8h12l1 12H5ZM9 8V6.5a3 3 0 0 1 6 0V8', print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7Z', truck: 'M3 6h11v10H3ZM14 10h4l3 3v3h-7M7 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  chat: 'M4 5h16v11H10l-5 4v-4H4Z', box: 'm4 8 8-4 8 4v8l-8 4-8-4ZM4 8l8 4 8-4M12 12v8', file: 'M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6', bell: 'M6 17v-6a6 6 0 0 1 12 0v6l2 1H4ZM10 21h4',
  mail: 'M3 6h18v12H3ZM3 7l9 7 9-7', cal: 'M4 6h16v14H4ZM4 10h16M8 3v4M16 3v4', check: 'm5 12 5 5L20 7', users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 19c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 5',
  user: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-5 4-7 8-7s8 2 8 7', wrench: 'M15 6.500 19 3a5 5 0 0 1-6 7L6 20l-3-3 10-7a5 5 0 0 1 6-6', camera: 'M4 8h4l2-3h4l2 3h4v11H4ZM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  spark: 'm11 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM19 3v4M17 5h4', card: 'M3 6h18v12H3ZM3 10h18M7 15h4', qr: 'M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h2v2h-2ZM18 18h2v2h-2Z', heart: 'M12 20C5 15 3 12 3 8.500 3 6 5 4 7.500 4 9.500 4 11 5 12 7c1-2 2.500-3 4.500-3C19 4 21 6 21 8.500c0 3.500-2 6.500-9 11.500Z',
  home: 'm4 11 8-7 8 7v9h-5v-6H9v6H4Z', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l5 5', send: 'M4 12 20 4l-4 16-5-6ZM11 14l9-10', save: 'M6 3h12v18l-6-5-6 5Z', pin: 'M12 21c-5-6-7-8-7-12a7 7 0 0 1 14 0c0 4-2 6-7 12ZM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
  phone: 'M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4c-9 2-17-6-15-15Z', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2', plus: 'M12 5v14M5 12h14', play: 'M8 5v14l11-7Z', mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3ZM6 12a6 6 0 0 0 12 0M12 18v3',
  chart: 'M4 20V10M10 20V4M16 20v-8M21 20H3', gear: 'M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M18.400 5.600l-2 2M7.600 16.400l-2 2', up: 'M12 16V5M7 9l5-5 5 5M4 20h16', cloud: 'M4 4l16 16M8 18h9a4 4 0 0 0 1-7.900A6 6 0 0 0 9 7M6 10a4 4 0 0 0 0 8',
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`;
const im = (src, cls = '') => `<img class="${cls}" src="/img/s/${src}.webp" alt="" loading="lazy" decoding="async">`;
const ph = (S, k, cls) => im(`${S.id}-${k}`, cls);
const tile = (n) => `<b class="tile" data-i>${esc(initial(n))}</b>`;
const nm = (n) => `<span data-n>${esc(n)}</span>`;
const num = (v) => /[\u0590-\u06ff]/.test(v) ? `<bdi>${v}</bdi>` : `<bdi dir="ltr">${v}</bdi>`;
const dots = '<span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>';
// Anything the visitor can press. `what` is the line that lands in the system.
const go = (what, inner, cls = '', more = '') => `<button type="button" class="${cls}" data-do="${esc(what)}" ${more}>${inner}</button>`;
const prog = (S, cls = '') => `<ol class="prog ${cls}">${S.ui.rows.map((r, i) => `<li class="${i < S.ui.at ? 'done' : i === S.ui.at ? 'now' : ''}">${go(r, r)}</li>`).join('')}</ol>`;
const dayList = (n) => [...Array(n)].map((_, i) => { const d = new Date(Date.now() + (i + 1) * 864e5); return [U.days[d.getDay()], d.getDate()]; });

// ---------- ten sites ----------
const head = (S, n, what) => `<div class="nv"><b class="lg" style="${fit(n)}">${tile(n)}${nm(n)}</b><span class="ln">${S.k.nav.map((x) => `<i>${x}</i>`).join('')}</span>${go(what, S.k.cta, 'ca')}</div>`;
const say = (S, extra = '', kick = '<i></i>') => `<div class="tx"><p class="kk">${kick}${S.k.kick}</p><p class="hd">${S.k.head}</p><p class="sb">${S.k.sub}</p>${extra}</div>`;
const seats = (x) => `<span class="seat"><i style="width:${Math.round(x.s / x.of * 100)}%"></i></span>`;

const sites = {
  food: (S, n) => { const { items, w } = S.k; return `${ph(S, 'h', 'bgi fx')}${head(S, n, items[1].n)}${say(S, `<p class="bt2">${go(items[1].n, S.k.cta, 'ca', 'data-price="65"')}<span>${S.k.nav[2]}</span></p>`)}
    <div class="deck">${items.map((x, i) => go(x.n, `${ph(S, i + 1)}<b>${x.n}</b><small>${x.d}</small><span>${num(`₪${x.p}`)}${ic('plus')}</span>`, 'dsh', `data-price="${x.p}"`)).join('')}
    <div class="crt"><b>${w.cart}</b><ul data-lines><li><span>${items[0].n}</span>${num('₪28')}</li><li><span>${items[1].n}</span>${num('₪65')}</li></ul><p><span>${w.total}</span><bdi dir="ltr" data-total="93">₪93</bdi></p><span class="pay">${w.pay}</span></div></div>`; },
  shops: (S, n) => { const { items, w } = S.k; return `${ph(S, 'h', 'bgi fx')}${head(S, n, items[0].n).replace('</button></div>', ' <em data-count>1</em></button></div>')}${say(S, `<span class="un">${w.see}</span>`, '')}
    <div class="deck">${items.map((x, i) => `<div class="dsh">${ph(S, i + 1)}<div><b>${x.n}</b>${num(`₪${x.p}`)}<p class="sz" dir="ltr">${x.z.split(' ').map((z) => `<i>${z}</i>`).join('')}</p>${go(x.n, w.add, 'ad', 'data-bag')}</div></div>`).join('')}</div>`; },
  clinics: (S, n) => { const { items, w } = S.k, d = dayList(5); return `${head(S, n, `${items[1].n} · 10:15`)}<div class="hero2">${ph(S, 'h', 'fx')}${say(S, '', '<i></i>')}</div>
    <div class="book"><div class="q1"><p>${w.pick}</p>${items.map((x, i) => `<button type="button" class="pk1${i === 1 ? ' on' : ''}" data-opt="${esc(x.n)}">${ph(S, i + 1)}<span><b>${x.n}</b><small>${x.d}</small></span></button>`).join('')}</div>
    <div class="q2"><p>${w.day}</p><div class="dy">${d.map(([a, b], i) => `<button type="button" data-opt="${a} ${b}" class="${i ? '' : 'on'}"><small>${a}</small><b>${b}</b></button>`).join('')}</div><p>${w.hour}</p><div class="hr">${S.ui.rows.map((r, i) => `<button type="button" data-opt="${r}" class="${i === 1 ? 'on' : ''}">${num(r)}</button>`).join('')}</div></div>
    <div class="q3">${ic('cal')}<b data-sum><span>${items[1].n}</span><span>${d[0][0]} ${d[0][1]}</span><span>10:15</span></b>${go(`${items[1].n} · 10:15`, w.ok, 'ca', 'data-book')}</div></div>`; },
  beauty: (S, n) => { const { items, w } = S.k; return `${head(S, n, items[0].n)}<div class="tri"><div class="tx"><p class="kk">${S.k.kick}</p><p class="big2" style="${fit(n)}" data-n>${esc(n)}</p><p class="hd">${S.k.head}</p><p class="sb">${S.k.sub}</p></div>
    <div class="arch">${ph(S, 'p')}<span>${w.free}</span></div>
    <div class="menu2"><p>${w.menu}</p><ul>${items.map((x, i) => `<li>${ph(S, i + 1)}<span><b>${x.n}</b><small>${x.d}</small></span>${num(`₪${x.p}`)}${go(x.n, w.book, 'ln2')}</li>`).join('')}</ul></div></div>`; },
  garages: (S, n) => { const { w } = S.k; return `${ph(S, 'h', 'bgi fx')}${head(S, n, S.ui.rows[0])}${say(S)}
    <div class="trk"><div class="pl8"><span dir="ltr"><i>IL</i>${w.plate}</span><b>${w.car}</b></div>${prog(S)}<div class="st3"><p><small>${w.done}</small><b>${num(w.at)}</b></p><p><small>${w.cost}</small><b>${num(w.sum)}</b></p><p class="pics"><small>${w.pic}</small><span>${[1, 2, 3].map((i) => ph(S, i)).join('')}</span></p></div></div>`; },
  building: (S, n) => { const { w } = S.k; return `<div class="side3">${ph(S, 'h', 'fx')}</div>${head(S, n, S.k.cta)}${say(S, go(S.k.cta, S.k.cta, 'ca'))}
    <div class="prj"><div><small>${w.p}</small><b>${num(w.v)}</b><small>${w.l}</small></div><ol class="prog ph4">${S.ui.rows.map((r, i) => `<li class="${i < S.ui.at ? 'done' : i === S.ui.at ? 'now' : ''}">${go(r, `${i < 3 ? ph(S, i + 1) : ph(S, 'p')}<span>${r}</span>`)}</li>`).join('')}</ol></div>`; },
  offices: (S, n) => { const { w } = S.k; return `${ph(S, 'h', 'bgi fx')}${head(S, n, S.k.cta)}${say(S, `<p class="bt2">${go(S.k.cta, S.k.cta, 'ca')}</p>`, '')}
    <div class="file5"><p class="t"><b>${w.file}</b><em>${w.miss}</em></p><ul>${S.ui.rows.slice(0, 3).map((r, i) => `<li class="${i < 2 ? 'ok' : ''}">${ic(i < 2 ? 'check' : 'clock')}<span>${r}</span>${i < 2 ? `<small>PDF</small>` : ''}</li>`).join('')}</ul>${go(S.ui.rows[2], `${ic('camera')}<span>${w.up}</span>`, 'drop', 'data-file')}<p class="mt">${ic('cal')}${w.meet}</p></div>`; },
  learning: (S, n) => { const { items, w } = S.k; return `${head(S, n, items[2].n)}<div class="blob">${ph(S, 'h', 'fx')}</div>${say(S, '', '<i></i>')}
    <div class="deck">${items.map((x, i) => `<div class="dsh">${ph(S, i + 1)}<div><b>${x.n}</b><small>${x.d}</small>${seats(x)}<p><span><bdi>${x.of - x.s}</bdi> ${w.left}</span>${go(x.n, w.join, 'ca', 'data-seat')}</p></div></div>`).join('')}</div>`; },
  events: (S, n) => { const { w } = S.k, free = [3, 10, 17, 26, 29], taken = [12, 19, 5]; return `${ph(S, 'h', 'bgi')}${head(S, n, `${w.ok}: 26/6`)}${say(S, `<div class="g3">${[1, 2, 3].map((i) => ph(S, i)).join('')}</div>`, '')}
    <div class="cal6"><p><b>${w.month}</b><span><i></i>${w.free}</span></p><div class="mg">${U.days.map((d) => `<small>${U.short[U.days.indexOf(d)]}</small>`).join('')}<u></u><u></u>${[...Array(30)].map((_, i) => free.includes(i + 1) ? `<button type="button" class="${i === 25 ? 'on' : ''}" data-date="${i + 1}/6">${i + 1}</button>` : `<span class="${taken.includes(i + 1) ? 'tk' : ''}">${i + 1}</span>`).join('')}</div>${go('26/6', `${w.ok} · <bdi dir="ltr" data-sum>26/6</bdi>`, 'ca', 'data-book')}</div>`; },
  community: (S, n) => { const { items, w } = S.k; return `${ph(S, 'h', 'bgi fx')}${head(S, n, items[0].n)}${say(S, '', '<i></i>')}
    <div class="goal">${ph(S, '1')}<p><b>${num(w.v)}</b> ${w.goal}</p><span class="seat"><i style="width:68%"></i></span></div>
    <div class="deck">${items.map((x) => `<div class="dsh"><b class="dt">${x.day}<small>${U.feb}</small></b><div><b>${x.n}</b><small>${x.d}</small>${seats(x)}<p><span>${num(`<b data-s>${x.s}</b>/${x.of}`)}</span>${go(x.n, w.join, 'ca', 'data-seat')}</p></div></div>`).join('')}</div>`; },
};
export const site = (S, n) => `<div class="o-site s-${S.id}">${dots}<div class="pg">${sites[S.id](S, n)}</div></div>`;

// ---------- ten apps ----------
const bar5 = (a, b) => `<div class="tb" aria-hidden="true"><i class="on">${ic('home')}</i><i>${ic(a)}</i><i>${ic(b)}</i><i>${ic('user')}</i></div>`;
const ahead = (n, icon = 'bell') => `<div class="ah">${tile(n)}${nm(n)}${ic(icon)}</div>`;
const streets = '<svg class="map" viewBox="0 0 280 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="mp0" d="M0 0h280v200H0Z"/><path class="mp1" d="M-5 20h70v40H-5ZM85 8h60v46H85ZM165-5h60v50h-60ZM-5 82h52v44H-5ZM70 78h66v40H70ZM160 70h44v52h-44ZM226 64h60v50h-60ZM-5 148h80v60H-5ZM98 142h50v60H98ZM172 146h110v60H172Z"/><path class="mp2" d="M150 128c20-6 40 4 60 0v14h-60Z"/><path class="mp3" d="M-5 70 290 56M-5 136 290 126M76-5l-8 210M154-5l4 210M216-5l6 210"/><path class="mp4" d="M30 134l40-2 3-62 82-5 2 64 62-3 3-48"/></svg>';
const apps = {
  food: (S, n) => { const a = S.k.app, it = S.k.items; return `<div class="mapw">${streets}<span class="pn p1">${ic('truck')}</span><span class="pn p2">${ic('home')}</span><p class="eta"><b>${a.eta}</b><small>${a.h}</small></p></div>
    <div class="sheet"><div class="drv">${ic('user')}<p><b>${a.who}</b><small>${a.s}</small></p>${ic('phone')}</div><div class="st4"><i class="on"></i><i class="on"></i><i class="now"></i><i></i></div><ul class="ls">${it.slice(0, 2).map((x, i) => `<li>${ph(S, i + 1)}<b>${x.n}</b>${num(`₪${x.p}`)}</li>`).join('')}<li><b>${S.k.w.total}</b><b class="en">${num('₪93')}</b></li></ul>${go(a.b, a.b, 'ab')}</div>`; },
  shops: (S, n) => { const a = S.k.app, it = S.k.items; return `${ahead(n, 'bag')}<div class="pts"><small>${a.h}</small><b>${num(a.v)}</b><small>${a.s}</small><svg viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true"><path d="${[0, 3, 5, 9, 11, 15, 18, 20, 24, 28, 30, 33, 37, 39, 42, 47, 49, 53, 55, 58, 62, 65, 67, 71, 74, 78, 80, 83, 88, 90, 93, 97, 100, 102, 106, 109, 113, 116].map((x, i) => `M${x} 0h${i % 3 ? 1.5 : 2.4}v22h-${i % 3 ? 1.5 : 2.4}Z`).join('')}"/></svg></div><p class="lb">${a.off}</p><div class="of">${[0, 1].map((i) => `<div>${ph(S, i + 1)}<b>${it[i].n}</b><p>${num(`₪${Math.round(it[i].p * 0.8)}`)}<s>${num(`₪${it[i].p}`)}</s></p><em>−20%</em></div>`).join('')}</div>${go(it[1].n, a.b, 'ab')}`; },
  clinics: (S, n) => { const a = S.k.app, d = dayList(1)[0]; return `${ahead(n)}<p class="hi2">${a.hi}</p><div class="apt"><small>${a.h}</small><div><b class="dt">${d[1]}<small>${d[0]}</small></b><p><b>${num('10:15')}</b><small>${a.d}</small></p></div><div class="tw2">${go(`${a.a} · 10:15`, a.a, 'ab')}<span>${a.b}</span></div></div><p class="lb">${a.f}</p><ul class="rw">${a.r.map(([x, y], i) => `<li>${ic(i ? 'card' : 'file')}<b>${x}</b><em>${y}</em></li>`).join('')}</ul>${ph(S, 3, 'ban')}`; },
  beauty: (S, n) => { const a = S.k.app; return `<div class="tint" style="--t:${a.c[1][1]}">${ph(S, 1)}<i></i>${ahead(n, 'heart')}</div><div class="sheet"><b>${a.h}</b><small>${a.s}</small><div class="sw">${a.c.map(([x, c], i) => `<button type="button" data-tint="${c}" class="${i === 1 ? 'on' : ''}"><i style="background:${c}"></i><small>${x}</small></button>`).join('')}</div>${go(a.b, a.b, 'ab')}</div>`; },
  garages: (S, n) => { const a = S.k.app; return `<div class="car">${ph(S, 'p')}${ahead(n)}<p><b>${a.h}</b><small dir="ltr">${S.k.w.plate}</small></p></div>${prog(S, 'v')}<div class="ok1"><p><small>${a.s}</small><b>${num(a.v)}</b><small>${a.d}</small></p>${go(a.b, a.b, 'ab')}</div>`; },
  building: (S, n) => { const a = S.k.app; return `${ahead(n, 'camera')}<p class="hi2">${a.h}<small>${a.s}</small></p><div class="g4">${[1, 2, 3, 'p'].map((i) => ph(S, i)).join('')}</div><p class="ofl">${ic('cloud')}${a.off}</p><div class="wav">${ic('play')}<i>${[6, 11, 17, 9, 14, 20, 12, 7, 15, 19, 10, 13, 18, 8, 5, 12, 16, 9, 14, 7, 11, 6].map((h) => `<u style="height:${h}px"></u>`).join('')}</i>${num('0:42')}</div>${go(a.b, a.b, 'ab')}`; },
  offices: (S, n) => { const a = S.k.app; return `<div class="scan">${ph(S, 1)}${ahead(n, 'file')}<span class="fr"><i></i><i></i><i></i><i></i></span><u></u></div><div class="sheet"><em>${ic('check')}${a.t}</em><small>${a.s}</small>${go(a.b, a.b, 'ab')}</div>`; },
  learning: (S, n) => { const a = S.k.app; return `${ahead(n)}<p class="hi2">${a.hi}</p><div class="ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="32"/><circle cx="40" cy="40" r="32" pathLength="100" stroke-dasharray="${a.v} 100"/></svg><b>${num(`${a.v}%`)}</b><p>${a.h}<span>${[1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map((x) => `<i class="${x ? 'y' : ''}"></i>`).join('')}</span></p></div><div class="nx">${ph(S, 3)}<p><small>${a.n}</small><b>${a.l}</b></p></div><div class="nx">${ph(S, 1)}<p><small>${a.q}</small><b>${a.q2}</b></p></div><div class="due"><p><small>${a.p}</small><b>${num(a.v2)}</b></p>${go(a.p, a.b, 'ab')}</div>`; },
  events: (S, n) => { const a = S.k.app; return `<div class="inv">${ph(S, 'p')}<div><small>${a.l}</small><p class="cp">${a.to}</p><b>${a.d}</b><b data-n>${esc(n)}</b></div><div class="rs"><p><span>${a.c}</span>${num(a.v)}</p><span class="seat"><i style="width:77%"></i></span><div class="tw2">${go(a.a, a.a, 'ab')}<span>${a.b}</span></div></div></div>`; },
  community: (S, n) => { const a = S.k.app, x = S.k.items[0]; return `${ahead(n)}<div class="idc"><p><small>${a.h}</small><b>${a.who}</b><small>${a.s}</small></p><img src="/assets/qr.svg" alt="" width="96" height="96" loading="lazy"></div><p class="lb">${a.n}</p><div class="nx t">${ph(S, 1)}<p><b>${x.n}</b><small>${x.d}</small></p></div>${go(x.n, a.b, 'ab')}`; },
};
const noTabs = { beauty: 1, offices: 1, events: 1, food: 1 };
export const app = (S, n) => `<div class="o-app a-${S.id}"><div class="stb" aria-hidden="true"><b>9:41</b><i></i><span><u></u><u></u><u></u><em></em></span></div><div class="ap">${apps[S.id](S, n)}</div>${noTabs[S.id] ? '' : bar5('cal', 'chat')}</div>`;

// ---------- the bot ----------
const card = (S) => { const c = S.k.card; const art = c.img ? im(c.img) : c.grid ? `<span class="g4">${[1, 2, 3, 'p'].map((i) => ph(S, i)).join('')}</span>` : c.map ? `<span class="mp">${streets}<span class="pn p2">${ic('pin')}</span></span>` : '';
  return `<div class="cd ${c.mine ? 'q' : 'a'}${c.icon ? ' ev' : ''}">${art}${c.t ? `<p>${c.icon ? ic(c.icon) : ''}<b>${c.t}</b><small>${c.s}</small></p>` : ''}${c.b ? `<span>${c.b}</span>` : ''}</div>`; };
export const chat = (S, n) => `<div class="o-chat"><div class="top">${tile(n)}<p>${nm(n)}<small>${U.bot}</small></p>${ic('phone')}</div><div class="log">${S.chat.map((m, i) => `<p class="${i % 2 ? 'a' : 'q'}" style="--i:${i}">${m}<small>${num(`20:1${4 + (i >> 1)}`)}${i % 2 ? '' : '<i class="tk2"></i>'}</small></p>${S.k.card.at === i ? card(S).replace('class="cd', `style="--i:${i + 0.5}" class="cd`) : ''}`).join('')}</div><div class="write" aria-hidden="true"><i>${U.type}</i><b>${ic('mic')}</b></div></div>`;

// ---------- the system ----------
const tops = (a) => { const m = Math.max(...a), s = m > 60 ? 20 : m > 30 ? 10 : m > 12 ? 5 : 2; return [Math.ceil(m / s) * s, s]; };
const face = (S, f) => typeof f === 'number' ? ph(S, f) : `<b class="nb">${num(f)}</b>`;
export const line = (S, [f, a, b, v, s, tone]) => `<span class="fc">${face(S, f)}</span><p><b>${a}</b><small>${b}</small></p><bdi class="vl">${v}</bdi><em class="${tone}">${s}</em>`;
export const fresh = (what) => `<span class="fc">${ic('bell')}</span><p><b>${esc(what)}</b><small>${U.now}</small></p><bdi class="vl"></bdi><em class="nw">${U.fresh}</em>`;
export const sys = (S, n) => { const k = S.k, [top, step] = tops(k.bars), today = new Date().getDay();
  const lab = (i) => i === 6 && !k.months ? (k.weeks ? U.last : U.today) : k.months ? i + 4 : k.weeks ? i - 6 : U.short[(today + i + 1) % 7];
  return `<div class="o-sys"><div class="side">${tile(n)}<span data-n>${esc(n)}</span><ul>${[['home', U.menu[0]], ['file', S.sys[0]], ['users', U.menu[1]], ['card', U.menu[2]], ['chart', U.menu[3]], ['gear', U.menu[4]]].map(([i, x], j) => `<li class="${j === 1 ? 'on' : ''}">${ic(i)}<span>${x}</span></li>`).join('')}</ul></div>
  <div class="mn"><div class="h"><b>${S.sys[0]}</b><span class="se">${ic('search')}${U.search}</span>${ic('bell')}</div>
  <div class="kp">${k.kpi.map(([a, b, c], i) => `<div><small>${a}</small><b${i ? '' : ' data-kpi'}>${num(b)}</b>${c ? `<em>${num(c)}</em>` : ''}</div>`).join('')}</div>
  <div class="cht"><p>${k.chart}</p><div class="plt" style="--st:${step / top * 100}%"><span>${num(top)}</span><span>${num(top / 2)}</span>${k.bars.map((v, i) => `<i${i === 6 ? ' class="on"' : ''}><u style="height:${v / top * 100}%"><b>${v}</b></u><small>${lab(i)}</small></i>`).join('')}</div></div>
  <ul class="rs5">${k.rows.map((r) => `<li>${line(S, r)}</li>`).join('')}</ul></div></div>`; };

// ---------- an automation, as it runs ----------
export const auto = (S) => `<div class="o-auto"><div class="ft5"><b>${ic('spark')}${S.auto[0]}</b><span>${U.on}<i></i></span></div><ol>${S.k.flow.map(([i, a, b, t], j) => `<li style="--i:${j}">${ic(i, 'nd')}<p><b>${a}</b><small>${b}</small></p><span>${num(t[0] === '+' ? `+${t.slice(1)} ${U.d}` : t)}${ic('check')}</span></li>`).join('')}</ol></div>`;

// ---------- a post and a reel ----------
export const art = (S, n) => { const p = S.k.post; return `<div class="pic p-${p.kind} x-${S.id}">${im(p.img)}<div class="ptx"><p class="hd">${p.t}</p><p class="ps">${p.s}</p></div>${p.tag ? `<b class="tg">${num(p.tag)}</b>` : ''}<p class="pb">${tile(n)}${nm(n)}</p></div>`; };
export const post = (S, n) => `<div class="o-post"><div class="ih">${tile(n)}${nm(n)}<i></i></div>${art(S, n)}<div class="if" aria-hidden="true">${ic('heart')}${ic('chat')}${ic('send')}${ic('save')}</div></div>`;
export const reel = (S, n) => `<div class="o-reel x-${S.id}">${ph(S, 'p')}<p class="kin">${S.k.reel.split('. ').map((w, i, a) => `<span style="--i:${i}">${w}${i < a.length - 1 ? '.' : ''}</span>`).join('')}</p><div class="sd" aria-hidden="true">${ic('heart')}${ic('chat')}${ic('send')}</div><div class="by">${tile(n)}${nm(n)}</div><i class="pr" aria-hidden="true"></i></div>`;

export const parts = { web: site, apps: app, ai: chat, systems: sys, automation: auto, design: post, video: reel };
