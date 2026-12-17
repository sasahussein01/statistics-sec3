import { figure } from './figures.js';

/* ---------- أيقونات (مرسومة يدويًا، خط واحد متسق) ---------- */
const P = {
  book: '<path d="M5 5.2A2.2 2.2 0 0 1 7.2 3H19v14.5H7.2A2.2 2.2 0 0 0 5 19.7z"/><path d="M5 19.7A2.2 2.2 0 0 1 7.2 17.5H19V21H7.2A2.2 2.2 0 0 1 5 18.8z"/><path d="M9.2 7.5h6"/>',
  bookF: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z" fill="currentColor" stroke="none"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H19" stroke="var(--secondary-container)"/>',
  quiz: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9.5 9.2a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.5v.4"/><circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none"/>',
  quizF: '<rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor" stroke="none"/><path d="M9.5 9.2a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.5v.4" stroke="var(--secondary-container)"/><circle cx="12" cy="16.6" r="1" fill="var(--secondary-container)" stroke="none"/>',
  chat: '<path d="M20 12.5c0 4-3.6 7-8 7-1 0-2-.15-2.9-.45L4.5 21l1.2-3.6C4.3 16.1 3.6 14.4 3.6 12.5c0-4 3.6-7 8.4-7s8 3 8 7z"/>',
  chatF: '<path d="M20 12.5c0 4-3.6 7-8 7-1 0-2-.15-2.9-.45L4.5 21l1.2-3.6C4.3 16.1 3.6 14.4 3.6 12.5c0-4 3.6-7 8.4-7s8 3 8 7z" fill="currentColor" stroke="none"/>',
  chart: '<path d="M4 20h16"/><rect x="5.5" y="12" width="3.4" height="5.5" rx="1.2"/><rect x="10.3" y="7" width="3.4" height="10.5" rx="1.2"/><rect x="15.1" y="10" width="3.4" height="7.5" rx="1.2"/>',
  chartF: '<rect x="5.5" y="12" width="3.4" height="5.5" rx="1.2" fill="currentColor" stroke="none"/><rect x="10.3" y="7" width="3.4" height="10.5" rx="1.2" fill="currentColor" stroke="none"/><rect x="15.1" y="10" width="3.4" height="7.5" rx="1.2" fill="currentColor" stroke="none"/><path d="M4 20h16"/>',
  back: '<path d="M9 5l7 7-7 7"/>',
  chev: '<path d="M15 5l-7 7 7 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  checkCircle: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.3l2.4 2.4 4.6-4.9"/>',
  flame: '<path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-2 1-3.6 1-3.6S8.5 10 9.6 11c1-2.4 2.4-5 2.4-8z"/>',
  play: '<path d="M8 5.5l10 6.5-10 6.5z"/>',
  spark: '<path d="M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  send: '<path d="M4.5 12l15-7-5.5 15-2.6-5.9z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  refresh: '<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M19 4.5V10h-5.3"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.5A2.5 2.5 0 0 0 8 10M16 5.5h2.5A2.5 2.5 0 0 1 16 10"/><path d="M12 13v3.5M9 20h6"/>',
  bulb: '<path d="M9.5 18h5M10 20.5h4"/><path d="M12 3.5a5.5 5.5 0 0 0-3 10.1V16h6v-2.4a5.5 5.5 0 0 0-3-10.1z"/>',
  pen: '<path d="M15.5 4.5l4 4L9 19H5v-4z"/><path d="M13.5 6.5l4 4"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  layers: '<path d="M12 3l8 4.5-8 4.5-8-4.5z"/><path d="M4 12l8 4.5 8-4.5"/><path d="M4 16.5l8 4.5 8-4.5"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8.2" r=".9" fill="currentColor" stroke="none"/>',
  timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M9.5 3h5"/>'
};
const icon = (n, s = 24, extra = '') =>
  `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${P[n] || ''}</svg>`;

/* ---------- أدوات ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s = '') => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const n2 = v => `<span class="num">${v}</span>`;
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const todayISO = () => new Date().toISOString().slice(0, 10);
const AR_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
/* جمع عربي سليم: مفرد / مثنى / 3-10 / 11+ */
const pl = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10) ? few : many;
const PL = {
  lesson: n => pl(n, 'درس', 'درسان', 'دروس', 'درسًا'),
  q: n => pl(n, 'سؤال', 'سؤالان', 'أسئلة', 'سؤالًا'),
  day: n => pl(n, 'يوم', 'يومان', 'أيام', 'يومًا'),
  min: n => pl(n, 'دقيقة', 'دقيقتان', 'دقائق', 'دقيقة'),
  try: n => pl(n, 'محاولة', 'محاولتان', 'محاولات', 'محاولة')
};
/* المثنى في العربي شايل العدد بنفسه، فمنكتبش الرقم معاه */
const qty = (n, kind) => n === 2 ? PL[kind](2) : `<span class="num">${n}</span> ${PL[kind](n)}`;

/* ---------- الحالة ---------- */
const KEY = 'ihsa3.v1';
const blank = () => ({ completed: {}, last: null, attempts: [], days: [], chat: [], ctx: null, seen: {} });
let S = blank();
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };
function markDay() { const d = todayISO(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-120); save(); } }
function streak() {
  if (!S.days.length) return 0;
  const set = new Set(S.days), d = new Date(); let n = 0;
  if (!set.has(todayISO())) d.setDate(d.getDate() - 1);
  for (; ;) {
    const k = d.toISOString().slice(0, 10);
    if (!set.has(k)) break;
    n++; d.setDate(d.getDate() - 1);
  }
  return n;
}

/* ---------- بيانات المنهج ---------- */
let DATA = { units: [] };
const unitOf = id => DATA.units.find(u => u.id === id);
const lessonOf = (uid, lid) => (unitOf(uid)?.lessons || []).find(l => l.id === lid);
const allLessons = () => DATA.units.flatMap(u => u.lessons.map(l => ({ ...l, uid: u.id, uname: u.title })));
const doneCount = u => u.lessons.filter(l => S.completed[u.id + '/' + l.id]).length;
const totalDone = () => DATA.units.reduce((n, u) => n + doneCount(u), 0);
const totalLessons = () => DATA.units.reduce((n, u) => n + u.lessons.length, 0);

/* ---------- عناصر واجهة ---------- */
function ring(value, size = 46, stroke = 4.5) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - value / 100);
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}">
      <circle class="track" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${stroke}"/>
      <circle class="fill" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${stroke}"
        stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
    </svg>
    <span class="val">${value}<small style="font-size:.62em">٪</small></span></div>`;
}
const heroArt = (seed = 0) => `<svg class="art" viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="${34 + seed * 6}" cy="42" r="26" fill="currentColor" opacity=".10"/>
  <circle cx="${78 - seed * 4}" cy="70" r="34" fill="currentColor" opacity=".07"/>
  <g fill="none" stroke="currentColor" stroke-width="2.4" opacity=".42" stroke-linecap="round">
    <path d="M22 92 L46 70 L62 80 L94 44"/>
    <circle cx="46" cy="70" r="3.4" fill="currentColor"/><circle cx="62" cy="80" r="3.4" fill="currentColor"/><circle cx="94" cy="44" r="3.4" fill="currentColor"/>
  </g></svg>`;

/* ---------- التوجيه ---------- */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const main = $('#main');
let current = '/';
function go(path, replace) {
  if (location.hash.slice(1) === path) return route();
  if (replace) location.replace('#' + path); else location.hash = path;
}
function parse() {
  const h = (location.hash || '#/').slice(1) || '/';
  const p = h.split('/').filter(Boolean);
  return { p, h };
}
function paint(html, { nav = true, after } = {}) {
  const draw = () => {
    main.innerHTML = html;
    main.className = 'view' + (nav ? '' : ' no-nav') + (current === '/assistant' ? ' chat-view' : '');
    document.body.classList.toggle('chat-mode', current === '/assistant');
    $('#navbar').classList.toggle('hide', !nav);
    $('#navbar').innerHTML = navHTML();
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.focus({ preventScroll: true });
    after?.();
  };
  if (document.startViewTransition && !reduced) document.startViewTransition(draw);
  else draw();
}

const NAV = [
  ['/lessons', 'الدروس', 'book', 'bookF'],
  ['/tests', 'الاختبارات', 'quiz', 'quizF'],
  ['/assistant', 'المساعد', 'chat', 'chatF'],
  ['/progress', 'تقدمي', 'chart', 'chartF']
];
function navHTML() {
  return NAV.map(([path, label, o, f]) => {
    const active = isActive(path);
    return `<button class="nav-item" data-go="${path}" ${active ? 'aria-current="page"' : ''}>
      <span class="pill">${icon(active ? f : o, 22)}</span><span>${label}</span></button>`;
  }).join('');
}
function isActive(path) {
  const h = current;
  if (path === '/lessons') return h === '/' || h.startsWith('/unit') || h.startsWith('/lesson') || h.startsWith('/quiz') || h.startsWith('/exam');
  if (path === '/tests') return h.startsWith('/tests');
  return h.startsWith(path);
}

const TIPS = [
  'المتوسط بيتأثر بالقيم الشاذة، والوسيط لأ — لو فيه قيمة واحدة كبيرة جدًا استخدم الوسيط.',
  'قبل ما تحسب أي مقياس، رتّب البيانات تصاعديًا. ترتيب واحد بيوفر عليك نص الحل.',
  'احتمال أي حدث لازم يكون بين 0 و1. لو طلع أكبر من 1 يبقى فيه خطأ في العد.',
  'في السحب بدون رد، عدد الحالات بيقل في كل مرحلة — ركّز على ده في الاحتمال الشرطي.',
  'التباين = مربع الانحراف المعياري. لو طُلب واحد منهم والثاني موجود، الحل سطر واحد.',
  'مجموع التكرارات في أي جدول لازم يساوي عدد المفردات. راجعه قبل ما تكمل.',
  'معامل الاختلاف يستخدم للمقارنة بين مجموعتين بوحدات مختلفة، مش الانحراف المعياري وحده.'
];

/* ---------- الشاشة الرئيسية ---------- */
function screenHome() {
  const total = totalLessons(), done = totalDone(), p = pct(done, total);
  const st = streak();
  const last = S.last && lessonOf(S.last.uid, S.last.lid);
  const nextL = allLessons().find(l => !S.completed[l.uid + '/' + l.id]) || allLessons()[0];
  const cont = last ? { uid: S.last.uid, lid: S.last.lid, l: last } : nextL ? { uid: nextL.uid, lid: nextL.id, l: nextL } : null;
  const contUnit = cont ? unitOf(cont.uid) : null;

  const units = DATA.units.map((u, i) => {
    const d = doneCount(u), q = pct(d, u.lessons.length);
    return `<button class="unit" data-go="/unit/${u.id}">
      ${ring(q, 48)}
      <div class="txt">
        <div class="n">الوحدة ${['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'][i] || i + 1}</div>
        <h3>${esc(u.title)}</h3>
        <div class="meta">
          <span>${icon('layers', 14)} ${qty(u.lessons.length, 'lesson')}</span>
          <span>${icon('quiz', 14)} ${qty(u.lessons.reduce((a, l) => a + (l.quiz?.length || 0), 0), 'q')}</span>
          <span>${icon('checkCircle', 14)} ${n2(d)} مكتمل</span>
        </div>
      </div>
    </button>`;
  }).join('');

  return `<div class="screen">
    <div class="hello">
      <div class="row">
        <div>
          <div class="hi">إحصاء — الصف الثالث الثانوي</div>
          <h1>أهلاً يا مصطفى</h1>
        </div>
        <div class="streak" title="أيام متتالية من المذاكرة">${icon('flame', 17)} <span class="num">${st}</span> ${PL.day(st)}</div>
      </div>
    </div>
    ${cont ? `<button class="continue" data-go="/lesson/${cont.uid}/${cont.lid}">
      ${heroArt(1)}
      <div class="kicker">${last ? 'أكمل من حيث توقفت' : 'ابدأ من هنا'}</div>
      <div class="title">${esc(cont.l.title)}</div>
      <div class="meta">${icon('book', 14)} ${esc(contUnit?.title || '')} · <span class="num">${pct(doneCount(contUnit), contUnit.lessons.length)}٪</span></div>
      <span class="go">${icon('play', 20)}</span>
    </button>` : ''}
    <div class="stats-row">
      <div class="stat"><b>${n2(p)}<small style="font-size:.6em">٪</small></b><span>إتمام المنهج</span></div>
      <div class="stat"><b><span class="num">${done}/${total}</span></b><span>دروس مكتملة</span></div>
      <div class="stat"><b>${n2(S.attempts.length)}</b><span>اختبارات</span></div>
    </div>
    <div class="sec-head"><h2>الوحدات</h2><span class="link">${qty(total, 'lesson')}</span></div>
    ${units || '<p class="msg bot">جارٍ تحميل المنهج…</p>'}
    <div class="tip">${icon('bulb', 18)}
      <div><b>نصيحة سريعة</b><span>${esc(TIPS[new Date().getDate() % TIPS.length])}</span></div>
    </div>
  </div>`;
}

/* ---------- شاشة الوحدة ---------- */
function screenUnit(uid) {
  const u = unitOf(uid);
  if (!u) return screenHome();
  const d = doneCount(u), q = pct(d, u.lessons.length);
  const rows = u.lessons.map((l, i) => {
    const done = !!S.completed[uid + '/' + l.id];
    return `<button class="lesson-row ${done ? 'done' : ''}" data-go="/lesson/${uid}/${l.id}" style="view-transition-name:lesson-${uid}-${l.id}">
      <span class="idx">${done ? icon('check', 16) : n2(i + 1)}</span>
      <span class="txt">
        <h4>${esc(l.title)}</h4>
        <span class="meta">${l.pages ? `<span>ص <span class="num">${l.pages[0]}–${l.pages[1]}</span></span><i class="dot"></i>` : ''}
          <span>${n2(l.quiz?.length || 0)} سؤال</span>${done ? `<i class="dot"></i><span>مكتمل</span>` : ''}</span>
      </span>
      ${icon('chev', 20, 'class="chev"')}
    </button>`;
  }).join('');
  return `<header class="appbar"><button class="iconbtn" data-back aria-label="رجوع">${icon('back', 24)}</button>
      <div class="ttl"><h1>${esc(u.title)}</h1><div class="sub"><span class="num">${d}</span> من ${qty(u.lessons.length, 'lesson')} مكتملة</div></div></header>
    <div class="screen">
      <div class="hero-progress">${ring(q, 64, 6)}
        <div class="t"><h2>تقدّمك في الوحدة</h2><p>${q >= 100 ? 'خلصت الوحدة كلها. جرّب الامتحان التجريبي.' : `فاضل ${qty(u.lessons.length - d, 'lesson')} وتكون خلصت الوحدة.`}</p></div>
      </div>
      <div class="sec-head"><h2>الدروس</h2></div>
      <div class="card" style="padding:4px 6px">${rows}</div>
      <div class="sec-head"><h2>اختبر نفسك</h2></div>
      <button class="exam-card" data-go="/exam/${uid}">
        <span class="icw">${icon('timer', 22)}</span>
        <span class="txt"><b>امتحان الوحدة التجريبي</b><span>${qty(u.lessons.reduce((a, l) => a + (l.quiz?.length || 0), 0), 'q')} · بمراجعة الأخطاء</span></span>
        ${icon('chev', 20)}
      </button>
    </div>`;
}

/* ---------- نص منسّق ---------- */
/* سطر معادلة: رموز رياضية وأقل من كلمة عربية حقيقية → يُعرض كسطر LTR */
const isFormula = l => /[=÷√Σ^²×]/.test(l) && !/[\u0600-\u06FF]{4,}/.test(l.replace(/[سص]/g, ''));
function prose(txt = '') {
  return String(txt).split(/\n{2,}/).map(p => {
    const t = p.trim();
    if (!t) return '';
    const lines = t.split('\n');
    if (lines.length > 1 && lines.every(l => /^\s*[-•*]\s+/.test(l))) {
      return `<ul style="margin:10px 0;padding-inline-start:20px">${lines.map(l => `<li>${fmt(l.replace(/^\s*[-•*]\s+/, ''))}</li>`).join('')}</ul>`;
    }
    return `<p>${lines.map(l => isFormula(l) ? `<span class="eqline" dir="ltr">${esc(l.trim())}</span>` : fmt(l)).join('<br>')}</p>`;
  }).join('');
}
const NUMRUN = /[0-9٠-٩][0-9٠-٩\s.,،٪%×÷+\-=<>≤≥:()\/]*[0-9٠-٩٪%]|[0-9٠-٩]/g;
const fmt = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(NUMRUN, m => `<span class="num">${m}</span>`);
const words = l => [l.summary, ...(l.sections || []).map(s => s.body), ...(l.examples || []).map(e => e.body), ...(l.keyPoints || [])].join(' ').split(/\s+/).filter(Boolean).length;
const readMin = l => Math.max(2, Math.round(words(l) / 150));

/* ---------- اختيار الشكل المناسب للموضوع ---------- */
const FIG_RULES = [
  [/ارتباط|انحدار|انتشار|خط الاتجاه/, 'scatter', 'شكل توضيحي لمخطط الانتشار وخط الاتجاه'],
  [/فن|اتحاد|تقاطع|متنافي|حدثين/, 'venn', 'شكل توضيحي لعلاقة الحدثين'],
  [/شجرة|شرطي/, 'tree', 'شكل توضيحي لشجرة الاحتمالات'],
  [/مدرج|فئات|تبويب تكراري/, 'histogram', 'شكل توضيحي للمدرج التكراري'],
  [/طبيعي|اعتدال|منحنى/, 'normal', 'شكل توضيحي للمنحنى الطبيعي'],
  [/تشتت|انحراف|تباين/, 'normal', 'شكل توضيحي لانتشار القيم حول المتوسط'],
  [/دائري|نسب/, 'pie', 'شكل توضيحي للتوزيع النسبي'],
  [/متوسط|وسيط|منوال|نزعة/, 'bars', 'شكل توضيحي لمقارنة القيم'],
  [/متغير عشوائي|توزيع/, 'linechart', 'شكل توضيحي لتغير القيم']
];
function autoFigure(sec) {
  const t = (sec.heading || '') + ' ' + (sec.body || '').slice(0, 240);
  for (const [re, name, cap] of FIG_RULES) if (re.test(t)) return { name, cap };
  return null;
}

/* ---------- قارئ الدرس ---------- */
function screenLesson(uid, lid) {
  const u = unitOf(uid), l = lessonOf(uid, lid);
  if (!u || !l) return screenHome();
  const done = !!S.completed[uid + '/' + lid];
  const idx = u.lessons.findIndex(x => x.id === lid);
  const prev = u.lessons[idx - 1], next = u.lessons[idx + 1];
  S.last = { uid, lid, at: Date.now() }; S.seen[uid + '/' + lid] = Date.now(); save(); markDay();

  let figBudget = 2;
  const sections = (l.sections || []).map((s, i) => {
    let fig = null, cap = s.figureCaption;
    if (s.figure && figure(s.figure)) { fig = s.figure; }
    else if (figBudget > 0 && i < 4) { const a = autoFigure(s); if (a) { fig = a.name; cap = cap || a.cap; figBudget--; } }
    return `<section class="section">
      <h2><span class="badge">${n2(i + 1)}</span>${esc(s.heading)}</h2>
      <div class="prose">${prose(s.body)}</div>
      ${fig ? `<figure class="figure">${figure(fig)}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>` : ''}
    </section>`;
  }).join('');

  const examples = (l.examples || []).map(e => {
    const steps = String(e.body || '').split('\n').filter(x => x.trim());
    const many = steps.length > 1;
    return `<div class="example">
      <span class="tag">${icon('pen', 13)} مثال محلول</span>
      ${e.title ? `<h3>${esc(e.title)}</h3>` : ''}
      <div class="body">${many ? steps.map((s, i) => `<div class="step"><span class="n">${n2(i + 1)}</span><span>${fmt(s)}</span></div>`).join('') : prose(e.body)}</div>
    </div>`;
  }).join('');

  const kp = (l.keyPoints || []).length ? `<div class="keypoints">
      <h3>${icon('bulb', 18)} النقاط المهمة</h3>
      <ul>${l.keyPoints.map(k => `<li>${icon('check', 15)}<span>${fmt(k)}</span></li>`).join('')}</ul>
    </div>` : '';

  return `<div class="progressline" id="pline"><i></i></div>
    <header class="appbar"><button class="iconbtn" data-back aria-label="رجوع">${icon('back', 24)}</button>
      <div class="ttl"><div class="sub">${esc(u.title)}</div></div>
      <button class="iconbtn" data-toggle-done="${uid}/${lid}" aria-label="${done ? 'إلغاء الإكمال' : 'علّم كمكتمل'}"
        style="${done ? 'color:var(--primary)' : ''}">${icon(done ? 'checkCircle' : 'target', 23)}</button></header>
    <div class="reader">
      <div class="reader-hero" style="view-transition-name:lesson-${uid}-${lid}">
        ${heroArt(idx % 3)}
        <div class="kicker">الدرس ${n2(idx + 1)} · ${esc(u.title)}</div>
        <h1>${esc(l.title)}</h1>
        <div class="chips">
          ${l.pages ? `<span class="chip">${icon('book', 13)} ص <span class="num">${l.pages[0]}–${l.pages[1]}</span></span>` : ''}
          <span class="chip">${icon('clock', 13)} <span class="num">${readMin(l)}</span> ${PL.min(readMin(l))}</span>
          <span class="chip">${icon('quiz', 13)} ${qty(l.quiz?.length || 0, 'q')}</span>
        </div>
      </div>
      ${l.summary ? `<p class="prose" style="color:var(--on-surface-variant);font-size:15.5px;margin-block-end:22px">${fmt(l.summary)}</p>` : ''}
      ${sections}
      ${examples}
      ${kp}
      <div class="reader-foot">
        <button class="ask-teacher" data-ask="${uid}/${lid}">
          <span class="icw">${icon('spark', 20)}</span>
          <span class="t"><b>مش فاهم حاجة في الدرس؟</b><span>اسأل المساعد واشرح له الدرس ده</span></span>
          ${icon('chev', 20)}
        </button>
        <button class="btn ${done ? 'done' : 'tonal'}" data-toggle-done="${uid}/${lid}" style="height:52px">
          ${icon(done ? 'checkCircle' : 'check', 20)} ${done ? 'درس مكتمل' : 'علّم الدرس كمكتمل'}</button>
      </div>
    </div>
    <div class="actionbar">
      ${prev ? `<button class="btn icononly" data-go="/lesson/${uid}/${prev.id}" aria-label="الدرس السابق">${icon('back', 20)}</button>` : ''}
      <button class="btn filled" data-go="${next ? `/lesson/${uid}/${next.id}` : `/quiz/${uid}/${lid}`}">
        ${next ? 'الدرس التالي' : 'اختبر نفسك'} ${icon(next ? 'chev' : 'quiz', 18)}</button>
    </div>`;
}
function bindScrollProgress() {
  const bar = $('#pline i'); if (!bar) return;
  const upd = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 100) + '%';
  };
  window.removeEventListener('scroll', window.__sp || (() => { }));
  window.__sp = upd; window.addEventListener('scroll', upd, { passive: true }); upd();
}

/* ---------- محرّك الاختبار ---------- */
let QZ = null, tick = null;
function buildItems(uid, lid) {
  const u = unitOf(uid);
  if (!u) return [];
  const lessons = (lid ? [lessonOf(uid, lid)] : u.lessons).filter(Boolean);
  return lessons.flatMap(l => (l.quiz || []).map(q => ({ ...q, uid, lid: l.id, ltitle: l.title })));
}
function screenQuiz(uid, lid) {
  const items = buildItems(uid, lid);
  const l = lessonOf(uid, lid);
  QZ = { items, i: 0, answers: [], mode: 'quiz', uid, lid, t0: Date.now() };
  if (!items.length) { QZ = null; return unitOf(uid) ? screenUnit(uid) : screenHome(); }
  return questionHTML();
}
function screenExam(uid) {
  const items = buildItems(uid, null);
  const u = unitOf(uid);
  QZ = { items, i: 0, answers: [], mode: 'exam', uid, lid: null, t0: Date.now() };
  if (!items.length) { QZ = null; return unitOf(uid) ? screenUnit(uid) : screenHome(); }
  return questionHTML();
}
function questionHTML() {
  const q = QZ.items[QZ.i], n = QZ.items.length;
  const answered = QZ.answers[QZ.i];
  const head = QZ.mode === 'exam'
    ? `<div class="sub" style="display:flex;align-items:center;gap:6px">${icon('timer', 14)} <span id="clock">00:00</span></div>`
    : `<div class="sub">${esc(lessonOf(QZ.uid, QZ.lid)?.title || '')}</div>`;
  const opts = q.options.map((o, i) => {
    let cls = '';
    if (answered != null) {
      if (i === q.answer) cls = 'correct';
      else if (i === answered) cls = 'wrong';
      else cls = 'dim';
    }
    return `<button class="opt ${cls}" data-opt="${i}" ${answered != null ? 'disabled' : ''}>
      <span class="letter">${AR_LETTERS[i] || i + 1}</span><span>${fmt(o)}</span></button>`;
  }).join('');
  const fb = answered == null ? '' : `<div class="feedback ${answered === q.answer ? 'ok' : 'no'}">
      <div class="head">${icon(answered === q.answer ? 'checkCircle' : 'info', 18)}
        ${answered === q.answer ? 'إجابة صحيحة' : 'الإجابة الصحيحة: ' + (AR_LETTERS[q.answer] || '')}</div>
      <div class="body">${fmt(q.explain || '')}</div>
    </div>`;
  const last = QZ.i === n - 1;
  return `<header class="appbar">
      <button class="iconbtn" data-quit aria-label="خروج">${icon('close', 22)}</button>
      <div class="ttl"><h1 style="font-size:15px">${QZ.mode === 'exam' ? 'امتحان الوحدة' : 'اختبار الدرس'}</h1>${head}</div>
      <span class="count"><span class="num">${QZ.i + 1} / ${n}</span></span>
    </header>
    <div class="quiz-top"><div class="bar" style="flex:1"><i style="width:${((QZ.i + (answered != null ? 1 : 0)) / n) * 100}%"></i></div></div>
    <div class="quiz-body">
      <div class="qtext">${fmt(q.q)}</div>
      <div class="options">${opts}</div>
      ${fb}
      ${answered != null ? `<div style="margin-block-start:16px">
        <button class="btn filled" data-next style="width:100%">${last ? 'شوف النتيجة' : 'السؤال التالي'} ${icon('chev', 18)}</button></div>` : ''}
    </div>`;
}
function answer(i) {
  const q = QZ.items[QZ.i];
  if (QZ.answers[QZ.i] != null) return;
  QZ.answers[QZ.i] = i;
  if (i === q.answer) navigator.vibrate?.(8);
  repaint();
}
function finishQuiz() {
  const items = QZ.items, ans = QZ.answers;
  const correct = items.filter((q, i) => ans[i] === q.answer).length;
  const wrong = items.map((q, i) => ({ ...q, chosen: ans[i] })).filter((q, i) => ans[i] !== q.answer);
  const rec = {
    uid: QZ.uid, lid: QZ.lid, mode: QZ.mode, score: correct, total: items.length,
    at: Date.now(), wrong: wrong.map(w => ({ q: w.q, lid: w.lid, ltitle: w.ltitle }))
  };
  S.attempts.push(rec); S.attempts = S.attempts.slice(-80);
  if (QZ.mode === 'exam' && correct / items.length >= 0.8) markDay();
  save();
  const p = pct(correct, items.length);
  const msg = p >= 90 ? 'ممتاز! إنت ماسك الدرس كويس.' : p >= 70 ? 'كويس، بس فيه نقط محتاجة مراجعة.' : p >= 50 ? 'متوسط. راجع الدرس وجرّب تاني.' : 'محتاج ترجع للدرس تاني، عادي — دي أول خطوة.';
  const ringHtml = `<div class="ring" style="width:132px;height:132px;margin:6px auto 16px">
      <svg width="132" height="132"><circle class="track" cx="66" cy="66" r="58" fill="none" stroke-width="9"/>
      <circle class="fill" cx="66" cy="66" r="58" fill="none" stroke-width="9" stroke-dasharray="${(2 * Math.PI * 58).toFixed(1)}" stroke-dashoffset="${(2 * Math.PI * 58 * (1 - p / 100)).toFixed(1)}"/></svg>
      <span class="val" style="font-size:26px">${n2(p)}<small style="font-size:.5em">٪</small></span></div>`;
  const rev = wrong.length ? `<div class="review"><h2>راجع الأخطاء (${n2(wrong.length)})</h2>
      ${wrong.map(w => `<div class="item"><div class="q">${fmt(w.q)}</div>
        <div class="a no">${icon('close', 14)} إجابتك: ${fmt(w.options[w.chosen] ?? '—')}</div>
        <div class="a ok">${icon('check', 14)} الصح: ${fmt(w.options[w.answer])}</div>
        ${w.explain ? `<div class="exp">${fmt(w.explain)}</div>` : ''}</div>`).join('')}</div>` : '';
  const nextL = QZ.lid ? nextLesson(QZ.uid, QZ.lid) : null;
  return `<div class="result">
      <h1>${QZ.mode === 'exam' ? 'نتيجة الامتحان' : 'نتيجة الاختبار'}</h1>
      <p class="msg">${msg}</p>
      ${ringHtml}
      <div class="stats">
        <div class="stat"><b style="color:var(--success)">${n2(correct)}</b><span>صح</span></div>
        <div class="stat"><b style="color:var(--error)">${n2(items.length - correct)}</b><span>غلط</span></div>
        <div class="stat"><b>${n2(Math.round((Date.now() - QZ.t0) / 60000))}</b><span>دقيقة</span></div>
      </div>
      ${rev}
      <div style="display:flex;flex-direction:column;gap:10px;margin-block-start:20px">
        <button class="btn filled" data-go="${QZ.mode === 'exam' ? `/exam/${QZ.uid}` : `/quiz/${QZ.uid}/${QZ.lid}`}">${icon('refresh', 18)} إعادة الاختبار</button>
        ${wrong.length ? `<button class="btn outline" data-go="/lesson/${QZ.uid}/${wrong[0].lid}">${icon('book', 18)} راجع الدرس</button>` : ''}
        <button class="btn text" data-go="${nextL ? `/lesson/${QZ.uid}/${nextL.id}` : `/unit/${QZ.uid}`}">${nextL ? 'الدرس التالي' : 'رجوع للوحدة'} ${icon('chev', 18)}</button>
      </div>
    </div>`;
}
const nextLesson = (uid, lid) => {
  const u = unitOf(uid); const i = u.lessons.findIndex(l => l.id === lid);
  return u.lessons[i + 1] || null;
};

/* ---------- شاشة الاختبارات ---------- */
function screenTests() {
  const bestOf = (uid, lid) => {
    const a = S.attempts.filter(x => x.uid === uid && (lid ? x.lid === lid : x.mode === 'exam'));
    if (!a.length) return null;
    return a.reduce((m, x) => Math.max(m, pct(x.score, x.total)), 0);
  };
  const unitBlocks = DATA.units.map(u => {
    const ex = bestOf(u.id, null);
    const rows = u.lessons.map((l, i) => {
      const b = bestOf(u.id, l.id);
      return `<button class="lesson-row" data-go="/quiz/${u.id}/${l.id}">
        <span class="idx">${icon('quiz', 16)}</span>
        <span class="txt"><h4>${esc(l.title)}</h4>
          <span class="meta"><span>${qty(l.quiz?.length || 0, 'q')}</span>${b != null ? `<i class="dot"></i><span>أفضل نتيجة ${n2(b)}٪</span>` : ''}</span></span>
        ${icon('chev', 20, 'class="chev"')}</button>`;
    }).join('');
    return `<div class="sec-head"><h2>${esc(u.title)}</h2></div>
      <button class="exam-card" data-go="/exam/${u.id}">
        <span class="icw">${icon('trophy', 22)}</span>
        <span class="txt"><b>امتحان الوحدة التجريبي</b><span>${qty(u.lessons.reduce((a, l) => a + (l.quiz?.length || 0), 0), 'q')}</span></span>
        ${ex != null ? `<span class="badge-score">${n2(ex)}٪</span>` : icon('chev', 20)}
      </button>
      <div class="card" style="padding:4px 6px">${rows}</div>`;
  }).join('');
  return `<header class="appbar" style="padding-inline:16px"><div class="ttl"><h1>الاختبارات</h1>
      <div class="sub"><span class="num">${S.attempts.length}</span> ${PL.try(S.attempts.length)} مسجّلة</div></div></header>
    <div class="screen">${unitBlocks}</div>`;
}

/* ---------- شاشة التقدم ---------- */
function screenProgress() {
  const total = totalLessons(), done = totalDone(), p = pct(done, total);
  const avg = S.attempts.length ? Math.round(S.attempts.reduce((a, x) => a + pct(x.score, x.total), 0) / S.attempts.length) : 0;
  const best = S.attempts.length ? Math.max(...S.attempts.map(x => pct(x.score, x.total))) : 0;

  const units = DATA.units.map((u, i) => {
    const d = doneCount(u), q = pct(d, u.lessons.length);
    return `<div style="margin-block-end:14px">
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-block-end:6px">
        <span style="font-size:13.5px;font-weight:600">${esc(u.title)}</span>
        <span class="num" style="font-size:12.5px;font-weight:700;color:var(--on-surface-variant)">${q}٪</span></div>
      <div class="bar"><i style="width:${q}%;background:${['var(--primary)', 'var(--secondary)', 'var(--tertiary)'][i % 3]}"></i></div>
      <div style="font-size:11.5px;color:var(--on-surface-variant);margin-block-start:5px"><span class="num">${d}</span> من ${qty(u.lessons.length, 'lesson')}</div>
    </div>`;
  }).join('');

  const recent = S.attempts.slice(-8);
  let chart = `<p style="font-size:12.5px;color:var(--on-surface-variant);text-align:center;padding:10px">لسه مفيش نتائج. ابدأ أول اختبار وهتلاقي تقدّمك هنا.</p>`;
  if (recent.length) {
    const W = 300, H = 128, pad = 22;
    const step = recent.length > 1 ? (W - pad * 2) / (recent.length - 1) : 0;
    const pts = recent.map((a, i) => {
      const v = pct(a.score, a.total);
      return [W - pad - i * step, H - pad - (v / 100) * (H - pad * 2) - 6, v];
    });
    const line = pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
    chart = `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" style="direction:ltr">
        ${[0, 50, 100].map(v => `<line x1="${pad}" x2="${W - pad}" y1="${H - pad - (v / 100) * (H - pad * 2)}" y2="${H - pad - (v / 100) * (H - pad * 2)}" stroke="var(--outline-variant)" stroke-width="1" stroke-dasharray="3 4"/>
          <text x="${W - 4}" y="${H - pad - (v / 100) * (H - pad * 2) + 4}" font-size="9" fill="var(--on-surface-variant)" text-anchor="end">${v}</text>`).join('')}
        <path d="${line}" fill="none" stroke="var(--primary)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${pts.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="${i === 0 ? 5 : 3.6}" fill="${i === 0 ? 'var(--primary)' : 'var(--surface-low)'}" stroke="var(--primary)" stroke-width="2.2"/>`).join('')}
      </svg><div class="cap">آخر <span class="num">${recent.length}</span> ${PL.try(recent.length)} — الأحدث على اليمين</div></div>`;
  }

  const attempted = {};
  S.attempts.forEach(a => {
    if (a.lid) {
      const k = a.uid + '/' + a.lid;
      attempted[k] = attempted[k] || { uid: a.uid, lid: a.lid, s: 0, t: 0, title: lessonOf(a.uid, a.lid)?.title || '' };
      attempted[k].s += a.score; attempted[k].t += a.total;
    }
  });
  const weak = Object.values(attempted).map(x => ({ ...x, acc: pct(x.s, x.t) }))
    .filter(x => x.acc < 85).sort((a, b) => a.acc - b.acc).slice(0, 3);
  const weakHtml = weak.length ? weak.map(w => `<div class="weak">
      <div class="txt"><b>${esc(w.title)}</b>
        <div class="bar" style="margin-block-start:7px;height:5px"><i style="width:${w.acc}%;background:${w.acc < 50 ? 'var(--error)' : 'var(--tertiary)'}"></i></div></div>
      <span class="pct">${n2(w.acc)}٪</span>
      <button class="go" data-go="/lesson/${w.uid}/${w.lid}" aria-label="راجع الدرس">${icon('chev', 16)}</button></div>`).join('')
    : `<p style="font-size:13px;color:var(--on-surface-variant);padding:4px 2px">مفيش نقط ضعيفة واضحة لحد دلوقتي. ${S.attempts.length ? 'كمّل كده.' : 'اعمل اختبار الأول عشان نحددها.'}</p>`;

  const nextIncomplete = allLessons().find(l => !S.completed[l.uid + '/' + l.id]);
  const nextStep = nextIncomplete
    ? { txt: 'كمّل درس: ' + nextIncomplete.title, go: `/lesson/${nextIncomplete.uid}/${nextIncomplete.id}`, icon: 'book' }
    : weak.length ? { txt: 'راجع: ' + weak[0].title, go: `/lesson/${weak[0].uid}/${weak[0].lid}`, icon: 'refresh' }
      : { txt: 'اعمل امتحان الوحدة الأولى', go: `/exam/${DATA.units[0]?.id}`, icon: 'trophy' };

  return `<header class="appbar" style="padding-inline:16px"><div class="ttl"><h1>تقدّمي</h1>
      <div class="sub"><span class="num">${streak()}</span> ${PL.day(streak())} متتالية</div></div>
      <div class="streak">${icon('flame', 16)} ${n2(streak())}</div></header>
    <div class="screen">
      <div class="hero-progress">${ring(p, 68, 6.5)}
        <div class="t"><h2>خلصت <span class="num">${p}٪</span> من المنهج</h2><p><span class="num">${done}</span> من ${qty(total, 'lesson')}. ${p >= 100 ? 'المنهج كامل — وقت المراجعة النهائية.' : 'كمّل بالخطوة اللي تحت.'}</p></div></div>
      <div class="stats-row">
        <div class="stat"><b>${n2(avg)}٪</b><span>متوسط الدرجات</span></div>
        <div class="stat"><b>${n2(best)}٪</b><span>أفضل نتيجة</span></div>
        <div class="stat"><b>${n2(S.attempts.length)}</b><span>اختبار</span></div>
      </div>
      <div class="sec-head"><h2>الخطوة التالية</h2></div>
      <button class="exam-card" data-go="${nextStep.go}">
        <span class="icw">${icon(nextStep.icon, 22)}</span>
        <span class="txt"><b>${esc(nextStep.txt)}</b><span>الأنسب دلوقتي حسب تقدّمك</span></span>
        ${icon('chev', 20)}</button>
      <div class="sec-head"><h2>نتائجك مع الوقت</h2></div>
      ${chart}
      <div class="sec-head"><h2>التقدم في الوحدات</h2></div>
      <div class="card">${units}</div>
      <div class="sec-head"><h2>أضعف المواضيع</h2></div>
      ${weakHtml}
    </div>`;
}

/* ---------- المساعد ---------- */
const PRIMARY = { url: 'https://api.apiaifree.com/v1/chat/completions', model: null, max: 2200 };
const ALT = { url: 'https://api.llm7.io/v1/chat/completions', model: 'gpt-oss:20b', max: 2200 };
const SYS = `إنت مساعد مذاكرة لمادة الإحصاء، للصف الثالث الثانوي (الشعبة الأدبية) في مصر.
اتكلم بالمصري البسيط، وباللهجة المصرية في الشرح، والمصطلحات الإحصائية اكتبها بالعربي وبعدها المصطلح بالإنجليزي بين قوسين أول مرة بس.
شرحك لازم يكون على خطوات: الفكرة الأول، بعدين الخطوات واحدة واحدة، وبعدين مثال بالأرقام محلول لآخره.
استخدم أرقام عادية (0-9) وسيب الأرقام في اتجاهها الطبيعي جوه الجملة.
ماتكتبش معادلات بصيغة LaTeX ولا تستخدم علامة $ خالص؛ اكتب الرموز زي ما هي: μ، σ، ص، ك، س، م.
اكتب الكسور بعلامة ÷ على سطر واحد زي: ص = (س - μ) ÷ σ، وماتستخدمش \frac ولا أقواس {} خالص.
لو الطالب طلب شرح درس، اشرح من النص اللي اتبعتلك وماتألفش محتوى مش موجود فيه، ولو محتاج توضيح زيادة قول إن ده شرح إضافي.
لو طلب اختبار أو أسئلة، اعمل من 3 لـ 5 أسئلة اختيار من متعدد، وحط الإجابة الصحيحة في الآخر بعد سطر "الإجابات".
ماتكتبش أكتر من 350 كلمة إلا لو الطالب طلب تفصيل أكتر. استخدم عناوين قصيرة وقوائم لو الكلام طويل.
ماتقولش إنك موديل أو إنك ذكاء اصطناعي، إنت مساعد مذاكرة بس.`;
function lessonContext() {
  if (!S.ctx) return '';
  const l = lessonOf(S.ctx.uid, S.ctx.lid); if (!l) return '';
  const u = unitOf(S.ctx.uid);
  const secs = (l.sections || []).map(s => `## ${s.heading}\n${s.body}`).join('\n\n');
  const ex = (l.examples || []).map(e => `مثال: ${e.title}\n${e.body}`).join('\n\n');
  return `\n\nنص الدرس اللي الطالب فاتحه دلوقتي (${u?.title || ''} — ${l.title}):\n${l.summary || ''}\n\n${secs}\n\n${ex}\n\nالنقاط المهمة: ${(l.keyPoints || []).join(' — ')}`;
}
const chatEl = () => $('#chat');

function mdLite(t = '') {
  const blocks = String(t).replace(/\n?\s*-{3,}\s*\n?/g, '\n\n<hr>\n\n').split(/\n{2,}/);
  return blocks.map(b => {
    if (/^<hr>$/.test(b.trim())) return '<hr style="border:0;border-block-start:1px solid var(--outline-variant);margin:14px 0">';
    const lines = b.split('\n');
    if (lines.every(l => /^\s*[-•*]\s+/.test(l) || !l.trim()))
      return `<ul>${lines.filter(l => l.trim()).map(l => `<li>${inline(l.replace(/^\s*[-•*]\s+/, ''))}</li>`).join('')}</ul>`;
    if (lines.filter(l => l.trim()).length > 1 && lines.filter(l => l.trim()).every(l => /^\s*\d+[.)\-]\s+/.test(l)))
      return `<ol>${lines.filter(l => l.trim()).map(l => `<li>${inline(l.replace(/^\s*\d+[.)\-]\s+/, ''))}</li>`).join('')}</ol>`;
    if (/^#{1,3}\s/.test(lines[0])) {
      const head = lines[0].replace(/^#{1,3}\s/, '');
      const rest = lines.slice(1).join('\n');
      return `<h3>${inline(head)}</h3>${rest ? `<p>${inline(rest).replace(/\n/g, '<br>')}</p>` : ''}`;
    }
    return `<p>${inline(b).replace(/\n/g, '<br>')}</p>`;
  }).join('');
}
const TEX = [[/\\bar\s*\{?\s*x\s*\}?/g, 'م'], [/\\mu/g, 'μ'], [/\\sigma/g, 'σ'], [/\\pi/g, 'π'], [/\\alpha/g, 'α'], [/\\beta/g, 'β'], [/\\theta/g, 'θ'], [/\\le(q)?/g, '≤'], [/\\ge(q)?/g, '≥'], [/\\ne(q)?/g, '≠'], [/\\times/g, '×'], [/\\div/g, '÷'], [/\\pm/g, '±']];
const deTex = t => TEX.reduce((a, [re, to]) => a.replace(re, to),
  t.replace(/\$+/g, '')
   .replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1) ÷ ($2)')
   .replace(/\\(?:d?frac|sqrt)\b/g, '')
   .replace(/\\[a-zA-Z]+/g, '')
   .replace(/\\[()\[\]{}]/g, '')
   .replace(/[{}]/g, ''));
const inline = s => esc(deTex(s))
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(NUMRUN, m => `<span class="num">${m}</span>`);

function bubble(role, text) {
  return `<div class="msg ${role === 'user' ? 'me' : 'bot'}">${role === 'user' ? esc(text) : mdLite(text)}</div>`;
}
function pickerHTML() {
  return `<div class="lpick">${DATA.units.map(u => `<div class="lpu">
      <h3>${esc(u.title)}</h3>
      ${u.lessons.map(l => `<button class="lp" data-ask="${u.id}/${l.id}">
        <span class="lpic">${icon('book', 16)}</span>
        <span class="lpt">${esc(l.title)}</span>
        <span class="lpm">${qty(l.quiz?.length || 0, 'q')}</span>
        ${icon('chev', 16)}
      </button>`).join('')}
    </div>`).join('')}</div>`;
}
function screenAssistant() {
  const msgs = S.chat.map(m => bubble(m.role, m.content)).join('');
  const ctx = S.ctx && lessonOf(S.ctx.uid, S.ctx.lid);
  const chips = ['اشرح الدرس ده بالتفصيل', 'اعطني مثال محلول', 'اختبرني بأسئلة في الدرس', 'إيه الفرق بين المتوسط والوسيط؟'];
  const empty = `<div class="empty-chat${ctx ? '' : ' compact'}">
        <div class="spark">${icon('spark', 30)}</div>
        <h2>${ctx ? 'الدرس محمّل عندي' : 'اختار درس وأنا أشرحهولك'}</h2>
        <p>${ctx ? 'اسأل عن الدرس اللي فاتحه براحتك، أو اختار من الاقتراحات اللي تحت.' : 'اختار درس من المنهج وأنا أشرحه خطوة بخطوة بالأرقام والأمثلة اللي فيه، أو اكتب سؤالك براحتك.'}</p>
      </div>`;
  return `<header class="appbar" style="padding-inline:16px"><div class="ttl"><h1>المساعد</h1>
      <div class="sub">معلم الإحصاء — اسأل براحتك</div></div>
      ${S.chat.length ? `<button class="iconbtn" data-clear-chat aria-label="محادثة جديدة">${icon('refresh', 21)}</button>` : ''}</header>
    ${ctx ? `<div class="ctx"><button class="ctxmain" data-pick-open>${icon('book', 14)}<span>سياق: ${esc(ctx.title)}</span></button>
      <button class="ctxclear" data-clear-ctx aria-label="إزالة السياق">${icon('close', 14)}</button></div>` : ''}
    <div class="chat" id="chat">${msgs || (empty + (ctx ? '' : pickerHTML()))}</div>
    ${!S.chat.length && ctx ? `<div class="suggest">${chips.map(c => `<button data-chip="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}
    <form class="composer" id="cform"><div class="box">
      <textarea id="cin" rows="1" placeholder="اكتب سؤالك…" aria-label="رسالتك"></textarea>
      <button class="send" type="submit" id="sbtn" aria-label="إرسال">${icon('send', 20)}</button>
    </div></form>
    ${ctx ? `<div class="sheetwrap" id="psheet" hidden><div class="scrim" data-pick-close></div>
      <div class="sheet" role="dialog" aria-label="اختار درس"><div class="sheeth"><h2>غيّر الدرس</h2>
      <button class="iconbtn" data-pick-close aria-label="إغلاق">${icon('close', 20)}</button></div>
      <div class="sheetb">${pickerHTML()}</div></div></div>` : ''}`;
}
async function callLLM(messages, onDelta, ep) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 45000);
  let res;
  try {
    const body = { messages, stream: true, max_tokens: ep.max, temperature: 0.5 };
    if (ep.model) body.model = ep.model;
    res = await fetch(ep.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal });
  } catch (e) { clearTimeout(timer); throw new Error('network'); }
  clearTimeout(timer);
  if (!res.ok) throw new Error('http ' + res.status);
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('event-stream') && res.body) {
    const rd = res.body.getReader(), dec = new TextDecoder();
    let buf = '', acc = '';
    for (; ;) {
      const { done, value } = await rd.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split('\n'); buf = lines.pop();
      for (const line of lines) {
        const t = line.trim();
        if (!t.startsWith('data:')) continue;
        const p = t.slice(5).trim();
        if (!p || p === '[DONE]') continue;
        try {
          const j = JSON.parse(p);
          const d = j.choices?.[0]?.delta?.content || '';
          if (d) { acc += d; onDelta(acc); }
        } catch { }
      }
    }
    if (!acc.trim()) throw new Error('empty');
    return acc.trim();
  }
  const j = await res.json();
  const txt = (j.choices?.[0]?.message?.content || '').trim();
  if (!txt) throw new Error('empty');
  onDelta(txt);
  return txt;
}

let busy = false, lastFail = '';
async function sendChat(text) {
  text = (text || '').trim();
  if (!text || busy) return;
  busy = true;
  const chat = chatEl();
  const box = $('#cform'); if (box) box.reset?.();
  const ta = $('#cin'); if (ta) { ta.value = ''; ta.style.height = 'auto'; }
  document.querySelector('.suggest')?.remove();
  document.querySelector('.empty-chat')?.remove();
  document.querySelector('#chat .lpick')?.remove();
  { const sh = document.querySelector('#psheet'); if (sh) sh.hidden = true; }
  const me = document.createElement('div');
  me.className = 'msg me'; me.textContent = text; chat.appendChild(me);
  const bot = document.createElement('div');
  bot.className = 'msg bot'; bot.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
  chat.appendChild(bot);
  chat.scrollTop = chat.scrollHeight;
  const sb = $('#sbtn'); if (sb) sb.disabled = true;

  const history = [...S.chat.slice(-10).map(m => ({ role: m.role, content: m.content })), { role: 'user', content: text }];
  const messages = [{ role: 'system', content: SYS + lessonContext() }, ...history];
  let acc = '';
  const paint2 = t => { acc = t; bot.innerHTML = mdLite(t); chat.scrollTop = chat.scrollHeight; };
  try {
    let out;
    try { out = await callLLM(messages, paint2, PRIMARY); }
    catch (e) { out = await callLLM(messages, paint2, ALT); }
    S.chat.push({ role: 'user', content: text }, { role: 'assistant', content: out });
    S.chat = S.chat.slice(-40); save(); markDay();
  } catch (e) {
    lastFail = text;
    bot.className = 'msg bot';
    bot.innerHTML = `<div style="display:flex;gap:10px;align-items:flex-start">
      <span style="color:var(--error)">${icon('info', 20)}</span>
      <div><p style="font-weight:600;margin-block-end:4px">السيرفر مش راضي يرد دلوقتي.</p>
      <p style="font-size:13px;color:var(--on-surface-variant)">اتأكد إن النت شغال وجرّب تاني.</p>
      <button class="btn outline" data-retry style="height:38px;padding:0 14px;font-size:13px;margin-block-start:8px">${icon('refresh', 16)} جرّب تاني</button></div></div>`;
  }
  busy = false;
  if (sb) sb.disabled = false;
}
function retryChat() {
  const t = lastFail; if (!t) return;
  document.querySelectorAll('.msg.bot').forEach(n => { if (n.textContent.includes('السيرفر مش راضي')) n.remove(); });
  const last = S.chat[S.chat.length - 1];
  if (last && last.role === 'user') S.chat.pop();
  sendChat(t);
}

/* ---------- الرسم ---------- */
function route() {
  const { p } = parse();
  current = '/' + p.join('/');
  clearInterval(tick); tick = null;
  let html = '', nav = true;
  const r = p[0] || 'lessons';
  if (r === 'lessons') { html = screenHome(); }
  else if (r === 'unit') html = screenUnit(p[1]);
  else if (r === 'lesson') { html = screenLesson(p[1], p[2]); nav = false; }
  else if (r === 'quiz') { html = screenQuiz(p[1], p[2]); nav = false; }
  else if (r === 'exam') { html = screenExam(p[1]); nav = false; }
  else if (r === 'tests') html = screenTests();
  else if (r === 'progress') html = screenProgress();
  else if (r === 'assistant') { html = screenAssistant(); nav = false; }
  else html = screenHome();
  paint(html, {
    nav, after: () => {
      if (r === 'lesson') bindScrollProgress();
      if (r === 'assistant') {
        const chat = chatEl();
        if (chat) chat.scrollTop = S.chat.length ? chat.scrollHeight : 0;
        const ta = $('#cin');
        if (ta) {
          ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(120, ta.scrollHeight) + 'px'; });
          ta.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(ta.value); }
          });
        }
        $('#cform')?.addEventListener('submit', e => { e.preventDefault(); sendChat(ta?.value || ''); });
      }
      if ((r === 'quiz' || r === 'exam') && QZ?.mode === 'exam') {
        tick = setInterval(() => {
          const el = $('#clock'); if (!el || !QZ) return;
          const s = Math.floor((Date.now() - QZ.t0) / 1000);
          el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
        }, 1000);
      }
    }
  });
}
function repaint() {
  if (!QZ) return route();
  main.innerHTML = questionHTML();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- الأحداث ---------- */
function toggleDone(key) {
  const [uid, lid] = key.split('/');
  if (S.completed[key]) delete S.completed[key];
  else { S.completed[key] = Date.now(); markDay(); }
  save();
  route();
}
document.addEventListener('click', e => {
  const t = e.target.closest('button, [data-go], [data-pick-close]');
  if (!t) return;
  const d = t.dataset;
  if (d.opt != null && QZ) { answer(+d.opt); return; }
  if (d.next != null && QZ) {
    if (QZ.i < QZ.items.length - 1) { QZ.i++; repaint(); }
    else { clearInterval(tick); tick = null; const html = finishQuiz(); paint(html, { nav: false }); $('#navbar').classList.add('hide'); }
    return;
  }
  if (d.toggleDone) { toggleDone(d.toggleDone); return; }
  if (d.ask) { S.ctx = { uid: d.ask.split('/')[0], lid: d.ask.split('/')[1] }; save(); go('/assistant'); setTimeout(() => sendChat('اشرح الدرس ده بالتفصيل'), 350); return; }
  if (d.pickOpen != null) { const sh = $('#psheet'); if (sh) sh.hidden = false; return; }
  if (d.pickClose != null) { const sh = $('#psheet'); if (sh) sh.hidden = true; return; }
  if (d.clearCtx != null) { S.ctx = null; save(); route(); return; }
  if (d.clearChat != null) { S.chat = []; save(); route(); return; }
  if (d.retry != null) { retryChat(); return; }
  if (d.chip) { sendChat(d.chip); return; }
  if (d.quit != null) { const to = QZ?.mode === 'exam' ? '/tests' : (QZ?.lid ? `/lesson/${QZ.uid}/${QZ.lid}` : '/tests'); QZ = null; go(to); return; }
  if (d.back != null) {
    if (history.length > 1) history.back(); else go('/lessons');
    return;
  }
  if (d.go) { go(d.go); return; }
});
window.addEventListener('hashchange', route);
window.addEventListener('scroll', () => {
  document.querySelector('.appbar')?.classList.toggle('stuck', window.scrollY > 4);
}, { passive: true });

/* ---------- الإقلاع ---------- */
async function boot() {
  const tryFetch = async p => { try { const r = await fetch(p, { cache: 'no-cache' }); return r.ok ? await r.json() : null; } catch { return null; } };
  const parts = await Promise.all(['./data/curriculum-1.json', './data/curriculum-2.json', './data/curriculum-3.json'].map(tryFetch));
  let units = parts.filter(Boolean).flatMap(j => j.units || []);
  if (!units.length) { const one = await tryFetch('./data/curriculum.json'); units = one?.units || []; }
  DATA = { units };
  route();
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js').catch(() => { });
  }
}
boot();
