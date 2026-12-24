/* 英文繪本小故事：畫圖工具（全部原創、用程式畫的扁平繪本風）。故事檔 stories-*.js 會用到這些。 */
const T = (x, y, s, inner, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.f ? -s : s} ${s})${o.r ? ` rotate(${o.r})` : ''}"><g${o.c ? ` class="${o.c}"` : ''}${o.d ? ` style="animation-delay:${o.d}s"` : ''}>${inner}</g></g>`;
const hot = (en, zh, inner) => `<g class="hot" tabindex="0" role="button" aria-label="${en}，${zh}" data-en="${en}" data-zh="${zh}">${inner}</g>`;
const K = '#272241';
const eye = (x, y, r = 3.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .34}" fill="#fff"/>`;
const arcEye = (x, y, w = 4, up = 1) => `<path d="M${x - w} ${y} Q${x} ${y - w * up} ${x + w} ${y}" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const smile = (x, y, w = 6) => `<path d="M${x - w} ${y} Q${x} ${y + w * .9} ${x + w} ${y}" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const grin = (x, y, w = 7) => `<path d="M${x - w} ${y} Q${x} ${y + w * 1.4} ${x + w} ${y}Z" fill="#7a2e3a"/><path d="M${x - w * .5} ${y + w * .55} Q${x} ${y + w * .9} ${x + w * .5} ${y + w * .55}" fill="#ff8a9a"/>`;
const frown = (x, y, w = 5) => `<path d="M${x - w} ${y + 3} Q${x} ${y - w * .5} ${x + w} ${y + 3}" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const flat = (x, y, w = 5) => `<path d="M${x - w} ${y} H${x + w}" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`;
const oh = (x, y, r = 3) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.3}" fill="#7a2e3a"/>`;
const blush = (x, y, r = 5) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .6}" fill="#ff8a8a" opacity=".55"/>`;
const drop = (x, y, s = 1, c = '#69c3ff') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6 C3 -1 4 1 4 3 A4 4 0 0 1 -4 3 C-4 1 -3 -1 0 -6Z" fill="${c}"/>`;
const heart = (x, y, s = 1, d = 0) => T(x, y, s, `<path d="M0 6 C-12 -2 -9 -12 -3 -11 C-1 -11 0 -9 0 -8 C0 -9 1 -11 3 -11 C9 -12 12 -2 0 6Z" fill="#ff6b8a"/>`, { c: 'beat', d });
const shadow = (rx = 30) => `<ellipse cx="0" cy="0" rx="${rx}" ry="5" fill="#000" opacity=".12"/>`;
const bang = (x, y, s = 1, txt = '!') => T(x, y, s, `<path d="M0 -26 L7 -10 24 -14 12 0 24 14 7 10 0 26 -7 10 -24 14 -12 0 -24 -14 -7 -10Z" fill="#ffd23f" stroke="#e9a800" stroke-width="2"/><text y="7" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${txt.length > 1 ? 11 : 20}" fill="${K}">${txt}</text>`, { c: 'pulse' });
const sun = (x, y, s = 1) => T(x, y, s, `<g class="spin">${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-46" width="6" height="13" rx="3" fill="#ffb627" transform="rotate(${i * 30})"/>`).join('')}</g><circle r="29" fill="#ffd23f"/>${eye(-10, -4, 3.2)}${eye(10, -4, 3.2)}${smile(0, 7, 8)}${blush(-18, 6)}${blush(18, 6)}`);
const cloud = (x, y, s = 1, f = '#fff', c = 'drift') => T(x, y, s, `<g fill="${f}"><circle cx="-22" cy="0" r="16"/><circle cx="0" cy="-10" r="22"/><circle cx="24" cy="-2" r="16"/><rect x="-38" y="-2" width="78" height="18" rx="9"/></g>`, { c });
const rainDrops = (n, x0, x1, y0, y1, c = '#7cc6ff') => Array.from({ length: n }, (_, i) => { const x = x0 + ((i * 37) % (x1 - x0)), y = y0 + ((i * 53) % (y1 - y0)); return `<g class="fall" style="animation-delay:${((i * .17) % 1.1).toFixed(2)}s"><path d="M${x} ${y} l-3 9" stroke="${c}" stroke-width="3" stroke-linecap="round"/></g>`; }).join('');
const flower = (x, y, c = '#ff8fb1') => `<g transform="translate(${x} ${y})"><path d="M0 0 V-12" stroke="#3e9b47" stroke-width="2"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(4 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(-14 + 4 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3.4" fill="${c}"/>`).join('')}<circle cx="0" cy="-14" r="2.4" fill="#ffd23f"/></g>`;
const reed = (x, y, h = 50) => `<g transform="translate(${x} ${y})"><g class="sway"><path d="M0 0 Q-3 ${-h / 2} 2 ${-h}" stroke="#4f9e3a" stroke-width="3" fill="none"/><rect x="-1" y="${-h - 14}" width="7" height="18" rx="3.5" fill="#8a5a34"/></g></g>`;

/* crab */
const claw = `<path d="M-20 -22 Q-30 -26 -34 -34" stroke="#d2412a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-36 -32 Q-54 -40 -44 -60 Q-38 -56 -40 -48 Q-30 -54 -26 -44 Q-28 -34 -36 -32Z" fill="#ef5a3c"/>`;
const clawUp = `<path d="M-20 -24 Q-30 -36 -30 -48" stroke="#d2412a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-30 -46 Q-50 -56 -40 -78 Q-34 -72 -36 -64 Q-26 -70 -22 -60 Q-22 -50 -30 -46Z" fill="#ef5a3c"/>`;
function crab(m = 'happy') {
  const legs = [-1, 1].map(sd => [0, 1, 2].map(i => `<path d="M${sd * 16} ${-12 + i * 3} q${sd * 12} -4 ${sd * (18 + i * 2)} ${10 - i * 1}" stroke="#d2412a" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')).join('');
  const c = m === 'brave' ? clawUp : claw;
  return `${shadow(34)}${legs}<g>${c}</g><g transform="scale(-1 1)">${c}</g>
  <path d="M-8 -30 L-11 -44 M8 -30 L11 -44" stroke="#d2412a" stroke-width="3.5" stroke-linecap="round"/>
  <ellipse cx="0" cy="-18" rx="27" ry="17" fill="#ef5a3c"/><path d="M-24 -12 Q0 2 24 -12 Q0 -6 -24 -12Z" fill="#d2412a"/>
  <circle cx="-11" cy="-46" r="7" fill="#fff"/><circle cx="11" cy="-46" r="7" fill="#fff"/>
  ${eye(-10, -45, 3.6)}${eye(12, -45, 3.6)}
  ${m === 'brave' ? `<path d="M-18 -56 L-5 -52 M18 -56 L5 -52" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/>${smile(0, -16, 6)}` : m === 'oh' ? oh(0, -14, 3) : smile(0, -16, 7)}
  ${blush(-15, -13, 4)}${blush(15, -13, 4)}`;
}
/* frog */
function frog(m = 'happy') {
  return `${shadow(30)}<ellipse cx="-20" cy="-3" rx="12" ry="5" fill="#3f9a33"/><ellipse cx="20" cy="-3" rx="12" ry="5" fill="#3f9a33"/>
  <ellipse cx="0" cy="-22" rx="27" ry="21" fill="#63c24f"/><ellipse cx="0" cy="-16" rx="17" ry="12" fill="#c8ef9f"/>
  <circle cx="-13" cy="-40" r="11" fill="#63c24f"/><circle cx="13" cy="-40" r="11" fill="#63c24f"/>
  <circle cx="-13" cy="-41" r="7.5" fill="#fff"/><circle cx="13" cy="-41" r="7.5" fill="#fff"/>
  ${m === 'scared' ? `<circle cx="-13" cy="-41" r="2" fill="${K}"/><circle cx="13" cy="-41" r="2" fill="${K}"/><path d="M-9 -24 q3 -3 6 0 t6 0 t6 0" stroke="${K}" stroke-width="2.2" fill="none"/>${drop(26, -44, 1.1)}` : `${eye(-12, -41, 3.8)}${eye(14, -41, 3.8)}${m === 'joy' ? grin(0, -27, 8) : smile(0, -27, 10)}`}
  ${blush(-19, -26, 4)}${blush(19, -26, 4)}`;
}
/* crane (the bird) */
function crane(p = 'stand') {
  if (p === 'fly') return `<path d="M-6 -6 Q-60 -60 -90 -30 Q-50 -36 -14 4Z" fill="#fff" stroke="#d9d4cc" stroke-width="2"/><path d="M-90 -30 Q-78 -38 -66 -40 L-72 -26Z" fill="${K}"/><path d="M6 -6 Q60 -60 90 -30 Q50 -36 14 4Z" fill="#fff" stroke="#d9d4cc" stroke-width="2"/><path d="M90 -30 Q78 -38 66 -40 L72 -26Z" fill="${K}"/><ellipse cx="0" cy="0" rx="26" ry="12" fill="#fff" stroke="#d9d4cc" stroke-width="2"/><path d="M22 -4 L56 -10" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="58" cy="-11" r="8" fill="#fff"/><circle cx="58" cy="-17" r="4" fill="#e53935"/>${eye(60, -12, 2)}<path d="M64 -12 L84 -9 L64 -8Z" fill="#e0a43a"/><path d="M-24 2 L-58 8 M-24 4 L-58 12" stroke="${K}" stroke-width="2.5"/>`;
  const head = p === 'bend' ? `<path d="M20 -100 Q60 -120 70 -80" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="70" cy="-76" r="11" fill="#fff"/><circle cx="68" cy="-85" r="5" fill="#e53935"/>${eye(73, -76, 2.6)}<path d="M76 -70 L92 -44 L70 -66Z" fill="#e0a43a"/>`
    : `<path d="M20 -102 Q30 -140 40 -158" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="42" cy="-165" r="11" fill="#fff"/><circle cx="40" cy="-174" r="5" fill="#e53935"/>${p === 'ouch' ? `<path d="M42 -170 l6 6 M48 -170 l-6 6" stroke="${K}" stroke-width="2.2"/>${drop(36, -150, 1)}` : eye(45, -166, 2.8)}<path d="M52 -168 L82 ${p === 'ouch' ? -176 : -163} L52 -160Z" fill="#e0a43a"/>`;
  const legs = p === 'ouch' ? `<path d="M-4 0 L2 -72 M14 -40 L10 -72" stroke="#555" stroke-width="3.5" stroke-linecap="round"/><path d="M14 -40 l14 4" stroke="#555" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M-6 0 L2 -72 M18 0 L10 -72" stroke="#555" stroke-width="3.5" stroke-linecap="round"/><path d="M-14 0 h16 M10 0 h16" stroke="#555" stroke-width="3" stroke-linecap="round"/>`;
  return `${shadow(30)}${legs}<path d="M-28 -90 Q-58 -84 -60 -70 Q-40 -74 -22 -78Z" fill="${K}"/><ellipse cx="0" cy="-90" rx="36" ry="22" fill="#fff" stroke="#d9d4cc" stroke-width="2" transform="rotate(-8 0 -90)"/><path d="M-30 -92 Q-6 -104 18 -96" stroke="#d9d4cc" stroke-width="2" fill="none"/>${head}`;
}
function streamBg(far = true) {
  return `<rect width="400" height="280" fill="#cfefff"/>${cloud(80, 50, .9)}${cloud(300, 36, .7)}
  ${far ? '<path d="M0 132 Q40 104 80 124 Q120 96 170 122 Q220 100 260 124 Q310 98 350 120 Q380 108 400 118 V140 H0Z" fill="#7fc277"/>' : ''}
  <rect y="132" width="400" height="44" fill="#9fd977"/>${flower(40, 160, '#ffcf3f')}${flower(330, 156)}${flower(360, 166, '#b68cff')}
  <path d="M0 176 Q100 168 200 176 T400 174 V214 Q300 222 200 214 T0 216Z" fill="#5cc3f2"/>
  <g class="drift"><path d="M40 192 q10 -4 20 0 M150 200 q10 -4 20 0 M260 190 q10 -4 20 0 M330 204 q10 -4 20 0" stroke="#d9f3ff" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  <path d="M0 214 Q100 222 200 214 T400 214 V280 H0Z" fill="#7cc456"/>${reed(18, 236, 54)}${reed(384, 240, 48)}${reed(30, 244, 40)}`;
}
/* panda */
function panda(m = 'smiling', o = {}) {
  const Wt = '#fdfbf7', L = '#d8d3cc';
  const face = m === 'bored' ? `${flat(-10, -80, 4)}${flat(10, -80, 4)}${flat(0, -64, 5)}`
    : m === 'laughing' ? `${arcEye(-10, -80, 4.5)}${arcEye(10, -80, 4.5)}${grin(0, -66, 8)}`
    : m === 'surprised' ? `<circle cx="-10" cy="-81" r="4.4" fill="#fff"/><circle cx="10" cy="-81" r="4.4" fill="#fff"/><circle cx="-10" cy="-81" r="2.4" fill="${K}"/><circle cx="10" cy="-81" r="2.4" fill="${K}"/>${oh(0, -63, 4)}`
    : `<circle cx="-10" cy="-80" r="3.6" fill="#fff"/><circle cx="10" cy="-80" r="3.6" fill="#fff"/><circle cx="-10" cy="-80" r="2" fill="${K}"/><circle cx="10" cy="-80" r="2" fill="${K}"/>${smile(0, -66, 6)}`;
  const coat = o.coat ? `<path d="M-27 -58 Q0 -66 27 -58 L32 -8 Q0 0 -32 -8Z" fill="#ffd23f"/><path d="M0 -60 V-6" stroke="#e9a800" stroke-width="2"/><circle cx="-4" cy="-44" r="2.2" fill="#e9a800"/><circle cx="-4" cy="-28" r="2.2" fill="#e9a800"/>` : '';
  const hood = o.coat ? `<circle cx="0" cy="-82" r="31" fill="#ffd23f"/>` : '';
  const feet = o.boots ? `<rect x="-24" y="-16" width="20" height="18" rx="6" fill="#e53935"/><rect x="4" y="-16" width="20" height="18" rx="6" fill="#e53935"/>` : `<ellipse cx="-12" cy="-6" rx="11" ry="8" fill="${K}"/><ellipse cx="12" cy="-6" rx="11" ry="8" fill="${K}"/>`;
  const arm = o.up ? `<ellipse cx="28" cy="-64" rx="7" ry="13" fill="${K}" transform="rotate(30 28 -64)"/>` : `<ellipse cx="27" cy="-42" rx="7" ry="13" fill="${K}" transform="rotate(-20 27 -42)"/>`;
  const umb = o.umb ? umbShape : '';
  return `${shadow(32)}${feet}<ellipse cx="0" cy="-34" rx="27" ry="32" fill="${Wt}" stroke="${L}" stroke-width="2"/>${coat}
  <ellipse cx="-27" cy="-42" rx="7" ry="13" fill="${K}" transform="rotate(20 -27 -42)"/>${arm}
  ${hood}<circle cx="-20" cy="-102" r="9" fill="${K}"/><circle cx="20" cy="-102" r="9" fill="${K}"/>
  <circle cx="0" cy="-80" r="26" fill="${Wt}" stroke="${L}" stroke-width="2"/>
  <ellipse cx="-10" cy="-80" rx="8" ry="10" fill="${K}" transform="rotate(25 -10 -80)"/><ellipse cx="10" cy="-80" rx="8" ry="10" fill="${K}" transform="rotate(-25 10 -80)"/>
  ${face}<ellipse cx="0" cy="-71" rx="4.5" ry="3" fill="${K}"/>${blush(-17, -70, 4)}${blush(17, -70, 4)}${o.bow ? '<path d="M14 -104 l10 -6 v12z M14 -104 l-6 -8 l-2 12z" fill="#ff6b8a"/>' : ''}${o.apron ? '<path d="M-18 -50 H18 V-8 Q0 -2 -18 -8Z" fill="#ffb3c7"/>' : ''}${umb}`;
}
const umbShape = `<path d="M34 -50 V-128" stroke="#7a5230" stroke-width="3"/><path d="M34 -50 q0 8 -7 8" stroke="#7a5230" stroke-width="3" fill="none"/><path d="M-18 -126 Q34 -186 86 -126 Q73 -134 60 -126 Q47 -134 34 -126 Q21 -134 8 -126 Q-5 -134 -18 -126Z" fill="#3aa8f0"/><path d="M34 -170 Q20 -150 8 -126 M34 -170 Q48 -150 60 -126" stroke="#1d7fc4" stroke-width="2" fill="none"/>`;
const kite = (x, y, s = 1) => T(x, y, s, `<path d="M0 -30 L20 0 L0 34 L-20 0Z" fill="#ef5a3c"/><path d="M0 -30 L20 0 L0 0Z" fill="#ffd23f"/><path d="M0 0 L-20 0 L0 34Z" fill="#3aa8f0"/><path d="M0 34 q-8 14 0 22 q8 10 0 20" stroke="#272241" stroke-width="2" fill="none"/><path d="M-4 48 l8 4 M-4 66 l8 4" stroke="#3fa34d" stroke-width="4" stroke-linecap="round"/>`, { c: 'bob' });
function room(rain = true) {
  return `<rect width="400" height="280" fill="#fdf1dc"/><rect y="214" width="400" height="66" fill="#e3b98a"/><path d="M0 214 H400" stroke="#c99863" stroke-width="3"/>
  <rect x="40" y="44" width="150" height="112" rx="10" fill="${rain ? '#8ea6bd' : '#bfe6ff'}"/>
  ${rain ? `<g>${cloud(90, 74, .7, '#c3ccd8', '')}${cloud(150, 70, .55, '#c3ccd8', '')}${rainDrops(14, 50, 182, 92, 140, '#e6f4ff')}</g>` : sun(150, 82, .6)}
  <path d="M115 44 V156 M40 100 H190" stroke="#fff" stroke-width="6"/><rect x="40" y="44" width="150" height="112" rx="10" fill="none" stroke="#fff" stroke-width="7"/>
  <rect x="32" y="154" width="166" height="10" rx="4" fill="#c99863"/>`;
}
const calendar = (x, y) => hot('Monday', '星期一', `<g transform="translate(${x} ${y})"><rect width="74" height="78" rx="8" fill="#fff" stroke="#e0cfb4" stroke-width="2"/><rect width="74" height="22" rx="8" fill="#ef5a3c"/><rect y="14" width="74" height="8" fill="#ef5a3c"/><text x="37" y="16" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="12" fill="#fff">MONDAY</text><text x="37" y="64" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${K}">1</text></g>`);
function outside(w = 'rain') {
  const sky = w === 'rain' ? '#9fb2c6' : '#bfe6ff';
  return `<rect width="400" height="280" fill="${sky}"/>${w === 'rain' ? cloud(90, 46, 1.1, '#cdd5de') + cloud(280, 40, 1.3, '#cdd5de') : sun(340, 52, .9) + cloud(110, 48, .8)}
  <path d="M0 150 Q60 120 120 146 Q190 116 260 144 Q330 118 400 140 V200 H0Z" fill="${w === 'rain' ? '#7ea877' : '#8fd16a'}"/>
  <g transform="translate(36 120)"><rect width="70" height="70" fill="#ffe1b8"/><path d="M-10 4 L35 -32 L80 4Z" fill="#ef5a3c"/><rect x="26" y="34" width="20" height="36" rx="4" fill="#a8693a"/></g>
  <rect y="196" width="400" height="84" fill="${w === 'rain' ? '#9cc58f' : '#a6dc7a'}"/>`;
}
const puddle = (x, y, w = 60) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .2}" fill="#7cb8de"/><ellipse cx="${x - w * .3}" cy="${y - 2}" rx="${w * .3}" ry="${w * .05}" fill="#bfe3f7"/>`;
const rainbow = (x, y, r = 120) => `<g opacity=".9">${['#ef5a3c', '#ff9f43', '#ffd23f', '#5cc35a', '#3aa8f0', '#8a63d2'].map((c, i) => `<path d="M${x - r + i * 9} ${y} A${r - i * 9} ${r - i * 9} 0 0 1 ${x + r - i * 9} ${y}" stroke="${c}" stroke-width="9" fill="none"/>`).join('')}</g>`;
const wind = (x, y) => `<g class="drift"><path d="M${x} ${y} h60 q14 0 14 -10 q0 -10 -10 -10 q-8 0 -8 8 M${x + 20} ${y + 18} h50 q12 0 12 8 q0 8 -8 8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
/* octopus */
function octo(mode = 'normal') {
  const C = mode === 'sand' ? '#e6cf96' : '#a3578a', D = mode === 'sand' ? '#d4b878' : '#874571';
  if (mode === 'lion') {
    const arms = Array.from({ length: 8 }, (_, i) => { const a = -170 + i * 22.8; return `<g transform="rotate(${a})"><path d="M0 0 L74 -7 L80 0 L74 7Z" fill="#7a3b1e"/>${[14, 30, 46, 62].map(t => `<rect x="${t}" y="-6" width="7" height="12" fill="#fff4e6"/>`).join('')}</g>`; }).join('');
    return `${shadow(40)}<g transform="translate(0 -40)">${arms}</g><ellipse cx="0" cy="-58" rx="24" ry="28" fill="#7a3b1e"/>${[-74, -62, -50].map(y => `<path d="M-22 ${y} Q0 ${y - 6} 22 ${y}" stroke="#fff4e6" stroke-width="5" fill="none"/>`).join('')}<circle cx="-9" cy="-46" r="6" fill="#fff"/><circle cx="9" cy="-46" r="6" fill="#fff"/>${eye(-8, -46, 3)}${eye(10, -46, 3)}${smile(0, -36, 4)}`;
  }
  const arms = Array.from({ length: 8 }, (_, i) => { const sx = -21 + i * 6, ex = -52 + i * 14.8, cu = i < 4 ? -9 : 9; return `<path d="M${sx} -30 Q${(sx + ex) / 2} -6 ${ex} -6 q${cu} 0 ${cu * .6} -9" stroke="${D}" stroke-width="8.5" fill="none" stroke-linecap="round"/>`; }).join('');
  const spots = mode === 'sand' ? `${[[-12, -66], [8, -72], [14, -54], [-16, -50], [2, -60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#c9a964"/>`).join('')}` : '';
  return `${shadow(46)}${arms}<ellipse cx="0" cy="-58" rx="27" ry="31" fill="${C}"/>${spots}<circle cx="-10" cy="-42" r="7" fill="#fff"/><circle cx="10" cy="-42" r="7" fill="#fff"/>${eye(-9, -42, 3.6)}${eye(11, -42, 3.6)}${mode === 'scared' ? oh(1, -30, 3) : smile(1, -31, 5)}${blush(-19, -32, 4)}${blush(21, -32, 4)}`;
}
function bigFish(m = 'hungry') {
  return `<path d="M60 0 L102 -30 L96 0 L102 30Z" fill="#4d6582"/><path d="M-20 -34 Q10 -62 40 -34Z" fill="#4d6582"/>
  <ellipse cx="0" cy="0" rx="72" ry="40" fill="#6a84a3"/><ellipse cx="6" cy="16" rx="50" ry="18" fill="#9fb4cc"/>
  ${[[-10, -14], [14, -20], [30, -6], [-4, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#557091"/>`).join('')}
  ${m === 'scared' ? `<circle cx="-40" cy="-12" r="12" fill="#fff"/><circle cx="-42" cy="-12" r="4" fill="${K}"/><ellipse cx="-66" cy="12" rx="7" ry="9" fill="#5a2230"/>${drop(-28, -34, 1.6)}${drop(-14, -40, 1.2)}`
    : `<circle cx="-40" cy="-12" r="10" fill="#fff"/>${eye(-43, -11, 5)}<path d="M-56 -22 L-30 -16" stroke="${K}" stroke-width="3" stroke-linecap="round"/><path d="M-72 4 Q-56 22 -40 10 L-48 6Z" fill="#5a2230"/><path d="M-66 8 l4 6 l3 -7 l4 6 l3 -7" stroke="#fff" stroke-width="2" fill="none"/>`}`;
}
function lionfish() {
  const fan = Array.from({ length: 9 }, (_, i) => `<path d="M${-20 + i * 6} -12 L${-34 + i * 9} -46" stroke="#7a3b1e" stroke-width="3" stroke-linecap="round"/>`).join('') + Array.from({ length: 6 }, (_, i) => `<path d="M${-14 + i * 6} 12 L${-30 + i * 10} 40" stroke="#c1552a" stroke-width="3" stroke-linecap="round"/>`).join('');
  return `${fan}<path d="M30 0 L50 -16 L50 16Z" fill="#c1552a"/><ellipse cx="0" cy="0" rx="34" ry="17" fill="#c1552a"/>${[-18, -8, 2, 12, 22].map(x => `<rect x="${x}" y="-17" width="5" height="34" fill="#fff4e6"/>`).join('')}<circle cx="-22" cy="-4" r="5" fill="#fff"/>${eye(-22, -4, 2.6)}`;
}
const smallFish = (x, y, s = 1, c = '#ffb43a', d = 0, f = 0) => T(x, y, s, `<path d="M9 0 Q16 -10 23 -9 Q19 0 23 9 Q16 10 9 0Z" fill="${c}"/><path d="M-3 -7 Q3 -15 10 -9 L7 -4Z M-2 7 Q3 13 8 9 L5 4Z" fill="${c}"/><path d="M9 0 Q16 -10 23 -9 Q19 0 23 9 Q16 10 9 0Z M-3 -7 Q3 -15 10 -9 L7 -4Z M-2 7 Q3 13 8 9 L5 4Z" fill="#000" opacity=".14"/><path d="M-15 0 Q-9 -10 1 -9 Q11 -8 14 0 Q11 8 1 9 Q-9 10 -15 0Z" fill="${c}"/><path d="M-3 -7 Q1 0 -3 7" stroke="#fff" stroke-width="1.8" fill="none" opacity=".8"/><path d="M4 -4 q3 4 0 8 M8 -3 q2 3 0 6" stroke="#fff" stroke-width="1.4" fill="none" opacity=".55"/><circle cx="-8" cy="-2" r="2.9" fill="#fff"/>${eye(-8.4, -2, 1.9)}<path d="M-13.4 2.6 q2.4 1.8 4.4 .2" stroke="#272241" stroke-width="1.2" fill="none" stroke-linecap="round"/>`, { c: 'bob', d, f });
function seaBg(sand = true) {
  return `<rect width="400" height="280" fill="#1f7fbf"/><rect y="0" width="400" height="90" fill="#2a95d1"/>
  <g opacity=".1" fill="#fff"><path d="M60 0 L110 0 L60 200 L20 200Z"/><path d="M220 0 L260 0 L240 200 L190 200Z"/></g>
  ${sand ? '<path d="M0 222 Q80 204 170 220 Q260 236 330 216 Q370 206 400 214 V280 H0Z" fill="#f0d9a0"/>' : ''}
  ${[[30, 240, '#3fae5a'], [372, 236, '#2f9a48'], [350, 244, '#4cc06a']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><g class="sway"><path d="M0 0 Q-12 -30 0 -60 Q12 -88 2 -110" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>`).join('')}
  <g transform="translate(76 236)"><path d="M0 0 V-46 M0 -12 Q-18 -16 -20 -40 M-20 -30 Q-30 -32 -31 -44 M0 -16 Q18 -20 20 -48 M19 -34 Q30 -36 31 -50 M0 -30 Q-10 -34 -9 -54 M0 -34 Q9 -40 9 -58" stroke="#e8557f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M0 0 V-46 M0 -12 Q-18 -16 -20 -40 M-20 -30 Q-30 -32 -31 -44 M0 -16 Q18 -20 20 -48 M19 -34 Q30 -36 31 -50 M0 -30 Q-10 -34 -9 -54 M0 -34 Q9 -40 9 -58" stroke="#ff8fb1" stroke-width="4" stroke-linecap="round" fill="none"/></g>
  ${[[120, 200], [250, 180], [320, 210], [180, 150]].map(([x, y], i) => `<g class="rise" style="animation-delay:${i * .8}s"><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#d9f3ff" stroke-width="2"/></g>`).join('')}`;
}
const coral = (x, y) => hot('coral', '珊瑚', `<g transform="translate(${x} ${y})"><path d="M0 0 V-46 M0 -12 Q-18 -16 -20 -40 M-20 -30 Q-30 -32 -31 -44 M0 -16 Q18 -20 20 -48 M19 -34 Q30 -36 31 -50 M0 -30 Q-10 -34 -9 -54 M0 -34 Q9 -40 9 -58" stroke="#e8557f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M0 0 V-46 M0 -12 Q-18 -16 -20 -40 M-20 -30 Q-30 -32 -31 -44 M0 -16 Q18 -20 20 -48 M19 -34 Q30 -36 31 -50 M0 -30 Q-10 -34 -9 -54 M0 -34 Q9 -40 9 -58" stroke="#ff8fb1" stroke-width="4" stroke-linecap="round" fill="none"/></g>`);


/* ======================================================================
   更多角色和場景（分級繪本用）。角色的腳都畫在 (0,0)，往上是負的 y。
   ====================================================================== */
const zzz = (x, y, s = 1) => T(x, y, s, `<text font-family="Fredoka" font-weight="700" font-size="18" fill="#8a7f9e">z</text><text x="12" y="-12" font-family="Fredoka" font-weight="700" font-size="14" fill="#8a7f9e">z</text><text x="22" y="-22" font-family="Fredoka" font-weight="700" font-size="10" fill="#8a7f9e">z</text>`, { c: 'bob' });
const note = (x, y, s = 1, c = '#272241', d = 0) => T(x, y, s, `<path d="M4 -22 V0" stroke="${c}" stroke-width="2.6"/><ellipse cx="0" cy="0" rx="5.5" ry="4.2" fill="${c}" transform="rotate(-20)"/><path d="M4 -22 Q12 -18 12 -10" stroke="${c}" stroke-width="2.6" fill="none"/>`, { c: 'bob', d });
const brows = (x, y, w = 5, k = 1) => `<path d="M${x - w - 4} ${y - k * 3} L${x - 3} ${y}" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x + w + 4} ${y - k * 3} L${x + 3} ${y}" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`;
/* 表情：眼睛在 (x±9s, y)，嘴巴在下面 */
function face(m = 'happy', x = 0, y = 0, s = 1) {
  const ex = 9 * s, my = y + 12 * s, r = 3.4 * s;
  const E2 = (rr = r) => eye(x - ex, y, rr) + eye(x + ex, y, rr);
  switch (m) {
    case 'joy': return arcEye(x - ex, y, 4 * s) + arcEye(x + ex, y, 4 * s) + grin(x, my - 2 * s, 7 * s);
    case 'sad': return E2() + frown(x, my, 5 * s) + drop(x + ex + 4 * s, y + 8 * s, .9);
    case 'cry': return arcEye(x - ex, y + 1, 4 * s, -1) + arcEye(x + ex, y + 1, 4 * s, -1) + oh(x, my, 3.2 * s) + drop(x - ex - 2, y + 9, 1) + drop(x + ex + 2, y + 9, 1);
    case 'scared': return `<circle cx="${x - ex}" cy="${y}" r="${4.4 * s}" fill="#fff" stroke="${K}" stroke-width="1.5"/><circle cx="${x + ex}" cy="${y}" r="${4.4 * s}" fill="#fff" stroke="${K}" stroke-width="1.5"/><circle cx="${x - ex}" cy="${y}" r="${1.8 * s}" fill="${K}"/><circle cx="${x + ex}" cy="${y}" r="${1.8 * s}" fill="${K}"/><path d="M${x - 6 * s} ${my} q${2 * s} ${-3 * s} ${4 * s} 0 t${4 * s} 0 t${4 * s} 0" stroke="${K}" stroke-width="2.2" fill="none"/>`;
    case 'surprised': return `<circle cx="${x - ex}" cy="${y}" r="${4.6 * s}" fill="#fff" stroke="${K}" stroke-width="1.5"/><circle cx="${x + ex}" cy="${y}" r="${4.6 * s}" fill="#fff" stroke="${K}" stroke-width="1.5"/><circle cx="${x - ex}" cy="${y}" r="${2.4 * s}" fill="${K}"/><circle cx="${x + ex}" cy="${y}" r="${2.4 * s}" fill="${K}"/>` + oh(x, my + s, 3.6 * s);
    case 'sleep': return arcEye(x - ex, y + 1, 4 * s, -1) + arcEye(x + ex, y + 1, 4 * s, -1) + `<ellipse cx="${x}" cy="${my}" rx="${2.4 * s}" ry="${2 * s}" fill="#7a2e3a"/>`;
    case 'bored': return flat(x - ex, y, 4 * s) + flat(x + ex, y, 4 * s) + flat(x, my, 4 * s);
    case 'angry': return E2() + brows(x, y - 6 * s, 3 * s) + frown(x, my, 5 * s);
    case 'worried': return E2() + `<path d="M${x - ex - 5} ${y - 7} L${x - ex + 4} ${y - 9} M${x + ex + 5} ${y - 7} L${x + ex - 4} ${y - 9}" stroke="${K}" stroke-width="2.2" stroke-linecap="round"/>` + frown(x, my, 4 * s);
    case 'wink': return eye(x - ex, y, r) + arcEye(x + ex, y, 4 * s) + smile(x, my, 6 * s);
    case 'sing': return arcEye(x - ex, y, 4 * s) + arcEye(x + ex, y, 4 * s) + oh(x, my + s, 3.4 * s);
    case 'tired': return `<path d="M${x - ex - 4} ${y} H${x - ex + 4} M${x + ex - 4} ${y} H${x + ex + 4}" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="${x}" cy="${my + 1}" rx="${4 * s}" ry="${5 * s}" fill="#7a2e3a"/>`;
    default: return E2() + smile(x, my, 6 * s);
  }
}

/* 小朋友和大人：o = {skin, hair, hs:'short|pony|bob|curly|bun|spiky', top, bot, skirt, m, arm:'down|up|wave|hold|point', item, adult, beard, glasses, cap, bow, pj, backpack, apron, back} */
function kid(o = {}) {
  const sk = o.skin || '#f7cba4', hr = o.hair || '#3b2a20', top = o.top || '#3aa8f0', bot = o.bot || '#33465a', ad = !!o.adult;
  const legL = ad ? 46 : 30, bodyH = ad ? 46 : 36, hw = ad ? 21 : 18, hR = ad ? 22 : 24;
  const tY = -legL - bodyH, hY = tY - hR + 6, shoe = o.shoe || '#272241';
  const legs = o.skirt
    ? `<rect x="-11" y="${-legL}" width="8" height="${legL}" fill="${sk}"/><rect x="3" y="${-legL}" width="8" height="${legL}" fill="${sk}"/><path d="M${-hw} ${-legL + 6} L${-hw + 4} ${tY + 14} H${hw - 4} L${hw} ${-legL + 6} Q0 ${-legL + 12} ${-hw} ${-legL + 6}Z" fill="${o.skirt}"/>`
    : `<rect x="-13" y="${-legL - 4}" width="11" height="${legL + 2}" rx="3" fill="${bot}"/><rect x="2" y="${-legL - 4}" width="11" height="${legL + 2}" rx="3" fill="${bot}"/>${o.shorts ? `<rect x="-11" y="${-legL * .45}" width="8" height="${legL * .45}" fill="${sk}"/><rect x="3" y="${-legL * .45}" width="8" height="${legL * .45}" fill="${sk}"/>` : ''}`;
  const shoes = `<ellipse cx="-8" cy="-2" rx="9" ry="5" fill="${shoe}"/><ellipse cx="8" cy="-2" rx="9" ry="5" fill="${shoe}"/>`;
  const sy = tY + 8, arm = (side, a) => { // side -1 left, 1 right ; a angle from straight down, + = outward
    const ang = side * a;
    return `<g transform="translate(${side * (hw - 3)} ${sy}) rotate(${-ang})"><rect x="-5" y="0" width="10" height="${ad ? 34 : 28}" rx="5" fill="${top}"/><circle cx="0" cy="${ad ? 36 : 30}" r="5.6" fill="${sk}"/></g>`;
  };
  const A = { down: [12, 12], up: [150, 150], wave: [12, 150], hold: [12, 80], point: [12, 115], hug: [60, 60], cheer: [130, 160] }[o.arm || 'down'] || [12, 12];
  const torso = `<rect x="${-hw}" y="${tY}" width="${hw * 2}" height="${bodyH + 4}" rx="${ad ? 12 : 14}" fill="${top}"/>`
    + (o.pj ? [0, 1, 2].map(i => `<path d="M${-hw + 2} ${tY + 10 + i * 10} H${hw - 2}" stroke="#fff" stroke-width="3" opacity=".6"/>`).join('') : '')
    + (o.back ? `<rect x="-6" y="${tY - 1}" width="12" height="9" rx="2" fill="#fff"/><path d="M-6 ${tY + 30} h12" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>` : '')
    + (o.apron ? `<path d="M${-hw + 5} ${tY + 8} H${hw - 5} V${-legL + 8} Q0 ${-legL + 14} ${-hw + 5} ${-legL + 8}Z" fill="${o.apron}"/>` : '')
    + (o.coat ? `<path d="M${-hw - 2} ${tY + 2} H${hw + 2} L${hw + 4} ${-legL + 10} H${-hw - 4}Z" fill="${o.coat}"/><path d="M0 ${tY + 4} V${-legL + 10}" stroke="rgba(0,0,0,.13)" stroke-width="2"/>` : '')
    + (o.tie ? `<path d="M0 ${tY + 2} l-4 6 4 18 4 -18z" fill="${o.tie}"/>` : '');
  const bp = o.backpack ? `<rect x="${-hw - 8}" y="${tY + 4}" width="12" height="30" rx="5" fill="${o.backpack}"/>` : '';
  const H = `<circle cx="0" cy="${hY}" r="${hR}" fill="${sk}"/><circle cx="${-hR + 1}" cy="${hY + 3}" r="5" fill="${sk}"/><circle cx="${hR - 1}" cy="${hY + 3}" r="5" fill="${sk}"/>`;
  const top0 = hY - hR;
  const hair = {
    short: `<path d="M${-hR - 1} ${hY + 2} Q${-hR - 2} ${top0 - 6} 0 ${top0 - 2} Q${hR + 2} ${top0 - 6} ${hR + 1} ${hY + 2} Q${hR - 4} ${hY - 12} 6 ${hY - 14} Q-6 ${hY - 8} ${-hR + 2} ${hY - 4}Z" fill="${hr}"/>`,
    spiky: `<path d="M${-hR - 1} ${hY} L${-hR + 2} ${top0 - 2} L-8 ${top0 + 2} L-2 ${top0 - 8} L6 ${top0} L14 ${top0 - 6} L${hR - 2} ${top0 + 4} L${hR + 1} ${hY} Q0 ${hY - 16} ${-hR - 1} ${hY}Z" fill="${hr}"/>`,
    bob: `<path d="M${-hR - 3} ${hY + 14} Q${-hR - 6} ${top0 - 4} 0 ${top0 - 3} Q${hR + 6} ${top0 - 4} ${hR + 3} ${hY + 14} L${hR - 3} ${hY + 14} Q${hR - 2} ${hY - 10} 4 ${hY - 12} Q-8 ${hY - 6} ${-hR + 3} ${hY + 14}Z" fill="${hr}"/>`,
    pony: `<path d="M${hR - 4} ${hY - 10} Q${hR + 22} ${hY - 8} ${hR + 14} ${hY + 22} Q${hR + 6} ${hY + 4} ${hR - 2} ${hY}Z" fill="${hr}"/><path d="M${-hR - 1} ${hY + 4} Q${-hR - 2} ${top0 - 6} 0 ${top0 - 2} Q${hR + 2} ${top0 - 6} ${hR + 1} ${hY + 2} Q${hR - 4} ${hY - 12} 4 ${hY - 14} Q-10 ${hY - 8} ${-hR + 2} ${hY - 2}Z" fill="${hr}"/>`,
    bun: `<circle cx="0" cy="${top0 - 4}" r="10" fill="${hr}"/><path d="M${-hR - 1} ${hY + 4} Q${-hR - 2} ${top0 - 6} 0 ${top0 - 2} Q${hR + 2} ${top0 - 6} ${hR + 1} ${hY + 4} Q${hR - 4} ${hY - 10} 0 ${hY - 13} Q${-hR + 4} ${hY - 10} ${-hR + 2} ${hY + 4}Z" fill="${hr}"/>`,
    curly: Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.05 + i * .11); return `<circle cx="${(Math.cos(a) * (hR + 1)).toFixed(1)}" cy="${(hY + Math.sin(a) * (hR + 1)).toFixed(1)}" r="8" fill="${hr}"/>`; }).join('') + `<circle cx="0" cy="${top0 + 2}" r="10" fill="${hr}"/>`,
    bald: `<path d="M${-hR - 1} ${hY} Q${-hR} ${hY - 10} ${-hR + 6} ${hY - 12} M${hR + 1} ${hY} Q${hR} ${hY - 10} ${hR - 6} ${hY - 12}" stroke="${hr}" stroke-width="5" fill="none" stroke-linecap="round"/>`
  }[o.hs || 'short'];
  const extras = ''
    + (o.glasses ? `<g fill="none" stroke="${K}" stroke-width="2"><circle cx="-9" cy="${hY}" r="6.5"/><circle cx="9" cy="${hY}" r="6.5"/><path d="M-2.5 ${hY} H2.5"/></g>` : '')
    + (o.cap ? `<path d="M${-hR - 1} ${hY - 11} Q${-hR - 3} ${top0 - 13} 0 ${top0 - 14} Q${hR + 3} ${top0 - 13} ${hR + 1} ${hY - 11} Q0 ${hY - 22} ${-hR - 1} ${hY - 11}Z" fill="${o.cap}"/><path d="M0 ${top0 - 14} V${hY - 18} M${-hR * .55} ${top0 - 9} Q${-hR * .62} ${hY - 24} ${-hR * .5} ${hY - 15} M${hR * .55} ${top0 - 9} Q${hR * .62} ${hY - 24} ${hR * .5} ${hY - 15}" stroke="#000" stroke-opacity=".16" stroke-width="1.8" fill="none"/><circle cx="0" cy="${top0 - 14}" r="3" fill="${o.cap}"/><path d="M${-hR - 3} ${hY - 11} Q0 ${hY - 27} ${hR + 3} ${hY - 11} Q${hR - 2} ${hY - 5} 0 ${hY - 12} Q${-hR + 2} ${hY - 5} ${-hR - 3} ${hY - 11}Z" fill="${o.cap}"/><path d="M${-hR - 3} ${hY - 11} Q0 ${hY - 27} ${hR + 3} ${hY - 11} Q${hR - 2} ${hY - 5} 0 ${hY - 12} Q${-hR + 2} ${hY - 5} ${-hR - 3} ${hY - 11}Z" fill="#000" opacity=".22"/>` : '')
    + (o.bow ? `<path d="M${hR - 10} ${top0 + 4} l10 -8 v14z M${hR - 10} ${top0 + 4} l-10 -8 v14z" fill="${o.bow}"/><circle cx="${hR - 10}" cy="${top0 + 4}" r="3" fill="${o.bow}"/>` : '')
    + (o.hat ? o.hat(hY, top0, hR) : '');
  const hand = o.arm === 'hold' ? [hw - 3 + 30 * Math.sin(80 * Math.PI / 180), sy + 30 * Math.cos(80 * Math.PI / 180)] : [hw + 2, sy + 30];
  return `${shadow(ad ? 26 : 24)}${bp}${legs}${shoes}${arm(-1, A[0])}${torso}${o.arm === 'hug' ? '' : ''}${H}${hair}${o.beard ? `<path d="M${-hR + 4} ${hY + 6} Q0 ${hY + hR + 14} ${hR - 4} ${hY + 6} Q0 ${hY + 22} ${-hR + 4} ${hY + 6}Z" fill="${hr}"/>` : ''}<g>${face(o.m || 'happy', 0, hY + 3, ad ? .95 : 1)}</g>${blush(-14, hY + 12, 4)}${blush(14, hY + 12, 4)}${extras}${arm(1, A[1])}${o.item ? `<g transform="translate(${hand[0].toFixed(1)} ${hand[1].toFixed(1)})">${o.item}</g>` : ''}`;
}

/* ---------- animals ---------- */
function chick(m = 'happy', o = {}) {
  const wing = o.flap ? `<path d="M-20 -30 Q-44 -56 -40 -22 Q-30 -26 -20 -22Z" fill="#f5b800"/><path d="M20 -30 Q44 -56 40 -22 Q30 -26 20 -22Z" fill="#f5b800"/>` : `<ellipse cx="-22" cy="-24" rx="7" ry="12" fill="#f5b800" transform="rotate(20 -22 -24)"/><ellipse cx="22" cy="-24" rx="7" ry="12" fill="#f5b800" transform="rotate(-20 22 -24)"/>`;
  return `${shadow(22)}<path d="M-8 -2 l-3 -8 M-8 -2 l-6 -2 M-8 -2 l1 -6 M8 -2 l3 -8 M8 -2 l6 -2 M8 -2 l-1 -6" stroke="#f08a00" stroke-width="2.6" stroke-linecap="round"/><path d="M-6 -8 V-2 M6 -8 V-2" stroke="#f08a00" stroke-width="3"/>
  ${wing}<ellipse cx="0" cy="-28" rx="24" ry="23" fill="#ffd23f"/><path d="M-4 -50 q2 -10 6 -2 q4 -8 5 2" fill="#ffd23f"/>
  ${face(m, 0, -34, .85)}<path d="M-5 -27 L5 -27 L0 -20Z" fill="#f08a00"/>${blush(-15, -25, 3.5)}${blush(15, -25, 3.5)}
  ${o.hat ? `<path d="M-15 -48 Q0 -64 15 -48Z" fill="${o.hat}"/><path d="M10 -49 q12 -2 15 3 q-8 1 -15 -1z" fill="${o.hat}"/>` : ''}`;
}
function owl(m = 'happy', o = {}) {
  const fl = o.flute ? `<g transform="translate(-2 -40) rotate(-12)"><rect x="-6" y="-3" width="58" height="6" rx="3" fill="#c9ccd6"/>${[10, 20, 30, 40].map(x => `<circle cx="${x}" cy="0" r="1.6" fill="#6b6f80"/>`).join('')}</g>` : '';
  return `${shadow(28)}<path d="M-10 -2 l-4 -6 M-10 -2 v-7 M-10 -2 l4 -6 M10 -2 l-4 -6 M10 -2 v-7 M10 -2 l4 -6" stroke="#e9a800" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="0" cy="-36" rx="30" ry="36" fill="#9a6a44"/><ellipse cx="0" cy="-26" rx="19" ry="22" fill="#e9cda8"/>${[[-8, -30], [6, -24], [-4, -16], [8, -12]].map(([x, y]) => `<path d="M${x - 3} ${y} q3 3 6 0" stroke="#b58b62" stroke-width="2" fill="none"/>`).join('')}
  <path d="M-26 -66 L-20 -84 L-10 -68Z M26 -66 L20 -84 L10 -68Z" fill="#9a6a44"/>
  <circle cx="-11" cy="-56" r="11" fill="#fff4df"/><circle cx="11" cy="-56" r="11" fill="#fff4df"/>
  ${m === 'joy' || m === 'sing' ? arcEye(-11, -55, 5) + arcEye(11, -55, 5) : eye(-11, -56, 5) + eye(11, -56, 5)}<path d="M-4 -48 L4 -48 L0 -40Z" fill="#e9a800"/>
  <ellipse cx="-28" cy="-34" rx="8" ry="18" fill="#7d5434" transform="rotate(12 -28 -34)"/><ellipse cx="28" cy="-34" rx="8" ry="18" fill="#7d5434" transform="rotate(-12 28 -34)"/>${fl}`;
}
function snake(m = 'happy', o = {}) {
  const G = o.c || '#5cbf4a', D = o.d || '#3f9a33';
  return `${shadow(46)}<path d="M-48 -8 Q-50 -26 -26 -26 Q0 -26 0 -12 Q0 2 26 -2 Q46 -6 42 -22" stroke="${D}" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M-48 -8 Q-50 -26 -26 -26 Q0 -26 0 -12 Q0 2 26 -2 Q46 -6 42 -22" stroke="${G}" stroke-width="17" fill="none" stroke-linecap="round"/>
  ${[[-38, -22], [-14, -22], [8, -6], [30, -6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#ffd23f"/>`).join('')}
  <path d="M-48 -6 q-10 6 -16 0" stroke="${D}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M42 -22 Q40 -44 50 -56" stroke="${G}" stroke-width="17" fill="none" stroke-linecap="round"/>
  <ellipse cx="54" cy="-62" rx="21" ry="16" fill="${G}"/>${face(m, 54, -66, .8)}
  ${m === 'sleep' ? '' : `<path d="M74 -58 l10 -2 m-10 2 l9 5" stroke="#e53935" stroke-width="2" stroke-linecap="round"/>`}${blush(42, -56, 3.5)}${blush(66, -56, 3.5)}`;
}
function mouse(m = 'happy', o = {}) {
  return `${shadow(22)}<path d="M18 -10 Q44 -8 40 -30" stroke="#d58a9a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="-8" cy="-3" rx="8" ry="4" fill="#d58a9a"/><ellipse cx="8" cy="-3" rx="8" ry="4" fill="#d58a9a"/>
  <ellipse cx="0" cy="-24" rx="20" ry="22" fill="#a9a3b3"/>${o.apron ? `<path d="M-14 -34 H14 V-6 Q0 -2 -14 -6Z" fill="#fff"/>` : `<ellipse cx="0" cy="-18" rx="12" ry="13" fill="#d8d3df"/>`}
  <circle cx="-17" cy="-62" r="12" fill="#a9a3b3"/><circle cx="17" cy="-62" r="12" fill="#a9a3b3"/><circle cx="-17" cy="-62" r="7" fill="#f6b9c4"/><circle cx="17" cy="-62" r="7" fill="#f6b9c4"/>
  <circle cx="0" cy="-50" r="19" fill="#a9a3b3"/>${face(m, 0, -53, .8)}<circle cx="0" cy="-45" r="3" fill="#e2778c"/>
  ${o.chef ? `<rect x="-11" y="-82" width="22" height="12" fill="#fff" stroke="#ddd"/><circle cx="-8" cy="-86" r="8" fill="#fff"/><circle cx="8" cy="-86" r="8" fill="#fff"/><circle cx="0" cy="-90" r="9" fill="#fff"/>` : ''}`;
}
const bird = (x, y, s = 1, c = '#3aa8f0', m = 'happy', d = 0) => T(x, y, s, `<path d="M-2 10 v6 M4 10 v6" stroke="#f08a00" stroke-width="2"/><ellipse cx="0" cy="0" rx="14" ry="12" fill="${c}"/><path d="M-4 0 Q-18 -14 -20 4Z" fill="rgba(0,0,0,.13)"/><path d="M12 -2 L20 1 L12 4Z" fill="#f5b800"/>${m === 'sleep' ? arcEye(5, -3, 3, -1) : m === 'angry' ? eye(5, -3, 2.4) + '<path d="M1 -9 L9 -6" stroke="#272241" stroke-width="2"/>' : eye(5, -3, 2.4)}`, { c: 'bob', d });
function elephant(m = 'happy', o = {}) {
  const G = '#a8b2c1', D = '#8d97a8';
  const trunk = o.spray ? `<path d="M44 -72 Q66 -80 70 -110" stroke="${G}" stroke-width="13" fill="none" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map(i => `<g class="fall" style="animation-delay:${i * .2}s">${drop(64 + i * 10, -118 + i * 4, 1.6)}</g>`).join('')}` : `<path d="M44 -66 Q62 -56 58 -30 Q56 -22 62 -20" stroke="${G}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  return `${shadow(52)}<rect x="-40" y="-34" width="16" height="34" rx="6" fill="${D}"/><rect x="14" y="-34" width="16" height="34" rx="6" fill="${D}"/>
  <ellipse cx="-6" cy="-48" rx="50" ry="34" fill="${G}"/><rect x="-26" y="-34" width="16" height="34" rx="6" fill="${G}"/><rect x="26" y="-34" width="16" height="34" rx="6" fill="${G}"/>
  <path d="M-54 -50 q-12 4 -8 16" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="18" cy="-72" rx="22" ry="26" fill="${D}"/>${trunk}<circle cx="38" cy="-80" r="24" fill="${G}"/>${face(m, 40, -86, .8)}${blush(28, -74, 4)}<path d="M48 -62 q8 4 14 -2" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
}
function giraffe(m = 'happy', o = {}) {
  const Y = '#f2c14e', S = '#c27a35';
  const neck = o.eat ? 'M10 -70 Q20 -130 40 -170' : 'M10 -70 Q16 -120 22 -160';
  const hx = o.eat ? 46 : 26, hy = o.eat ? -178 : -170;
  return `${shadow(40)}${[-26, -10, 14, 30].map(x => `<rect x="${x - 5}" y="-56" width="10" height="56" fill="${Y}"/><rect x="${x - 5}" y="-6" width="10" height="6" fill="#6b4423"/>`).join('')}
  <ellipse cx="0" cy="-62" rx="40" ry="22" fill="${Y}"/><path d="M-38 -64 q-14 6 -12 22" stroke="${Y}" stroke-width="4" fill="none"/>
  <path d="${neck}" stroke="${Y}" stroke-width="18" fill="none" stroke-linecap="round"/>
  ${[[-14, -64], [6, -70], [22, -58], [-26, -56], [14, -96], [18, -124], [o.eat ? 32 : 22, -148]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="5" fill="${S}"/>`).join('')}
  <g transform="translate(${hx} ${hy})"><path d="M-6 -14 v-10 M6 -14 v-10" stroke="#6b4423" stroke-width="3"/><circle cx="-6" cy="-26" r="3.5" fill="#6b4423"/><circle cx="6" cy="-26" r="3.5" fill="#6b4423"/>
  <ellipse cx="-14" cy="-10" rx="7" ry="3.5" fill="${Y}"/><ellipse cx="14" cy="-10" rx="7" ry="3.5" fill="${Y}"/><ellipse cx="0" cy="0" rx="16" ry="18" fill="${Y}"/><ellipse cx="0" cy="10" rx="11" ry="9" fill="#f7d98a"/>${face(m, 0, -4, .7)}</g>`;
}
function monkey(m = 'happy', o = {}) {
  const B = '#9a6a44', L = '#e9cda8';
  const sw = o.swing;
  return `${sw ? '' : shadow(24)}<path d="M14 -18 Q40 -18 36 -44 Q34 -56 26 -50" stroke="${B}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="-8" cy="-4" rx="9" ry="5" fill="${B}"/><ellipse cx="8" cy="-4" rx="9" ry="5" fill="${B}"/>
  <ellipse cx="0" cy="-28" rx="20" ry="24" fill="${B}"/><ellipse cx="0" cy="-24" rx="12" ry="15" fill="${L}"/>
  ${sw ? `<path d="M-14 -44 Q-20 -70 -10 -96" stroke="${B}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M14 -44 Q24 -56 30 -40" stroke="${B}" stroke-width="8" fill="none" stroke-linecap="round"/>` : `<path d="M-16 -40 Q-30 -26 -24 -12" stroke="${B}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M16 -40 Q30 -26 24 -12" stroke="${B}" stroke-width="8" fill="none" stroke-linecap="round"/>`}
  <circle cx="-22" cy="-66" r="9" fill="${L}" stroke="${B}" stroke-width="4"/><circle cx="22" cy="-66" r="9" fill="${L}" stroke="${B}" stroke-width="4"/>
  <circle cx="0" cy="-66" r="19" fill="${B}"/><path d="M-13 -66 Q-13 -80 0 -74 Q13 -80 13 -66 Q16 -50 0 -50 Q-16 -50 -13 -66Z" fill="${L}"/>${face(m, 0, -67, .7)}`;
}
function kangaroo(m = 'happy', o = {}) {
  const C = '#d49a5c', L = '#f0d2a6';
  return `${o.hop ? '' : shadow(30)}<path d="M-16 -16 Q-54 -10 -66 4" stroke="${C}" stroke-width="10" fill="none" stroke-linecap="round"/>
  <ellipse cx="-4" cy="-6" rx="22" ry="7" fill="${C}"/><ellipse cx="-4" cy="-34" rx="22" ry="30" fill="${C}"/><ellipse cx="2" cy="-30" rx="13" ry="20" fill="${L}"/>
  ${o.baby ? `<circle cx="4" cy="-34" r="9" fill="${C}"/>${eye(1, -35, 2)}${eye(8, -35, 2)}<path d="M-4 -40 l-2 -8 M10 -40 l2 -8" stroke="${C}" stroke-width="4" stroke-linecap="round"/><path d="M-8 -28 Q4 -22 16 -28" stroke="#b47c42" stroke-width="3" fill="none"/>` : `<path d="M-8 -28 Q4 -22 16 -28" stroke="#b47c42" stroke-width="3" fill="none"/>`}
  <path d="M10 -50 q12 4 14 14 M8 -44 q12 6 12 16" stroke="${C}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M-6 -92 l-6 -22 l10 12Z M10 -92 l4 -24 l4 14Z" fill="${C}"/><ellipse cx="4" cy="-78" rx="16" ry="18" fill="${C}"/><ellipse cx="14" cy="-70" rx="10" ry="8" fill="${L}"/>
  ${face(m, 6, -82, .65)}<circle cx="21" cy="-72" r="3" fill="${K}"/>`;
}
function penguin(m = 'happy', o = {}) {
  if (o.swim) return `<path d="M-30 0 l-12 -8 v16z" fill="#f5a623"/><ellipse cx="0" cy="0" rx="34" ry="17" fill="#2f3650"/><path d="M-26 4 Q0 18 30 4 Q4 10 -26 4Z" fill="#fff"/><path d="M-2 2 Q-14 18 -26 16" stroke="#2f3650" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="26" cy="-4" r="13" fill="#2f3650"/><ellipse cx="28" cy="0" rx="8" ry="6" fill="#fff"/>${eye(30, -6, 2.6)}<path d="M38 -4 L48 -1 L38 2Z" fill="#f5a623"/>`;
  return `${shadow(24)}<ellipse cx="-8" cy="-3" rx="9" ry="4" fill="#f5a623"/><ellipse cx="8" cy="-3" rx="9" ry="4" fill="#f5a623"/>
  <ellipse cx="0" cy="-34" rx="22" ry="32" fill="#2f3650"/><ellipse cx="0" cy="-30" rx="15" ry="25" fill="#fff"/>
  <path d="M-21 -44 Q-36 -30 -30 -16 M21 -44 Q36 -30 30 -16" stroke="#2f3650" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${face(m, 0, -48, .7)}<path d="M-4 -42 L4 -42 L0 -36Z" fill="#f5a623"/>${blush(-11, -38, 3)}${blush(11, -38, 3)}`;
}
function parrot(m = 'happy', o = {}) {
  return `<path d="M-4 -10 L-14 40 L-2 36 L4 44 L8 -8Z" fill="#3aa8f0"/><path d="M0 -10 L-4 40 L6 30Z" fill="#ffd23f"/>
  <ellipse cx="0" cy="-30" rx="18" ry="26" fill="#ef3b2d"/><path d="M-16 -34 Q-30 -10 -10 6 Q-8 -14 -2 -24Z" fill="#3aa8f0"/><path d="M-14 -26 Q-22 -10 -10 0" stroke="#ffd23f" stroke-width="4" fill="none"/>
  <circle cx="2" cy="-58" r="16" fill="#ef3b2d"/><circle cx="8" cy="-60" r="7" fill="#fff"/>${m === 'joy' ? arcEye(8, -60, 3.4) : eye(8, -60, 3.2)}
  <path d="M14 -56 Q30 -56 24 -40 Q20 -46 14 -48Z" fill="#3a3a3a"/><path d="M-6 0 v10 M4 0 v10" stroke="#7a5230" stroke-width="3"/>${m === 'talk' || m === 'sing' ? '' : ''}`;
}

/* ---------- things ---------- */
const tree = (x, y, s = 1, c = '#4fae4a', o = {}) => T(x, y, s, `<path d="M-8 0 Q-6 -50 -4 -70 H4 Q6 -50 8 0Z" fill="#8a5a34"/>${o.branch ? '<path d="M2 -62 Q30 -74 58 -72" stroke="#8a5a34" stroke-width="7" fill="none" stroke-linecap="round"/>' : ''}<g class="${o.still ? '' : 'sway'}"><circle cx="-26" cy="-82" r="26" fill="${c}"/><circle cx="24" cy="-84" r="28" fill="${c}"/><circle cx="0" cy="-108" r="32" fill="${c}"/><circle cx="-6" cy="-98" r="16" fill="#fff" opacity=".12"/>${o.fruit ? [[-24, -86], [20, -96], [4, -118], [30, -74]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="${o.fruit}"/>`).join('') : ''}</g>`);
const bush = (x, y, s = 1, c = '#5cbf4a') => T(x, y, s, `<circle cx="-14" cy="-10" r="14" fill="${c}"/><circle cx="12" cy="-12" r="16" fill="${c}"/><circle cx="0" cy="-20" r="15" fill="${c}"/>`);
const grass = (y = 214, c = '#8fd16a', c2 = '#7cc456') => `<rect y="${y}" width="400" height="${280 - y}" fill="${c}"/><path d="M0 ${y} Q100 ${y - 8} 200 ${y} T400 ${y} V${y + 6} H0Z" fill="${c2}"/>`;
function skyBg(o = {}) {
  const sky = o.night ? '#22305a' : o.dusk ? '#ffb88a' : '#bfe6ff';
  return `<rect width="400" height="280" fill="${sky}"/>${o.night ? Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 71) % 400}" cy="${(i * 37) % 150}" r="${i % 3 ? 1.2 : 2}" fill="#fff" opacity=".8"/>`).join('') + '<circle cx="330" cy="50" r="22" fill="#fff4c2"/><circle cx="340" cy="44" r="20" fill="#22305a"/>' : (o.sun === false ? '' : sun(340, 50, .7)) + cloud(90, 50, .9) + cloud(230, 34, .6)}
  ${o.hills === false ? '' : `<path d="M0 170 Q70 130 140 160 Q210 120 280 156 Q340 130 400 150 V220 H0Z" fill="${o.night ? '#2f5a4a' : '#9fd977'}"/>`}`;
}
const meadow = (o = {}) => skyBg(o) + grass(o.y || 214, o.night ? '#3c6b4f' : '#8fd16a', o.night ? '#335e45' : '#7cc456') + (o.flowers === false ? '' : flower(40, 244, '#ffcf3f') + flower(360, 252) + flower(330, 238, '#b68cff') + flower(70, 262, '#ff8fb1'));
const cliff = (x = 290, top = 120) => `<path d="M${x} 280 L${x + 8} ${top + 20} Q${x + 14} ${top} ${x + 40} ${top} H400 V280Z" fill="#b98a5e"/><path d="M${x + 8} ${top + 20} Q${x + 14} ${top} ${x + 40} ${top} H400 V${top + 12} H${x + 36} Q${x + 20} ${top + 14} ${x + 12} ${top + 30}Z" fill="#7cc456"/><path d="M${x + 30} ${top + 60} l20 10 M${x + 60} ${top + 100} l24 -8 M${x + 20} ${top + 120} l16 6" stroke="#9a6f48" stroke-width="4" stroke-linecap="round"/>`;
const pond = (x, y, w = 90) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .26}" fill="#5cc3f2"/><ellipse cx="${x - w * .3}" cy="${y - 3}" rx="${w * .35}" ry="${w * .06}" fill="#bfe8fb"/>`;
const stone = (x, y, s = 1, c = '#b9b2a6') => T(x, y, s, `<ellipse cx="0" cy="-12" rx="40" ry="16" fill="${c}"/><ellipse cx="-10" cy="-18" rx="18" ry="5" fill="#fff" opacity=".25"/>`);
function blimp(x, y, s = 1, o = {}) {
  return T(x, y, s, `<g class="drift"><path d="M60 0 L84 -22 L86 0 L84 22Z" fill="#1d6fb8"/><ellipse cx="0" cy="0" rx="74" ry="30" fill="#3aa8f0"/><path d="M-60 -10 Q0 -22 60 -10" stroke="#8fd0ff" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-18" y="26" width="38" height="14" rx="6" fill="#1d6fb8"/><circle cx="-8" cy="33" r="3" fill="#fff"/><circle cx="4" cy="33" r="3" fill="#fff"/><circle cx="14" cy="33" r="3" fill="#fff"/>
  ${o.flag !== false ? `<path d="M-6 -29 V-56" stroke="#7a5230" stroke-width="3"/><path d="M-6 -56 H18 L12 -48 L18 -40 H-6Z" fill="#ef3b2d"/>` : ''}${o.rider ? `<g transform="translate(0 30) scale(.4)">${o.rider}</g>` : ''}</g>`);
}
const flagS = (x, y, s = 1) => T(x, y, s, `<path d="M0 0 V-60" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/><g class="sway"><path d="M0 -60 H34 L26 -50 L34 -40 H0Z" fill="#ef3b2d"/></g>`);
const flute = (x, y, s = 1, r = -10) => T(x, y, s, `<rect x="-34" y="-4" width="68" height="8" rx="4" fill="#c9ccd6"/>${[-14, -4, 6, 16, 26].map(a => `<circle cx="${a}" cy="0" r="2" fill="#6b6f80"/>`).join('')}<rect x="-34" y="-4" width="10" height="8" rx="3" fill="#aeb2c0"/>`, { r });
const stove = (x, y, s = 1, o = {}) => T(x, y, s, `<rect x="-40" y="-70" width="80" height="70" rx="6" fill="#e8e5ef"/><rect x="-30" y="-46" width="60" height="36" rx="5" fill="#33465a"/><rect x="-24" y="-40" width="48" height="24" rx="4" fill="${o.on ? '#ff9f43' : '#4a5d72'}" opacity=".85"/>${[-24, -8, 8, 24].map(a => `<circle cx="${a}" cy="-60" r="4" fill="#9aa3b3"/>`).join('')}<rect x="-44" y="-76" width="88" height="8" rx="3" fill="#c9c5d3"/>${o.pot ? `<rect x="-20" y="-98" width="40" height="22" rx="5" fill="#ef5a3c"/><rect x="-24" y="-100" width="48" height="5" rx="2" fill="#c8432a"/>` : ''}`);
const cake = (x, y, s = 1) => T(x, y, s, `<rect x="-22" y="-22" width="44" height="22" rx="4" fill="#f3c98b"/><path d="M-22 -16 Q-11 -10 0 -16 Q11 -10 22 -16 V-22 H-22Z" fill="#ff8fb1"/><circle cx="-10" cy="-26" r="4" fill="#e53935"/><circle cx="8" cy="-26" r="4" fill="#e53935"/>`);
const steam = (x, y, s = 1) => T(x, y, s, `<g class="rise"><path d="M-8 0 q-6 -10 0 -20 q6 -10 0 -20 M8 0 q-6 -10 0 -20 q6 -10 0 -20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/></g>`);
const swingT = (x, y, s = 1, who = '') => T(x, y, s, `<path d="M-60 -150 H60" stroke="#8a5a34" stroke-width="10" stroke-linecap="round"/><g class="sway" style="transform-origin:0 -150px"><path d="M-22 -150 V-30 M22 -150 V-30" stroke="#7a5230" stroke-width="3"/><rect x="-28" y="-32" width="56" height="8" rx="3" fill="#ef5a3c"/>${who}</g>`);
const fence = (y = 214, c = '#c99863') => `<path d="M0 ${y - 30} H400 M0 ${y - 14} H400" stroke="${c}" stroke-width="6"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 30 + 4}" y="${y - 42}" width="10" height="44" rx="3" fill="${c}"/>`).join('')}`;
const pool = (x, y, w = 110) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .22}" fill="#3aa8f0"/><ellipse cx="${x}" cy="${y - 2}" rx="${w - 8}" ry="${w * .22 - 5}" fill="#5cc3f2"/><path d="M${x - w * .5} ${y - 4} q10 -4 20 0 M${x + w * .2} ${y + 4} q10 -4 20 0" stroke="#d9f3ff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const zooBg = (o = {}) => skyBg(o) + grass(o.y || 214, '#a6dc7a', '#93cf67') + fence(o.y || 214) + (o.sign ? `<g transform="translate(${o.sign} 120)"><path d="M-4 0 V80 M60 0 V80" stroke="#8a5a34" stroke-width="6"/><rect x="-14" y="-6" width="84" height="38" rx="8" fill="#ffd23f" stroke="#e9a800" stroke-width="3"/><text x="28" y="20" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#272241">ZOO</text></g>` : '');
function roomBg(o = {}) { // o.wall, o.floor, o.win: 'day'|'night'|'storm'|false, o.winX
  const wx = o.winX ?? 40;
  const win = o.win === false ? '' : `<rect x="${wx}" y="44" width="130" height="100" rx="10" fill="${o.win === 'night' ? '#22305a' : o.win === 'storm' ? '#3b4766' : '#bfe6ff'}"/>
  ${o.win === 'night' ? `<circle cx="${wx + 96}" cy="76" r="14" fill="#fff4c2"/>` : o.win === 'storm' ? `${cloud(wx + 50, 74, .6, '#6d7893', '')}${rainDrops(12, wx + 8, wx + 122, 80, 138, '#cfe3ff')}` : `${sun(wx + 96, 78, .45)}${cloud(wx + 40, 74, .45)}`}
  <path d="M${wx + 65} 44 V144 M${wx} 94 H${wx + 130}" stroke="#fff" stroke-width="6"/><rect x="${wx}" y="44" width="130" height="100" rx="10" fill="none" stroke="#fff" stroke-width="7"/><rect x="${wx - 8}" y="142" width="146" height="9" rx="4" fill="#c99863"/>`;
  return `<rect width="400" height="280" fill="${o.wall || '#fdf1dc'}"/><rect y="214" width="400" height="66" fill="${o.floor || '#e3b98a'}"/><path d="M0 214 H400" stroke="rgba(0,0,0,.13)" stroke-width="3"/>${win}${o.dark ? '<rect width="400" height="280" fill="#101530" opacity=".55"/>' : ''}`;
}
const bed = (x, y, s = 1, o = {}) => T(x, y, s, `<rect x="-80" y="-60" width="12" height="60" rx="4" fill="#a8693a"/><rect x="70" y="-40" width="10" height="40" rx="4" fill="#a8693a"/><rect x="-74" y="-34" width="150" height="24" rx="6" fill="#fff"/><rect x="-74" y="-14" width="150" height="10" fill="#a8693a"/><ellipse cx="-50" cy="-38" rx="20" ry="9" fill="#fff" stroke="#e6e1d8" stroke-width="2"/>${o.sleeper ? `<g transform="translate(-44 -30)">${o.sleeper}</g>` : ''}<path d="M-30 -36 Q20 -50 76 -36 V-12 H-30Z" fill="${o.blanket || '#7cb8de'}"/>`);
const clockA = (x, y, s = 1, o = {}) => T(x, y, s, `<g class="${o.ring ? 'shake' : ''}"><circle cx="-14" cy="-30" r="8" fill="#ef5a3c"/><circle cx="14" cy="-30" r="8" fill="#ef5a3c"/><circle cx="0" cy="-12" r="22" fill="#ef5a3c"/><circle cx="0" cy="-12" r="17" fill="#fff"/><path d="M0 -12 V-24 M0 -12 L8 -12" stroke="#272241" stroke-width="2.6" stroke-linecap="round"/><path d="M-12 8 l-4 6 M12 8 l4 6" stroke="#ef5a3c" stroke-width="4" stroke-linecap="round"/></g>${o.ring ? '<path d="M-34 -36 l-8 -6 M34 -36 l8 -6 M-36 -20 h-10 M36 -20 h10" stroke="#ffb627" stroke-width="3" stroke-linecap="round"/>' : ''}`);
const wallClock = (x, y, s = 1, h = 8) => T(x, y, s, `<circle r="22" fill="#fff" stroke="#272241" stroke-width="4"/>${[0, 90, 180, 270].map(a => `<rect x="-1.5" y="-19" width="3" height="5" fill="#272241" transform="rotate(${a})"/>`).join('')}<path d="M0 0 V-14" stroke="#272241" stroke-width="2.6" stroke-linecap="round"/><path d="M0 0 L${(10 * Math.sin(h * Math.PI / 6)).toFixed(1)} ${(-10 * Math.cos(h * Math.PI / 6)).toFixed(1)}" stroke="#272241" stroke-width="3.4" stroke-linecap="round"/>`);
const toothbrush = (r = -30) => `<g transform="rotate(${r})"><rect x="-3" y="-30" width="6" height="34" rx="3" fill="#3aa8f0"/><rect x="-4" y="-40" width="8" height="12" rx="2" fill="#fff" stroke="#ccc"/></g>`;
const sinkMirror = (x, y, s = 1) => T(x, y, s, `<rect x="-36" y="-150" width="72" height="80" rx="30" fill="#d9f0ff" stroke="#9fb4cc" stroke-width="5"/><path d="M-16 -130 l12 -12 M-10 -118 l18 -18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="-50" y="-62" width="100" height="14" rx="6" fill="#fff" stroke="#cfd6e0" stroke-width="2"/><rect x="-30" y="-48" width="60" height="48" fill="#fff" stroke="#cfd6e0" stroke-width="2"/><path d="M0 -62 V-74 H10" stroke="#9aa3b3" stroke-width="4" fill="none"/>`);
const table = (x, y, s = 1, top = '') => T(x, y, s, `<rect x="-70" y="-58" width="140" height="10" rx="4" fill="#a8693a"/><rect x="-62" y="-48" width="8" height="48" fill="#8a5a34"/><rect x="54" y="-48" width="8" height="48" fill="#8a5a34"/>${top}`);
const breakfast = (x = 0, y = -58) => `<g transform="translate(${x} ${y})"><ellipse cx="-24" cy="-4" rx="22" ry="6" fill="#fff" stroke="#ddd" stroke-width="2"/><ellipse cx="-24" cy="-7" rx="10" ry="6" fill="#fff"/><circle cx="-24" cy="-7" r="4.5" fill="#ffc21a"/><rect x="6" y="-22" width="24" height="20" rx="6" fill="#e7b46a"/><rect x="9" y="-19" width="18" height="15" rx="4" fill="#f6dba8"/><rect x="38" y="-24" width="14" height="22" rx="3" fill="#fff" stroke="#ccc" stroke-width="2"/><rect x="40" y="-14" width="10" height="10" fill="#ffb43a"/></g>`;
function schoolBg(o = {}) {
  return skyBg({ hills: false }) + `<g transform="translate(${o.x ?? 200} 214)"><rect x="-120" y="-110" width="240" height="110" fill="#f6d7a7"/><path d="M-130 -110 L0 -160 L130 -110Z" fill="#ef5a3c"/>${wallClock(0, -128, .7, o.h ?? 8)}
  ${[-90, -50, 50, 90].map(a => `<rect x="${a - 14}" y="-86" width="28" height="26" rx="4" fill="#bfe6ff" stroke="#fff" stroke-width="3"/>`).join('')}<rect x="-20" y="-56" width="40" height="56" rx="6" fill="#a8693a"/><text y="-96" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="14" fill="#272241">SCHOOL</text></g>
  <rect y="214" width="400" height="66" fill="#cfd3da"/><path d="M0 238 H400" stroke="#fff" stroke-width="4" stroke-dasharray="18 14"/>${bush(30, 214, 1.2)}${bush(370, 214, 1.1)}`;
}
const tv = (x, y, s = 1, inner = '') => T(x, y, s, `<rect x="-70" y="-50" width="140" height="92" rx="10" fill="#272241"/><svg x="-62" y="-42" width="124" height="76" viewBox="0 0 124 76"><rect width="124" height="76" fill="#bfe6ff"/>${inner}</svg><path d="M-20 42 L-30 60 M20 42 L30 60" stroke="#272241" stroke-width="5" stroke-linecap="round"/>`);
const flashlight = (r = 0, on = true) => `<g transform="rotate(${r})">${on ? '<path d="M14 -6 L120 -40 L120 40 L14 6Z" fill="#fff6b0" opacity=".55"/>' : ''}<rect x="-26" y="-7" width="32" height="14" rx="4" fill="#ffb43a"/><path d="M6 -10 L16 -12 V12 L6 10Z" fill="#ef5a3c"/><circle cx="-14" cy="0" r="3" fill="#c8432a"/></g>`;
const bolt = (x, y, s = 1) => T(x, y, s, `<path d="M6 -40 L-12 2 H2 L-8 40 L16 -6 H2 L12 -40Z" fill="#ffe14d" stroke="#ffb627" stroke-width="2"/>`, { c: 'pulse' });
const supplies = (x, y, s = 1) => T(x, y, s, `<rect x="-60" y="-34" width="120" height="34" rx="4" fill="#d9a45f"/><path d="M-60 -34 L-44 -46 H76 L60 -34Z" fill="#e8bc7d"/>${[-46, -30].map(a => `<rect x="${a}" y="-74" width="14" height="40" rx="5" fill="#8fd0ff" stroke="#3aa8f0" stroke-width="2"/><rect x="${a + 3}" y="-80" width="8" height="7" fill="#3aa8f0"/>`).join('')}${[0, 18].map(a => `<rect x="${a - 8}" y="-58" width="16" height="24" rx="3" fill="#ef5a3c"/><rect x="${a - 8}" y="-50" width="16" height="8" fill="#fff"/>`).join('')}<g transform="translate(44 -46)">${flashlight(-20, false)}</g>`);
/* space */
const stars = (n = 40, h = 280) => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 97 + 13) % 400}" cy="${(i * 53 + 7) % h}" r="${i % 4 ? 1.1 : 2}" fill="#fff" opacity="${i % 3 ? .6 : 1}"${i % 5 ? '' : ' class="beat"'}/>`).join('');
const spaceBg = () => `<rect width="400" height="280" fill="#141a3a"/><path d="M0 220 Q140 120 400 60" stroke="#fff" stroke-width="40" opacity=".05" fill="none"/>${stars(46)}`;
const planet = (x, y, r, c, o = {}) => `<g transform="translate(${x} ${y})">${o.ring ? `<ellipse rx="${r * 1.8}" ry="${r * .45}" fill="none" stroke="${o.ring}" stroke-width="${r * .18}" transform="rotate(-14)"/>` : ''}<circle r="${r}" fill="${c}"/><path d="M${-r * .7} ${-r * .2} Q0 ${-r * .4} ${r * .8} ${-r * .1}" stroke="#fff" stroke-width="${r * .12}" opacity=".18" fill="none"/>${o.ring ? `<path d="M${-r * 1.75} ${r * .3} A${r * 1.8} ${r * .45} -14 0 0 ${r * 1.75} ${-r * .55}" stroke="${o.ring}" stroke-width="${r * .18}" fill="none" transform="rotate(0)"/>` : ''}${o.face ? face(o.face, 0, -r * .1, r / 30) : ''}</g>`;
const earth = (x, y, r = 30) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#3aa8f0"/><path d="M${-r * .6} ${-r * .5} q${r * .4} ${-r * .2} ${r * .5} ${r * .2} q${-r * .1} ${r * .4} ${r * .4} ${r * .5} q${-r * .3} ${r * .4} ${-r * .7} ${r * .1}Z M${r * .2} ${r * .2} q${r * .3} ${-r * .3} ${r * .6} 0 q0 ${r * .4} ${-r * .3} ${r * .6}Z" fill="#5cc35a"/><circle r="${r}" fill="none" stroke="#bfe6ff" stroke-width="3" opacity=".6"/></g>`;
function rocket(x, y, s = 1, o = {}) {
  return T(x, y, s, `${o.fire !== false ? `<g class="pulse"><path d="M-14 40 Q0 96 14 40Z" fill="#ffb627"/><path d="M-8 40 Q0 76 8 40Z" fill="#fff6b0"/></g>` : ''}<path d="M-20 10 L-40 44 L-18 38Z M20 10 L40 44 L18 38Z" fill="#ef3b2d"/><path d="M0 -80 Q30 -40 22 40 H-22 Q-30 -40 0 -80Z" fill="#f4f6fb"/><path d="M0 -80 Q16 -60 20 -44 H-20 Q-16 -60 0 -80Z" fill="#ef3b2d"/><circle cx="0" cy="-14" r="11" fill="#3aa8f0" stroke="#9aa3b3" stroke-width="4"/>${o.rider ? `<g transform="translate(0 -12) scale(.3)">${o.rider}</g>` : ''}<rect x="-22" y="34" width="44" height="8" rx="3" fill="#9aa3b3"/>`, { r: o.r || 0 });
}
function rover(m = 'happy', o = {}) {
  const wh = [-34, -12, 12, 34].map(x => `<circle cx="${x}" cy="-12" r="11" fill="#33465a"/><circle cx="${x}" cy="-12" r="4" fill="#9aa3b3"/>`).join('');
  return `${shadow(46)}${wh}<path d="M-40 -22 H40" stroke="#6d7893" stroke-width="5"/><rect x="-44" y="-50" width="88" height="26" rx="6" fill="#f2f2f5" stroke="#c9ccd6" stroke-width="2"/><rect x="-36" y="-58" width="60" height="10" rx="2" fill="#3f5fa8"/>${[-30, -18, -6, 6].map(x => `<path d="M${x} -58 V-48" stroke="#8fb0ff" stroke-width="1.5"/>`).join('')}
  <path d="M30 -50 V-86" stroke="#9aa3b3" stroke-width="5"/><g transform="translate(30 -96)"><rect x="-20" y="-12" width="40" height="24" rx="8" fill="#f2f2f5" stroke="#c9ccd6" stroke-width="2"/>${m === 'joy' ? arcEye(-8, -1, 4) + arcEye(8, -1, 4) : `<circle cx="-8" cy="0" r="7" fill="#272241"/><circle cx="8" cy="0" r="7" fill="#272241"/><circle cx="-6" cy="-2" r="2.5" fill="#8fd0ff"/><circle cx="10" cy="-2" r="2.5" fill="#8fd0ff"/>`}</g>
  ${o.arm ? `<path d="M-44 -36 L-66 -22 L-62 -6" stroke="#9aa3b3" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-62" cy="-4" r="5" fill="#6d7893"/>` : ''}<path d="M-30 -50 V-74" stroke="#9aa3b3" stroke-width="2.5"/><circle cx="-30" cy="-76" r="3" fill="#ef3b2d" class="beat"/>`;
}
const marsBg = () => `<rect width="400" height="280" fill="#f0b48a"/><circle cx="70" cy="46" r="16" fill="#fff4e0" opacity=".8"/><path d="M0 150 Q60 120 120 146 Q200 110 270 140 Q340 118 400 136 V280 H0Z" fill="#d46a3a"/><path d="M0 200 Q100 186 200 200 T400 196 V280 H0Z" fill="#c2552b"/>${[[60, 230, 16], [150, 250, 10], [330, 236, 20], [260, 262, 8]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .55}" fill="#9e4423"/><ellipse cx="${x - r * .3}" cy="${y - r * .2}" rx="${r * .4}" ry="${r * .15}" fill="#d97a4f"/>`).join('')}`;
const screen = (x, y, s = 1, inner = '') => T(x, y, s, `<rect x="-50" y="-36" width="100" height="66" rx="6" fill="#272241"/><svg x="-44" y="-30" width="88" height="54" viewBox="0 0 88 54"><rect width="88" height="54" fill="#141a3a"/>${inner}</svg><rect x="-8" y="30" width="16" height="12" fill="#6d7893"/>`);
/* volcano */
function volcano(x, y, s = 1, st = 'sleep') {
  const smoke = st === 'steam' ? `<g class="rise"><circle cx="-6" cy="-130" r="10" fill="#fff" opacity=".85"/><circle cx="6" cy="-148" r="13" fill="#fff" opacity=".7"/><circle cx="-4" cy="-170" r="16" fill="#fff" opacity=".5"/></g>`
    : st === 'erupt' ? `<g class="rise"><circle cx="-20" cy="-150" r="26" fill="#6b6870"/><circle cx="16" cy="-170" r="30" fill="#7a7780"/><circle cx="-8" cy="-200" r="34" fill="#5d5a62"/><circle cx="30" cy="-210" r="22" fill="#6b6870"/></g><g class="pulse"><path d="M-18 -118 Q-30 -150 -10 -160 Q0 -140 4 -162 Q24 -150 18 -118Z" fill="#ff7a1a"/><path d="M-8 -118 Q-10 -140 0 -146 Q8 -136 8 -118Z" fill="#ffd23f"/></g>` : '';
  const lava = st === 'erupt' ? `<path d="M-14 -118 Q-26 -80 -44 -50 Q-60 -26 -70 0 H-52 Q-40 -30 -22 -60 Q-8 -90 6 -118Z" fill="#ff5a1a"/><path d="M-8 -116 Q-20 -84 -34 -58" stroke="#ffd23f" stroke-width="4" fill="none"/>` : '';
  const crack = st === 'crack' || st === 'steam' ? `<path d="M10 -110 l-8 20 l10 14 l-10 22" stroke="#ff7a1a" stroke-width="4" fill="none" stroke-linejoin="round"/>` : '';
  return T(x, y, s, `${smoke}<path d="M-130 0 L-26 -118 Q0 -126 26 -118 L130 0Z" fill="${st === 'sleep' ? '#7aa65a' : '#7d6a5c'}"/><path d="M-26 -118 Q0 -112 26 -118 L44 -96 Q0 -86 -44 -96Z" fill="${st === 'sleep' ? '#5e8c44' : '#5c4c41'}"/><path d="M-130 0 L-60 -78 Q-40 -60 -50 -30 Q-70 -10 -130 0Z" fill="#fff" opacity=".08"/>${crack}${lava}<ellipse cx="0" cy="-118" rx="24" ry="5" fill="${st === 'erupt' ? '#ff7a1a' : '#4a3d34'}"/>`);
}
const house = (x, y, s = 1, c = '#ffe1b8', roof = '#ef5a3c') => T(x, y, s, `<rect x="-30" y="-50" width="60" height="50" fill="${c}"/><path d="M-38 -48 L0 -80 L38 -48Z" fill="${roof}"/><rect x="-8" y="-26" width="16" height="26" rx="3" fill="#a8693a"/><rect x="12" y="-40" width="12" height="12" fill="#bfe6ff"/>`);
const car = (x, y, s = 1, c = '#3aa8f0', o = {}) => T(x, y, s, `<path d="M-50 -14 V-30 Q-46 -36 -30 -38 L-18 -56 H22 L36 -38 Q50 -36 52 -28 V-14Z" fill="${c}"/><path d="M-14 -52 H0 V-38 H-24Z M6 -52 H18 L28 -38 H6Z" fill="#d9f0ff"/>${o.bags ? '<rect x="-30" y="-74" width="60" height="18" rx="4" fill="#ffb43a"/><path d="M-30 -60 H30" stroke="#c8432a" stroke-width="3"/>' : ''}<circle cx="-28" cy="-12" r="11" fill="#272241"/><circle cx="30" cy="-12" r="11" fill="#272241"/><circle cx="-28" cy="-12" r="4" fill="#ccc"/><circle cx="30" cy="-12" r="4" fill="#ccc"/>`, { f: o.f });
const field = (x, y, w = 120, c = '#d9c35a') => `<rect x="${x}" y="${y}" width="${w}" height="30" fill="${c}"/>${Array.from({ length: Math.floor(w / 12) }, (_, i) => `<path d="M${x + 6 + i * 12} ${y + 28} V${y + 6}" stroke="#b8a240" stroke-width="2"/>`).join('')}`;
/* music */
const violin = (r = 0, s = 1) => `<g transform="rotate(${r}) scale(${s})"><path d="M0 -40 Q14 -40 12 -24 Q8 -16 12 -8 Q18 6 12 18 Q6 26 0 26 Q-6 26 -12 18 Q-18 6 -12 -8 Q-8 -16 -12 -24 Q-14 -40 0 -40Z" fill="#b5602a"/><rect x="-3" y="-72" width="6" height="36" fill="#3b2a20"/><circle cx="0" cy="-74" r="4" fill="#3b2a20"/><path d="M-5 -6 Q-2 -2 -5 2 M5 -6 Q2 -2 5 2" stroke="#3b2a20" stroke-width="2" fill="none"/><path d="M-1 -60 V20 M1 -60 V20" stroke="#f5e6c8" stroke-width=".8"/></g>`;
const bowS = (r = 0) => `<g transform="rotate(${r})"><path d="M-50 0 H50" stroke="#7a5230" stroke-width="3"/><path d="M-48 3 H48" stroke="#f5e6c8" stroke-width="1.5"/></g>`;
const cello = (x, y, s = 1) => T(x, y, s, `<path d="M0 -80 Q22 -80 20 -56 Q14 -44 20 -32 Q30 -8 20 10 Q10 22 0 22 Q-10 22 -20 10 Q-30 -8 -20 -32 Q-14 -44 -20 -56 Q-22 -80 0 -80Z" fill="#9a4a20"/><rect x="-3" y="-130" width="6" height="56" fill="#3b2a20"/><path d="M0 22 V34" stroke="#555" stroke-width="3"/>`);
const drumS = (x, y, s = 1) => T(x, y, s, `<rect x="-26" y="-30" width="52" height="30" fill="#ef3b2d"/><ellipse cx="0" cy="-30" rx="26" ry="8" fill="#f4f6fb" stroke="#ccc"/><ellipse cx="0" cy="0" rx="26" ry="8" fill="#c8432a"/><path d="M-26 -26 L-8 -4 L8 -26 L26 -4" stroke="#ffd23f" stroke-width="2" fill="none"/>`);
const standMusic = (x, y, s = 1) => T(x, y, s, `<path d="M0 0 V-60 M-12 0 L0 -12 L12 0" stroke="#33465a" stroke-width="3" fill="none"/><rect x="-22" y="-84" width="44" height="28" rx="2" fill="#fff" stroke="#33465a" stroke-width="2"/>${[0, 1, 2].map(i => `<path d="M-18 ${-78 + i * 8} H18" stroke="#aaa" stroke-width="1"/>`).join('')}`);
const curtainStage = () => `<rect width="400" height="280" fill="#2b1f3f"/><rect y="0" width="400" height="30" fill="#a8233a"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 40} 30 q20 14 40 0" fill="#a8233a"/>`).join('')}<path d="M0 0 H60 Q40 120 60 230 H0Z M400 0 H340 Q360 120 340 230 H400Z" fill="#c22a44"/><rect y="196" width="400" height="84" fill="#8a5a34"/><rect y="196" width="400" height="6" fill="#a8693a"/><g opacity=".22"><path d="M140 0 L90 200 H190Z M260 0 L210 200 H310Z" fill="#fff6b0"/></g>`;
const rainTown = (o = {}) => `<rect width="400" height="280" fill="${o.light ? '#b9c6d6' : '#9fb2c6'}"/>${cloud(90, 40, 1.1, '#cdd5de')}${cloud(290, 36, 1.3, '#cdd5de')}${[[50, '#e8c6a0', '#c8432a'], [130, '#d9e7f2', '#33465a'], [220, '#f5d6d6', '#8a63d2'], [320, '#e6efd3', '#2e8b4a']].map(([x, c, r], i) => `<g transform="translate(${x} 210)"><rect x="-34" y="-${80 + i % 2 * 20}" width="68" height="${80 + i % 2 * 20}" fill="${c}"/><path d="M-40 -${78 + i % 2 * 20} L0 -${110 + i % 2 * 20} L40 -${78 + i % 2 * 20}Z" fill="${r}"/><rect x="-22" y="-60" width="14" height="14" fill="#fff6b0"/><rect x="8" y="-60" width="14" height="14" fill="#fff6b0"/><rect x="-8" y="-30" width="16" height="30" fill="#7a5230"/></g>`).join('')}<rect y="210" width="400" height="70" fill="#7d8796"/>${puddle(110, 240, 40)}${puddle(300, 252, 50)}${o.rain === false ? '' : rainDrops(36, 6, 396, 6, 230, '#e6f1ff')}`;
