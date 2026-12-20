/* 粉圓大冒險（11 歲連載，共 20 集）：山頂的神秘燈光。一集接一集，每集最後一頁是鉤子。
   角色：粉圓、莉莉、爸爸媽媽、陳奶奶（原本的）＋小雨 Maya、徐爺爺、麻糬、維克 Victor、蘭醫生（新的）。
   畫圖工具在 kit.js、kit2.js；下面這段 helper 從 ham.js 複製過來（粉圓、籠子、轉輪、家人）。
   ep = 第幾集；series = 'bq'；每本都有 boba:1，讀完照樣記進 pb_books。 */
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
  const U = n => `粉圓大冒險 · 第 ${n} 集 / 20`;
  const dark = (inner) => `<rect width="400" height="280" fill="#141c3d"/>${inner}`;
  (window.STORIES = window.STORIES || []).push(
    {
      id: 'bq01', series: 'bq', ep: 1, fit: 1, boba: 1, c: '#3b4a8a', age: '11 歲', unit: U(1), zhT: '午夜，轉輪停了',
      words: ['wonder', 'stare', 'blink', 'flash', 'pattern', 'mysterious', 'hilltop', 'curious', 'signal', 'notice'],
      pages: [
        { en: ['The Midnight Wheel Stops'], zh: ['午夜，轉輪停了'],
          art: () => nightRoom() + bqCage(165, 262, .72) + hot('light', '燈光', lightDot(300, 96, .45)) },
        { en: ['Every night, Boba runs on her wheel for hours.', 'The squeaky sound is so familiar that Lily sleeps right through it.'], zh: ['粉圓每天晚上都會在轉輪上跑好幾個小時。', '那個吱吱聲太熟悉了，莉莉總是照樣睡著。'],
          art: () => nightRoom({ dark: true }) + bqCage(150, 262, .72) + bed(325, 262, .7, { blanket: '#8a63d2' }) + zzz(335, 175) },
        { en: ['But tonight, the squeaking suddenly stops.', 'Lily wakes up. Something feels wrong.'], zh: ['可是今晚，吱吱聲突然停了。', '莉莉醒了過來，覺得哪裡不對勁。'],
          art: () => nightRoom() + bqCage(150, 262, .72, true, 'surprised') + T(310, 262, .95, lily('surprised')) + bang(230, 190, .8) },
        { en: ['Boba is sitting very still beside her wheel.', 'She is [staring|stare] at the window with her tiny black eyes.'], zh: ['粉圓一動也不動地坐在轉輪旁邊。', '她用小小的黑眼睛盯著窗戶看。'],
          art: () => nightRoom({ wx: 40, dark: true }) + hot('hamster', '倉鼠', cage(260, 262, 1.1, hamWheel(-70, -18, 1.1) + house(90, -18, 1.1) + B(-20, -18, 1, 'surprised'))) },
        { en: ['Lily [wonders|wonder] what Boba can see.', 'She tiptoes across the room and opens the curtain.'], zh: ['莉莉想知道粉圓看見了什麼。', '她踮著腳走過房間，拉開窗簾。'],
          art: () => nightRoom({ wx: 230 }) + T(150, 262, 1.05, lily('happy', { arm: 'point' })) + T(70, 150, 1, `<path d="M0 -60 Q-20 0 -10 70 H40 Q30 0 40 -60Z" fill="#c9708a" opacity=".9"/>`) + bqCage(60, 262, .5, true) },
        { en: ['Far away, on the dark [hilltop], a tiny light is shining.', 'It is [blinking|blink] on and off, on and off.'], zh: ['遠遠的、黑黑的山頂上，有一個小小的光。', '它一閃一閃的，亮了又滅，亮了又滅。'],
          art: () => hillNight({ sx: 250, sy: 150, ss: 1.3, ls: 1.2 }) + hot('hilltop', '山頂', '<path d="M190 150 Q250 120 320 150 V170 H190Z" fill="transparent"/>') },
        { en: ['“How [mysterious]!” Lily whispers.', 'Nobody lives up there, and the old station has been closed for years.'], zh: ['「好神秘喔！」莉莉小聲地說。', '那裡沒有人住，舊的氣象站也已經關了好多年。'],
          art: () => hillNight({ sx: 270, sy: 150, ss: 1.1 }) + hot('station', '氣象站', '<rect x="250" y="120" width="40" height="30" fill="transparent"/>') + T(90, 270, 1.3, lily('worried'), { }) },
        { en: ['Lily is too [curious] to go back to bed.', 'She grabs her notebook and watches carefully. Soon, she [notices|notice] a [pattern].'], zh: ['莉莉太好奇了，根本睡不著。', '她拿起筆記本仔細地看，很快就發現了一個規律。'],
          art: () => nightRoom({ wx: 230 }) + T(110, 262, 1.05, lily('happy', { arm: 'hold' })) + hot('notebook', '筆記本', notebook(210, 215, .6, dd('sssllls', -34, -10) + dd('sssllls', -34, 14).replace(/#272241/g, '#8a8a99'), -8)) },
        { en: ['Three short [flashes|flash]. Three long flashes. Then three short flashes again.', '“Boba,” Lily says slowly, “I think someone is sending a [signal].”'], zh: ['三下短閃，三下長閃，然後又是三下短閃。', '「粉圓，」莉莉慢慢地說，「我覺得有人在發信號。」'],
          art: () => dark(`<rect x="40" y="30" width="320" height="130" rx="14" fill="#1f2a55"/>${flashRow('sss', 60, 70, 1.3)}${flashRow('lll', 160, 100, 1.3)}${flashRow('sss', 250, 130, 1.3)}`) + hot('signal', '信號', lightDot(330, 60, .8)) + T(110, 270, 1, lily('surprised', { arm: 'hold' })) + B(300, 266, 1, 'surprised') },
        { en: ['Boba squeaks once, as if she agrees.', 'Then the light goes out. Who is up there, and who is the signal for?'], zh: ['粉圓吱了一聲，好像在說「對」。', '然後，燈熄了。山上的人是誰？那個信號是要給誰的？'],
          art: () => hillNight({ sx: 250, sy: 150, ss: 1.3, on: false }) + tx(330, 110, '?', { s: 56, c: '#fff6b0' }) + T(90, 270, 1.2, lily('worried')) + B(170, 270, 1, 'surprised') }
      ],
      quiz: [
        { type: 'pic', q: 'What did Lily see on the hilltop?', z: '莉莉在山頂上看到什麼？', opts: [['a blinking light', () => lightDot(60, 70, 1.4), true], ['a kite', () => kite(60, 70, 1)], ['a rainbow', () => rainbow(60, 110, 50)]] },
        { type: 'txt', q: 'Why did Lily wake up?', z: '莉莉為什麼醒來？', opts: [['The squeaking stopped.', '吱吱聲停了。', true], ['It was morning.', '天亮了。'], ['Dad called her.', '爸爸叫她。']] },
        { type: 'txt', q: 'What was the light pattern?', z: '燈光的規律是什麼？', opts: [['three short, three long, three short', '三短、三長、三短', true], ['one long and one short', '一長一短'], ['two short and two long', '兩短兩長']] }
      ]
    },
    {
      id: 'bq02', series: 'bq', ep: 2, fit: 1, boba: 1, c: '#d9a02a', age: '11 歲', unit: U(2), zhT: '懂密碼的女孩',
      words: ['record', 'observe', 'morse code', 'decode', 'dot', 'dash', 'message', 'expert', 'recognize', 'partner'],
      pages: [
        { en: ['The Girl Who Knows Codes'], zh: ['懂密碼的女孩'],
          art: () => schoolBg() + T(150, 262, 1, lily('happy', { arm: 'hold' })) + T(250, 262, 1, maya('joy', { arm: 'wave' })) + hot('Morse code', '摩斯密碼', sign(200, 60, 'S O S', { w: 80, s: 16 })) },
        { en: ['The next morning, Lily walks to school with her notebook.', 'She [recorded|record] the strange light last night, but she does not know what it means.'], zh: ['第二天早上，莉莉帶著筆記本走路去學校。', '她昨晚把那個奇怪的燈光記下來了，可是不知道是什麼意思。'],
          art: () => schoolBg() + T(180, 262, 1.15, lily('worried', { arm: 'hold' })) + hot('notebook', '筆記本', notebook(260, 240, .5, dd('sssllls', -34, -10), 12)) },
        { en: ['In class, a new girl named Maya sits next to Lily.', 'She just moved to town, and her house is on the road near the hill.'], zh: ['上課時，一個叫小雨的新同學坐在莉莉旁邊。', '她剛搬來這個小鎮，家就在山邊那條路上。'],
          art: () => classBg() + T(140, 250, .95, lily('happy')) + T(270, 250, .95, maya('happy', { arm: 'wave' })) + desk(140, 270, 1) + desk(270, 270, 1) },
        { en: ['At lunch, Lily shows Maya her notes.', '“Last night, I [observed|observe] a light on the hilltop,” she says.'], zh: ['午餐時間，莉莉給小雨看她的筆記。', '「昨晚，我觀察到山頂上有一盞燈。」她說。'],
          art: () => classBg({ wall: '#fff3dc' }) + T(110, 262, 1, lily('happy', { arm: 'point' })) + T(290, 262, 1, maya('surprised')) + hot('notebook', '筆記本', notebook(200, 225, .55, dd('sssllls', -34, -10), -4)) },
        { en: ['Maya studies the page and her eyes light up.', '“I [recognize] this!” she says. “It is [Morse code]. I am kind of an [expert].”'], zh: ['小雨看著那一頁，眼睛亮了起來。', '「我認得這個！」她說，「這是摩斯密碼。我算是專家喔。」'],
          art: () => classBg() + T(280, 262, 1.1, maya('joy', { arm: 'up' })) + T(110, 262, 1, lily('surprised')) + hot('Morse code', '摩斯密碼', sign(200, 70, 'MORSE CODE', { w: 130, s: 13 })) },
        { en: ['“A short flash is a [dot], and a long flash is a [dash],” Maya explains.', '“Different dots and dashes make different letters.”'], zh: ['「短的閃光是點，長的閃光是劃。」小雨解釋。', '「不同的點和劃，會組成不同的字母。」'],
          art: () => `<rect width="400" height="280" fill="#2e5a48"/><rect x="24" y="24" width="352" height="200" rx="10" fill="#3b7059" stroke="#a8693a" stroke-width="8"/>` + hot('dot', '點', `<circle cx="100" cy="100" r="22" fill="#fff"/>` + tx(100, 160, 'dot', { s: 22, c: '#fff' })) + hot('dash', '劃', `<rect x="200" y="86" width="110" height="28" rx="14" fill="#ffd23f"/>` + tx(255, 160, 'dash', { s: 22, c: '#ffd23f' })) + T(70, 272, .7, maya('joy', { arm: 'point' })) },
        { en: ['Together, they [decode] the pattern.', 'Three dots make an S. Three dashes make an O. Then another S.'], zh: ['他們一起把那個規律解開了。', '三個點是 S，三個劃是 O，然後又是 S。'],
          art: () => classBg({ wall: '#fdf1dc' }) + morseCard(200, 130, 1.25, [['S', 'sss'], ['O', 'lll'], ['S', 'sss']]) + T(60, 270, .85, lily('joy')) + T(340, 270, .85, maya('joy')) },
        { en: ['S, O, S. “That is the most famous [message] in the world,” Maya says quietly.', 'It means: “Please help!”'], zh: ['S、O、S。「這是全世界最有名的訊息。」小雨輕輕地說。', '它的意思是：「請救救我！」'],
          art: () => dark(`${tx(200, 140, 'S O S', { s: 80, c: '#fff6b0' })}${flashRow('sss', 74, 180, 1)}${flashRow('lll', 160, 205, 1)}${flashRow('sss', 262, 180, 1)}`) + hot('message', '訊息', lightDot(340, 60, .8)) + T(60, 270, .8, lily('worried')) + T(340, 270, .8, maya('worried')) },
        { en: ['Lily looks at Maya. Maya looks at Lily.', '“We have to find out who sent it,” Lily says. “Will you be my [partner]?”'], zh: ['莉莉看著小雨，小雨也看著莉莉。', '「我們一定要查出是誰發的。」莉莉說，「你願意當我的搭檔嗎？」'],
          art: () => schoolBg() + T(145, 262, 1.1, lily('joy', { arm: 'hug' })) + T(255, 262, 1.1, maya('joy', { arm: 'hug' })) + sparkle(200, 100, 1) + heart(200, 150, 1) },
        { en: ['That night, the light flashes again: S, O, S.', 'Whoever is up there still needs help, and only two kids and one hamster know about it.'], zh: ['那天晚上，燈又閃了：S、O、S。', '不管山上是誰，他還是需要幫忙，而知道這件事的，只有兩個孩子和一隻倉鼠。'],
          art: () => nightRoom({ wx: 230 }) + bqCage(100, 262, .8, true, 'worried') + T(300, 262, 1, lily('worried', { arm: 'point' })) }
      ],
      quiz: [
        { type: 'pic', q: 'Which one is a dash?', z: '哪一個是「劃」？', opts: [['a dash', () => '<rect x="20" y="64" width="80" height="22" rx="11" fill="#e0a43a"/>', true], ['a dot', () => '<circle cx="60" cy="75" r="14" fill="#e0a43a"/>'], ['a star', () => sparkle(60, 75, 1.6)]] },
        { type: 'txt', q: 'What does S-O-S mean?', z: 'S-O-S 是什麼意思？', opts: [['Please help!', '請救救我！', true], ['Good night!', '晚安！'], ['Happy birthday!', '生日快樂！']] },
        { type: 'txt', q: 'Who knows Morse code?', z: '誰懂摩斯密碼？', opts: [['Maya', '小雨', true], ['Boba', '粉圓'], ['Dad', '爸爸']] }
      ]
    }
  );
})();
