/* 聖誕節特輯・6 歲（Phonics）：5 本聖誕繪本。畫圖工具在 kit.js、kit2.js；粉圓的工具從 ham.js 複製進來 */
(() => {
  const hamster = (m = 'happy', o = {}) => {
    const c = o.c || '#cfc6b8', b = o.belly || '#fbf7f0', st = o.stripe || '#6b6258';
    return `${shadow(26)}<ellipse cx="-12" cy="-2" rx="7" ry="4" fill="#f3a9b6"/><ellipse cx="12" cy="-2" rx="7" ry="4" fill="#f3a9b6"/>
    <ellipse cx="0" cy="-24" rx="30" ry="25" fill="${c}"/><ellipse cx="0" cy="-18" rx="19" ry="17" fill="${b}"/>
    <circle cx="-17" cy="-66" r="8" fill="${c}"/><circle cx="17" cy="-66" r="8" fill="${c}"/><circle cx="-17" cy="-66" r="4.5" fill="#f3a9b6"/><circle cx="17" cy="-66" r="4.5" fill="#f3a9b6"/>
    <ellipse cx="0" cy="-48" rx="24" ry="21" fill="${c}"/>
    <path d="M0 -69 Q2 -60 0 -54" stroke="${st}" stroke-width="5" stroke-linecap="round" fill="none"/>
    ${o.cheeks ? `<ellipse cx="-20" cy="-41" rx="13" ry="11" fill="${c}"/><ellipse cx="20" cy="-41" rx="13" ry="11" fill="${c}"/><ellipse cx="-20" cy="-39" rx="8" ry="6" fill="${b}"/><ellipse cx="20" cy="-39" rx="8" ry="6" fill="${b}"/>` : `<ellipse cx="0" cy="-38" rx="12" ry="8" fill="${b}"/>`}
    ${face(m, 0, -50, .7)}<ellipse cx="0" cy="-42" rx="3" ry="2.2" fill="#e2778c"/>
    <path d="M-6 -41 H-18 M-6 -39 L-17 -36 M6 -41 H18 M6 -39 L17 -36" stroke="#8a8073" stroke-width="1" opacity=".7"/>
    ${o.item ? `<g transform="translate(0 -28)">${o.item}</g>` : ''}<ellipse cx="-9" cy="-28" rx="5" ry="4" fill="#f3a9b6"/><ellipse cx="9" cy="-28" rx="5" ry="4" fill="#f3a9b6"/>`;
  };
  const seed = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${4 * s}" ry="${2.4 * s}" fill="#5a4a3a" transform="rotate(-30 ${x} ${y})"/><path d="M${x - 2 * s} ${y + 1 * s} l${4 * s} ${-2 * s}" stroke="#d9cdb8" stroke-width="${.8 * s}"/>`;
  const chew = (s = 1) => `<g transform="scale(${s})"><rect x="-14" y="-4" width="28" height="8" rx="3" fill="#d9a066"/><path d="M-10 -2 h6 M2 1 h8" stroke="#a8693a" stroke-width="1.4"/></g>`;
  const hamWheel = (x, y, s = 1, inner = '') => T(x, y, s, `<path d="M-6 0 L0 -50 L6 0" stroke="#9fa4b5" stroke-width="6" fill="none"/>
    <circle cy="-56" r="50" fill="#7fd3f0" stroke="#3aa8f0" stroke-width="6"/><g class="spin-slow"><circle cy="-56" r="42" fill="none" stroke="#bfe8fb" stroke-width="3" stroke-dasharray="10 12"/></g><circle cy="-56" r="6" fill="#3aa8f0"/>${inner}`);
  const waterBottle = (x, y, s = 1) => T(x, y, s, `<rect x="-10" y="-60" width="20" height="44" rx="8" fill="#bfe8fb" opacity=".9"/><rect x="-10" y="-40" width="20" height="24" rx="6" fill="#69c3ff"/><path d="M0 -16 L4 0" stroke="#9fa4b5" stroke-width="4" stroke-linecap="round"/>${drop(6, 8, 1)}`);
  const cage = (x, y, s = 1, inner = '', o = {}) => T(x, y, s, `<rect x="-150" y="-150" width="300" height="150" rx="10" fill="${o.bg || '#fdfaf2'}" opacity=".55"/>
    <rect x="-150" y="-34" width="300" height="34" rx="6" fill="#f2e3c4"/>${R2(26).map(i => `<path d="M${-140 + i * 11} -30 q4 -4 8 0" stroke="#d9c39a" stroke-width="2" fill="none"/>`).join('')}
    ${inner}
    ${R2(23).map(i => o.open && i >= 16 && i <= 19 ? '' : `<path d="M${-143 + i * 13} -150 V-34" stroke="#9fa4b5" stroke-width="2" opacity=".75"/>`).join('')}
    ${o.open ? `<path d="M64 -120 V-34 M110 -120 V-34" stroke="#7d8496" stroke-width="4"/><g transform="translate(110 -120) skewY(18)"><rect x="0" y="0" width="56" height="86" fill="none" stroke="#7d8496" stroke-width="4"/>${R2(4).map(i => `<path d="M${10 + i * 12} 0 V86" stroke="#9fa4b5" stroke-width="2"/>`).join('')}</g>` : ''}
    <rect x="-150" y="-150" width="300" height="150" rx="10" fill="none" stroke="#7d8496" stroke-width="5"/><rect x="-156" y="-8" width="312" height="10" rx="4" fill="#3aa8f0"/>`);
  const night = (wall = '#33395a') => roomBg({ wall, floor: '#5a4a6a', win: 'night', winX: 300 });
  const lily = (m = 'happy', o = {}) => kid({ hs: 'pony', hair: '#7a4a25', top: '#ff8fb1', skirt: '#8a63d2', m, ...o });
  const W = { c: '#ece8e2', belly: '#ffffff', stripe: '#8b8b95' }; // 粉圓：白色、頭上一條灰線
  const mom = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bob', hair: '#3b2a20', top: '#8a63d2', skirt: '#33465a', m, ...o });
  const boba = (m = 'happy', o = {}) => hamster(m, { ...W, ...o });
  const B = (x, y, s, m = 'happy', o = {}) => T(x, y, s, boba(m, o));
  const candy = (x, y, s = 1) => T(x, y, s, `<circle r="14" fill="#ff8fb1"/><path d="M-6 -10 Q0 0 -6 10 M2 -13 Q8 0 2 13" stroke="#fff" stroke-width="3" fill="none"/><path d="M-14 0 L-30 -11 V11Z M14 0 L30 -11 V11Z" fill="#ff8fb1"/>`);
  const tube = (x, y, s = 1) => T(x, y, s, `<rect x="-40" y="-36" width="80" height="36" fill="#c98b4e"/><ellipse cx="40" cy="-18" rx="9" ry="18" fill="#a8693a"/><ellipse cx="-40" cy="-18" rx="9" ry="18" fill="#5a3a24"/><path d="M-30 -30 L20 -6" stroke="#b07a42" stroke-width="2"/>`);
  const hHouse = (x, y, s = 1) => T(x, y, s, `<path d="M-30 0 V-30 L0 -50 L30 -30 V0Z" fill="#e8b27a"/><path d="M-34 -28 L0 -54 L34 -28" stroke="#a8693a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-10 0 V-14 Q0 -24 10 -14 V0Z" fill="#5a3a24"/>`);
  /* ---------- 聖誕小工具（都畫在 (0,0)，往上是負的 y） ---------- */
  const starPath = (ro = 22, ri = 9) => 'M' + R2(10).map(i => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? ri : ro; return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join(' L') + 'Z';
  const starS = (x, y, s = 1, lit = false) => T(x, y, s, `${lit ? '<g class="pulse"><circle r="28" fill="#ffe680" opacity=".28"/><circle r="20" fill="#ffe680" opacity=".35"/></g>' : ''}<path d="${starPath()}" fill="#ffd23f" stroke="#e9a800" stroke-width="2.5" stroke-linejoin="round"/><path d="M-6 -6 L-2 -12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`);
  const qp = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
  const BULB = ['#e53935', '#ffd23f', '#3aa8f0', '#5cc35a', '#ff8fb1'];
  const lightsOn = (lit) => [[-58, -44, 0, -28, 58, -44], [-44, -84, 0, -70, 44, -84], [-30, -118, 0, -106, 30, -118]].map(([x0, y0, cx, cy, x1, y1], r) =>
    `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="#2a5a36" stroke-width="2" fill="none"/>` + R2(6).map(i => { const t = .08 + i * .168, x = qp(x0, cx, x1, t).toFixed(1), y = (qp(y0, cy, y1, t) + 3).toFixed(1), c = BULB[(i + r) % 5]; return lit ? `<circle cx="${x}" cy="${y}" r="8" fill="${c}" opacity=".35" class="beat"/><circle cx="${x}" cy="${y}" r="4" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>` : `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}" opacity=".75" stroke="#2a5a36" stroke-width="1"/>`; }).join('')).join('');
  const ORN = [[-40, -36, '#e53935'], [22, -42, '#ffd23f'], [48, -32, '#3aa8f0'], [-14, -80, '#ffd23f'], [28, -78, '#e53935'], [-28, -70, '#3aa8f0'], [8, -114, '#e53935'], [-12, -124, '#ff8fb1']];
  const xtree = (x, y, s = 1, o = {}) => T(x, y, s, `${shadow(56)}<rect x="-9" y="-26" width="18" height="24" fill="#8a5a34"/><rect x="-24" y="-16" width="48" height="16" rx="3" fill="#c8432a"/><rect x="-24" y="-12" width="48" height="3" fill="#ffd23f"/>`
    + `<path d="M-72 -24 L0 -96 L72 -24Z" fill="#2f8a46"/><path d="M-56 -66 L0 -130 L56 -66Z" fill="#37a050"/><path d="M-40 -104 L0 -160 L40 -104Z" fill="#41b05a"/>`
    + (o.balls ? ORN.map(([a, b, c]) => `<circle cx="${a}" cy="${b}" r="6" fill="${c}"/><circle cx="${a - 2}" cy="${b - 2}" r="1.8" fill="#fff" opacity=".7"/>`).join('') : '')
    + (o.lights ? lightsOn(o.lit) : '') + (o.star ? starS(0, -164, .85, o.lit) : ''));
  const garland = () => `<path d="M0 22 Q50 42 100 22 T200 22 T300 22 T400 22" stroke="#3f8a4f" stroke-width="8" fill="none" stroke-linecap="round"/>${[[50, 32], [150, 12], [250, 32], [350, 12], [100, 22], [300, 22]].map(([a, b], i) => `<circle cx="${a}" cy="${b + 6}" r="5" fill="${BULB[i % 5]}"/>`).join('')}`;
  const xRoom = (o = {}) => roomBg({ wall: o.wall || '#fdeede', floor: o.floor || '#d9a36b', win: o.win ?? 'night', winX: o.winX ?? 230 }) + (o.win === false ? '' : `<g>${R2(6).map(i => `<circle cx="${(o.winX ?? 230) + 14 + i * 21}" cy="${56 + (i * 23) % 70}" r="2.4" fill="#fff"/>`).join('')}</g>`) + garland();
  const HAT = `<path d="M-28 -10 Q-22 -58 12 -62 Q34 -60 40 -32 L30 -30 Q26 -44 16 -44 Q10 -28 26 -10Z" fill="#e53935"/><path d="M-20 -12 Q-14 -48 10 -52" stroke="#ff7a7a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/><rect x="-32" y="-14" width="64" height="15" rx="7.5" fill="#fff" stroke="#e3e3ea" stroke-width="1.5"/><circle cx="36" cy="-30" r="9" fill="#fff" stroke="#e3e3ea" stroke-width="1.5"/>`;
  const santaHat = (x, y, s = 1, r = 0) => T(x, y, s, HAT, { r });
  const santaOn = () => (hY, top0, hR) => `<g transform="translate(0 ${hY - 7}) scale(${((hR + 5) / 30).toFixed(2)})">${HAT}</g>`;
  const flatHat = (x, y, s = 1) => T(x, y, s, `<path d="M-34 -4 Q-10 -18 26 -10 L40 -6 Q30 -2 -34 -4Z" fill="#e53935"/><rect x="-38" y="-6" width="76" height="9" rx="4.5" fill="#fff" stroke="#e3e3ea" stroke-width="1.5"/><ellipse cx="44" cy="-3" rx="9" ry="5" fill="#fff" stroke="#e3e3ea" stroke-width="1.5"/>`);
  const mat = (x, y, w = 150, c = '#2f8a46') => rug(x, y, w, c);
  const pat = (m = 'happy', o = {}) => cat(m, { c: '#a9afbd', d: '#7d8496', ...o }) + (o.hat ? `<g transform="translate(0 -72) scale(.46) rotate(-6)">${HAT}</g>` : '');
  const sam = (m = 'happy', o = {}) => kid({ hs: 'short', hair: '#3b2a20', top: '#3aa8f0', bot: '#33465a', m, ...o });
  /* 雪人：o.n 幾顆雪球、o.eyes 石頭眼睛、o.arms 樹枝手、o.scarf 圍巾顏色、o.hat、o.smile */
  const snowM = (x, y, s = 1, o = {}) => { const n = o.n ?? 3; return T(x, y, s, `${shadow(36)}<circle cy="-34" r="34" fill="#fff" stroke="#dce9f5" stroke-width="2.5"/>${n > 1 ? '<circle cy="-90" r="25" fill="#fff" stroke="#dce9f5" stroke-width="2.5"/>' : ''}${n > 2 ? '<circle cy="-130" r="18" fill="#fff" stroke="#dce9f5" stroke-width="2.5"/>' : ''}`
    + (o.arms ? '<path d="M-22 -96 L-56 -120 M-44 -112 L-50 -128 M22 -96 L56 -118 M46 -112 L56 -128" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><circle cy="-94" r="3" fill="#5a5a66"/><circle cy="-80" r="3" fill="#5a5a66"/>' : '')
    + (o.eyes ? '<circle cx="-7" cy="-134" r="3.6" fill="#5a5a66"/><circle cx="7" cy="-134" r="3.6" fill="#5a5a66"/><path d="M0 -128 L16 -124 L0 -121Z" fill="#ff8a1f"/>' : '')
    + (o.smile ? R2(5).map(i => `<circle cx="${-8 + i * 4}" cy="${-118 + Math.abs(i - 2) * -1.5}" r="1.5" fill="#5a5a66"/>`).join('') : '')
    + (o.scarf ? `<path d="M-19 -114 Q0 -104 19 -114 L19 -106 Q0 -96 -19 -106Z" fill="${o.scarf}"/><path d="M8 -106 L16 -80 L6 -78 L2 -104Z" fill="${o.scarf}"/><path d="M-12 -110 v6 M-2 -107 v6 M10 -108 v6 M8 -90 l8 -2" stroke="#fff" stroke-width="2.4"/>` : '')
    + (o.hat ? '<rect x="-21" y="-149" width="42" height="7" rx="3" fill="#272241"/><rect x="-13" y="-174" width="26" height="27" rx="2" fill="#272241"/><rect x="-13" y="-155" width="26" height="5" fill="#e53935"/>' : '')); };
  const scarfI = (x, y, s = 1, r = 0, c = '#e53935') => T(x, y, s, `<path d="M-56 4 Q-28 -18 0 0 T56 -4" stroke="${c}" stroke-width="13" fill="none"/><path d="M-56 4 Q-28 -18 0 0 T56 -4" stroke="#fff" stroke-width="13" fill="none" stroke-dasharray="5 15" opacity=".85"/>${R2(4).map(i => `<path d="M${-57 - (i % 2)} ${-1 + i * 3.5} l-9 ${2 + i}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><path d="M57 ${-9 + i * 3.5} l9 ${-1 + i}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}`, { r, c: 'drift' });
  const stoneI = (x, y, s = 1) => T(x, y, s, `<ellipse rx="7" ry="5.5" fill="#6b6f80"/><ellipse cx="-2" cy="-2" rx="2.5" ry="1.5" fill="#fff" opacity=".4"/>`);
  const stickI = (x, y, s = 1, r = 0) => T(x, y, s, `<path d="M-30 0 L30 0 M10 0 L20 -12" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/>`, { r });
  const snowball = (x, y, r = 30) => `<circle cx="${x}" cy="${y - r}" r="${r}" fill="#fff" stroke="#dce9f5" stroke-width="2.5"/><path d="M${x - r * .5} ${y - r * 1.3} q${r * .3} -${r * .25} ${r * .6} 0" stroke="#dce9f5" stroke-width="2" fill="none"/>`;
  const kim = (m = 'happy', o = {}) => kid({ hs: 'bob', hair: '#2a1d16', top: '#ff8fb1', bot: '#5a4a8a', coat: '#e0457b', hat: winterHat('#8a63d2'), m, ...o });
  const ben = (m = 'happy', o = {}) => kid({ hs: 'short', hair: '#3b2a20', top: '#3aa8f0', bot: '#33465a', coat: '#2f6b8f', skin: '#e9b48a', hat: o.scarf === false ? winterHat('#ffb43a') : (a, b, c) => winterHat('#ffb43a')(a, b, c) + scarfOn('#e53935')(a, b, c), m, ...o });
  const dadS = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#2a1d16', top: '#5cc35a', bot: '#33465a', glasses: 1, m, ...o });
  /* 星星和樹 */
  const tim = (m = 'happy', o = {}) => kid({ hs: 'curly', hair: '#2a1d16', top: '#ffb43a', bot: '#3a5a8a', skin: '#c98b5e', m, ...o });
  const momS = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bob', hair: '#2a1d16', top: '#e0457b', skirt: '#33465a', skin: '#c98b5e', m, ...o });
  const dadT = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#2a1d16', top: '#3aa8f0', bot: '#33465a', skin: '#c98b5e', m, ...o });
  const stool = (x, y, s = 1) => T(x, y, s, `<path d="M-20 -40 L-28 0 M20 -40 L28 0" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/><path d="M-24 -18 H24" stroke="#8a5a34" stroke-width="5"/><rect x="-30" y="-48" width="60" height="11" rx="5" fill="#c98b4e"/>`);
  const ball = (x, y, s = 1, c = '#e53935') => T(x, y, s, `<rect x="-3" y="-15" width="6" height="5" fill="#c9a227"/><path d="M0 -15 q-4 -6 0 -9" stroke="#c9a227" stroke-width="1.5" fill="none"/><circle cy="0" r="10" fill="${c}"/><circle cx="-3" cy="-3" r="3" fill="#fff" opacity=".6"/>`);
  const lightStr = (x, y, s = 1) => T(x, y, s, `<path d="M-40 0 Q-20 14 0 0 T40 0" stroke="#2a5a36" stroke-width="2" fill="none"/>${R2(5).map(i => `<circle cx="${-36 + i * 18}" cy="${i % 2 ? 9 : 2}" r="4" fill="${BULB[i]}"/>`).join('')}`);
  /* 禮物 */
  const bowShape = (c = '#ff6fae') => `<path d="M-3 2 L-14 18 L-6 18 L0 8Z M3 2 L14 18 L6 18 L0 8Z" fill="${c}"/><path d="M0 0 C-10 -16 -32 -14 -28 -2 C-26 8 -10 4 0 0Z M0 0 C10 -16 32 -14 28 -2 C26 8 10 4 0 0Z" fill="${c}"/><path d="M0 0 C-8 -10 -22 -10 -21 -3 M0 0 C8 -10 22 -10 21 -3" stroke="#fff" stroke-width="2" fill="none" opacity=".45"/><circle r="5.5" fill="${c}" stroke="rgba(0,0,0,.15)"/>`;
  const bowI = (x, y, s = 1, c = '#ff6fae') => T(x, y, s, bowShape(c));
  const giftBox = (x, y, s = 1, c = '#3aa8f0', rib = '#ff6fae', o = {}) => T(x, y, s, `${shadow(34)}<rect x="-30" y="-48" width="60" height="48" rx="3" fill="${c}"/><rect x="-30" y="-48" width="60" height="48" rx="3" fill="#000" opacity=".06"/>${o.rib === false ? '' : `<rect x="-5" y="-48" width="10" height="48" fill="${rib}"/>`}`
    + (o.open ? `${o.inside || ''}<g transform="translate(26 -70) rotate(28)"><rect x="-34" y="-6" width="68" height="13" rx="3" fill="${c}"/></g>` : `<rect x="-34" y="-58" width="68" height="13" rx="3" fill="${c}"/><rect x="-34" y="-58" width="68" height="13" rx="3" fill="#fff" opacity=".18"/>${o.rib === false ? '' : `<rect x="-5" y="-58" width="10" height="13" fill="${rib}"/>`}${o.bow === false ? '' : `<g transform="translate(0 -60)">${bowShape(o.bowC || rib)}</g>`}`));
  const glitter = (x, y, n = 14, w = 60, h = 30) => R2(n).map(i => { const a = x + ((i * 37) % w) - w / 2, b = y + ((i * 23) % h) - h / 2; return i % 4 ? `<circle cx="${a}" cy="${b}" r="${1.6 + i % 3}" fill="${['#ffd23f', '#ff8fb1', '#3aa8f0', '#c9a7ff'][i % 4]}"/>` : sparkle(a, b, .45, '#ffd23f', i * .1); }).join('');
  const glueX = (x, y, s = 1) => glueB(x, y, s);
  const xCard = (x, y, s = 1, r = 0) => card(x, y, s, `<path d="M-30 -20 h60" stroke="#e53935" stroke-width="3"/>${starS(0, 4, .55)}${glitter(0, 4, 10, 56, 30)}`, r);
  const paperB = (x, y, s = 1) => T(x, y, s, `<rect x="-50" y="-34" width="100" height="68" rx="3" fill="#3aa8f0" transform="rotate(-8)"/>${R2(6).map(i => `<circle cx="${-36 + i * 15}" cy="${-14 + (i % 2) * 22}" r="4" fill="#fff" opacity=".8" transform="rotate(-8)"/>`).join('')}`);
  const mia = (m = 'happy', o = {}) => kid({ hs: 'bun', hair: '#2a1d16', top: '#ffd23f', skirt: '#e0457b', m, ...o });
  const gran = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bun', hair: '#d9dbe3', top: '#8a63d2', skirt: '#5a6b8a', glasses: 1, m, ...o });
  const thought = (x, y, inner = '') => `<g transform="translate(${x} ${y})"><circle cx="-78" cy="62" r="5" fill="#fff" stroke="#e3dccd" stroke-width="2"/><circle cx="-62" cy="46" r="8" fill="#fff" stroke="#e3dccd" stroke-width="2"/><ellipse rx="56" ry="42" fill="#fff" stroke="#e3dccd" stroke-width="2"/>${inner}</g>`;
  const noX = (x, y, s = 1) => T(x, y, s, `<circle r="30" fill="none" stroke="#ef3b2d" stroke-width="6"/><path d="M-21 21 L21 -21" stroke="#ef3b2d" stroke-width="6" stroke-linecap="round"/>`);
  /* 粉圓：紙筒（o.marks 咬痕、o.bow 綁蝴蝶結） */
  const ctube = (x, y, s = 1, o = {}) => T(x, y, s, `${shadow(44)}<rect x="-44" y="-40" width="88" height="40" rx="3" fill="#c98b4e"/><path d="M-36 -36 L-8 -4 M-6 -36 L22 -4 M24 -36 L40 -16" stroke="#b07a42" stroke-width="2"/><ellipse cx="44" cy="-20" rx="10" ry="20" fill="#a8693a"/><ellipse cx="44" cy="-20" rx="6" ry="15" fill="#5a3a24"/><ellipse cx="-44" cy="-20" rx="10" ry="20" fill="#d9a066"/><ellipse cx="-44" cy="-20" rx="6" ry="15" fill="#5a3a24"/>${o.seeds ? `<g opacity=".9">${seed(-10, -10, 1.3)}${seed(6, -12, 1.3)}${seed(20, -8, 1.3)}</g>` : ''}${o.marks ? R2(5).map(i => `<path d="M${-30 + i * 16} -40 q4 6 8 0" stroke="#7a4a25" stroke-width="2.4" fill="none"/>`).join('') + '<path d="M40 -36 q-6 4 -2 10 q-6 4 0 10" stroke="#7a4a25" stroke-width="2.4" fill="none"/>' : ''}${o.bow ? `<g transform="translate(0 -42) scale(.7)">${bowShape('#e53935')}</g>` : ''}`);

  (window.STORIES = window.STORIES || []).push(
    {
      id: 'xm6a', xmas: 1, c: '#d62839', age: '6 歲', unit: '聖誕節特輯 · Short a: -at words', zhT: '山姆的紅帽子',
      words: ['hat', 'red', 'santa', 'cat', 'mat', 'sat', 'flat', 'pat'],
      pages: [
        { en: ['Sam’s [Red|red] [Hat|hat]'], zh: ['山姆的紅帽子'],
          art: () => xRoom({ winX: 40 }) + xtree(320, 250, .95, { balls: 1, lights: 1, lit: 1, star: 1 }) + hot('Sam', '山姆', T(150, 262, 1.35, sam('joy', { arm: 'wave', hat: santaOn() }))) + hot('cat', '貓', T(240, 262, 1, pat('happy', { hat: 1 }), { c: 'bob' })) + sparkle(60, 190, .8) },
        { en: ['Sam had a [red] [hat].', 'It was a [Santa|santa] [hat]!'], zh: ['山姆有一頂紅帽子。', '那是一頂聖誕老公公的帽子！'],
          art: () => xRoom() + xtree(330, 250, .9, { balls: 1, star: 1 }) + hot('Sam', '山姆', T(130, 262, 1.4, sam('happy', { arm: 'hold' }))) + hot('hat', '帽子', santaHat(206, 166, 1.25, -8)) + sparkle(250, 110, .8) + sparkle(170, 100, .6, '#fff', .3) },
        { en: ['Sam had a [cat]. Her name was Pat.', 'Pat had a nap on the [mat].'], zh: ['山姆有一隻貓，她叫做小派。', '小派在墊子上睡午覺。'],
          art: () => xRoom() + hot('mat', '墊子', mat(210, 246, 200)) + hot('cat', '貓', T(210, 248, 1.3, pat('sleep'))) + zzz(260, 140, 1.2) + xtree(345, 240, .7, { balls: 1 }) },
        { en: ['Sam put the [hat] on the [mat].', 'Then he ran off to play.'], zh: ['山姆把帽子放在墊子上。', '然後他跑去玩了。'],
          art: () => xRoom() + hot('mat', '墊子', mat(150, 246, 190)) + hot('hat', '帽子', santaHat(150, 246, 1)) + hot('Sam', '山姆', T(320, 262, 1.25, sam('joy', { arm: 'cheer' }))) + `<path d="M270 200 h-30 M276 214 h-40 M270 228 h-30" stroke="#c9a06a" stroke-width="3" stroke-linecap="round"/>` },
        { en: ['Pat saw the [hat].', 'Pat [sat] on it!'], zh: ['小派看到那頂帽子。', '小派坐在帽子上！'],
          art: () => xRoom() + hot('mat', '墊子', mat(200, 246, 200)) + hot('hat', '帽子', flatHat(200, 246, 1.3)) + hot('cat', '貓', T(200, 240, 1.3, pat('joy'))) + bang(300, 120, .9, '!') },
        { en: ['Oh no! The [hat] was [flat]!', 'Sam was sad.'], zh: ['糟糕！帽子扁掉了！', '山姆好難過。'],
          art: () => xRoom() + mat(170, 246, 190) + hot('flat', '扁扁的', flatHat(170, 244, 1.5)) + hot('Sam', '山姆', T(310, 262, 1.3, sam('sad', { arm: 'point' }))) + hot('cat', '貓', T(70, 256, .9, pat('worried'))) },
        { en: ['Sam gave the [hat] a [pat].', 'Pat, pat, pat! Up it came!'], zh: ['山姆輕輕拍了拍帽子。', '拍、拍、拍！帽子鼓起來了！'],
          art: () => xRoom() + mat(200, 246, 190) + hot('hat', '帽子', santaHat(206, 244, 1.25)) + hot('Sam', '山姆', T(150, 262, 1.3, sam('happy', { arm: 'point' }))) + hot('pat', '輕拍', `<path d="M240 160 q10 -10 20 0 M250 140 q10 -10 20 0 M180 150 q10 -10 20 0" stroke="#ffb43a" stroke-width="3" fill="none" stroke-linecap="round"/>`) + sparkle(290, 190, .7) + T(330, 256, .9, pat('surprised')) },
        { en: ['Then Sam made a tiny [hat] for Pat.', 'Now Sam and his [cat] had [red] [hat|hat]s!'], zh: ['接著，山姆幫小派做了一頂小小的帽子。', '現在山姆和他的貓都有紅帽子了！'],
          art: () => xRoom({ winX: 40 }) + xtree(330, 250, .9, { balls: 1, lights: 1, lit: 1, star: 1 }) + hot('Sam', '山姆', T(140, 262, 1.35, sam('joy', { arm: 'cheer', hat: santaOn() }))) + hot('cat', '貓', T(230, 262, 1.05, pat('joy', { hat: 1 }), { c: 'bob' })) + heart(240, 120) + sparkle(60, 190, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the hat.', z: '哪一個是 hat？', say: 'hat', opts: [['hat', () => santaHat(56, 100, 1.2), true], ['cat', () => T(60, 130, 1.1, pat('happy'))], ['mat', () => mat(60, 90, 100)]] },
        { type: 'pic', q: 'Who sat on the hat?', z: '誰坐在帽子上？', opts: [['the cat', () => T(60, 130, 1.1, pat('joy')), true], ['the dog', () => T(64, 130, 1.2, dog('happy'))], ['the chick', () => T(60, 130, 1.4, chick('happy'))]] },
        { type: 'txt', q: 'What color is Sam’s hat?', z: '山姆的帽子是什麼顏色？', opts: [['red', '紅色', true], ['blue', '藍色'], ['green', '綠色']] },
        { type: 'pic', q: 'Tap the flat hat.', z: '哪一個是扁掉的帽子？', say: 'flat', opts: [['flat hat', () => flatHat(56, 90, 1.2), true], ['hat', () => santaHat(56, 100, 1.2)], ['mat', () => mat(60, 90, 100)]] },
        { type: 'txt', q: 'What did Sam make for Pat?', z: '山姆幫小派做了什麼？', opts: [['a tiny hat', '一頂小小的帽子', true], ['a big box', '一個大盒子'], ['a red mat', '一張紅墊子']] }
      ]
    },
    {
      id: 'xm6b', xmas: 1, c: '#3a7fc4', age: '6 歲', unit: '聖誕節特輯 · sn sc st blends', zhT: '給雪人的圍巾',
      words: ['snow', 'snowy', 'snowman', 'stone', 'stick', 'scarf', 'stop', 'snap'],
      pages: [
        { en: ['A [Scarf|scarf] for the [Snowman|snowman]'], zh: ['給雪人的圍巾'],
          art: () => snowBg() + hot('snowman', '雪人', snowM(200, 252, 1.1, { eyes: 1, smile: 1, arms: 1, scarf: '#e53935', hat: 1 })) + hot('Kim', '小金', T(90, 262, 1.1, kim('joy', { arm: 'wave' }))) + hot('Ben', '小班', T(310, 262, 1.1, ben('joy', { arm: 'cheer', scarf: false }))) },
        { en: ['It is [snowy] today!', 'Kim and Ben run out in the [snow].'], zh: ['今天下雪了！', '小金和小班跑到雪地裡。'],
          art: () => snowBg({ n: 40 }) + house(60, 200, 1.3, '#ffe1b8', '#c8432a') + hot('snowy', '下雪的', snowFall(14) + cloud(250, 50, 1, '#fff', '')) + hot('Kim', '小金', T(180, 262, 1.15, kim('joy', { arm: 'cheer' }), { c: 'bob' })) + hot('Ben', '小班', T(290, 262, 1.15, ben('joy', { arm: 'cheer' }), { c: 'bob', d: .4 })) },
        { en: ['They roll the [snow] into big balls.', 'Roll, roll, roll!'], zh: ['他們把雪滾成大雪球。', '滾、滾、滾！'],
          art: () => snowBg({ n: 12 }) + hot('snow', '雪', snowball(150, 256, 40) + snowball(290, 254, 28)) + T(80, 262, 1.05, kim('happy', { arm: 'hold' })) + T(352, 262, 1.05, ben('happy', { arm: 'hold' }), { f: 1 }) + `<path d="M120 270 q30 6 60 0 M266 268 q24 6 48 0" stroke="#dce9f5" stroke-width="4" fill="none" stroke-linecap="round"/>` },
        { en: ['They put one ball on top of the other.', 'Now it is a [snowman]!'], zh: ['他們把雪球一個疊在另一個上面。', '現在它是一個雪人了！'],
          art: () => snowBg({ n: 12 }) + hot('snowman', '雪人', snowM(200, 252, 1.1)) + hot('Kim', '小金', T(90, 262, 1.1, kim('joy', { arm: 'cheer' }))) + hot('Ben', '小班', T(310, 262, 1.1, ben('happy', { arm: 'wave' }))) },
        { en: ['Ben finds two [stone|stone]s for eyes.', 'Kim finds two [stick|stick]s for arms.'], zh: ['小班找到兩顆石頭當眼睛。', '小金找到兩根樹枝當手臂。'],
          art: () => snowBg({ n: 12 }) + snowM(200, 252, 1.1, { eyes: 1, arms: 1, smile: 1 }) + T(90, 262, 1.1, kim('happy', { arm: 'hold' })) + hot('stick', '樹枝', stickI(146, 200, .7, -30) + stickI(150, 186, .7, -20)) + T(320, 262, 1.1, ben('happy', { arm: 'hold' }), { f: 1 }) + hot('stone', '石頭', stoneI(270, 204, 1.4) + stoneI(286, 210, 1.4) + `<circle cx="193" cy="105" r="11" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="4 4"/><circle cx="208" cy="105" r="11" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="4 4"/>`) },
        { en: ['Ben gives his [scarf] to the [snowman].', 'Now he is not cold!'], zh: ['小班把他的圍巾送給雪人。', '現在雪人不冷了！'],
          art: () => snowBg({ n: 12 }) + hot('snowman', '雪人', snowM(220, 252, 1.15, { eyes: 1, arms: 1, smile: 1, scarf: '#e53935' })) + hot('scarf', '圍巾', `<circle cx="222" cy="128" r="30" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="5 5"/>` + sparkle(262, 112, .7)) + hot('Ben', '小班', T(110, 262, 1.2, ben('joy', { arm: 'point', scarf: false }))) + heart(330, 90) },
        { en: ['Whoosh! The wind takes the [scarf]!', '“[Stop]!” says Ben.'], zh: ['咻！風把圍巾吹走了！', '「停下來！」小班說。'],
          art: () => snowBg({ n: 20 }) + wind(40, 70) + snowM(110, 252, 1, { eyes: 1, arms: 1, smile: 1 }) + hot('scarf', '圍巾', scarfI(300, 80, 1.1, -14)) + hot('stop', '停', T(290, 262, 1.15, ben('surprised', { arm: 'up', scarf: false })) + say(220, 150, 'Stop!', { tail: 20, tl: 12 })) },
        { en: ['Kim catches the [scarf]. Hooray!', '[Snap]! Dad takes a picture.'], zh: ['小金接住了圍巾。好耶！', '喀嚓！爸爸拍了一張照片。'],
          art: () => snowBg({ n: 12 }) + hot('snowman', '雪人', snowM(150, 252, 1.05, { eyes: 1, arms: 1, smile: 1, scarf: '#e53935', hat: 1 })) + hot('Kim', '小金', T(70, 262, 1, kim('joy', { arm: 'cheer' }))) + T(230, 262, 1, ben('joy', { arm: 'cheer', scarf: false })) + hot('snap', '喀嚓（拍照）', T(330, 262, 1.05, dadS('happy', { coat: '#7a5230', arm: 'hold', item: `<g transform="translate(-6 -4)">${camera(0)}</g>` }), { f: 1 }) + flashPop(300, 160)) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the snowman.', z: '哪一個是 snowman？', say: 'snowman', opts: [['snowman', () => snowM(60, 136, .72, { eyes: 1, smile: 1, arms: 1, scarf: '#e53935' }), true], ['stone', () => stoneI(60, 80, 4)], ['scarf', () => scarfI(56, 76, 1, -10)]] },
        { type: 'pic', q: 'What are the snowman’s eyes?', z: '雪人的眼睛是用什麼做的？', opts: [['stones', () => stoneI(44, 76, 3) + stoneI(80, 84, 3), true], ['sticks', () => stickI(60, 60, 1.3, -20) + stickI(60, 100, 1.3, 10)], ['hats', () => santaHat(56, 100, 1.2)]] },
        { type: 'pic', q: 'What are the snowman’s arms?', z: '雪人的手臂是用什麼做的？', opts: [['sticks', () => stickI(60, 60, 1.3, -20) + stickI(60, 100, 1.3, 10), true], ['stones', () => stoneI(44, 76, 3) + stoneI(80, 84, 3)], ['gloves', () => glove(44, 110, 1, '#ef5a3c', -10) + glove(84, 110, 1, '#3aa8f0', 10)]] },
        { type: 'txt', q: 'What does the wind take?', z: '風把什麼吹走了？', opts: [['the scarf', '圍巾', true], ['the hat', '帽子'], ['the snowman', '雪人']] },
        { type: 'txt', q: 'What is the weather like?', z: '天氣怎麼樣？', opts: [['It is snowy.', '在下雪。', true], ['It is sunny and hot.', '晴天，很熱。'], ['It is rainy.', '在下雨。']] }
      ]
    },
    {
      id: 'xm6c', xmas: 1, c: '#2f8a46', age: '6 歲', unit: '聖誕節特輯 · st tr blends', zhT: '樹頂的星星',
      words: ['tree', 'lights', 'star', 'top', 'stand', 'try', 'stool', 'step', 'clap'],
      pages: [
        { en: ['The [Star|star] on [Top|top]'], zh: ['樹頂的星星'],
          art: () => xRoom({ winX: 30, wall: '#2e3a63', floor: '#8a5a34' }) + hot('tree', '樹', xtree(250, 254, 1.15, { balls: 1, lights: 1, lit: 1 })) + hot('star', '星星', starS(250, 62, 1.2, 1)) + hot('Tim', '提姆', T(100, 262, 1.25, tim('joy', { arm: 'cheer' }))) },
        { en: ['Dad and Tim get a big [tree].', 'It is so tall!'], zh: ['爸爸和提姆買了一棵大樹。', '它好高喔！'],
          art: () => xRoom() + hot('tree', '樹', xtree(200, 254, 1.15)) + hot('Dad', '爸爸', T(320, 262, 1.05, dadT('happy', { arm: 'point' }), { f: 1 })) + hot('Tim', '提姆', T(80, 262, 1.15, tim('surprised', { arm: 'up' }))) },
        { en: ['Mom puts [lights] on the [tree].', 'Tim hangs red balls.'], zh: ['媽媽把燈掛在樹上。', '提姆掛上紅色的球。'],
          art: () => xRoom() + hot('tree', '樹', xtree(200, 254, 1.15, { balls: 1, lights: 1 })) + hot('lights', '燈', T(320, 262, 1.05, momS('happy', { arm: 'hold', item: lightStr(6, 0, .6) }))) + hot('Tim', '提姆', T(80, 262, 1.15, tim('happy', { arm: 'hold', item: ball(0, 8, 1.1) }))) },
        { en: ['Tim has a gold [star].', 'It goes on the [top] of the [tree].'], zh: ['提姆有一顆金色的星星。', '它要放在樹的最上面。'],
          art: () => xRoom() + hot('tree', '樹', xtree(230, 254, 1.15, { balls: 1, lights: 1 })) + hot('top', '頂端', `<circle cx="230" cy="62" r="18" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="5 5"/>`) + `<path d="M140 120 Q170 60 206 62" stroke="#e9a800" stroke-width="3" stroke-dasharray="6 6" fill="none"/>` + hot('star', '星星', T(90, 262, 1.25, tim('joy', { arm: 'hold', item: starS(4, -4, .9) }))) },
        { en: ['Tim [stands|stand] up on his toes.', 'He [tries|try], but he is too small.'], zh: ['提姆踮起腳尖站著。', '他試了又試，可是他太矮了。'],
          art: () => xRoom() + hot('tree', '樹', xtree(240, 254, 1.15, { balls: 1, lights: 1 })) + hot('try', '試試看', T(150, 258, 1.25, tim('worried', { arm: 'up', item: '' })) + starS(190, 146, .8)) + `<path d="M138 262 v-6 M162 262 v-6" stroke="#ffd23f" stroke-width="3"/>` + bang(330, 70, .8, '?') },
        { en: ['Tim gets a [stool].', 'Dad holds it, and Tim [steps|step] up.'], zh: ['提姆拿來一張凳子。', '爸爸扶著凳子，提姆踩上去。'],
          art: () => xRoom() + xtree(270, 254, 1.15, { balls: 1, lights: 1 }) + hot('stool', '凳子', stool(160, 262, 1.4)) + hot('step', '踩上去', T(160, 196, 1.05, tim('joy', { arm: 'up' }))) + hot('Dad', '爸爸', T(80, 262, 1.05, dadT('happy', { arm: 'point' }))) + starS(192, 104, .7) },
        { en: ['Up, up, up!', 'Tim puts the [star] on [top]!'], zh: ['往上、往上、再往上！', '提姆把星星放到最上面了！'],
          art: () => xRoom() + hot('tree', '樹', xtree(250, 254, 1.15, { balls: 1, lights: 1 })) + hot('star', '星星', starS(250, 66, 1)) + stool(180, 262, 1.4) + hot('Tim', '提姆', T(180, 196, 1.05, tim('joy', { arm: 'cheer' }))) + T(90, 262, 1.05, dadT('joy', { arm: 'point' })) + sparkle(290, 50, .8) + sparkle(210, 40, .6, '#fff', .3) },
        { en: ['Mom turns on the [lights].', 'The [star] shines! Tim [claps|clap].'], zh: ['媽媽打開燈。', '星星閃閃發亮！提姆拍拍手。'],
          art: () => xRoom({ wall: '#2e3a63', floor: '#8a5a34' }) + hot('lights', '燈', xtree(220, 254, 1.15, { balls: 1, lights: 1, lit: 1 })) + hot('star', '星星', starS(220, 66, 1, 1)) + hot('clap', '拍手', T(80, 262, 1.15, tim('joy', { arm: 'cheer' })) + `<path d="M58 120 l-8 -8 M66 116 l-2 -12 M100 120 l8 -8 M92 116 l2 -12" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>`) + hot('Mom', '媽媽', T(340, 262, 1, momS('joy', { arm: 'wave' }))) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the star.', z: '哪一個是 star？', say: 'star', opts: [['star', () => starS(60, 70, 1.8), true], ['tree', () => xtree(60, 134, .6)], ['stool', () => stool(60, 120, 1.4)]] },
        { type: 'pic', q: 'What does Tim step up on?', z: '提姆踩在什麼上面？', opts: [['a stool', () => stool(60, 120, 1.4), true], ['a box', () => giftBox(60, 120, 1, '#5cc35a', '#e53935')], ['a ball', () => ball(60, 80, 3)]] },
        { type: 'txt', q: 'Why can’t Tim put the star on top at first?', z: '為什麼提姆一開始放不上星星？', opts: [['He is too small.', '他太矮了。', true], ['He is sleepy.', '他很想睡覺。'], ['The star is lost.', '星星不見了。']] },
        { type: 'pic', q: 'Tap the tree with lights.', z: '哪一棵樹有燈？', say: 'lights', opts: [['tree with lights', () => xtree(60, 134, .6, { lights: 1, lit: 1 }), true], ['tree', () => tree(60, 136, .7, '#4fae4a', { still: 1 })], ['snowman', () => snowM(60, 136, .72, { eyes: 1, smile: 1 })]] },
        { type: 'txt', q: 'Who holds the stool?', z: '誰扶著凳子？', opts: [['Dad', '爸爸', true], ['Mom', '媽媽'], ['the cat', '貓咪']] }
      ]
    },
    {
      id: 'xm6d', xmas: 1, c: '#e0457b', age: '6 歲', unit: '聖誕節特輯 · gl pl bl blends', zhT: '給奶奶的禮物',
      words: ['plan', 'gift', 'glue', 'glitter', 'box', 'blue', 'bow', 'glad'],
      pages: [
        { en: ['A [Gift|gift] for Gran'], zh: ['給奶奶的禮物'],
          art: () => xRoom() + xtree(330, 250, .85, { balls: 1, lights: 1, lit: 1, star: 1 }) + hot('Mia', '米亞', T(130, 262, 1.3, mia('joy'))) + hot('gift', '禮物', giftBox(215, 262, 1.3, '#3aa8f0', '#ff6fae')) + sparkle(215, 150, .8) + sparkle(70, 120, .6, '#ff8fb1', .3) },
        { en: ['Mia has a [plan].', 'She will make a [gift] for Gran.'], zh: ['米亞有一個計畫。', '她要做一份禮物送給奶奶。'],
          art: () => xRoom() + hot('Mia', '米亞', T(110, 262, 1.35, mia('happy'))) + hot('plan', '計畫', thought(250, 96, giftBox(-24, 26, .55, '#3aa8f0', '#ff6fae') + T(30, 18, .5, gran('joy')))) },
        { en: ['First, she makes a card.', 'She uses [glue] and [glitter].'], zh: ['首先，她做了一張卡片。', '她用了膠水和亮粉。'],
          art: () => xRoom({ win: false }) + table(230, 262, 1.5) + hot('glue', '膠水', glueB(180, 175, 1.3)) + xCard(250, 146, .9) + hot('glitter', '亮粉', glitter(300, 140, 18, 50, 40) + `<rect x="286" y="160" width="26" height="14" rx="3" fill="#c9a7ff"/>`) + hot('Mia', '米亞', T(90, 262, 1.25, mia('happy', { arm: 'hold' }))) },
        { en: ['Oops! [Glitter|glitter] is on her nose!', 'Mia laughs.'], zh: ['哎呀！亮粉沾到她的鼻子上了！', '米亞哈哈大笑。'],
          art: () => xRoom({ win: false }) + hot('Mia', '米亞', T(200, 300, 2.4, mia('joy'))) + hot('glitter', '亮粉', glitter(200, 116, 14, 30, 12)) + sparkle(120, 80) + sparkle(290, 90, .8, '#ff8fb1', .4) },
        { en: ['She puts the card in a [box].', 'She wraps it in [blue] paper.'], zh: ['她把卡片放進一個盒子裡。', '她用藍色的紙把它包起來。'],
          art: () => xRoom({ win: false }) + table(220, 262, 1.6) + hot('box', '盒子', giftBox(160, 170, 1.05, '#f2d3a0', '#000', { rib: false, open: true, inside: xCard(0, -30, .5, -10) })) + hot('blue', '藍色', paperB(285, 138, .85)) + hot('Mia', '米亞', T(70, 262, 1.2, mia('happy', { arm: 'point' }))) },
        { en: ['She puts a big pink [bow] on top.', 'It looks so pretty!'], zh: ['她在上面放了一個大大的粉紅色蝴蝶結。', '看起來好漂亮！'],
          art: () => xRoom({ win: false }) + table(230, 262, 1.6) + hot('gift', '禮物', giftBox(230, 170, 1.2, '#3aa8f0', '#ff6fae', { bow: false })) + hot('bow', '蝴蝶結', bowI(230, 92, 1.4)) + sparkle(300, 70, .8) + sparkle(160, 80, .6, '#fff', .3) + hot('Mia', '米亞', T(80, 262, 1.2, mia('joy', { arm: 'cheer' }))) },
        { en: ['Mia gives the [gift] to Gran.', 'Gran is so [glad]!'], zh: ['米亞把禮物送給奶奶。', '奶奶好高興！'],
          art: () => xRoom() + xtree(345, 250, .75, { balls: 1, lights: 1, lit: 1, star: 1 }) + hot('Mia', '米亞', T(110, 262, 1.2, mia('happy', { arm: 'hold', item: giftBox(6, 24, .55, '#3aa8f0', '#ff6fae') }))) + hot('glad', '高興的', T(240, 262, 1.1, gran('joy', { arm: 'wave' }))) + heart(180, 100) },
        { en: ['Gran opens the [box] and reads the card.', '“I love it!” She gives Mia a big hug.'], zh: ['奶奶打開盒子，讀了卡片。', '「我好喜歡！」她給米亞一個大大的擁抱。'],
          art: () => xRoom() + xtree(345, 250, .75, { balls: 1, lights: 1, lit: 1, star: 1 }) + hot('box', '盒子', giftBox(70, 262, .8, '#3aa8f0', '#ff6fae', { open: true })) + hot('Gran', '奶奶', T(220, 262, 1.15, gran('joy', { arm: 'hug' }))) + hot('Mia', '米亞', T(170, 262, 1.05, mia('joy', { arm: 'hug' }))) + xCard(236, 150, .55, 8) + heart(190, 80) + heart(240, 60, .8, .4) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the bow.', z: '哪一個是 bow？', say: 'bow', opts: [['bow', () => bowI(60, 70, 2.2), true], ['box', () => giftBox(60, 120, 1, '#f2d3a0', '#000', { rib: false, bow: false })], ['glue', () => glueB(60, 120, 1.8)]] },
        { type: 'pic', q: 'What does Mia use to make the card?', z: '米亞用什麼做卡片？', opts: [['glue', () => glueB(60, 120, 1.8), true], ['a drum', () => drumS(60, 130, 1.3)], ['a stool', () => stool(60, 120, 1.4)]] },
        { type: 'txt', q: 'Where is the glitter?', z: '亮粉沾到哪裡了？', opts: [['On her nose!', '在她的鼻子上！', true], ['On her foot.', '在她的腳上。'], ['On the cat.', '在貓咪身上。']] },
        { type: 'pic', q: 'Tap the blue gift.', z: '哪一個是藍色的禮物？', say: 'blue', opts: [['blue gift', () => giftBox(60, 120, 1, '#3aa8f0', '#ff6fae'), true], ['red gift', () => giftBox(60, 120, 1, '#e53935', '#ffd23f')], ['green gift', () => giftBox(60, 120, 1, '#5cc35a', '#e53935')]] },
        { type: 'txt', q: 'How does Gran feel?', z: '奶奶覺得怎麼樣？', opts: [['She is glad.', '她很高興。', true], ['She is sad.', '她很難過。'], ['She is mad.', '她很生氣。']] }
      ]
    },
    {
      id: 'xm6e', xmas: 1, c: '#4fb39a', age: '6 歲', unit: '聖誕節特輯 · 粉圓 Boba · ch sn wh', zhT: '粉圓的聖誕禮物',
      words: ['gift', 'cardboard', 'tube', 'glue', 'chew', 'seed', 'night', 'sniff', 'teeth', 'whisper'],
      pages: [
        { en: ['Boba’s Christmas [Gift|gift]'], zh: ['粉圓的聖誕禮物'],
          art: () => xRoom({ wall: '#e3f4ee', winX: 260 }) + xtree(362, 252, .6, { balls: 1, lights: 1, lit: 1, star: 1 }) + cage(162, 262, 1, hot('tube', '紙筒', ctube(40, -18, 1, { bow: 1 })) + hot('hamster', '倉鼠', B(-70, -18, 1.1, 'joy'))) + sparkle(40, 70, .7) },
        { en: ['It is the day before Christmas.', 'Boba sleeps in her little house. Shh!'], zh: ['今天是聖誕節的前一天。', '粉圓在她的小房子裡睡覺。噓！'],
          art: () => xRoom({ wall: '#e3f4ee', winX: 260, win: 'day' }) + cage(170, 262, 1, hot('house', '小房子', hHouse(-40, -18, 1.6)) + hot('hamster', '倉鼠', B(-40, -18, .7, 'sleep')) + hamWheel(90, -18, .8) + waterBottle(130, -60, .9)) + zzz(150, 120, 1.2) },
        { en: ['Lily makes a [gift] for Boba.', 'She uses a [cardboard] [tube].'], zh: ['莉莉做了一份禮物給粉圓。', '她用一個紙筒。'],
          art: () => xRoom({ wall: '#e3f4ee', win: false }) + table(250, 262, 1.5) + hot('tube', '紙筒', ctube(250, 175, 1.1)) + hot('cardboard', '紙板', `<g transform="translate(330 150) rotate(-6)"><rect x="-26" y="-20" width="52" height="40" fill="#d9a066"/><path d="M-20 -8 H20 M-20 4 H14" stroke="#b07a42" stroke-width="2"/></g>`) + hot('Lily', '莉莉', T(100, 262, 1.25, lily('joy', { arm: 'point' }))) },
        { en: ['No [glue]. No paint.', 'Boba will [chew] it!'], zh: ['不用膠水，也不塗顏料。', '因為粉圓會咬它！'],
          art: () => xRoom({ wall: '#e3f4ee', win: false }) + hot('glue', '膠水', glueB(90, 150, 1.6) + noX(90, 122, 1.4)) + `<g transform="translate(190 120)"><rect x="-14" y="-24" width="28" height="30" rx="4" fill="#ef5a3c"/><rect x="-16" y="-30" width="32" height="8" rx="3" fill="#c8432a"/></g>` + noX(190, 112, 1.4) + hot('chew', '咬', B(300, 250, 1.5, 'joy', { item: chew(1.2) })) },
        { en: ['Lily puts the [tube] in the cage.', 'She hides three [seed|seed]s in it.'], zh: ['莉莉把紙筒放進籠子裡。', '她在裡面藏了三顆種子。'],
          art: () => xRoom({ wall: '#e3f4ee', win: 'day', winX: 260 }) + cage(200, 262, 1, hot('tube', '紙筒', ctube(10, -18, 1.2, { seeds: 1 })) + hot('seed', '種子', `<circle cx="10" cy="-44" r="32" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="5 5"/>`) + hHouse(-100, -18, 1.1)) + hot('Lily', '莉莉', T(46, 262, 1.1, lily('happy', { arm: 'hold' }))) },
        { en: ['At [night], Boba wakes up.', '[Sniff], [sniff]! What is this?'], zh: ['晚上，粉圓醒來了。', '嗅、嗅！這是什麼？'],
          art: () => night('#2e3a5a') + hot('night', '晚上', '<rect x="300" y="44" width="130" height="100" fill="transparent"/>') + cage(170, 262, 1, ctube(50, -18, 1.2) + hot('sniff', '聞', B(-40, -18, 1.1, 'surprised')) + `<path d="M-10 -50 q8 -6 16 0 M-8 -38 q8 -6 16 0" stroke="#ffd23f" stroke-width="2.5" fill="none"/>`) + bang(110, 70, .8, '?') },
        { en: ['Boba runs in the [tube].', 'In and out, in and out!'], zh: ['粉圓在紙筒裡跑。', '跑進去、跑出來，跑進去、跑出來！'],
          art: () => night('#2e3a5a') + cage(170, 262, 1, hot('tube', '紙筒', ctube(0, -18, 1.4)) + hot('hamster', '倉鼠', T(90, -18, .9, boba('joy'), { c: 'bob' })) + `<path d="M-120 -50 h30 M-124 -36 h34 M120 -60 h14 M120 -44 h18" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`) },
        { en: ['She finds the [seed|seed]s!', 'She puts them in her cheeks.'], zh: ['她找到種子了！', '她把種子塞進臉頰裡。'],
          art: () => night('#2e3a5a') + hot('hamster', '倉鼠', B(200, 250, 2.3, 'joy', { cheeks: 1 })) + hot('seed', '種子', seed(90, 236, 2) + seed(110, 250, 2) + seed(310, 240, 2)) + sparkle(300, 110, .7) },
        { en: ['In the morning, the [tube] has little [teeth] marks.', 'Lily gives a [whisper]: “Merry Christmas, Boba!”'], zh: ['早上，紙筒上有小小的牙齒印。', '莉莉小聲地說：「粉圓，聖誕快樂！」'],
          art: () => xRoom({ wall: '#e3f4ee', winX: 260, win: 'day' }) + cage(220, 262, .95, hot('teeth', '牙齒', ctube(40, -18, 1.2, { marks: 1 })) + hHouse(-90, -18, 1.4) + B(-90, -18, .6, 'sleep')) + zzz(150, 120, 1) + hot('whisper', '悄悄話', T(54, 262, 1.1, lily('happy', { arm: 'wave' })) + say(80, 74, 'Merry Christmas!', { s: 11, tail: -20 })) + heart(330, 70, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the tube.', z: '哪一個是 tube？', say: 'tube', opts: [['tube', () => ctube(60, 100, .9), true], ['wheel', () => hamWheel(60, 128, .9)], ['box', () => giftBox(60, 120, 1, '#3aa8f0', '#ff6fae')]] },
        { type: 'pic', q: 'What does Lily hide in the tube?', z: '莉莉在紙筒裡藏了什麼？', opts: [['seeds', () => seed(40, 70, 3) + seed(70, 84, 3) + seed(56, 104, 3), true], ['candy', () => candy(60, 80, 1.4)], ['glitter', () => glitter(60, 80, 18, 70, 60)]] },
        { type: 'txt', q: 'When does Boba wake up?', z: '粉圓什麼時候醒來？', opts: [['at night', '晚上', true], ['in the morning', '早上'], ['at lunch', '中午']] },
        { type: 'txt', q: 'Why is there no glue on the tube?', z: '為什麼紙筒上不用膠水？', opts: [['Boba will chew it.', '因為粉圓會咬它。', true], ['Lily has no time.', '因為莉莉沒有時間。'], ['Boba likes red.', '因為粉圓喜歡紅色。']] },
        { type: 'pic', q: 'Where does Boba sleep in the day?', z: '粉圓白天睡在哪裡？', opts: [['her little house', () => hHouse(60, 110, 1.4) + T(60, 110, .5, boba('sleep')), true], ['a big tree', () => xtree(60, 134, .6)], ['a gift box', () => giftBox(60, 120, 1, '#e53935', '#ffd23f')]] }
      ]
    }
  );
})();
