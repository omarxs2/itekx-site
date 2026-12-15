// The ten pages. Every text is t(arabic, hebrew, english).
import { services } from './services.mjs';
import { flows, bot } from './flows.mjs';
import { kit, frame, LEFT, RIGHT, PHONE, MAIL } from './ui.mjs';
import { parts, site, app, sys, auto, art as poster, sign, vars, words } from '../assets/scene.js';

export function build(lang, page) {
  const k = kit(lang);
  const { t, i, ltr, ext, img, out, href, name, secs, u } = k;
  words(u);
  const svc = (id) => services.find((s) => s.id === id);
  const wa = t('احكي معنا واتساب', 'דברו איתנו בוואטסאפ', 'Message us on WhatsApp');
  const go = `<svg class="go" viewBox="0 0 94 180" aria-hidden="true"><path d="M2 0h57l35 51v73l-36 56H0l65-91z"/></svg>`;
  const link = (h, text, cls = '') => `<a class="to ${cls}" href="${h}">${text}${go}</a>`;
  const phone = (n, w, h, alt) => `<div class="phone">${img(n, w, h, alt)}</div>`;
  const win = (n, w, h, alt, cap, url, cls = '') => {
    const inner = `<span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(n, w, h, alt)}`;
    return `<figure class="win ${cls}">${url ? `<a href="${url}" ${ext}>${inner}</a>` : `<div>${inner}</div>`}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
  };
  const siteCap = (b, p, url) => `<a href="${url}" ${ext}><b>${b}</b>${out}</a> <span>${p}</span>`;
  const liveWord = t('شغّال', 'עובד', 'Live');

  // ---------- first screen: the logo's two pieces open around a word ----------
  const pic = (n, w, h) => `<img data-src="/img/${n}.webp" width="${w}" height="${h}" alt="" class="${w > h ? 'wide' : w === h ? 'sq' : 'tall'}" style="--r:${(w / h).toFixed(3)}">`;
  const ph = (n, w, h) => `<img data-src="/img/${n}.webp" width="${w}" height="${h}" alt="" class="tall ph" style="--r:${(w / h).toFixed(3)}">`;
  const cardsFor = {
    web: [pic('web-saree3', 1280, 800), pic('web-fajr', 1100, 688), pic('web-omar', 1100, 688), pic('i-globe', 760, 950)],
    apps: [ph('app-saree3-home', 640, 1422), ph('app-safety-home', 390, 844), ph('app-saree3-store', 640, 1422), ph('app-safety-markup', 390, 844)],
    bot: [`<div class="bub q">${t('بدي موعد بكرا', 'אפשר תור מחר?', 'A booking tomorrow?')}</div>`, pic('i-bot', 760, 760), `<div class="bub a">${t('في 10:15 و16:00، شو بناسبك؟', 'יש ב-10:15 וב-16:00, מה נוח?', 'There is 10:15 and 16:00. Which one?')}</div>`, `<div class="bub a">${t('تثبّت. بذكّرك قبل بيوم.', 'נקבע. נזכיר יום לפני.', 'Set. We will remind you the day before.')}</div>`],
    systems: [pic('sys-saree3', 1440, 900), pic('sys-safety', 1194, 834), pic('sys-shop', 1200, 756), `<div class="mini" style="${vars(secs[1])}">${sys(secs[1], secs[1].k.brand)}</div>`],
    automation: [`<div class="slip"><b>${ltr('#1042')}</b><p>${t('فلافل ×2', 'פלאפל ×2', 'Falafel ×2')}<span>${ltr('₪24')}</span></p><p>${t('كولا', 'קולה', 'Cola')}<span>${ltr('₪6')}</span></p><p class="sum">${t('المجموع', 'סך הכול', 'Total')}<span>${ltr('₪30')}</span></p></div>`, pic('safety-report', 794, 1123), `<div class="push"><b>Saree3</b><p>${t('طلبك بالطريق', 'ההזמנה שלך בדרך', 'Your order is on the way')}</p></div>`, `<div class="push"><b>${t('تذكير', 'תזכורת', 'Reminder')}</b><p>${t('موعدك بكرا الساعة 10:15', 'התור שלך מחר ב-10:15', 'Your booking is tomorrow at 10:15')}</p></div>`],
    video: [pic('v-kash', 540, 960), pic('v-tahqiq', 540, 960), pic('v-burtuqali2', 540, 960), pic('v-ghareeb', 540, 960)],
    design: [pic('i-store', 760, 950), pic('g-hanger', 420, 1025), pic('g-hungry', 760, 950), pic('g-rx', 620, 875)],
  };
  cardsFor.ai = [cardsFor.bot[0], pic('ai-after', 900, 900), cardsFor.bot[2], pic('v-tahqiq', 540, 960)];
  const late = (h) => h.replaceAll(' src="/img/s/', ' data-src="/img/s/').replaceAll(' loading="lazy"', '');
  for (const x of secs) cardsFor[x.id] = [`<div class="pst" style="${vars(x)}">${poster(x, x.k.brand)}</div>`, `<div class="bub q">${x.chat[0]}</div>`, `<div class="push"><b>${x.auto[0]}</b><p>${x.auto[1]}</p></div>`, `<div class="mini" style="${vars(x)}">${sys(x, x.k.brand)}</div>`].map(late);
  // On a phone the cards stand in one row, so the ones marked "nm" stay out, and "mix" means words beside a picture.
  const rowOf = { web: [2, 3], apps: [3], bot: [3], systems: [2, 3], automation: [1], video: [3], design: [3], ai: [3] };
  const cards = (set) => {
    const list = cardsFor[set].map((h, n) => (rowOf[set] || [3]).includes(n) ? h.replace('class="', 'class="nm ') : h);
    return [list.join(''), /class="(bub|push|slip)/.test(list.join('')) ? ' mix' : ''];
  };
  const piece = (side) => side === 'l'
    ? `<svg class="pl1" viewBox="0 0 219 405" aria-hidden="true"><path d="${LEFT}"/></svg>`
    : `<svg class="pr1" viewBox="219 0 211 405" aria-hidden="true"><path d="${RIGHT}"/></svg>`;
  // words: [text, card set, link]. One word stays still, several take turns.
  const hero = ({ h1, words, sub, cta, small, tag, wordIsTitle, quiet }) => {
    const [w0, , l0] = words[0];
    const W = wordIsTitle ? 'h1' : 'div';
    return `<section class="hero${small ? ' small' : ''}" id="top"${tag ? ' data-pin' : ''}>
  <div class="pinx">
    <div class="cards" aria-hidden="true">${words.map(([, set], n) => cardsFor[set] ? `<div class="g${cards(set)[1]}${n ? '' : ' on'}">${cards(set)[0]}</div>` : '').join('')}</div>
    <canvas aria-hidden="true"></canvas>
    <div class="hc">
      ${h1 ? `<h1>${h1}${words.length > 1 ? `<span class="sr"> ${words.map((w) => w[0]).join(lang === 'ar' ? '، ' : ', ')}</span>` : ''}</h1>` : ''}
      <div class="stage" dir="ltr"${words.length > 1 ? ' aria-hidden="true"' : ''}>${piece('l')}<${W} class="word" dir="${lang === 'en' ? 'ltr' : 'rtl'}">${l0 ? `<a href="${l0}" tabindex="-1">${w0}</a>` : `<span>${w0}</span>`}</${W}>${piece('r')}</div>
      ${words.length > 1 && !quiet ? `<div class="tabs">${words.map(([w, , l], n) => `<button type="button" data-go="${l || ''}" aria-pressed="${!n}">${w}</button>`).join('')}</div>` : words.length > 1 ? `<div class="tabs" hidden>${words.map(([w]) => `<button type="button">${w}</button>`).join('')}</div>` : ''}
      <div class="say"><p>${sub}</p>${cta ? `<p class="cta">${cta}</p>` : ''}</div>
    </div>
    ${tag ? `<p class="tagline" lang="en" dir="ltr" aria-hidden="true">It’s not about ideas. <em>It’s about making ideas happen.</em></p>` : ''}
  </div>
</section>`;
  };
  const waBtn = `<a class="btn" href="https://wa.me/${PHONE}" ${ext} data-wa>${wa}</a>`;

  // ---------- the live scene ----------
  const S0 = secs[0];
  const labels = Object.keys(parts);
  const scene = (h, sub) => `<section class="sec dk plum live" id="try"><div class="in">
  <div class="sh"><div><h2>${h}</h2><p>${sub}</p></div>
    <label class="who1"><span>${t('اسم مصلحتك', 'שם העסק', 'Your business name')}</span><input id="biz" type="text" maxlength="26" autocomplete="organization" placeholder="${t('اكتبه هون', 'כתבו כאן', 'Type it here')}"></label></div>
  <div class="chips" role="group" aria-label="${t('القطاع', 'תחום', 'Sector')}">${secs.map((s, n) => `<button type="button" data-sec="${s.id}" aria-pressed="${!n}">${sign(s)}${s.name}</button>`).join('')}</div>
  <div class="desk" id="desk" style="${vars(S0)}">${labels.map((id) => `<figure class="d-${id}"><figcaption><a href="${href(id)}">${name(id)}${go}</a></figcaption><div data-part="${id}">${parts[id](S0, S0.k.brand)}</div></figure>`).join('')}</div>
  <div class="after"><p><b>${t('اكبس على أي إشي بالموقع', 'לחצו על כל דבר באתר', 'Press anything on the site')}</b> ${t('وشوف شو بصير بالنظام.', 'ותראו מה קורה במערכת.', 'and watch the system change.')} <span>${t('هذا نموذج للعرض: الأسماء والأرقام من عنا، والصور عملناها بالذكاء الاصطناعي. الحقيقي بنبنيه على قياسك.', 'זו הדגמה: השמות והמספרים הומצאו, והתמונות נוצרו ב-AI. את האמיתי בונים לפי המידה שלכם.', 'This is a demo: the names and numbers are made up and the photos are made with AI. We build the real one to fit you.')}</span></p><a class="btn" id="mine" href="#contact">${t('بدي هيك لمصلحتي', 'אני רוצה כזה לעסק', 'I want this for my business')}</a></div>
</div></section>`;
  const sceneData = { sectors: secs, u };

  // ---------- samples ----------
  const art = {
    web: () => `<div class="sites">
    ${win('web-saree3', 1280, 800, t('صفحة سريع', 'האתר של Saree3', 'The Saree3 site'), siteCap('saree3app.net', t('صفحة تطبيق توصيل', 'דף לאפליקציית משלוחים', 'Page for a delivery app'), 'https://saree3app.net'), 'https://saree3app.net', 'large')}
    ${win('web-fajr', 1100, 688, t('موقع رجال الفجر', 'האתר של ריג׳אל אל-פג׳ר', 'The Rijal al-Fajr site'), siteCap('fajr.itekx.co', t('موقع برنامج أهلي', 'אתר לתוכנית קהילתית', 'Site for a community programme'), 'https://fajr.itekx.co'), 'https://fajr.itekx.co')}
    ${win('web-omar', 1100, 688, t('بورتفوليو شخصي', 'תיק עבודות אישי', 'A personal portfolio'), siteCap('omar.itekx.co', t('بورتفوليو شخصي بلغتين', 'תיק עבודות אישי בשתי שפות', 'Personal portfolio in two languages'), 'https://omar.itekx.co'), 'https://omar.itekx.co')}</div>`,
    apps: () => `<div class="apps">
    <div class="app"><p><b>${t('سريع', 'Saree3', 'Saree3')}</b> ${t('توصيل من أكثر من 60 محل.', 'משלוחים מיותר מ-60 עסקים.', 'Delivery from more than 60 shops.')} <a href="https://apps.apple.com/app/id6780177033" ${ext}>App Store</a> <a href="https://play.google.com/store/apps/details?id=net.iblox.fast" ${ext}>Google Play</a></p>
      <div class="row">${phone('app-saree3-store', 640, 1422, t('منيو محل', 'תפריט של עסק', 'A shop menu'))}${phone('app-saree3-home', 640, 1422, t('الشاشة الرئيسية', 'מסך הבית', 'Home screen'))}${phone('app-saree3-tracking', 640, 1422, t('تتبّع الطلب', 'מעקב הזמנה', 'Order tracking'))}</div></div>
    <div class="app two"><p><b>${t('تطبيق السلامة', 'ממונה בטיחות', 'Safety Officer')}</b> ${t('تفتيش، تأشير عالصورة، وتقرير من الموقع.', 'ביקורת, סימון על תמונה ודו״ח מהשטח.', 'Inspection, photo markup and a report on site.')}</p>
      <div class="row">${phone('app-safety-home', 390, 844, t('الشاشة الرئيسية', 'מסך הבית', 'Home screen'))}${phone('app-safety-markup', 390, 844, t('تأشير على صورة', 'סימון על תמונה', 'Marking a photo'))}</div></div></div>`,
    systems: () => `<div class="sites">
    ${win('sys-saree3', 1440, 900, t('لوحة إدارة سريع', 'פאנל הניהול של Saree3', 'The Saree3 admin panel'), `<b>${t('لوحة سريع', 'הפאנל של Saree3', 'Saree3 panel')}</b> <span>${t('طلبات، سواقين ومحلات', 'הזמנות, שליחים ועסקים', 'Orders, drivers and shops')}</span>`, '', 'large')}
    ${win('sys-safety', 1194, 834, t('لوحة السلامة عالتابلت', 'מערכת הבטיחות בטאבלט', 'The safety system on a tablet'), `<b>${t('نظام السلامة', 'מערכת הבטיחות', 'Safety system')}</b> <span>${t('مواقع، مخالفات وتقارير', 'אתרים, ליקויים ודו״חות', 'Sites, findings and reports')}</span>`)}
    ${win('sys-shop', 1200, 756, t('نظام محل تلفونات', 'מערכת לחנות טלפונים', 'A phone shop system'), `<b>${t('نظام محل تلفونات', 'מערכת לחנות טלפונים', 'Phone shop system')}</b> <span>${t('نموذج تجريبي', 'אב טיפוס', 'Prototype')}</span>`)}</div>
  <p class="note">${t('الأرقام والأسماء بهالشاشات تجريبية.', 'המספרים והשמות במסכים האלה הם להדגמה.', 'The numbers and names on these screens are demo data.')}</p>`,
    slider: () => `<figure><div class="ba" style="--p:50%">${img('ai-after', 900, 900, t('الصورة بعد التحسين', 'התמונה אחרי השיפור', 'The photo after'))}<div class="cut">${img('ai-before', 900, 900, t('الصورة الأصلية', 'התמונה המקורית', 'The original photo'))}</div><span class="tag l">${t('قبل', 'לפני', 'Before')}</span><span class="tag r">${t('بعد', 'אחרי', 'After')}</span><i aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="${t('حرّك للمقارنة بين قبل وبعد', 'הזיזו להשוואה בין לפני ואחרי', 'Drag to compare before and after')}"></div>
      <figcaption><b>${t('صورة تلفون صارت صورة منيو.', 'תמונה מהטלפון הפכה לתמונה לתפריט.', 'A phone photo became a menu photo.')}</b> ${t('حرّك الخط.', 'הזיזו את הקו.', 'Drag the line.')}</figcaption></figure>`,
    menu: () => `<figure><div class="chat"><p class="msg">${t('هاي المنيو، شاورما دجاج بالرغيف 25 وبالصحن 40، وفي كمان صحن لحمة. بلا بصل ببلاش وزيادة حمص 5', 'היי זה התפריט, שווארמה עוף בפיתה 25 בצלחת 40, ויש גם צלחת בשר. בלי בצל חינם ותוספת חומוס 5', 'hi this is our menu, chicken shawarma pita 25 plate 40, also a meat plate. no onion is free and extra hummus 5')}</p>
      <div class="draft">${[[t('شاورما دجاج، رغيف', 'שווארמה עוף, פיתה', 'Chicken shawarma, pita'), ltr('₪25')], [t('شاورما دجاج، صحن', 'שווארמה עוף, צלחת', 'Chicken shawarma, plate'), ltr('₪40')], [t('صحن لحمة', 'צלחת בשר', 'Meat plate'), t('ناقص سعر', 'חסר מחיר', 'price missing'), 'q'], [t('زيادة حمص', 'תוספת חומוס', 'Extra hummus'), ltr('₪5')], [t('بلا بصل', 'בלי בצל', 'No onion'), t('ببلاش', 'חינם', 'free')]].map(([a, b, c]) => `<p><span>${a}</span><b${c ? ` class="${c}"` : ''}>${b}</b></p>`).join('')}</div></div>
      <figcaption><b>${t('رسالة واتساب صارت منيو مرتّب.', 'הודעת וואטסאפ הפכה לתפריט מסודר.', 'A WhatsApp message became a clean menu.')}</b> ${t('النص هون مثال. الأداة شغّالة بسريع.', 'הטקסט כאן לדוגמה. הכלי עובד ב-Saree3.', 'This text is an example. The tool runs in Saree3.')}</figcaption></figure>`,
    bot: () => `<figure class="botw"><div class="o-chat bot" id="bot" data-wa="https://wa.me/${PHONE}" data-open="${t('افتح واتساب', 'לפתוח וואטסאפ', 'Open WhatsApp')}"><div class="top"><b class="tile">x</b><span>Itekx</span></div><div class="log" aria-live="polite"><p class="a"><span>${t('أهلا! أنا بوت Itekx. اسألني.', 'היי! אני הבוט של Itekx. שאלו אותי.', 'Hi! I am the Itekx bot. Ask me.')}</span></p></div>
      <div class="qs">${bot.map(([q, a, w]) => `<button type="button" data-a="${t(a)}"${w ? ' data-w' : ''}>${t(q)}</button>`).join('')}</div></div>
      <figcaption>${t('محاكاة، والأجوبة هون مكتوبة سلفا. البوت الحقيقي بجاوب من معلومات مصلحتك.', 'הדמיה, והתשובות כאן כתובות מראש. הבוט האמיתי עונה מהמידע של העסק שלכם.', 'A simulation with prepared answers. The real bot answers from your business information.')}</figcaption></figure>`,
    ai: () => `<div class="demos">${art.bot()}<div class="pair">${art.slider()}${art.menu()}</div></div>`,
    flow: () => `<div class="flows" id="flows"><div class="ft" role="group">${flows.map((f, n) => `<button type="button" aria-pressed="${!n}">${t(f.name)}</button>`).join('')}</div>${flows.map((f, n) => `<ol class="flow${n ? '' : ' on'}">${f.steps.map(([a, b], s) => `<li style="--i:${s}"><b>${t(a)}</b><p>${t(b)}</p></li>`).join('')}</ol>`).join('')}</div>`,
    automation: () => `${art.flow()}<p class="note">${t('أمثلة لأوتوميشن بنقدر نبنيه على أدواتك.', 'דוגמאות לאוטומציות שאפשר לבנות על הכלים שלכם.', 'Examples of automations we can build on your tools.')}</p>`,
    design: () => {
      const p = (ar) => t(ar, 'פוסט לרשתות', 'Social post');
      const wall = [
        [['i-store', 760, 950, p('بوست: متجر إلكتروني')], ['g-hanger', 420, 1025, t('تعليقة باب', 'שלט לידית', 'Door hanger')]],
        [['g-saturday', 760, 930, t('برنامج فعالية', 'לוח אירוע', 'Event programme')], ['i-bot', 760, 760, p('بوست: رد آلي بالذكاء الاصطناعي')], ['g-rx', 620, 875, t('مطبوعة: وصفة طبية', 'עלון מודפס', 'Printed flyer')]],
        [['g-ticket', 520, 1093, t('مطبوعة: مخالفة جوع', 'עלון מודפס', 'Printed flyer')], ['i-menu', 760, 950, p('بوست: منيو إلكتروني للمطاعم')]],
        [['g-rain', 760, 950, p('بوست: برا بتشتي؟')], ['g-push', 620, 620, t('ستيكر باب: ادفع', 'מדבקה לדלת', 'Door sticker')], ['i-globe', 760, 950, p('بوست: ليش لازم يكون عندك موقع؟')]],
        [['g-hungry', 760, 950, p('بوست: جوعان؟')], ['g-green', 760, 570, t('ملخص مصوّر لبرنامج', 'דף מידע מעוצב', 'Illustrated summary')], ['g-closed', 620, 885, t('مغناطيس: المطبخ مسكّر اليوم', 'מגנט', 'Fridge magnet')]],
      ];
      return `<div class="wall">${wall.map((col) => `<div>${col.map(([n, w, h, alt]) => img(n, w, h, alt)).join('')}</div>`).join('')}</div><p class="note">${t('بوستات Itekx، حملة تطبيق سريع، وبرنامج رجال الفجر.', 'הפוסטים של Itekx, הקמפיין של Saree3 ותוכנית ריג׳אל אל-פג׳ר.', 'Itekx posts, the Saree3 campaign and the Rijal al-Fajr programme.')}</p>`;
    },
    films: (ids) => {
      const ad = t('فيلم إعلاني', 'סרט פרסומת', 'Short ad film');
      const all = { kash: [t('كِش', 'שח', 'Check'), ad], tahqiq: [t('التحقيق', 'החקירה', 'The interrogation'), ad], burtuqali: [t('البرتقالي', 'הכתום', 'Orange'), t('إعلان أجواء', 'פרסומת אווירה', 'Mood ad')], ghareeb: [t('الغريب', 'הזר', 'The stranger'), ad], balad: [t('البلد بدقايق', 'כל היישוב בדקות', 'The town in minutes'), t('موشن لتطبيق', 'מושן לאפליקציה', 'App promo')], kura: [t('طلبك بوصلك', 'ההזמנה מגיעה', 'On its way'), t('موشن جرافيك', 'מושן גרפיקס', 'Motion graphics')] };
      return `<ul class="films n${(ids || Object.keys(all)).length}">${(ids || Object.keys(all)).map((id) => `<li><button type="button" data-film="/video/${id}.mp4"><video muted loop playsinline preload="none" poster="/img/v-${id}.webp" data-src="/video/${id}-loop.mp4" width="360" height="640" aria-hidden="true"></video><span class="pl" aria-hidden="true"></span><b>${all[id][0]}</b><span>${all[id][1]}</span></button></li>`).join('')}</ul>`;
    },
    video: () => `${art.films()}<p class="note">${t('اكبس على فيديو واسمعه. كل الناس هون مولّدين بالذكاء الاصطناعي، والفيديوهات انعملت لسريع.', 'לחצו על סרטון כדי לשמוע. כל האנשים כאן נוצרו ב-AI, והסרטונים נעשו עבור Saree3.', 'Press a video to hear it. Every person here is AI-generated, and the videos were made for Saree3.')}</p>`,
  };

  // ---------- home: one panel per service ----------
  const ground = { web: 'night', apps: 'plum', systems: 'navy', ai: 'rose', automation: 'wallc', design: 'night', video: 'plum' };
  const all = { web: t('كل المواقع', 'כל האתרים', 'All websites'), apps: t('كل التطبيقات', 'כל האפליקציות', 'All apps'), systems: t('كل الأنظمة', 'כל המערכות', 'All systems'), ai: t('كل الـ33 فكرة بالـAI', 'כל 33 רעיונות ה-AI', 'All 33 AI ideas'), automation: t('كل الـ30 أوتوميشن', 'כל 30 האוטומציות', 'All 30 automations'), design: t('كل التصاميم', 'כל העיצובים', 'All design'), video: t('كل الفيديو', 'כל הווידאו', 'All video') };
  const peek = {
    web: `<div class="pk web">${win('web-fajr', 1100, 688, '', '', '', 'b')}${win('web-saree3', 1280, 800, t('صفحة سريع', 'האתר של Saree3', 'The Saree3 site'), '', '', 'a')}</div>`,
    apps: `<div class="pk apps1">${phone('app-saree3-store', 640, 1422, t('منيو محل', 'תפריט של עסק', 'A shop menu'))}${phone('app-saree3-home', 640, 1422, t('تطبيق سريع', 'אפליקציית Saree3', 'The Saree3 app'))}${phone('app-safety-home', 390, 844, t('تطبيق السلامة', 'אפליקציית הבטיחות', 'The Safety Officer app'))}</div>`,
    systems: `<div class="pk web">${win('sys-safety', 1194, 834, '', '', '', 'b')}${win('sys-saree3', 1440, 900, t('لوحة إدارة سريع', 'פאנל הניהול של Saree3', 'The Saree3 admin panel'), '', '', 'a')}</div>`,
    ai: art.slider(),
    automation: art.flow(),
    design: `<div class="pk des">${img('i-store', 760, 950, t('بوست: متجر إلكتروني', 'פוסט לרשתות', 'Social post'))}${img('g-hanger', 420, 1025, t('تعليقة باب', 'שלט לידית', 'Door hanger'))}${img('g-hungry', 760, 950, t('بوست: جوعان؟', 'פוסט לרשתות', 'Social post'))}${img('i-bot', 760, 760, t('بوست: رد آلي', 'פוסט לרשתות', 'Social post'))}</div>`,
    video: art.films(['kash', 'tahqiq', 'burtuqali']),
  };
  const panel = (s) => `<article class="pan ${ground[s.id]}${ground[s.id] === 'wallc' ? '' : ' dk'} p-${s.id}" id="s-${s.id}"><div class="in">
    <div class="pt"><h3>${t(s.name)}</h3><p class="lead">${t(s.lead)}</p>
      <ul class="names">${s.groups ? s.groups.map(([g, items]) => `<li>${t(g)} <b>${items.length}</b></li>`).join('') : s.items.map((it) => `<li>${it.t[i][0]}</li>`).join('')}</ul>
      <a class="btn" href="${href(s.id)}">${all[s.id]}</a></div>
    <div class="pv">${peek[s.id]}</div></div></article>`;

  // ---------- catalogue on a service page ----------
  const item = (s, it, n) => `<li><label><input type="checkbox" data-pick="${s.id}-${n}"><span class="it"><b>${it.t[i][0]}${it.live ? ` <small>${liveWord}</small>` : ''}</b><span>${it.t[i][1]}</span></span></label></li>`;
  const catalogue = (s) => {
    let n = 0;
    const list = (items) => `<ul class="items${s.id === 'automation' ? ' when' : ''}">${items.map((it) => item(s, it, n++)).join('')}</ul>`;
    const big = !!s.groups;
    const h = { web: t('شو بنبني', 'מה בונים', 'What we build'), apps: t('شو بنبني', 'מה בונים', 'What we build'), systems: t('شو بنبني', 'מה בונים', 'What we build'), ai: t('33 إشي بنعمله بالذكاء الاصطناعي', '33 דברים שעושים עם AI', '33 things we do with AI'), automation: t('30 أوتوميشن، اختار اللي بناسبك', '30 אוטומציות, בחרו מה מתאים', '30 automations to pick from'), design: t('شو بنصمّم', 'מה מעצבים', 'What we design'), video: t('شو بنعمل', 'מה יוצרים', 'What we make') }[s.id];
    return `<section class="sec wallc cat" id="all"><div class="in">
  <div class="ch"><h2>${h}</h2><div><p>${t('علّم على اللي بدك إياه، وابعثه برسالة وحدة.', 'סמנו מה שמעניין, ושלחו בהודעה אחת.', 'Tick what you want and send it in one message.')} ${s.all.some((x) => x.live) ? `<small class="lv">${liveWord}</small> ${t('يعني شغّال اسا بمشروع عملناه.', 'זה משהו שכבר עובד בפרויקט שלנו.', 'means it runs today in a project we built.')}` : ''}</p>${big ? `<label class="find"><span class="sr">${t('دوّر', 'חיפוש', 'Search')}</span><input type="search" placeholder="${t('دوّر: فاتورة، موعد، بوست…', 'חיפוש: חשבונית, תור, פוסט…', 'Search: invoice, booking, post…')}"></label>` : ''}</div></div>
  ${big ? s.groups.map(([g, items]) => `<section class="grp"><h3>${t(g)}</h3>${list(items)}</section>`).join('') : list(s.items)}
  ${big ? `<p class="none" hidden>${t('ما لقينا. احكيلنا شو بدك، وبنشوف كيف بنعمله.', 'לא מצאנו. ספרו לנו מה צריך, ונבדוק איך עושים.', 'Nothing found. Tell us what you need and we will see how to do it.')}</p>` : ''}
</div></section>`;
  };

  const bySector = (s) => {
    const col = secs.map((x) => x.does.find(([id]) => id === s.id)[1]);
    return `<section class="sec dk night bys"><div class="in"><h2>${t('حسب مصلحتك', 'לפי העסק שלכם', 'By your business')}</h2>
  <ul>${secs.map((x, n) => `<li><a href="${href('sectors')}#${x.id}"><b>${x.name}</b><span>${col[n]}</span>${go}</a></li>`).join('')}</ul></div></section>`;
  };

  // ---------- how we work, who we are ----------
  const steps = [
    [t('بتحكيلنا', 'מספרים לנו', 'You tell us'), t('رسالة واتساب أو مكالمة: شو بدك، ولمين.', 'הודעה בוואטסאפ או שיחה: מה צריך, ולמי.', 'A WhatsApp message or a call: what you need, and who it is for.')],
    [t('بتوصلك خطة وسعر', 'מקבלים תוכנית ומחיר', 'You get a plan and a price'), t('شو بنعمل، قديش بكلّف، وينتا بخلص. قبل ما نبدأ.', 'מה עושים, כמה זה עולה ומתי זה מוכן. לפני שמתחילים.', 'What we will do, what it costs and when it is done. Before we start.')],
    [t('بتجرّب وبتعدّل', 'מנסים ומתקנים', 'You try it and change it'), t('بنعطيك نسخة أولى تجرّبها بإيدك، وبنصلّح عليها.', 'מקבלים גרסה ראשונה לנסות, ואנחנו מתקנים.', 'We give you a first version to try, then fix it with your notes.')],
    [t('بنشغّله معك', 'עולים לאוויר יחד', 'We launch it with you'), t('بنرفعه، بنشرحلك كيف بشتغل، وبنضل عالخط.', 'מעלים, מסבירים איך זה עובד ונשארים זמינים.', 'We publish it, show you how it works and stay reachable.')],
  ];
  const how = `<section class="sec wallc" id="how"><div class="in">
  <h2>${t('كيف بنشتغل', 'איך עובדים איתנו', 'How we work')}</h2>
  <ol class="steps">${steps.map(([h, p], n) => `<li><b>${n + 1}</b><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
  <div class="who">${img('office', 1200, 807, t('مكتب Itekx، اللوجو عالحيط', 'המשרד של Itekx, הלוגו על הקיר', 'The Itekx office, with the logo on the wall'))}
    <p>${t(`ورا Itekx <b>عمر سليمان</b>، مهندس حاسوب من البعينة نجيدات، 6 سنين خبرة ببناء مواقع وتطبيقات وأنظمة. نفس الشخص اللي بتحكي معه هو اللي ببني. <a href="https://omar.itekx.co" ${ext}>السيرة الكاملة${out}</a>`,
    `מאחורי Itekx עומד <b>עומר סלימאן</b>, מהנדס מחשבים מבועיינה-נוג׳ידאת, עם 6 שנות ניסיון בבניית אתרים, אפליקציות ומערכות. מי שמדבר איתכם הוא גם מי שבונה. <a href="https://omar.itekx.co/he/" ${ext}>לתיק העבודות המלא${out}</a>`,
    `Behind Itekx is <b>Omar Suleiman</b>, a computer engineer from Bu’eine-Nujeidat with 6 years of building websites, apps and systems. The person you talk to is the person who builds. <a href="https://omar.itekx.co" ${ext}>Full portfolio${out}</a>`)}</p></div>
</div></section>`;

  const contact = `<section class="sec dk night n4 ask2" id="contact"><div class="in">
  <div><h2>${t('احكيلنا شو بدك', 'ספרו לנו מה צריך', 'Tell us what you need')}</h2>
    <p class="lead">${t('اختار، اكتب سطرين، وابعث بالواتساب.', 'בחרו, כתבו שתי שורות ושלחו בוואטסאפ.', 'Pick, write two lines and send it on WhatsApp.')}</p>
    <p>${t('أو بالإيميل:', 'או במייל:', 'Or by email:')} <a href="mailto:${MAIL}">${ltr(MAIL)}</a></p></div>
  <form id="ask" data-phone="${PHONE}" data-hi="${t('مرحبا Itekx', 'היי Itekx', 'Hi Itekx')}" data-from="${t('أنا من', 'העסק שלי:', 'I am from')}" data-in="${t('المجال:', 'תחום:', 'Field:')}" data-want="${t('بدي:', 'אני רוצה:', 'I want:')}" data-sep="${t('، ', ', ', ', ')}">
    <div class="two1"><label>${t('اسم مصلحتك', 'שם העסק', 'Business name')}<input type="text" name="biz" maxlength="40" autocomplete="organization"></label>
      <label>${t('القطاع', 'תחום', 'Sector')}<select name="sector"><option value="">${t('اختار', 'בחרו', 'Choose')}</option>${secs.map((s) => `<option value="${s.id}">${s.name}</option>`).join('')}<option value="other">${t('إشي ثاني', 'משהו אחר', 'Something else')}</option></select></label></div>
    <fieldset><legend>${t('بدي', 'אני רוצה', 'I want')}</legend>${services.map((s) => `<label><input type="checkbox" id="w-${s.id}" name="want" value="${t(s.one)}"${s.id === page ? ' checked' : ''}><span>${t(s.one)}</span></label>`).join('')}</fieldset>
    <ul class="picked" hidden></ul>
    <label>${t('احكيلنا أكثر (مش لازم)', 'עוד פרטים (לא חובה)', 'More details (optional)')}<textarea name="more" rows="3" placeholder="${t('مثلا: عندي محل ورد وبدي صفحة فيها أسعار وزر طلب', 'למשל: יש לי חנות פרחים ואני צריך דף עם מחירים וכפתור הזמנה', 'For example: I have a flower shop and need a page with prices and an order button')}"></textarea></label>
    <a class="btn send" href="https://wa.me/${PHONE}" ${ext}>${t('إرسال بالواتساب', 'שליחה בוואטסאפ', 'Send on WhatsApp')}</a>
  </form>
</div></section>`;

  // Names of every catalogue item, so a request can be read on any page.
  const names = Object.fromEntries(services.flatMap((s) => s.all.map((it, n) => [`${s.id}-${n}`, `${t(s.name)}: ${it.t[i][0]}`])));
  const data = { names, sectorNames: Object.fromEntries(secs.map((s) => [s.id, s.name])), remove: t('شيل', 'הסרה', 'Remove') };

  // ---------- pages ----------
  if (!page) {
    const words = [[t('موقع', 'אתר', 'Website'), 'web', href('web')], [t('تطبيق', 'אפליקציה', 'App'), 'apps', href('apps')], [t('بوت واتساب', 'בוט וואטסאפ', 'WhatsApp bot'), 'bot', href('ai')], [t('نظام إدارة', 'מערכת ניהול', 'Admin system'), 'systems', href('systems')], [t('أوتوميشن', 'אוטומציה', 'Automation'), 'automation', href('automation')], [t('إعلان فيديو', 'סרטון', 'Video ad'), 'video', href('video')], [t('هوية', 'מיתוג', 'Identity'), 'design', href('design')]];
    const job = (id, h, p, did, url, pic, cls) => `<li class="${cls}"><div class="jt"><h3>${h}</h3><p>${p}</p><ul class="for">${did.map((d) => `<li>${d}</li>`).join('')}</ul>${url}</div><div class="jp">${pic}</div></li>`;
    const body = `${hero({
      h1: t('شو بدك نبنيلك؟', 'מה לבנות לכם?', 'What should we build for you?'), words, tag: 1,
      sub: t('مواقع، تطبيقات، أنظمة، ذكاء اصطناعي، أوتوميشن، تصميم وفيديو. من الفكرة للتشغيل.', 'אתרים, אפליקציות, מערכות, AI, אוטומציות, עיצוב ווידאו. מהרעיון ועד ההפעלה.', 'Websites, apps, systems, AI, automations, design and video. From the idea to running.'),
      cta: `${waBtn}<a class="btn line" href="#try">${t('جرّبها على مصلحتك', 'נסו על העסק שלכם', 'Try it on your business')}</a>` })}
${scene(t('اكتب اسم مصلحتك، وشوفها.', 'כתבו את שם העסק, ותראו אותו.', 'Type your business name and see it.'), t('اختار القطاع، وكل إشي تحت بصير باسمك.', 'בחרו תחום, וכל מה שלמטה יופיע בשם שלכם.', 'Choose a sector and everything below takes your name.'))}
<section class="pans" id="services"><div class="in dk"><h2>${t('سبع خدمات، ومكتب واحد', 'שבעה שירותים, משרד אחד', 'Seven services, one office')}</h2></div>${services.map(panel).join('')}</section>
<section class="sec dk night n1" id="work"><div class="in"><h2>${t('أعمال شغّالة', 'עבודות שעובדות', 'Work that is running')}</h2>
  <ul class="jobs">${job('saree3', t('سريع', 'Saree3', 'Saree3'), t('تطبيق توصيل لأكثر من 60 محل.', 'אפליקציית משלוחים ליותר מ-60 עסקים.', 'A delivery app for more than 60 shops.'), t(['موقع', 'تطبيق', 'نظام إدارة', 'ذكاء اصطناعي', 'أوتوميشن', 'حملة وفيديو'], ['אתר', 'אפליקציה', 'מערכת ניהול', 'AI', 'אוטומציות', 'קמפיין ווידאו'], ['Site', 'App', 'Admin system', 'AI', 'Automations', 'Campaign and video']), link(`${href('work')}#saree3`, t('شوف كل الشغل', 'לכל העבודה', 'See all of it')), img('web-saree3', 1280, 800, t('صفحة سريع', 'האתר של Saree3', 'The Saree3 site')) + phone('app-saree3-home', 640, 1422, t('تطبيق سريع', 'אפליקציית Saree3', 'The Saree3 app')), 'j1')}
  ${job('safety', t('تطبيق السلامة', 'ממונה בטיחות', 'Safety Officer'), t('تفتيش ورشات بناء من التلفون، وتقرير PDF بآخر الزيارة.', 'ביקורת באתרי בנייה מהטלפון, ודו״ח PDF בסוף הביקור.', 'Building site inspection by phone, with a PDF report at the end.'), t(['تطبيق بلا إنترنت', 'نظام إدارة', 'تقارير'], ['אפליקציה בלי רשת', 'מערכת ניהול', 'דו״חות'], ['Offline app', 'Admin system', 'Reports']), link(`${href('work')}#safety`, t('شوف التطبيق', 'לאפליקציה', 'See the app')), img('sys-safety', 1194, 834, t('لوحة السلامة', 'מערכת הבטיחות', 'The safety system')), 'j2')}
  ${job('fajr', t('رجال الفجر', 'ריג׳אל אל-פג׳ר', 'Rijal al-Fajr'), t('حضور لبرنامج أهلي 21 يوم، ببطاقات QR.', 'נוכחות לתוכנית קהילתית של 21 יום, עם כרטיסי QR.', 'Attendance for a 21-day community programme, with QR cards.'), t(['موقع', 'بطاقات', 'هوية ومطبوعات'], ['אתר', 'כרטיסים', 'מיתוג ודפוס'], ['Site', 'Cards', 'Identity and print']), link(`${href('work')}#fajr`, t('شوف البرنامج', 'לתוכנית', 'See the programme')), img('web-fajr', 1100, 688, t('موقع رجال الفجر', 'האתר של ריג׳אל אל-פג׳ר', 'The Rijal al-Fajr site')), 'j3')}</ul>
</div></section>
${how}
${contact}`;
    return frame(k, { page, body, data: { ...data, ...sceneData }, title: t('Itekx | مواقع، تطبيقات، ذكاء اصطناعي وأوتوميشن', 'Itekx | אתרים, אפליקציות, AI ואוטומציות', 'Itekx | Websites, apps, AI and automations'), desc: t('بنصمّم وبنبرمج وبنشغّل: مواقع، تطبيقات، أنظمة إدارة، ذكاء اصطناعي، أوتوميشن، تصميم وفيديو. اكتب اسم مصلحتك وشوفها قدامك.', 'מעצבים, מפתחים ומפעילים: אתרים, אפליקציות, מערכות ניהול, AI, אוטומציות, עיצוב ווידאו. כתבו את שם העסק ותראו אותו מולכם.', 'We design, build and run websites, apps, admin systems, AI, automations, design and video. Type your business name and see it in front of you.') });
  }

  const s = svc(page);
  if (s) {
    const extra = {
      web: t('بالعربي والعبري والإنجليزي، مع زر بوصّل الزبون لعندك.', 'בערבית, בעברית ובאנגלית, עם כפתור שמביא את הלקוח אליכם.', 'In Arabic, Hebrew and English, with a button that brings the customer to you.'),
      apps: t('مع إشعارات، خرائط، دفع، وشغل بلا إنترنت إذا لازم.', 'עם התראות, מפות, תשלום, ועבודה בלי אינטרנט כשצריך.', 'With notifications, maps, payment, and offline work when you need it.'),
      systems: t('طلبات، مخزون، زباين، موظفين وحسابات.', 'הזמנות, מלאי, לקוחות, עובדים וחשבונות.', 'Orders, stock, customers, staff and accounts.'),
      ai: t('بجاوب زباينك، بقرأ ورقك، بكتب، بصوّر وبحكي.', 'עונה ללקוחות, קורא מסמכים, כותב, יוצר תמונות ומדבר.', 'It answers customers, reads papers, writes, makes images and speaks.'),
      automation: t('بنربط الأدوات اللي عندك ببعض، بلا نسخ ولصق.', 'מחברים בין הכלים שכבר יש לכם, בלי העתק-הדבק.', 'We connect the tools you already have, with no copy and paste.'),
      design: t('للسوشيال وللمطبعة، وكل ملف بطلع جاهز لمكانه.', 'לרשתות ולדפוס, וכל קובץ מוכן למקום שלו.', 'For social and for print, each file ready for its place.'),
      video: t('سيناريو، مشاهد بالـAI، تعليق صوتي ومونتاج.', 'תסריט, סצנות ב-AI, קריינות ועריכה.', 'Script, AI scenes, voice-over and editing.'),
    }[page];
    const sample = { web: t('مواقع عملناها', 'אתרים שעשינו', 'Sites we made'), apps: t('تطبيقات عملناها', 'אפליקציות שעשינו', 'Apps we made'), systems: t('أنظمة عملناها', 'מערכות שעשינו', 'Systems we made'), ai: t('جرّبه اسا', 'נסו עכשיו', 'Try it now'), automation: t('شوف كيف بمشي', 'ככה זה זז', 'Watch it run'), design: t('تصاميم عملناها', 'עיצובים שעשינו', 'Designs we made'), video: t('فيديوهات عملناها', 'סרטונים שעשינו', 'Videos we made') }[page];
    const g = page === 'automation' ? 'plum' : ground[page];
    const demo = `<section class="sec dk ${g} n2" id="samples"><div class="in"><h2>${sample}</h2>${art[page]()}</div></section>`;
    const body = `${hero({ small: 1, wordIsTitle: 1, words: [[t(s.name), page]], sub: `<b>${t(s.lead)}</b> ${extra}`, cta: `${waBtn}<a class="btn line" href="#all">${t('شو في جوّا؟', 'מה יש בפנים?', 'See what is inside')}</a>` })}
${s.groups ? demo + catalogue(s) : catalogue(s) + demo}
${bySector(s)}
${contact}`;
    return frame(k, { page, body, data, title: t(s.name), desc: `${t(s.lead)} ${extra}` });
  }

  if (page === 'sectors') {
    const to = { ar: (c) => `ل${c}؟`, he: (c) => `${c.replace(/^ה/, 'ל')}?`, en: (c) => `${c[0].toLowerCase()}${c.slice(1)}?` }[lang];
    const body = `${hero({ small: 1, h1: t('شو بنبني', 'מה בונים', 'What do we build for'), words: secs.map((x) => [to(x.call), x.id]), quiet: 1, sub: t('عشر قطاعات، ولكل واحد سبع حلول. اختار قطاعك.', 'עשרה תחומים, ולכל אחד שבעה פתרונות. בחרו את שלכם.', 'Ten sectors with seven solutions each. Choose yours.'), cta: '' })}
<nav class="jump" aria-label="${t('القطاعات', 'תחומים', 'Sectors')}"><div class="in">${secs.map((x) => `<a href="#${x.id}" style="--c:${x.c}">${x.name}</a>`).join('')}</div></nav>
<div class="bands">${secs.map((x, n) => `<section class="band" id="${x.id}" style="${vars(x)}"><div class="in"><div class="bt">${sign(x)}<h2>${x.name}</h2>${x.note ? `<p class="nt">${x.note}</p>` : ''}<p class="pain">${x.pain}</p>
  <div class="bs"><div inert>${site(x, x.k.brand)}</div><div inert>${app(x, x.k.brand)}</div></div></div>
  <div><ul class="does">${x.does.map(([id, text]) => `<li><a href="${href(id)}">${name(id)}</a><span>${text}</span></li>`).join('')}</ul>
  ${x.proof ? `<p class="proof"><a href="${x.proof[1][0] === '/' ? href('work') + '#safety' : x.proof[1]}"${x.proof[1][0] === '/' ? '' : ` ${ext}`}>${x.proof[0]}${x.proof[1][0] === '/' ? '' : out}</a></p>` : ''}
  <p class="ba2"><button type="button" class="btn" data-show="${x.id}">${t('شوفه باسم مصلحتك', 'לראות בשם העסק שלכם', 'See it with your name')}</button><a class="to" href="#contact" data-sector="${x.id}">${t('بدي هيك', 'אני רוצה כזה', 'I want this')}${go}</a></p></div></div></section>`).join('')}</div>
${scene(t('اكتب اسم مصلحتك، وشوفها.', 'כתבו את שם העסק, ותראו אותו.', 'Type your business name and see it.'), t('كل إشي تحت بصير باسمك.', 'כל מה שלמטה יופיע בשם שלכם.', 'Everything below takes your name.'))}
${contact}`;
    return frame(k, { page, body, data: { ...data, ...sceneData }, title: t('القطاعات', 'תחומים', 'Sectors'), desc: t('مطاعم، محلات، عيادات، صالونات، كراجات، مقاولين، مكاتب، تعليم، مناسبات وجمعيات: شو بنبني لكل قطاع.', 'מסעדות, חנויות, מרפאות, מספרות, מוסכים, קבלנים, משרדים, חינוך, אירועים ועמותות: מה בונים לכל תחום.', 'Restaurants, shops, clinics, salons, garages, contractors, offices, education, events and nonprofits: what we build for each.') });
  }

  // work
  const case1 = (id, g, h, p, facts, inner) => `<section class="sec dk ${g} case" id="${id}"><div class="in"><header class="head"><h2>${h}</h2><div><p class="lead">${p}</p><ul class="for">${facts.map((f) => `<li>${f}</li>`).join('')}</ul></div></header>${inner}</div></section>`;
  const sp = (n, w, h, alt) => img(n, w, h, alt);
  const body = `${hero({ small: 1, wordIsTitle: 1, words: [[t('أعمالنا', 'העבודות', 'Our work'), 'design']], sub: t('مشاريع شغّالة وناس بتستعملها، وكل إشي فيها طلع من عنا.', 'פרויקטים שעובדים ואנשים משתמשים בהם, והכול נעשה אצלנו.', 'Running projects that people use, made here from start to end.'), cta: '' })}
${case1('saree3', 'night n1', t('سريع', 'Saree3', 'Saree3'), t('تطبيق توصيل لأكثر من 60 محل: الموقع، التطبيق، لوحة الإدارة، والحملة.', 'אפליקציית משלוחים ליותר מ-60 עסקים: האתר, האפליקציה, הפאנל והקמפיין.', 'A delivery app for more than 60 shops: the site, the app, the admin panel and the campaign.'),
    t(['إشعارات وتتبّع على الخريطة', 'طباعة الطلب عند المحل', 'منيو من رسالة واتساب بالـAI', 'تحسين صور الأكل بالـAI'], ['התראות ומעקב על המפה', 'הדפסת ההזמנה בעסק', 'תפריט מהודעת וואטסאפ עם AI', 'שיפור תמונות אוכל עם AI'], ['Notifications and map tracking', 'Orders print at the shop', 'Menu from a WhatsApp message with AI', 'Food photos improved with AI']),
    `<div class="lay">${win('web-saree3', 1280, 800, t('صفحة سريع', 'האתר של Saree3', 'The Saree3 site'), siteCap('saree3app.net', t('الموقع', 'האתר', 'The site'), 'https://saree3app.net'), 'https://saree3app.net', 'l1')}<div class="l2">${phone('app-saree3-home', 640, 1422, t('الشاشة الرئيسية', 'מסך הבית', 'Home screen'))}${phone('app-saree3-tracking', 640, 1422, t('تتبّع الطلب', 'מעקב הזמנה', 'Order tracking'))}<p><a href="https://apps.apple.com/app/id6780177033" ${ext}>App Store</a> <a href="https://play.google.com/store/apps/details?id=net.iblox.fast" ${ext}>Google Play</a></p></div></div>
    <div class="strip5">${sp('g-hungry', 760, 950, t('بوست: جوعان؟', 'פוסט לרשתות', 'Social post'))}${sp('g-rain', 760, 950, t('بوست: برا بتشتي؟', 'פוסט לרשתות', 'Social post'))}${sp('g-hanger', 420, 1025, t('تعليقة باب', 'שלט לידית', 'Door hanger'))}${sp('g-rx', 620, 875, t('مطبوعة', 'עלון מודפס', 'Printed flyer'))}${sp('g-ticket', 520, 1093, t('مطبوعة', 'עלון מודפס', 'Printed flyer'))}</div>${art.films()}
    ${win('sys-saree3', 1440, 900, t('لوحة إدارة سريع', 'פאנל הניהול של Saree3', 'The Saree3 admin panel'), `<b>${t('لوحة الإدارة', 'פאנל הניהול', 'The admin panel')}</b> <span>${t('الأرقام والأسماء هون تجريبية', 'המספרים והשמות כאן להדגמה', 'The numbers and names here are demo data')}</span>`, '', 'full')}`)}
${case1('safety', 'navy n2', t('تطبيق السلامة', 'ממונה בטיחות', 'Safety Officer'), t('مفتش السلامة بصوّر، بأشّر، وبطلع من الورشة والتقرير جاهز.', 'ממונה הבטיחות מצלם, מסמן, ויוצא מהאתר עם דו״ח מוכן.', 'The safety officer takes a photo, marks it and leaves the site with the report ready.'),
    t(['بشتغل بلا إنترنت', 'تأشير على الصورة', 'تقرير PDF', 'تلفون وتابلت'], ['עובד בלי אינטרנט', 'סימון על תמונה', 'דו״ח PDF', 'טלפון וטאבלט'], ['Works offline', 'Photo markup', 'PDF report', 'Phone and tablet']),
    `<div class="lay s">${win('sys-safety', 1194, 834, t('لوحة السلامة عالتابلت', 'מערכת הבטיחות בטאבלט', 'The safety system on a tablet'), '', '', 'l1')}<div class="l2">${phone('app-safety-home', 390, 844, t('الشاشة الرئيسية', 'מסך הבית', 'Home screen'))}${phone('app-safety-markup', 390, 844, t('تأشير على صورة', 'סימון על תמונה', 'Marking a photo'))}</div></div><p class="note">${t('الأرقام والأسماء بهالشاشات تجريبية.', 'המספרים והשמות במסכים האלה הם להדגמה.', 'The numbers and names on these screens are demo data.')}</p>`)}
${case1('fajr', 'plum n3', t('رجال الفجر', 'ריג׳אל אל-פג׳ר', 'Rijal al-Fajr'), t('برنامج أهلي 21 يوم بثلاث مساجد. كل مشترك معه بطاقة، والمتطوع بمسحها عالباب.', 'תוכנית קהילתית של 21 יום בשלושה מסגדים. לכל משתתף כרטיס, ומתנדב סורק אותו בכניסה.', 'A 21-day community programme in three mosques. Everyone has a card, and a volunteer scans it at the door.'),
    t(['موقع وتسجيل', 'بطاقات QR', 'جدول حضور', 'هوية ومطبوعات'], ['אתר והרשמה', 'כרטיסי QR', 'טבלת נוכחות', 'מיתוג ודפוס'], ['Site and sign-up', 'QR cards', 'Attendance table', 'Identity and print']),
    `<div class="lay f">${win('web-fajr', 1100, 688, t('موقع رجال الفجر', 'האתר של ריג׳אל אל-פג׳ר', 'The Rijal al-Fajr site'), siteCap('fajr.itekx.co', t('الموقع', 'האתר', 'The site'), 'https://fajr.itekx.co'), 'https://fajr.itekx.co', 'l1')}<div class="l2">${sp('g-saturday', 760, 930, t('برنامج فعالية', 'לוח אירוע', 'Event programme'))}${sp('g-green', 760, 570, t('ملخص مصوّر لبرنامج', 'דף מידע מעוצב', 'Illustrated summary'))}</div></div>`)}
${case1('more', 'night n1', t('وكمان', 'ועוד', 'And more'), t('هوية Itekx وبوستاتها، وبورتفوليو شخصي، ونموذج نظام لمحل تلفونات.', 'המיתוג והפוסטים של Itekx, תיק עבודות אישי, ואב טיפוס של מערכת לחנות טלפונים.', 'The Itekx identity and posts, a personal portfolio and a prototype system for a phone shop.'), [],
    `<div class="strip5 i">${sp('i-store', 760, 950, t('بوست: متجر إلكتروني', 'פוסט לרשתות', 'Social post'))}${sp('i-menu', 760, 950, t('بوست: منيو إلكتروني', 'פוסט לרשתות', 'Social post'))}${sp('i-globe', 760, 950, t('بوست: ليش لازم يكون عندك موقع؟', 'פוסט לרשתות', 'Social post'))}</div>
    <div class="duo">${win('web-omar', 1100, 688, t('بورتفوليو شخصي', 'תיק עבודות אישי', 'A personal portfolio'), siteCap('omar.itekx.co', t('بورتفوليو شخصي بلغتين', 'תיק עבודות אישי בשתי שפות', 'Personal portfolio in two languages'), 'https://omar.itekx.co'), 'https://omar.itekx.co')}${win('sys-shop', 1200, 756, t('نظام محل تلفونات', 'מערכת לחנות טלפונים', 'A phone shop system'), `<b>${t('نظام محل تلفونات', 'מערכת לחנות טלפונים', 'Phone shop system')}</b> <span>${t('نموذج تجريبي', 'אב טיפוס', 'Prototype')}</span>`)}</div>`)}
${contact}`;
  return frame(k, { page, body, data, title: t('أعمالنا', 'עבודות', 'Work'), desc: t('سريع، تطبيق السلامة، رجال الفجر، وتصاميم وفيديوهات عملناها.', 'Saree3, ממונה בטיחות, ריג׳אל אל-פג׳ר, עיצובים וסרטונים שעשינו.', 'Saree3, Safety Officer, Rijal al-Fajr, and designs and videos we made.') });
}
