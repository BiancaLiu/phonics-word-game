FINE.on();
/* 粉圓大冒險（11 歲連載，共 20 集）：山頂的神秘燈光。一集接一集，每集最後一頁是鉤子。
   角色：粉圓、莉莉、爸爸媽媽、陳奶奶（原本的）＋小雨 Maya、徐爺爺、麻糬、維克 Victor、蘭醫生（新的）。
   畫圖工具在 kit.js、kit2.js；下面這段 helper 從 ham.js 複製過來（粉圓、籠子、轉輪、家人）。
   ep = 第幾集；series = 'bq'；每本都有 boba:1，讀完照樣記進 pb_books。 */
(() => {
  const mapCard$w = (f, x, y, s = 1, mark) => f(x, y, s, mark) + T(x, y, s, `<path d="M-62 -30 q10 -12 22 -6 q10 8 0 18 q-14 8 -22 -12Z M-30 22 q14 -10 26 2 q-2 14 -18 12Z" fill="#a8cc8a" opacity=".7" g="n"/><path d="M-70 34 l7 -13 l7 13Z M-60 36 l6 -10 l6 10Z M-14 -34 l7 -13 l7 13Z" fill="#b08a5a" opacity=".8" g="n"/><path d="M56 -30 q5 -4 10 0 M58 -6 q5 -4 10 0 M56 26 q5 -4 10 0" stroke="#fff" stroke-width="1.800" fill="none"/><path d="M-90 -40 Q-60 -52 -90 -64" fill="none"/><path d="M-84 -58 H84 V58 H-84Z" fill="none" stroke="#b8863a" stroke-width="1" opacity=".7"/>`);
  const mapCard = (...a) => mapCard$w(mapCard$0, ...a);
  const ben = (...a) => RAW(() => ben$0(...a));
  const lily = (...a) => RAW(() => lily$0(...a));
  const leo = (...a) => RAW(() => leo$0(...a));
  const mom = (...a) => RAW(() => mom$0(...a));
  const dad = (...a) => RAW(() => dad$0(...a));
  const chen = (...a) => RAW(() => chen$0(...a));
  const maya = (...a) => RAW(() => maya$0(...a));
  const hsu = (...a) => RAW(() => hsu$0(...a));
  const victor = (...a) => RAW(() => victor$0(...a));
  const wen = (...a) => RAW(() => wen$0(...a));
  const lan = (...a) => RAW(() => lan$0(...a));
  const rao = (...a) => RAW(() => rao$0(...a));
  const hamster = (...a) => RAW(() => hamster$0(...a));
  const boba = (...a) => RAW(() => boba$0(...a));
  const { trainB: trainSide, rockB, mapHB, stairB, lensB, caveB, busIn, doorB, bulbB, coilB, cogB, redSunB, bananaB, rocketB, sailB, mirrorB, rulerB, lockBox } = BX;
  const hamster$0 = (m = 'happy', o = {}) => {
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
  const hamWheel = (x, y, s = 1, inner = '') => T(x, y, s, `<path d="M-30 1 L0 -54 L30 1" stroke="#8b94ad" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-36 1 H36" stroke="#8b94ad" stroke-width="5" stroke-linecap="round"/><circle cy="-56" r="50" fill="#a8e2f6" stroke="#2f9ae0" stroke-width="6"/><circle cy="-56" r="50" fill="none" stroke="#bfeaff" stroke-width="1.600" opacity=".9"/><g class="spin-slow"><g transform="translate(0 -56)">${R2(20).map(i => `<rect x="-5" y="-45" width="10" height="4" rx="1.500" fill="#fff" opacity=".75" transform="rotate(${i * 18})" g="n"/>`).join('')}${[0, 60, 120].map(a => `<path d="M0 -40 V40" stroke="#5ab8ea" stroke-width="2.600" opacity=".65" transform="rotate(${a})"/>`).join('')}</g></g><circle cy="-56" r="6.500" fill="#2f9ae0"/><circle cx="-1.600" cy="-58" r="2" fill="#fff" opacity=".9" g="n"/><path d="M-34 -80 Q-24 -96 -6 -98" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>${inner}`);
  const sandBath = (x, y, s = 1, inner = '') => T(x, y, s, `<path d="M-40 -24 H40 L34 0 H-34Z" fill="#c9ccd6"/><ellipse cy="-24" rx="40" ry="8" fill="#e9d4a6"/>${R2(10).map(i => `<circle cx="${-30 + i * 6.5}" cy="${-24 + (i % 3) * 2 - 2}" r="1.2" fill="#c8a970"/>`).join('')}${inner}`);
  const tunnel = (x, y, s = 1) => T(x, y, s, `<path d="M-40 0 V-24 Q-40 -38 -26 -38 H26 Q40 -38 40 -24 V0Z" fill="#5cc35a"/><ellipse cx="-40" cy="-16" rx="8" ry="16" fill="#2f7a3a"/>`);
  const waterBottle = (x, y, s = 1) => T(x, y, s, `<rect x="-10" y="-60" width="20" height="44" rx="8" fill="#bfe8fb" opacity=".9"/><rect x="-10" y="-40" width="20" height="24" rx="6" fill="#69c3ff"/><path d="M0 -16 L4 0" stroke="#9fa4b5" stroke-width="4" stroke-linecap="round"/>${drop(6, 8, 1)}`);
  const house = (x, y, s = 1) => T(x, y, s, `<path d="M-30 0 V-30 L0 -50 L30 -30 V0Z" fill="#e8b27a"/><path d="M-29 -20 H29 M-29 -10 H29 M-24 -33 H24" stroke="#b57a44" stroke-width="1.200" opacity=".7"/><path d="M-36 -27 L0 -56 L36 -27 L31 -22 L0 -46 L-31 -22Z" fill="#c4623e"/><path d="M-10 0 V-14 Q0 -26 10 -14 V0Z" fill="#4a2c1a"/><path d="M-12 0 V-14 Q0 -29 12 -14 V0" stroke="#f3d3a4" stroke-width="2.400" fill="none"/>${heart(0, -34, .5)}`);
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
  const ben$0 = (m = 'happy', o = {}) => kid({ hs: 'short', hair: '#2a1d16', top: '#3aa8f0', bot: '#33465a', skin: '#e9b48a', m, ...o });
  const lily$0 = (m = 'happy', o = {}) => kid({ hs: 'pony', hair: '#7a4a25', top: '#ff8fb1', skirt: '#8a63d2', m, ...o });
  const leo$0 = (m = 'happy', o = {}) => kid({ hs: 'curly', hair: '#2a1d16', top: '#5cc35a', bot: '#33465a', skin: '#b8794a', m, ...o });
  const W = { c: '#ece8e2', belly: '#ffffff', stripe: '#8b8b95' }; // 粉圓：白色、頭上一條灰線


  /* 粉圓系列第 2、3 集用到的人和東西 */
  const mom$0 = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bob', hair: '#3b2a20', top: '#8a63d2', skirt: '#33465a', m, ...o });
  const dad$0 = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#2a1d16', top: '#3aa8f0', bot: '#33465a', glasses: 1, m, ...o });
  const chen$0 = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bun', hair: '#d9dbe3', top: '#e0a43a', skirt: '#5a6b8a', glasses: 1, m, ...o });
  const boba$0 = (m = 'happy', o = {}) => hamster(m, { ...W, ...o });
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
  const maya$0 = (m = 'happy', o = {}) => kid({ hs: 'bob', hair: '#1f1a2e', top: '#ffd23f', bot: '#4a6fa5', skin: '#d9a273', glasses: 1, backpack: '#ef5a3c', m, ...o });
  const hsu$0 = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bald', hair: '#d9dbe3', top: '#5a7fb0', bot: '#6b5a4a', glasses: 1, beard: 1, m, ...o });
  /* 夜晚的山，山頂有小小的氣象站和一盞一閃一閃的燈 */
  const lightDot = (x, y, s = 1, on = true) => T(x, y, s, on ? `<g class="blinkL"><circle r="26" fill="#fff6b0" opacity=".28"/><circle r="14" fill="#fff6b0" opacity=".55"/><circle r="6" fill="#fffbe0"/><path d="M-34 0 H-20 M20 0 H34 M0 -34 V-20 M-24 -24 L-14 -14 M24 -24 L14 -14" stroke="#fff6b0" stroke-width="3" stroke-linecap="round"/></g>` : `<circle r="5" fill="#8d8a7a"/>`);
  const hillNight = (o = {}) => `${skyG('night')}${stars(46, 160)}<ellipse cx="180" cy="70" rx="240" ry="50" transform="rotate(-14 180 70)" fill="#7a8ae8" opacity=".5" g="b"/>${moonF(o.moonX ?? 330, 52, 18)}<path d="M0 176 Q60 130 130 154 Q200 112 270 146 Q340 116 400 138 V240 H0Z" fill="#33437c" opacity=".8" g="n"/>
    <path d="M0 210 Q90 150 190 168 T400 150 V280 H0Z" fill="#24325f"/>${[[24, 196, 1.2], [46, 188, .9], [70, 178, 1], [350, 158, 1], [372, 156, 1.3], [392, 154, .9]].map(([a, b, s]) => `<path transform="translate(${a} ${b}) scale(${s})" d="M0 -30 L9 -12 H5 L12 2 H-12 L-5 -12 H-9Z" fill="#1c2a50"/>`).join('')}<path d="M0 238 Q120 196 250 214 T400 206 V280 H0Z" fill="#1a2447"/><path d="M0 238 Q120 196 250 214 T400 206" stroke="#6a7ac0" stroke-width="1.600" fill="none" opacity=".55"/>${R2(30).map(i => `<path d="M${F1(H1(i, 171) * 400)} ${F1(236 + H1(i, 172) * 40)} q1 -7 3 -10 M${F1(H1(i, 171) * 400 + 3)} ${F1(236 + H1(i, 172) * 40)} q0 -5 -1 -8" stroke="#3a4a86" stroke-width="1.300" fill="none" opacity=".8"/>`).join('')}
    <ellipse cx="${o.lx ?? (o.sx ?? 262) + 12}" cy="${o.ly ?? (o.sy ?? 152) - 40}" rx="70" ry="56" fill="#fff2a8" opacity="${o.on === false ? 0 : .9}" g="b"/><g transform="translate(${o.sx ?? 262} ${o.sy ?? 152}) scale(${o.ss ?? 1})"><rect x="-16" y="-18" width="32" height="20" fill="#46578c"/><path d="M-21 -17 L0 -33 L21 -17Z" fill="#2c3a66"/><path d="M-21 -17 L0 -33 L21 -17" stroke="#8a9ad8" stroke-width="1.200" fill="none"/><rect x="-4" y="-10" width="8" height="12" fill="#1c2750"/><rect x="-13" y="-12" width="6" height="6" fill="#ffe9a0" opacity=".9"/><rect x="7" y="-12" width="6" height="6" fill="#ffe9a0" opacity=".9"/><path d="M12 -32 V-50" stroke="#5a6aa0" stroke-width="3"/></g>${lightDot(o.lx ?? (o.sx ?? 262) + 12, o.ly ?? (o.sy ?? 152) - 52, o.ls ?? 1, o.on !== false)}`;
  /* 窗外看出去的夜景（房間內） */
  const nightRoom = (o = {}) => { const w = o.wx ?? 230; return roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + `<rect x="${w - 8}" y="36" width="156" height="122" rx="12" fill="#10142e" opacity=".35" g="n"/><rect x="${w}" y="40" width="140" height="110" rx="10" fill="#141c3d"/><svg x="${w}" y="40" width="140" height="110" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice">${hillNight({ moonX: 70, sx: 250, sy: 160, ss: 1.2, on: o.on })}</svg><path d="M${w + 70} 40 V150 M${w} 95 H${w + 140}" stroke="#d9d2f0" stroke-width="5"/><rect x="${w}" y="40" width="140" height="110" rx="10" fill="none" stroke="#7a72a8" stroke-width="10" opacity=".7"/><rect x="${w}" y="40" width="140" height="110" rx="10" fill="none" stroke="#e9e4f5" stroke-width="6.500"/><rect x="${w - 10}" y="148" width="160" height="9" rx="4" fill="#9a764e"/><path d="M${w + 8} 214 L${w - 70} 280 H${w + 90} L${w + 132} 214Z" fill="#a8b4ff" opacity=".16" g="n"/>${o.dark === false ? '' : '<rect width="400" height="280" fill="#0d1230" opacity=".12"/>'}`; };
  const bqCage = (x, y, s = 1, still = false, m = 'happy') => cage(x, y, s, hamWheel(-70, -18, 1.1) + house(80, -18, 1.1) + (still ? B(-30, -18, .8, m) : T(-70, -18, 1.1, T(0, -14, .55, hamster(m, W), { c: 'shake' }))));
  const notebook = (x, y, s = 1, inner = '', r = 0) => T(x, y, s, `<g transform="rotate(${r})"><rect x="-44" y="-56" width="88" height="112" rx="6" fill="#fff8e1" stroke="#e0a43a" stroke-width="3"/><rect x="-44" y="-56" width="14" height="112" rx="4" fill="#e0a43a"/>${inner}</g>`);
  /* 摩斯密碼：dots = 'sss' 之類，s 短、l 長 */
  const dd = (code, x, y, c = '#272241') => { let cx = x; return code.split('').map(ch => { const out = ch === 's' ? `<circle cx="${cx + 4}" cy="${y}" r="4" fill="${c}"/>` : `<rect x="${cx}" y="${y - 4}" width="20" height="8" rx="4" fill="${c}"/>`; cx += ch === 's' ? 14 : 28; return out; }).join(''); };
  const flashRow = (code, x, y, s = 1) => T(x, y, s, dd(code, 0, 0, '#fff6b0'));
  const morseCard = (x, y, s = 1, rows = [['S', 'sss'], ['O', 'lll']]) => { const h = 20 + rows.length * 30; return T(x, y, s, `<rect x="-84" y="${-h / 2}" width="168" height="${h}" rx="10" fill="#fffdf4" stroke="#e0a43a" stroke-width="3"/>${rows.map(([ch, c], i) => tx(-60, -h / 2 + 34 + i * 30, ch, { s: 22, c: '#7a4a25' }) + dd(c, -30, -h / 2 + 26 + i * 30)).join('')}`); };
  const wheelStill = (x, y, s = 1) => hamWheel(x, y, s);
  /* ---- 第 3 集以後用的角色和道具 ---- */
  const victor$0 = (m = 'happy', o = {}) => kid({ hs: 'spiky', hair: '#2a1d16', top: '#e0603a', bot: '#33465a', skin: '#f2c08e', m, ...o });
  const wen$0 = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bald', hair: '#c9ccd6', top: '#6b8a5a', bot: '#4a4a5a', glasses: 1, m, ...o });
  const lan$0 = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bob', hair: '#2a1d16', top: '#ffffff', skirt: '#5a7fb0', coat: '#ffffff', m, ...o });
  const rao$0 = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#3b2a20', top: '#2c5aa0', bot: '#33465a', cap: '#2c5aa0', m, ...o });
  const mochi = (x, y, s = 1, m = 'happy') => T(x, y, s, cat(m));
  const pieceS = (x, y, s = 1, glow = true) => T(x, y, s, `${glow ? '<circle r="24" fill="#fff2a0" opacity="1" g="b" class="pulse"/>' : ''}<path d="M0 -10.500 L4 -6 L10 -6 L7.200 0 L10 6 L4 6 L0 10.500 L-4 6 L-10 6 L-7.200 0 L-10 -6 L-4 -6Z" fill="#d8dfee" stroke="#6f7a96" stroke-width="1.300" stroke-linejoin="round"/><path d="M0 -8 L2.800 -4.800 H7.200 L5 0 H0Z" fill="#fff" opacity=".7" g="n"/><circle r="5.200" fill="none" stroke="#9aa6c0" stroke-width=".9"/><circle r="3" fill="#7a86a4"/><circle cx="-.9" cy="-.9" r="1" fill="#fff" opacity=".8" g="n"/>`);
  const skyClock = (x, y, s = 1, n = 0) => T(x, y, s, `<circle cy="4" r="55" fill="#2a1a10" opacity=".25" g="n"/><circle r="53" fill="#c9963e" stroke="#6e4516" stroke-width="2"/><circle r="49.500" fill="none" stroke="#8a5f24" stroke-width="1"/>${R2(24).map(i => `<circle cx="${F1(51.300 * Math.cos(i * .2618))}" cy="${F1(51.300 * Math.sin(i * .2618))}" r="1.100" fill="#6e4516" g="n"/>`).join('')}<path d="M-44 -20 A48 48 0 0 1 4 -48" stroke="#fff0b8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/><circle r="43" fill="#fbf2da" stroke="#7a5420" stroke-width="1.600"/><circle r="38.500" fill="none" stroke="#d9bc7c" stroke-width="1"/>${R2(60).map(i => `<path d="M0 -41 V${i % 5 ? -39.600 : -37.600}" stroke="#7a5420" stroke-width="${i % 5 ? .6 : 1.300}" transform="rotate(${i * 6})"/>`).join('')}<circle r="14" fill="#f0dfae" stroke="#d9bc7c" stroke-width="1"/><path d="${R2(8).map(i => `M0 0 L${F1(13 * Math.cos(i * .785))} ${F1(13 * Math.sin(i * .785))}`).join(' ')}" stroke="#d9bc7c" stroke-width=".9"/>${[0, 1, 2, 3, 4].map(i => { const a = (-90 + i * 72) * Math.PI / 180, px = (Math.cos(a) * 28).toFixed(1), py = (Math.sin(a) * 28).toFixed(1); return i < n ? pieceS(px, py, .8, false) : `<circle cx="${px}" cy="${py}" r="6.500" fill="#e2cc94" opacity=".8" g="n"/><circle cx="${px}" cy="${py}" r="6.500" fill="none" stroke="#a87c34" stroke-width="1.300" stroke-dasharray="2.600 2"/>`; }).join('')}<path d="M0 0 L12 -14" stroke="#5a3a14" stroke-width="3.600" stroke-linecap="round"/><path d="M14.500 -17 L8.500 -13.500 L12.500 -9.500Z" fill="#5a3a14"/><circle r="4.200" fill="#c9963e" stroke="#5a3a14" stroke-width="1"/><path d="M-30 -14 Q-24 -30 -6 -35 Q-22 -24 -25 -9 Q-29 -8 -30 -14Z" fill="#fff" opacity=".55" g="n"/>`);
  const stationBld = (x, y, s = 1, lit = false) => T(x, y, s, `<rect x="-50" y="-50" width="100" height="50" fill="#e8eef6" stroke="#9fb0c8" stroke-width="3"/><path d="M-58 -50 L0 -84 L58 -50Z" fill="#5a7fb0"/><rect x="-10" y="-30" width="20" height="30" fill="#7a5a3a"/><rect x="-40" y="-40" width="22" height="18" fill="${lit ? '#ffe9a0' : '#b9c6d8'}"/><rect x="18" y="-40" width="22" height="18" fill="${lit ? '#ffe9a0' : '#b9c6d8'}"/><path d="M30 -84 V-120 M20 -110 L40 -110" stroke="#555b70" stroke-width="4"/><circle cx="30" cy="-122" r="6" fill="#ef5a3c"/>`);
  const lighthouse = (x, y, s = 1, beam = true) => T(x, y, s, `${beam ? '<defs><radialGradient id="lhBeam" gradientUnits="userSpaceOnUse" cx="0" cy="-140" r="300"><stop offset="0" stop-color="#fff8c0" stop-opacity=".85"/><stop offset=".45" stop-color="#fff3a8" stop-opacity=".45"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></radialGradient></defs><path d="M0 -140 L300 -190 V-100Z M0 -140 L-300 -190 V-100Z" fill="url(#lhBeam)"/><path d="M0 -140 L300 -164 V-124Z" fill="url(#lhBeam)"/>' : ''}<circle cy="-141" r="${beam ? 46 : 26}" fill="#fff2a0" opacity="${beam ? 1 : .6}" g="b"/><path d="M-26 0 L-16 -126 H16 L26 0Z" fill="#fdfbf6"/><path d="M-23.800 -28 H23.800 L22.500 -44 H-22.500Z M-20.900 -64 H20.900 L19.700 -80 H-19.700Z M-18.100 -100 H18.100 L16.900 -114 H-16.900Z" fill="#ef5a3c"/><path d="M4 -126 H16 L26 0 H10Z" fill="#3a3a6a" opacity=".13" g="n"/><path d="M-5 0 V-12 Q0 -19 5 -12 V0Z" fill="#6b4a2c"/><rect x="-3.500" y="-58" width="7" height="10" rx="3.500" fill="#5a86b0"/><rect x="-3.200" y="-96" width="6.400" height="9" rx="3.200" fill="#5a86b0"/><rect x="-23" y="-131" width="46" height="5.500" rx="1.500" fill="#4a5068"/><path d="M-22 -131 V-139 M-11 -131 V-139 M0 -131 V-139 M11 -131 V-139 M22 -131 V-139 M-23 -139 H23" stroke="#4a5068" stroke-width="1.400"/><rect x="-14" y="-153" width="28" height="22" fill="#ffeca8" stroke="#4a5068" stroke-width="2"/><path d="M-5 -153 V-131 M5 -153 V-131" stroke="#4a5068" stroke-width="1.300"/><path d="M-21 -152 Q-16 -170 0 -174 Q16 -170 21 -152Z" fill="#ef5a3c"/><path d="M0 -174 V-182" stroke="#4a5068" stroke-width="2.200"/><circle cy="-183" r="2.600" fill="#ffd23f"/>`);
  const mapCard$0 = (x, y, s = 1, mark) => T(x, y, s, `<rect x="-90" y="-64" width="180" height="128" rx="8" fill="#f6e7c0" stroke="#b8863a" stroke-width="4"/>${R2(7).map(i => `<path d="M${-80 + i * 26.6} -56 V56" stroke="#d9c08a" stroke-width="1.5"/>`).join('')}${R2(5).map(i => `<path d="M-82 ${-48 + i * 24} H82" stroke="#d9c08a" stroke-width="1.5"/>`).join('')}<path d="M50 -60 Q10 -20 40 10 Q70 40 30 60 H86 V-60Z" fill="#9fd0ee"/>${mark ? `<path d="M${mark[0] - 8} ${mark[1] - 8} l16 16 M${mark[0] + 8} ${mark[1] - 8} l-16 16" stroke="#ef3b2d" stroke-width="5" stroke-linecap="round"/>` : ''}`);
  const bus = (x, y, s = 1) => T(x, y, s, `<rect x="-70" y="-62" width="140" height="48" rx="10" fill="#ffb627"/>${[-52, -24, 4, 32].map(a => `<rect x="${a}" y="-54" width="22" height="18" rx="3" fill="#e6f4ff"/>`).join('')}<rect x="54" y="-54" width="12" height="26" rx="3" fill="#cfe8f8"/><circle cx="-40" cy="-12" r="11" fill="#272241"/><circle cx="42" cy="-12" r="11" fill="#272241"/><rect x="66" y="-26" width="6" height="8" fill="#fff6b0"/>`);
  const towerV = (x, y, s = 1) => T(x, y, s, `<path d="M-14 0 L-6 -110 H6 L14 0Z" fill="#8a96ad" stroke="#5a667d" stroke-width="3"/><path d="M-12 -30 H12 M-10 -60 H10 M-8 -90 H8" stroke="#5a667d" stroke-width="3"/><path d="M0 -110 V-140" stroke="#555b70" stroke-width="4"/><g class="shake"><path d="M-26 -134 H20 L28 -140 L20 -146 H-26 L-20 -140Z" fill="#ef5a3c"/></g>`);
  const caveBg = (lvl = 200) => { const [id, d] = gradV([[0, '#5ab0e0', .95], [1, '#16407c', .98]]); return `<rect width="400" height="280" fill="#151c30"/><path d="M0 280 V90 Q60 20 200 20 Q340 20 400 90 V280Z" fill="#33446c"/><ellipse cx="200" cy="130" rx="190" ry="110" fill="#8fc0f0" opacity=".7" g="b"/>${R2(26).map(i => { const X = H1(i, 201) * 400, Y = 40 + H1(i, 202) * (lvl - 60), r = 10 + H1(i, 203) * 20; return `<path d="M${F1(X - r)} ${F1(Y)} Q${F1(X - r * .6)} ${F1(Y - r * .6)} ${F1(X)} ${F1(Y - r * .5)} Q${F1(X + r * .8)} ${F1(Y - r * .4)} ${F1(X + r)} ${F1(Y + r * .1)}" stroke="${i % 2 ? '#5a70a4' : '#1f2a48'}" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`; }).join('')}<path d="M0 0 H400 V96 Q388 70 372 62 L362 96 L350 48 Q330 36 312 32 L304 74 L292 28 Q262 20 236 19 L228 52 L218 18 Q180 17 160 20 L150 62 L138 23 Q110 28 92 36 L84 84 L70 46 Q50 56 42 64 L34 100 L24 74 Q8 84 0 98Z" fill="#1a2238"/><path d="M302 74 L304 74 L306 40 M148 62 L150 62 L152 30 M82 84 L84 84 L87 44 M360 96 L362 96 L364 66" stroke="#7a94cc" stroke-width="1.600" fill="none" opacity=".7"/><defs>${d}</defs><rect y="${lvl}" width="400" height="${280 - lvl}" fill="url(#${id})"/><ellipse cx="200" cy="${lvl + 6}" rx="150" ry="16" fill="#e8faff" opacity=".8" g="b"/>${wavesF(lvl + 4, 277, 44)}`; };
  const aurora = () => { const k = gid('au'), Y = (x, d) => 118 + d + 30 * Math.sin(x * .026 + d * .02) + 10 * Math.sin(x * .08 + 1 + d); const band = (dy, H, c1, c2, op) => `<linearGradient id="${k}${dy + 99}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c2}" stop-opacity="0"/><stop offset=".45" stop-color="${c2}" stop-opacity="${op * .75}"/><stop offset=".86" stop-color="${c1}" stop-opacity="${op}"/><stop offset="1" stop-color="#fff" stop-opacity="${op * .8}"/></linearGradient>${R2(58).map(i => { const x = i * 7.2 - 8, h = H + 30 * Math.sin(i * .37 + dy) + 16 * H1(i, 241), a = Y(x, dy), b = Y(x + 7.7, dy); return `<path d="M${F1(x)} ${F1(a - h)} H${F1(x + 7.7)} V${F1(b)} L${F1(x)} ${F1(a)}Z" fill="url(#${k}${dy + 99})" opacity="${F1(.5 + .5 * H1(i, 242))}"/>`; }).join('')}`; return `<g><ellipse cx="200" cy="100" rx="250" ry="90" fill="#ff6a9a" opacity=".55" g="b"/>${band(-30, 96, '#ff5a7a', '#b04ad0', .55)}${band(14, 92, '#5cf0a0', '#ff6a9a', .6)}</g>`; };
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
  const hillDay = () => skyBg({ hills: false }) + `<path d="M0 180 Q60 146 130 166 Q220 126 300 154 Q350 134 400 146 V230 H0Z" fill="#a8d8a0" opacity=".85" g="n"/><path d="M0 220 Q120 130 260 170 T400 150 V280 H0Z" fill="#8fd16a"/>${[[330, 158, .9], [352, 155, .7], [60, 184, .8]].map(([a, b, s]) => treeF(a, b, s, '#5fae52')).join('')}<path d="M0 250 Q140 200 280 230 T400 220 V280 H0Z" fill="#7cc456"/>${R2(12).map(i => { const X = F1(H1(i, 231) * 400), Y = F1(244 + H1(i, 232) * 30); return `<path d="M${X} ${Y} v7" stroke="#4f9a40" stroke-width="1.200"/><circle cx="${X}" cy="${Y}" r="2.600" fill="${['#fff', '#ffe08a', '#ffc0d4'][i % 3]}" g="n"/><circle cx="${X}" cy="${Y}" r="1" fill="#ffb62a" g="n"/>`; }).join('')}`;
  const U = n => `粉圓大冒險 · 第 ${n} 集 / 20`;
  const dark = (inner) => `${skyG('night')}<ellipse cx="200" cy="130" rx="250" ry="150" fill="#6a7ae8" opacity=".55" g="b"/>${bokehF(16, '#a8b4ff', 0, 280, .5)}${stars(18, 270)}${inner}`;
  (window.STORIES = window.STORIES || []).push(
    {
      id: 'bq01', series: 'bq', ep: 1, fit: 1, boba: 1, c: '#3b4a8a', age: '11 歲', unit: U(1), zhT: '午夜，轉輪停了',
      words: ['wonder', 'stare', 'blink', 'flash', 'pattern', 'mysterious', 'hilltop', 'curious', 'signal', 'notice'],
      pages: [
        { en: ['The Midnight Wheel Stops'], zh: ['午夜，轉輪停了'],
          art: () => nightRoom() + bqCage(120, 262, .85) + hot('light', '燈光', lightDot(300, 96, .45)) },
        { en: ['Every night, Boba runs on its wheel for hours.', 'The squeaky sound is so familiar that Lily sleeps right through it.'], zh: ['粉圓每天晚上都會在轉輪上跑好幾個小時。', '那個吱吱聲太熟悉了，莉莉總是照樣睡著。'],
          art: () => nightRoom({ dark: true }) + bqCage(120, 262, .85) + bed(320, 262, .8, { blanket: '#8a63d2' }) + zzz(330, 170) },
        { en: ['But tonight, the squeaking suddenly stops.', 'Lily wakes up. Something feels wrong.'], zh: ['可是今晚，吱吱聲突然停了。', '莉莉醒了過來，覺得哪裡不對勁。'],
          art: () => nightRoom() + bqCage(110, 262, .85, true, 'surprised') + T(300, 262, .95, lily('surprised')) + bang(250, 120, .9) },
        { en: ['Boba is sitting very still beside its wheel.', 'It is [staring|stare] at the window with its tiny black eyes.'], zh: ['粉圓一動也不動地坐在轉輪旁邊。', '牠用小小的黑眼睛盯著窗戶看。'],
          art: () => nightRoom({ wx: 40, dark: true }) + hot('hamster', '倉鼠', cage(260, 262, 1.1, hamWheel(-70, -18, 1.1) + house(90, -18, 1.1) + B(-20, -18, 1, 'surprised'))) },
        { en: ['Lily [wonders|wonder] what Boba can see.', 'She tiptoes across the room and opens the curtain.'], zh: ['莉莉想知道粉圓看見了什麼。', '她踮著腳走過房間，拉開窗簾。'],
          art: () => nightRoom({ wx: 230 }) + `<path d="M206 26 H396" stroke="#a8733f" stroke-width="7" stroke-linecap="round"/><circle cx="204" cy="26" r="7" fill="#a8733f"/>` + hot('curtain', '窗簾', `<path d="M208 28 H252 Q246 92 226 112 Q236 140 240 176 H204Z" fill="#d9708f" stroke="#a84a68" stroke-width="2.4"/><path d="M219 30 Q220 80 214 170 M233 30 Q232 82 220 112 Q224 142 228 172" stroke="#a84a68" stroke-width="2.4" fill="none"/><path d="M206 110 H232" stroke="#ffcf3f" stroke-width="6" stroke-linecap="round"/><path d="M356 28 H394 V176 H364 Q366 100 356 28Z" fill="#d9708f" stroke="#a84a68" stroke-width="2.4"/><path d="M368 30 Q376 100 374 172 M382 30 V172" stroke="#a84a68" stroke-width="2.4" fill="none"/>`) + T(170, 262, 1.15, lily('happy', { arm: 'point' })) + bqCage(60, 262, .5, true) },
        { en: ['Far away, on the dark [hilltop], a tiny light is shining.', 'It is [blinking|blink] on and off, on and off.'], zh: ['遠遠的、黑黑的山頂上，有一個小小的光。', '它一閃一閃的，亮了又滅，亮了又滅。'],
          art: () => hillNight({ sx: 250, sy: 150, ss: 1.3, ls: 1.2 }) + hot('hilltop', '山頂', '<path d="M190 150 Q250 120 320 150 V170 H190Z" fill="transparent"/>') },
        { en: ['“How [mysterious]!” Lily whispers.', 'Nobody lives up there, and the old station has been closed for years.'], zh: ['「好神秘喔！」莉莉小聲地說。', '那裡沒有人住，舊的氣象站也已經關了好多年。'],
          art: () => hillNight({ sx: 270, sy: 150, ss: 1.1 }) + hot('station', '氣象站', '<rect x="250" y="120" width="40" height="30" fill="transparent"/>') + T(90, 270, 1.3, lily('worried'), { }) },
        { en: ['Lily is too [curious] to go back to bed.', 'She grabs her notebook and watches carefully. Soon, she [notices|notice] a [pattern].'], zh: ['莉莉太好奇了，根本睡不著。', '她拿起筆記本仔細地看，很快就發現了一個規律。'],
          art: () => nightRoom({ wx: 230 }) + T(130, 262, 1.05, lily('happy', { arm: 'hold' })) + hot('notebook', '筆記本', notebook(200, 200, .9, dd('sssllls', -34, -10) + dd('sssllls', -34, 14).replace(/#272241/g, '#8a8a99'), -8)) },
        { en: ['Three short [flashes|flash]. Three long flashes. Then three short flashes again.', '“Boba,” Lily says slowly, “I think someone is sending a [signal].”'], zh: ['三下短閃，三下長閃，然後又是三下短閃。', '「粉圓，」莉莉慢慢地說，「我覺得有人在發信號。」'],
          art: () => dark(`<rect x="40" y="30" width="320" height="130" rx="14" fill="#1f2a55"/>${flashRow('sss', 60, 70, 1.3)}${flashRow('lll', 160, 100, 1.3)}${flashRow('sss', 250, 130, 1.3)}`) + hot('signal', '信號', lightDot(330, 60, .8)) + T(110, 270, 1, lily('surprised', { arm: 'hold' })) + B(300, 266, 1, 'surprised') },
        { en: ['Boba squeaks once, as if it agrees.', 'Then the light goes out. Who is up there, and who is the signal for?'], zh: ['粉圓吱了一聲，好像在說「對」。', '然後，燈熄了。山上的人是誰？那個信號是要給誰的？'],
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
          art: () => classBg({ wall: '#fff3dc' }) + T(110, 262, 1, lily('happy', { arm: 'point' })) + T(290, 262, 1, maya('surprised')) + hot('notebook', '筆記本', notebook(200, 230, .8, dd('sssllls', -34, -10), -4)) },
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
    },
    {
      id: 'bq03', series: 'bq', ep: 3, fit: 1, boba: 1, c: '#c0603a', age: '11 歲', unit: U(3), zhT: '山上的求救',
      words: ['urgent', 'rescue', 'report', 'permission', 'reply', 'hike', 'trail', 'gate', 'locked', 'anxious'],
      pages: [
        { en: ['SOS on the Hill'], zh: ['山上的求救'], art: () => hillNight({ sx: 250, sy: 150, ss: 1.3, ls: 1.2 }) + T(80, 270, 1.2, lily('worried')) + T(150, 270, 1, maya('worried')) },
        { en: ['At breakfast, Lily tells Mom and Dad about the light.', '“Someone on the hill may need help,” she says. “It is [urgent]!”'], zh: ['吃早餐時，莉莉把燈光的事告訴爸爸媽媽。', '「山上可能有人需要幫忙，」她說，「很緊急！」'],
          art: () => kitchenBg({ win: false }) + T(110, 262, 1, lily('worried', { arm: 'point' })) + T(240, 262, 1, mom('surprised')) + T(335, 262, 1, dad('surprised')) },
        { en: ['Dad checks his phone and makes a [report] to the town office.', 'But the office is closed until Monday.'], zh: ['爸爸看看手機，向鎮公所通報。', '可是鎮公所要到星期一才上班。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + T(160, 262, 1.1, dad('worried', { arm: 'hold' })) + phone(250, 170, 1.2, tx(0, 0, '...', { s: 16 })) + hot('calendar', '日曆', calendar(300, 60)) },
        { en: ['“A [rescue] is a job for adults,” Dad says. “But we can drive up and check on Saturday.”', 'Mom gives her [permission], if everyone stays together.'], zh: ['「救援是大人的工作，」爸爸說，「不過星期六我們可以開車上去看看。」', '媽媽答應了，條件是大家都要待在一起。'],
          art: () => kitchenBg({ win: false }) + T(120, 262, 1, mom('happy', { arm: 'point' })) + T(220, 262, 1, dad('happy')) + T(320, 262, 1, lily('joy', { arm: 'up' })) + sparkle(320, 110, .8) },
        { en: ['That night, Lily and Maya try to [reply].', 'They flash a flashlight three times, and far away, the hill light flashes back twice!'], zh: ['那天晚上，莉莉和小雨試著回信號。', '她們用手電筒閃三下，遠遠的山上也回了兩下！'],
          art: () => nightRoom({ wx: 230 }) + T(110, 262, 1, lily('surprised', { arm: 'hold' })) + T(180, 262, .95, maya('surprised')) + T(165, 160, 1, flashlight(-15)) },
        { en: ['On Saturday morning, they begin to [hike] up the steep [trail].', 'Boba rides in a warm travel box in Lily’s backpack, because it saw the light first.'], zh: ['星期六早上，他們開始爬那條陡陡的山路。', '粉圓坐在莉莉背包裡暖暖的旅行盒中，因為最早看到燈光的就是牠。'],
          art: () => campBg() + `<path d="M40 270 Q160 230 230 200 T330 150" stroke="#c9a56a" stroke-width="26" fill="none" stroke-linecap="round"/>` + hot('trail', '山路', '<path d="M40 270 Q160 230 230 200 T330 150" stroke="transparent" stroke-width="30" fill="none"/>') + T(130, 250, .6, dad('happy')) + T(175, 238, .55, lily('happy', { backpack: '#ef5a3c' })) + T(215, 224, .55, maya('happy')) },
        { en: ['At the top, they find a tall metal [gate].', 'It is [locked], and a sign says: CLOSED.'], zh: ['爬到山頂，他們看到一道高高的鐵門。', '門鎖著，上面的牌子寫著：關閉中。'],
          art: () => hillDay() + hot('gate', '大門', gateS(200, 250, 1.3)) + T(60, 262, .8, lily('worried')) + T(340, 262, .8, maya('worried')) },
        { en: ['Lily feels [anxious]. “What if we are too late?”', 'Maya takes her hand. “We are not too late. Let’s look for another way.”'], zh: ['莉莉很焦慮：「萬一我們來晚了呢？」', '小雨握住她的手：「不會太晚的，我們再找別的辦法。」'],
          art: () => hillDay() + T(150, 262, 1.3, lily('worried', { arm: 'hug' })) + T(250, 262, 1.3, maya('happy', { arm: 'hug' })) + heart(200, 120, 1) },
        { en: ['Suddenly, Boba squeaks and presses its nose against the box.', 'Through a dusty window, a pair of green eyes is watching them.'], zh: ['突然，粉圓吱吱叫，把鼻子貼在盒子上。', '灰灰的窗戶後面，有一雙綠色的眼睛正看著他們。'],
          art: () => hillDay() + stationBld(280, 240, 1.5, false) + `<g transform="translate(236 192)"><ellipse cx="-4" cy="0" rx="4" ry="6" fill="#5cc35a"/><ellipse cx="8" cy="0" rx="4" ry="6" fill="#5cc35a"/></g>` + T(90, 266, 1.1, lily('surprised', { arm: 'hold' })) + B(150, 270, .7, 'surprised') },
        { en: ['A small orange cat jumps onto the window sill and meows loudly.', 'Then a weak voice calls from inside: “Hello? Is somebody there?”'], zh: ['一隻橘色的小貓跳上窗台，大聲喵喵叫。', '接著，屋子裡傳來微弱的聲音：「哈囉？有人在嗎？」'],
          art: () => hillDay() + stationBld(280, 240, 1.5, true) + mochi(240, 218, .5, 'surprised') + bub(110, 140, 'Hello? Anyone?', 150) + T(70, 266, 1, lily('joy', { arm: 'up' })) + T(130, 266, 1, maya('joy', { arm: 'up' })) }
      ],
      quiz: [
        { type: 'txt', q: 'Why did Lily’s family wait until Saturday?', z: '為什麼莉莉一家要等到星期六？', opts: [['The town office was closed.', '鎮公所休息。', true], ['It was raining.', '在下雨。'], ['Boba was asleep.', '粉圓在睡覺。']] },
        { type: 'pic', q: 'What was on the gate?', z: '大門上有什麼？', opts: [['a lock', () => '<rect x="38" y="70" width="44" height="34" rx="6" fill="#ffd23f" stroke="#b8863a" stroke-width="3"/><path d="M46 70 V56 Q60 40 74 56 V70" stroke="#8a96ad" stroke-width="6" fill="none"/>', true], ['a kite', () => kite(60, 75, 1)], ['a rainbow', () => rainbow(60, 110, 50)]] },
        { type: 'txt', q: 'Who was watching from the window?', z: '誰在窗戶後面看他們？', opts: [['a small orange cat', '一隻橘色小貓', true], ['a big dog', '一隻大狗'], ['a brown owl', '一隻棕色貓頭鷹']] }
      ]
    },
    {
      id: 'bq04', series: 'bq', ep: 4, fit: 1, boba: 1, c: '#5a7fb0', age: '11 歲', unit: U(4), zhT: '九霄氣象站',
      words: ['weather station', 'retired', 'sprained', 'instrument', 'barometer', 'forecast', 'generator', 'grateful', 'battery', 'welcome'],
      pages: [
        { en: ['Cloud Nine Station'], zh: ['九霄氣象站'], art: () => hillDay() + stationBld(200, 250, 1.8, true) + cloud(80, 50, 1) + cloud(320, 70, .8) },
        { en: ['“Please come in,” says the voice. “The key is under the flowerpot!”', 'Dad opens the gate, and everyone hurries inside.'], zh: ['「請進來，」那個聲音說，「鑰匙在花盆底下！」', '爸爸把大門打開，大家趕快跑進去。'],
          art: () => hillDay() + gateS(200, 250, 1.1) + hot('flowerpot', '花盆', potPlant(330, 262, 1)) + T(110, 266, .9, dad('happy', { arm: 'point' })) },
        { en: ['The voice belongs to Mr. Hsu, a [retired] weather scientist.', 'He lives alone at the [weather station] with his cat, Mochi.'], zh: ['那個聲音是徐爺爺的，他是退休的氣象科學家。', '他和他的貓麻糬，一起住在氣象站裡。'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'day', winX: 250 }) + T(130, 262, 1.15, hsu('happy', { arm: 'wave' })) + mochi(300, 262, .9, 'happy') },
        { en: ['Last week, he [sprained] his ankle in a storm and could not walk down the hill.', 'His phone [battery] was dead, and the [generator] had no fuel.'], zh: ['上星期，他在暴風雨裡扭傷了腳踝，沒辦法走下山。', '他的手機沒電了，發電機也沒油了。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false, dark: 1 }) + T(150, 262, 1.1, hsu('sad', { arm: 'hold' })) + hot('battery', '電池', phone(290, 190, 1.1, tx(0, 0, '0%', { s: 14, c: '#ef3b2d' }))) + hot('generator', '發電機', tank(340, 262, 1, 'EMPTY')) },
        { en: ['“So I used the last bit of power for a lamp,” he says.', '“Every night, I sent S.O.S. and hoped somebody would see it.”'], zh: ['「所以我把最後一點電拿來點燈，」他說。', '「每天晚上，我都發出 S.O.S.，希望有人看到。」'],
          art: () => hillNight({ sx: 270, sy: 160, ss: 1.4, ls: 1.3 }) + T(90, 270, 1.1, hsu('sad')) },
        { en: ['Dad fills the generator, and the lights come on.', '“I am so [grateful],” says Mr. Hsu. “Your hamster saw my light before anyone else did!”'], zh: ['爸爸把發電機加滿油，燈就亮了。', '「我真感激，」徐爺爺說，「你們的倉鼠比誰都早看到我的燈！」'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'day', winX: 260 }) + T(110, 262, 1, dad('happy', { arm: 'hold' })) + T(230, 262, 1.1, hsu('joy')) + B(320, 262, .9, 'joy') + sparkle(200, 70, .8) },
        { en: ['Mochi sniffs the travel box, but Mr. Hsu gently picks her up.', '“Be polite, Mochi. Our guest is a hero. [Welcome] to Cloud Nine!”'], zh: ['麻糬湊過去聞旅行盒，徐爺爺輕輕把牠抱起來。', '「要有禮貌喔，麻糬。我們的客人是英雄。歡迎來到九霄！」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + T(150, 262, 1.15, hsu('happy', { arm: 'hold' })) + mochi(150, 150, .5, 'surprised') + T(290, 262, .9, lily('happy', { arm: 'hold' })) + B(330, 262, .7, 'happy') },
        { en: ['Inside, the walls are full of [instruments|instrument] with dials and needles.', 'One of them is a [barometer], which measures the air.'], zh: ['屋子裡，牆上掛滿了有刻度和指針的儀器。', '其中一個是氣壓計，用來量空氣的壓力。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + hot('instrument', '儀器', thermo(70, 200, 1.1, .5) + T(130, 130, .8, `<circle r="30" fill="#fff" stroke="#8a96ad" stroke-width="5"/><path d="M0 0 L16 -14" stroke="#ef3b2d" stroke-width="3"/>`)) + hot('barometer', '氣壓計', T(260, 130, 1.2, `<circle r="36" fill="#f6ecd2" stroke="#b8863a" stroke-width="6"/><path d="M0 0 L-18 10" stroke="#ef3b2d" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="#272241"/>`)) + T(330, 270, .8, maya('surprised')) },
        { en: ['Mr. Hsu taps the glass. “Look, the needle is falling too fast.”', '“My old [forecast] says something big is coming, but I cannot prove it yet.”'], zh: ['徐爺爺輕敲玻璃：「你們看，指針掉得太快了。」', '「我以前的預報說有大事要來，可是我還沒辦法證明。」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + T(150, 140, 2, `<circle r="36" fill="#f6ecd2" stroke="#b8863a" stroke-width="6"/><path d="M0 0 L-24 12" stroke="#ef3b2d" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="#272241"/>`) + T(300, 262, 1.1, hsu('worried', { arm: 'point' })) },
        { en: ['“To be sure, I need my Sky Clock,” he says.', '“But it is broken, and its five silver pieces are gone.”'], zh: ['「要確定的話，我需要我的天空時鐘，」他說。', '「可是它壞了，五個銀色零件也不見了。」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + T(110, 262, 1.1, hsu('sad', { arm: 'point' })) + T(280, 262, .95, lily('surprised')) + T(340, 262, .9, maya('surprised')) },
        { en: ['He points to a dusty glass box on a shelf.', 'It is empty, except for five tiny holes. “Without those pieces, nobody can see the storm coming.”'], zh: ['他指著架子上一個滿是灰塵的玻璃盒。', '裡面空空的，只有五個小洞。「沒有那些零件，就沒有人能提早看到風暴。」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + skyClock(200, 150, 1.6, 0) + T(70, 270, .9, lily('worried')) + T(330, 270, 1, hsu('worried')) }
      ],
      quiz: [
        { type: 'txt', q: 'Why did Mr. Hsu flash the light every night?', z: '徐爺爺為什麼每天晚上閃燈？', opts: [['He needed help.', '他需要幫忙。', true], ['He liked the dark.', '他喜歡黑暗。'], ['He was fishing.', '他在釣魚。']] },
        { type: 'pic', q: 'Which one is a battery problem?', z: '哪一個是電池的問題？', opts: [['a dead phone', () => phone(60, 80, 1.5, tx(0, 0, '0%', { s: 14, c: '#ef3b2d' })), true], ['a flower', () => flower(60, 100)], ['a cat', () => T(60, 110, 2, cat('happy'))]] },
        { type: 'txt', q: 'What does the barometer show?', z: '氣壓計顯示什麼？', opts: [['The needle is falling too fast.', '指針掉得太快。', true], ['It is lunchtime.', '午餐時間到了。'], ['A cat is hungry.', '貓餓了。']] }
      ]
    },
    {
      id: 'bq05', series: 'bq', ep: 5, fit: 1, boba: 1, c: '#b8863a', age: '11 歲', unit: U(5), zhT: '天空時鐘',
      words: ['pressure', 'accurate', 'device', 'mechanism', 'gear', 'valuable', 'ordinary', 'century', 'countdown', 'scatter'],
      pages: [
        { en: ['The Sky Clock'], zh: ['天空時鐘'], art: () => roomBg({ wall: '#e3e8f2', win: false }) + skyClock(200, 170, 2.2, 0) + sparkle(120, 60, 1) + sparkle(290, 90, .8, '#ffd23f', .5) },
        { en: ['Mr. Hsu carries a wooden box to the table and opens it.', 'Inside is a round brass [device] with a glass face and five empty holes.'], zh: ['徐爺爺把一個木盒搬到桌上打開。', '裡面是一個圓圓的黃銅裝置，有玻璃面板和五個空洞。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + table(200, 262, 1.5, '') + hot('device', '裝置', skyClock(200, 150, 1.3, 0)) + T(90, 262, 1, lily('surprised')) + T(320, 262, 1, hsu('happy', { arm: 'point' })) },
        { en: ['“It is not an [ordinary] clock,” he explains.', '“It does not tell time. It tells the weather, and it is the most [accurate] storm detector ever made.”'], zh: ['「這不是普通的鐘，」他解釋。', '「它不報時間，它報天氣，是有史以來最準確的風暴偵測器。」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + skyClock(110, 140, 1.5, 0) + T(290, 262, 1.1, hsu('happy', { arm: 'hold' })) + cloud(250, 60, .8) + bolt(330, 90, .8) },
        { en: ['It feels the air [pressure], the weight of the air above us.', 'When the pressure drops, a storm may be near.'], zh: ['它能感覺氣壓，也就是我們上方空氣的重量。', '氣壓往下掉的時候，風暴可能就快來了。'],
          art: () => skyBg() + cloud(90, 60, 1.2) + hot('pressure', '壓力、氣壓', `<rect x="136" y="0" width="128" height="150" fill="#fff" opacity=".38"/>${[160, 200, 240].map(x => `<path d="M${x - 7} 14 V92 H${x - 17} L${x} 118 L${x + 17} 92 H${x + 7} V14Z" fill="#3aa8f0" stroke="#1f6fb0" stroke-width="2.4"/>`).join('')}${tx(200, 138, 'air', { s: 22, c: '#1f6fb0' })}`) + T(200, 274, .95, lily('surprised', { arm: 'cheer' })) },
        { en: ['Inside, a delicate [mechanism] turns many small [gears].', 'But it only works when all five silver pieces are in place.'], zh: ['裡面有一個精巧的機械結構，轉動許多小齒輪。', '但是五個銀色零件都裝好，它才能運作。'],
          art: () => dark(`<g class="spin">${R2(8).map(i => `<rect x="-6" y="-44" width="12" height="14" fill="#cfd6e6" transform="translate(120 130) rotate(${i * 45})"/>`).join('')}<circle cx="120" cy="130" r="32" fill="#cfd6e6" stroke="#8b94ad" stroke-width="4"/><circle cx="120" cy="130" r="8" fill="#8b94ad"/></g>`) + hot('gear', '齒輪', `<g class="spin">${R2(8).map(i => `<rect x="-5" y="-34" width="10" height="12" fill="#e0a43a" transform="translate(250 100) rotate(${i * 45})"/>`).join('')}<circle cx="250" cy="100" r="24" fill="#e0a43a" stroke="#b8863a" stroke-width="4"/><circle cx="250" cy="100" r="6" fill="#7a5420"/></g>`) + skyClock(330, 210, .7, 0) },
        { en: ['“My teacher built it more than a [century] ago,” says Mr. Hsu.', '“Each piece is [valuable], so he hid them around town for safekeeping.”'], zh: ['「我的老師在一百多年前做了它，」徐爺爺說。', '「每個零件都很珍貴，所以他把它們藏在鎮上各處保管。」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + hot('century', '一百年', T(110, 150, 1.2, `<rect x="-40" y="-50" width="80" height="100" rx="6" fill="#d9c08a" stroke="#a8693a" stroke-width="4"/>${tx(0, -8, '100', { s: 30, c: '#7a4a25' })}${tx(0, 20, 'years', { s: 16, c: '#7a4a25' })}`)) + hot('valuable', '珍貴的', pieceS(250, 150, 2)) + T(335, 262, .9, hsu('happy', { arm: 'point' })) },
        { en: ['“Over the years, the pieces were [scattered|scatter], and I forgot where they went.”', 'Mr. Hsu sighs. “I thought we would never need the clock again.”'], zh: ['「這些年來，零件被分散各地，我也忘了它們在哪裡。」', '徐爺爺嘆了一口氣：「我以為我們再也用不到這個鐘了。」'],
          art: () => `<rect width="400" height="280" fill="#f2e8d0"/>` + R2(5).map(i => pieceS(50 + i * 75, 80 + (i % 2) * 90 + (i * 13) % 30, 1.4, false)).join('') + `<path d="M40 150 Q200 110 360 160" stroke="#b8863a" stroke-width="2" stroke-dasharray="6 6" fill="none"/>` + T(200, 262, 1.1, hsu('sad')) },
        { en: ['He taps the barometer. “The air pressure is dropping just like before the great storm of long ago.”', '“If I am right, a giant storm will reach our island in twenty days.”'], zh: ['他敲敲氣壓計：「氣壓正在往下掉，跟很久以前那場大風暴之前一模一樣。」', '「如果我沒猜錯，二十天後，一場巨大的風暴會到我們的島上。」'],
          art: () => stormSky() + rainDrops(30, 0, 400, 20, 270, '#cfe3ff') + T(200, 150, 1.6, hurricaneMap(0, 0, 1)) },
        { en: ['Lily draws a big calendar on the wall.', '“Then let us start the [countdown],” she says. “Twenty days left!”'], zh: ['莉莉在牆上畫了一個大大的日曆。', '「那我們就開始倒數吧，」她說，「還剩二十天！」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + hot('countdown', '倒數', T(200, 140, 1.5, `<rect x="-60" y="-56" width="120" height="100" rx="8" fill="#fff" stroke="#e0cfb4" stroke-width="3"/><rect x="-60" y="-56" width="120" height="24" rx="8" fill="#ef5a3c"/>${tx(0, -38, 'DAYS LEFT', { s: 12, c: '#fff' })}${tx(0, 20, '20', { s: 50, c: '#ef5a3c' })}`)) + T(70, 262, 1, lily('joy', { arm: 'up' })) + T(330, 262, 1, maya('joy', { arm: 'up' })) },
        { en: ['Maya turns to the last page of the old notebook and reads one short line:', '“Piece One shines where winners stand.” Lily gasps. “That is our school’s trophy case!”'], zh: ['小雨翻到舊筆記本的最後一頁，念出一行短短的字：', '「第一片在贏家站的地方發光。」莉莉倒抽一口氣：「那是我們學校的獎盃櫃！」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + T(150, 262, 1.1, maya('surprised', { arm: 'hold' })) + hot('notebook', '筆記本', notebook(230, 200, .8, tx(0, 0, '1', { s: 30, c: '#ef5a3c' }), 8)) + T(330, 262, 1, lily('surprised')) + bang(200, 70, 1) }
      ],
      quiz: [
        { type: 'txt', q: 'What does the Sky Clock tell?', z: '天空時鐘告訴我們什麼？', opts: [['the weather', '天氣', true], ['the time', '時間'], ['the date', '日期']] },
        { type: 'txt', q: 'How many silver pieces are missing?', z: '少了幾個銀色零件？', opts: [['five', '五個', true], ['three', '三個'], ['ten', '十個']] },
        { type: 'txt', q: 'Where is Piece One?', z: '第一片在哪裡？', opts: [['in the school trophy case', '在學校的獎盃櫃', true], ['in the park', '在公園'], ['at the beach', '在海邊']] }
      ]
    },
    {
      id: 'bq06', series: 'bq', ep: 6, fit: 1, boba: 1, c: '#d9a02a', age: '11 歲', unit: U(6), zhT: '獎盃櫃的謎題',
      words: ['puzzle', 'riddle', 'clue', 'combination', 'engraved', 'inscription', 'reflection', 'polish', 'hidden', 'solve'],
      pages: [
        { en: ['The Trophy Case Puzzle'], zh: ['獎盃櫃的謎題'], art: () => schoolBg() + T(150, 262, 1, lily('happy', { arm: 'point' })) + T(250, 262, 1, maya('joy')) + hot('puzzle', '謎題', tx(200, 70, '?', { s: 60, c: '#ef5a3c' })) },
        { en: ['At lunch break, Mrs. Gao opens the trophy case for Lily and Maya.', '“Good luck,” she smiles. “I hear this is a real [puzzle].”'], zh: ['午休時間，高老師幫莉莉和小雨打開獎盃櫃。', '「祝你們好運，」她笑著說，「聽說這是個很難的謎題。」'],
          art: () => classBg({ wall: '#fff3dc' }) + trophyCase(200, 262, 1.5) + T(80, 262, 1, mom('happy', { skirt: '#8a63d2' })) + T(330, 262, .9, lily('happy')) },
        { en: ['Behind the glass, Lily sees an old golden cup.', 'In its shiny [reflection], she notices something odd: the letters are backward.'], zh: ['玻璃後面，莉莉看到一個舊的金盃。', '從閃亮的倒影裡，她發現一件怪事：字都是反過來的。'],
          art: () => classBg({ wall: '#fff3dc' }) + hot('reflection', '倒影', T(200, 200, 2, `<path d="M-14 -50 H14 V-30 Q14 -14 0 -10 Q-14 -14 -14 -30Z" fill="#ffd23f"/><rect x="-4" y="-10" width="8" height="12" fill="#e0a43a"/><rect x="-14" y="2" width="28" height="6" fill="#a8693a"/>${tx(0, -28, 'ƨiɿɘɿ', { s: 8, c: '#7a4a25' })}`)) + T(70, 262, 1, lily('surprised')) + T(340, 262, 1, maya('happy')) },
        { en: ['A tiny [inscription] is [engraved] on the bottom of the cup.', 'Maya holds up her pocket mirror to read it.'], zh: ['金盃的底部刻著一行小小的字。', '小雨拿出口袋裡的小鏡子，才讀得出來。'],
          art: () => classBg({ wall: '#fff3dc' }) + hot('inscription', '刻文', T(200, 150, 1.8, `<ellipse rx="40" ry="14" fill="#ffd23f" stroke="#e0a43a" stroke-width="3"/>${tx(0, 4, 'ƨ i ɿ ɘ ɿ', { s: 12, c: '#7a4a25' })}`)) + T(110, 262, 1, lily('happy', { arm: 'hold' })) + T(300, 262, 1, maya('joy', { arm: 'hold' })) },
        { en: ['It is a [riddle]: “I have hands, but I cannot clap. What am I?”', 'Lily smiles. She loves a good [clue].'], zh: ['那是一個謎語：「我有手，可是不能拍手。我是什麼？」', '莉莉笑了，她最愛這種線索了。'],
          art: () => classBg({ wall: '#fff3dc' }) + hot('riddle', '謎語', T(200, 120, 1.4, `<rect x="-90" y="-30" width="180" height="60" rx="10" fill="#fffbe6" stroke="#e0a43a" stroke-width="3"/>${tx(0, -6, 'I have hands,', { s: 15, c: '#7a4a25' })}${tx(0, 16, 'but I cannot clap.', { s: 15, c: '#7a4a25' })}`)) + T(110, 262, 1, lily('happy')) + T(300, 262, 1, maya('surprised')) },
        { en: ['“A clock!” Maya shouts. “She loves to [solve] a riddle, and so do I.”', 'They look up at the school clock. The bell time is written below: 8:15.'], zh: ['「是時鐘！」小雨大叫。「我最愛解謎了，莉莉也是。」', '她們抬頭看學校的時鐘，下面寫著上課鐘聲的時間：8:15。'],
          art: () => classBg({ wall: '#fff3dc' }) + wallClock(200, 90, 2.2, 8.25) + tx(200, 160, '8 : 15', { s: 26, c: '#ef5a3c' }) + T(80, 262, 1, lily('joy', { arm: 'up' })) + T(320, 262, 1, maya('joy', { arm: 'up' })) },
        { en: ['Under the cup, there is a [hidden] drawer with a [combination] lock.', 'It needs three numbers.'], zh: ['金盃底下有一個隱藏的小抽屜，上面有密碼鎖。', '需要三個數字。'],
          art: () => classBg({ wall: '#fff3dc' }) + hot('hidden', '隱藏的', lockBox(200, 196, 1.7)) + hot('combination', '密碼組合', tx(200, 80, '? ? ?', { s: 40, c: '#8a63d2' })) },
        { en: ['Lily turns the dial: eight, one, five.', 'Click! The little drawer slides open.'], zh: ['莉莉轉動數字盤：八、一、五。', '喀噠！小抽屜滑開了。'],
          art: () => classBg({ wall: '#fff3dc' }) + hot('combination', '密碼組合', lockBox(216, 190, 1.7, ['8', '1', '5'], 1)) + sparkle(216, 106, 1) + T(64, 266, 1, lily('joy', { arm: 'up' })) },
        { en: ['Inside lies a small silver piece, covered with dust.', 'Maya helps Lily [polish] it until it shines.'], zh: ['裡面躺著一片小小的銀色零件，蓋滿了灰塵。', '小雨幫莉莉把它擦亮，擦到發光。'],
          art: () => classBg({ wall: '#fff3dc' }) + hot('polish', '擦亮', pieceS(200, 150, 3)) + T(90, 262, 1, lily('joy', { arm: 'hold' })) + T(310, 262, 1, maya('joy', { arm: 'hold' })) },
        { en: ['On the back, a line is carved: “Follow the song of the north wind.”', 'Lily frowns, then her eyes light up. “A song… I know who can help!”'], zh: ['零件背面刻著一行字：「跟著北風的歌走。」', '莉莉皺起眉頭，然後眼睛一亮：「一首歌……我知道誰能幫忙！」'],
          art: () => dark('') + hot('inscription', '刻文', T(200, 110, 2.4, `<path d="M0 -10 L4 -6 L10 -6 L7 0 L10 6 L4 6 L0 10 L-4 6 L-10 6 L-7 0 L-10 -6 L-4 -6Z" fill="#cfd6e6" stroke="#8b94ad" stroke-width="2"/>`)) + tx(200, 200, 'Follow the song', { s: 22, c: '#fff6b0' }) + tx(200, 226, 'of the north wind.', { s: 22, c: '#fff6b0' }) + note(70, 90, 1.2, '#fff6b0') + note(330, 100, 1, '#ff8fb1', .4) }
      ],
      quiz: [
        { type: 'txt', q: 'What was the answer to the riddle?', z: '謎語的答案是什麼？', opts: [['a clock', '時鐘', true], ['a cup', '杯子'], ['a hand', '手']] },
        { type: 'txt', q: 'What were the three numbers?', z: '三個數字是什麼？', opts: [['eight, one, five', '八、一、五', true], ['one, two, three', '一、二、三'], ['five, five, five', '五、五、五']] },
        { type: 'pic', q: 'What did Maya use to read the words?', z: '小雨用什麼來讀那些字？', opts: [['a mirror', () => mirrorB(60, 60, 1.05), true], ['a ruler', () => rulerB(60, 76, 1)], ['a spoon', () => '<path d="M57 66 L55 122 Q60 128 65 122 L63 66Z" fill="#aab2c6" stroke="#7a839a" stroke-width="2"/><ellipse cx="60" cy="46" rx="17" ry="24" fill="#cfd6e0" stroke="#7a839a" stroke-width="2.4"/><ellipse cx="60" cy="48" rx="11" ry="17" fill="#e8ecf4"/>']] }
      ]
    },
    {
      id: 'bq07', series: 'bq', ep: 7, fit: 1, boba: 1, c: '#c9708a', age: '11 歲', unit: U(7), zhT: '陳奶奶的音樂盒',
      words: ['melody', 'compartment', 'antique', 'fragile', 'lullaby', 'vibrate', 'treasure', 'memory', 'hum', 'delicate'],
      pages: [
        { en: ['Grandma Chen’s Music Box'], zh: ['陳奶奶的音樂盒'], art: () => roomBg({ wall: '#fdf1dc', win: 'night', winX: 250 }) + hot('music box', '音樂盒', musicBox(150, 200, 2)) + T(310, 262, 1, chen('happy')) },
        { en: ['That evening, Lily visits Grandma Chen, a retired music teacher who lives next door.', 'She shows Grandma the silver piece and the riddle.'], zh: ['那天傍晚，莉莉去找住在隔壁、退休的音樂老師陳奶奶。', '她把銀色零件和謎語給奶奶看。'],
          art: () => roomBg({ wall: '#fdf1dc', win: 'night', winX: 250 }) + T(120, 262, 1.1, lily('happy', { arm: 'hold' })) + T(250, 262, 1.1, chen('surprised')) + pieceS(180, 170, 1.2) },
        { en: ['Grandma Chen’s eyes open wide.', '“The north wind song! My old teacher played it on an [antique] music box.”'], zh: ['陳奶奶的眼睛睜得好大。', '「北風之歌！我以前的老師就是用一個古董音樂盒彈這首歌的。」'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + T(200, 262, 1.4, chen('surprised', { arm: 'up' })) + note(90, 100, 1.2) + note(310, 90, 1, '#ff8fb1', .4) + hot('antique', '古董', musicBox(330, 224, .95)) },
        { en: ['She brings out a [fragile] wooden box covered with dust.', 'When she opens the lid, a sweet [melody] fills the room.'], zh: ['她拿出一個蓋滿灰塵、很容易壞的木盒。', '一打開蓋子，甜甜的旋律就響滿了整個房間。'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + hot('fragile', '易碎的', musicBox(200, 220, 2.2)) + hot('melody', '旋律', note(110, 90, 1.5) + note(290, 80, 1.3, '#ff8fb1', .3) + note(200, 50, 1, '#8a63d2', .6)) + T(60, 266, .8, chen('happy')) },
        { en: ['It is a [lullaby] that Grandma Chen’s mother sang to her long ago.', 'She starts to [hum] along softly.'], zh: ['那是陳奶奶的媽媽很久以前唱給她聽的搖籃曲。', '她輕輕地跟著哼了起來。'],
          art: () => roomBg({ wall: '#fdf1dc', win: 'night', winX: 40 }) + T(250, 262, 1.3, chen('sing', { arm: 'hold' })) + hot('hum', '哼歌', note(180, 100, 1.3) + note(210, 70, 1, '#ff8fb1', .4)) + zzz(330, 120) },
        { en: ['The soft music makes the little glass on the table [vibrate].', 'Boba stops chewing and listens, its whiskers twitching.'], zh: ['輕輕的音樂讓桌上的小玻璃杯微微震動。', '粉圓停下咬東西的動作，鬍鬚抖啊抖地聽著。'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + table(200, 262, 1.5, hot('vibrate', '震動', T(-20, -58, 1, '<path d="M-10 -26 H10 L7 0 H-7Z" fill="#bfe8fb" opacity=".8" class="shake"/>')) + musicBox(30, -58, .8)) + B(290, 262, 1.2, 'happy') + note(120, 90, 1.2) },
        { en: ['Maya listens carefully. “One note is a little too high,” she says.', 'Lily finds a [hidden] button under the metal comb, and a small [compartment] pops open.'], zh: ['小雨仔細聽：「有一個音有點太高了。」她說。', '莉莉在金屬音梳底下找到一個隱藏的按鈕，一個小隔間彈了開來。'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + musicBox(200, 176, 1.9) + hot('compartment', '隔間', `<path d="M150 168 H250 L262 204 H138Z" fill="#5a3318"/><rect x="136" y="200" width="128" height="26" rx="4" fill="#c98b4e" stroke="#7a4a22" stroke-width="3"/><circle cx="200" cy="213" r="5" fill="#ffd23f"/>${sparkle(232, 182, .8)}`) + T(66, 266, .95, lily('surprised', { arm: 'point' })) + T(336, 266, .95, maya('surprised')) },
        { en: ['Inside, wrapped in a soft cloth, is a second silver piece.', 'Grandma Chen smiles. “A true [treasure]! Some [memories|memory] stay hidden for years.”'], zh: ['裡面用軟布包著第二片銀色零件。', '陳奶奶笑了：「真正的寶物！有些回憶會藏好多年。」'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + hot('treasure', '寶物', pieceS(200, 150, 3)) + T(70, 262, 1, chen('joy')) + T(330, 262, 1, lily('joy', { arm: 'up' })) },
        { en: ['“Be careful,” says Grandma. “Lift it with [delicate] fingers.”', 'Lily places the piece in a small box, next to Boba’s cage for safekeeping.'], zh: ['「要小心，」奶奶說，「用輕輕的手指拿。」', '莉莉把零件放進小盒子，收在粉圓的籠子旁邊保管。'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + hot('delicate', '精細的、輕巧的', T(150, 200, 1.6, lily('happy', { arm: 'hold' }))) + pieceS(210, 170, 1.3) + bqCage(300, 262, .5, true) },
        { en: ['On the way out, Lily sees a boy at the fence, taking a photo of the music box through the window.', 'He sees her, too, and runs away into the dark.'], zh: ['要回家時，莉莉看到一個男生在籬笆外，隔著窗戶拍音樂盒的照片。', '他也看到了她，轉身跑進黑暗裡。'],
          art: () => hillNight({ sx: 330, sy: 150, ss: .8, ls: .7 }) + T(300, 270, 1, victor('scared'), { f: 1 }) + T(80, 266, 1.1, lily('surprised')) + `<g opacity=".8"><rect x="150" y="230" width="150" height="6" fill="#4a3f5e"/>${R2(8).map(i => `<rect x="${155 + i * 19}" y="196" width="6" height="40" fill="#8a6a4a"/>`).join('')}</g>` }
      ],
      quiz: [
        { type: 'txt', q: 'Who is Grandma Chen?', z: '陳奶奶是誰？', opts: [['a retired music teacher', '退休的音樂老師', true], ['a vet', '獸醫'], ['a pilot', '飛行員']] },
        { type: 'pic', q: 'What did Lily find inside the music box?', z: '莉莉在音樂盒裡找到什麼？', opts: [['a silver piece', () => pieceS(60, 70, 2.4, false), true], ['a banana', () => bananaB(60, 74, 1.1)], ['a sock', () => sock(60, 100, 2)]] },
        { type: 'txt', q: 'Who ran away at the end?', z: '最後誰跑掉了？', opts: [['a boy with a camera', '拿著相機的男生', true], ['Mochi the cat', '貓咪麻糬'], ['Mr. Hsu', '徐爺爺']] }
      ]
    },
    {
      id: 'bq08', series: 'bq', ep: 8, fit: 1, boba: 1, c: '#e0603a', age: '11 歲', unit: U(8), zhT: '科展的對手',
      words: ['rival', 'compete', 'display', 'confident', 'suspicious', 'challenge', 'jealous', 'award', 'judge', 'entry'],
      pages: [
        { en: ['The Rival at the Fair'], zh: ['科展的對手'], art: () => classBg({ wall: '#fff3dc' }) + hot('trophy', '獎盃', trophy(200, 160, 2)) + T(80, 262, 1, lily('happy')) + T(320, 262, 1, victor('angry')) },
        { en: ['The school science fair is on Friday.', 'Lily and Maya decide to [compete] with a project called “How Boba Senses the Weather.”'], zh: ['學校的科展在星期五。', '莉莉和小雨決定參加比賽，題目是「粉圓怎麼感覺天氣」。'],
          art: () => schoolBg() + hot('sign', '海報', sign(200, 70, 'SCIENCE FAIR', { w: 150, s: 14 })) + T(140, 262, 1, lily('happy', { arm: 'hold' })) + T(260, 262, 1, maya('joy')) },
        { en: ['They set up their [display] with charts, photos, and a little model of Boba’s cage.', 'Boba watches from its travel box.'], zh: ['他們把作品擺好，有圖表、照片，還有粉圓籠子的小模型。', '粉圓在旅行盒裡看著。'],
          art: () => classBg({ wall: '#fff3dc' }) + hot('display', '展示', table(200, 262, 1.6, `<rect x="-50" y="-110" width="100" height="52" fill="#fff" stroke="#e0a43a" stroke-width="3"/>${tx(0, -78, 'BOBA & WEATHER', { s: 11 })}${thermo(-10, -58, .5, .5)}`)) + B(320, 262, .8, 'happy') + T(70, 262, .95, lily('happy')) },
        { en: ['A boy walks up. “I am Victor,” he says in a [confident] voice.', '“My weather robot will win the first [award].”'], zh: ['一個男生走過來。「我是維克，」他用很有自信的聲音說。', '「我的天氣機器人會贏得第一名。」'],
          art: () => classBg({ wall: '#fff3dc' }) + T(280, 262, 1.2, victor('joy', { arm: 'point' })) + hot('award', '獎', trophy(120, 200, 1.4)) + T(60, 266, .8, lily('surprised')) },
        { en: ['Lily stares at him. “You were at Grandma Chen’s fence last night!”', 'Victor’s face turns red.'], zh: ['莉莉盯著他：「昨天晚上，你在陳奶奶家的籬笆外面！」', '維克的臉紅了。'],
          art: () => classBg({ wall: '#fff3dc' }) + T(110, 262, 1.2, lily('angry', { arm: 'point' })) + T(290, 262, 1.2, victor('scared')) + bang(200, 90, .9) },
        { en: ['“You are [suspicious]!” says Maya. “Why were you taking photos?”', 'Victor crosses his arms and does not answer. Maya whispers, “I think he is [jealous].”'], zh: ['「你很可疑！」小雨說，「你為什麼拍照？」', '維克抱著手臂不回答。小雨小聲說：「我覺得他在嫉妒。」'],
          art: () => classBg({ wall: '#fff3dc' }) + T(290, 262, 1.2, victor('angry', { arm: 'hug' })) + T(110, 262, 1.1, maya('worried', { arm: 'point' })) + T(190, 262, .9, lily('worried')) },
        { en: ['The [judge], Mr. Lin, walks along the tables with a clipboard.', 'Each [entry] gets points for ideas and teamwork.'], zh: ['評審林老師拿著寫字板，沿著桌子一桌一桌看。', '每個參賽作品都會依想法和團隊合作打分數。'],
          art: () => classBg({ wall: '#fff3dc' }) + T(120, 262, 1.2, dad('happy', { glasses: 1, top: '#5a7fb0' })) + hot('entry', '參賽作品', table(300, 262, 1.2, hamster ? '' : '')) + hot('judge', '評審', tx(120, 90, '★ ★ ★', { s: 26, c: '#ffb627' })) },
        { en: ['Victor’s robot is clever, but it falls over twice.', 'Lily helps him pick it up. “Thanks,” he mutters, looking away.'], zh: ['維克的機器人很聰明，可是倒了兩次。', '莉莉幫他扶起來。「謝謝。」他小聲說，眼睛看向別處。'],
          art: () => classBg({ wall: '#fff3dc' }) + T(200, 240, 1.4, `<rect x="-24" y="-60" width="48" height="50" rx="8" fill="#9fa4b5"/><circle cx="-10" cy="-40" r="6" fill="#ffd23f"/><circle cx="10" cy="-40" r="6" fill="#ffd23f"/><rect x="-30" y="-10" width="60" height="14" rx="6" fill="#555b70"/><path d="M0 -60 V-76" stroke="#555b70" stroke-width="3"/>`, { r: -12 }) + T(100, 262, 1.1, lily('happy', { arm: 'hold' })) + T(310, 262, 1.1, victor('sad')) },
        { en: ['“I have a [challenge] for you,” Victor says. “Whoever wins can read the other team’s notebook.”', 'Lily shakes her head. “No. But we can still do our best.”'], zh: ['「我向你們挑戰，」維克說，「贏的人可以看對方的筆記本。」', '莉莉搖搖頭：「不行。不過我們還是會盡力。」'],
          art: () => classBg({ wall: '#fff3dc' }) + T(290, 262, 1.2, victor('angry', { arm: 'point' })) + T(110, 262, 1.2, lily('happy')) + hot('notebook', '筆記本', notebook(200, 200, .7, '', 10)) },
        { en: ['Later, Victor takes a photo from his bag. It shows a drawing of the Sky Clock!', '“My grandfather made the other half of that clock,” he whispers.'], zh: ['後來，維克從書包裡拿出一張照片，上面竟然是天空時鐘的圖！', '「那個時鐘的另一半，是我爺爺做的。」他小聲說。'],
          art: () => dark('') + hot('drawing', '圖', `<g transform="rotate(-3 200 130)"><rect x="110" y="26" width="180" height="186" fill="#fff" stroke="#c9c0b0" stroke-width="3"/><rect x="122" y="38" width="156" height="146" fill="#f3e4bd"/>${skyClock(200, 111, 1.12, 0)}</g>`) + T(66, 272, 1, lily('surprised')) + T(334, 272, 1, victor('worried')) + bang(312, 50, .9) }
      ],
      quiz: [
        { type: 'txt', q: 'What was Lily and Maya’s project about?', z: '莉莉和小雨的作品是關於什麼？', opts: [['how Boba senses the weather', '粉圓怎麼感覺天氣', true], ['how to bake a cake', '怎麼烤蛋糕'], ['how rockets fly', '火箭怎麼飛']] },
        { type: 'txt', q: 'Why did Maya say Victor was suspicious?', z: '小雨為什麼說維克很可疑？', opts: [['He took photos at the fence.', '他在籬笆外拍照。', true], ['He was too tall.', '他太高了。'], ['He was singing.', '他在唱歌。']] },
        { type: 'txt', q: 'Who made the other half of the Sky Clock?', z: '誰做了天空時鐘的另一半？', opts: [['Victor’s grandfather', '維克的爺爺', true], ['Dad', '爸爸'], ['Mochi', '麻糬']] }
      ]
    },
    {
      id: 'bq09', series: 'bq', ep: 9, fit: 1, boba: 1, c: '#4fb39a', age: '11 歲', unit: U(9), zhT: '粉圓看醫生',
      words: ['examine', 'healthy', 'stressed', 'symptom', 'advice', 'gentle', 'weigh', 'routine', 'recover', 'hoard'],
      pages: [
        { en: ['Boba Visits the Vet'], zh: ['粉圓看醫生'], art: () => roomBg({ wall: '#e8f6f1', win: false }) + vetTable(200, 262, 1.5, B(0, -50, .9, 'sad')) + T(90, 262, 1.1, lan('happy')) + T(330, 262, 1, lily('worried')) },
        { en: ['After the fair, Boba keeps sneezing and sleeps all day.', 'Lily is worried, so Mom takes them to Dr. Lan, the vet.'], zh: ['科展結束後，粉圓一直打噴嚏，整天都在睡覺。', '莉莉很擔心，媽媽就帶她們去找蘭醫生。'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'night', winX: 40 }) + bqCage(270, 262, .75, true, 'sad') + T(110, 262, 1, lily('worried', { arm: 'hold' })) + T(60, 262, .9, mom('worried')) },
        { en: ['Dr. Lan has a [gentle] voice. “Let me [examine] it,” she says.', 'She looks at Boba’s eyes, nose, and teeth very carefully.'], zh: ['蘭醫生的聲音很溫柔。「讓我來檢查牠。」她說。', '她仔細地看粉圓的眼睛、鼻子和牙齒。'],
          art: () => roomBg({ wall: '#e8f6f1', win: false }) + vetTable(210, 262, 1.5, B(0, -50, 1, 'surprised')) + T(100, 262, 1.2, lan('happy', { arm: 'hold' })) + T(330, 262, .9, lily('worried')) },
        { en: ['First, Dr. Lan puts Boba on a tiny scale to [weigh] it.', 'Boba weighs thirty grams. That is normal.'], zh: ['首先，蘭醫生把粉圓放在小秤上秤重。', '粉圓重三十公克，很正常。'],
          art: () => roomBg({ wall: '#e8f6f1', win: false }) + vetTable(210, 262, 1.5, hot('weigh', '秤重', scaleW(0, -50, 1.6) + B(0, -62, .8, 'happy'))) + T(100, 262, 1.2, lan('happy', { arm: 'point' })) + tx(210, 110, '30 g', { s: 30, c: '#4fb39a' }) },
        { en: ['“A sneeze can be a [symptom],” says the vet.', '“Has Boba’s [routine] changed lately?”'], zh: ['「打噴嚏可能是一種症狀，」醫生說。', '「粉圓最近的日常作息有改變嗎？」'],
          art: () => roomBg({ wall: '#e8f6f1', win: false }) + T(110, 262, 1.2, lan('worried', { arm: 'point' })) + hot('routine', '日常作息', wallClock(280, 100, 1.6, 10)) + T(300, 262, .9, lily('surprised')) },
        { en: ['Lily thinks. “It stayed up late watching the light, and we carried it up the hill.”', 'She feels a little guilty.'], zh: ['莉莉想了想：「牠晚上都熬夜看那盞燈，我們還帶牠爬山。」', '她覺得有一點內疚。'],
          art: () => hillNight({ sx: 280, sy: 160, ss: 1.1 }) + T(100, 270, 1.2, lily('sad')) + B(180, 272, .9, 'tired') },
        { en: ['“Hamsters get [stressed] when their day changes too much,” says Dr. Lan.', '“They need quiet, dark days to sleep.”'], zh: ['「倉鼠的作息變太多會緊張有壓力，」蘭醫生說。', '「牠們白天需要安靜、暗暗的地方睡覺。」'],
          art: () => roomBg({ wall: '#e8f6f1', win: false }) + T(110, 262, 1.2, lan('happy', { arm: 'hold' })) + hot('stressed', '緊張有壓力', B(290, 262, 1.1, 'scared')) + wind(170, 120) },
        { en: ['Dr. Lan checks Boba’s cheeks. “And look, it is trying to [hoard] something!”', 'A silver piece shines in its cheek pouch!'], zh: ['蘭醫生檢查粉圓的臉頰：「你們看，牠在偷藏東西！」', '一片銀色零件在牠的頰囊裡閃閃發光！'],
          art: () => roomBg({ wall: '#e8f6f1', win: false }) + vetTable(210, 262, 1.5, B(0, -50, 1, 'happy', { cheeks: 1, item: '' })) + hot('hoard', '囤積', pieceS(250, 170, 1.4)) + T(80, 262, 1.1, lan('surprised', { arm: 'point' })) + T(340, 262, .9, lily('surprised')) + sparkle(280, 130, .8) },
        { en: ['Lily remembers Boba’s wooden house from the old pet shop.', '“It chewed a hole in the roof last night. The piece must have been hidden inside!”'], zh: ['莉莉想起粉圓那間舊寵物店買來的木頭小房子。', '「牠昨天晚上把屋頂咬了一個洞。零件一定是藏在裡面！」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + T(110, 262, 1.2, lily('surprised', { arm: 'point' })) + house(280, 262, 2.4) + `<circle cx="280" cy="170" r="8" fill="#2a1d16"/>` + pieceS(280, 168, .7) },
        { en: ['Dr. Lan says Boba is [healthy], and it will [recover] in a few days.', '“My [advice]: keep its days calm, quiet, and the same.”'], zh: ['蘭醫生說粉圓很健康，過幾天就會恢復。', '「我的建議：讓牠每天都平靜、安靜、一成不變。」'],
          art: () => roomBg({ wall: '#e8f6f1', win: false }) + T(110, 262, 1.2, lan('joy', { arm: 'up' })) + T(260, 262, 1, lily('joy')) + B(340, 262, .9, 'joy') + heart(200, 90, 1) },
        { en: ['Lily turns the silver piece over. On the back are tiny numbers: 24.0 N, 121.6 E.', '“Those look like map coordinates,” says Dr. Lan.'], zh: ['莉莉把銀色零件翻過來，背面有小小的數字：24.0 N，121.6 E。', '「那看起來像地圖座標。」蘭醫生說。'],
          art: () => dark('') + T(200, 120, 3, `<path d="M0 -10 L4 -6 L10 -6 L7 0 L10 6 L4 6 L0 10 L-4 6 L-10 6 L-7 0 L-10 -6 L-4 -6Z" fill="#cfd6e6" stroke="#8b94ad" stroke-width="2"/>`) + tx(200, 210, '24.0 N   121.6 E', { s: 26, c: '#fff6b0' }) + T(70, 270, .9, lily('surprised')) + T(330, 270, .9, lan('surprised')) }
      ],
      quiz: [
        { type: 'txt', q: 'How much does Boba weigh?', z: '粉圓多重？', opts: [['thirty grams', '三十公克', true], ['three kilograms', '三公斤'], ['three hundred grams', '三百公克']] },
        { type: 'txt', q: 'Why was Boba stressed?', z: '粉圓為什麼有壓力？', opts: [['Its routine changed too much.', '牠的作息變太多。', true], ['It was hungry.', '牠餓了。'], ['It lost its wheel.', '牠的轉輪不見了。']] },
        { type: 'txt', q: 'Where did Boba find the silver piece?', z: '粉圓在哪裡找到銀色零件？', opts: [['inside its wooden house', '在牠的木頭小房子裡', true], ['at school', '在學校'], ['at the beach', '在海邊']] }
      ]
    },
    {
      id: 'bq10', series: 'bq', ep: 10, fit: 1, boba: 1, c: '#2c8f6a', age: '11 歲', unit: U(10), zhT: '地圖上的數字',
      words: ['coordinates', 'compass', 'direction', 'route', 'latitude', 'longitude', 'legend', 'scale', 'navigate', 'destination'],
      pages: [
        { en: ['Numbers on the Map'], zh: ['地圖上的數字'], art: () => roomBg({ wall: '#fdf1dc', win: false }) + mapCard(200, 160, 1.8, [20, -10]) + compassS(70, 80, 1) },
        { en: ['At the library, Maya explains: “These numbers are [coordinates]. They show an exact place on Earth.”', 'Lily writes them in her notebook.'], zh: ['在圖書館，小雨解釋：「這些數字是座標，能指出地球上確切的位置。」', '莉莉把它們寫進筆記本。'],
          art: () => roomBg({ wall: '#f2e8d0', win: false }) + hot('coordinates', '座標', tx(200, 90, '24.0 N · 121.6 E', { s: 26, c: '#2c8f6a' })) + T(110, 262, 1.1, maya('happy', { arm: 'point' })) + T(300, 262, 1.1, lily('happy', { arm: 'hold' })) },
        { en: ['The first number is the [latitude]. It tells us how far north we are.', 'Lines of latitude run around the Earth like rings.'], zh: ['第一個數字是緯度，告訴我們在多北邊的地方。', '緯線像一圈一圈的環，繞著地球。'],
          art: () => `<rect width="400" height="280" fill="#f2e8d0"/>` + hot('latitude', '緯度', `<circle cx="200" cy="130" r="90" fill="#9fd0ee" stroke="#2c8f6a" stroke-width="4"/>${[-50, -20, 10, 40, 70].map(a => `<ellipse cx="200" cy="${130 + a}" rx="${Math.sqrt(8100 - a * a)}" ry="10" fill="none" stroke="#2c8f6a" stroke-width="3"/>`).join('')}`) + T(60, 266, .9, maya('happy')) },
        { en: ['The second number is the [longitude]. It tells us how far east.', 'Lines of longitude run from the top of the Earth to the bottom.'], zh: ['第二個數字是經度，告訴我們在多東邊的地方。', '經線從地球的最上面一路畫到最下面。'],
          art: () => `<rect width="400" height="280" fill="#f2e8d0"/>` + hot('longitude', '經度', `<circle cx="200" cy="130" r="90" fill="#9fd0ee" stroke="#2c8f6a" stroke-width="4"/>${[-60, -30, 0, 30, 60].map(a => `<ellipse cx="${200 + a}" cy="130" rx="${Math.sqrt(8100 - a * a) / 5}" ry="90" fill="none" stroke="#2c8f6a" stroke-width="3"/>`).join('')}`) + T(340, 266, .9, lily('happy')) },
        { en: ['They open a big map. Lily reads the [legend] to learn what each symbol means.', 'Maya checks the [scale]: one centimeter is ten kilometers.'], zh: ['他們打開一張大地圖。莉莉讀圖例，看每個符號代表什麼。', '小雨看比例尺：一公分是十公里。'],
          art: () => roomBg({ wall: '#f2e8d0', win: false }) + mapCard(200, 140, 2, null) + hot('legend', '圖例', T(330, 90, 1, `<rect x="-34" y="-24" width="68" height="48" rx="6" fill="#fff" stroke="#b8863a" stroke-width="2"/><circle cx="-18" cy="-8" r="5" fill="#ef3b2d"/><rect x="-6" y="-12" width="24" height="8" fill="#9fd0ee"/><path d="M-22 12 H20" stroke="#272241" stroke-width="3"/>`)) + hot('scale', '比例尺', tx(200, 240, '|—— 10 km ——|', { s: 14, c: '#7a4a25' })) },
        { en: ['They put a pin where the two numbers meet.', 'It is a small cape on the east coast, far from home.'], zh: ['他們在兩個數字相交的地方插上一支圖釘。', '那是東海岸一個小小的海角，離家很遠。'],
          art: () => roomBg({ wall: '#f2e8d0', win: false }) + mapCard(200, 140, 2.2, [26, 4]) + T(80, 266, .95, lily('surprised', { arm: 'point' })) + T(330, 266, .95, maya('surprised')) },
        { en: ['“There is a symbol of a tower,” Maya reads. “It is Moonbay Lighthouse!”', '“That is our [destination],” says Lily.'], zh: ['「這裡有一個塔的符號，」小雨念，「是月灣燈塔！」', '「那就是我們的目的地。」莉莉說。'],
          art: () => seaSurf({ y: 190 }) + hot('destination', '目的地', lighthouse(280, 200, 1.1, false)) + T(90, 262, 1.1, lily('joy', { arm: 'point' })) },
        { en: ['Dad plans the [route]: a train east, then a short bus ride.', 'Grandma Chen says she wants to come, too.'], zh: ['爸爸規劃路線：先搭火車往東，再搭一小段公車。', '陳奶奶說她也要一起去。'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + hot('route', '路線', mapCard(120, 130, 1.4, null) + `<path d="M60 160 Q110 110 150 120 T185 90" stroke="#ef3b2d" stroke-width="5" fill="none" stroke-dasharray="8 6"/>`) + T(260, 262, 1.1, dad('happy', { arm: 'point' })) + T(340, 262, .95, chen('happy')) },
        { en: ['Lily holds up a [compass]. The red needle points north.', '“Now we know the [direction],” she says. “We will [navigate] east.”'], zh: ['莉莉舉起指南針，紅色的指針指向北方。', '「現在我們知道方向了，」她說，「我們往東邊找路。」'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + hot('compass', '指南針', compassS(200, 140, 2.6)) + T(70, 266, 1, lily('happy', { arm: 'hold' })) + T(340, 266, 1, maya('joy')) },
        { en: ['“Ten days left,” Dad says. “We leave on Saturday.”', 'The family packs warm jackets, snacks, and Boba’s travel box.'], zh: ['「只剩十天了，」爸爸說，「我們星期六出發。」', '全家收好保暖外套、點心和粉圓的旅行盒。'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + T(110, 130, 1.2, `<rect x="-40" y="-50" width="80" height="100" rx="6" fill="#fff" stroke="#e0cfb4" stroke-width="3"/><rect x="-40" y="-50" width="80" height="22" rx="6" fill="#ef5a3c"/>${tx(0, 20, '10', { s: 46, c: '#ef5a3c' })}`) + T(260, 262, 1, lily('happy', { arm: 'hold', backpack: '#ef5a3c' })) + B(330, 262, .8, 'happy') },
        { en: ['That night, Lily looks at the map one more time.', 'Beside the red X, someone has drawn a second X in pencil. “Another team is going to the same place,” Maya whispers.'], zh: ['那天晚上，莉莉又看了一次地圖。', '紅色 X 旁邊，有人用鉛筆又畫了一個 X。「還有別人也要去同一個地方。」小雨小聲說。'],
          art: () => dark('') + mapCard(200, 130, 2.2, [26, 4]) + `<path d="M232 126 l14 14 M246 126 l-14 14" stroke="#9aa3b3" stroke-width="4"/>` + T(70, 270, .9, lily('worried')) + T(340, 270, .9, maya('worried')) }
      ],
      quiz: [
        { type: 'txt', q: 'What does latitude tell us?', z: '緯度告訴我們什麼？', opts: [['how far north we are', '我們在多北邊', true], ['how old we are', '我們幾歲'], ['what time it is', '現在幾點']] },
        { type: 'pic', q: 'Which tool shows north?', z: '哪個工具可以看出北方？', opts: [['a compass', () => compassS(60, 76, 1.6), true], ['a spoon', () => '<path d="M57 66 L55 122 Q60 128 65 122 L63 66Z" fill="#aab2c6" stroke="#7a839a" stroke-width="2"/><ellipse cx="60" cy="46" rx="17" ry="24" fill="#cfd6e0" stroke="#7a839a" stroke-width="2.4"/><ellipse cx="60" cy="48" rx="11" ry="17" fill="#e8ecf4"/>'], ['a sock', () => sock(60, 100, 2)]] },
        { type: 'txt', q: 'Where are they going?', z: '他們要去哪裡？', opts: [['Moonbay Lighthouse', '月灣燈塔', true], ['a farm', '一座農場'], ['a zoo', '一座動物園']] }
      ]
    },
    {
      id: 'bq11', series: 'bq', ep: 11, fit: 1, boba: 1, c: '#3a78b8', age: '11 歲', unit: U(11), zhT: '往東的火車',
      words: ['platform', 'ticket', 'passenger', 'journey', 'luggage', 'departure', 'scenery', 'conductor', 'arrive', 'coast'],
      pages: [
        { en: ['The Train East'], zh: ['往東的火車'], art: () => skyBg() + `<rect y="200" width="400" height="80" fill="#cfd3da"/>` + trainSide(210, 214, 1.1) + T(60, 262, .8, lily('joy', { arm: 'wave', backpack: '#ef5a3c' })) },
        { en: ['Early Saturday morning, the family stands on the [platform] with their [luggage].', 'Maya and her mother have come to say goodbye.'], zh: ['星期六大清早，全家人帶著行李站在月台上。', '小雨和她的媽媽來跟他們說再見。'],
          art: () => skyBg({ hills: false }) + `<rect y="214" width="400" height="66" fill="#cfd3da"/><rect y="214" width="400" height="8" fill="#ffd23f"/>` + hot('luggage', '行李', T(110, 250, 1.2, '<rect x="-24" y="-40" width="48" height="40" rx="6" fill="#ef5a3c"/><rect x="-10" y="-50" width="20" height="10" rx="4" fill="none" stroke="#7a4a25" stroke-width="3"/>')) + T(180, 262, 1, dad('happy')) + T(240, 262, .9, lily('joy', { arm: 'wave' })) + T(310, 262, .9, maya('happy', { arm: 'wave' })) },
        { en: ['The board says [departure] time: 7:30.', 'Dad holds up three [tickets|ticket] and smiles. “Right on time!”'], zh: ['電子看板上寫著出發時間：七點三十分。', '爸爸舉起三張車票，笑著說：「剛剛好！」'],
          art: () => roomBg({ wall: '#cfd3da', win: false }) + hot('departure', '出發', T(200, 100, 1.5, `<rect x="-90" y="-34" width="180" height="68" rx="8" fill="#272241"/>${tx(-50, -6, '7:30', { s: 28, c: '#ffd23f' })}${tx(40, -6, 'EAST', { s: 20, c: '#fff' })}${tx(0, 22, 'DEPARTURE', { s: 12, c: '#9fd0ee' })}`)) + hot('ticket', '車票', T(200, 230, 1.6, '<rect x="-30" y="-24" width="60" height="30" rx="4" fill="#fffbe6" stroke="#e0a43a" stroke-width="3"/>' + tx(0, -4, 'TICKET', { s: 12, c: '#ef3b2d' }))) },
        { en: ['Every [passenger] finds a seat by the window.', 'Boba rides in its warm box on Lily’s lap.'], zh: ['每一位乘客都找到靠窗的位子坐下。', '粉圓坐在莉莉腿上，躲在暖暖的盒子裡。'],
          art: () => `<rect width="400" height="280" fill="#e6f4ff"/>` + campBg() .replace('<rect width="400" height="280"','<rect width="400" height="150"') + `<rect x="0" y="150" width="400" height="130" fill="#d9a066"/>` + hot('passenger', '乘客', T(130, 262, 1.2, lily('happy', { arm: 'hold' })) + T(250, 262, 1.1, maya('joy')) + T(330, 262, 1, chen('happy'))) + B(130, 214, .5, 'happy') },
        { en: ['The [conductor] walks down the aisle and checks each ticket.', '“Enjoy the ride,” he says with a friendly smile.'], zh: ['列車長走過走道，檢查每一張車票。', '「旅途愉快。」他親切地笑著說。'],
          art: () => `<rect width="400" height="280" fill="#f6e7c0"/><rect y="200" width="400" height="80" fill="#b5683a"/>` + hot('conductor', '列車長', T(130, 262, 1.3, kid({ adult: 1, hs: 'short', hair: '#3b2a20', top: '#2c5aa0', bot: '#2c3b5c', cap: '#2c5aa0', m: 'happy', arm: 'point' }))) + T(290, 262, 1.1, lily('happy', { arm: 'hold' })) + hot('ticket', '車票', T(230, 190, 1.2, '<rect x="-30" y="-24" width="60" height="30" rx="4" fill="#fffbe6" stroke="#e0a43a" stroke-width="3"/>')) },
        { en: ['Outside the window, the [scenery] changes from green fields to tall mountains.', 'Lily presses her nose to the glass.'], zh: ['窗外的風景從綠色的田野，變成高高的山。', '莉莉把鼻子貼在玻璃上看。'],
          art: () => campBg() + `<rect x="0" y="0" width="400" height="280" fill="none" stroke="#3aa8f0" stroke-width="26"/><rect x="0" y="0" width="400" height="280" fill="none" stroke="#fff" stroke-width="6"/>` + hot('scenery', '風景', tx(200, 266, '', {})) },
        { en: ['The [journey] takes three hours, and the children play a map game.', 'Grandma Chen hums the north wind song.'], zh: ['這趟旅程要三個小時，孩子們玩起了地圖遊戲。', '陳奶奶哼著北風之歌。'],
          art: () => `<rect width="400" height="280" fill="#e6f4ff"/>` + hot('journey', '旅程', T(200, 150, 1.4, wallClock(0, -20, 1.2, 10)) + tx(200, 210, '3 hours', { s: 26, c: '#3a78b8' })) + T(70, 266, .9, lily('happy')) + T(330, 266, .9, maya('happy')) + note(120, 60, 1.2) },
        { en: ['Then the train runs beside the [coast].', 'The blue sea glitters like a thousand tiny mirrors.'], zh: ['接著，火車沿著海岸跑。', '藍色的海面閃閃發亮，像千萬面小鏡子。'],
          art: () => seaSurf({ y: 150 }) + hot('coast', '海岸', `<path d="M0 150 Q80 130 160 150 T320 150 T400 140 V160 H0Z" fill="#e8d39a"/>`) + trainSide(200, 140, .8) + sparkle(100, 200, .8) + sparkle(300, 220, 1, '#fff', .4) },
        { en: ['At last, the train begins to slow down.', '“We will [arrive] in five minutes,” announces the conductor.'], zh: ['終於，火車開始慢下來。', '「五分鐘後抵達。」列車長廣播說。'],
          art: () => roomBg({ wall: '#e6f4ff', win: 'day', winX: 40 }) + hot('arrive', '抵達', T(280, 140, 1.2, `<rect x="-60" y="-34" width="120" height="68" rx="8" fill="#272241"/>${tx(0, 8, 'ARRIVING', { s: 22, c: '#ffd23f' })}`)) + T(110, 262, 1, lily('joy', { arm: 'up' })) },
        { en: ['They step onto the platform and breathe in the salty air.', 'Then Lily freezes: Victor and his grandfather are getting off the same train!'], zh: ['他們走下月台，吸進鹹鹹的海風。', '接著莉莉僵住了：維克和他的爺爺，也從同一班火車走下來！'],
          art: () => skyBg({ hills: false }) + `<rect y="214" width="400" height="66" fill="#cfd3da"/>` + trainSide(300, 214, .9) + T(90, 262, 1.1, lily('surprised')) + T(240, 262, 1, victor('surprised')) + T(310, 262, 1, wen('happy')) + bang(160, 90, .9) }
      ],
      quiz: [
        { type: 'txt', q: 'What time did the train leave?', z: '火車幾點出發？', opts: [['7:30', '七點三十分', true], ['9:00', '九點'], ['12:15', '十二點十五分']] },
        { type: 'txt', q: 'What did the conductor check?', z: '列車長檢查什麼？', opts: [['tickets', '車票', true], ['shoes', '鞋子'], ['homework', '功課']] },
        { type: 'txt', q: 'Who was on the same train?', z: '誰也在同一班火車上？', opts: [['Victor and his grandfather', '維克和他的爺爺', true], ['Mr. Hsu', '徐爺爺'], ['Dr. Lan', '蘭醫生']] }
      ]
    },
    {
      id: 'bq12', series: 'bq', ep: 12, fit: 1, boba: 1, c: '#e0603a', age: '11 歲', unit: U(12), zhT: '燈塔管理員',
      words: ['lighthouse', 'beam', 'tide', 'cliff', 'keeper', 'spiral', 'rotate', 'lens', 'horizon', 'shine'],
      pages: [
        { en: ['The Lighthouse Keeper'], zh: ['燈塔管理員'], art: () => seaSurf({ y: 190 }) + cliff(250, 120) + lighthouse(320, 120, 1.2, false) },
        { en: ['They walk to the top of a tall [cliff].', 'A white [lighthouse] stands at the very edge, with red stripes.'], zh: ['他們走到高高的懸崖頂。', '一座白色、帶紅條紋的燈塔，就站在最邊邊。'],
          art: () => seaSurf({ y: 200 }) + hot('cliff', '懸崖', cliff(240, 130)) + hot('lighthouse', '燈塔', lighthouse(320, 130, 1.3, false)) + T(90, 262, .9, lily('joy', { arm: 'up' })) },
        { en: ['A woman in a blue cap opens the door. “I am Keeper Rao,” she says.', 'The lighthouse [keeper] has taken care of this tower for twenty years.'], zh: ['一位戴藍色帽子的女士開了門：「我是饒管理員。」她說。', '這位燈塔管理員，已經照顧這座塔二十年了。'],
          art: () => roomBg({ wall: '#e6f4ff', win: 'day', winX: 250 }) + hot('keeper', '管理員', T(130, 262, 1.3, rao('happy', { arm: 'wave' }))) + T(300, 262, .9, lily('happy')) },
        { en: ['They climb the [spiral] stairs. There are one hundred twenty steps!', 'Boba bounces in its box with every step.'], zh: ['他們爬上螺旋樓梯，總共有一百二十階！', '每爬一階，粉圓就在盒子裡跳一下。'],
          art: () => `<rect width="400" height="280" fill="#dfe3ea"/>${R2(8).map(r => R2(7).map(k => `<rect x="${k * 62 - (r % 2) * 30}" y="${r * 36}" width="58" height="32" rx="3" fill="#cfd5df"/>`).join('')).join('')}` + hot('spiral', '螺旋形', stairB()) + T(64, 272, 1, lily('happy', { arm: 'point' })) + T(332, 272, 1, maya('surprised')) },
        { en: ['At the top, a giant glass [lens] slowly begins to [rotate|rotate].', 'It is bigger than Dad!'], zh: ['在最上面，一面巨大的玻璃透鏡慢慢地旋轉。', '它比爸爸還要大！'],
          art: () => dark('') + hot('lens', '鏡片', lensB(200, 130, 1.12)) + T(52, 274, .95, dad('surprised')) + T(350, 274, .9, lily('surprised')) },
        { en: ['The bright [beam] sweeps across the dark water.', 'Far away, the [horizon] glows gold with the early light.'], zh: ['明亮的光束掃過深色的海面。', '遠遠的地平線，被清晨的光染成金色。'],
          art: () => seaSurf({ y: 170 }) + `<rect y="150" width="400" height="14" fill="#ffd23f" opacity=".7"/>` + hot('beam', '光束', `<path d="M60 90 L400 40 V150Z" fill="#fff6b0" opacity=".5"/>`) + hot('horizon', '地平線', `<path d="M0 168 H400" stroke="#fff" stroke-width="3"/>`) + lighthouse(60, 200, .8, false) },
        { en: ['Keeper Rao shows them an old plaque on the wall.', '“Where the light cannot [shine], the sea keeps the secret.”'], zh: ['饒管理員指著牆上一塊舊銅牌給他們看。', '「光照不到的地方，海保守著祕密。」'],
          art: () => roomBg({ wall: '#cfd3da', win: false }) + hot('plaque', '銅牌', T(200, 130, 1.5, `<rect x="-90" y="-36" width="180" height="72" rx="6" fill="#b8863a" stroke="#7a5420" stroke-width="4"/>${tx(0, -8, 'Where the light', { s: 14, c: '#fff6d0' })}${tx(0, 8, 'cannot shine,', { s: 14, c: '#fff6d0' })}${tx(0, 24, 'the sea keeps it.', { s: 14, c: '#fff6d0' })}`)) + T(80, 262, 1.1, rao('happy', { arm: 'point' })) + T(330, 266, .9, lily('surprised')) },
        { en: ['“Below the cliff is a sea cave,” Keeper Rao says.', '“At low [tide], you can walk inside. The sea gives us a short time.”'], zh: ['「懸崖下面有一個海蝕洞，」饒管理員說。', '「退潮的時候可以走進去，海只會給我們一小段時間。」'],
          art: () => seaSurf({ y: 150 }) + hot('tide', '潮水', `<path d="M0 220 Q50 208 100 220 T200 220 T300 220 T400 220 V240 H0Z" fill="#9fd0ee" opacity=".7"/>`) + hot('cave', '山洞', caveB(204, 176, 1.05)) },
        { en: ['The low tide will last only one hour.', '“If you are going,” Keeper Rao warns, “you must go now.”'], zh: ['這次退潮只會持續一個小時。', '「如果要去，」饒管理員警告說，「現在就得走。」'],
          art: () => roomBg({ wall: '#cfd3da', win: false }) + hot('tide', '潮水', wallClock(200, 100, 2, 3)) + T(90, 262, 1.1, rao('worried', { arm: 'point' })) + T(320, 262, 1, dad('worried')) },
        { en: ['They hurry down the narrow path to the rocks.', 'Behind them, the water has already begun to rise.'], zh: ['他們趕緊沿著窄窄的小路跑到岩石邊。', '在他們後面，海水已經開始漲了。'],
          art: () => seaSurf({ y: 170 }) + cliff(250, 80) + `<path d="M0 232 Q50 216 100 232 T200 232 T300 232 T400 232 V280 H0Z" fill="#3a78b8"/>` + T(110, 262, .8, lily('scared')) + T(160, 262, .8, maya('scared')) + T(215, 262, .9, dad('worried')) }
      ],
      quiz: [
        { type: 'txt', q: 'How many steps are in the lighthouse?', z: '燈塔裡有幾階樓梯？', opts: [['one hundred twenty', '一百二十階', true], ['ten', '十階'], ['one thousand', '一千階']] },
        { type: 'txt', q: 'What can you do in the sea cave at low tide?', z: '退潮的時候可以在海蝕洞做什麼？', opts: [['walk inside', '走進去', true], ['swim far away', '游得很遠'], ['fly a kite', '放風箏']] },
        { type: 'txt', q: 'How long will the low tide last?', z: '退潮會持續多久？', opts: [['one hour', '一小時', true], ['one day', '一天'], ['one week', '一個星期']] }
      ]
    },
    {
      id: 'bq13', series: 'bq', ep: 13, fit: 1, boba: 1, c: '#2c3b5c', age: '11 歲', unit: U(13), zhT: '漲潮受困',
      words: ['current', 'cave', 'slippery', 'squeeze', 'cautious', 'rope', 'echo', 'trapped', 'rising', 'brave'],
      pages: [
        { en: ['Trapped by the Tide'], zh: ['漲潮受困'], art: () => caveBg(210) + T(120, 214, .8, lily('scared')) + T(190, 214, .8, maya('scared')) + B(250, 214, .6, 'scared') },
        { en: ['The sea [cave] is dark, and the rocks are wet and [slippery].', 'Everyone walks in a [cautious] line, holding a rope tied to Dad’s waist.'], zh: ['海蝕洞好暗，岩石又濕又滑。', '大家小心翼翼排成一列，手拉著綁在爸爸腰上的繩子。'],
          art: () => caveBg(230) + hot('cave', '洞穴', '<path d="M0 0" />') + T(110, 232, .9, dad('worried', { arm: 'hold' })) + T(190, 232, .8, lily('worried', { arm: 'hold' })) + T(250, 232, .8, maya('worried', { arm: 'hold' })) + ropeS(125, 190, 260, 200) },
        { en: ['Their voices make an [echo]: “Hello… hello… hello…”', 'Maya giggles, but her voice shakes a little.'], zh: ['他們的聲音在洞裡產生回音：「哈囉……哈囉……哈囉……」', '小雨笑了出來，可是聲音有點發抖。'],
          art: () => caveBg(230) + hot('echo', '回音', tx(200, 90, 'Hello…', { s: 34, c: '#bfe8fb' }) + tx(260, 126, 'hello…', { s: 24, c: '#9fd0ee' }) + tx(300, 154, 'hello…', { s: 16, c: '#7fb8dc' })) + T(110, 232, .9, maya('joy', { arm: 'up' })) },
        { en: ['At the back, a narrow crack opens into a tiny room.', 'Lily and Maya cannot fit, but Boba can [squeeze] through.'], zh: ['洞的最裡面有一道窄縫，通到一個小小的房間。', '莉莉和小雨擠不進去，可是粉圓可以擠過去。'],
          art: () => caveBg(236) + hot('squeeze', '擠過去', `<path d="M284 232 L294 176 L286 150 L300 108 L312 92 L322 116 L332 146 L324 178 L340 232Z" fill="#0a0e22" stroke="#54689a" stroke-width="5" stroke-linejoin="round"/><path d="M286 150 L268 140 M332 146 L352 130 M294 176 L272 186" stroke="#54689a" stroke-width="4" fill="none" stroke-linecap="round"/>`) + B(312, 232, .45, 'happy') + T(130, 236, .9, lily('happy', { arm: 'point' })) + T(210, 236, .9, maya('surprised')) },
        { en: ['Boba comes back with a shiny silver piece in its cheeks.', 'But then the girls hear Dad shout from the cave mouth.'], zh: ['粉圓回來了，臉頰裡塞著一片閃亮的銀色零件。', '這時，女孩們聽到爸爸在洞口大喊。'],
          art: () => caveBg(236) + B(200, 232, 1.1, 'joy', { cheeks: 1 }) + pieceS(230, 190, 1) + T(70, 236, .8, lily('joy')) + bub(320, 100, 'Come out!', 110) },
        { en: ['“The water is [rising]!” Dad calls. “Come out right now!”', 'A strong [current] rushes through the cave entrance.'], zh: ['「水在漲了！」爸爸大叫，「馬上出來！」', '一股強烈的水流衝進洞口。'],
          art: () => caveBg(170) + hot('current', '水流', `<path d="M0 200 Q100 170 200 200 T400 200" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/><path d="M0 230 Q100 200 200 230 T400 230" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/>`) + hot('rising', '上升的', `<path d="M360 250 V190 M348 202 L360 186 L372 202" stroke="#ffd23f" stroke-width="6" fill="none"/>`) + T(120, 200, .8, lily('scared')) },
        { en: ['The entrance is full of water. They are [trapped]!', 'Maya’s voice shakes. “Lily, I am scared.”'], zh: ['洞口被水淹滿了，他們被困住了！', '小雨的聲音在發抖：「莉莉，我好怕。」'],
          art: () => caveBg(150) + hot('trapped', '被困住', tx(200, 70, '!!', { s: 50, c: '#ef5a3c' })) + T(150, 190, .9, lily('worried', { arm: 'hug' })) + T(240, 190, .9, maya('cry', { arm: 'hug' })) },
        { en: ['Lily takes a deep breath. “We have to be [brave]. Dad knows where we are.”', 'They climb onto a high rock and hold Boba close.'], zh: ['莉莉深深吸了一口氣：「我們要勇敢。爸爸知道我們在哪裡。」', '他們爬上一塊高高的石頭，把粉圓抱得緊緊的。'],
          art: () => caveBg(190) + `<path d="M100 190 Q200 120 300 190Z" fill="#4a5a7a"/>` + hot('brave', '勇敢', T(170, 130, 1, lily('happy', { arm: 'hug' })) + T(240, 134, 1, maya('worried', { arm: 'hug' })) + B(205, 100, .6, 'happy')) },
        { en: ['Then a [rope] drops through a hole in the cave roof.', 'Light pours in, and a face looks down from above.'], zh: ['這時，一條繩子從洞頂的一個洞垂了下來。', '光線灑進來，有一張臉從上面往下看。'],
          art: () => caveBg(190) + `<circle cx="200" cy="30" r="40" fill="#bfe6ff"/><path d="M200 -10 V30 L200 40" /><path d="M170 60 L230 60 L260 280 H140Z" fill="#fff6b0" opacity=".25"/>` + hot('rope', '繩子', ropeS(200, 30, 205, 170)) + T(200, 38, .55, victor('happy')) + T(150, 220, .8, lily('surprised')) + T(260, 220, .8, maya('surprised')) },
        { en: ['“Grab on!” shouts a familiar voice.', 'It is Victor.'], zh: ['「抓緊！」一個熟悉的聲音大喊。', '是維克。'],
          art: () => caveBg(200) + ropeS(200, 0, 200, 170) + T(200, 70, 1.4, victor('joy', { arm: 'wave' })) + bub(200, 28, 'Grab on!', 110) + sparkle(110, 120, 1) + sparkle(300, 130, 1, '#fff', .4) }
      ],
      quiz: [
        { type: 'txt', q: 'Why could only Boba go into the crack?', z: '為什麼只有粉圓能進到裂縫裡？', opts: [['It is tiny.', '牠很小。', true], ['It is strong.', '牠很有力。'], ['It has a map.', '牠有地圖。']] },
        { type: 'txt', q: 'What happened to the water?', z: '海水怎麼了？', opts: [['It was rising.', '水在漲。', true], ['It turned to ice.', '變成冰。'], ['It went away.', '不見了。']] },
        { type: 'txt', q: 'Who dropped the rope?', z: '誰放下繩子？', opts: [['Victor', '維克', true], ['Mochi', '麻糬'], ['Keeper Rao', '饒管理員']] }
      ]
    },
    {
      id: 'bq14', series: 'bq', ep: 14, fit: 1, boba: 1, c: '#5cc35a', age: '11 歲', unit: U(14), zhT: '對手變朋友',
      words: ['apologize', 'forgive', 'honest', 'cooperate', 'admit', 'misunderstand', 'trust', 'generous', 'regret', 'reunite'],
      pages: [
        { en: ['The Rival Turns Friend'], zh: ['對手變朋友'], art: () => seaSurf({ y: 190 }) + cliff(240, 120) + T(130, 262, 1, lily('happy')) + T(220, 262, 1, victor('happy')) + heart(175, 120, 1.2) },
        { en: ['Victor and Grandpa Wen pull everyone up safely.', 'Dad hugs Lily and Maya tight.'], zh: ['維克和溫爺爺把大家都安全地拉了上來。', '爸爸緊緊抱住莉莉和小雨。'],
          art: () => seaSurf({ y: 190 }) + cliff(200, 120) + T(150, 262, 1.1, dad('joy', { arm: 'hug' })) + T(220, 262, .9, lily('joy', { arm: 'hug' })) + T(290, 262, .9, maya('joy', { arm: 'hug' })) + T(350, 262, 1, wen('happy')) },
        { en: ['Victor looks down at his shoes. “I want to [apologize],” he says.', '“I [misunderstood|misunderstand] you. I followed you because I thought you took my grandfather’s idea.”'], zh: ['維克低頭看著鞋子：「我想跟你們道歉。」他說。', '「我誤會你們了。我跟蹤你們，是因為我以為你們偷了我爺爺的點子。」'],
          art: () => hillDay() + T(150, 262, 1.2, victor('sad')) + T(270, 262, 1.1, lily('surprised')) + hot('apologize', '道歉', tx(150, 110, 'Sorry', { s: 28, c: '#5cc35a' })) },
        { en: ['“I was wrong, and I [regret] it,” Victor says.', '“You are the ones who saved the music box piece, not stole it.”'], zh: ['「我錯了，我很後悔。」維克說。', '「是你們找到音樂盒裡的零件，不是偷走它。」'],
          art: () => hillDay() + T(200, 262, 1.3, victor('cry')) + hot('regret', '後悔', tx(200, 90, '...', { s: 40, c: '#8a96ad' })) },
        { en: ['Lily thinks for a moment. “Thank you for being [honest]. I [forgive] you.”', 'Victor smiles for the first time.'], zh: ['莉莉想了一下：「謝謝你這麼誠實。我原諒你。」', '維克第一次笑了。'],
          art: () => hillDay() + T(150, 262, 1.2, lily('happy', { arm: 'hug' })) + T(250, 262, 1.2, victor('joy', { arm: 'hug' })) + hot('forgive', '原諒', heart(200, 110, 1.4)) + hot('honest', '誠實', sparkle(200, 60, 1)) },
        { en: ['Grandpa Wen opens a tube and shows half of an old map.', '“I [admit] I should have visited Mr. Hsu much sooner,” he says.'], zh: ['溫爺爺打開一個長筒，拿出半張舊地圖。', '「我承認，我早該去拜訪徐老先生。」他說。'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + hot('admit', '承認', T(130, 262, 1.3, wen('sad', { arm: 'hold' }))) + `<g transform="rotate(24 206 206)"><rect x="178" y="196" width="62" height="20" rx="9" fill="#8a5a34" stroke="#5a3a1c" stroke-width="2.4"/><ellipse cx="240" cy="206" rx="5" ry="10" fill="#2a1d16"/></g>` + hot('half a map', '半張地圖', mapHB(316, 128, 1.35)) },
        { en: ['“Mr. Hsu and I studied with the same teacher,” says Grandpa Wen.', '“We built the Sky Clock together because we [trust] each other.”'], zh: ['「我和徐老先生跟同一位老師學習，」溫爺爺說。', '「我們一起做了天空時鐘，因為我們彼此信任。」'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + T(200, 140, 1.4, skyClock(0, 0, 1.2, 2)) + T(80, 262, 1.1, wen('happy')) + hot('trust', '信任', tx(320, 100, '♥', { s: 40, c: '#ef5a8a' })) },
        { en: ['Maya places Lily’s half of the map next to Victor’s half.', 'The two halves [reunite], and a new line appears: “The last piece rides the wind.”'], zh: ['小雨把莉莉那半張地圖放在維克那半張旁邊。', '兩半合在一起，出現了一行新字：「最後一片乘著風。」'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + hot('reunite', '重逢、合起來', mapHB(204, 130, 1.75) + mapHB(306, 130, 1.75, 1)) + `<rect x="70" y="226" width="260" height="32" rx="8" fill="#fff8e6" stroke="#b8863a" stroke-width="2.4"/>` + tx(200, 247, 'The last piece rides the wind.', { s: 16, c: '#7a4a25' }) + sparkle(208, 34, 1) },
        { en: ['“We should [cooperate],” says Victor. “I will be [generous] and share all my weather data.”', 'Lily holds out her hand. “Partners?” “Partners!”'], zh: ['「我們應該合作，」維克說，「我要大方一點，把我所有的天氣資料都分享給你們。」', '莉莉伸出手：「搭檔？」「搭檔！」'],
          art: () => hillDay() + T(150, 262, 1.2, lily('joy', { arm: 'up' })) + T(250, 262, 1.2, victor('joy', { arm: 'up' })) + hot('cooperate', '合作', sparkle(200, 90, 1.4)) + hot('generous', '大方的', heart(200, 150, .8)) },
        { en: ['Just then, Keeper Rao rushes out, holding a radio.', '“Bad news! The storm has changed direction. It will arrive in three days!”'], zh: ['就在這時，饒管理員拿著無線電衝了出來。', '「壞消息！風暴改變了方向，三天後就會到！」'],
          art: () => stormSky() + rainDrops(30, 0, 400, 20, 270, '#cfe3ff') + T(110, 262, 1.2, rao('scared', { arm: 'hold' })) + radioBox(190, 262, 1.4) + T(330, 262, 1, lily('surprised')) + bang(250, 100, 1) }
      ],
      quiz: [
        { type: 'txt', q: 'Why did Victor follow Lily?', z: '維克為什麼跟蹤莉莉？', opts: [['He thought they took his grandfather’s idea.', '他以為她們偷了他爺爺的點子。', true], ['He wanted candy.', '他想要糖果。'], ['He was lost.', '他迷路了。']] },
        { type: 'txt', q: 'How did Lily answer?', z: '莉莉怎麼回答？', opts: [['She forgave him.', '她原諒了他。', true], ['She ran away.', '她跑掉了。'], ['She was angry forever.', '她永遠都在生氣。']] },
        { type: 'txt', q: 'When will the storm arrive now?', z: '風暴現在什麼時候會到？', opts: [['in three days', '三天後', true], ['next year', '明年'], ['in thirty days', '三十天後']] }
      ]
    },
    {
      id: 'bq15', series: 'bq', ep: 15, fit: 1, boba: 1, c: '#7a8ab8', age: '11 歲', unit: U(15), zhT: '風暴提早了',
      words: ['warning', 'approach', 'secure', 'bulletin', 'unusual', 'intense', 'alert', 'hurry', 'cancel', 'delay'],
      pages: [
        { en: ['The Storm Moves Early'], zh: ['風暴提早了'], art: () => stormSky() + rainDrops(30, 0, 400, 20, 270, '#cfe3ff') + hot('hurricane', '颱風', hurricaneMap(200, 150, 2)) },
        { en: ['The radio [bulletin] repeats again and again:', '“A strong typhoon is moving faster than expected.”'], zh: ['無線電的快報一遍又一遍地說：', '「一個強烈颱風的移動速度，比預期還要快。」'],
          art: () => roomBg({ wall: '#cfd3da', win: false }) + hot('bulletin', '快報', radioBox(200, 220, 2.4)) + `<path d="M260 100 q20 -14 0 -28 M276 110 q30 -22 0 -44" stroke="#8a96ad" stroke-width="4" fill="none"/>` + T(70, 266, 1, rao('worried')) },
        { en: ['“This is an [unusual] path,” says Keeper Rao.', '“The storm is [approaching|approach] much faster than normal.”'], zh: ['「這是一條不尋常的路徑，」饒管理員說。', '「風暴靠近的速度比平常快得多。」'],
          art: () => `<rect width="400" height="280" fill="#cfe3ff"/>` + hot('unusual', '不尋常', T(200, 140, 1.8, hurricaneMap(0, 0, 1.2))) + `<path d="M60 230 Q150 200 200 150" stroke="#ef3b2d" stroke-width="5" fill="none" stroke-dasharray="8 6"/>` + T(70, 266, .9, rao('worried', { arm: 'point' })) },
        { en: ['A [warning] pops up on every phone: SEA WARNING ISSUED.', 'The wind begins to howl around the lighthouse.'], zh: ['每一支手機都跳出警報：海上警報發布。', '風開始繞著燈塔呼呼作響。'],
          art: () => stormSky() + hot('warning', '警報', phone(200, 180, 2.4, `<rect x="-13" y="-24" width="26" height="22" fill="#ef3b2d"/>${tx(0, 8, '!', { s: 24, c: '#fff' })}`)) + wind(40, 100) },
        { en: ['The sea turns gray, and the waves are [intense].', 'White foam crashes on the rocks below.'], zh: ['海變成灰色，浪變得很強烈。', '白色的浪花拍打在下方的岩石上。'],
          art: () => stormSky() + `<rect y="160" width="400" height="120" fill="#4a6a8a"/>` + R2(8).map(i => `<path d="M${(i * 53) % 380} ${180 + (i * 31) % 70} q16 -22 32 0 t32 0" stroke="#fff" stroke-width="5" fill="none"/>`).join('') + hot('intense', '強烈的', lighthouse(330, 170, .8, true)) },
        { en: ['Keeper Rao asks everyone to [secure] the doors and windows.', 'Then she turns on the big lamp for ships at sea.'], zh: ['饒管理員請大家把門窗都關好、固定好。', '接著，她把大燈打開，給海上的船看。'],
          art: () => roomBg({ wall: '#cfd3da', win: 'storm', winX: 250 }) + hot('secure', '固定好', T(120, 262, 1.2, rao('happy', { arm: 'hold' })) + doorB(208, 232, 1.15)) + T(330, 266, .9, dad('happy')) },
        { en: ['At the station, every train is [cancelled|cancel].', 'A long [delay] means no way home tonight.'], zh: ['車站裡，所有火車都停駛了。', '長時間的延誤，代表今晚沒辦法搭火車回家。'],
          art: () => roomBg({ wall: '#cfd3da', win: false }) + hot('cancel', '取消', T(200, 100, 1.5, `<rect x="-90" y="-34" width="180" height="68" rx="8" fill="#272241"/>${tx(0, 8, 'CANCELLED', { s: 28, c: '#ef5a3c' })}`)) + hot('delay', '延誤', wallClock(70, 200, 1.4, 11)) + T(250, 262, .95, lily('sad')) + T(320, 262, .95, maya('sad')) },
        { en: ['Dad checks the schedule. “The last bus leaves in ten minutes. We must [hurry]!”', 'Everyone grabs their bags and runs.'], zh: ['爸爸看時刻表：「最後一班公車十分鐘後開。我們得趕快！」', '大家抓起行李就跑。'],
          art: () => stormSky() + `<rect y="214" width="400" height="66" fill="#4a4f66"/>` + hot('hurry', '趕快', T(130, 262, 1, dad('scared', { arm: 'point' })) + T(200, 262, .9, lily('scared', { backpack: '#ef5a3c' })) + T(260, 262, .9, maya('scared')) + T(320, 262, 1, chen('worried'))) + wind(60, 80) },
        { en: ['Maya’s phone buzzes with an [alert]: “Mountain road may close tonight.”', '“Then we must go now,” says Grandma Chen calmly.'], zh: ['小雨的手機震動，出現一則警示：「山路今晚可能封閉。」', '「那我們現在就要走。」陳奶奶平靜地說。'],
          art: () => stormSky() + hot('alert', '警示', phone(120, 170, 2, `<rect x="-13" y="-24" width="26" height="22" fill="#ffb627"/>${tx(0, 8, '!', { s: 24 })}`)) + T(290, 262, 1.2, chen('happy', { arm: 'point' })) },
        { en: ['They run to the bus stop. The last bus is almost full.', '“Hold on tight,” says the driver. “It will be a bumpy ride.”'], zh: ['他們跑到公車站，最後一班公車幾乎坐滿了。', '「坐好，」司機說，「這一趟會很顛簸。」'],
          art: () => stormSky() + `<rect y="214" width="400" height="66" fill="#4a4f66"/>` + bus(250, 240, 1.6) + T(80, 262, .9, lily('worried', { backpack: '#ef5a3c' })) + T(140, 262, .9, dad('worried')) + rainDrops(30, 0, 400, 20, 270, '#cfe3ff') }
      ],
      quiz: [
        { type: 'txt', q: 'What is unusual about the typhoon?', z: '這個颱風哪裡不尋常？', opts: [['It is moving faster than expected.', '它比預期來得快。', true], ['It is tiny.', '它很小。'], ['It is warm and sunny.', '它溫暖又晴朗。']] },
        { type: 'txt', q: 'What happened to the trains?', z: '火車怎麼了？', opts: [['They were cancelled.', '停駛了。', true], ['They were free.', '免費搭乘。'], ['They were painted blue.', '被漆成藍色。']] },
        { type: 'pic', q: 'What did they run to catch?', z: '他們跑去搭什麼？', opts: [['a bus', () => bus(60, 90, 1.1), true], ['a boat', () => sailB(60, 84, 1.05)], ['a rocket', () => rocketB(60, 74, .95)]] }
      ]
    },
    {
      id: 'bq16', series: 'bq', ep: 16, fit: 1, boba: 1, c: '#d9a02a', age: '11 歲', unit: U(16), zhT: '山路夜班車',
      words: ['mountain pass', 'landslide', 'detour', 'driver', 'patience', 'block', 'headlights', 'bumpy', 'stranded', 'shortcut'],
      pages: [
        { en: ['Night Bus on the Mountain'], zh: ['山路夜班車'], art: () => mountRoad() + bus(200, 240, 1.2) + `<path d="M270 215 L400 190 V240Z" fill="#fff6b0" opacity=".3"/>` },
        { en: ['The night bus climbs into the mountains.', 'The road is dark, wet, and [bumpy].'], zh: ['夜班公車開進山裡。', '路又暗、又濕、又顛簸。'],
          art: () => hot('bumpy', '顛簸的', busIn(T(200, 262, 1.45, lily('worried', { backpack: '#ef5a3c' })))) },
        { en: ['The [driver], Mr. Ho, grips the wheel tightly.', 'His [headlights] cut two bright tunnels through the rain.'], zh: ['司機何先生緊緊握著方向盤。', '車頭燈在雨中切出兩條明亮的隧道。'],
          art: () => mountRoad() + hot('headlights', '車頭燈', `<path d="M200 220 L40 150 V260Z M200 220 L360 150 V260Z" fill="#fff6b0" opacity=".35"/>`) + hot('driver', '司機', T(200, 262, 1.3, kid({ adult: 1, hs: 'short', hair: '#3b2a20', top: '#2c5aa0', bot: '#33465a', cap: '#2c5aa0', m: 'worried', arm: 'hold' }))) },
        { en: ['“We must cross the [mountain pass] before midnight,” he says.', 'Grandma Chen hums softly to keep everyone calm.'], zh: ['「我們必須在半夜以前翻過山口，」他說。', '陳奶奶輕輕哼著歌，讓大家安心。'],
          art: () => mountRoad() + hot('mountain pass', '山口', `<path d="M190 128 V84" stroke="#c9ccd6" stroke-width="5"/><rect x="146" y="46" width="88" height="40" rx="7" fill="#2c8f6a" stroke="#fff" stroke-width="3"/>${tx(178, 74, 'PASS', { s: 19, c: '#fff' })}<path d="M205 76 l9 -18 9 18Z" fill="#fff"/>`) + bus(120, 250, .9) + note(300, 120, 1.2) },
        { en: ['Suddenly, the bus brakes hard.', 'A [landslide] has come down and [blocks|block] the whole road!'], zh: ['突然，公車緊急煞車。', '一場土石流滑下來，把整條路都擋住了！'],
          art: () => mountRoad() + hot('landslide', '土石流', rockSlide(250, 250, 2.2)) + hot('block', '擋住', bus(100, 250, .9)) + bang(180, 120, 1) },
        { en: ['“No way through,” says the driver. “We will take a [detour] around the valley.”', 'But after twenty minutes, that road is flooded, too.'], zh: ['「過不去了，」司機說，「我們繞道，從山谷旁邊走。」', '可是二十分鐘後，那條路也被水淹了。'],
          art: () => mountRoad() + hot('detour', '繞道', `<path d="M60 240 Q120 150 200 190 T330 100" stroke="#ffb627" stroke-width="6" fill="none" stroke-dasharray="10 8"/>` + tx(200, 130, 'DETOUR', { s: 24, c: '#ffb627' })) + `<path d="M280 200 Q330 190 400 210 V280 H260Z" fill="#3a78b8" opacity=".8"/>` + bus(100, 250, .8) },
        { en: ['Now the bus is [stranded] in the dark.', 'The rain taps loudly on the roof, and nobody knows what to do.'], zh: ['現在公車受困在黑暗中。', '雨聲大聲地敲著車頂，沒有人知道該怎麼辦。'],
          art: () => hot('stranded', '受困的', busIn(T(70, 258, 1.25, lily('sad')) + T(196, 258, 1.25, maya('sad')) + T(322, 258, 1.25, victor('sad')))) },
        { en: ['Grandpa Wen unfolds the old map. “Look! There is a [shortcut] along an old tunnel.”', '“But we can only walk there when the rain stops,” he adds.'], zh: ['溫爺爺攤開舊地圖：「看！沿著老隧道有一條捷徑。」', '「可是要等雨停了，我們才能走。」他補充說。'],
          art: () => roomBg({ wall: '#f2e8d0', win: false }) + hot('shortcut', '捷徑', mapCard(200, 140, 2.2, null) + `<path d="M110 190 Q170 100 280 90" stroke="#ef3b2d" stroke-width="5" fill="none" stroke-dasharray="8 6"/>`) + T(60, 266, 1, wen('happy', { arm: 'point' })) },
        { en: ['“We need [patience],” says Grandma Chen. “Let us sing together while we wait.”', 'Boba peeks out of its box, its whiskers twitching.'], zh: ['「我們需要耐心，」陳奶奶說，「等的時候，一起唱歌吧。」', '粉圓從盒子探出頭來，鬍鬚抖啊抖。'],
          art: () => `<rect width="400" height="280" fill="#2c3b5c"/>` + hot('patience', '耐心', note(120, 90, 1.6) + note(280, 100, 1.4, '#ff8fb1', .4)) + T(160, 262, 1.1, chen('sing', { arm: 'hold' })) + T(260, 262, .9, lily('happy', { arm: 'hold' })) + B(260, 214, .5, 'happy') },
        { en: ['Suddenly Maya jumps up. “Look at the hilltop!”', 'A tiny light is flashing: dot, dot, dot… “That is Mr. Hsu! He is calling us!”'], zh: ['突然小雨跳了起來：「看山頂！」', '一個小小的燈在閃：點、點、點……「是徐爺爺！他在叫我們！」'],
          art: () => hillNight({ sx: 300, sy: 130, ss: 1, ls: 1.4 }) + T(90, 270, 1, maya('joy', { arm: 'point' })) + T(160, 270, 1, lily('surprised')) + bus(220, 275, .6) }
      ],
      quiz: [
        { type: 'txt', q: 'What blocked the road?', z: '什麼擋住了路？', opts: [['a landslide', '土石流', true], ['a big cat', '一隻大貓'], ['a parade', '一場遊行']] },
        { type: 'txt', q: 'What did Grandma Chen do while they waited?', z: '等待的時候，陳奶奶做了什麼？', opts: [['She sang with everyone.', '她帶大家一起唱歌。', true], ['She fixed the bus.', '她修公車。'], ['She went swimming.', '她去游泳。']] },
        { type: 'txt', q: 'Who was flashing the light?', z: '誰在閃燈？', opts: [['Mr. Hsu', '徐爺爺', true], ['Victor', '維克'], ['Dr. Lan', '蘭醫生']] }
      ]
    },
    {
      id: 'bq17', series: 'bq', ep: 17, fit: 1, boba: 1, c: '#3b4a8a', age: '11 歲', unit: U(17), zhT: '山谷對面的光',
      words: ['communicate', 'valley', 'transmit', 'frequency', 'relay', 'wavelength', 'receive', 'clear', 'respond', 'distance'],
      pages: [
        { en: ['Light Across the Valley'], zh: ['山谷對面的光'], art: () => hillNight({ sx: 320, sy: 150, ss: 1, ls: 1.4 }) + `<path d="M0 230 Q100 280 200 240 T400 230 V280 H0Z" fill="#101530"/>` + T(70, 268, .9, lily('happy', { arm: 'hold' })) + T(130, 270, .8, maya('happy')) },
        { en: ['From the stopped bus, they can see the station across a deep [valley].', 'It is only a few kilometers away, but the road is blocked.'], zh: ['從停住的公車上，他們可以看到山谷對面的氣象站。', '它只離這裡幾公里，可是路被擋住了。'],
          art: () => hillNight({ sx: 320, sy: 150, ss: 1, ls: 1.4 }) + hot('valley', '山谷', `<path d="M0 200 Q100 250 200 250 T400 200 V280 H0Z" fill="#101530"/>`) + bus(100, 255, .7) },
        { en: ['Their phones have no signal, so they cannot [communicate] in the usual way.', '“We need another idea,” says Victor.'], zh: ['他們的手機沒有訊號，所以不能用平常的方式聯絡。', '「我們需要別的辦法。」維克說。'],
          art: () => `<rect width="400" height="280" fill="#2c3b5c"/>` + hot('communicate', '聯絡', phone(200, 180, 2.2, tx(0, 4, 'No signal', { s: 9, c: '#ef3b2d' }))) + T(70, 262, .9, victor('worried')) + T(330, 262, .9, maya('worried')) },
        { en: ['Lily takes out her flashlight. “Maya, let us use Morse code!”', 'She stands at the bus door and begins to [transmit] a message: H, E, L, P.'], zh: ['莉莉拿出手電筒：「小雨，我們用摩斯密碼！」', '她站在公車門口，開始傳送訊息：H、E、L、P。'],
          art: () => hillNight({ sx: 320, sy: 150, ss: 1, ls: 1.1 }) + hot('transmit', '傳送', T(110, 200, 1.1, flashlight(-12)) + flashRow('ssss', 150, 130, 1)) + T(90, 270, 1, lily('happy', { arm: 'hold' })) },
        { en: ['Across the valley, the light stops flashing for a moment.', 'Then it [responds|respond] with the same letters: H, E, L, P.'], zh: ['山谷對面，那盞燈停了一下。', '接著，它用同樣的字母回應了：H、E、L、P。'],
          art: () => hillNight({ sx: 320, sy: 150, ss: 1, ls: 1.5 }) + hot('respond', '回應', flashRow('ssss', 160, 90, 1)) + T(90, 270, 1, lily('joy', { arm: 'up' })) + T(160, 270, .9, maya('joy', { arm: 'up' })) },
        { en: ['Maya opens her backpack and takes out a small radio.', '“Radio waves have a [wavelength], and every station uses its own [frequency],” she says.'], zh: ['小雨打開背包，拿出一台小無線電。', '「無線電波有波長，每個電台都用自己的頻率。」她說。'],
          art: () => roomBg({ wall: '#cfd3da', win: false }) + hot('frequency', '頻率', radioBox(200, 220, 2.2)) + hot('wavelength', '波長', `<path d="M40 100 q15 -30 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke="#3b4a8a" stroke-width="5" fill="none"/>`) + T(340, 266, .9, maya('happy', { arm: 'point' })) },
        { en: ['She turns the dial slowly. Static… static… then a crackling voice.', '“Can you [receive] me? Over.” It is Mr. Hsu, and the signal is [clear]!'], zh: ['她慢慢轉動旋鈕。沙沙……沙沙……然後出現一個斷斷續續的聲音。', '「你們收得到我嗎？請回答。」是徐爺爺，而且訊號很清楚！'],
          art: () => dark('') + radioBox(200, 190, 2.4) + hot('receive', '收到', bub(200, 60, 'Can you hear me?', 190)) + sparkle(110, 110, 1) + T(70, 268, .8, maya('joy')) },
        { en: ['Because the [distance] is long, Mr. Hsu needs help.', 'He asks Maya’s mother, at home, to [relay] the news to the road crew.'], zh: ['因為距離很遠，徐爺爺需要幫忙。', '他請在家的小雨媽媽把消息轉告給道路搶修隊。'],
          art: () => `<rect width="400" height="280" fill="#2c3b5c"/>` + hot('distance', '距離', `<path d="M70 150 H330 M70 140 V160 M330 140 V160" stroke="#ffd23f" stroke-width="5"/>` + tx(200, 130, 'far away', { s: 22, c: '#ffd23f' })) + hot('relay', '接力傳話', T(70, 220, 1, phone(0, 0, 1, '')) + T(200, 220, 1, radioBox(0, 0, .8)) + T(330, 220, 1, phone(0, 0, 1, ''))) },
        { en: ['An hour later, the road crew clears the landslide.', 'The bus rolls forward, and the driver cheers.'], zh: ['一個小時後，搶修隊把土石流清開了。', '公車又往前開了，司機歡呼起來。'],
          art: () => mountRoad() + bus(230, 250, 1.1) + sparkle(110, 120, 1) + sparkle(330, 110, 1, '#fff', .4) + T(60, 268, .8, kid({ adult: 1, hs: 'short', hair: '#3b2a20', top: '#ef5a3c', bot: '#33465a', cap: '#ffd23f', m: 'joy', arm: 'up' })) },
        { en: ['“Listen carefully,” says Mr. Hsu on the radio.', '“The station roof is leaking, and the Sky Clock is getting wet! The last piece is at the top of the weather vane. Hurry!”'], zh: ['「仔細聽，」徐爺爺在無線電裡說。', '「氣象站的屋頂在漏水，天空時鐘快淋濕了！最後一片在風向標的最上面。快來！」'],
          art: () => dark('') + radioBox(130, 210, 1.8) + stationBld(300, 250, 1.4, true) + `<path d="M280 100 L286 120 M300 96 L304 120 M320 100 L324 120" stroke="#9fd0ee" stroke-width="4"/>` + bang(200, 70, 1) }
      ],
      quiz: [
        { type: 'txt', q: 'How did they talk to Mr. Hsu first?', z: '他們一開始怎麼跟徐爺爺聯絡？', opts: [['with a flashlight and Morse code', '用手電筒和摩斯密碼', true], ['with a letter', '用寫信'], ['with a drum', '用打鼓']] },
        { type: 'txt', q: 'What does every radio station use?', z: '每個電台都用什麼？', opts: [['its own frequency', '自己的頻率', true], ['a red hat', '一頂紅帽子'], ['a rope', '一條繩子']] },
        { type: 'txt', q: 'Where is the last silver piece?', z: '最後一片銀色零件在哪裡？', opts: [['at the top of the weather vane', '風向標的最上面', true], ['in the sea', '海裡'], ['in the school', '學校裡']] }
      ]
    },
    {
      id: 'bq18', series: 'bq', ep: 18, fit: 1, boba: 1, c: '#5a667d', age: '11 歲', unit: U(18), zhT: '第五個零件',
      words: ['weather vane', 'climb', 'balance', 'tower', 'fasten', 'gust', 'risk', 'nervous', 'steady', 'spin'],
      pages: [
        { en: ['The Fifth Piece'], zh: ['第五個零件'], art: () => stormSky() + rainDrops(30, 0, 400, 20, 270, '#cfe3ff') + towerV(200, 270, 1.4) },
        { en: ['At last, the bus reaches Cloud Nine Station.', 'Rain pours down, and the wind roars.'], zh: ['公車終於開到九霄氣象站。', '大雨傾盆而下，風呼呼地吼。'],
          art: () => stormSky() + rainDrops(40, 0, 400, 20, 270, '#cfe3ff') + stationBld(250, 262, 1.4, true) + bus(90, 268, .8) + wind(40, 60) },
        { en: ['Mr. Hsu waits at the door on his stick.', '“The fifth piece is inside the [weather vane] on top of the [tower],” he says.'], zh: ['徐爺爺拄著拐杖在門口等。', '「第五個零件在塔頂的風向標裡面。」他說。'],
          art: () => stormSky() + hot('weather vane', '風向標', towerV(280, 270, 1.5)) + T(100, 266, 1.2, hsu('worried', { arm: 'point' })) + rainDrops(30, 0, 400, 20, 270, '#cfe3ff') },
        { en: ['The vane [spins|spin] wildly in the wind.', 'Its metal arm shakes with every blast.'], zh: ['風向標在風裡瘋狂旋轉。', '每一陣強風，金屬手臂都在抖。'],
          art: () => stormSky() + hot('spin', '旋轉', towerV(200, 270, 1.8)) + wind(40, 80) + wind(250, 160) },
        { en: ['“Only adults will [climb],” says Grandpa Wen. “There is too much [risk] for children.”', 'Dad nods. “I will go.”'], zh: ['「只有大人可以爬，」溫爺爺說，「對孩子來說風險太大了。」', '爸爸點點頭：「我去。」'],
          art: () => stormSky() + T(130, 262, 1.2, wen('worried', { arm: 'point' })) + T(260, 262, 1.2, dad('happy', { arm: 'hold' })) + hot('risk', '風險', bang(200, 90, 1)) + rainDrops(30, 0, 400, 20, 270, '#cfe3ff') },
        { en: ['Dad [fastens|fasten] a safety rope around his waist and ties the other end to a post.', 'Then he starts up the ladder.'], zh: ['爸爸把安全繩綁在腰上，另一頭綁在柱子上。', '然後他開始爬梯子。'],
          art: () => stormSky() + towerV(280, 270, 1.4) + hot('fasten', '繫緊', ropeS(150, 250, 270, 150)) + T(150, 262, 1.1, dad('worried', { arm: 'hold' })) + hot('climb', '爬', T(275, 200, .6, dad('worried', { arm: 'up' }))) },
        { en: ['Lily and Victor hold the ladder [steady].', 'Lily feels [nervous], but she keeps her eyes on Dad.'], zh: ['莉莉和維克把梯子扶穩。', '莉莉覺得緊張，可是她的眼睛一直看著爸爸。'],
          art: () => stormSky() + towerV(250, 270, 1.4) + hot('steady', '穩穩的', T(180, 266, 1, lily('worried', { arm: 'up' })) + T(120, 266, 1, victor('worried', { arm: 'up' }))) + hot('nervous', '緊張的', tx(60, 90, '!', { s: 40, c: '#ffb627' })) },
        { en: ['A strong [gust] almost throws Dad off [balance].', 'He holds on tight and waits until it passes.'], zh: ['一陣強勁的陣風，差點把爸爸吹得失去平衡。', '他抓得牢牢的，等風過去。'],
          art: () => stormSky() + hot('gust', '陣風', wind(60, 90) + wind(220, 130)) + towerV(260, 270, 1.6) + hot('balance', '平衡', T(262, 142, .5, dad('scared', { arm: 'up' }))) },
        { en: ['At the top, Dad opens the vane. A silver piece falls into his hand!', 'He waves, and everyone cheers below.'], zh: ['爬到頂端，爸爸打開風向標。一片銀色零件掉進他的手裡！', '他揮手，下面的大家都歡呼起來。'],
          art: () => stormSky() + towerV(270, 270, 1.6) + pieceS(270, 40, 1.4) + T(268, 104, .5, dad('joy', { arm: 'wave' })) + T(100, 262, 1, lily('joy', { arm: 'up' })) + T(170, 262, 1, maya('joy', { arm: 'up' })) },
        { en: ['Inside, Mr. Hsu fits the fifth piece into the Sky Clock.', 'It starts to tick, but a gear jams. “A tiny spring is stuck deep inside,” he says. “No hand is small enough.”'], zh: ['屋子裡，徐爺爺把第五片裝進天空時鐘。', '它開始滴答，可是有個齒輪卡住了。「有一根小彈簧卡在深處，」他說，「沒有任何一隻手夠小。」'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + skyClock(200, 150, 1.8, 5) + T(70, 266, 1, hsu('worried')) + T(330, 266, .9, lily('worried')) + bang(200, 50, .8) }
      ],
      quiz: [
        { type: 'txt', q: 'Where was the fifth piece?', z: '第五片零件在哪裡？', opts: [['inside the weather vane', '在風向標裡面', true], ['under the bed', '床底下'], ['in the sea', '海裡']] },
        { type: 'txt', q: 'Who climbed the tower?', z: '誰爬上了塔？', opts: [['Dad', '爸爸', true], ['Boba', '粉圓'], ['Mochi', '麻糬']] },
        { type: 'txt', q: 'What is stuck inside the clock?', z: '時鐘裡卡住了什麼？', opts: [['a tiny spring', '一根小彈簧', true], ['a banana', '一根香蕉'], ['a sock', '一隻襪子']] }
      ]
    },
    {
      id: 'bq19', series: 'bq', ep: 19, fit: 1, boba: 1, c: '#e0a43a', age: '11 歲', unit: U(19), zhT: '最小的幫手',
      words: ['adjust', 'install', 'spring', 'tremble', 'flicker', 'power cut', 'backup', 'tiny', 'accomplish', 'miracle'],
      pages: [
        { en: ['The Smallest Helper'], zh: ['最小的幫手'], art: () => roomBg({ wall: '#e3e8f2', win: false }) + skyClock(200, 150, 1.8, 5) + B(320, 262, 1, 'happy') },
        { en: ['The wind shakes the whole station, and the lights [flicker].', 'Then, a [power cut]! Everything goes black.'], zh: ['風把整個氣象站吹得搖晃，燈一閃一閃的。', '然後，停電了！四周一片漆黑。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + `<rect width="400" height="280" fill="#101530" opacity=".84"/>` + hot('flicker', '閃爍', `<circle cx="200" cy="84" r="46" fill="#fff6b0" opacity=".14" class="blinkL"/>${bulbB(200, 74, 1.25)}`) + hot('power cut', '停電', `${tx(200, 158, 'POWER CUT', { s: 24, c: '#ffd23f' })}${[[96, 214], [200, 224], [304, 212]].map(([x, y]) => `<ellipse cx="${x - 11}" cy="${y}" rx="9" ry="11" fill="#fff"/><ellipse cx="${x + 11}" cy="${y}" rx="9" ry="11" fill="#fff"/><circle cx="${x - 9}" cy="${y - 2}" r="4.6" fill="#272241"/><circle cx="${x + 13}" cy="${y - 2}" r="4.6" fill="#272241"/>`).join('')}`) },
        { en: ['Dad connects the [backup] battery, and the lights come back, dim and yellow.', '“Hurry,” says Mr. Hsu. “The battery will not last long.”'], zh: ['爸爸接上備用電池，燈又亮了，黃黃暗暗的。', '「快點，」徐爺爺說，「電池撐不了多久。」'],
          art: () => roomBg({ wall: '#d9d2c0', win: false }) + hot('backup', '備用的', T(110, 250, 1.2, '<rect x="-24" y="-40" width="48" height="40" rx="6" fill="#5cc35a"/><rect x="-8" y="-46" width="16" height="6" fill="#272241"/>' + tx(0, -14, '+', { s: 24, c: '#fff' }))) + T(240, 262, 1.1, dad('worried', { arm: 'hold' })) + T(330, 262, 1, hsu('worried')) },
        { en: ['Mr. Hsu opens the Sky Clock. “A [spring] has slipped behind the gears.”', '“Only a [tiny] hand can reach it.”'], zh: ['徐爺爺打開天空時鐘：「有一根彈簧滑到齒輪後面了。」', '「只有很小很小的手才摸得到。」'],
          art: () => roomBg({ wall: '#d9d2c0', win: false }) + `<circle cx="226" cy="132" r="108" fill="#b8863a" stroke="#7a5420" stroke-width="8"/><circle cx="226" cy="132" r="92" fill="#5a3a24"/>${cogB(186, 108, 34)}${cogB(252, 84, 26, '#c9ccd6', 9)}${cogB(272, 148, 32, '#d98a3a', 11)}${cogB(208, 176, 24, '#c9ccd6', 9)}` + hot('spring', '彈簧', `<circle cx="228" cy="126" r="30" fill="#fff6b0" opacity=".55"/>${coilB(228, 126, .82)}`) + T(66, 270, 1.05, hsu('worried', { arm: 'point' })) },
        { en: ['Everyone slowly turns to look at Boba.', 'It sits up in its travel box and sniffs the air.'], zh: ['大家慢慢地轉頭看向粉圓。', '牠在旅行盒裡坐直了身體，聞了聞空氣。'],
          art: () => roomBg({ wall: '#d9d2c0', win: false }) + B(200, 250, 2, 'surprised') + T(60, 266, .8, lily('worried')) + T(120, 266, .8, maya('worried')) + T(290, 266, .8, hsu('worried')) + T(350, 266, .8, victor('worried')) },
        { en: ['Lily’s hands [tremble]. “Boba, are you ready?” she whispers.', 'Boba blinks its black eyes. Squeak!'], zh: ['莉莉的手在發抖：「粉圓，你準備好了嗎？」她小聲問。', '粉圓眨了眨黑眼睛。吱！'],
          art: () => roomBg({ wall: '#d9d2c0', win: false }) + hot('tremble', '發抖', T(200, 262, 1.4, lily('worried', { arm: 'hold' }), { c: 'shake' })) + B(280, 214, 1, 'joy') },
        { en: ['First, Mr. Hsu stops the gears so Boba will be safe.', 'Then Boba crawls through the narrow opening.'], zh: ['首先，徐爺爺把齒輪停住，讓粉圓安全。', '然後粉圓從窄窄的開口爬了進去。'],
          art: () => roomBg({ wall: '#d9d2c0', win: false }) + skyClock(200, 150, 2.4, 5) + B(200, 160, .45, 'happy') + T(70, 266, .9, hsu('happy', { arm: 'hold' })) },
        { en: ['Lily [adjusts|adjust] the lamp so Boba can see.', 'Boba pushes the spring back into place with its nose.'], zh: ['莉莉調整檯燈，讓粉圓看得見。', '粉圓用鼻子把彈簧推回原來的位置。'],
          art: () => dark('') + hot('adjust', '調整', T(70, 150, 1.2, flashlight(-8))) + skyClock(240, 150, 2.4, 5) + B(240, 160, .45, 'happy') + T(80, 270, .8, lily('happy', { arm: 'hold' })) },
        { en: ['Mr. Hsu tightens the last screw to [install] the cover.', 'The needle starts to move!'], zh: ['徐爺爺把最後一顆螺絲鎖緊，把蓋子裝好。', '指針開始動了！'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + hot('install', '安裝', skyClock(200, 150, 2.2, 5)) + T(80, 266, 1, hsu('joy', { arm: 'hold' })) + sparkle(200, 50, 1) },
        { en: ['“We [accomplished|accomplish] it!” Maya cheers. “It is a [miracle]!”', 'But the needle does not stop at the typhoon sign.'], zh: ['「我們做到了！」小雨歡呼，「這是奇蹟！」', '可是指針沒有停在颱風的記號上。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + hot('miracle', '奇蹟', sparkle(200, 60, 1.6)) + skyClock(200, 160, 1.8, 5) + T(60, 266, .9, maya('joy', { arm: 'up' })) + T(340, 266, .9, lily('joy', { arm: 'up' })) + hot('accomplish', '完成', heart(120, 100, 1)) },
        { en: ['It swings past the typhoon, to a little red sun that none of them has seen before.', '“That is not a typhoon,” Mr. Hsu whispers. “It is something much bigger.”'], zh: ['指針越過颱風的記號，指向一個大家從來沒看過的小紅太陽。', '「那不是颱風，」徐爺爺小聲說，「是更大的東西。」'],
          art: () => dark('') + T(200, 120, 2.2, `<circle r="40" fill="#f6ecd2" stroke="#b8863a" stroke-width="5"/><circle cx="20" cy="-14" r="8" fill="#ef3b2d"/><path d="M0 0 L20 -14" stroke="#7a5420" stroke-width="4"/>`) + T(70, 270, .9, hsu('scared')) + T(330, 270, .9, lily('surprised')) + bang(200, 30, .9) }
      ],
      quiz: [
        { type: 'txt', q: 'Why did they use a backup battery?', z: '他們為什麼要用備用電池？', opts: [['There was a power cut.', '停電了。', true], ['It was Monday.', '今天是星期一。'], ['The cat asked.', '貓咪要求的。']] },
        { type: 'txt', q: 'Who could reach the tiny spring?', z: '誰摸得到小彈簧？', opts: [['Boba', '粉圓', true], ['Dad', '爸爸'], ['Grandpa Wen', '溫爺爺']] },
        { type: 'pic', q: 'What did the needle point to at the end?', z: '最後指針指向什麼？', opts: [['a little red sun', () => redSunB(60, 74, 1.15), true], ['a banana', () => bananaB(60, 74, 1.1)], ['a sock', () => sock(60, 100, 2)]] }
      ]
    },
    {
      id: 'bq20', series: 'bq', ep: 20, fit: 1, boba: 1, c: '#c0305a', age: '11 歲', unit: U(20), zhT: '天空變紅了',
      words: ['aurora', 'solar', 'magnetic', 'particle', 'glow', 'celebrate', 'unforgettable', 'adventure', 'discover', 'mystery'],
      pages: [
        { en: ['The Sky Turns Red'], zh: ['天空變紅了'], art: () => hillNight({ sx: 200, sy: 200, ss: 1.2, ls: 1 }) + aurora() + T(110, 270, .9, lily('joy', { arm: 'up' })) + B(300, 272, .8, 'joy') },
        { en: ['The Sky Clock tells everyone exactly when and where the typhoon will land.', 'The town has time to get ready, and nobody is caught by surprise.'], zh: ['天空時鐘準確地告訴大家颱風會在什麼時候、什麼地方登陸。', '鎮上的人有時間準備，沒有人措手不及。'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'storm', winX: 250 }) + skyClock(120, 150, 1.5, 5) + T(300, 262, 1, hsu('happy', { arm: 'point' })) },
        { en: ['The needle also points to a red sun. “That means a [solar] storm,” says Mr. Hsu.', '“Not rain or wind, but energy from the sun.”'], zh: ['指針還指著那個紅色的太陽。「那代表太陽風暴。」徐爺爺說。', '「不是雨也不是風，而是來自太陽的能量。」'],
          art: () => dark('') + hot('solar', '太陽的', sun(200, 110, 1.4)) + T(90, 270, 1, hsu('happy', { arm: 'point' })) },
        { en: ['“Tiny [particles|particle] fly from the sun toward Earth,” he explains.', '“Earth’s [magnetic] shield pushes most of them away.”'], zh: ['「很小很小的粒子從太陽飛向地球，」他解釋。', '「地球的磁場保護罩會把大部分粒子推開。」'],
          art: () => dark('') + sun(54, 140, .95) + hot('particle', '粒子', R2(18).map(i => { const r = i % 3, t = Math.floor(i / 3); return `<circle cx="${116 + t * 21}" cy="${[112, 140, 168][r] + (t > 3 ? [-1, 0, 1][r] * (t - 3) * 15 : 0)}" r="4" fill="#ffd23f"/>`; }).join('') + `<path d="M218 96 Q250 40 306 26 M306 26 l-12 -4 M306 26 l-7 11 M218 184 Q250 240 306 254 M306 254 l-12 4 M306 254 l-7 -11" stroke="#ffd23f" stroke-width="4" fill="none" stroke-linecap="round"/>`) + hot('magnetic', '磁的', `<path d="M300 32 Q216 140 300 248 M318 52 Q250 140 318 228" stroke="#69c3ff" stroke-width="6" fill="none" stroke-linecap="round"/>`) + hot('Earth', '地球', earth(336, 140, 44)) },
        { en: ['By morning, the typhoon has passed.', 'The rain stops, and everyone is safe, even the roof of the station.'], zh: ['天亮的時候，颱風已經過去。', '雨停了，大家都平安，連氣象站的屋頂也沒事。'],
          art: () => skyBg() + sun(320, 70, 1) + stationBld(200, 250, 1.6, false) + rainbow(200, 200, 120) + T(80, 266, .9, lily('joy')) },
        { en: ['That night, the sky above the hill begins to [glow].', 'A soft red light spreads over the stars.'], zh: ['那天晚上，山頂上的天空開始發光。', '一層柔和的紅光，慢慢蓋過了星星。'],
          art: () => hillNight({ sx: 260, sy: 200, ss: 1.1, ls: .8 }) + hot('glow', '發光', `<path d="M0 150 Q100 60 200 130 T400 90 V160 Q300 190 200 160 T0 190Z" fill="#ff4d6d" opacity=".35"/>`) },
        { en: ['“An [aurora]!” gasps Maya. “It is so rare to see one here!”', 'Ribbons of red and green dance across the sky.'], zh: ['「極光！」小雨倒抽一口氣，「在這裡看到真是太少見了！」', '紅色和綠色的光帶在天空中跳舞。'],
          art: () => hillNight({ sx: 260, sy: 210, ss: 1, ls: .7 }) + hot('aurora', '極光', aurora() + aurora()) + T(100, 270, .9, maya('joy', { arm: 'up' })) + T(160, 270, .9, lily('joy', { arm: 'up' })) },
        { en: ['Everyone [celebrates|celebrate] on the hilltop.', 'Grandma Chen sings, Mochi purrs, and Victor and Lily share a cup of hot cocoa.'], zh: ['大家在山頂一起慶祝。', '陳奶奶唱歌，麻糬呼嚕呼嚕叫，維克和莉莉分喝一杯熱可可。'],
          art: () => hillNight({ sx: 330, sy: 210, ss: .8, ls: .6 }) + aurora() + hot('celebrate', '慶祝', note(120, 80, 1.3) + sparkle(280, 70, 1)) + T(110, 270, 1, chen('sing', { arm: 'up' })) + T(190, 270, .9, lily('joy', { arm: 'hold' })) + T(250, 270, .9, victor('joy')) + mochi(320, 272, .6, 'happy') },
        { en: ['It is an [unforgettable] night.', 'In her notebook, Lily writes: “What an [adventure]! We [discovered|discover] a clock, a friend, and a sky full of colors.”'], zh: ['這是一個難忘的夜晚。', '莉莉在筆記本裡寫下：「真是一場冒險！我們發現了一個時鐘、一個朋友，還有滿天的顏色。」'],
          art: () => roomBg({ wall: '#38406b', floor: '#4a3f5e', win: false }) + hot('adventure', '冒險', notebook(200, 170, 1.5, tx(0, 6, 'THE END?', { s: 16, c: '#ef5a3c' }), -4)) + T(80, 266, 1, lily('happy', { arm: 'hold' })) + hot('unforgettable', '難忘的', sparkle(330, 80, 1.4)) },
        { en: ['Then Boba stops chewing, and its little ears turn toward the sea.', 'Far out on the dark water, a new light blinks: three short, three long, three short. “Not again,” Lily grins. “A new [mystery]!”'], zh: ['這時，粉圓停下咬東西的動作，小耳朵轉向大海。', '遠遠的黑色海面上，有一道新的光在閃：三短、三長、三短。「不會吧！」莉莉笑著說，「又一個新謎團！」'],
          art: () => seaSurf({ y: 170 }).replace('#bfe6ff', '#141c3d') + `<rect width="400" height="280" fill="#141c3d" opacity=".75"/>` + stars(30, 120) + lightDot(310, 160, 1.3) + hot('mystery', '謎團', tx(300, 80, '?', { s: 60, c: '#fff6b0' })) + T(90, 270, 1.1, lily('joy', { arm: 'point' })) + B(170, 272, .9, 'surprised') }
      ],
      quiz: [
        { type: 'txt', q: 'What did the red sun on the Sky Clock mean?', z: '天空時鐘上的紅太陽代表什麼？', opts: [['a solar storm', '太陽風暴', true], ['a birthday', '生日'], ['a picnic', '野餐']] },
        { type: 'txt', q: 'What did the sky do at night?', z: '晚上天空發生什麼事？', opts: [['It glowed with an aurora.', '它出現了極光。', true], ['It rained candy.', '它下起糖果雨。'], ['It disappeared.', '它不見了。']] },
        { type: 'txt', q: 'What did Boba notice at the end?', z: '最後粉圓注意到什麼？', opts: [['a new light over the sea', '海上的一道新的光', true], ['a pizza', '一個披薩'], ['a new wheel', '一個新轉輪']] }
      ]
    }
  );
})();
fineAll(/^bq/); FINE.off();
