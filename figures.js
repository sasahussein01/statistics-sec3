/* أشكال توضيحية مرسومة بالكود — SVG نظيف بدل صور */
const A = 'var(--primary)', B = 'var(--tertiary)', C = 'var(--secondary)', L = 'var(--outline-variant)', T = 'var(--on-surface-variant)';
const wrap = (inner, vb = '0 0 320 200') =>
  `<svg viewBox="${vb}" role="img" xmlns="http://www.w3.org/2000/svg" style="font-family:'Plex Arabic',sans-serif">${inner}</svg>`;
const grid = (x0, y0, x1, y1) => `
  <path d="M${x0} ${y1} H${x1}" stroke="${L}" stroke-width="1.5"/>
  <path d="M${x0} ${y0} V${y1}" stroke="${L}" stroke-width="1.5"/>`;
const tick = (x, y, t, anchor = 'middle') =>
  `<text x="${x}" y="${y}" font-size="10.5" fill="${T}" text-anchor="${anchor}" style="direction:ltr">${t}</text>`;
const lab = (x, y, t, anchor = 'middle', size = 11) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${T}" text-anchor="${anchor}" style="direction:rtl">${t}</text>`;

export const figures = {
  scatter() {
    const pts = [[62,150],[86,138],[104,144],[128,118],[150,124],[168,96],[186,104],[206,82],[228,74],[248,62],[266,54],[118,106]];
    const dots = pts.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${A}" opacity=".82"/>`).join('');
    return wrap(`
      <rect x="40" y="24" width="252" height="136" fill="none" stroke="${L}" stroke-width="1.5" rx="6"/>
      <path d="M60 152 L268 58" stroke="${B}" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round"/>
      ${dots}
      ${lab(166,186,'المتغير س',  'middle')}
      ${lab(18,96,'المتغير ص','middle')}
      ${tick(268,178,'س')}${tick(24,34,'ص')}`);
  },
  venn() {
    return wrap(`
      <circle cx="128" cy="100" r="62" fill="${A}" opacity=".16"/>
      <circle cx="196" cy="100" r="62" fill="${B}" opacity=".16"/>
      <circle cx="128" cy="100" r="62" fill="none" stroke="${A}" stroke-width="2"/>
      <circle cx="196" cy="100" r="62" fill="none" stroke="${B}" stroke-width="2"/>
      <text x="96" y="106" font-size="17" font-weight="700" fill="${A}" text-anchor="middle" style="direction:ltr">18</text>
      <text x="162" y="106" font-size="17" font-weight="700" fill="${T}" text-anchor="middle" style="direction:ltr">7</text>
      <text x="228" y="106" font-size="17" font-weight="700" fill="${B}" text-anchor="middle" style="direction:ltr">12</text>
      <text x="96" y="60" font-size="13" fill="${A}" text-anchor="middle" style="direction:rtl">أ</text>
      <text x="228" y="60" font-size="13" fill="${B}" text-anchor="middle" style="direction:rtl">ب</text>
      <text x="160" y="180" font-size="11" fill="${T}" text-anchor="middle" style="direction:rtl">أ ∩ ب</text>`);
  },
  bars() {
    const data = [['أ', 62], ['ب', 48], ['ج', 84], ['د', 36]];
    const bars = data.map(([k, v], i) => {
      const h = v * 1.25, x = 66 + i * 62, y = 160 - h;
      return `<rect x="${x}" y="${y}" width="42" height="${h}" rx="7" fill="${A}" opacity="${0.55 + i * 0.11}"/>
        <text x="${x + 21}" y="${y - 8}" font-size="12" font-weight="700" fill="${T}" text-anchor="middle" style="direction:ltr">${v}</text>
        <text x="${x + 21}" y="178" font-size="12" fill="${T}" text-anchor="middle" style="direction:rtl">${k}</text>`;
    }).join('');
    return wrap(`${grid(46, 26, 292, 160)}${bars}`);
  },
  histogram() {
    const hs = [24, 46, 74, 58, 34, 16];
    const bars = hs.map((h, i) => `<rect x="${56 + i * 38}" y="${158 - h}" width="38" height="${h}" fill="${A}" opacity="${0.5 + (i % 3) * 0.16}" stroke="var(--surface-low)" stroke-width="1.5"/>`).join('');
    const ticks = ['10', '15', '20', '25', '30', '35', '40'].map((t, i) => tick(56 + i * 38, 176, t)).join('');
    return wrap(`${grid(50, 26, 290, 158)}${bars}${ticks}${lab(170, 194, 'الفئات', 'middle')}`);
  },
  normal() {
    const curve = [];
    for (let i = 0; i <= 60; i++) {
      const x = 44 + i * 3.9, z = (i - 30) / 12;
      curve.push(`${x},${158 - 118 * Math.exp(-0.5 * z * z)}`);
    }
    return wrap(`
      <path d="M44,158 ${curve.map(p => 'L' + p).join(' ')} L278,158 Z" fill="${A}" opacity=".14"/>
      <path d="M44,158 ${curve.map(p => 'L' + p).join(' ')}" fill="none" stroke="${A}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M161,158 V46" stroke="${B}" stroke-width="2" stroke-dasharray="5 5"/>
      <path d="M118,158 V92" stroke="${L}" stroke-width="1.5" stroke-dasharray="4 4"/>
      <path d="M204,158 V92" stroke="${L}" stroke-width="1.5" stroke-dasharray="4 4"/>
      ${tick(161, 176, 'μ')}${tick(118, 176, '−σ')}${tick(204, 176, '+σ')}
      <path d="M44,158 H278" stroke="${L}" stroke-width="1.5"/>`);
  },
  pie() {
    const seg = (from, to, color) => {
      const a1 = (from - 90) * Math.PI / 180, a2 = (to - 90) * Math.PI / 180;
      const r = 62, cx = 132, cy = 100;
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      const large = to - from > 180 ? 1 : 0;
      return `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${large} 1 ${x2} ${y2} Z" fill="${color}" opacity=".85"/>`;
    };
    return wrap(`
      ${seg(0, 130, A)}${seg(130, 250, B)}${seg(250, 360, C)}
      <circle cx="132" cy="100" r="26" fill="var(--surface-low)"/>
      <text x="132" y="105" font-size="12" font-weight="700" fill="${T}" text-anchor="middle" style="direction:rtl">المجموع</text>
      <g font-size="11.5" fill="${T}" style="direction:rtl">
        <circle cx="228" cy="72" r="5" fill="${A}"/><text x="216" y="76" text-anchor="end">٣٦٪</text>
        <circle cx="228" cy="100" r="5" fill="${B}"/><text x="216" y="104" text-anchor="end">٣٣٪</text>
        <circle cx="228" cy="128" r="5" fill="${C}"/><text x="216" y="132" text-anchor="end">٣١٪</text>
      </g>`);
  },
  tree() {
    const node = (x, y, t, col = A) => `<circle cx="${x}" cy="${y}" r="15" fill="${col}" opacity=".16" stroke="${col}" stroke-width="2"/>
      <text x="${x}" y="${y + 4}" font-size="10.5" font-weight="700" fill="${col}" text-anchor="middle" style="direction:rtl">${t}</text>`;
    const edge = (x1, y1, x2, y2, t) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${L}" stroke-width="1.8"/>
      <text x="${(x1 + x2) / 2 + 10}" y="${(y1 + y2) / 2 - 6}" font-size="10" fill="${T}" text-anchor="middle" style="direction:ltr">${t}</text>`;
    return wrap(`
      ${edge(70, 100, 150, 56, '0.4')}${edge(70, 100, 150, 144, '0.6')}
      ${edge(180, 56, 258, 34, '0.5')}${edge(180, 56, 258, 78, '0.5')}
      ${edge(180, 144, 258, 122, '0.3')}${edge(180, 144, 258, 166, '0.7')}
      ${node(54, 100, 'ب')}${node(165, 56, 'ن')}${node(165, 144, 'ص')}
      ${node(272, 34, 'أ', B)}${node(272, 78, 'ب', B)}${node(272, 122, 'أ', B)}${node(272, 166, 'ب', B)}`);
  },
  linechart() {
    const pts = [[54, 140], [96, 126], [138, 132], [180, 104], [222, 96], [264, 66]];
    const path = pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' ');
    const area = path + ' L264,158 L54,158 Z';
    return wrap(`
      <path d="${area}" fill="${A}" opacity=".12"/>
      <path d="${path}" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="var(--surface-low)" stroke="${A}" stroke-width="2.2"/>`).join('')}
      ${grid(46, 26, 284, 158)}`);
  },
  steps() {
    return wrap(`
      <g>
        <rect x="96" y="30" width="128" height="40" rx="12" fill="${A}" opacity=".14" stroke="${A}" stroke-width="1.8"/>
        <text x="160" y="55" font-size="12" fill="${T}" text-anchor="middle" style="direction:rtl">البيانات</text>
        <path d="M160 70 V96" stroke="${L}" stroke-width="1.8"/>
        <rect x="96" y="96" width="128" height="40" rx="12" fill="${B}" opacity=".14" stroke="${B}" stroke-width="1.8"/>
        <text x="160" y="121" font-size="12" fill="${T}" text-anchor="middle" style="direction:rtl">التبويب التكراري</text>
        <path d="M160 136 V162" stroke="${L}" stroke-width="1.8"/>
        <rect x="96" y="162" width="128" height="34" rx="12" fill="${C}" opacity=".14" stroke="${C}" stroke-width="1.8"/>
        <text x="160" y="184" font-size="12" fill="${T}" text-anchor="middle" style="direction:rtl">المقاييس</text>
      </g>`, '0 0 320 210');
  }
};
export function figure(name) { return figures[name] ? figures[name]() : null; }
