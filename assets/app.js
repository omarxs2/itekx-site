import { parts, initial, esc, vars, words, fresh } from './scene.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (q, el = document) => el.querySelector(q);
const all = (q, el = document) => [...el.querySelectorAll(q)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const DATA = JSON.parse($('#data')?.textContent || '{}');

// What the visitor chose, kept while they move between pages.
const KEY = 'itekx';
const me = { name: '', sector: '', picks: [], ...JSON.parse(sessionStorage.getItem(KEY) || '{}') };
const keep = () => { sessionStorage.setItem(KEY, JSON.stringify(me)); paintCart(); compose(); };

// ---------- menu ----------
const menu = $('#menu');
all('a', menu).forEach((a) => a.addEventListener('click', () => menu.hidePopover()));
all('.lang').forEach((a) => a.addEventListener('click', () => {
  const here = all('section[id],article[id]').filter((s) => s.getBoundingClientRect().top < innerHeight / 2).pop();
  if (here && here.id !== 'top') a.hash = here.id;
}));

// ---------- first screen ----------
const hero = $('.hero');
{
  const stage = $('.stage'), word = $('.word'), inner = word.firstElementChild, pinx = $('.pinx');
  const tabs = all('.tabs button'), groups = all('.cards .g');
  let at = 0, auto = tabs.length > 1 && !calm, timer, seen = true, busy = 0;
  const show = (g) => all('img[data-src]', g).forEach((im) => { im.src = im.dataset.src; im.removeAttribute('data-src'); });

  // The pieces hug the word, and the word shrinks only if the screen is narrow.
  const fit = () => {
    word.style.removeProperty('--fs');
    const h = stage.clientHeight, side = h * (430 / 405), room = stage.parentElement.clientWidth - side - 2 * parseFloat(getComputedStyle(stage.parentElement).paddingLeft) - (innerWidth > 980 ? innerWidth * 0.34 : 24);
    const inset = h * 0.27, size = parseFloat(getComputedStyle(word).fontSize), pad = size * 0.34;
    let w = inner.offsetWidth;
    const k = Math.min(1, (room + inset) / (w + pad));
    if (k < 1) { word.style.setProperty('--fs', `${size * k}px`); w = inner.offsetWidth; }
    return Math.max(h * 0.1, w + pad * k - inset);
  };
  const open = () => word.style.setProperty('--ww', `${fit()}px`);
  const go = async (n, byHand) => {
    if (n === at && !byHand) return;
    const run = ++busy;
    at = n;
    tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    groups.forEach((g, i) => g.classList.toggle('on', i === n));
    if (groups[n]) show(groups[n]);
    if (groups[(n + 1) % groups.length]) show(groups[(n + 1) % groups.length]);
    const set = () => { inner.textContent = tabs[n].textContent; if (tabs[n].dataset.go) inner.href = tabs[n].dataset.go; };
    if (calm) { set(); return open(); }
    hero.classList.add('shut');
    word.style.setProperty('--ww', `${stage.clientHeight * 0.08}px`);
    await wait(330);
    if (run !== busy) return;
    set(); open(); hero.classList.remove('shut');
  };
  const next = () => { clearTimeout(timer); if (auto && seen && !document.hidden) timer = setTimeout(async () => { await go((at + 1) % tabs.length); next(); }, 2900); };
  tabs.forEach((b, i) => b.addEventListener('click', () => { auto = false; clearTimeout(timer); go(i, true); }));
  document.addEventListener('visibilitychange', next);

  // Scrolling closes the two pieces into the logo.
  let pin = false;
  const measure = () => {
    if (!('pin' in hero.dataset) || calm) return open();
    hero.classList.remove('pin');
    pin = $('.hc').scrollHeight <= innerHeight - 64 && innerWidth > 980;
    hero.classList.toggle('pin', pin);
    const s = stage.getBoundingClientRect(), p = pinx.getBoundingClientRect();
    hero.style.setProperty('--up', `${p.top + p.height * 0.43 - (s.top + s.height / 2)}px`);
    open();
  };
  const scroll = () => {
    if (!pin) return;
    const k = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.6)));
    hero.style.setProperty('--k', k);
    hero.classList.toggle('off', k > 0.3);
    if (k > 0.02) {
      hero.classList.add('still');
      word.style.setProperty('--ww', `${Math.max(0, fit() * (1 - k * 1.15))}px`);
      clearTimeout(timer); seen = false;
    } else if (!seen) { hero.classList.remove('still'); seen = true; open(); next(); }
  };
  if (groups[0]) show(groups[0]);
  const ready = () => { measure(); scroll(); next(); };
  (document.fonts?.ready || Promise.resolve()).then(ready);
  document.fonts?.addEventListener('loadingdone', () => { measure(); scroll(); });
  addEventListener('resize', () => { measure(); scroll(); });
  addEventListener('scroll', scroll, { passive: true });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) { seen = false; clearTimeout(timer); } else if (!seen && !pin) { seen = true; next(); } }).observe(pinx);
  if (!calm && matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', (e) => {
    hero.style.setProperty('--mx', (e.clientX / innerWidth) * 2 - 1);
    hero.style.setProperty('--my', (e.clientY / innerHeight) * 2 - 1);
  });

  // The 3D pieces load after everything else. Without WebGL the flat pieces stay.
  const start3d = () => import('./gl.js').then((m) => m.start({ canvas: $('canvas', hero), left: $('.pl1'), right: $('.pr1'), hero, calm, ready: () => document.documentElement.classList.add('gl') })).catch(() => {});
  if (document.readyState === 'complete') start3d(); else addEventListener('load', () => setTimeout(start3d, 60));
}

// ---------- live scene ----------
const desk = $('#desk');
let paintName = () => {}, pickSector = () => {};
if (DATA.sectors) {
  words(DATA.u);
  // Each sector has its own display type. The browser fetches only the ones it draws.
  addEventListener('load', () => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = `https://fonts.googleapis.com/css2?${[...new Set(DATA.sectors.map((s) => `family=${s.k.font[0].replace(/ /g, '+')}${s.k.font[1] === 400 ? '' : `:wght@${s.k.font[1]}`}`))].join('&')}&display=swap`;
    document.head.append(l);
  });
}
if (desk) {
  const input = $('#biz');
  let S = DATA.sectors.find((s) => s.id === me.sector) || DATA.sectors[0];
  let moved = false;
  const shown = () => me.name.trim() || S.k.brand;
  const draw = () => {
    desk.style.cssText = vars(S);
    all('[data-part]', desk).forEach((el) => { el.innerHTML = parts[el.dataset.part](S, shown()); });
  };
  paintName = () => {
    const n = shown(), len = Math.max(6, [...n].length);
    all('[data-n]', desk).forEach((el) => { el.textContent = n; });
    all('[data-i]', desk).forEach((el) => { el.textContent = initial(n); });
    all('[style*="--len"]', desk).forEach((el) => el.style.setProperty('--len', len));
    if (document.activeElement !== input) input.value = me.name;
  };
  pickSector = (id, quiet) => {
    const next = DATA.sectors.find((s) => s.id === id);
    if (!next) return;
    S = next;
    all('.chips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sec === id));
    const row = $('.chips'), r = $(`.chips [data-sec=${id}]`).getBoundingClientRect(), q = row.getBoundingClientRect();
    row.scrollBy({ left: r.left + r.width / 2 - q.left - q.width / 2, behavior: quiet || calm ? 'auto' : 'smooth' });
    draw();
    if (!quiet) { me.sector = id; keep(); }
  };
  input.addEventListener('input', () => { me.name = input.value; paintName(); keep(); });
  all('.chips button').forEach((b) => b.addEventListener('click', () => pickSector(b.dataset.sec)));

  const on = (b, q) => all(q, b.parentElement).forEach((x) => x.classList.toggle('on', x === b));
  // What each kind of press changes on the sample site itself.
  const press = {
    tint: (b) => { on(b, '[data-tint]'); $('.tint', desk).style.setProperty('--t', b.dataset.tint); },
    opt: (b) => {
      on(b, '[data-opt]');
      const chosen = all('.book .on', desk).map((x) => x.dataset.opt);
      $('[data-sum]', desk).innerHTML = chosen.map((x) => `<span>${esc(x)}</span>`).join('');
      $('[data-book]', desk).dataset.do = `${chosen[0]} · ${chosen[2]}`;
    },
    date: (b) => { on(b, '[data-date]'); $('[data-sum]', desk).textContent = b.dataset.date; $('[data-book]', desk).dataset.do = b.dataset.date; },
    price: (b) => {
      const list = $('[data-lines]', desk), total = $('[data-total]', desk), sum = +total.dataset.total + +b.dataset.price;
      list.insertAdjacentHTML('afterbegin', `<li class="add"><span>${esc(b.dataset.do)}</span><bdi dir="ltr">₪${b.dataset.price}</bdi></li>`);
      while (list.children.length > 4) list.lastElementChild.remove();
      total.dataset.total = sum; total.textContent = `₪${sum}`;
    },
    bag: () => { const n = $('[data-count]', desk); n.textContent = +n.textContent + 1; },
    seat: (b) => {
      const card = b.closest('.dsh'), x = S.k.items.find((i) => i.n === b.dataset.do);
      if (b.classList.contains('mine')) return;
      b.classList.add('mine');
      $('.seat i', card).style.width = `${(x.s + 1) / x.of * 100}%`;
      const left = $('p bdi', card); if ($('[data-s]', card)) $('[data-s]', card).textContent = x.s + 1; else left.textContent = x.of - x.s - 1;
    },
    file: () => { all('.file5 li', desk).forEach((li) => li.classList.add('ok')); const m = $('.file5 em', desk); m.textContent = S.k.w.full; m.classList.add('ok'); },
  };
  desk.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    for (const k in press) if (k in b.dataset) press[k](b);
    const what = b.dataset.do;
    if (!what) return;
    const step = b.closest('.prog li');
    if (step) {
      const n = [...step.parentElement.children].indexOf(step);
      all('.prog', desk).forEach((p) => [...p.children].forEach((li, i) => { li.className = i < n ? 'done' : i === n ? 'now' : ''; }));
    }
    // The button itself answers first: a green tick for a moment.
    if (!step) { b.classList.remove('tick'); void b.offsetWidth; b.classList.add('tick'); clearTimeout(b.tick); b.tick = setTimeout(() => b.classList.remove('tick'), 1600); }
    // Every press lands in the system as a new line, moves its first number and starts the automation.
    const list = $('.rs5', desk);
    list.querySelector('.new')?.remove();
    list.insertAdjacentHTML('afterbegin', `<li class="new">${fresh(what)}</li>`);
    const kpi = $('[data-kpi]', desk), was = kpi.textContent;
    if (/^\d+$/.test(was)) { kpi.innerHTML = `<bdi dir="ltr">${+was + 1}</bdi>`; kpi.classList.remove('up'); void kpi.offsetWidth; kpi.classList.add('up'); }
    $('[data-part=automation]', desk).innerHTML = parts.automation(S, shown());
    // On a phone the pieces stand in a row, so the first press moves on to the system.
    if (desk.scrollWidth > desk.clientWidth && !moved) { moved = true; setTimeout(() => $('.d-systems', desk).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }), 900); }
  });
  // Drawn again on arrival, so that the days in the calendars are today's.
  if (me.sector) pickSector(me.sector, true); else draw();
  // The photos of the other sectors come quietly, one after the other, once the scene is near.
  if (!navigator.connection?.saveData) new IntersectionObserver(async ([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const list = DATA.sectors.flatMap((s) => Object.values(parts).flatMap((f) => f(s, '').match(/\/img\/s\/[^"')]+/g) || []));
    for (const src of new Set(list)) await new Promise((ok) => { const i = new Image(); i.onload = i.onerror = ok; i.src = src; });
  }, { rootMargin: '300px' }).observe(desk);
  const band = $('#clinics .bs'), clinic = DATA.sectors.find((s) => s.id === 'clinics');
  if (band) { band.children[0].innerHTML = parts.web(clinic, clinic.k.brand); band.children[1].innerHTML = parts.apps(clinic, clinic.k.brand); }
  input.value = me.name;
  $('#mine').addEventListener('click', () => { me.sector = S.id; all('input[name=want]').forEach((w) => { if (w.value) w.checked = ['w-web', 'w-ai', 'w-systems'].includes(w.id) || w.checked; }); keep(); });
  all('[data-show]').forEach((b) => b.addEventListener('click', () => { pickSector(b.dataset.show); $('#try').scrollIntoView(); input.focus({ preventScroll: true }); }));
}
all('[data-sector]').forEach((a) => a.addEventListener('click', () => { me.sector = a.dataset.sector; keep(); }));

// The sector bar follows the page.
const jump = $('.jump');
if (jump) {
  const links = all('a', jump), box = jump.firstElementChild;
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('on', a.hash === `#${e.target.id}`));
    const on = $('.on', jump).getBoundingClientRect();
    box.scrollBy({ left: on.left + on.width / 2 - innerWidth / 2, behavior: calm ? 'auto' : 'smooth' });
  }), { rootMargin: '-45% 0px -50% 0px' });
  all('.band').forEach((b) => io.observe(b));
}

// ---------- samples ----------
all('.ba').forEach((ba) => $('input', ba).addEventListener('input', (e) => ba.style.setProperty('--p', `${e.target.value}%`)));

all('.flows').forEach((box) => {
  const tabs = all('.ft button', box), flows = all('.flow', box);
  let at = 0, auto = !calm, timer;
  const play = (n) => {
    at = n;
    tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    flows.forEach((f, i) => { f.classList.toggle('on', i === n); f.classList.remove('run'); });
    void flows[n].offsetWidth;
    flows[n].classList.add('run');
    clearTimeout(timer);
    if (auto) timer = setTimeout(() => play((at + 1) % flows.length), 5600);
  };
  tabs.forEach((b, i) => b.addEventListener('click', () => { auto = false; play(i); }));
  new IntersectionObserver(([e]) => { clearTimeout(timer); if (e.isIntersecting && !calm) play(at); }, { threshold: 0.35 }).observe(box);
});

const bot = $('#bot');
if (bot) {
  const log = $('.log', bot);
  const say = (cls, html) => { const p = document.createElement('p'); p.className = cls; p.innerHTML = html; log.append(p); log.scrollTop = log.scrollHeight; return p; };
  const asks = all('.qs button', bot);
  // The first question asks itself once the bot is on screen.
  if (!calm) new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); setTimeout(() => { if (asks.every((b) => !b.hidden)) asks[0].click(); }, 700); } }, { threshold: 0.6 }).observe(bot);
  asks.forEach((b) => b.addEventListener('click', async () => {
    b.hidden = true;
    say('q', esc(b.textContent));
    const t = say('a typing', '<span><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></span>');
    await wait(calm ? 0 : 900);
    t.className = 'a';
    t.innerHTML = `<span>${esc(b.dataset.a)}</span>${'w' in b.dataset ? ` <a href="${bot.dataset.wa}" target="_blank" rel="noopener">${bot.dataset.open}</a>` : ''}`;
    log.scrollTop = log.scrollHeight;
  }));
}

// Silent previews load and play only while they are on screen.
const loops = new IntersectionObserver((list) => list.forEach(({ target: v, isIntersecting }) => {
  if (!isIntersecting) return v.pause();
  if (!v.src) v.src = v.dataset.src;
  v.play().catch(() => {});
}), { threshold: 0.25 });
if (!calm) all('.films video').forEach((v) => loops.observe(v));

const dialog = $('#film'), player = $('video', dialog);
all('[data-film]').forEach((b) => b.addEventListener('click', () => {
  player.poster = $('video', b).poster;
  player.src = b.dataset.film;
  dialog.showModal();
  player.play().catch(() => {});
}));
dialog.addEventListener('close', () => { player.pause(); player.removeAttribute('src'); player.load(); });
dialog.addEventListener('click', (e) => { if (e.target !== player) dialog.close(); });

// ---------- catalogue ----------
const picks = all('[data-pick]');
picks.forEach((b) => b.addEventListener('change', () => {
  me.picks = b.checked ? [...me.picks, b.dataset.pick] : me.picks.filter((p) => p !== b.dataset.pick);
  keep();
}));
const find = $('.find input');
if (find) {
  // Same letter written two ways should still be found.
  const plain = (s) => s.toLowerCase().replace(/[ً-ْ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ال(?=\S)/g, '');
  const rows = all('.items li').map((li) => [li, plain(`${li.closest('.grp').firstElementChild.textContent} ${li.textContent}`)]);
  find.addEventListener('input', () => {
    const words = plain(find.value).split(/\s+/).filter(Boolean);
    rows.forEach(([li, text]) => { li.hidden = !words.every((w) => text.includes(w)); });
    all('.grp').forEach((g) => { g.hidden = !$('li:not([hidden])', g); });
    $('.none').hidden = rows.some(([li]) => !li.hidden);
  });
}

// ---------- the request becomes one WhatsApp message ----------
const form = $('#ask'), cart = $('#cart'), picked = $('.picked', form), send = $('.send', form);
function paintCart() {
  const list = me.picks.filter((p) => DATA.names[p]);
  picks.forEach((b) => { b.checked = list.includes(b.dataset.pick); });
  $('b', cart).textContent = list.length;
  cart.hidden = !list.length;
  document.body.classList.toggle('has-cart', !!list.length);
  picked.hidden = !list.length;
  picked.innerHTML = list.map((p) => `<li>${DATA.names[p]}<button type="button" data-drop="${p}">${DATA.remove}</button></li>`).join('');
}
function compose() {
  const d = form.dataset, biz = me.name.trim();
  const sector = form.sector.value && form.sector.value !== 'other' ? DATA.sectorNames[form.sector.value] : '';
  const want = all('input[name=want]', form).filter((b) => b.checked).map((b) => b.value).join(d.sep);
  const lines = [
    biz || sector ? `${d.hi}${d.sep}${[biz && `${d.from} ${biz}`, sector && `${d.in} ${sector}`].filter(Boolean).join(d.sep)}.` : want || me.picks.length || form.more.value.trim() ? `${d.hi}${d.sep.trim() === '،' ? '،' : ','}` : '',
    want && `${d.want} ${want}`,
    ...me.picks.filter((p) => DATA.names[p]).map((p) => `- ${DATA.names[p]}`),
    form.more.value.trim(),
  ].filter(Boolean).join('\n');
  send.href = `https://wa.me/${d.phone}${lines ? `?text=${encodeURIComponent(lines)}` : ''}`;
}
form.biz.value = me.name;
form.sector.value = me.sector;
form.addEventListener('input', (e) => {
  if (e.target === form.biz) { me.name = form.biz.value; paintName(); }
  if (e.target === form.sector) { me.sector = form.sector.value; pickSector(me.sector, true); }
  keep();
});
form.addEventListener('submit', (e) => e.preventDefault());
picked.addEventListener('click', (e) => { const p = e.target.dataset?.drop; if (p) { me.picks = me.picks.filter((x) => x !== p); keep(); } });
$('.clear', cart).addEventListener('click', () => { me.picks = []; keep(); });
const contact = $('#contact');
new IntersectionObserver(([e]) => cart.classList.toggle('away', e.isIntersecting), { rootMargin: '0px 0px -30% 0px' }).observe(contact);
const sync = () => { form.biz.value = me.name; form.sector.value = me.sector; compose(); };
all('a[href="#contact"]').forEach((a) => a.addEventListener('click', () => setTimeout(sync)));
$('#biz')?.addEventListener('change', sync);
paintCart(); compose();
