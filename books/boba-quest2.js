/* 粉圓大冒險 2：海上的光（11 歲連載，共 20 集）。接第一季最後一頁：海上的新信號、天空時鐘上的紅太陽。
   series = bq2；helper 從 boba-quest.js 複製。 */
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
  const carrotBit = (s = 1) => `<g transform="scale(${s})"><path d="M-6 -4 L6 -4 L3 6 L-3 6Z" fill="#ff8a1e"/><path d="M-2 -4 l-3 -6 M2 -4 l3 -6" stroke="#4fae4a" stroke-width="2"/></g>`;
  const chew = (s = 1) => `<g transform="scale(${s})"><rect x="-14" y="-4" width="28" height="8" rx="3" fill="#d9a066"/><path d="M-10 -2 h6 M2 1 h8" stroke="#a8693a" stroke-width="1.4"/></g>`;
  /* 實心轉輪（沒有橫桿，倉鼠的腳不會卡住） */
  const hamWheel = (x, y, s = 1, inner = '') => T(x, y, s, `<path d="M-6 0 L0 -50 L6 0" stroke="#9fa4b5" stroke-width="6" fill="none"/>
    <circle cy="-56" r="50" fill="#7fd3f0" stroke="#3aa8f0" stroke-width="6"/><g class="spin-slow"><circle cy="-56" r="42" fill="none" stroke="#bfe8fb" stroke-width="3" stroke-dasharray="10 12"/></g><circle cy="-56" r="6" fill="#3aa8f0"/>${inner}`);
  const sandBath = (x, y, s = 1, inner = '') => T(x, y, s, `<path d="M-40 -24 H40 L34 0 H-34Z" fill="#c9ccd6"/><ellipse cy="-24" rx="40" ry="8" fill="#e9d4a6"/>${R2(10).map(i => `<circle cx="${-30 + i * 6.5}" cy="${-24 + (i % 3) * 2 - 2}" r="1.2" fill="#c8a970"/>`).join('')}${inner}`);
  const tunnel = (x, y, s = 1) => T(x, y, s, `<path d="M-40 0 V-24 Q-40 -38 -26 -38 H26 Q40 -38 40 -24 V0Z" fill="#5cc35a"/><ellipse cx="-40" cy="-16" rx="8" ry="16" fill="#2f7a3a"/>`);
  const waterBottle = (x, y, s = 1) => T(x, y, s, `<rect x="-10" y="-60" width="20" height="44" rx="8" fill="#bfe8fb" opacity=".9"/><rect x="-10" y="-40" width="20" height="24" rx="6" fill="#69c3ff"/><path d="M0 -16 L4 0" stroke="#9fa4b5" stroke-width="4" stroke-linecap="round"/>${drop(6, 8, 1)}`);
  const house = (x, y, s = 1) => T(x, y, s, `<path d="M-30 0 V-30 L0 -50 L30 -30 V0Z" fill="#e8b27a"/><path d="M-34 -28 L0 -54 L34 -28" stroke="#a8693a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-10 0 V-14 Q0 -24 10 -14 V0Z" fill="#5a3a24"/>`);
  /* 鼠籠：寬 300、高 150，腳在 (0,0)；inner 用鼠籠裡的座標畫（地面是 y=-18） */
  const cage = (x, y, s = 1, inner = '', o = {}) => T(x, y, s, `<rect x="-150" y="-150" width="300" height="150" rx="10" fill="${o.bg || '#fdfaf2'}" opacity=".55"/>
    <rect x="-150" y="-34" width="300" height="34" rx="6" fill="#f2e3c4"/>${R2(26).map(i => `<path d="M${-140 + i * 11} -30 q4 -4 8 0" stroke="#d9c39a" stroke-width="2" fill="none"/>`).join('')}
    ${inner}
    ${R2(23).map(i => o.open && i >= 16 && i <= 19 ? '' : `<path d="M${-143 + i * 13} -150 V-34" stroke="#9fa4b5" stroke-width="2" opacity=".75"/>`).join('')}
    ${o.open ? `<path d="M64 -120 V-34 M110 -120 V-34" stroke="#7d8496" stroke-width="4"/><g transform="translate(110 -120) skewY(18)"><rect x="0" y="0" width="56" height="86" fill="none" stroke="#7d8496" stroke-width="4"/>${R2(4).map(i => `<path d="M${10 + i * 12} 0 V86" stroke="#9fa4b5" stroke-width="2"/>`).join('')}</g>` : ''}
    <rect x="-150" y="-150" width="300" height="150" rx="10" fill="none" stroke="#7d8496" stroke-width="5"/><rect x="-156" y="-8" width="312" height="10" rx="4" fill="#3aa8f0"/>`);
  const owl = (x, y, s = 1, m = 'angry') => T(x, y, s, `<ellipse cy="-30" rx="26" ry="30" fill="#8a5a34"/><ellipse cy="-24" rx="16" ry="20" fill="#d9b48a"/><path d="M-22 -54 L-14 -66 L-8 -54 M22 -54 L14 -66 L8 -54" fill="#8a5a34"/><circle cx="-10" cy="-42" r="9" fill="#fff"/><circle cx="10" cy="-42" r="9" fill="#fff"/>${eye(-10, -42, 4)}${eye(10, -42, 4)}<path d="M-3 -34 L0 -28 L3 -34Z" fill="#f5b800"/>${m === 'angry' ? `<path d="M-20 -54 L-4 -48 M20 -54 L4 -48" stroke="${K}" stroke-width="3"/>` : ''}<path d="M-8 0 v-4 M8 0 v-4" stroke="#f08a00" stroke-width="3"/>`, { c: 'bob' });
  const grass = (y = 214, c = '#c9b46a') => `<rect y="${y}" width="400" height="${280 - y}" fill="${c}"/>${R2(40).map(i => `<path d="M${i * 10 + 2} ${y + 4} q2 -16 4 -22 M${i * 10 + 6} ${y + 4} q-1 -12 -4 -16" stroke="#a89548" stroke-width="2" fill="none"/>`).join('')}`;
  const steppe = (snow) => `<rect width="400" height="280" fill="${snow ? '#dfe9f3' : '#cfe8f7'}"/>${cloud(80, 40, 1, '#fff', '')}${cloud(300, 54, .8, '#fff', '')}` + (snow ? `<rect y="190" width="400" height="90" fill="#f8fbff"/><path d="M0 190 Q100 170 200 186 T400 180 V200 H0Z" fill="#eef4fa"/>${R2(30).map(i => `<circle cx="${(i * 47) % 400}" cy="${(i * 31) % 180}" r="2.2" fill="#fff"/>`).join('')}` : grass(190));
  const night = (wall = '#33395a') => roomBg({ wall, floor: '#5a4a6a', win: 'night', winX: 300 });
  const ben = (m = 'happy', o = {}) => kid({ hs: 'short', hair: '#2a1d16', top: '#3aa8f0', bot: '#33465a', skin: '#e9b48a', m, ...o });
  const lily = (m = 'happy', o = {}) => kid({ hs: 'pony', hair: '#7a4a25', top: '#ff8fb1', skirt: '#8a63d2', m, ...o });
  const leo = (m = 'happy', o = {}) => kid({ hs: 'curly', hair: '#2a1d16', top: '#5cc35a', bot: '#33465a', skin: '#b8794a', m, ...o });
  const W = { c: '#ece8e2', belly: '#ffffff', stripe: '#8b8b95' }; // 粉圓：白色、頭上一條灰線


  /* 粉圓系列第 2、3 集用到的人和東西 */
  const mom = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bob', hair: '#3b2a20', top: '#8a63d2', skirt: '#33465a', m, ...o });
  const dad = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#2a1d16', top: '#3aa8f0', bot: '#33465a', glasses: 1, m, ...o });
  const chen = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bun', hair: '#d9dbe3', top: '#e0a43a', skirt: '#5a6b8a', glasses: 1, m, ...o });
  const boba = (m = 'happy', o = {}) => hamster(m, { ...W, ...o });
  const B = (x, y, s, m = 'happy', o = {}) => T(x, y, s, boba(m, o));
  const roundHouse = (x, y, s = 1) => T(x, y, s, `<path d="M-38 0 V-24 Q-38 -62 0 -62 Q38 -62 38 -24 V0Z" fill="#7fc8a9"/><path d="M-38 -24 Q-38 -62 0 -62 Q38 -62 38 -24" stroke="#4f9a7a" stroke-width="6" fill="none"/><circle cy="-20" r="16" fill="#3a5a4a"/>`);
  const branchW = (s = 1) => `<g transform="scale(${s})"><path d="M-44 4 Q0 -6 44 0" stroke="#8a5a34" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M4 -2 L18 -24" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><ellipse cx="24" cy="-28" rx="9" ry="5" fill="#5cc35a" transform="rotate(-30 24 -28)"/><circle cx="-26" cy="1" r="2.5" fill="#6b4226"/></g>`;
  const cuke = (x, y, s = 1) => T(x, y, s, `<circle r="16" fill="#3e9b47"/><circle r="13" fill="#d8f2c0"/>${R2(6).map(i => `<ellipse cx="${Math.cos(i) * 6}" cy="${Math.sin(i) * 6}" rx="1.6" ry="2.6" fill="#f4f8e8" transform="rotate(${i * 60} ${Math.cos(i) * 6} ${Math.sin(i) * 6})"/>`).join('')}`);
  const candy = (x, y, s = 1) => T(x, y, s, `<circle r="14" fill="#ff8fb1"/><path d="M-6 -10 Q0 0 -6 10 M2 -13 Q8 0 2 13" stroke="#fff" stroke-width="3" fill="none"/><path d="M-14 0 L-30 -11 V11Z M14 0 L30 -11 V11Z" fill="#ff8fb1"/>`);
  const slab = (x, y, s = 1) => T(x, y, s, `<path d="M-30 0 V-24 L0 -40 L30 -24 V0Z" fill="#ffe0a8"/><path d="M-30 -24 L0 -40 L30 -24 L0 -12Z" fill="#ff9ab8"/><circle cx="0" cy="-30" r="6" fill="#ef3b2d"/><path d="M-30 -24 L0 -12 V0" stroke="#e8b27a" stroke-width="2" fill="none"/>`);
  const tube = (x, y, s = 1) => T(x, y, s, `<rect x="-40" y="-36" width="80" height="36" fill="#c98b4e"/><ellipse cx="40" cy="-18" rx="9" ry="18" fill="#a8693a"/><ellipse cx="-40" cy="-18" rx="9" ry="18" fill="#5a3a24"/><path d="M-30 -30 L20 -6" stroke="#b07a42" stroke-width="2"/>`);
  const sock = (x, y, s = 1) => T(x, y, s, `<path d="M-6 -30 H10 V-6 Q10 4 0 4 H-18 Q-26 4 -26 -4 Q-26 -10 -16 -10 H-6Z" fill="#ff8fb1"/><rect x="-6" y="-30" width="16" height="7" fill="#fff"/>`);
  const shoes = (x, y, s = 1, c = '#3aa8f0') => T(x, y, s, `<path d="M-46 0 V-14 Q-46 -22 -36 -22 H-26 Q-20 -12 -6 -10 Q-2 -8 -2 0Z" fill="${c}"/><path d="M6 0 V-14 Q6 -22 16 -22 H26 Q32 -12 46 -10 Q50 -8 50 0Z" fill="#ef5a3c"/><rect x="-46" y="-3" width="44" height="4" fill="#fff"/><rect x="6" y="-3" width="44" height="4" fill="#fff"/>`);
  const keyI = (x, y, s = 1) => T(x, y, s, `<circle r="9" fill="none" stroke="#f5b800" stroke-width="5"/><path d="M9 0 H30 M24 0 V8 M30 0 V6" stroke="#f5b800" stroke-width="5" stroke-linecap="round"/>`);
  const phone = (x, y, s = 1, inner = '') => T(x, y, s, `<rect x="-20" y="-36" width="40" height="72" rx="7" fill="#272241"/><rect x="-15" y="-28" width="30" height="52" rx="2" fill="#bfe6ff"/>${inner}`);
  const sign = (x, y, t, o = {}) => `<g transform="translate(${x} ${y}) rotate(${o.r || -4})"><rect x="${-(o.w || 90) / 2}" y="-18" width="${o.w || 90}" height="34" rx="4" fill="#fffbe6" stroke="#e0a43a" stroke-width="3"/>${tx(0, 5, t, { s: o.s || 12, c: '#7a4a25' })}</g>`;
  const thermo = (x, y, s = 1, lvl = .2) => T(x, y, s, `<rect x="-7" y="-80" width="14" height="70" rx="7" fill="#fff" stroke="#9fa4b5" stroke-width="3"/><circle cy="-4" r="12" fill="#3aa8f0"/><rect x="-3" y="${-10 - 64 * lvl}" width="6" height="${64 * lvl + 6}" fill="#3aa8f0"/>`);
  const ice = (x, y, s = 1) => T(x, y, s, `<path d="M-30 0 L-18 -26 L4 -30 L28 -16 L30 0Z" fill="#e6f4ff" stroke="#9fd0f0" stroke-width="3"/><path d="M-10 -20 L0 -8 M10 -22 L16 -12" stroke="#bfe6ff" stroke-width="3"/>`);
  const tank = (x, y, s = 1, t = '') => T(x, y, s, `<rect x="-14" y="-56" width="28" height="56" rx="8" fill="#9fa4b5"/><rect x="-6" y="-66" width="12" height="12" rx="3" fill="#555b70"/>${t ? tx(0, -24, t, { s: 9, c: '#fff' }) : ''}`);
  const dome = (x, y, s = 1, inner = '') => T(x, y, s, `<path d="M-90 0 Q-90 -100 0 -100 Q90 -100 90 0Z" fill="#bfe6ff" opacity=".45" stroke="#69c3ff" stroke-width="4"/>${inner}<rect x="-96" y="-6" width="192" height="12" rx="5" fill="#9fa4b5"/>`);
  const photo = (x, y, s = 1, inner = '', r = 0) => T(x, y, s, `<g transform="rotate(${r})"><rect x="-30" y="-26" width="60" height="52" fill="#fff" stroke="#e3dccd" stroke-width="2"/><svg x="-25" y="-21" width="50" height="38" viewBox="-25 -21 50 38">${inner}</svg></g>`);
  /* ---- 粉圓大冒險專用的畫圖工具 ---- */
  const maya = (m = 'happy', o = {}) => kid({ hs: 'bob', hair: '#1f1a2e', top: '#ffd23f', bot: '#4a6fa5', skin: '#d9a273', glasses: 1, backpack: '#ef5a3c', m, ...o });
  const hsu = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bald', hair: '#d9dbe3', top: '#5a7fb0', bot: '#6b5a4a', glasses: 1, beard: 1, m, ...o });
  /* 夜晚的山，山頂有小小的氣象站和一盞一閃一閃的燈 */
  const lightDot = (x, y, s = 1, on = true) => T(x, y, s, on ? `<g class="blinkL"><circle r="26" fill="#fff6b0" opacity=".28"/><circle r="14" fill="#fff6b0" opacity=".55"/><circle r="6" fill="#fffbe0"/><path d="M-34 0 H-20 M20 0 H34 M0 -34 V-20 M-24 -24 L-14 -14 M24 -24 L14 -14" stroke="#fff6b0" stroke-width="3" stroke-linecap="round"/></g>` : `<circle r="5" fill="#8d8a7a"/>`);
  const hillNight = (o = {}) => `<rect width="400" height="280" fill="#141c3d"/>${stars(36, 150)}<circle cx="${o.moonX ?? 330}" cy="52" r="18" fill="#fff4c2"/>
    <path d="M0 210 Q90 150 190 168 T400 150 V280 H0Z" fill="#24325f"/><path d="M0 238 Q120 196 250 214 T400 206 V280 H0Z" fill="#1a2447"/>
    <g transform="translate(${o.sx ?? 262} ${o.sy ?? 152}) scale(${o.ss ?? 1})"><rect x="-16" y="-18" width="32" height="20" fill="#3a4a7a"/><path d="M-20 -18 L0 -32 L20 -18Z" fill="#2c3a66"/><rect x="-4" y="-10" width="8" height="12" fill="#1c2750"/><path d="M12 -32 V-50" stroke="#3a4a7a" stroke-width="3"/></g>${lightDot(o.lx ?? (o.sx ?? 262) + 12, o.ly ?? (o.sy ?? 152) - 52, o.ls ?? 1, o.on !== false)}`;
  /* 窗外看出去的夜景（房間內） */
  const nightRoom = (o = {}) => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + `<rect x="${o.wx ?? 230}" y="40" width="140" height="110" rx="10" fill="#141c3d"/><svg x="${o.wx ?? 230}" y="40" width="140" height="110" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice">${hillNight({ moonX: 70, sx: 250, sy: 160, ss: 1.2, on: o.on })}</svg><path d="M${(o.wx ?? 230) + 70} 40 V150 M${o.wx ?? 230} 95 H${(o.wx ?? 230) + 140}" stroke="#e9e4f5" stroke-width="5"/><rect x="${o.wx ?? 230}" y="40" width="140" height="110" rx="10" fill="none" stroke="#e9e4f5" stroke-width="7"/><rect x="${(o.wx ?? 230) - 8}" y="148" width="156" height="9" rx="4" fill="#8a6a4a"/>${o.dark === false ? '' : '<rect width="400" height="280" fill="#0d1230" opacity=".25"/>'}`;
  const bqCage = (x, y, s = 1, still = false, m = 'happy') => cage(x, y, s, hamWheel(-70, -18, 1.1) + house(80, -18, 1.1) + (still ? B(-30, -18, .8, m) : T(-70, -18, 1.1, T(0, -14, .55, hamster(m, W), { c: 'shake' }))));
  const notebook = (x, y, s = 1, inner = '', r = 0) => T(x, y, s, `<g transform="rotate(${r})"><rect x="-44" y="-56" width="88" height="112" rx="6" fill="#fff8e1" stroke="#e0a43a" stroke-width="3"/><rect x="-44" y="-56" width="14" height="112" rx="4" fill="#e0a43a"/>${inner}</g>`);
  /* 摩斯密碼：dots = 'sss' 之類，s 短、l 長 */
  const dd = (code, x, y, c = '#272241') => { let cx = x; return code.split('').map(ch => { const out = ch === 's' ? `<circle cx="${cx + 4}" cy="${y}" r="4" fill="${c}"/>` : `<rect x="${cx}" y="${y - 4}" width="20" height="8" rx="4" fill="${c}"/>`; cx += ch === 's' ? 14 : 28; return out; }).join(''); };
  const flashRow = (code, x, y, s = 1) => T(x, y, s, dd(code, 0, 0, '#fff6b0'));
  const morseCard = (x, y, s = 1, rows = [['S', 'sss'], ['O', 'lll']]) => { const h = 20 + rows.length * 30; return T(x, y, s, `<rect x="-84" y="${-h / 2}" width="168" height="${h}" rx="10" fill="#fffdf4" stroke="#e0a43a" stroke-width="3"/>${rows.map(([ch, c], i) => tx(-60, -h / 2 + 34 + i * 30, ch, { s: 22, c: '#7a4a25' }) + dd(c, -30, -h / 2 + 26 + i * 30)).join('')}`); };
  const wheelStill = (x, y, s = 1) => hamWheel(x, y, s);
  /* ---- 第 3 集以後用的角色和道具 ---- */
  const victor = (m = 'happy', o = {}) => kid({ hs: 'spiky', hair: '#2a1d16', top: '#e0603a', bot: '#33465a', skin: '#f2c08e', m, ...o });
  const wen = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bald', hair: '#c9ccd6', top: '#6b8a5a', bot: '#4a4a5a', glasses: 1, m, ...o });
  const lan = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bob', hair: '#2a1d16', top: '#ffffff', skirt: '#5a7fb0', coat: '#ffffff', m, ...o });
  const rao = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#3b2a20', top: '#2c5aa0', bot: '#33465a', cap: '#2c5aa0', m, ...o });
  const mochi = (x, y, s = 1, m = 'happy') => T(x, y, s, cat(m));
  const pieceS = (x, y, s = 1, glow = true) => T(x, y, s, `${glow ? '<circle r="16" fill="#fff6b0" opacity=".5" class="pulse"/>' : ''}<path d="M0 -10 L4 -6 L10 -6 L7 0 L10 6 L4 6 L0 10 L-4 6 L-10 6 L-7 0 L-10 -6 L-4 -6Z" fill="#cfd6e6" stroke="#8b94ad" stroke-width="2"/><circle r="3" fill="#8b94ad"/>`);
  const skyClock = (x, y, s = 1, n = 0) => T(x, y, s, `<circle r="52" fill="#b8863a" stroke="#7a5420" stroke-width="6"/><circle r="42" fill="#f6ecd2"/>${[0, 1, 2, 3, 4].map(i => { const a = (-90 + i * 72) * Math.PI / 180, px = (Math.cos(a) * 30).toFixed(1), py = (Math.sin(a) * 30).toFixed(1); return i < n ? pieceS(px, py, .8, false) : `<circle cx="${px}" cy="${py}" r="6" fill="none" stroke="#b8863a" stroke-width="2" stroke-dasharray="3 3"/>`; }).join('')}<path d="M0 0 L12 -14" stroke="#7a5420" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="#7a5420"/>`);
  const stationBld = (x, y, s = 1, lit = false) => T(x, y, s, `<rect x="-50" y="-50" width="100" height="50" fill="#e8eef6" stroke="#9fb0c8" stroke-width="3"/><path d="M-58 -50 L0 -84 L58 -50Z" fill="#5a7fb0"/><rect x="-10" y="-30" width="20" height="30" fill="#7a5a3a"/><rect x="-40" y="-40" width="22" height="18" fill="${lit ? '#ffe9a0' : '#b9c6d8'}"/><rect x="18" y="-40" width="22" height="18" fill="${lit ? '#ffe9a0' : '#b9c6d8'}"/><path d="M30 -84 V-120 M20 -110 L40 -110" stroke="#555b70" stroke-width="4"/><circle cx="30" cy="-122" r="6" fill="#ef5a3c"/>`);
  const lighthouse = (x, y, s = 1, beam = true) => T(x, y, s, `${beam ? '<path d="M0 -140 L300 -190 V-100Z" fill="#fff6b0" opacity=".4"/><path d="M0 -140 L-300 -190 V-100Z" fill="#fff6b0" opacity=".3"/>' : ''}<path d="M-26 0 L-16 -130 H16 L26 0Z" fill="#fff"/><path d="M-23 -30 H23 M-20 -70 H20 M-18 -105 H18" stroke="#ef5a3c" stroke-width="12"/><rect x="-18" y="-152" width="36" height="22" fill="#ffe9a0" stroke="#555b70" stroke-width="3"/><path d="M-24 -152 L0 -176 L24 -152Z" fill="#ef5a3c"/>`);
  const mapCard = (x, y, s = 1, mark) => T(x, y, s, `<rect x="-90" y="-64" width="180" height="128" rx="8" fill="#f6e7c0" stroke="#b8863a" stroke-width="4"/>${R2(7).map(i => `<path d="M${-80 + i * 26.6} -56 V56" stroke="#d9c08a" stroke-width="1.5"/>`).join('')}${R2(5).map(i => `<path d="M-82 ${-48 + i * 24} H82" stroke="#d9c08a" stroke-width="1.5"/>`).join('')}<path d="M50 -60 Q10 -20 40 10 Q70 40 30 60 H86 V-60Z" fill="#9fd0ee"/>${mark ? `<path d="M${mark[0] - 8} ${mark[1] - 8} l16 16 M${mark[0] + 8} ${mark[1] - 8} l-16 16" stroke="#ef3b2d" stroke-width="5" stroke-linecap="round"/>` : ''}`);
  const trainSide = (x, y, s = 1) => T(x, y, s, `<rect x="-120" y="-60" width="240" height="46" rx="10" fill="#3aa8f0"/><rect x="-120" y="-30" width="240" height="8" fill="#fff"/>${[-96, -54, -12, 30, 72].map(a => `<rect x="${a}" y="-52" width="28" height="18" rx="4" fill="#e6f4ff"/>`).join('')}${[-90, -50, 50, 90].map(a => `<circle cx="${a}" cy="-12" r="9" fill="#555b70"/>`).join('')}<rect x="120" y="-50" width="26" height="36" rx="8" fill="#ef5a3c"/>`);
  const bus = (x, y, s = 1) => T(x, y, s, `<rect x="-70" y="-62" width="140" height="48" rx="10" fill="#ffb627"/>${[-52, -24, 4, 32].map(a => `<rect x="${a}" y="-54" width="22" height="18" rx="3" fill="#e6f4ff"/>`).join('')}<rect x="54" y="-54" width="12" height="26" rx="3" fill="#cfe8f8"/><circle cx="-40" cy="-12" r="11" fill="#272241"/><circle cx="42" cy="-12" r="11" fill="#272241"/><rect x="66" y="-26" width="6" height="8" fill="#fff6b0"/>`);
  const towerV = (x, y, s = 1) => T(x, y, s, `<path d="M-14 0 L-6 -110 H6 L14 0Z" fill="#8a96ad" stroke="#5a667d" stroke-width="3"/><path d="M-12 -30 H12 M-10 -60 H10 M-8 -90 H8" stroke="#5a667d" stroke-width="3"/><path d="M0 -110 V-140" stroke="#555b70" stroke-width="4"/><g class="shake"><path d="M-26 -134 H20 L28 -140 L20 -146 H-26 L-20 -140Z" fill="#ef5a3c"/></g>`);
  const caveBg = (lvl = 200) => `<rect width="400" height="280" fill="#1b2438"/><path d="M0 280 V90 Q60 20 200 20 Q340 20 400 90 V280Z" fill="#2c3b5c"/><path d="M60 110 Q200 60 340 110" stroke="#3b4d75" stroke-width="6" fill="none"/><rect y="${lvl}" width="400" height="${280 - lvl}" fill="#3a78b8" opacity=".85"/>${R2(8).map(i => `<path d="M${(i * 53) % 380} ${lvl + 10 + (i * 17) % 40} q10 -6 20 0 t20 0" stroke="#bfe8fb" stroke-width="3" fill="none"/>`).join('')}`;
  const aurora = () => `<path d="M0 120 Q100 40 200 110 T400 70 V150 Q300 180 200 150 T0 170Z" fill="#ff4d6d" opacity=".35"/><path d="M0 150 Q120 90 220 140 T400 110 V170 Q300 190 200 175 T0 190Z" fill="#5ce08a" opacity=".3"/>`;
  const trophyCase = (x, y, s = 1, piece = false) => T(x, y, s, `<rect x="-70" y="-120" width="140" height="120" rx="6" fill="#bfe6ff" opacity=".4" stroke="#9fb4cc" stroke-width="5"/><path d="M-70 -60 H70" stroke="#9fb4cc" stroke-width="4"/>${[-44, -10, 24, 50].map((a, i) => `<g transform="translate(${a} ${i % 2 ? -60 : 0})"><path d="M-10 -34 H10 V-22 Q10 -12 0 -10 Q-10 -12 -10 -22Z" fill="#ffd23f"/><rect x="-3" y="-10" width="6" height="8" fill="#e0a43a"/><rect x="-10" y="-2" width="20" height="4" fill="#a8693a"/></g>`).join('')}${piece ? pieceS(0, -84, 1) : ''}`);
  const musicBox = (x, y, s = 1, open = true) => T(x, y, s, `<rect x="-40" y="-30" width="80" height="30" rx="6" fill="#a8693a"/><path d="M-40 -30 L${open ? '-30 -62 H30 L40 -30' : '40 -30'}Z" fill="#c98b4e"/>${open ? `<rect x="-26" y="-38" width="52" height="8" fill="#e8d39a"/>${note(-12, -46, .6, '#ffd23f')}${note(14, -52, .6, '#ff8fb1', .4)}` : ''}<circle cy="-14" r="5" fill="#ffd23f"/>`);
  const radioBox = (x, y, s = 1) => T(x, y, s, `<rect x="-30" y="-36" width="60" height="36" rx="6" fill="#555b70"/><circle cx="-14" cy="-18" r="9" fill="#9fa4b5"/><rect x="2" y="-28" width="22" height="8" fill="#bfe6ff"/><path d="M20 -36 L34 -76" stroke="#9fa4b5" stroke-width="3"/><circle cx="34" cy="-78" r="3" fill="#ef5a3c"/>`);
  const vetTable = (x, y, s = 1, inner = '') => T(x, y, s, `<rect x="-60" y="-50" width="120" height="10" rx="4" fill="#cfd6e0"/><rect x="-50" y="-40" width="8" height="40" fill="#9fa4b5"/><rect x="42" y="-40" width="8" height="40" fill="#9fa4b5"/>${inner}`);
  const scaleW = (x, y, s = 1) => T(x, y, s, `<rect x="-22" y="-12" width="44" height="12" rx="4" fill="#9fa4b5"/><rect x="-16" y="-20" width="32" height="8" fill="#fff" stroke="#9fa4b5" stroke-width="2"/>`);
  const ropeS = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 14} ${(y1 + y2) / 2} ${x2} ${y2}" stroke="#d9a860" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="8 3"/>`;
  const compassS = (x, y, s = 1) => T(x, y, s, `<circle r="28" fill="#fff" stroke="#b8863a" stroke-width="5"/><path d="M0 -22 L6 0 H-6Z" fill="#ef3b2d"/><path d="M0 22 L6 0 H-6Z" fill="#8b94ad"/>${tx(0, -32, 'N', { s: 10, c: '#272241' })}`);
  const mountRoad = () => `<rect width="400" height="280" fill="#141c3d"/>${stars(30, 120)}<path d="M0 200 L90 90 L170 160 L260 70 L400 190 V280 H0Z" fill="#24325f"/><path d="M-10 270 Q150 200 280 230 T410 190" stroke="#4a4f66" stroke-width="40" fill="none"/><path d="M-10 270 Q150 200 280 230 T410 190" stroke="#e8e0c0" stroke-width="3" fill="none" stroke-dasharray="14 12"/>`;
  const rockSlide = (x, y, s = 1) => T(x, y, s, `<path d="M-60 0 L-40 -30 L-14 -50 L20 -40 L50 -26 L64 0Z" fill="#7c6a58"/><circle cx="-20" cy="-18" r="14" fill="#8e7b66"/><circle cx="26" cy="-14" r="16" fill="#6b5a4a"/><circle cx="2" cy="-34" r="12" fill="#8e7b66"/>`);
  const bub = (x, y, t, w = 150) => `<g><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="34" rx="12" fill="#fff" stroke="#272241" stroke-width="2.5"/>${tx(x, y + 3, t, { s: 14 })}</g>`;
  const gateS = (x, y, s = 1) => T(x, y, s, `<rect x="-90" y="-80" width="10" height="80" fill="#555b70"/><rect x="80" y="-80" width="10" height="80" fill="#555b70"/>${R2(10).map(i => `<rect x="${-76 + i * 16}" y="-70" width="5" height="70" fill="#8a96ad"/>`).join('')}<rect x="-80" y="-74" width="160" height="6" fill="#555b70"/><rect x="-80" y="-14" width="160" height="6" fill="#555b70"/><rect x="-10" y="-46" width="20" height="18" rx="4" fill="#ffd23f" stroke="#b8863a" stroke-width="2"/><rect x="-60" y="-120" width="120" height="34" rx="4" fill="#fffbe6" stroke="#e0a43a" stroke-width="3"/>${tx(0, -97, 'CLOSED', { s: 18, c: '#ef3b2d' })}${tx(0, -88, '', {})}`);
  const hillDay = () => skyBg({ hills: false }) + `<path d="M0 220 Q120 130 260 170 T400 150 V280 H0Z" fill="#8fd16a"/><path d="M0 250 Q140 200 280 230 T400 220 V280 H0Z" fill="#7cc456"/>`;
  const U = n => `粉圓大冒險 · 第 ${n} 集 / 20`;
  const dark = (inner) => `<rect width="400" height="280" fill="#141c3d"/>${inner}`;
  /* ---------- 第二季新增的小道具 ---------- */
  const seaNight = (o = {}) => `<rect width="400" height="280" fill="#141c3d"/>${stars(34, 120)}<circle cx="${o.moonX ?? 70}" cy="50" r="16" fill="#fff4c2"/><rect y="150" width="400" height="130" fill="#1b2a5e"/>${R2(9).map(i => `<path d="M${(i * 47) % 380} ${160 + (i * 29) % 100} q10 -6 20 0 t20 0" stroke="#3a5aa8" stroke-width="3" fill="none"/>`).join('')}`;
  const seaDay = (o = {}) => seaSurf({ y: o.y || 150, dock: o.dock });
  const boatS = (x, y, s = 1, o = {}) => T(x, y, s, `<path d="M-50 -26 H50 L36 0 H-36Z" fill="${o.c || '#e0603a'}"/><path d="M-46 -20 H46" stroke="#fff" stroke-width="3"/><path d="M-6 -26 V-84" stroke="#7a5230" stroke-width="4"/><path d="M-2 -82 L34 -36 H-2Z" fill="#fff"/>${o.lamp ? `<circle cx="-6" cy="-88" r="6" fill="#fff6b0"/>` : ''}`);
  const binocs = (x, y, s = 1) => T(x, y, s, `<rect x="-20" y="-14" width="16" height="28" rx="6" fill="#3a4258"/><rect x="4" y="-14" width="16" height="28" rx="6" fill="#3a4258"/><rect x="-6" y="-6" width="12" height="12" fill="#555b70"/><circle cx="-12" cy="-14" r="6" fill="#9fd0ee"/><circle cx="12" cy="-14" r="6" fill="#9fd0ee"/>`);
  const harborBg = () => seaSurf({ y: 170, dock: 400 }) + boatS(70, 176, .6) + boatS(310, 176, .6, { c: '#3aa8f0' }) + T(200, 176, .5, `<path d="M0 -60 L0 0" stroke="#7a5230" stroke-width="4"/>`);
  const flagCard = (x, y, s = 1, pose = 0) => T(x, y, s, `<rect x="-28" y="-70" width="56" height="70" rx="6" fill="#fffdf4" stroke="#e0a43a" stroke-width="3"/><g transform="translate(0 -36)"><circle r="7" fill="#272241"/><path d="M0 7 V28 M0 10 L${pose ? '-22 -12' : '-22 12'} M0 10 L${pose ? '22 12' : '22 -12'}" stroke="#272241" stroke-width="4" stroke-linecap="round"/></g>`);
  const lantern = (x, y, s = 1, on = true) => T(x, y, s, `<path d="M0 -50 q-8 -8 0 -14 q8 6 0 14" stroke="#555b70" stroke-width="3" fill="none"/><rect x="-12" y="-46" width="24" height="36" rx="5" fill="${on ? '#ffd23f' : '#9a8f6a'}" stroke="#555b70" stroke-width="3"/><rect x="-14" y="-10" width="28" height="6" rx="2" fill="#555b70"/>${on ? '<circle cy="-28" r="26" fill="#fff6b0" opacity=".3"/>' : ''}`);
  const sunWaves = () => sun(70, 80, 1.1) + [0, 1, 2, 3].map(i => `<path d="M${130 + i * 6} ${50 + i * 24} q20 -14 40 0 t40 0 t40 0 t40 0" stroke="#ffd23f" stroke-width="4" fill="none"/>`).join('') + [0, 1, 2].map(i => `<path d="M${150} ${70 + i * 30} q16 14 32 0 t32 0 t32 0 t32 0" stroke="#69c3ff" stroke-width="4" fill="none" opacity=".8"/>`).join('') + tx(290, 200, 'SHHH!', { s: 26, c: '#ef5a3c' });
  const U2 = n => `粉圓大冒險 2：海上的光 · 第 ${n} 集 / 20`;
  const sc = (n) => n;
  const hillSea = () => seaNight() + `<path d="M0 280 V210 Q80 170 180 200 Q260 220 400 190 V280Z" fill="#24325f"/>`;

  const P = (x, f, s = 1, m = 'happy', o = {}) => T(x, 268, s, f(m, o));
  const hai = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#d9dbe3', top: '#e0a43a', bot: '#33465a', beard: 1, cap: '#f4f6fa', skin: '#d9a273', m, ...o });
  const marin = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bun', hair: '#5a3b2a', top: '#2c8f6a', bot: '#33465a', glasses: 1, skin: '#e9b48a', m, ...o });
  const dawnHarbor = () => skyBg({ hills: false, dusk: true }) + `<rect y="170" width="400" height="110" fill="#5a8fc0"/>${R2(8).map(i => `<path d="M${(i * 53) % 380} ${190 + (i * 23) % 70} q10 -6 20 0 t20 0" stroke="#bfe8fb" stroke-width="3" fill="none"/>`).join('')}<rect y="164" width="400" height="14" fill="#c98b4e"/>${R2(9).map(i => `<rect x="${i * 46 + 8}" y="178" width="8" height="30" fill="#8a5a34"/>`).join('')}`;
  const netS = (x, y, s = 1) => T(x, y, s, `<path d="M-60 0 Q-40 -50 0 -46 Q40 -50 60 0Z" fill="#d9c08a" opacity=".45"/>${R2(7).map(i => `<path d="M${-54 + i * 18} 0 Q${-50 + i * 17} -30 ${-8 + i * 6} -46" stroke="#a8884a" stroke-width="2" fill="none"/>`).join('')}${R2(3).map(i => `<path d="M-56 ${-10 - i * 12} H56" stroke="#a8884a" stroke-width="2"/>`).join('')}`);
  const deckBg = () => seaSurf({ y: 130 }) + `<rect y="205" width="400" height="75" fill="#a8693a"/><path d="M0 205 H400" stroke="#7a5230" stroke-width="6"/><path d="M0 172 H400" stroke="#e8e0d0" stroke-width="5"/>${R2(9).map(i => `<path d="M${i * 46 + 10} 172 V205" stroke="#e8e0d0" stroke-width="4"/>`).join('')}`;
  const cabinBg = () => roomBg({ wall: '#e3dccd', floor: '#a8693a', win: false }) + `<circle cx="340" cy="90" r="34" fill="#9fd0ee" stroke="#7a5230" stroke-width="8"/><path d="M310 96 q15 -10 30 0 t30 0" stroke="#fff" stroke-width="3" fill="none"/>`;
  const fogScene = (o = .8) => seaSurf({ y: 150 }) + `<rect width="400" height="280" fill="#cfd6e0" opacity="${o}"/>`;
  const buoyS = (x, y, s = 1, ring = false) => T(x, y, s, `<path d="M-26 0 Q0 -14 26 0 L18 -30 H-18Z" fill="#ef3b2d"/><path d="M-20 -14 H20" stroke="#fff" stroke-width="5"/><path d="M-8 -30 V-60 H8 V-30" stroke="#555b70" stroke-width="4" fill="none"/><path d="M-10 -60 H10 L6 -74 H-6Z" fill="#ffd23f"/>${ring ? `<path d="M22 -66 q10 6 0 12 M30 -70 q14 10 0 20" stroke="#272241" stroke-width="3" fill="none"/>` : ''}`);
  const turtle = (x, y, s = 1, m = 'happy') => T(x, y, s, `<ellipse cx="-28" cy="-6" rx="12" ry="6" fill="#7cc456"/><ellipse cx="28" cy="-6" rx="12" ry="6" fill="#7cc456"/><ellipse cx="-18" cy="6" rx="12" ry="5" fill="#7cc456"/><ellipse cx="18" cy="6" rx="12" ry="5" fill="#7cc456"/><ellipse cx="0" cy="-8" rx="34" ry="22" fill="#4a8a3a"/><path d="M-20 -20 L0 -4 L20 -20 M0 -4 V8 M-26 -6 L-8 4 M26 -6 L8 4" stroke="#356b2a" stroke-width="3" fill="none"/><circle cx="42" cy="-12" r="11" fill="#7cc456"/>${face(m, 43, -12, .35)}`);
  const hatchling = (x, y, s = 1) => T(x, y, s, `<ellipse cx="0" cy="-6" rx="9" ry="6" fill="#4a8a3a"/><circle cx="10" cy="-8" r="4" fill="#7cc456"/><ellipse cx="-6" cy="-1" rx="4" ry="2.4" fill="#7cc456"/><ellipse cx="4" cy="-1" rx="4" ry="2.4" fill="#7cc456"/><circle cx="11" cy="-9" r="1" fill="#272241"/>`);
  const sandBeach = () => seaNight() + `<path d="M0 280 V200 Q120 180 240 205 T400 190 V280Z" fill="#d9c08a"/>`;
  const beachDay = () => seaSurf({ y: 120 }) + `<path d="M0 280 V190 Q120 160 240 185 T400 170 V280Z" fill="#ecd9a0"/><path d="M0 190 Q120 160 240 185 T400 170" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>`;
  const tentS = (x, y, s = 1, c = '#5cc35a') => T(x, y, s, `<path d="M-50 0 L0 -60 L50 0Z" fill="${c}"/><path d="M0 -60 L-10 0 H10Z" fill="#272241" opacity=".6"/>`);
  const prints = (x, y, n = 5) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x + i * 26}" cy="${y + (i % 2) * 10}" rx="7" ry="4" fill="#b8985a" opacity=".8"/>`).join('');
  const wreckS = (x, y, s = 1) => T(x, y, s, `<path d="M-70 -10 H70 L56 20 H-56Z" fill="#6b5a4a"/><path d="M-30 -10 V-70 M20 -10 V-90" stroke="#7a5230" stroke-width="7"/><path d="M20 -90 L60 -50 H20Z" fill="#8a7a62" opacity=".7"/><circle cx="-40" cy="6" r="6" fill="#bfe6ff" opacity=".6"/>${R2(4).map(i => `<circle cx="${-50 + i * 30}" cy="22" r="5" fill="#8fd16a" opacity=".7"/>`).join('')}`);
  const rovS = (x, y, s = 1) => T(x, y, s, `<rect x="-30" y="-22" width="60" height="30" rx="12" fill="#ffd23f" stroke="#b8863a" stroke-width="3"/><circle cx="26" cy="-7" r="9" fill="#272241"/><circle cx="26" cy="-7" r="4" fill="#9fd0ee"/><path d="M-30 -12 l-12 -6 M-30 2 l-12 6" stroke="#555b70" stroke-width="4"/><circle cx="-46" cy="-20" r="6" fill="#555b70"/><circle cx="-46" cy="8" r="6" fill="#555b70"/>`);
  const glowBg = () => seaNight() + `<rect y="150" width="400" height="130" fill="#0f2a5e"/>`;
  const dotsGlow = (n, seed = 1) => R2(n).map(i => `<circle cx="${(i * 67 * seed) % 380 + 10}" cy="${160 + (i * 41) % 110}" r="${2 + i % 3}" fill="#7cf0f0" opacity=".85"/>`).join('');
  const rain = () => rainDrops(30, 0, 400, 20, 270, '#cfe3ff');
  const nightHarbor = () => seaNight() + `<rect y="164" width="400" height="14" fill="#8a5a34"/>${R2(9).map(i => `<rect x="${i * 46 + 8}" y="178" width="8" height="30" fill="#5a3a24"/>`).join('')}`;
  (window.STORIES = window.STORIES || []).push(
    {
      id: 'bs01', series: 'bq2', ep: 1, fit: 1, boba: 1, c: '#2a4a8a', age: '11 歲', unit: U2(1), zhT: '海上的求救',
      words: ['ocean', 'binoculars', 'vessel', 'distress', 'static', 'harbor', 'radio', 'search', 'repeat', 'shore'],
      pages: [
        { en: ['Help From the Sea'], zh: ['海上的求救'], art: () => seaNight() + lightDot(300, 150, 1.2) + lighthouse(60, 230, .8, false) + B(200, 262, .9, 'surprised') },
        { en: ['The party on the hilltop is over, but Lily cannot stop looking at the [ocean].', 'The new light is still blinking, far beyond the lights of the town.'], zh: ['山頂上的慶祝結束了，可是莉莉還是一直看著大海。', '那道新的光還在閃，在小鎮的燈火更遠更遠的地方。'],
          art: () => hillSea() + hot('ocean', '海洋', lightDot(310, 160, 1.1)) + T(110, 262, 1.1, lily('worried')) + B(180, 266, .8, 'surprised') },
        { en: ['Maya hands Lily her [binoculars].', '“It is a small [vessel],” Lily says. “I can see a tiny boat under the light.”'], zh: ['小雨把她的望遠鏡拿給莉莉。', '「是一艘小船，」莉莉說，「我看到燈下面有一艘小小的船。」'],
          art: () => hillSea() + hot('binoculars', '雙筒望遠鏡', binocs(150, 150, 1.6)) + hot('vessel', '船、船隻', boatS(310, 170, .8, { lamp: true })) + T(80, 266, 1, lily('happy', { arm: 'hold' })) + T(340, 270, .9, maya('happy')) },
        { en: ['Three short, three long, three short.', '“S.O.S.,” says Maya. “That is a call of [distress]!”'], zh: ['三短、三長、三短。', '「S.O.S.，」小雨說，「那是求救的信號！」'],
          art: () => dark(`<rect x="40" y="30" width="320" height="130" rx="14" fill="#1f2a55"/>${flashRow('sss', 60, 70, 1.3)}${flashRow('lll', 160, 100, 1.3)}${flashRow('sss', 250, 130, 1.3)}`) + hot('distress', '遇難、求救', bang(330, 60, .9)) + T(100, 270, 1, maya('worried', { arm: 'point' })) + T(300, 270, 1, lily('worried')) },
        { en: ['They run to Mr. Rao, the lighthouse keeper.', 'He turns the knob of his [radio] again and again, but he hears only [static]. Shhhh!'], zh: ['他們跑去找饒管理員，燈塔的管理員。', '他一次又一次轉動收音機的旋鈕，可是只聽到沙沙的雜音。嘶——！'],
          art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + hot('radio', '無線電', radioBox(250, 200, 1.8)) + hot('static', '雜音', tx(310, 70, 'SHHH!', { s: 26, c: '#ffd23f' })) + T(100, 266, 1.1, rao('worried', { arm: 'hold' })) },
        { en: ['“The solar storm must have hurt the radios,” Mr. Rao says.', '“The boats in the [harbor] cannot talk to anyone. Not even the Coast Guard.”'], zh: ['「太陽風暴一定把無線電弄壞了，」饒管理員說。', '「港口裡的船沒辦法跟任何人說話，連海巡隊也一樣。」'],
          art: () => harborBg() + hot('harbor', '港口', boatS(130, 190, .8)) + sun(330, 60, .8) + T(280, 268, 1, rao('worried', { arm: 'point' })) },
        { en: ['Dad and Mom hurry up the hill when they hear the news.', '“We must [search] for the boat,” says Dad. “But not in the dark. It is too dangerous.”'], zh: ['爸爸和媽媽聽到消息，趕緊跑上山坡。', '「我們得去找那艘船，」爸爸說，「可是不能摸黑去，太危險了。」'],
          art: () => hillSea() + hot('search', '搜尋', binocs(200, 90, 1)) + T(110, 268, 1.1, dad('worried', { arm: 'hold' })) + T(250, 268, 1.1, mom('worried')) + T(340, 270, .8, lily('worried')) },
        { en: ['Lily thinks hard. “Mr. Rao, can the lighthouse [repeat|repeat] a message for us?”', '“A message made of light? Of course!” he says.'], zh: ['莉莉想了又想：「饒管理員，燈塔可以幫我們把訊息再說一次嗎？」', '「用光來傳訊息？當然可以！」他說。'],
          art: () => seaNight() + hot('repeat', '重複', lighthouse(120, 250, 1.2, true)) + T(280, 268, 1, lily('happy', { arm: 'up' })) + T(340, 268, .9, rao('happy')) },
        { en: ['Mr. Rao flashes the lamp: “WE SEE YOU. HELP IS COMING.”', 'He says it again and again, all night long.'], zh: ['饒管理員讓燈一閃一閃地說：「我們看到你了。有人會去幫忙。」', '他一遍又一遍地說，說了一整個晚上。'],
          art: () => seaNight() + lighthouse(110, 250, 1.3, true) + morseCard(300, 100, .8, [['W', 'sll'], ['E', 's']]) + B(320, 270, .7, 'happy') },
        { en: ['Near the [shore], Boba suddenly stands up and squeaks.', 'The far light is answering!'], zh: ['在海岸邊，粉圓突然站起來吱吱叫。', '遠處的光回答了！'],
          art: () => seaNight() + hot('shore', '海岸', `<path d="M0 230 Q100 200 200 230 T400 220 V280 H0Z" fill="#d9c08a"/>`) + lightDot(300, 150, 1.2) + B(150, 238, 1.1, 'surprised') + T(70, 250, .9, lily('surprised', { arm: 'point' })) },
        { en: ['The light blinks slowly, one word at a time: N-E-E-D  B-O-A-T.  C-O-M-E  A-T  D-A-W-N.', '“We need a boat,” says Lily. “And someone who knows the sea.”'], zh: ['那道光慢慢地閃，一個字一個字地閃：需要船。天亮來。', '「我們需要一艘船，」莉莉說，「還有一個懂大海的人。」'],
          art: () => seaNight() + morseCard(120, 90, .9, [['N', 'ls'], ['B', 'lsss'], ['D', 'lss']]) + lightDot(310, 150, 1.1) + T(110, 270, 1.1, lily('joy', { arm: 'point' })) + B(200, 272, .8, 'happy') }
      ],
      quiz: [
        { type: 'txt', q: 'What did the light on the sea flash?', z: '海上的光閃出什麼？', opts: [['S.O.S.', '求救信號', true], ['a birthday song', '生日歌'], ['a joke', '笑話']] },
        { type: 'txt', q: 'Why did the radio only make static?', z: '為什麼無線電只有沙沙聲？', opts: [['The solar storm hurt it.', '太陽風暴弄壞了它。', true], ['It was too old to move.', '它太老了，動不了。'], ['Boba chewed it.', '粉圓咬壞了它。']] },
        { type: 'txt', q: 'What did the light say at the end?', z: '最後那道光說了什麼？', opts: [['Need boat. Come at dawn.', '需要船。天亮來。', true], ['Go home.', '回家吧。'], ['Happy new year!', '新年快樂！']] }
      ]
    },
    {
      id: 'bs02', series: 'bq2', ep: 2, fit: 1, boba: 1, c: '#d9a02a', age: '11 歲', unit: U2(2), zhT: '壞掉的收音機',
      words: ['damage', 'interfere', 'antenna', 'circuit', 'wire', 'repair', 'spark', 'semaphore', 'lantern', 'improvise'],
      pages: [
        { en: ['The Broken Radio'], zh: ['壞掉的收音機'], art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + radioBox(200, 220, 2.4) + hot('static', '雜音', tx(310, 60, 'SHHH!', { s: 26, c: '#ffd23f' })) },
        { en: ['Mr. Hsu hurries up the hill with his toolbox.', '“The solar storm did [damage] to almost every radio in town,” he says.'], zh: ['徐爺爺提著工具箱，匆匆爬上山坡。', '「太陽風暴把鎮上差不多每一台無線電都弄壞了，」他說。'],
          art: () => hillSea() + T(150, 268, 1.2, hsu('worried', { arm: 'hold' })) + hot('damage', '損壞', bang(280, 110, 1)) + T(320, 270, 1, maya('worried')) },
        { en: ['Strong sun energy can [interfere] with radio waves.', '“It is like a hundred people shouting at once,” Maya explains. “Nobody can hear anyone.”'], zh: ['強烈的太陽能量會干擾無線電波。', '「就像一百個人同時大喊，」小雨解釋，「誰也聽不清楚誰。」'],
          art: () => dark(hot('interfere', '干擾', sunWaves())) + T(340, 270, .9, maya('happy', { arm: 'point' })) },
        { en: ['Mr. Hsu opens the radio. Inside is a green board covered with a tiny [circuit].', 'One thin [wire] is black and burned.'], zh: ['徐爺爺打開無線電，裡面有一塊綠色的板子，上面布滿細小的電路。', '有一條細細的電線燒黑了。'],
          art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + hot('circuit', '電路', T(200, 160, 2.2, `<rect x="-60" y="-40" width="120" height="80" rx="8" fill="#3a8a5a"/><path d="M-50 -20 H-10 V10 H30 M-50 20 H0 M10 -30 H50 V30" stroke="#d9c08a" stroke-width="3" fill="none"/>`)) + hot('wire', '電線', `<path d="M240 190 q10 -30 40 -10" stroke="#272241" stroke-width="5" fill="none"/>`) + T(60, 266, 1, hsu('worried', { arm: 'point' })) },
        { en: ['Dad climbs the lighthouse stairs to check the [antenna].', 'It is bent like a tired flower.'], zh: ['爸爸爬上燈塔的樓梯，去檢查天線。', '它彎得像一朵累了的花。'],
          art: () => seaNight() + lighthouse(220, 262, 1.6, false) + hot('antenna', '天線', `<path d="M222 40 q-10 -20 -30 -22" stroke="#9fa4b5" stroke-width="4" fill="none"/><circle cx="190" cy="18" r="4" fill="#ef5a3c"/>`) + T(80, 266, 1, dad('worried', { arm: 'up' })) },
        { en: ['“Can you [repair] it?” Lily asks.', '“Maybe,” says Mr. Hsu. “But it will take until morning.”'], zh: ['「你修得好嗎？」莉莉問。', '「也許吧，」徐爺爺說，「可是要修到早上。」'],
          art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + hot('repair', '修理', T(250, 200, 1.4, `<path d="M-30 20 L20 -30" stroke="#9fa4b5" stroke-width="10" stroke-linecap="round"/><circle cx="26" cy="-36" r="14" fill="none" stroke="#9fa4b5" stroke-width="8"/>`)) + T(100, 266, 1.1, lily('worried')) + T(170, 266, 1.1, hsu('happy', { arm: 'hold' })) },
        { en: ['Maya touches two wires together. A [spark] jumps out!', '“Careful!” says Mr. Hsu. “Only grown-ups touch wires with power.”'], zh: ['小雨把兩條電線碰在一起，跳出了一個火花！', '「小心！」徐爺爺說，「只有大人可以碰有電的電線。」'],
          art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + hot('spark', '火花', sparkle(220, 130, 1.8) + `<path d="M180 150 H260" stroke="#272241" stroke-width="5"/>`) + T(90, 266, 1.1, maya('surprised')) + T(330, 266, 1.1, hsu('worried', { arm: 'point' })) },
        { en: ['While the grown-ups work, Maya has an idea.', 'Long before radios, sailors talked with flags. She draws a [semaphore] card: each arm position is a letter.'], zh: ['大人們在忙的時候，小雨想到一個點子。', '在有無線電以前，水手用旗子說話。她畫了一張旗語卡：每一種手臂的位置就是一個字母。'],
          art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + hot('semaphore', '旗語', flagCard(150, 190, 1.4, 0) + flagCard(250, 190, 1.4, 1)) + T(340, 268, 1, maya('joy', { arm: 'up' })) },
        { en: ['Victor arrives with his grandfather’s old [lantern].', '“We can [improvise|improvise],” he says. “A lamp and a red cloth will work like a flag.”'], zh: ['維克帶著他爺爺的舊提燈來了。', '「我們可以想辦法，」他說，「一盞燈加一塊紅布，就能當旗子用。」'],
          art: () => seaNight() + hot('lantern', '提燈', lantern(180, 230, 1.6)) + T(80, 268, 1.1, victor('happy', { arm: 'up' })) + T(320, 268, 1, lily('happy')) },
        { en: ['They practice until Lily can wave out “HELLO” in flag signals without a mistake.', 'The red cloth flies bright in the lantern light.'], zh: ['他們一直練習，直到莉莉能用旗語一個字都不錯地比出「哈囉」。', '紅布在提燈的光裡亮亮地飄著。'],
          art: () => seaNight() + lantern(300, 240, 1.2) + T(180, 266, 1.2, lily('joy', { arm: 'wave' })) + flagCard(80, 200, 1, 1) + B(250, 272, .7, 'happy') },
        { en: ['Just before dawn, the radio crackles. “...this is Captain Hai... Dock Six... my compass has gone crazy...”', 'Then it dies. Who is Captain Hai, and why does he sound so worried?'], zh: ['天快亮的時候，無線電發出劈啪聲。「……我是阿海船長……六號碼頭……我的羅盤失靈了……」', '然後又沒聲音了。阿海船長是誰？他為什麼聽起來那麼擔心？'],
          art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + radioBox(120, 220, 2) + tx(300, 90, '?', { s: 70, c: '#fff6b0' }) + T(260, 268, 1, hsu('surprised')) + T(340, 268, .9, lily('surprised')) }
      ],
      quiz: [
        { type: 'txt', q: 'What can interfere with radio waves?', z: '什麼會干擾無線電波？', opts: [['strong sun energy', '強烈的太陽能量', true], ['a cold drink', '一杯冷飲'], ['a loud song', '一首大聲的歌']] },
        { type: 'txt', q: 'What did Maya draw?', z: '小雨畫了什麼？', opts: [['a semaphore card', '旗語卡', true], ['a pizza', '披薩'], ['a rocket', '火箭']] },
        { type: 'txt', q: 'What went wrong with Captain Hai’s compass?', z: '阿海船長的羅盤怎麼了？', opts: [['It went crazy.', '它亂掉了。', true], ['It fell in the sea.', '它掉進海裡。'], ['It turned into a fish.', '它變成魚。']] }
      ]
    }
,{
      id: 'bs03', series: 'bq2', ep: 3, fit: 1, boba: 1, c: '#e0a43a', age: '11 歲', unit: U2(3), zhT: '清晨的漁港',
      words: ['dawn', 'dock', 'fisherman', 'net', 'mend', 'captain', 'engine', 'crew', 'cargo', 'anchor'],
      pages: [
        { en: ['Dawn at the Harbor'], zh: ['清晨的漁港'], art: () => dawnHarbor() + T(200, 176, .9, `<path d="M0 0 V-1" />`) + boatS(120, 190, .9) },
        { en: ['Before [dawn], Dad drives the kids down to the harbor.', 'The sky is gray, and the air smells like salt and fish.'], zh: ['天亮以前，爸爸開車載孩子們到港口。', '天空灰灰的，空氣裡有鹹鹹的海水和魚的味道。'],
          art: () => hot('dawn', '黎明', dawnHarbor()) + P(100, dad, 1, 'happy') + P(200, lily, 1, 'happy') + P(290, maya, 1, 'happy') },
        { en: ['A [fisherman] carries boxes of ice along the [dock].', 'Seagulls cry above the boats.'], zh: ['一位漁夫扛著幾箱冰塊走過碼頭。', '海鷗在船的上空叫著。'],
          art: () => dawnHarbor() + hot('dock', '碼頭', `<rect x="0" y="176" width="400" height="14" fill="#c98b4e"/>`) + hot('fisherman', '漁夫', P(260, victor, .9, 'happy', { arm: 'hold' }).replace('#e0603a', '#2c5aa0')) + bird(90, 60, 1) + bird(150, 40, .8) },
        { en: ['At Dock Six, an old man sits on a box, [mending|mend] a big [net].', 'He wears a yellow cap, and he has a white beard.'], zh: ['在六號碼頭，一位老先生坐在箱子上，補著一張大魚網。', '他戴著黃色的帽子，留著白鬍子。'],
          art: () => dawnHarbor() + hot('net', '魚網', netS(250, 230, 1.3)) + hot('mend', '修補', P(150, hai, 1.2, 'happy', { arm: 'hold' })) },
        { en: ['Lily runs up. “Are you the [captain]? Captain Hai?”', 'He frowns. “Yes. But children should not be on a dock before sunrise.”'], zh: ['莉莉跑上前：「請問你是船長嗎？阿海船長？」', '他皺起眉頭：「是啊。可是小孩子天亮前不該在碼頭上。」'],
          art: () => dawnHarbor() + P(110, lily, 1.1, 'happy', { arm: 'up' }) + hot('captain', '船長', P(270, hai, 1.2, 'worried')) },
        { en: ['Lily shows him her notebook and tells him about the light at sea.', '“My [engine] works fine,” he says. “But my compass is crazy, and my radio is dead.”'], zh: ['莉莉把筆記本拿給他看，告訴他海上的光。', '「我的引擎沒問題，」他說，「可是羅盤亂掉，無線電也沒聲音。」'],
          art: () => dawnHarbor() + notebook(110, 200, .9, dd('sssllls', -34, -10), -6) + hot('engine', '引擎', T(300, 200, 1.4, `<rect x="-30" y="-40" width="60" height="40" rx="6" fill="#555b70"/><rect x="-18" y="-52" width="36" height="12" fill="#9fa4b5"/><circle cx="0" cy="-20" r="9" fill="#ffd23f"/>`)) + P(200, hai, 1.1, 'surprised') },
        { en: ['He leads them to his boat. Its name is Little Wave.', '“My [crew] is just me,” he says. “My nephew has a cold.”'], zh: ['他帶他們走到他的船邊，船名叫「小浪花」。', '「我的船員就只有我一個，」他說，「我外甥感冒了。」'],
          art: () => dawnHarbor() + boatS(250, 195, 1.5) + tx(250, 120, 'LITTLE WAVE', { s: 14, c: '#272241' }) + hot('crew', '船員', P(110, hai, 1.1, 'happy', { arm: 'point' })) },
        { en: ['Captain Hai points across the water. “That is Little Gull Island.', 'My old friend Dr. Marin studies sea turtles there. She never misses our weekly call. Last night, she did.”'], zh: ['阿海船長指著遠方的海面：「那是小海鷗島。', '我的老朋友馬琳博士在那裡研究海龜。她每週的通話從不缺席，昨晚卻沒有。」'],
          art: () => seaDay({ y: 130 }) + T(300, 140, 1, `<path d="M-60 0 Q-30 -40 10 -24 Q40 -34 66 0Z" fill="#7cc456"/><path d="M-60 0 H66" stroke="#d9c08a" stroke-width="6"/>`) + P(110, hai, 1.2, 'worried', { arm: 'point' }) },
        { en: ['Victor runs down the dock with a backpack.', '“Grandpa Wen says I can help. I am good with maps!”'], zh: ['維克揹著背包，沿著碼頭跑過來。', '「溫爺爺說我可以幫忙。我很會看地圖！」'],
          art: () => dawnHarbor() + P(110, victor, 1.1, 'joy', { arm: 'up' }) + P(230, lily, 1, 'joy') + P(310, maya, 1, 'joy') + bird(200, 50, 1) },
        { en: ['Dad and Maya load the [cargo]: water, food, blankets, and a first-aid kit.', 'Captain Hai says, “Everyone wears a life jacket. No exceptions.”'], zh: ['爸爸和小雨把貨裝上船：水、食物、毯子，還有急救箱。', '阿海船長說：「每個人都要穿救生衣，沒有例外。」'],
          art: () => dawnHarbor() + boatS(270, 195, 1.3) + hot('cargo', '貨物', T(130, 190, 1.2, `<rect x="-40" y="-36" width="40" height="36" fill="#c98b4e"/><rect x="2" y="-26" width="34" height="26" fill="#a8693a"/>`)) + P(60, dad, .9, 'happy', { arm: 'hold' }) },
        { en: ['Captain Hai pulls up the [anchor]. Then he checks his compass.', 'The needle spins round and round like a toy top. “North is gone,” he mutters. “How will we find the island?”'], zh: ['阿海船長把船錨拉起來，然後看了看羅盤。', '指針像陀螺一樣轉個不停。「北方不見了，」他喃喃地說，「我們要怎麼找到那座島？」'],
          art: () => dawnHarbor() + hot('anchor', '船錨', T(80, 190, 1.4, `<path d="M0 -50 V-6 M-16 -20 Q0 4 16 -20 M-10 -40 H10" stroke="#555b70" stroke-width="6" fill="none"/><circle cy="-54" r="5" fill="none" stroke="#555b70" stroke-width="4"/>`)) + compassS(250, 150, 1.8) + tx(300, 70, '?', { s: 60, c: '#fff6b0' }) + P(170, hai, 1, 'worried') }
      ],
      quiz: [
        { type: 'txt', q: 'Who is Captain Hai’s old friend?', z: '阿海船長的老朋友是誰？', opts: [['Dr. Marin', '馬琳博士', true], ['Mr. Rao', '饒管理員'], ['Mr. Hsu', '徐爺爺']] },
        { type: 'txt', q: 'What is wrong with the compass?', z: '羅盤怎麼了？', opts: [['The needle spins round and round.', '指針一直轉圈圈。', true], ['It is too small.', '它太小了。'], ['It is made of cheese.', '它是起司做的。']] },
        { type: 'txt', q: 'Who comes to help at the end?', z: '最後是誰來幫忙？', opts: [['Victor', '維克', true], ['Mochi', '麻糬'], ['Santa', '聖誕老人']] }
      ]
    },
    {
      id: 'bs04', series: 'bq2', ep: 4, fit: 1, boba: 1, c: '#5a7fb0', age: '11 歲', unit: U2(4), zhT: '轉圈的羅盤',
      words: ['bearing', 'landmark', 'chart', 'estimate', 'shadow', 'steer', 'course', 'rely', 'calculate', 'unreliable'],
      pages: [
        { en: ['The Spinning Compass'], zh: ['轉圈的羅盤'], art: () => dawnHarbor() + compassS(200, 150, 2.4) },
        { en: ['“The solar storm shook the Earth’s magnetic field,” Maya says.', '“Our compass is [unreliable] today. We cannot [rely] on it.”'], zh: ['「太陽風暴搖晃了地球的磁場，」小雨說。', '「今天羅盤靠不住，我們不能依賴它。」'],
          art: () => dawnHarbor() + hot('unreliable', '不可靠的', compassS(120, 160, 1.5)) + hot('rely', '依賴', bang(210, 90, .8)) + P(300, maya, 1.1, 'happy', { arm: 'point' }) },
        { en: ['“Then we will find north the old way,” says Captain Hai.', 'He sets a stick in the ground and watches its [shadow].'], zh: ['「那我們就用老辦法找北方，」阿海船長說。', '他把一根棍子插在地上，看著它的影子。'],
          art: () => dawnHarbor() + sun(330, 60, .8) + hot('shadow', '影子', T(160, 200, 1.3, `<path d="M0 0 V-60" stroke="#7a5230" stroke-width="6"/><path d="M0 0 L-70 8" stroke="#272241" stroke-width="8" opacity=".4"/>`)) + P(260, hai, 1.1, 'happy', { arm: 'point' }) },
        { en: ['At noon, the shortest shadow points north.', '“The sun never lies,” Captain Hai says with a smile.'], zh: ['中午的時候，最短的影子就是指向北方。', '「太陽不會騙人，」阿海船長笑著說。'],
          art: () => seaDay({ y: 150 }) + sun(200, 40, 1) + T(200, 220, 1.4, `<path d="M0 0 V-60" stroke="#7a5230" stroke-width="6"/><path d="M0 0 L0 -2 L-4 18" stroke="#272241" stroke-width="8" opacity=".4"/>`) + P(80, hai, 1, 'joy') + P(320, victor, 1, 'happy') },
        { en: ['Victor spreads a sea [chart] on the cabin table.', '“Little Gull Island is south-east of the lighthouse. That is our [bearing].”'], zh: ['維克把海圖攤在艙房的桌子上。', '「小海鷗島在燈塔的東南方，那就是我們的方位。」'],
          art: () => cabinBg() + hot('chart', '海圖', mapCard(200, 150, 1.7, [70, 20])) + hot('bearing', '方位', compassS(330, 80, 1)) + P(80, victor, 1, 'happy', { arm: 'point' }) },
        { en: ['“We need a [landmark] to check our way,” says Lily.', '“The lighthouse!” Maya cries. “If we keep it behind us, we are on the right [course].”'], zh: ['「我們需要一個地標來確認方向，」莉莉說。', '「燈塔！」小雨大叫，「只要讓燈塔一直在我們後面，航線就是對的。」'],
          art: () => seaDay({ y: 150 }) + hot('landmark', '地標', lighthouse(70, 170, .7, false)) + hot('course', '航線', `<path d="M90 200 Q200 190 330 150" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" fill="none"/>`) + boatS(150, 220, .8) + P(300, maya, 1, 'joy', { arm: 'up' }) },
        { en: ['Captain Hai lets Victor [steer] the boat.', '“Slowly,” he says. “Think of the wheel as a gentle friend, not a horse.”'], zh: ['阿海船長讓維克來掌舵。', '「慢慢來，」他說，「把舵輪當成溫和的朋友，不是一匹馬。」'],
          art: () => cabinBg() + hot('steer', '掌舵', shipWheel(200, 170, 1.6)) + P(110, victor, 1.1, 'worried', { arm: 'hold' }) + P(310, hai, 1, 'happy') },
        { en: ['Maya looks at her watch. “We left at seven. We move about six knots.”', '“So we can [estimate] two hours to the island,” says Victor.'], zh: ['小雨看看手錶：「我們七點出發，船速大約六節。」', '「所以我們可以估計大概兩個小時會到島上，」維克說。'],
          art: () => cabinBg() + hot('estimate', '估計', T(200, 140, 2.4, `<circle r="30" fill="#fff" stroke="#555b70" stroke-width="5"/><path d="M0 0 V-18 M0 0 L12 6" stroke="#272241" stroke-width="4"/>`)) + P(90, maya, 1, 'happy', { arm: 'point' }) + P(320, victor, 1, 'happy') },
        { en: ['Lily writes in her notebook: speed, time, bearing.', '“Math really helps at sea,” she says. “We can [calculate] where we will be.”'], zh: ['莉莉在筆記本裡寫下：速度、時間、方位。', '「數學在海上真的很有用，」她說，「我們可以算出我們會到哪裡。」'],
          art: () => cabinBg() + hot('calculate', '計算', notebook(200, 170, 1.8, tx(0, -6, '6 x 2 = 12', { s: 14, c: '#7a4a25' }) + tx(0, 16, 'km', { s: 12, c: '#7a4a25' }), -3)) + P(80, lily, 1, 'happy', { arm: 'hold' }) + B(330, 268, .8, 'happy') },
        { en: ['Everyone cheers when the lighthouse becomes a tiny white stick behind them.', 'The little boat is on its way.'], zh: ['當燈塔在背後變成一根小小的白色棍子時，大家都歡呼起來。', '小小的船正往目的地前進。'],
          art: () => seaDay({ y: 150 }) + lighthouse(60, 160, .45, false) + boatS(240, 220, 1.2) + P(150, lily, .8, 'joy', { arm: 'up' }) + sparkle(300, 60, 1) },
        { en: ['But the sky ahead looks strange: a long gray wall, as high as a mountain.', '“Fog,” says Captain Hai, and his smile disappears. “A very thick one.”'], zh: ['可是前方的天空很奇怪：一整面灰灰的牆，像一座山那麼高。', '「是霧，」阿海船長說，他的笑容消失了，「而且是很濃的霧。」'],
          art: () => seaDay({ y: 150 }) + `<rect x="150" y="30" width="250" height="250" fill="#cfd6e0" opacity=".85"/>` + boatS(90, 220, 1) + tx(280, 140, '?', { s: 70, c: '#fff' }) + P(190, hai, .9, 'worried', { arm: 'point' }) }
      ],
      quiz: [
        { type: 'txt', q: 'How did Captain Hai find north?', z: '阿海船長怎麼找到北方？', opts: [['by the shortest shadow at noon', '用中午最短的影子', true], ['by asking a fish', '問一條魚'], ['by flipping a coin', '丟硬幣']] },
        { type: 'txt', q: 'What landmark did they keep behind them?', z: '他們讓什麼地標一直在背後？', opts: [['the lighthouse', '燈塔', true], ['a tree', '一棵樹'], ['a bus', '一輛公車']] },
        { type: 'txt', q: 'What is waiting ahead at the end?', z: '最後前方有什麼？', opts: [['thick fog', '濃霧', true], ['a pizza shop', '披薩店'], ['a rainbow', '彩虹']] }
      ]
    },
    {
      id: 'bs05', series: 'bq2', ep: 5, fit: 1, boba: 1, c: '#3aa8f0', age: '11 歲', unit: U2(5), zhT: '小船出海',
      words: ['deck', 'bow', 'stern', 'breeze', 'splash', 'seasick', 'life jacket', 'sway', 'gull', 'wake'],
      pages: [
        { en: ['Setting Out to Sea'], zh: ['小船出海'], art: () => seaDay({ y: 150 }) + boatS(200, 230, 1.8) + B(200, 190, .5, 'happy') },
        { en: ['Before they leave the harbor, Captain Hai checks every [life jacket].', '“Tight straps, no loose strings,” he says. Even Boba gets a tiny orange vest.'], zh: ['離開港口以前，阿海船長檢查每一件救生衣。', '「帶子要綁緊，不能鬆鬆的，」他說。連粉圓也穿了一件小小的橘色背心。'],
          art: () => deckBg() + hot('life jacket', '救生衣', P(110, lily, 1.1, 'happy', { arm: 'up' }).replace('#ff8fb1', '#ff9b3a')) + P(300, hai, 1.1, 'happy', { arm: 'hold' }) + B(210, 266, .8, 'surprised') },
        { en: ['Lily stands on the [deck] and holds the rail.', '“Which end is which?” asks Maya. “The front is the [bow],” says Victor. “The back is the [stern].”'], zh: ['莉莉站在甲板上，扶著欄杆。', '「哪一頭是哪一頭啊？」小雨問。「前面是船頭，」維克說，「後面是船尾。」'],
          art: () => deckBg() + hot('deck', '甲板', `<rect y="215" width="400" height="12" fill="#c98b4e"/>`) + hot('bow', '船頭', tx(350, 120, 'BOW', { s: 18, c: '#272241' })) + hot('stern', '船尾', tx(50, 120, 'STERN', { s: 18, c: '#272241' })) + P(200, maya, 1, 'happy', { arm: 'point' }) },
        { en: ['A cool [breeze] blows in their faces.', 'The boat leaves a long white [wake] behind it, like a ribbon on the water.'], zh: ['涼涼的微風吹在他們臉上。', '船在後面拉出一條長長的白色水痕，像水面上的緞帶。'],
          art: () => seaDay({ y: 150 }) + boatS(260, 220, 1.2) + hot('wake', '船尾的水痕', `<path d="M200 226 Q120 236 40 220 M200 232 Q120 246 30 236" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/>`) + hot('breeze', '微風', wind(60, 60)) },
        { en: ['Waves lift the boat and drop it again. Splash!', 'Water sprays over the bow, and everyone laughs.'], zh: ['浪把船抬起來，又放下去。嘩啦！', '水花灑過船頭，大家都笑了。'],
          art: () => seaDay({ y: 150 }) + boatS(200, 225, 1.4) + hot('splash', '水花', `<g fill="#fff" opacity=".9">${R2(8).map(i => `<circle cx="${290 + (i % 4) * 14}" cy="${160 + ((i * 7) % 5) * 10}" r="${4 + i % 3}"/>`).join('')}</g>`) },
        { en: ['After an hour, Lily feels [seasick]. Her face turns green.', '“Look at the far horizon,” says Captain Hai. “Your eyes and your tummy will agree again.”'], zh: ['一個小時後，莉莉開始暈船，臉變成綠色的。', '「看遠遠的海平線，」阿海船長說，「你的眼睛和肚子就會再變成朋友。」'],
          art: () => deckBg() + hot('seasick', '暈船的', P(120, lily, 1.2, 'scared')) + P(300, hai, 1.1, 'happy', { arm: 'point' }) + tx(200, 80, '~', { s: 60, c: '#5cc35a' }) },
        { en: ['It works! The boat begins to [sway] gently, and Lily smiles again.', 'Boba sits in its box and watches the waves go up and down.'], zh: ['真的有用！船開始輕輕地搖晃，莉莉又笑了。', '粉圓坐在牠的盒子裡，看著浪起起伏伏。'],
          art: () => deckBg() + hot('sway', '搖晃', P(120, lily, 1.2, 'joy', { c: 'sway' })) + B(300, 262, 1, 'happy') },
        { en: ['A flock of [gulls] follows the boat, hoping for a snack.', '“No bread for you,” Maya laughs. “Fish do not eat pizza, and neither do seabirds.”'], zh: ['一群海鷗跟著船，希望能分到點心。', '「你們沒有麵包吃喔，」小雨笑著說，「魚不吃披薩，海鳥也不吃。」'],
          art: () => seaDay({ y: 150 }) + boatS(260, 225, 1.1) + hot('gull', '海鷗', bird(90, 60, 1.2) + bird(150, 90, 1) + bird(210, 50, 1)) + P(60, maya, 1, 'happy') },
        { en: ['Dad takes a photo. Dolphins! Three of them jump beside the boat.', 'Victor writes the time in the logbook: 9:42, dolphins.'], zh: ['爸爸拍了照片。是海豚！三隻海豚在船邊跳起來。', '維克在航海日誌上寫下時間：9點42分，海豚。'],
          art: () => seaDay({ y: 150 }) + boatS(110, 230, 1.1) + T(240, 190, .5, whale('joy')) + T(300, 200, .4, whale('joy')) + P(60, victor, .8, 'joy') },
        { en: ['The sea is calm, the sun is warm, and for a moment, everyone forgets the danger.', 'Captain Hai smiles. “Not many days are this beautiful.”'], zh: ['海面很平靜，太陽暖暖的，有那麼一下子，大家都忘了有危險。', '阿海船長笑著說：「這麼美的日子可不多。」'],
          art: () => seaDay({ y: 150 }) + sun(330, 50, 1) + boatS(170, 225, 1.3) + sparkle(80, 80, 1) },
        { en: ['Then the seagulls turn around all at once and fly back toward land.', '“Birds know the weather,” Captain Hai whispers. “Hold on to something.”'], zh: ['接著，海鷗一下子全部轉身，往陸地的方向飛回去。', '「鳥最知道天氣了，」阿海船長小聲說，「大家抓緊東西。」'],
          art: () => seaDay({ y: 150 }) + `<rect width="400" height="150" fill="#5a667d" opacity=".5"/>` + boatS(250, 225, 1.2) + bird(80, 60, 1) + bird(110, 90, .9) + bird(60, 110, .8) + bang(330, 70, .8) }
      ],
      quiz: [
        { type: 'txt', q: 'What does the “bow” mean?', z: '「bow」是什麼意思？', opts: [['the front of the boat', '船的前面', true], ['the back of the boat', '船的後面'], ['a hat', '一頂帽子']] },
        { type: 'txt', q: 'How did Lily feel better when she was seasick?', z: '莉莉暈船時怎麼變舒服的？', opts: [['She looked at the far horizon.', '她看遠遠的海平線。', true], ['She ate three cakes.', '她吃了三塊蛋糕。'], ['She slept in the sun.', '她在太陽下睡覺。']] },
        { type: 'txt', q: 'What did the seagulls do at the end?', z: '最後海鷗做了什麼？', opts: [['They flew back to land.', '牠們飛回陸地。', true], ['They landed on Boba.', '牠們停在粉圓身上。'], ['They sang a song.', '牠們唱了一首歌。']] }
      ]
    }
,
    {
      id: 'bs06', series: 'bq2', ep: 6, fit: 1, boba: 1, c: '#7a8ab8', age: '11 歲', unit: U2(6), zhT: '霧中的鐘聲',
      words: ['fog', 'visibility', 'buoy', 'foghorn', 'reef', 'hazard', 'lookout', 'dense', 'ring', 'surf'],
      pages: [
        { en: ['The Bell in the Fog'], zh: ['霧中的鐘聲'], art: () => fogScene(.75) + buoyS(240, 230, 1.5, true) + boatS(100, 235, 1) },
        { en: ['The [fog] swallows the boat. Soon, nobody can see the bow from the stern.', '“[Visibility] is almost zero,” says Captain Hai. “We go slowly.”'], zh: ['霧把整艘船吞了進去。很快地，從船尾已經看不到船頭。', '「能見度幾乎是零，」阿海船長說，「我們放慢速度。」'],
          art: () => fogScene(.9) + hot('fog', '霧', boatS(200, 232, 1.3)) + hot('visibility', '能見度', tx(200, 60, '0 m', { s: 30, c: '#555b70' })) },
        { en: ['Lily becomes the [lookout]. She kneels at the bow and stares into the white.', 'Boba sits in Lily’s lap, and its nose twitches.'], zh: ['莉莉當瞭望員。她跪在船頭，盯著一片白茫茫。', '粉圓坐在莉莉的腿上，鼻子抖啊抖。'],
          art: () => fogScene(.7) + deckBg().replace('<rect y="205"', '<rect y="205"') + hot('lookout', '瞭望員', P(130, lily, 1.3, 'worried', { arm: 'hold' })) + B(215, 262, .8, 'surprised') },
        { en: ['The fog is so [dense] that even sounds seem far away.', 'Every minute, Captain Hai blows the [foghorn]. Hooooo!'], zh: ['霧濃到連聲音都好像很遠。', '阿海船長每隔一分鐘就按一次霧笛。嗚——！'],
          art: () => fogScene(.85) + hot('dense', '濃密的', boatS(110, 232, 1)) + hot('foghorn', '霧笛', T(300, 200, 1.4, `<rect x="-16" y="-30" width="32" height="30" rx="6" fill="#555b70"/><path d="M16 -24 L50 -40 V-4 L16 -8Z" fill="#9fa4b5"/>`) + tx(340, 120, 'HOOO!', { s: 22, c: '#ef5a3c' })) },
        { en: ['Suddenly, Boba squeaks and flattens its ears.', '“What is it?” Lily whispers. “I do not hear anything.”'], zh: ['突然，粉圓吱吱叫，把耳朵貼平。', '「怎麼了？」莉莉小聲問，「我什麼都沒聽到。」'],
          art: () => fogScene(.7) + B(200, 232, 1.8, 'scared') + P(80, lily, .9, 'surprised') + bang(310, 90, .8) },
        { en: ['Captain Hai cuts the engine. Everyone holds their breath.', 'Far ahead, there is a low roar, like soft thunder. “That is [surf],” he says. “Waves hitting a rock.”'], zh: ['阿海船長關掉引擎，大家都屏住呼吸。', '遠遠的前方有一陣低低的轟隆聲，像輕輕的雷聲。「那是浪拍打的聲音，」他說，「浪打在石頭上。」'],
          art: () => fogScene(.6) + hot('surf', '拍岸的浪', `<path d="M240 190 q10 -20 20 0 q10 -26 20 0 q10 -20 20 0" stroke="#fff" stroke-width="6" fill="none"/>` + tx(320, 120, 'RRRR', { s: 24, c: '#555b70' })) + boatS(110, 235, 1) + P(180, hai, .9, 'worried', { arm: 'up' }) },
        { en: ['“A [reef]!” he says. “A wall of rock just under the water.', 'It is a deadly [hazard] for ships. Boba’s ears saved us.”'], zh: ['「是礁石！」他說，「一整排藏在水面下的岩石。', '它對船隻來說是很危險的障礙。是粉圓的耳朵救了我們。」'],
          art: () => seaDay({ y: 150 }) + hot('reef', '礁石', `<g fill="#6b5a4a">${R2(6).map(i => `<path d="M${200 + i * 32} 182 l10 -22 l12 22Z"/>`).join('')}</g>`) + hot('hazard', '危險', bang(300, 80, 1)) + boatS(110, 232, 1.1) + B(230, 266, .7, 'happy') },
        { en: ['Captain Hai turns the wheel very slowly. The boat creeps away from the roar.', 'Victor checks the chart again. “The safe channel is on the left, between two buoys.”'], zh: ['阿海船長非常慢地轉動舵輪，船悄悄地離開那陣轟隆聲。', '維克又看了看海圖：「安全的航道在左邊，在兩個浮標中間。」'],
          art: () => cabinBg() + shipWheel(200, 170, 1.6) + P(80, hai, 1.1, 'worried', { arm: 'hold' }) + P(320, victor, 1, 'happy', { arm: 'point' }) },
        { en: ['Then, through the fog, comes a new sound: ding... dong... ding...', '“A bell [buoy]!” Victor shouts. “It marks the safe way!”'], zh: ['接著，霧裡傳來一個新的聲音：叮……咚……叮……', '「是鈴鐺浮標！」維克大叫，「它標出安全的路！」'],
          art: () => fogScene(.7) + hot('buoy', '浮標', buoyS(250, 230, 1.6, true)) + boatS(90, 235, 1) + tx(310, 90, 'DING DONG', { s: 22, c: '#555b70' }) },
        { en: ['Each wave makes the bell [ring]. They follow the sound from buoy to buoy, like stepping stones across a river.', 'Boba falls asleep, tired from being a hero.'], zh: ['每一道浪都讓鈴鐺響起來。他們一個浮標接著一個浮標，像踩著河裡的踏腳石一樣往前走。', '粉圓睡著了，當英雄當累了。'],
          art: () => fogScene(.55) + hot('ring', '響', buoyS(300, 224, 1.2, true)) + buoyS(150, 214, .9, true) + boatS(220, 236, .9) + B(70, 266, .7, 'sleep') },
        { en: ['The fog thins. Ahead are green hills and a white beach: Little Gull Island!', 'But there is no smoke, and no voices. “Why is it so quiet?” Maya whispers.'], zh: ['霧慢慢散了。前面是綠色的小山丘和白白的沙灘：小海鷗島！', '可是沒有炊煙，也沒有人的聲音。「怎麼這麼安靜？」小雨小聲地問。'],
          art: () => beachDay() + T(300, 150, 1, `<path d="M-60 0 Q-30 -50 10 -34 Q40 -46 66 0Z" fill="#7cc456"/>`) + boatS(110, 190, 1) + P(220, maya, .9, 'worried') + tx(330, 90, '...', { s: 40, c: '#555b70' }) }
      ],
      quiz: [
        { type: 'txt', q: 'Who heard the surf first?', z: '誰最先聽到浪拍岩石的聲音？', opts: [['Boba', '粉圓', true], ['Dad', '爸爸'], ['Mochi', '麻糬']] },
        { type: 'txt', q: 'What is a reef?', z: '礁石是什麼？', opts: [['a wall of rock under the water', '水面下的一排岩石', true], ['a kind of fish', '一種魚'], ['a big wave', '一道大浪']] },
        { type: 'txt', q: 'What marked the safe way?', z: '什麼標出安全的路？', opts: [['bell buoys', '鈴鐺浮標', true], ['pizza boxes', '披薩盒'], ['seagulls', '海鷗']] }
      ]
    },
    {
      id: 'bs07', series: 'bq2', ep: 7, fit: 1, boba: 1, c: '#7cc456', age: '11 歲', unit: U2(7), zhT: '小海鷗島',
      words: ['dinghy', 'landing', 'campsite', 'deserted', 'supplies', 'footprints', 'trace', 'logbook', 'puzzled', 'vanish'],
      pages: [
        { en: ['Little Gull Island'], zh: ['小海鷗島'], art: () => beachDay() + T(250, 150, 1.2, `<path d="M-60 0 Q-30 -50 10 -34 Q40 -46 66 0Z" fill="#7cc456"/>`) + bird(80, 50, 1) + bird(120, 70, .8) },
        { en: ['The water near the beach is too shallow for Little Wave.', 'They drop the anchor and row a [dinghy] to shore.'], zh: ['海灘附近的水太淺，小浪花開不進去。', '他們把錨放下，划一艘小艇上岸。'],
          art: () => beachDay() + boatS(300, 160, .6) + hot('dinghy', '小艇', T(130, 226, 1.3, `<path d="M-50 -16 H50 L34 6 H-34Z" fill="#ffd23f"/><path d="M-40 -16 L-60 -40 M40 -16 L60 -40" stroke="#7a5230" stroke-width="4"/>`)) + P(120, lily, .6, 'happy').replace('translate(120 268)', 'translate(120 208)') },
        { en: ['The [landing] is bumpy. Victor jumps out and pulls the dinghy onto the sand.', 'Boba pokes its nose out of the travel box and sniffs the salty air.'], zh: ['登陸的時候搖搖晃晃。維克跳出去，把小艇拉上沙灘。', '粉圓把鼻子伸出旅行盒，聞聞鹹鹹的空氣。'],
          art: () => beachDay() + hot('landing', '登陸', T(120, 215, 1.2, `<path d="M-50 -16 H50 L34 6 H-34Z" fill="#ffd23f"/>`)) + P(250, victor, 1.1, 'happy', { arm: 'hold' }) + B(330, 262, .8, 'happy') },
        { en: ['Under the pine trees is a [campsite]: three green tents, a table, and a cooking pot.', 'But the camp is [deserted]. Nobody answers when they shout hello.'], zh: ['松樹底下有個營地：三頂綠色帳篷、一張桌子，還有一個煮飯的鍋子。', '可是營地沒有人。他們大聲喊哈囉，也沒人回答。'],
          art: () => beachDay() + hot('campsite', '營地', tentS(120, 240, 1.2) + tentS(230, 240, 1, '#3aa8f0') + tentS(320, 240, 1.1, '#ffb43a')) + hot('deserted', '無人的', tx(200, 70, 'HELLO...?', { s: 24, c: '#555b70' })) },
        { en: ['The tents are neat, and the [supplies] are still here: food boxes, batteries, and a radio with a bent antenna.', '“They left in a hurry, but they planned to come back,” says Dad.'], zh: ['帳篷整整齊齊，物資也都還在：食物箱、電池，還有一台天線彎掉的無線電。', '「他們走得很匆忙，可是打算回來，」爸爸說。'],
          art: () => roomBg({ wall: '#8fd16a', floor: '#d9c08a', win: false }) + hot('supplies', '物資', T(130, 210, 1.4, `<rect x="-30" y="-30" width="60" height="30" fill="#c98b4e"/><rect x="-20" y="-50" width="40" height="20" fill="#a8693a"/>`)) + radioBox(300, 210, 1.4) + P(210, dad, 1, 'worried', { arm: 'point' }) },
        { en: ['Maya kneels in the sand. “[Footprints]! Big boots and one small pair.”', 'The prints lead away from the camp, toward the rocks.'], zh: ['小雨蹲在沙地上：「腳印！有大靴子的，還有一雙小的。」', '腳印從營地往外延伸，通向那些岩石。'],
          art: () => beachDay() + hot('footprints', '腳印', prints(60, 235, 8)) + T(330, 190, 1.2, `<path d="M-40 0 L-20 -40 L10 -30 L40 0Z" fill="#6b5a4a"/>`) + P(60, maya, .9, 'happy', { arm: 'point' }) },
        { en: ['Boba sniffs under the table and squeaks.', 'Lily finds a small [trace]: a scrap of orange cloth, like part of a life jacket.'], zh: ['粉圓在桌子底下聞來聞去，吱吱叫。', '莉莉找到一點小痕跡：一片橘色的布，像救生衣的一角。'],
          art: () => roomBg({ wall: '#8fd16a', floor: '#d9c08a', win: false }) + table(200, 250, 1.3) + hot('trace', '痕跡', T(210, 262, .7, `<rect x="-14" y="-8" width="28" height="12" rx="3" fill="#ff9b3a"/>`)) + B(160, 266, .8, 'surprised') + P(310, lily, 1, 'surprised', { arm: 'point' }) },
        { en: ['In the biggest tent, Lily finds a [logbook] with Dr. Marin’s name on it.', 'She turns to the last page. The ink is smudged, and a piece of the page is torn out.'], zh: ['在最大的帳篷裡，莉莉找到一本寫著馬琳博士名字的日誌。', '她翻到最後一頁，墨水暈開了，而且有一小塊被撕掉。'],
          art: () => roomBg({ wall: '#5cc35a', floor: '#d9c08a', win: false }) + hot('logbook', '日誌', notebook(200, 170, 1.7, tx(0, -4, 'DAY 12', { s: 16, c: '#7a4a25' }) + tx(0, 16, '...', { s: 16, c: '#7a4a25' }), -3)) + P(80, lily, 1, 'puzzled' in {} ? 'worried' : 'worried', { arm: 'hold' }) },
        { en: ['Day 12: radio dead, solar storm. Nests almost ready to hatch. Taking the dinghy to the lagoon at dawn.', 'Lily is [puzzled]. “That was this morning. So where is the dinghy now?”'], zh: ['第十二天：無線電壞了，太陽風暴。海龜巢快孵化了。天亮時划小艇去潟湖。', '莉莉很困惑：「那是今天早上的事。那小艇現在在哪裡？」'],
          art: () => beachDay() + hot('puzzled', '困惑的', tx(210, 80, '?', { s: 64, c: '#555b70' })) + P(110, lily, 1.1, 'worried') + P(290, hai, 1.1, 'worried', { arm: 'point' }) },
        { en: ['“People do not just [vanish],” says Captain Hai. “They went somewhere, and they planned to return.”', 'Then Boba squeaks at the surf. A bottle is bobbing in the waves, with a paper inside.'], zh: ['「人不會憑空消失，」阿海船長說，「他們去了某個地方，而且打算回來。」', '這時粉圓對著浪花吱吱叫。一個瓶子在浪裡漂著，裡面有一張紙。'],
          art: () => beachDay() + hot('vanish', '消失', sparkle(120, 90, 1)) + bottle(300, 215, 1.8) + B(240, 262, .8, 'surprised') + P(80, hai, 1, 'surprised', { arm: 'point' }) }
      ],
      quiz: [
        { type: 'txt', q: 'How did they reach the beach?', z: '他們怎麼到沙灘？', opts: [['They rowed a dinghy.', '他們划小艇。', true], ['They flew a kite.', '他們放風箏。'], ['They swam.', '他們游泳。']] },
        { type: 'txt', q: 'What was strange about the camp?', z: '營地哪裡奇怪？', opts: [['Nobody was there.', '一個人也沒有。', true], ['It was full of cats.', '裡面都是貓。'], ['It was made of ice.', '它是冰做的。']] },
        { type: 'txt', q: 'What did Boba help them notice at the end?', z: '最後粉圓幫他們注意到什麼？', opts: [['a bottle in the waves', '浪裡的一個瓶子', true], ['a pirate flag', '海盜旗'], ['a pizza', '披薩']] }
      ]
    },
    {
      id: 'bs08', series: 'bq2', ep: 8, fit: 1, boba: 1, c: '#6ab0c8', age: '11 歲', unit: U2(8), zhT: '瓶中信',
      words: ['cork', 'waterproof', 'faded', 'handwriting', 'decipher', 'fragment', 'drift', 'lagoon', 'ration', 'shelter'],
      pages: [
        { en: ['A Message in a Bottle'], zh: ['瓶中信'], art: () => beachDay() + bottle(200, 220, 3) },
        { en: ['Maya wades into the surf and grabs the bottle.', 'A [cork] seals it tight, and she needs both hands to pull it out.'], zh: ['小雨涉水走進浪裡，抓住那個瓶子。', '一個軟木塞把它塞得緊緊的，她要用兩隻手才拔得出來。'],
          art: () => beachDay() + hot('cork', '軟木塞', T(250, 160, 1.6, `<rect x="-8" y="-12" width="16" height="22" rx="3" fill="#d9a860"/>`)) + P(150, maya, 1.1, 'happy', { arm: 'up' }) + bottle(300, 230, 1.5) },
        { en: ['Inside is a rolled paper in a [waterproof] bag.', 'The paper is a little damp, and the ink is [faded].'], zh: ['裡面有一卷紙，裝在防水袋裡。', '紙有一點潮，墨水也褪色了。'],
          art: () => roomBg({ wall: '#cfe6f0', floor: '#d9c08a', win: false }) + hot('waterproof', '防水的', T(200, 180, 2, `<rect x="-40" y="-30" width="80" height="60" rx="10" fill="#bfe6ff" opacity=".6" stroke="#69c3ff" stroke-width="3"/><rect x="-28" y="-16" width="56" height="34" fill="#f6e7c0"/>`)) + hot('faded', '褪色的', tx(200, 190, 'M a r i n', { s: 14, c: '#b8a98a' })) },
        { en: ['“That is Dr. Marin’s [handwriting],” says Captain Hai.', '“Everyone says it looks like a spider fell into the ink.”'], zh: ['「這是馬琳博士的字，」阿海船長說。', '「大家都說那像是一隻蜘蛛掉進墨水裡。」'],
          art: () => beachDay() + hot('handwriting', '筆跡', notebook(200, 160, 1.8, `<path d="M-40 -10 q10 -14 20 0 t20 0 t20 0 M-40 12 q10 -14 20 0 t20 0" stroke="#272241" stroke-width="2.5" fill="none"/>`, -2)) + P(80, hai, 1, 'happy', { arm: 'point' }) },
        { en: ['Victor holds the letter up to the sun to [decipher] the words.', '“Dolphin... reef... four of us... safe.” He grins. “They are alive!”'], zh: ['維克把信拿到陽光下，想辦法解讀上面的字。', '「海豚號……礁石……我們四個人……平安。」他笑了：「他們還活著！」'],
          art: () => beachDay() + sun(320, 40, .8) + hot('decipher', '解讀', T(200, 150, 2, `<rect x="-36" y="-30" width="72" height="56" fill="#f6e7c0"/><path d="M-26 -14 H26 M-26 0 H20 M-26 12 H10" stroke="#272241" stroke-width="3"/>`)) + P(80, victor, 1.1, 'joy', { arm: 'up' }) },
        { en: ['The letter says: “Our ship, the Dolphin, began to [drift] after the engine died.', 'We are four people, all safe. We need a tow. Please do not look for us in the dark.”'], zh: ['信上寫著：「我們的船海豚號在引擎壞掉以後開始漂流。', '我們有四個人，都平安。我們需要有人拖船。請不要在天黑時找我們。」'],
          art: () => seaDay({ y: 130 }) + hot('drift', '漂流', ship(220, 200, .9, '#3aa8f0') + `<path d="M120 220 H320" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>`) + tx(70, 90, '?', { s: 50, c: '#fff' }) },
        { en: ['Another [fragment] of the letter is stuck to the bottle’s neck.', '“The turtle nests at the [lagoon] hatch tonight. Bright lights will confuse the babies. Please keep every light off after sunset.”'], zh: ['信的另一小片黏在瓶口上。', '「潟湖的海龜巢今晚就會孵化。強光會讓小海龜迷路，請在日落後把所有的燈都關掉。」'],
          art: () => beachDay() + hot('fragment', '碎片', T(130, 190, 1.2, `<path d="M-20 -14 L20 -18 L24 10 L-18 14Z" fill="#f6e7c0" stroke="#b8a98a" stroke-width="2"/>`)) + hot('lagoon', '潟湖', `<ellipse cx="290" cy="215" rx="70" ry="26" fill="#6ab0c8"/>`) + T(290, 205, .8, `<ellipse rx="10" ry="6" fill="#f6ecd2"/><ellipse cx="22" rx="8" ry="5" fill="#f6ecd2"/>`) },
        { en: ['Captain Hai reads the last line. “We have water for three days. We [ration] our food, so we can last.”', '“Good,” says Dad. “That gives us time.”'], zh: ['阿海船長唸出最後一行：「我們的水夠喝三天，食物也要省著吃，才撐得久。」', '「很好，」爸爸說，「這樣我們有時間。」'],
          art: () => beachDay() + hot('ration', '配給', T(130, 200, 1.4, `<rect x="-30" y="-24" width="60" height="24" fill="#c98b4e"/><circle cx="0" cy="-12" r="6" fill="#ffd23f"/>`)) + P(240, dad, 1.1, 'happy', { arm: 'point' }) + P(320, hai, 1, 'happy') },
        { en: ['“The Dolphin must be north-east, near the reef,” says Victor, tapping the chart.', '“But we cannot reach it before dark. It is too dangerous.”'], zh: ['「海豚號一定在東北方，靠近礁石那邊，」維克敲著海圖說。', '「可是我們天黑以前到不了，太危險了。」'],
          art: () => cabinBg() + mapCard(200, 150, 1.8, [120, 40]) + P(80, victor, 1, 'worried', { arm: 'point' }) + P(330, hai, 1, 'worried') },
        { en: ['So they decide to stay on the island tonight and make a [shelter] under the pines.', 'Lily puts the flashlight in her bag. “Lights off,” she whispers. “For the turtles.”'], zh: ['於是他們決定今晚留在島上，在松樹下搭一個遮風擋雨的地方。', '莉莉把手電筒收進背包：「燈要關掉，」她小聲說，「為了小海龜。」'],
          art: () => sandBeach() + hot('shelter', '遮蔽處', tentS(130, 250, 1.3)) + tentS(250, 250, 1, '#3aa8f0') + P(330, lily, 1, 'happy', { arm: 'hold' }) + B(200, 268, .6, 'happy') }
      ],
      quiz: [
        { type: 'txt', q: 'What seals the bottle?', z: '什麼把瓶子封起來？', opts: [['a cork', '一個軟木塞', true], ['a sock', '一隻襪子'], ['a stone', '一顆石頭']] },
        { type: 'txt', q: 'What will hatch tonight?', z: '今晚什麼會孵化？', opts: [['sea turtle eggs', '海龜蛋', true], ['chicken eggs', '雞蛋'], ['dragon eggs', '龍蛋']] },
        { type: 'txt', q: 'Why must they keep all lights off?', z: '為什麼要把所有的燈都關掉？', opts: [['Bright lights confuse baby turtles.', '強光會讓小海龜迷路。', true], ['Lights are expensive.', '燈很貴。'], ['Boba is afraid of the dark.', '粉圓怕黑。']] }
      ]
    }
,
    {
      id: 'bs09', series: 'bq2', ep: 9, fit: 1, boba: 1, c: '#2c8f6a', age: '11 歲', unit: U2(9), zhT: '海龜的巢',
      words: ['moonlight', 'nest', 'flipper', 'hatchling', 'instinct', 'guide', 'predator', 'protect', 'crawl', 'shell'],
      pages: [
        { en: ['The Turtle Nest'], zh: ['海龜的巢'], art: () => sandBeach() + hatchling(150, 250, 1.6) + hatchling(220, 258, 1.6) + hatchling(290, 246, 1.6) },
        { en: ['After sunset, the island is dark and quiet. Every light is off.', 'Only the stars and the [moonlight] shine on the sand.'], zh: ['太陽下山以後，島上又暗又安靜，所有的燈都關了。', '只有星星和月光照在沙灘上。'],
          art: () => sandBeach() + hot('moonlight', '月光', `<path d="M70 66 L40 200 H110Z" fill="#fff4c2" opacity=".18"/>`) + P(120, lily, .9, 'happy') + P(200, maya, .9, 'happy') + P(280, victor, .9, 'happy') },
        { en: ['Captain Hai leads them to the lagoon beach. “Dr. Marin’s [nest] is here,” he whispers.', 'A small sign in the sand says: NEST 7. PLEASE DO NOT STEP.'], zh: ['阿海船長帶他們到潟湖邊的沙灘。「馬琳博士的海龜巢就在這裡，」他小聲說。', '沙地上的小牌子寫著：七號巢，請勿踩踏。'],
          art: () => sandBeach() + hot('nest', '巢', T(220, 240, 1.4, `<ellipse rx="30" ry="9" fill="#b8985a"/><rect x="-4" y="-34" width="8" height="34" fill="#7a5230"/><rect x="-22" y="-52" width="44" height="22" rx="3" fill="#fff"/>` + tx(0, -37, 'NEST 7', { s: 11 }))) + P(90, hai, 1, 'happy', { arm: 'point' }) },
        { en: ['Boba squeaks softly from its box on Lily’s lap. The sand begins to move!', 'A tiny [flipper] pokes out. Then another.'], zh: ['粉圓在莉莉腿上的盒子裡輕輕吱了一聲。沙子開始動了！', '一隻小小的鰭伸了出來，接著又一隻。'],
          art: () => sandBeach() + hot('flipper', '鰭狀肢', T(220, 240, 3, `<ellipse cx="0" cy="0" rx="14" ry="5" fill="#4a8a3a" transform="rotate(-30)"/>`)) + P(90, lily, 1, 'surprised') + B(150, 266, .7, 'surprised') },
        { en: ['One by one, baby turtles pop out of the sand. They are [hatchlings]!', 'Thirty, forty, fifty of them, each one no bigger than a cookie.'], zh: ['小海龜一隻接一隻從沙裡冒出來，是剛孵出來的小海龜！', '三十隻、四十隻、五十隻，每一隻都不比一片餅乾大。'],
          art: () => sandBeach() + hot('hatchling', '剛孵出的小海龜', R2(10).map(i => hatchling(70 + i * 30, 240 + (i % 3) * 12, 1.2)).join('')) },
        { en: ['“How do they know where to go?” Maya whispers.', '“[Instinct],” says Captain Hai. “They head for the brightest horizon. In nature, that is the moonlit sea.”'], zh: ['「牠們怎麼知道要去哪裡？」小雨小聲問。', '「靠本能，」阿海船長說，「牠們會朝最亮的地平線走。在大自然裡，那就是月光下的大海。」'],
          art: () => sandBeach() + hot('instinct', '本能', sparkle(330, 90, 1.5)) + hatchling(120, 244, 1.5) + hatchling(180, 250, 1.5) + P(300, maya, 1, 'happy') },
        { en: ['Then something clicks in Lily’s bag. A white beam shoots across the sand!', 'Boba has stepped on the flashlight switch. The hatchlings stop. Some turn toward the light, the wrong way.'], zh: ['這時莉莉的背包裡「喀」的一聲。一道白光射過沙灘！', '是粉圓踩到了手電筒的開關。小海龜都停住了，有些轉向那道光，走錯方向。'],
          art: () => sandBeach() + `<path d="M100 220 L330 150 L330 260Z" fill="#fff6b0" opacity=".5"/>` + hatchling(250, 242, 1.4) + hatchling(290, 252, 1.4) + B(90, 262, .8, 'surprised') + P(40, lily, .8, 'surprised') },
        { en: ['Lily switches it off at once. “Sorry, sorry!” she whispers.', '“Quick,” says Dad. “We must [guide] them with the dark.” Everyone holds up blankets to block the light from the camp.'], zh: ['莉莉馬上把燈關掉：「對不起、對不起！」她小聲說。', '「快，」爸爸說，「我們要用黑暗來引導牠們。」大家舉起毯子，擋住營地那邊的光。'],
          art: () => sandBeach() + hot('guide', '引導', R2(4).map(i => `<rect x="${60 + i * 70}" y="170" width="46" height="60" fill="${['#ef5a3c', '#3aa8f0', '#ffb43a', '#8a63d2'][i]}" opacity=".85"/>`).join('')) + hatchling(180, 252, 1.4) + hatchling(250, 258, 1.4) },
        { en: ['Gulls are [predators]. They circle above, hungry for a tiny snack.', 'The kids wave their arms and shout softly to [protect] the babies.'], zh: ['海鷗是捕食者，牠們在空中盤旋，想吃小小的點心。', '孩子們揮動手臂、輕聲喊叫，保護小海龜。'],
          art: () => sandBeach() + hot('predator', '捕食者', bird(100, 70, 1.3) + bird(180, 50, 1.1) + bird(260, 80, 1.2)) + hot('protect', '保護', P(120, victor, 1, 'worried', { arm: 'up' })) + P(280, lily, 1, 'worried', { arm: 'up' }) + hatchling(200, 256, 1.5) },
        { en: ['One by one, the hatchlings [crawl] over the cool sand and slip into the first wave.', 'Their tiny [shells] shine like wet stones in the moonlight.'], zh: ['小海龜一隻接一隻爬過涼涼的沙子，滑進第一道浪裡。', '牠們小小的殼在月光下像濕濕的石頭一樣發亮。'],
          art: () => sandBeach() + hot('crawl', '爬行', R2(7).map(i => hatchling(60 + i * 36, 232 + (i % 2) * 8, 1.2)).join('')) + hot('shell', '殼', hatchling(330, 214, 1.6)) + `<path d="M0 205 Q100 190 200 205 T400 200" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>` },
        { en: ['The very last hatchling splashes into the sea. Everyone cheers quietly.', 'Then Captain Hai frowns. At the edge of the lagoon, something orange is tangled in the rocks. “That is not seaweed.”'], zh: ['最後一隻小海龜也啪地跳進海裡，大家小小聲地歡呼。', '這時阿海船長皺起眉頭。潟湖邊的岩石上，纏著一團橘色的東西。「那不是海草。」'],
          art: () => sandBeach() + hot('net', '網', netS(250, 240, 1.5).replace(/#d9c08a/g, '#ff8a3a').replace(/#a8884a/g, '#e06a1a')) + P(90, hai, 1.1, 'worried', { arm: 'point' }) + P(170, lily, .9, 'surprised') }
      ],
      quiz: [
        { type: 'txt', q: 'How do hatchlings find the sea?', z: '小海龜怎麼找到海？', opts: [['They go toward the brightest horizon.', '牠們朝最亮的地平線走。', true], ['They ask a seagull.', '牠們問海鷗。'], ['They read a map.', '牠們看地圖。']] },
        { type: 'txt', q: 'What went wrong in the middle?', z: '中間出了什麼狀況？', opts: [['Boba stepped on the flashlight.', '粉圓踩到手電筒。', true], ['It started to snow.', '下雪了。'], ['The turtles fell asleep.', '小海龜睡著了。']] },
        { type: 'txt', q: 'What did Captain Hai find at the end?', z: '最後阿海船長發現什麼？', opts: [['an orange net in the rocks', '岩石上的橘色魚網', true], ['a golden crown', '一頂金色皇冠'], ['a cake', '一個蛋糕']] }
      ]
    },
    {
      id: 'bs10', series: 'bq2', ep: 10, fit: 1, boba: 1, c: '#e0603a', age: '11 歲', unit: U2(10), zhT: '潮間帶',
      words: ['ebb', 'shallow', 'starfish', 'cling', 'anemone', 'barnacle', 'seaweed', 'creature', 'marker', 'schedule'],
      pages: [
        { en: ['The Tide Pools'], zh: ['潮間帶'], art: () => beachDay() + `<ellipse cx="200" cy="230" rx="90" ry="22" fill="#6ab0c8"/>` + T(180, 232, 1.2, `<path d="M0 -10 L4 -2 L12 -2 L6 3 L8 11 L0 6 L-8 11 L-6 3 L-12 -2 L-4 -2Z" fill="#ff8a3a"/>`) },
        { en: ['At sunrise, the sea has pulled far back from the beach.', '“The tide is at its [ebb],” says Captain Hai. “It is the best time to explore the rocks.”'], zh: ['太陽升起的時候，海水退得離沙灘好遠。', '「現在是退潮，」阿海船長說，「是探索岩石的最好時間。」'],
          art: () => beachDay() + hot('ebb', '退潮', `<path d="M60 150 q20 -10 40 0 t40 0" stroke="#fff" stroke-width="4" fill="none"/><path d="M300 180 l-30 0 m10 -8 l-10 8 l10 8" stroke="#272241" stroke-width="3" fill="none"/>`) + P(130, hai, 1.1, 'happy', { arm: 'point' }) + P(250, maya, 1, 'joy') },
        { en: ['Between the rocks are little pools of [shallow] water, warm from the sun.', 'Each pool is like a tiny world, full of life.'], zh: ['岩石之間有一個個淺淺的水窪，被太陽曬得暖暖的。', '每個水窪都像一個小小的世界，裡面住滿了生物。'],
          art: () => beachDay() + hot('shallow', '淺的', R2(3).map(i => `<ellipse cx="${100 + i * 100}" cy="${230 + (i % 2) * 10}" rx="46" ry="14" fill="#6ab0c8"/>`).join('')) + T(60, 220, 1, `<path d="M-30 0 L-10 -30 L20 -20 L40 0Z" fill="#6b5a4a"/>`) + B(300, 262, .7, 'happy') },
        { en: ['Maya finds a [starfish], orange with five arms.', '“Do not pull it,” says Captain Hai. “It will [cling] tight to the rock, and pulling could hurt it.”'], zh: ['小雨發現一隻海星，橘色的，有五隻手臂。', '「不要拉牠，」阿海船長說，「牠會緊緊黏在石頭上，拉牠會讓牠受傷。」'],
          art: () => beachDay() + hot('starfish', '海星', T(200, 235, 3, `<path d="M0 -10 L4 -2 L12 -2 L6 3 L8 11 L0 6 L-8 11 L-6 3 L-12 -2 L-4 -2Z" fill="#ff8a3a"/>`)) + hot('cling', '緊黏', `<ellipse cx="200" cy="248" rx="70" ry="10" fill="#6b5a4a"/>`) + P(80, maya, 1, 'joy', { arm: 'point' }) + P(330, hai, 1, 'happy') },
        { en: ['In the next pool, a pink [anemone] waves its soft arms like a flower.', '“Look, but do not touch,” Lily reads from a sign someone left. “Some of them sting.”'], zh: ['下一個水窪裡，一朵粉紅色的海葵像花一樣揮著軟軟的觸手。', '「可以看，不要摸，」莉莉讀著別人留下的牌子，「有些會刺人。」'],
          art: () => beachDay() + hot('anemone', '海葵', T(200, 245, 2.4, `${R2(9).map(i => `<path d="M${-16 + i * 4} 0 q${(i - 4) * 3} -26 ${(i - 4) * 5} -36" stroke="#ff8fb1" stroke-width="5" stroke-linecap="round" fill="none"/>`).join('')}<ellipse rx="22" ry="8" fill="#e0608a"/>`)) + P(80, lily, 1, 'happy', { arm: 'hold' }) },
        { en: ['White [barnacles] cover the rocks like tiny volcanoes.', 'Green [seaweed] floats in the water, and a small crab hides under it.'], zh: ['白色的藤壺像一座座小火山一樣布滿岩石。', '綠色的海草漂在水裡，一隻小螃蟹躲在底下。'],
          art: () => beachDay() + hot('barnacle', '藤壺', R2(8).map(i => `<path d="M${60 + i * 32} 262 l8 -16 l8 16Z" fill="#f4f1e8"/>`).join('')) + hot('seaweed', '海草', `<path d="M300 240 q-10 -30 0 -50 q10 -20 0 -40 M320 240 q10 -26 0 -44" stroke="#3a8a5a" stroke-width="7" fill="none"/>`) + T(150, 232, .8, crab('happy')) },
        { en: ['“Every [creature] here must survive two worlds,” says Maya.', '“Under water when the tide is high, and in hot sun and air when it is low.”'], zh: ['「這裡的每一種生物都要適應兩個世界，」小雨說。', '「漲潮時在水裡，退潮時就在又熱又乾的太陽和空氣裡。」'],
          art: () => beachDay() + hot('creature', '生物', T(120, 235, 1.2, crab('happy')) + T(260, 240, 2, `<path d="M0 -10 L4 -2 L12 -2 L6 3 L8 11 L0 6 L-8 11 L-6 3 L-12 -2 L-4 -2Z" fill="#ff8a3a"/>`)) + P(330, maya, 1, 'happy', { arm: 'up' }) },
        { en: ['Victor calls from the far rocks. “Come and see! A [marker]!”', 'A wooden stick stands in the sand with a yellow tag: M-14, MARIN LAB.'], zh: ['維克在遠遠的岩石那邊喊：「快來看！有個標記！」', '一根木棍插在沙地上，掛著黃色的牌子：M-14，馬琳實驗室。'],
          art: () => beachDay() + hot('marker', '標記', T(240, 245, 1.6, `<rect x="-4" y="-50" width="8" height="50" fill="#7a5230"/><rect x="-20" y="-60" width="40" height="22" rx="3" fill="#ffd23f"/>` + tx(0, -44, 'M-14', { s: 11 }))) + P(100, victor, 1.1, 'joy', { arm: 'point' }) },
        { en: ['More markers lead away along the rocks, each one with an arrow pointing toward the far reef.', '“Dr. Marin left us a trail,” says Lily. “She wanted us to follow it.”'], zh: ['更多的標記沿著岩石一路往前，每一個都有箭頭指向遠處的礁石。', '「馬琳博士留了一條路給我們，」莉莉說，「她希望我們跟著走。」'],
          art: () => beachDay() + R2(4).map(i => T(70 + i * 90, 250 - i * 8, .9, `<rect x="-3" y="-34" width="6" height="34" fill="#7a5230"/><rect x="-14" y="-42" width="28" height="14" rx="2" fill="#ffd23f"/><path d="M-6 -35 H8 l-4 -4 m4 4 l-4 4" stroke="#272241" stroke-width="2" fill="none"/>`)).join('') },
        { en: ['Captain Hai checks his tide [schedule]. “High tide in two hours. We must go before the rocks are covered.”', 'Dad nods. “Five more minutes, everyone.”'], zh: ['阿海船長看看他的潮汐時間表：「兩個小時後漲潮。我們要在岩石被淹沒前離開。」', '爸爸點點頭：「大家再五分鐘。」'],
          art: () => beachDay() + hot('schedule', '時間表', T(200, 170, 1.6, `<rect x="-40" y="-40" width="80" height="60" rx="6" fill="#fff" stroke="#555b70" stroke-width="3"/><path d="M-28 -24 H28 M-28 -10 H28 M-28 4 H10" stroke="#555b70" stroke-width="3"/>`)) + P(80, hai, 1.1, 'happy', { arm: 'hold' }) + P(320, dad, 1, 'happy') },
        { en: ['At the last marker, Boba squeaks and points its nose at the shallows.', 'A big orange net lies in the water, and a green flipper is sticking out of it. It moves!'], zh: ['在最後一個標記那裡，粉圓吱吱叫，鼻子指向淺水處。', '水裡躺著一張很大的橘色魚網，一隻綠色的鰭從網裡伸出來。它在動！'],
          art: () => beachDay() + netS(240, 240, 1.8).replace(/#d9c08a/g, '#ff8a3a').replace(/#a8884a/g, '#e06a1a') + T(240, 238, 1, `<ellipse cx="30" cy="-6" rx="14" ry="5" fill="#4a8a3a" transform="rotate(-20)"/>`) + B(110, 264, .9, 'surprised') + bang(320, 80, .8) }
      ],
      quiz: [
        { type: 'txt', q: 'What does “ebb” mean here?', z: '這裡的「ebb」是什麼意思？', opts: [['the tide going out', '退潮', true], ['a big storm', '大風暴'], ['a song', '一首歌']] },
        { type: 'txt', q: 'What did Victor find in the sand?', z: '維克在沙地上發現什麼？', opts: [['a yellow marker with an arrow', '帶箭頭的黃色標記', true], ['a toy car', '一輛玩具車'], ['a pirate hat', '一頂海盜帽']] },
        { type: 'txt', q: 'What did Boba find in the shallow water?', z: '粉圓在淺水裡發現什麼？', opts: [['a net with a flipper in it', '一張網，裡面有一隻鰭', true], ['a lost sandal', '一隻拖鞋'], ['a rainbow fish', '彩虹魚']] }
      ]
    },
    {
      id: 'bs11', series: 'bq2', ep: 11, fit: 1, boba: 1, c: '#ff8a3a', age: '11 歲', unit: U2(11), zhT: '幽靈漁網',
      words: ['entangle', 'drag', 'pollution', 'plastic', 'struggle', 'thread', 'loose', 'release', 'recycle', 'volunteer'],
      pages: [
        { en: ['The Ghost Net'], zh: ['幽靈漁網'], art: () => seaDay({ y: 130 }) + netS(200, 235, 2.2).replace(/#d9c08a/g, '#ff8a3a').replace(/#a8884a/g, '#e06a1a') + turtle(200, 232, 1, 'worried') },
        { en: ['A big green turtle is [entangled|entangle] in the orange net.', '“A ghost net,” says Captain Hai. “A net lost at sea can [drag] along the bottom for years and trap animals.”'], zh: ['一隻很大的綠海龜被纏在橘色的網裡。', '「這是幽靈漁網，」阿海船長說，「一張丟在海上的網，可以在海底被拖著走好多年，困住游過的動物。」'],
          art: () => beachDay() + hot('entangle', '纏住', netS(200, 240, 2.2).replace(/#d9c08a/g, '#ff8a3a').replace(/#a8884a/g, '#e06a1a')) + hot('drag', '拖著走', turtle(200, 236, 1.1, 'worried')) + P(60, hai, 1, 'worried', { arm: 'point' }) },
        { en: ['“The net is made of [plastic], and plastic never rots,” Maya says.', '“It is a kind of ocean [pollution]. People throw away a lot of things that end up in the sea.”'], zh: ['「這張網是塑膠做的，塑膠不會腐爛，」小雨說。', '「這是一種海洋污染。人們丟掉很多東西，最後都會跑到海裡。」'],
          art: () => beachDay() + hot('plastic', '塑膠', bottle(120, 240, 1.4, '#9fd0ee') + T(170, 245, 1, `<rect x="-14" y="-24" width="28" height="24" rx="4" fill="#ef5a3c"/>`)) + hot('pollution', '污染', `<path d="M240 200 q20 -20 40 0 t40 0" stroke="#8a7a62" stroke-width="6" fill="none"/>`) + P(340, maya, 1, 'worried', { arm: 'point' }) },
        { en: ['The turtle starts to [struggle]. The net squeezes tighter around its flipper.', '“Shh, easy, friend,” Lily whispers. “We are here to help.”'], zh: ['海龜開始掙扎，網子把牠的鰭勒得更緊。', '「噓，別怕，朋友，」莉莉小聲說，「我們是來幫忙的。」'],
          art: () => beachDay() + turtle(200, 238, 1.4, 'scared') + hot('struggle', '掙扎', bang(300, 130, .9)) + P(80, lily, 1.1, 'worried', { arm: 'hold' }) },
        { en: ['Dad and Captain Hai cut the thick ropes with safe cutters.', 'Maya and Victor wet a towel and gently cover the turtle’s eyes to keep it calm.'], zh: ['爸爸和阿海船長用安全剪刀剪開粗粗的繩子。', '小雨和維克把毛巾弄濕，輕輕蓋住海龜的眼睛，讓牠冷靜。'],
          art: () => beachDay() + turtle(200, 240, 1.3, 'worried') + P(70, dad, 1, 'happy', { arm: 'hold' }) + P(130, hai, 1, 'happy', { arm: 'hold' }) + P(330, maya, 1, 'happy', { arm: 'hold' }) },
        { en: ['But one fine [thread] is wound deep around the left flipper.', 'The gap is too narrow for grown-up fingers, and a pair of scissors might hurt the turtle.'], zh: ['可是有一條細細的線，深深纏在左邊的鰭上。', '那個縫太窄，大人的手指伸不進去，剪刀還可能會弄傷海龜。'],
          art: () => beachDay() + hot('thread', '細線', T(200, 238, 2.6, `<ellipse rx="26" ry="9" fill="#4a8a3a"/><path d="M-20 -4 q10 8 20 -4 t20 4" stroke="#ff8a3a" stroke-width="2" fill="none"/>`)) + P(80, dad, 1, 'worried', { arm: 'point' }) },
        { en: ['Boba squeaks and jumps up and down on Lily’s shoulder, pointing its nose at one spot.', '“There,” Lily says. “Boba found the end of the thread.”'], zh: ['粉圓吱吱叫，在莉莉的肩膀上跳上跳下，鼻子指著某一點。', '「在那裡，」莉莉說，「粉圓找到線頭了。」'],
          art: () => beachDay() + turtle(250, 240, 1.2, 'worried') + P(120, lily, 1.3, 'surprised', { arm: 'point' }) + B(140, 150, .5, 'surprised') },
        { en: ['With Boba’s help, Lily lifts the thread, and Maya snips it with tiny scissors.', 'The last knot comes [loose], and the turtle’s flipper is free!'], zh: ['在粉圓的幫忙下，莉莉把線挑起來，小雨用小剪刀剪斷。', '最後一個結鬆開了，海龜的鰭自由了！'],
          art: () => beachDay() + hot('loose', '鬆開的', turtle(220, 240, 1.4, 'joy')) + sparkle(300, 110, 1.4) + P(100, lily, 1.1, 'joy', { arm: 'up' }) + P(340, maya, .9, 'joy') },
        { en: ['They [release] the turtle at the water’s edge. It paddles away, strong and happy.', 'The old net goes to the harbor to be [recycled|recycle]. [Volunteers|volunteer] there turn old nets into rope.'], zh: ['他們在水邊放了海龜，牠有力又開心地划走了。', '舊網會帶回港口回收，那裡的志工會把舊漁網做成繩子。'],
          art: () => beachDay() + hot('release', '放生、釋放', turtle(300, 224, .9, 'joy')) + hot('recycle', '回收', T(110, 238, 1.2, `<path d="M-20 0 L0 -26 L20 0 M-12 6 L12 6" stroke="#2c8f6a" stroke-width="6" fill="none"/>`)) + hot('volunteer', '志工', P(60, victor, .9, 'happy')) + P(210, hai, 1, 'happy') },
        { en: ['On the turtle’s shell is a yellow tag: MARIN LAB.', 'It swims north-east, straight toward the reef. “Follow that turtle,” says Captain Hai. “It knows where the Dolphin is.”'], zh: ['海龜的殼上有一個黃色的牌子：馬琳實驗室。', '牠往東北方游，直直朝礁石去。「跟著那隻海龜，」阿海船長說，「牠知道海豚號在哪裡。」'],
          art: () => seaDay({ y: 130 }) + turtle(260, 215, 1, 'happy') + `<rect x="236" y="196" width="18" height="10" fill="#ffd23f"/>` + boatS(90, 232, 1.1) + P(180, hai, .6, 'happy', { arm: 'point' }).replace('translate(180 268)', 'translate(180 232)') }
      ],
      quiz: [
        { type: 'txt', q: 'What is a ghost net?', z: '什麼是幽靈漁網？', opts: [['a fishing net lost at sea', '丟失在海上的漁網', true], ['a net made of ghosts', '鬼做的網'], ['a tennis net', '網球網']] },
        { type: 'txt', q: 'Who found the end of the thread?', z: '誰找到線頭？', opts: [['Boba', '粉圓', true], ['the turtle', '海龜'], ['a seagull', '一隻海鷗']] },
        { type: 'txt', q: 'What will they do with the old net?', z: '他們要怎麼處理舊網？', opts: [['recycle it at the harbor', '帶回港口回收', true], ['wear it as a hat', '當帽子戴'], ['throw it back', '丟回海裡']] }
      ]
    }
,
    {
      id: 'bs12', series: 'bq2', ep: 12, fit: 1, boba: 1, c: '#3a78b8', age: '11 歲', unit: U2(12), zhT: '沉船的線索',
      words: ['wreck', 'rusty', 'snorkel', 'goggles', 'depth', 'cabin', 'chest', 'heirloom', 'sketch', 'faint'],
      pages: [
        { en: ['Clues From an Old Wreck'], zh: ['沉船的線索'], art: () => seaDay({ y: 120 }) + `<rect y="150" width="400" height="130" fill="#3a8ab8" opacity=".6"/>` + wreckS(200, 250, 1.5) },
        { en: ['They follow the turtle north-east. The water turns clear and green.', 'Captain Hai slows the engine. “Look down,” he says.'], zh: ['他們跟著海龜往東北走，海水變得又清又綠。', '阿海船長把引擎放慢：「往下看。」'],
          art: () => seaDay({ y: 120 }) + boatS(200, 190, 1.2) + `<rect y="195" width="400" height="85" fill="#3a8ab8" opacity=".6"/>` + wreckS(270, 262, .8) + P(70, hai, .5, 'happy', { arm: 'point' }).replace('translate(70 268)', 'translate(70 190)') },
        { en: ['Under the boat lies a dark shape: an old [wreck], covered with seaweed.', '“That is the Sea Sparrow,” says Captain Hai. “She sank forty years ago.”'], zh: ['船的下面有一個黑黑的影子：一艘老沉船，上面長滿海草。', '「那是海雀號，」阿海船長說，「四十年前沉的。」'],
          art: () => `<rect width="400" height="280" fill="#3a8ab8"/>` + hot('wreck', '沉船', wreckS(200, 240, 2)) + tx(200, 50, 'SEA SPARROW', { s: 22, c: '#fff' }) },
        { en: ['Victor gasps. “The Sea Sparrow! That is the name in Grandpa’s old notebook.', 'It was my great-grandfather’s boat!”'], zh: ['維克倒抽一口氣：「海雀號！那是爺爺舊筆記本裡的名字。', '那是我曾祖父的船！」'],
          art: () => deckBg() + P(120, victor, 1.3, 'surprised', { arm: 'up' }) + hot('logbook', '日誌', notebook(300, 190, 1.2, tx(0, 4, 'SEA SPARROW', { s: 9, c: '#7a4a25' }), 6)) },
        { en: ['The water is only three meters deep here. Dad ties a safety rope to Victor and Maya.', 'They put on life jackets, [goggles], and a [snorkel]. Dad stays right beside them.'], zh: ['這裡的水只有三公尺深。爸爸把安全繩綁在維克和小雨身上。', '他們穿上救生衣，戴上蛙鏡和呼吸管，爸爸就在他們旁邊。'],
          art: () => deckBg() + hot('goggles', '蛙鏡', T(110, 150, 1.4, `<circle cx="-12" r="12" fill="#9fd0ee" stroke="#272241" stroke-width="4"/><circle cx="12" r="12" fill="#9fd0ee" stroke="#272241" stroke-width="4"/>`)) + hot('snorkel', '呼吸管', T(290, 180, 1.4, `<path d="M0 0 V-40 q0 -10 10 -10" stroke="#ef5a3c" stroke-width="7" fill="none"/>`)) + P(200, dad, 1, 'happy', { arm: 'hold' }) },
        { en: ['Below the surface, light dances on the sand. The [depth] is just right for beginners.', 'The wreck is [rusty] and soft with seaweed, and small fish swim in and out of the windows.'], zh: ['水面下，光在沙地上跳舞。這個深度對初學者剛剛好。', '沉船生了鏽，又被海草包得軟軟的，小魚在窗戶裡游進游出。'],
          art: () => `<rect width="400" height="280" fill="#3a8ab8"/>` + `<path d="M0 0 L60 280 M120 0 L140 280 M260 0 L240 280" stroke="#fff" opacity=".15" stroke-width="30"/>` + hot('rusty', '生鏽的', wreckS(210, 240, 1.7)) + hot('depth', '深度', tx(340, 60, '3 m', { s: 26, c: '#fff' })) + smallFish(90, 160, 1.4) },
        { en: ['In the old [cabin], Victor finds a wooden [chest] stuck in the mud.', 'Dad pulls it free, and everyone swims back to the boat, careful and slow.'], zh: ['在老舊的船艙裡，維克發現一個卡在泥巴裡的木箱。', '爸爸把它拉出來，大家小心又慢慢地游回船上。'],
          art: () => `<rect width="400" height="280" fill="#3a8ab8"/>` + hot('cabin', '船艙', `<rect x="40" y="60" width="200" height="160" fill="#6b5a4a" opacity=".8"/><rect x="60" y="80" width="40" height="40" fill="#9fd0ee" opacity=".5"/>`) + hot('chest', '木箱', T(150, 220, 1.6, `<rect x="-30" y="-30" width="60" height="30" rx="4" fill="#a8693a"/><path d="M-30 -18 H30" stroke="#ffd23f" stroke-width="4"/><rect x="-5" y="-22" width="10" height="10" fill="#ffd23f"/>`)) + P(320, victor, .8, 'joy', { arm: 'hold' }).replace('translate(320 268)', 'translate(320 200)') },
        { en: ['On deck, they open the chest. Inside, wrapped in oilcloth, is a [sketch] of the reef.', 'The ink is [faint], but they can see arrows, circles, and the words DEAD WATER.'], zh: ['在甲板上，他們打開木箱。裡面用油布包著一張礁石的素描圖。', '墨水很淡，可是還看得到箭頭、圓圈，還有「死水」兩個字。'],
          art: () => deckBg() + hot('sketch', '素描、草圖', mapCard(200, 160, 1.8, [110, 40])) + hot('faint', '淡淡的', tx(260, 120, 'DEAD WATER', { s: 13, c: '#b8a98a' })) + P(60, victor, 1, 'happy', { arm: 'point' }) + P(340, hai, 1, 'surprised') },
        { en: ['“This is an [heirloom],” Victor says quietly. “A secret of my family.”', 'Captain Hai laughs. “Your great-grandfather was the best sailor in the harbor.”'], zh: ['「這是傳家寶，」維克輕輕地說，「是我們家的祕密。」', '阿海船長笑了：「你曾祖父是港口裡最厲害的水手。」'],
          art: () => deckBg() + hot('heirloom', '傳家寶', T(200, 200, 1.6, `<rect x="-30" y="-30" width="60" height="30" rx="4" fill="#a8693a"/><path d="M-30 -18 H30" stroke="#ffd23f" stroke-width="4"/>`)) + heart(150, 100, 1) + P(70, victor, 1, 'joy') + P(330, hai, 1, 'happy') },
        { en: ['Captain Hai points to the circle on the sketch. “Dead water. Currents go around and around there, and any drifting boat gets stuck.”', 'It is right where the Dolphin was drifting. The sun is setting, and time is running out.'], zh: ['阿海船長指著圖上的圓圈：「死水。那裡的水流一直繞圈，漂流的船都會被困住。」', '那正是海豚號漂流的地方。太陽快下山了，時間不多了。'],
          art: () => seaDay({ y: 120 }) + `<rect width="400" height="280" fill="#ff8a3a" opacity=".18"/>` + `<circle cx="280" cy="210" r="50" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>` + ship(280, 200, .5, '#3aa8f0') + sun(70, 90, .8) + P(110, hai, 1, 'worried', { arm: 'point' }) }
      ],
      quiz: [
        { type: 'txt', q: 'What was the name of the wreck?', z: '沉船叫什麼名字？', opts: [['Sea Sparrow', '海雀號', true], ['Dolphin', '海豚號'], ['Little Wave', '小浪花號']] },
        { type: 'txt', q: 'What did they find in the chest?', z: '他們在木箱裡找到什麼？', opts: [['a sketch of the reef', '礁石的素描圖', true], ['gold coins', '金幣'], ['a sandwich', '三明治']] },
        { type: 'txt', q: 'What is “dead water”?', z: '什麼是「死水」？', opts: [['a place where currents go around and around', '水流一直繞圈的地方', true], ['water with no fish', '沒有魚的水'], ['very cold water', '很冷的水']] }
      ]
    },
    {
      id: 'bs13', series: 'bq2', ep: 13, fit: 1, boba: 1, c: '#555b70', age: '11 歲', unit: U2(13), zhT: '海底電纜',
      words: ['cable', 'sensor', 'seabed', 'network', 'monitor', 'sever', 'fault', 'expose', 'bury', 'connection'],
      pages: [
        { en: ['The Cable Under the Sea'], zh: ['海底電纜'], art: () => seaDay({ y: 130 }) + hot('buoy', '浮標', buoyS(200, 200, 2).replace('#ef3b2d', '#ffd23f')) },
        { en: ['Near the reef, a yellow buoy floats by itself. It has a small solar panel on top.', 'A red light blinks on its side, again and again.'], zh: ['礁石附近，有一個黃色的浮標孤零零地漂著，上面有一小片太陽能板。', '它的側面有一盞紅燈，一直閃個不停。'],
          art: () => seaDay({ y: 130 }) + buoyS(210, 215, 1.8).replace('#ef3b2d', '#ffd23f') + `<rect x="188" y="130" width="44" height="14" fill="#3a4258"/><circle cx="224" cy="215" r="5" fill="#ef3b2d"/>` + boatS(70, 228, .8) },
        { en: ['“It is one of Dr. Marin’s research buoys,” says Captain Hai.', 'Maya reads a screen on its side: SENSOR ERROR. NO [CONNECTION].'], zh: ['「這是馬琳博士的研究浮標，」阿海船長說。', '小雨看著浮標側面的螢幕：感測器錯誤，沒有連線。'],
          art: () => cabinBg() + hot('connection', '連線', T(200, 150, 2.2, `<rect x="-50" y="-34" width="100" height="68" rx="8" fill="#272241"/>` + tx(0, -6, 'SENSOR ERROR', { s: 11, c: '#ff6a5a' }) + tx(0, 14, 'NO LINK', { s: 11, c: '#ff6a5a' }))) + P(70, maya, 1, 'worried', { arm: 'point' }) },
        { en: ['“Sensors on the [seabed] measure the water,” she explains.', '“They send data up a [cable] to the buoy, and the buoy sends it to a satellite.”'], zh: ['「海底的感測器會測水的狀況，」她解釋。', '「它們用電纜把資料送上浮標，浮標再把資料傳給衛星。」'],
          art: () => seaDay({ y: 110 }) + `<rect y="150" width="400" height="130" fill="#3a8ab8" opacity=".7"/>` + `<path d="M200 130 V260" stroke="#272241" stroke-width="5"/>` + hot('cable', '電纜', `<path d="M200 130 Q220 200 200 260" stroke="#272241" stroke-width="5" fill="none"/>`) + hot('seabed', '海床', `<path d="M0 270 Q100 250 200 262 T400 258 V280 H0Z" fill="#b8985a"/>`) + hot('sensor', '感測器', T(200, 262, 1, `<rect x="-14" y="-18" width="28" height="18" rx="4" fill="#ffd23f"/><circle cy="-10" r="5" fill="#272241"/>`)) + buoyS(200, 150, 1, false) },
        { en: ['“But the solar storm hurt the satellite link,” says Victor. “And look at the cable.”', 'Dad lifts it with a boat hook. One end is [severed|sever], cut clean through.'], zh: ['「可是太陽風暴弄壞了衛星連線，」維克說，「還有，你們看這條電纜。」', '爸爸用船鉤把它鉤上來。有一端被切斷了，斷得很乾淨。'],
          art: () => deckBg() + hot('sever', '切斷', T(200, 190, 2, `<path d="M-60 0 Q-30 -20 -4 0 M4 0 Q30 20 60 0" stroke="#272241" stroke-width="6" fill="none"/>` + `<path d="M-4 -6 l-6 -6 M4 6 l6 6" stroke="#ef5a3c" stroke-width="3"/>`)) + P(70, dad, 1, 'worried', { arm: 'hold' }) + P(330, victor, 1, 'worried', { arm: 'point' }) },
        { en: ['“The sand that should [bury] the cable is gone,” says Captain Hai.', '“Now it is [exposed|expose]. The ghost net dragged across it and pulled it apart.”'], zh: ['「本來該把電纜蓋住的沙子不見了，」阿海船長說。', '「現在它露出來了。幽靈漁網從上面拖過去，把它扯斷了。」'],
          art: () => `<rect width="400" height="280" fill="#3a8ab8"/>` + hot('bury', '埋住', `<path d="M0 240 Q100 220 200 238 T400 232 V280 H0Z" fill="#b8985a"/>`) + hot('expose', '露出', `<path d="M60 236 H340" stroke="#272241" stroke-width="6"/>`) + netS(150, 236, 1.5).replace(/#d9c08a/g, '#ff8a3a') },
        { en: ['Maya finds a red [fault] light and a small switch inside the buoy.', '“If I turn off the broken part, the rest of the [network] might work,” she says.'], zh: ['小雨在浮標裡找到一個紅色的故障燈和一個小開關。', '「如果我把壞掉的部分關掉，剩下的網路也許還能用，」她說。'],
          art: () => cabinBg() + hot('fault', '故障', T(130, 150, 2, `<circle r="16" fill="#ef3b2d"/>` + tx(0, 40, 'FAULT', { s: 12 }))) + hot('network', '網路', T(290, 150, 1.6, `<circle cx="-30" cy="-20" r="8" fill="#3aa8f0"/><circle cx="30" cy="-20" r="8" fill="#3aa8f0"/><circle cy="24" r="8" fill="#3aa8f0"/><path d="M-30 -20 L30 -20 L0 24Z" stroke="#555b70" stroke-width="3" fill="none"/>`)) + P(210, maya, 1, 'happy', { arm: 'point' }) },
        { en: ['“Wait,” says Dad. “Let me check there is no live wire first.”', 'Safety first. Dad switches the power off, and then Maya flips the switch.'], zh: ['「等一下，」爸爸說，「我先確認有沒有帶電的電線。」', '安全第一。爸爸先把電源關掉，小雨才去撥那個開關。'],
          art: () => cabinBg() + P(110, dad, 1.2, 'happy', { arm: 'hold' }) + P(250, maya, 1, 'worried') + sparkle(330, 90, 1) },
        { en: ['The red light turns yellow, then green. Beep, beep, beep!', 'The little screen fills with numbers: the water temperature, the waves, and the Dolphin’s position.'], zh: ['紅燈變成黃燈，再變成綠燈。嗶、嗶、嗶！', '小螢幕上跳出很多數字：水溫、浪高，還有海豚號的位置。'],
          art: () => cabinBg() + T(200, 150, 2.4, `<rect x="-50" y="-34" width="100" height="68" rx="8" fill="#101530"/>` + tx(0, -10, '24.1 N 121.9 E', { s: 10, c: '#7cf0c8' }) + tx(0, 8, 'TEMP 26.4', { s: 10, c: '#7cf0c8' }) + tx(0, 24, 'DOLPHIN', { s: 10, c: '#ffd23f' })) + P(70, maya, 1, 'joy', { arm: 'up' }) + P(330, victor, 1, 'joy', { arm: 'up' }) },
        { en: ['Victor plots the numbers on the chart. His finger stops inside the circle that says DEAD WATER.', '“The Dolphin is moving toward the center,” he says. “And the wind is rising.”'], zh: ['維克把數字標在海圖上。他的手指停在寫著「死水」的圓圈裡。', '「海豚號正在往中心漂，」他說，「而且風越來越大了。」'],
          art: () => cabinBg() + mapCard(200, 150, 1.9, [120, 30]) + `<circle cx="248" cy="130" r="26" fill="none" stroke="#ef3b2d" stroke-width="3"/>` + P(70, victor, 1, 'worried', { arm: 'point' }) + P(340, hai, 1, 'worried') }
      ],
      quiz: [
        { type: 'txt', q: 'What does the cable carry?', z: '電纜傳送什麼？', opts: [['data from the sensors', '感測器的資料', true], ['water', '水'], ['pizza', '披薩']] },
        { type: 'txt', q: 'What cut the cable?', z: '什麼弄斷了電纜？', opts: [['a ghost net', '幽靈漁網', true], ['a shark', '鯊魚'], ['Boba', '粉圓']] },
        { type: 'txt', q: 'What did the buoy show at the end?', z: '最後浮標顯示什麼？', opts: [['the Dolphin’s position', '海豚號的位置', true], ['a movie', '一部電影'], ['tomorrow’s lunch', '明天的午餐']] }
      ]
    },
    {
      id: 'bs14', series: 'bq2', ep: 14, fit: 1, boba: 1, c: '#e0603a', age: '11 歲', unit: U2(14), zhT: '海豚號',
      words: ['hull', 'leak', 'pump', 'bucket', 'brace', 'overboard', 'flare', 'lifeboat', 'weary', 'relieved'],
      pages: [
        { en: ['The Drifting Ship'], zh: ['漂流的船'], art: () => seaDay({ y: 130 }) + `<rect width="400" height="280" fill="#ff8a3a" opacity=".2"/>` + ship(220, 215, 1, '#3aa8f0') + tx(220, 90, 'DOLPHIN', { s: 22, c: '#fff' }) },
        { en: ['At sunset, a white ship appears at the edge of the reef.', 'Its name is painted on the side: DOLPHIN. Four tiny people wave from the deck.'], zh: ['太陽下山的時候，礁石邊出現了一艘白色的船。', '船身上漆著名字：海豚號。甲板上有四個小小的人在揮手。'],
          art: () => seaDay({ y: 130 }) + `<rect width="400" height="280" fill="#ff8a3a" opacity=".2"/>` + ship(250, 215, 1, '#3aa8f0') + boatS(90, 232, .9) + T(250, 100, .4, `<circle r="6" fill="#272241"/>`) },
        { en: ['Dr. Marin shouts across the water: “Do not come too close! The reef!”', 'Captain Hai steers carefully. “Do not worry. I have known this reef for forty years.”'], zh: ['馬琳博士隔著水大喊：「不要靠太近！有礁石！」', '阿海船長小心地掌舵：「別擔心，這片礁石我認識四十年了。」'],
          art: () => deckBg() + P(300, marin, 1, 'worried', { arm: 'wave' }).replace('translate(300 268)', 'translate(300 200)') + P(100, hai, 1.1, 'happy', { arm: 'hold' }) },
        { en: ['They tie the two boats together with fat cushions in between.', 'The four people on the Dolphin look [weary]. Their eyes are red, and their hands are shaking.'], zh: ['他們用粗粗的緩衝墊把兩艘船綁在一起。', '海豚號上的四個人看起來好疲倦，眼睛是紅的，手也在發抖。'],
          art: () => deckBg() + hot('weary', '疲倦的', P(120, marin, 1.1, 'worried')) + P(220, victor, .9, 'happy') + P(300, lily, .9, 'happy') },
        { en: ['Dr. Marin hugs Captain Hai. “I knew you would come!”', 'Everyone is [relieved]. Lily gives out sandwiches, and Boba gets a seed from the sailors.'], zh: ['馬琳博士抱住阿海船長：「我就知道你會來！」', '大家都鬆了一口氣。莉莉分發三明治，水手們也給了粉圓一顆種子。'],
          art: () => deckBg() + hot('relieved', '鬆了一口氣的', heart(200, 100, 1.6)) + P(130, marin, 1.1, 'joy', { arm: 'up' }) + P(250, hai, 1.1, 'joy') + B(330, 266, .8, 'happy') },
        { en: ['“We scraped the reef,” says Dr. Marin. “The [hull] has a crack, and we have a [leak].', 'Water is coming in slowly, but it never stops.”'], zh: ['「我們擦到礁石了，」馬琳博士說，「船身有一道裂縫，在漏水。」', '「水慢慢進來，可是一直不停。」'],
          art: () => `<rect width="400" height="280" fill="#6b5a4a"/>` + hot('pump', '抽水機', T(300, 220, 1.4, `<rect x="-20" y="-40" width="40" height="40" rx="6" fill="#ef5a3c"/><path d="M0 -40 V-70 H20" stroke="#555b70" stroke-width="6" fill="none"/>`)) + hot('bucket', '水桶', T(130, 230, 1.3, `<path d="M-14 -24 H14 L10 0 H-10Z" fill="#3aa8f0"/>`)) + hot('brace', '頂住', P(210, victor, 1, 'worried', { arm: 'up' })) },
        { en: ['A wave hits the side. A bucket flies [overboard] and floats away.', '“Let it go,” says Dr. Marin. “A bucket can be replaced. People cannot.”'], zh: ['一個浪打在船側，水桶飛出船外，漂走了。', '「讓它去吧，」馬琳博士說，「水桶可以再買，人不行。」'],
          art: () => deckBg() + hot('overboard', '掉到船外', T(310, 160, 1.3, `<path d="M-14 -24 H14 L10 0 H-10Z" fill="#3aa8f0"/>`) + `<path d="M280 170 q20 -30 40 0" stroke="#fff" stroke-width="3" fill="none"/>`) + P(110, marin, 1.1, 'worried', { arm: 'point' }) },
        { en: ['“The [lifeboat] is too small for everyone,” says Captain Hai. “We stay together.”', 'Dr. Marin fires her last [flare]. A red star rises high into the dusk, so Mr. Rao’s lighthouse can see.'], zh: ['「救生艇太小，載不了所有人，」阿海船長說，「我們留在一起。」', '馬琳博士射出最後一支信號彈。一顆紅色的星星升到暮色的高空，讓饒管理員的燈塔看得到。'],
          art: () => seaDay({ y: 130 }) + `<rect width="400" height="280" fill="#271a4a" opacity=".5"/>` + hot('flare', '信號彈', `<path d="M240 200 Q250 120 260 60" stroke="#ff6a5a" stroke-width="4" fill="none"/><circle cx="260" cy="56" r="12" fill="#ff6a5a"/><circle cx="260" cy="56" r="26" fill="#ff6a5a" opacity=".25"/>`) + hot('lifeboat', '救生艇', T(110, 235, 1.2, `<path d="M-40 -14 H40 L28 6 H-28Z" fill="#ff9b3a"/>`)) + ship(280, 220, .6, '#3aa8f0') },
        { en: ['Night falls. Then Lily gasps. Where the waves touch the hull, the sea is glowing.', 'Pale blue light rolls along the water like a tide of stars. “The sea is on fire!” Maya whispers.'], zh: ['夜晚來了。這時莉莉倒抽一口氣。浪碰到船身的地方，海水在發光。', '淡淡的藍光像一波星星的潮水，沿著水面滾過去。「海著火了！」小雨小聲說。'],
          art: () => glowBg() + dotsGlow(30, 1) + `<path d="M0 200 Q100 190 200 205 T400 200" stroke="#7cf0f0" stroke-width="6" fill="none" opacity=".8"/>` + ship(250, 215, .8, '#3aa8f0') + B(100, 266, .8, 'surprised') + P(40, lily, .8, 'surprised') }
      ],
      quiz: [
        { type: 'txt', q: 'What was wrong with the Dolphin?', z: '海豚號怎麼了？', opts: [['It had a crack and a leak.', '它有裂縫，還在漏水。', true], ['It had no paint.', '它沒有油漆。'], ['It was too small.', '它太小了。']] },
        { type: 'txt', q: 'What did Dr. Marin fire into the sky?', z: '馬琳博士朝天空射了什麼？', opts: [['a flare', '信號彈', true], ['a balloon', '氣球'], ['a rocket for lunch', '午餐火箭']] },
        { type: 'txt', q: 'What did the kids see at night?', z: '孩子們晚上看到什麼？', opts: [['glowing blue light in the sea', '海裡發出藍色的光', true], ['snow', '雪'], ['a bus', '一輛公車']] }
      ]
    }
,
    {
      id: 'bs15', series: 'bq2', ep: 15, fit: 1, boba: 1, c: '#2a6ab0', age: '11 歲', unit: U2(15), zhT: '深海的光',
      words: ['plankton', 'microscopic', 'organism', 'chemical', 'luminous', 'shimmer', 'sparkle', 'disturb', 'trail', 'fascinate'],
      pages: [
        { en: ['The Glowing Sea'], zh: ['發光的海'], art: () => glowBg() + dotsGlow(40, 2) + `<path d="M0 190 Q100 175 200 192 T400 186" stroke="#7cf0f0" stroke-width="6" fill="none" opacity=".8"/>` },
        { en: ['“It is not fire,” says Dr. Marin with a smile. “It is [plankton].', 'Billions of tiny living things float in the sea.”'], zh: ['「那不是火，」馬琳博士笑著說，「是浮游生物。」', '「海裡漂著幾十億個很小很小的生命。」'],
          art: () => glowBg() + dotsGlow(30, 3) + hot('plankton', '浮游生物', T(300, 220, 2, `<circle r="10" fill="#7cf0f0" opacity=".8"/><path d="M-6 -6 L-16 -14 M6 -6 L16 -14 M0 10 V22" stroke="#7cf0f0" stroke-width="2"/>`)) + P(90, marin, 1, 'happy', { arm: 'point' }) },
        { en: ['“Each one is [microscopic]. You need a microscope to see it.', 'But a single [organism] glowing together with millions of others makes a whole sea shine.”'], zh: ['「每一個都小到要用顯微鏡才看得到。', '可是一個生物和幾百萬個一起發光，就能讓整片海亮起來。」'],
          art: () => glowBg() + hot('microscopic', '微小的', T(200, 190, 2.4, `<circle r="26" fill="#101530" stroke="#9fa4b5" stroke-width="5"/><circle r="8" fill="#7cf0f0"/>`)) + hot('organism', '生物', dotsGlow(12, 5)) + P(70, marin, .9, 'happy') },
        { en: ['Maya asks, “Why does it glow?”', '“A [chemical] reaction inside their bodies makes light,” says Dr. Marin. “The word for that is bioluminescence.”'], zh: ['小雨問：「為什麼會發光？」', '「牠們身體裡的化學反應會製造光，」馬琳博士說，「這種現象叫做生物發光。」'],
          art: () => glowBg() + hot('chemical', '化學的', T(200, 170, 1.8, `<path d="M-10 -30 H10 V-8 L26 22 H-26 L-10 -8Z" fill="#7cf0f0" opacity=".8" stroke="#fff" stroke-width="3"/>`)) + P(70, maya, 1, 'surprised', { arm: 'up' }) + P(330, marin, 1, 'happy') },
        { en: ['The plankton only glow when the water is [disturbed|disturb].', 'Lily trails her hand over the surface, and a [luminous] ribbon swirls behind her fingers.'], zh: ['浮游生物只有在水被攪動的時候才會發光。', '莉莉把手在水面上劃過去，手指後面拖出一條亮亮的光帶。'],
          art: () => glowBg() + hot('disturb', '攪動', dotsGlow(20, 4)) + hot('luminous', '發光的', `<path d="M60 220 Q140 190 220 220 T380 210" stroke="#7cf0f0" stroke-width="10" fill="none" opacity=".8"/>`) + P(80, lily, 1, 'joy', { arm: 'hold' }) },
        { en: ['Victor throws a pebble. Sparks of blue [sparkle] where it lands.', 'The ripples [shimmer] outward in rings, like a firework underwater.'], zh: ['維克丟了一顆小石頭。落水的地方閃出藍色的火花。', '漣漪一圈圈往外閃動，像水底的煙火。'],
          art: () => glowBg() + hot('sparkle', '閃閃發光', sparkle(200, 210, 1.6)) + hot('shimmer', '閃爍', `<circle cx="200" cy="215" r="30" fill="none" stroke="#7cf0f0" stroke-width="3"/><circle cx="200" cy="215" r="50" fill="none" stroke="#7cf0f0" stroke-width="2" opacity=".6"/><circle cx="200" cy="215" r="70" fill="none" stroke="#7cf0f0" stroke-width="2" opacity=".4"/>`) + P(60, victor, .9, 'joy', { arm: 'up' }) },
        { en: ['Boba stands on the rail, its nose twitching, and watches the glow for a long time.', 'The little hamster is so quiet that Lily can hear it breathing. “You are [fascinated|fascinate], aren’t you?” she whispers.'], zh: ['粉圓站在欄杆上，鼻子抖啊抖，看著那片光看了好久。', '小倉鼠安靜得連莉莉都聽得到牠的呼吸聲。「你看得入迷了，對不對？」她小聲說。'],
          art: () => glowBg() + dotsGlow(24, 6) + B(200, 212, 1.6, 'surprised') + hot('fascinate', '令人著迷', sparkle(300, 100, 1)) + P(80, lily, 1, 'happy', { arm: 'hold' }) },
        { en: ['Then Lily sees something strange. Under the Dolphin’s stern, the glow draws a long dark tangle in the water.', 'It leaves a [trail] like a giant spider web.'], zh: ['接著莉莉看到了奇怪的東西。在海豚號的船尾下面，那片光畫出一團長長的黑色糾結。', '它留下像巨大蜘蛛網一樣的痕跡。'],
          art: () => glowBg() + dotsGlow(26, 7) + ship(240, 214, .9, '#3aa8f0') + hot('trail', '痕跡、軌跡', `<path d="M180 232 q20 20 0 40 q30 10 60 -5 q30 -10 20 -34" stroke="#101530" stroke-width="7" fill="none"/>`) },
        { en: ['“A net!” Dr. Marin cries. “It is wrapped around the propeller. That is why our engine died!”', 'Captain Hai nods slowly. “Not the storm. A ghost net.”'], zh: ['「是網子！」馬琳博士大叫，「它纏在螺旋槳上，這就是我們的引擎壞掉的原因！」', '阿海船長慢慢點頭：「不是風暴，是幽靈漁網。」'],
          art: () => glowBg() + hot('net', '網', netS(220, 250, 1.6).replace(/#d9c08a/g, '#ff8a3a')) + P(100, marin, 1.1, 'surprised', { arm: 'point' }) + P(320, hai, 1.1, 'worried') },
        { en: ['But nobody can dive in the dark, with the wind rising and the waves hitting the reef.', 'Victor looks at Dr. Marin’s deck. “Do you have anything that can go down for us?” he asks, grinning.'], zh: ['可是風越來越大，浪打在礁石上，天又這麼黑，沒有人能潛水。', '維克看著馬琳博士的甲板，笑著問：「你們有沒有東西可以替我們下去？」'],
          art: () => deckBg() + hot('dark', '黑暗', `<rect width="400" height="280" fill="#101530" opacity=".4"/>`) + P(100, victor, 1.1, 'joy', { arm: 'point' }) + P(280, marin, 1.1, 'happy') + rovS(340, 245, .9) }
      ],
      quiz: [
        { type: 'txt', q: 'What makes the sea glow?', z: '什麼讓海發光？', opts: [['plankton', '浮游生物', true], ['fire', '火'], ['lamps', '路燈']] },
        { type: 'txt', q: 'When do the plankton glow?', z: '浮游生物什麼時候會發光？', opts: [['when the water is disturbed', '當水被攪動的時候', true], ['only at lunch', '只有午餐時間'], ['never', '從不']] },
        { type: 'txt', q: 'What was wrapped around the propeller?', z: '什麼纏在螺旋槳上？', opts: [['a ghost net', '幽靈漁網', true], ['a scarf', '圍巾'], ['a sock', '襪子']] }
      ]
    },
    {
      id: 'bs16', series: 'bq2', ep: 16, fit: 1, boba: 1, c: '#ffd23f', age: '11 歲', unit: U2(16), zhT: '小潛水器',
      words: ['propeller', 'remote', 'controller', 'descend', 'camera', 'precise', 'maneuver', 'jam', 'gripper', 'ascend'],
      pages: [
        { en: ['The Little Submarine'], zh: ['小潛水器'], art: () => deckBg() + rovS(200, 232, 2) },
        { en: ['Dr. Marin pulls a tarp off a yellow machine. “Meet Pearl,” she says.', '“She is a [remote]-controlled submarine, with lights and a [camera].”'], zh: ['馬琳博士掀開一塊防水布，底下是一台黃色的機器。「這是珍珠，」她說。', '「它是用遙控的小潛水器，有燈，還有攝影機。」'],
          art: () => deckBg() + hot('camera', '攝影機', rovS(200, 235, 2.2)) + hot('remote', '遙控的', tx(320, 100, 'REMOTE', { s: 16, c: '#555b70' })) + P(70, marin, 1, 'happy', { arm: 'point' }) },
        { en: ['Victor takes the [controller]. It looks like a game controller, but with extra sticks.', '“I have played a lot of games,” he says. “This is the same, only wetter.”'], zh: ['維克拿起控制器，看起來像遊戲搖桿，只是多了幾根桿子。', '「我玩過很多遊戲，」他說，「這個也一樣，只是比較濕。」'],
          art: () => cabinBg() + hot('controller', '控制器', T(200, 190, 2, `<rect x="-40" y="-20" width="80" height="34" rx="14" fill="#555b70"/><circle cx="-22" cy="-4" r="7" fill="#272241"/><circle cx="22" cy="-4" r="7" fill="#272241"/><circle cx="0" cy="-8" r="4" fill="#ef5a3c"/>`)) + P(80, victor, 1.1, 'joy', { arm: 'hold' }) },
        { en: ['Pearl splashes into the water. Slowly, it begins to [descend], its lights glowing.', 'Maya reads the depth: “Two meters... four meters... six...”'], zh: ['珍珠撲通一聲進了水裡，慢慢開始下沉，燈亮亮的。', '小雨念著深度：「兩公尺……四公尺……六公尺……」'],
          art: () => seaDay({ y: 130 }) + `<rect y="160" width="400" height="120" fill="#3a8ab8" opacity=".7"/>` + hot('descend', '下降', rovS(220, 230, 1.2)) + `<path d="M220 170 V200" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/>` + P(60, maya, .8, 'happy', { arm: 'point' }) },
        { en: ['On the screen, they see the green water and the dark hull of the Dolphin.', 'Then the camera finds the [propeller]. It is wrapped with orange net, round and round.'], zh: ['螢幕上看得到綠綠的水，還有海豚號黑黑的船身。', '接著攝影機找到了螺旋槳，它被橘色的網一圈又一圈地纏住。'],
          art: () => cabinBg() + hot('propeller', '螺旋槳', T(200, 160, 2.2, `<rect x="-60" y="-40" width="120" height="80" rx="8" fill="#101530"/><circle r="8" fill="#9fa4b5"/>${R2(3).map(i => `<ellipse rx="26" ry="7" fill="#9fa4b5" transform="rotate(${i * 120}) translate(20 0)"/>`).join('')}<path d="M-40 -20 q30 20 80 0 M-40 0 q30 20 80 0" stroke="#ff8a3a" stroke-width="3" fill="none"/>`)) + P(60, lily, .9, 'surprised') + P(340, victor, .9, 'worried', { arm: 'hold' }) },
        { en: ['“I need to be [precise],” Victor whispers. “One wrong move, and Pearl will be stuck too.”', 'He tilts the stick a tiny bit, and the submarine [maneuvers|maneuver] to the left.'], zh: ['「我一定要很精準，」維克小聲說，「只要錯一步，珍珠也會被卡住。」', '他把搖桿輕輕傾斜一點點，小潛水器就往左邊轉過去。'],
          art: () => cabinBg() + hot('precise', '精準的', P(100, victor, 1.4, 'worried', { arm: 'hold' })) + hot('maneuver', '操控', T(300, 160, 1.6, `<path d="M-20 10 Q0 -30 20 -10" stroke="#555b70" stroke-width="5" fill="none"/><path d="M14 -18 L20 -10 L10 -6" fill="#555b70"/>`)) },
        { en: ['Pearl’s metal [gripper] reaches for a strand of net. Click!', 'It starts to cut, but then the gripper [jams|jam]. The screen shows a red light.'], zh: ['珍珠的金屬夾子伸向一條網線。喀！', '它開始剪，可是夾子卡住了，螢幕上亮起紅燈。'],
          art: () => cabinBg() + hot('gripper', '夾子', T(200, 160, 2.2, `<rect x="-40" y="-30" width="80" height="60" rx="8" fill="#101530"/><path d="M-10 -10 L10 -10 M-10 10 L10 10" stroke="#ffd23f" stroke-width="5"/><circle cx="26" cy="-20" r="6" fill="#ef3b2d"/>`)) + hot('jam', '卡住', bang(320, 90, .9)) + P(70, victor, 1, 'scared', { arm: 'hold' }) },
        { en: ['“It is too dark to see the second strand,” says Victor.', 'Boba hops across the table and steps on the lamp dial. Pearl’s lights flare bright, and there it is!'], zh: ['「太暗了，看不到第二條線，」維克說。', '粉圓跳過桌子，踩到燈的旋鈕。珍珠的燈一下子變亮，線就在那裡！'],
          art: () => cabinBg() + T(200, 150, 2.2, `<rect x="-50" y="-34" width="100" height="68" rx="8" fill="#101530"/><path d="M-30 -10 q30 20 60 0" stroke="#ff8a3a" stroke-width="3" fill="none"/><circle cx="30" cy="10" r="18" fill="#fff6b0" opacity=".5"/>`) + B(310, 214, 1, 'joy') + P(70, victor, 1, 'surprised', { arm: 'hold' }) },
        { en: ['Victor takes a deep breath and moves the gripper again, very slowly.', 'Snip! The first strand falls away. Snip! The second one, too. The whole net drifts down into the dark.'], zh: ['維克深深吸一口氣，非常慢地再移動夾子。', '喀嚓！第一條線掉了下去。喀嚓！第二條也是。整張網慢慢飄進黑暗裡。'],
          art: () => seaDay({ y: 130 }) + `<rect y="160" width="400" height="120" fill="#3a8ab8" opacity=".7"/>` + rovS(180, 200, 1) + netS(300, 270, 1.6).replace(/#d9c08a/g, '#ff8a3a') + sparkle(200, 190, 1) },
        { en: ['Victor brings Pearl safely back up. “Up we go,” he says as it begins to [ascend].', 'Everyone cheers. But Captain Hai looks at the barometer, and his smile fades. “It is falling fast.”'], zh: ['維克把珍珠平安地帶回水面：「我們上去囉，」它開始上升的時候，他這麼說。', '大家都歡呼起來。可是阿海船長看著氣壓計，笑容淡了：「它降得很快。」'],
          art: () => deckBg() + hot('ascend', '上升', rovS(100, 235, 1.2) + `<path d="M100 190 V150 m-8 10 l8 -10 l8 10" stroke="#272241" stroke-width="3" fill="none"/>`) + T(300, 130, 1.6, `<circle r="28" fill="#fff" stroke="#b8863a" stroke-width="5"/><path d="M0 0 L-16 10" stroke="#ef3b2d" stroke-width="4"/>`) + P(240, hai, 1, 'worried', { arm: 'point' }) }
      ],
      quiz: [
        { type: 'txt', q: 'What is Pearl?', z: '珍珠是什麼？', opts: [['a remote-controlled submarine', '一台遙控的小潛水器', true], ['a pet fish', '一隻寵物魚'], ['a lamp', '一盞燈']] },
        { type: 'txt', q: 'How did Boba help?', z: '粉圓怎麼幫忙？', opts: [['It turned the lights brighter.', '牠把燈弄亮了。', true], ['It drove the submarine.', '牠駕駛小潛水器。'], ['It cut the net with scissors.', '牠用剪刀剪網。']] },
        { type: 'txt', q: 'What worried Captain Hai at the end?', z: '最後什麼讓阿海船長擔心？', opts: [['The barometer was falling fast.', '氣壓計降得很快。', true], ['He was hungry.', '他餓了。'], ['The sun was too hot.', '太陽太熱。']] }
      ]
    },
    {
      id: 'bs17', series: 'bq2', ep: 17, fit: 1, boba: 1, c: '#5a667d', age: '11 歲', unit: U2(17), zhT: '風向變了',
      words: ['gale', 'swell', 'anticipate', 'tow', 'knot', 'sturdy', 'harness', 'tension', 'rig', 'snap'],
      pages: [
        { en: ['The Wind Changes'], zh: ['風向變了'], art: () => stormSky() + `<rect y="170" width="400" height="110" fill="#3a5a8a"/>` + ship(200, 220, 1, '#3aa8f0') + wind(60, 70) },
        { en: ['Before midnight, the wind swings around to the east and begins to howl.', '“A [gale],” says Captain Hai. “We [anticipated|anticipate] a storm, but not so soon.”'], zh: ['半夜以前，風轉到了東邊，開始呼呼地吼。', '「是強風，」阿海船長說，「我們料到會有風暴，可是沒想到這麼快。」'],
          art: () => stormSky() + `<rect y="170" width="400" height="110" fill="#3a5a8a"/>` + hot('gale', '強風', wind(60, 70) + wind(250, 110)) + P(100, hai, 1.1, 'worried', { arm: 'point' }) + hot('anticipate', '預料', tx(320, 60, '!', { s: 50, c: '#ffd23f' })) },
        { en: ['Long, heavy [swells] roll in from the east and lift both boats up and down.', 'The fuel on the Dolphin is almost gone. “We cannot stay here,” says Dr. Marin.'], zh: ['長長的、重重的湧浪從東邊滾過來，把兩艘船一起抬高又放低。', '海豚號的燃料也快用完了。「我們不能留在這裡，」馬琳博士說。'],
          art: () => stormSky() + `<path d="M0 200 Q100 150 200 200 T400 200 V280 H0Z" fill="#3a5a8a"/>` + hot('swell', '湧浪', `<path d="M0 220 Q100 170 200 220 T400 220" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>`) + boatS(120, 215, .9) + ship(290, 215, .7, '#3aa8f0') },
        { en: ['“Little Wave will [tow] the Dolphin back to the harbor,” says Captain Hai.', '“Her engine is small, but she is [sturdy]. She has never let me down.”'], zh: ['「小浪花會拖著海豚號回港口，」阿海船長說。', '「它的引擎不大，可是很結實，從來沒讓我失望過。」'],
          art: () => deckBg() + hot('tow', '拖曳', T(200, 150, 1.6, `<path d="M-70 0 H70" stroke="#d9a860" stroke-width="6" stroke-dasharray="10 4"/>`)) + hot('sturdy', '堅固的', boatS(300, 215, 1)) + P(100, hai, 1.1, 'happy', { arm: 'point' }) },
        { en: ['They [rig] a thick tow rope from the stern of Little Wave to the bow of the Dolphin.', 'Dad checks every inch. “The rope is only as strong as its weakest part,” he says.'], zh: ['他們把一條粗粗的拖繩，從小浪花的船尾拉到海豚號的船頭。', '爸爸一吋一吋地檢查：「繩子的強度，取決於最弱的那一段。」'],
          art: () => deckBg() + hot('rig', '裝設', ropeS(60, 240, 340, 220)) + P(120, dad, 1.1, 'happy', { arm: 'hold' }) + P(300, victor, 1, 'happy', { arm: 'hold' }) },
        { en: ['Captain Hai shows Lily how to tie a [knot] that never slips.', '“Rabbit comes out of the hole,” he says, “goes around the tree, and goes back into the hole.”'], zh: ['阿海船長教莉莉怎麼打一個不會滑掉的繩結。', '「兔子從洞裡出來，」他說，「繞過大樹，再鑽回洞裡。」'],
          art: () => deckBg() + hot('knot', '繩結', T(200, 170, 2.6, `<path d="M-30 10 Q-30 -30 0 -20 Q30 -10 10 10 Q-10 20 -10 0 Q0 -10 10 0" stroke="#d9a860" stroke-width="6" fill="none" stroke-linecap="round"/>`)) + P(80, hai, 1.1, 'happy', { arm: 'hold' }) + P(320, lily, 1, 'happy', { arm: 'hold' }) },
        { en: ['Everyone on deck clips on a safety [harness]. Even Boba’s travel box gets a strap.', '“If a wave hits, you hold on first, and you worry later,” says Captain Hai.'], zh: ['甲板上的每個人都扣上安全帶。連粉圓的旅行盒也綁了一條帶子。', '「如果浪打過來，先抓緊，之後再擔心，」阿海船長說。'],
          art: () => deckBg() + hot('harness', '安全帶', P(110, maya, 1.1, 'worried', { arm: 'hold' }).replace('#ffd23f', '#ef5a3c')) + B(250, 262, .9, 'surprised') + P(330, victor, 1, 'worried') },
        { en: ['The engine of Little Wave roars. Slowly, the rope [tightens|tighten] and lifts out of the water.', 'The Dolphin begins to move, one meter, then two.'], zh: ['小浪花的引擎轟轟響。慢慢地，繩子繃緊，從水裡拉了起來。', '海豚號開始動了，一公尺，兩公尺。'],
          art: () => seaDay({ y: 130 }) + boatS(120, 222, 1) + ship(290, 218, .7, '#3aa8f0') + ropeS(150, 200, 260, 200) },
        { en: ['The wind pushes against the Dolphin, and the [tension] on the rope grows.', 'The rope creaks and groans, and tiny fibers start to fray.'], zh: ['風頂著海豚號，繩子上的拉力越來越大。', '繩子嘎吱嘎吱地響，細細的纖維開始磨斷。'],
          art: () => stormSky() + `<rect y="170" width="400" height="110" fill="#3a5a8a"/>` + hot('tension', '拉力', ropeS(120, 210, 280, 210)) + boatS(90, 226, .8) + ship(310, 222, .6, '#3aa8f0') + bang(200, 150, .8) },
        { en: ['Then, with a loud [snap], the rope breaks!', 'The Dolphin drifts back toward the reef, and a huge wave rises behind it.'], zh: ['接著「啪」的一聲，繩子斷了！', '海豚號又往礁石漂回去，後面升起一道巨大的浪。'],
          art: () => stormSky() + `<path d="M0 210 Q100 150 200 210 T400 200 V280 H0Z" fill="#3a5a8a"/>` + hot('snap', '啪地斷掉', tx(200, 120, 'SNAP!', { s: 44, c: '#ef3b2d' })) + boatS(90, 232, .8) + ship(320, 226, .6, '#3aa8f0') }
      ],
      quiz: [
        { type: 'txt', q: 'What is a gale?', z: '什麼是強風（gale）？', opts: [['a very strong wind', '很強的風', true], ['a small fish', '一條小魚'], ['a birthday gift', '生日禮物']] },
        { type: 'txt', q: 'What did Little Wave do?', z: '小浪花做了什麼？', opts: [['It towed the Dolphin.', '它拖著海豚號。', true], ['It flew away.', '它飛走了。'], ['It sank.', '它沉了。']] },
        { type: 'txt', q: 'What happened to the rope at the end?', z: '最後繩子怎麼了？', opts: [['It snapped.', '它斷了。', true], ['It turned into a snake.', '它變成蛇。'], ['It got longer.', '它變長了。']] }
      ]
    }
,
    {
      id: 'bs18', series: 'bq2', ep: 18, fit: 1, boba: 1, c: '#3a5a8a', age: '11 歲', unit: U2(18), zhT: '穿過風暴回家',
      words: ['whitecap', 'plunge', 'soaked', 'shiver', 'glimpse', 'beacon', 'channel', 'steadfast', 'courage', 'haven'],
      pages: [
        { en: ['Home Through the Storm'], zh: ['穿過風暴回家'], art: () => stormSky() + `<rect y="170" width="400" height="110" fill="#2c3b5c"/>` + lighthouse(320, 200, 1, true) + boatS(110, 235, 1) },
        { en: ['“Grab the rope!” shouts Captain Hai. “Victor, Lily, hold the line!”', 'The two kids catch the loose end just before the Dolphin drifts too far.'], zh: ['「抓住繩子！」阿海船長大喊：「維克、莉莉，抓緊那條線！」', '兩個孩子在海豚號漂太遠以前，接住了鬆開的那一頭。'],
          art: () => stormSky() + `<rect y="170" width="400" height="110" fill="#3a5a8a"/>` + ropeS(100, 230, 300, 210) + P(100, victor, 1, 'worried', { arm: 'hold' }) + P(170, lily, 1, 'worried', { arm: 'hold' }) + ship(320, 220, .6, '#3aa8f0') },
        { en: ['Dad ties a fresh rope with the knot Captain Hai taught them.', 'This time, he doubles it, and they tow the Dolphin again, slowly, into the dark.'], zh: ['爸爸用阿海船長教的繩結，綁上一條新的繩子。', '這次他把繩子加成兩股，大家又慢慢地拖著海豚號，往黑暗裡前進。'],
          art: () => deckBg() + P(120, dad, 1.1, 'happy', { arm: 'hold' }) + ropeS(180, 230, 340, 200) + rain() },
        { en: ['Big [whitecaps] race across the sea, and the boat begins to [plunge|plunge] down each wave.', 'Spray splashes over the deck. Soon everyone is [soaked].'], zh: ['大大的白浪在海面上奔跑，船一次次往浪谷裡栽下去。', '水花灑過甲板，很快大家都濕透了。'],
          art: () => stormSky() + `<path d="M0 220 Q60 160 120 220 T240 220 T360 220 T480 220 V280 H0Z" fill="#2c3b5c"/>` + hot('whitecap', '白浪', `<path d="M40 190 q10 -14 20 0 M180 180 q10 -14 20 0 M300 196 q10 -14 20 0" stroke="#fff" stroke-width="5" fill="none"/>`) + hot('plunge', '猛地下沉', boatS(200, 232, 1.3)) + hot('soaked', '濕透的', rainDrops(30, 0, 400, 20, 270, '#cfe3ff')) },
        { en: ['Maya shivers in her wet jacket. “I am so cold,” she whispers.', 'Mom’s thermos is empty, so Lily shares her last blanket, and they sit close and [shiver] together.'], zh: ['小雨穿著濕外套發抖：「我好冷，」她小聲說。', '媽媽的保溫瓶空了，所以莉莉把最後一條毯子分給她，兩個人靠得緊緊的一起發抖。'],
          art: () => deckBg() + hot('shiver', '發抖', P(150, maya, 1.2, 'scared', { c: 'shake' })) + P(230, lily, 1.2, 'worried') + B(310, 262, .8, 'worried') + rain() },
        { en: ['“Our compass is useless,” says Victor. “The clouds hide the stars. How do we find the harbor?”', 'Just then, Lily catches a [glimpse] of a faint white flash, far away.'], zh: ['「羅盤沒有用，」維克說，「雲把星星都遮住了，我們要怎麼找到港口？」', '就在這時，莉莉瞥見遠方有一道很淡的白光。'],
          art: () => stormSky() + `<rect y="170" width="400" height="110" fill="#2c3b5c"/>` + hot('glimpse', '瞥見', lightDot(320, 130, .8)) + P(100, victor, 1, 'worried') + P(180, lily, 1, 'surprised', { arm: 'point' }) },
        { en: ['“The lighthouse [beacon]!” she cries. “It is flashing!”', 'Three short, three long, three short... then a new message: C-O-M-E  T-H-I-S  W-A-Y.'], zh: ['「燈塔的燈！」她大叫，「它在閃！」', '三短、三長、三短……然後是新的訊息：往這邊來。'],
          art: () => stormSky() + `<rect y="170" width="400" height="110" fill="#2c3b5c"/>` + hot('beacon', '燈塔的光', lighthouse(300, 200, 1.3, true)) + morseCard(100, 100, .8, [['C', 'lsls'], ['O', 'lll']]) + boatS(80, 240, .8) },
        { en: ['Mr. Rao is sending Morse code, just as Lily and Maya taught him that very first night.', '“He is guiding us home,” says Dr. Marin, with tears in her eyes.'], zh: ['饒管理員正在發摩斯密碼，就像第一天晚上莉莉和小雨教他的那樣。', '「他在引導我們回家，」馬琳博士眼眶紅紅地說。'],
          art: () => stormSky() + lighthouse(250, 225, 1.5, true) + P(100, marin, 1, 'happy') + P(170, lily, 1, 'joy', { arm: 'up' }) + P(330, maya, .8, 'joy') },
        { en: ['They find the bell buoys again, ding... dong... and follow them into the safe [channel].', 'On each side, the reef roars, but the boats keep steady.'], zh: ['他們又聽到鈴鐺浮標的叮……咚……聲，沿著它們進入安全的航道。', '兩邊的礁石轟隆轟隆響，可是兩艘船穩穩地前進。'],
          art: () => stormSky() + `<rect y="170" width="400" height="110" fill="#2c3b5c"/>` + hot('channel', '航道', `<path d="M200 280 Q200 220 200 170" stroke="#fff" stroke-width="6" stroke-dasharray="10 8" fill="none" opacity=".5"/>`) + buoyS(140, 215, .8, true) + buoyS(260, 215, .8, true) + boatS(200, 262, .9) },
        { en: ['Captain Hai holds the wheel with both hands. He is tired, but he is [steadfast].', '“Courage is not the end of fear,” he says. “It is being scared and going on anyway.”'], zh: ['阿海船長雙手握著舵輪，他累了，可是意志堅定。', '「勇氣不是不害怕，」他說，「而是害怕了，還是繼續往前。」'],
          art: () => cabinBg() + hot('steadfast', '堅定的', shipWheel(200, 170, 1.7)) + P(90, hai, 1.3, 'worried', { arm: 'hold' }) + hot('courage', '勇氣', heart(320, 90, 1.4)) },
        { en: ['At last, the harbor lights come into view, warm and yellow. It is a safe [haven].', 'But the water along the dock is rising much too fast, and the harbor bell begins to ring on its own.'], zh: ['終於，港口的燈火出現在眼前，黃黃暖暖的，那是一個安全的避風港。', '可是碼頭邊的水位升得太快，港口的鐘也自己響了起來。'],
          art: () => nightHarbor() + hot('haven', '避風港', R2(5).map(i => lightDot(40 + i * 80, 150, .35)).join('')) + boatS(200, 240, 1.2) + buoyS(340, 215, 1, true) }
      ],
      quiz: [
        { type: 'txt', q: 'What did Lily see in the dark?', z: '莉莉在黑暗中看到什麼？', opts: [['a flash from the lighthouse', '燈塔的閃光', true], ['a pirate ship', '一艘海盜船'], ['a UFO', '一個飛碟']] },
        { type: 'txt', q: 'What message did Mr. Rao send?', z: '饒管理員傳了什麼訊息？', opts: [['Come this way.', '往這邊來。', true], ['Go to sleep.', '去睡覺。'], ['Buy fish.', '買魚。']] },
        { type: 'txt', q: 'What did Captain Hai say about courage?', z: '阿海船長怎麼說勇氣？', opts: [['It is being scared and going on anyway.', '害怕了，還是繼續往前。', true], ['It means never being afraid.', '就是從不害怕。'], ['It is a kind of fish.', '它是一種魚。']] }
      ]
    },
    {
      id: 'bs19', series: 'bq2', ep: 19, fit: 1, boba: 1, c: '#2c8f6a', age: '11 歲', unit: U2(19), zhT: '港口的夜晚',
      words: ['surge', 'breakwater', 'moor', 'wharf', 'rumble', 'lifeline', 'evacuate', 'crash', 'endure', 'calm'],
      pages: [
        { en: ['A Night at the Harbor'], zh: ['港口的夜晚'], art: () => nightHarbor() + boatS(200, 240, 1.4) },
        { en: ['The storm [surge] pushes seawater up over the edge of the [wharf].', 'Boats bounce and bump against each other, and the harbor is full of shouting.'], zh: ['風暴潮把海水推上碼頭的邊緣。', '船隻跳來跳去、互相碰撞，港口裡充滿了喊叫聲。'],
          art: () => nightHarbor() + hot('surge', '風暴潮', `<path d="M0 190 Q100 160 200 190 T400 180 V280 H0Z" fill="#3a5a8a" opacity=".8"/>`) + hot('wharf', '碼頭', `<rect y="164" width="400" height="10" fill="#c98b4e"/>`) + boatS(90, 236, .8) + boatS(310, 240, .8, { c: '#3aa8f0' }) },
        { en: ['Mr. Rao, Mr. Hsu and Grandma Chen wait on the wharf with lanterns and ropes.', '“Throw us your line!” Mr. Rao shouts. “We will [moor] you tight!”'], zh: ['饒管理員、徐爺爺和陳奶奶提著燈和繩子，在碼頭上等他們。', '「把繩子丟過來！」饒管理員大喊，「我們把你們綁牢！」'],
          art: () => nightHarbor() + P(70, rao, 1.1, 'worried', { arm: 'up' }) + P(140, hsu, 1, 'worried', { arm: 'hold' }) + P(210, chen, 1, 'worried', { arm: 'hold' }) + lantern(300, 240, 1) + hot('moor', '繫泊', ropeS(250, 240, 340, 220)) },
        { en: ['Dad catches the rope and wraps it around a post. Victor and Lily pull with all their strength.', 'Little Wave is tied up safely. Then the Dolphin, too.'], zh: ['爸爸接住繩子，繞在一根柱子上。維克和莉莉使盡全力拉。', '小浪花被綁好了，接著海豚號也是。'],
          art: () => nightHarbor() + P(100, dad, 1.1, 'happy', { arm: 'hold' }) + P(190, victor, 1, 'happy', { arm: 'hold' }) + P(250, lily, 1, 'happy', { arm: 'hold' }) + boatS(330, 240, .7) },
        { en: ['A deep [rumble] rolls through the harbor. The ground feels like it is shaking.', '“It is only the waves hitting the [breakwater],” says Mr. Rao. “That wall has protected this harbor for sixty years.”'], zh: ['一陣低沉的隆隆聲從港口傳過來，地面好像在搖。', '「只是浪打在防波堤上，」饒管理員說，「那道牆已經保護這個港口六十年了。」'],
          art: () => nightHarbor() + hot('breakwater', '防波堤', `<rect x="250" y="150" width="150" height="40" fill="#8a8a99"/>`) + hot('rumble', '隆隆聲', tx(130, 90, 'RUMMMBLE', { s: 22, c: '#9fa4b5' })) + P(90, rao, 1, 'happy', { arm: 'point' }) },
        { en: ['The police ask the families on the lowest street to [evacuate] to the school.', 'Mom drives up the hill with Boba’s old cage, a blanket, and a thermos of hot cocoa.'], zh: ['警察請最靠海那條街的家庭先撤離到學校去。', '媽媽開車上山，帶著粉圓以前的籠子、一條毯子和一壺熱可可。'],
          art: () => nightHarbor() + hot('evacuate', '撤離', T(140, 200, 1.5, `<path d="M-30 0 H30 M10 -10 L30 0 L10 10" stroke="#ffd23f" stroke-width="6" fill="none"/>`)) + P(250, mom, 1.1, 'happy', { arm: 'hold' }) + car(330, 250, .7) },
        { en: ['At the school gym, everyone sleeps on blankets. The wind howls and the roof [crash|crash]es and groans.', 'Dr. Marin’s crew and the hamster sleep next to each other, all very tired.'], zh: ['在學校的體育館裡，大家睡在毯子上。風呼呼地吼，屋頂乒乒乓乓地響。', '馬琳博士的船員和那隻小倉鼠睡在彼此旁邊，大家都累壞了。'],
          art: () => roomBg({ wall: '#d9d2c0', floor: '#a8693a', win: false }) + hot('crash', '碰撞聲', tx(300, 70, 'CRASH', { s: 22, c: '#ef5a3c' })) + R2(4).map(i => `<rect x="${40 + i * 80}" y="230" width="60" height="22" rx="8" fill="${['#8a63d2', '#3aa8f0', '#ef5a3c', '#5cc35a'][i]}"/>`).join('') + B(330, 262, .8, 'sleep') + zzz(300, 190) },
        { en: ['In the dark, Lily cannot sleep. “Do you think we will [endure] this storm?” she whispers to Maya.', '“We already have,” Maya whispers back. “We got home. The rest is just wind.”'], zh: ['黑暗中，莉莉睡不著。「你覺得我們撐得過這場風暴嗎？」她小聲問小雨。', '「我們已經撐過了，」小雨小聲回答，「我們已經回到家了，剩下的只是風而已。」'],
          art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + hot('endure', '忍受、撐過', heart(200, 80, 1.4)) + P(140, lily, 1.1, 'worried') + P(250, maya, 1.1, 'happy') },
        { en: ['Before dawn, the wind drops, as if somebody has turned a big dial. The roof is quiet.', 'Everyone wakes to a strange feeling: a deep, soft, beautiful [calm].'], zh: ['天亮以前，風突然小了，好像有人轉了一個大旋鈕。屋頂安靜下來。', '大家醒來，有一種奇怪的感覺：又深、又輕、又美的平靜。'],
          art: () => skyBg({ hills: false, dusk: true }) + hot('calm', '平靜', `<rect y="190" width="400" height="90" fill="#6ab0c8"/>`) + sun(330, 190, .8) + rainbow(200, 200, 110) },
        { en: ['Down at the harbor, nothing is lost. Not one boat has sunk, and every rope is still tied.', 'Mr. Rao hands Captain Hai the rope that saved the harbor: “This is your [lifeline].”'], zh: ['回到港口，什麼也沒有少。沒有一艘船沉掉，每一條繩子都還綁著。', '饒管理員把那條救了港口的繩子遞給阿海船長：「這是你的救命繩。」'],
          art: () => dawnHarbor() + boatS(110, 240, 1) + ship(290, 236, .7, '#3aa8f0') + hot('lifeline', '救命繩', ropeS(120, 230, 300, 222)) + P(60, hai, .9, 'joy') + P(340, rao, .9, 'joy') },
        { en: ['Dr. Marin sits on the dock with her laptop. The buoy’s data has arrived at last.', '“Look at this,” she says quietly. “The sensors recorded a sound at the reef. A sound that should not be there.”'], zh: ['馬琳博士坐在碼頭上，打開她的筆電。浮標的資料終於傳到了。', '「你們看這個，」她輕輕地說，「感測器在礁石那裡錄到一個聲音，一個不該出現在那裡的聲音。」'],
          art: () => dawnHarbor() + T(200, 215, 1.8, `<rect x="-40" y="-40" width="80" height="50" rx="6" fill="#272241"/>` + tx(0, -20, '~~~', { s: 22, c: '#7cf0c8' }) + `<rect x="-48" y="10" width="96" height="8" rx="3" fill="#9fa4b5"/>`) + P(80, marin, 1, 'surprised') + P(320, lily, 1, 'surprised') }
      ],
      quiz: [
        { type: 'txt', q: 'Who waited on the wharf with ropes?', z: '誰拿著繩子在碼頭上等？', opts: [['Mr. Rao, Mr. Hsu and Grandma Chen', '饒管理員、徐爺爺和陳奶奶', true], ['Santa Claus', '聖誕老人'], ['three pirates', '三個海盜']] },
        { type: 'txt', q: 'Where did people sleep during the storm?', z: '風暴時大家睡在哪裡？', opts: [['in the school gym', '學校體育館', true], ['on a boat', '船上'], ['in a tree', '樹上']] },
        { type: 'txt', q: 'What did the sensors record at the reef?', z: '感測器在礁石錄到什麼？', opts: [['a sound that should not be there', '一個不該出現的聲音', true], ['a birthday song', '生日歌'], ['a dog barking', '狗叫聲']] }
      ]
    },
    {
      id: 'bs20', series: 'bq2', ep: 20, fit: 1, boba: 1, c: '#c0305a', age: '11 歲', unit: U2(20), zhT: '海底的第二道光',
      words: ['gratitude', 'promise', 'hydrophone', 'sonar', 'beneath', 'ancient', 'abyss', 'expedition', 'glimmer', 'unfold'],
      pages: [
        { en: ['The Second Light'], zh: ['海底的第二道光'], art: () => glowBg() + hot('glimmer', '微光', lightDot(200, 220, 1.4)) + `<path d="M0 190 Q100 180 200 190 T400 188" stroke="#7cf0f0" stroke-width="5" fill="none" opacity=".6"/>` },
        { en: ['The next afternoon, the whole town gathers at the wharf.', 'Mayor Lin hangs a medal around Captain Hai’s neck, and everyone claps for the kids, too.'], zh: ['隔天下午，全鎮的人都聚到碼頭。', '林鎮長把一面獎牌掛在阿海船長脖子上，大家也為孩子們鼓掌。'],
          art: () => dawnHarbor().replace('#5a8fc0', '#6ab0c8') + sun(330, 50, .8) + P(110, hai, 1.1, 'joy') + P(200, lily, 1, 'joy', { arm: 'up' }) + P(270, maya, 1, 'joy', { arm: 'up' }) + P(340, victor, 1, 'joy', { arm: 'up' }) + sparkle(200, 80, 1.2) },
        { en: ['“I owe you my life,” says Dr. Marin. “How can I show my [gratitude]?”', '“Just take care of the turtles,” says Lily. “And the sea.”'], zh: ['「我欠你們一條命，」馬琳博士說，「我要怎麼表達我的感謝？」', '「只要好好照顧海龜，」莉莉說，「還有大海。」'],
          art: () => dawnHarbor().replace('#5a8fc0', '#6ab0c8') + hot('gratitude', '感謝', heart(200, 90, 1.6)) + P(120, marin, 1.1, 'joy') + P(280, lily, 1.1, 'happy') },
        { en: ['“I [promise],” she says. “And I have a gift for you.”', 'She gives them a thin silver tube with a cable: a [hydrophone], an underwater microphone.'], zh: ['「我保證，」她說，「而且我有一份禮物要送你們。」', '她拿給他們一支細細的銀色圓筒，接著一條電線：水下麥克風。'],
          art: () => dawnHarbor().replace('#5a8fc0', '#6ab0c8') + hot('promise', '承諾', sparkle(100, 100, 1.2)) + hot('hydrophone', '水下麥克風', T(240, 220, 1.8, `<rect x="-8" y="-40" width="16" height="40" rx="6" fill="#bfe6ff" stroke="#555b70" stroke-width="3"/><path d="M0 0 q20 10 40 0" stroke="#272241" stroke-width="4" fill="none"/>`)) + P(110, marin, 1, 'happy', { arm: 'hold' }) },
        { en: ['“The sensors recorded a sound at the reef,” she says. “We used [sonar] to scan the area, too.”', '“Listen.” She plugs the hydrophone into a speaker.'], zh: ['「感測器在礁石那裡錄到一個聲音，」她說，「我們也用聲納掃過那一帶。」', '「你們聽。」她把水下麥克風接上喇叭。'],
          art: () => cabinBg() + hot('sonar', '聲納', T(120, 150, 1.8, `<circle r="40" fill="#101530" stroke="#7cf0c8" stroke-width="4"/><circle r="22" fill="none" stroke="#7cf0c8" stroke-width="2"/><path d="M0 0 L28 -28" stroke="#7cf0c8" stroke-width="3"/>`)) + T(300, 180, 1.4, `<rect x="-26" y="-40" width="52" height="40" rx="8" fill="#555b70"/><circle cy="-20" r="12" fill="#272241"/>`) + P(210, marin, 1, 'happy', { arm: 'point' }) },
        { en: ['From the speaker comes a deep, slow sound, from [beneath] the water.', 'Beep... beep... beep. Beeeep... beeeep... beeeep. Beep... beep... beep.'], zh: ['喇叭裡傳出一個又低又慢的聲音，是從水底下傳來的。', '嗶……嗶……嗶。嗶——嗶——嗶——。嗶……嗶……嗶。'],
          art: () => cabinBg() + hot('beneath', '在下面', `<path d="M60 230 H340" stroke="#69c3ff" stroke-width="6"/>`) + T(200, 170, 2.4, `<rect x="-40" y="-30" width="80" height="60" rx="8" fill="#101530"/>` + `<path d="M-30 0 h6 v-10 h6 v20 h6 v-14 h6 v8 h6 h14 v-18 h6 v26" stroke="#7cf0c8" stroke-width="3" fill="none"/>`) },
        { en: ['“Three short, three long, three short,” whispers Lily. “S.O.S.”', '“That is impossible,” says Dr. Marin. “Nothing alive on this reef can send Morse code. And nothing is down there but rock and sand.”'], zh: ['「三短、三長、三短，」莉莉小聲說，「是 S.O.S.。」', '「這不可能，」馬琳博士說，「這片礁石上沒有任何活的東西會發摩斯密碼，而且下面只有岩石和沙子。」'],
          art: () => cabinBg() + morseCard(200, 150, 1.4, [['S', 'sss'], ['O', 'lll'], ['S', 'sss']]) + P(70, lily, 1, 'surprised', { arm: 'point' }) + P(330, marin, 1, 'surprised') },
        { en: ['Mr. Hsu arrives, breathless, with the Sky Clock under his arm.', '“The red sun has moved again,” he says. “And the little hand points straight at the sea. Straight at the [ancient] reef.”'], zh: ['徐爺爺氣喘吁吁地來了，手臂下夾著天空時鐘。', '「紅太陽又動了，」他說，「小指針直直指向大海，直直指向那片古老的礁石。」'],
          art: () => dawnHarbor().replace('#5a8fc0', '#6ab0c8') + skyClock(200, 140, 1.8, 5) + hot('ancient', '古老的', T(330, 200, 1, `<path d="M-30 0 L-14 -26 L10 -18 L30 0Z" fill="#6b5a4a"/>`)) + P(70, hsu, 1, 'surprised', { arm: 'point' }) },
        { en: ['Dr. Marin decides to plan an [expedition]: a real research trip, with a bigger boat and proper safety gear.', '“And children?” Maya asks. “Only if your parents say yes,” she smiles. “And only on a calm day.”'], zh: ['馬琳博士決定規劃一趟探險：一次真正的研究旅行，用更大的船，也準備好完整的安全裝備。', '「那孩子呢？」小雨問。「只有你們的爸媽說好才行，」她笑著說，「而且只有在平靜的日子。」'],
          art: () => cabinBg() + hot('expedition', '探險、遠征', mapCard(200, 150, 1.8, [130, 30])) + P(70, marin, 1, 'happy', { arm: 'point' }) + P(320, maya, 1, 'joy', { arm: 'up' }) },
        { en: ['That night, Lily goes to bed late. The tiny sound of Boba’s wheel fills the dark room, and her eyes begin to close.', 'Then, suddenly, the wheel stops. Boba is sitting very still, staring at the window.'], zh: ['那天晚上，莉莉很晚才上床。粉圓轉輪的小小聲音，填滿黑黑的房間，她的眼睛慢慢閉上了。', '接著，轉輪突然停了。粉圓一動也不動地坐著，看著窗戶。'],
          art: () => nightRoom({ on: false }) + bqCage(110, 262, .85, true, 'surprised') + bed(320, 262, .8, { blanket: '#8a63d2' }) + T(230, 262, .8, lily('worried')) + zzz(330, 170) },
        { en: ['Lily tiptoes to the window and opens the curtain. This time, the light is not on the hill, and not on the sea.', 'It is [beneath] the harbor, deep under the black water, a faint [glimmer] that blinks: three short, three long, three short.'], zh: ['莉莉踮著腳走到窗邊，拉開窗簾。這一次，光不在山上，也不在海上。', '它在港口的水底，深深的黑水底下，有一道微弱的光在閃：三短、三長、三短。'],
          art: () => glowBg() + `<path d="M0 150 V280 H400 V150" fill="none"/>` + dotsGlow(10, 8) + hot('abyss', '深淵', `<ellipse cx="200" cy="250" rx="120" ry="20" fill="#05102a" opacity=".8"/>`) + lightDot(200, 235, .9) + P(60, lily, .7, 'surprised', { arm: 'point' }).replace('translate(60 268)', 'translate(60 140)') + B(340, 140, .5, 'surprised') },
        { en: ['“Boba,” Lily whispers, “the signal is not coming from the surface anymore. It is coming from the [abyss].”', 'And the story [unfolds|unfold] again... to be continued.'], zh: ['「粉圓，」莉莉小聲說，「信號不再是從水面來的了，是從深淵來的。」', '故事又要展開了……未完待續。'],
          art: () => seaNight() + hot('unfold', '展開', `<path d="M0 190 Q100 180 200 190 T400 188 V280 H0Z" fill="#05102a" opacity=".6"/>`) + lightDot(200, 240, 1.4) + tx(200, 80, 'THE END?', { s: 40, c: '#fff6b0' }) + P(100, lily, 1, 'joy', { arm: 'up' }) + B(300, 270, .9, 'surprised') }
      ],
      quiz: [
        { type: 'txt', q: 'What gift did Dr. Marin give them?', z: '馬琳博士送了什麼禮物？', opts: [['a hydrophone', '水下麥克風', true], ['a pizza', '披薩'], ['a hat', '一頂帽子']] },
        { type: 'txt', q: 'What was strange about the sound from the reef?', z: '礁石傳來的聲音哪裡奇怪？', opts: [['It sent S.O.S. in Morse code.', '它用摩斯密碼發出 S.O.S.。', true], ['It sang a lullaby.', '它在唱搖籃曲。'], ['It said hello in English.', '它用英文說哈囉。']] },
        { type: 'txt', q: 'Where was the new light at the end?', z: '最後新的光在哪裡？', opts: [['under the water of the harbor', '港口的水底下', true], ['on the moon', '月亮上'], ['in Lily’s bag', '莉莉的背包裡']] }
      ]
    }
  );
})();
