/* 粉圓系列（三線鼠／侏儒倉鼠，主人莉莉）：每個級別 3 本，2026-12-19 起全部上架（不用等日子）。照顧方式照獸醫常見建議：白天讓牠睡、實心轉輪、厚墊料、沙浴不洗水、磨牙木、新鮮的水、少量蔬菜、不給甜食 */
(() => {
  /* 正面的小倉鼠，腳在 (0,0)；o.c 毛色、o.cheeks 塞滿的臉頰、o.item 捧著的東西、o.stripe 頭上那條深色線 */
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

  (window.STORIES = window.STORIES || []).push(
    {
      id: 'ham6', fit: 1, boba: 1, c: '#d58a9a', age: '6 歲', unit: 'Phonics · Unit 5 sm sn st sw / Unit 8 th wh', zhT: '小倉鼠粉圓',
      words: ['white', 'wheel', 'smell', 'snack', 'teeth', 'bath', 'slide', 'smile'],
      pages: [
        { en: ['Boba the Hamster'], zh: ['小倉鼠粉圓'],
          art: () => roomBg({ wall: '#fde8ef', winX: 300 }) + cage(170, 262, 1, hot('hamster', '倉鼠', T(-20, -18, 1.1, hamster('joy', W))) + hamWheel(90, -18, .9)) + heart(330, 80) },
        { en: ['This is Boba. Boba is a little hamster.', 'She is [white], with a gray stripe on her head.'], zh: ['這是粉圓，粉圓是一隻小倉鼠。', '她是白色的，頭上有一條灰色的線。'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('hamster', '倉鼠', T(200, 250, 2.4, hamster('happy', W))) + sparkle(110, 80, .8) + sparkle(300, 110, .6) },
        { en: ['In the day, Boba sleeps in her little house.', 'Shh! Do not wake her up.'], zh: ['白天，粉圓在她的小房子裡睡覺。', '噓！不要吵醒她。'],
          art: () => roomBg({ wall: '#fde8ef', winX: 300 }) + cage(170, 262, 1, house(20, -18, 1.4) + T(20, -18, .7, hamster('sleep', W)) + tx(70, -110, 'z z', { s: 18, c: '#8a63d2' })) },
        { en: ['At night, Boba runs on her [wheel].', 'Run, run, run!'], zh: ['晚上，粉圓在她的滾輪上跑。', '跑、跑、跑！'],
          art: () => night() + cage(170, 262, 1, hot('wheel', '滾輪', hamWheel(-10, -18, 1.4, T(0, -14, .8, hamster('joy', W), { c: 'bob' })))) + tx(330, 210, 'Run!', { s: 20, c: '#fff' }) },
        { en: ['Sniff, sniff! Boba can [smell] a [snack].', 'It is a little bit of carrot.'], zh: ['嗅、嗅！粉圓聞到點心的味道。', '是一小塊紅蘿蔔。'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('hamster', '倉鼠', T(150, 250, 2, hamster('surprised', W))) + hot('snack', '點心', T(290, 220, 2.4, carrotBit())) + `<path d="M200 140 q20 -10 40 4 m-36 14 q20 -10 40 4" stroke="#ff8a1e" stroke-width="3" fill="none" opacity=".6"/>` },
        { en: ['Boba puts food in her cheeks.', 'Look! Her cheeks are so big!'], zh: ['粉圓把食物塞進臉頰裡。', '你看！她的臉頰好大！'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('hamster', '倉鼠', T(200, 250, 2.4, hamster('joy', { ...W, cheeks: 1 }))) + [[90, 220], [110, 236], [300, 230], [320, 214]].map(([x, y]) => seed(x, y, 1.6)).join('') },
        { en: ['Boba’s [teeth] grow and grow.', 'She chews on a wood stick to keep them short.'], zh: ['粉圓的牙齒一直長、一直長。', '她咬木頭棒，讓牙齒不會太長。'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('teeth', '牙齒', T(200, 250, 2.4, hamster('happy', { ...W, item: chew(1.2) }))) },
        { en: ['Boba does not take a water [bath].', 'She rolls in sand to get clean!'], zh: ['粉圓不洗水澡。', '她在沙子裡打滾，把自己弄乾淨！'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('bath', '洗澡', sandBath(200, 250, 2.2, T(0, -22, .55, `<g transform="rotate(-70)">${hamster('joy', W)}</g>`))) + `<g opacity=".5">${R2(8).map(i => `<circle cx="${150 + i * 14}" cy="${150 - (i % 3) * 10}" r="3" fill="#e9d4a6"/>`).join('')}</g>` },
        { en: ['Boba goes down the [slide]. Wheee!', 'Boba is happy, and we [smile] too.'], zh: ['粉圓溜下溜滑梯，咻！', '粉圓很開心，我們也笑了。'],
          art: () => roomBg({ wall: '#fde8ef', winX: 300 }) + cage(170, 262, 1, hot('slide', '溜滑梯', `<path d="M-120 -18 V-100 H-90 L-10 -18" fill="none" stroke="#ffb43a" stroke-width="8" stroke-linejoin="round"/>` + T(-60, -52, .6, hamster('joy', W)))) + hot('smile', '微笑', T(345, 262, .8, kid({ hs: 'bob', hair: '#2a1d16', top: '#d58a9a', skirt: '#33465a', m: 'joy' }))) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the wheel.', z: '哪一個是 wheel？', say: 'wheel', opts: [['wheel', () => hamWheel(60, 120, .9), true], ['slide', () => `<path d="M10 120 V40 H40 L110 120" fill="none" stroke="#ffb43a" stroke-width="8"/>`], ['house', () => house(60, 110, 1.6)]] },
        { type: 'txt', q: 'When does Boba run on her wheel?', z: '粉圓什麼時候在滾輪上跑？', opts: [['at night', '晚上', true], ['in the morning', '早上'], ['at lunch', '中午']] },
        { type: 'txt', q: 'How does Boba get clean?', z: '粉圓怎麼把自己弄乾淨？', opts: [['She rolls in sand.', '她在沙子裡打滾。', true], ['She takes a water bath.', '她洗水澡。'], ['She swims.', '她去游泳。']] }
      ]
    },
    {
      id: 'ham8', fit: 1, boba: 1, c: '#e0a43a', age: '8 歲', unit: 'Our World 2 · Unit 5 Day by Day', zhT: '粉圓忙碌的夜晚',
      words: ['in the morning', 'every day', 'in the evening', 'hungry', 'thirsty', 'carrots', 'climb', 'at night', 'under', 'big teeth', 'tired', 'vet', 'always', 'never'],
      pages: [
        { en: ['Boba’s Busy Night'], zh: ['粉圓忙碌的夜晚'],
          art: () => night() + cage(190, 262, 1, hamWheel(70, -18, 1.1, T(0, -14, .7, hamster('joy', W), { c: 'bob' })) + house(-80, -18, 1.1)) + tx(70, 60, '★', { s: 22, c: '#ffd23f' }) },
        { en: ['Lily has a pet hamster. Her name is Boba.', 'She is small and soft, with a gray stripe on her head.'], zh: ['莉莉有一隻寵物倉鼠，名字叫粉圓。', '她又小又軟，頭上有一條灰色的線。'],
          art: () => roomBg({ wall: '#fff3dc', winX: 300 }) + hot('lily', '莉莉', T(110, 262, 1.05, lily('joy', { arm: 'point' }))) + hot('hamster', '倉鼠', T(250, 240, 1.8, hamster('happy', W))) },
        { en: ['[In the morning|in the morning], Lily gets up and goes to school.', 'Boba is asleep. Hamsters sleep in the day [every day].'], zh: ['早上，莉莉起床去上學。', '粉圓在睡覺，倉鼠每天白天都在睡覺。'],
          art: () => roomBg({ wall: '#fff3dc', winX: 300 }) + cage(150, 262, .9, house(0, -18, 1.4) + T(0, -18, .7, hamster('sleep', W)) + tx(50, -110, 'z z z', { s: 18, c: '#8a63d2' })) + hot('lily', '莉莉', T(340, 262, .95, lily('happy', { arm: 'wave', backpack: '#ffb43a' }))) },
        { en: ['[In the evening|in the evening], Boba wakes up.', 'She is [hungry] and [thirsty].'], zh: ['傍晚，粉圓醒來了。', '她又餓又渴。'],
          art: () => roomBg({ wall: '#f3dcc4', winX: 300, win: 'night' }) + cage(170, 262, 1, hot('thirsty', '口渴的', waterBottle(110, -40, 1.4)) + hot('hungry', '餓的', T(0, -18, 1.1, hamster('worried', W)))) },
        { en: ['Lily gives her hamster food and a tiny piece of [carrot|carrots].', 'She gives her fresh water too. No candy for hamsters!'], zh: ['莉莉給她倉鼠飼料和一小塊紅蘿蔔。', '她也給她新鮮的水。倉鼠不可以吃糖果！'],
          art: () => roomBg({ wall: '#f3dcc4', win: false }) + hot('lily', '莉莉', T(100, 262, 1.05, lily('happy', { arm: 'hold' }))) + hot('carrots', '紅蘿蔔', T(260, 250, 1.8, hamster('joy', { ...W, item: carrotBit(1.3) }))) + `<g transform="translate(340 120)"><rect x="-16" y="-12" width="32" height="24" rx="4" fill="#ffd8e4"/><path d="M-20 -16 L20 16 M20 -16 L-20 16" stroke="#ef5a3c" stroke-width="5"/></g>` },
        { en: ['Boba can [climb] and run.', 'She runs on her wheel [at night].'], zh: ['粉圓會爬，也會跑。', '她晚上在滾輪上跑。'],
          art: () => night() + cage(170, 262, 1, hot('climb', '爬', `<path d="M-120 -18 V-120" stroke="#a8693a" stroke-width="10"/>` + T(-120, -70, .6, hamster('joy', W))) + hot('wheel', '滾輪', hamWheel(40, -18, 1.3, T(0, -14, .7, hamster('joy', W), { c: 'bob' })))) },
        { en: ['Where is Boba? She is [under] the bedding!', 'Hamsters love to dig.'], zh: ['粉圓在哪裡？她在墊料下面！', '倉鼠很喜歡挖洞。'],
          art: () => roomBg({ wall: '#fff3dc', win: false }) + cage(200, 262, 1.1, `<path d="M-60 -18 Q-40 -60 0 -62 Q40 -60 60 -18Z" fill="#f2e3c4"/>${R2(8).map(i => `<path d="M${-50 + i * 13} ${-30 - (i % 3) * 8} q4 -5 8 0" stroke="#d9c39a" stroke-width="2" fill="none"/>`).join('')}` + hot('under', '在…下面', `<g transform="translate(30 -52) scale(.9)"><circle cx="-17" cy="-6" r="8" fill="#ece8e2"/><circle cx="17" cy="-6" r="8" fill="#ece8e2"/><ellipse cy="10" rx="24" ry="18" fill="#ece8e2"/>${face('happy', 0, 10, .7)}</g>`)) + tx(200, 70, '?', { s: 34, c: '#e0a43a' }) },
        { en: ['Boba has [big teeth]. They never stop growing.', 'So she chews on wood to keep them short.'], zh: ['粉圓有大大的牙齒，它們一直長。', '所以她咬木頭，讓牙齒不會太長。'],
          art: () => roomBg({ wall: '#fff3dc', win: false }) + hot('big teeth', '大牙齒', T(200, 250, 2.4, hamster('joy', { ...W, item: chew(1.2) }))) },
        { en: ['One day, Boba was [tired] and did not eat.', 'Lily and Mom took her to the [vet]. Soon she was OK!'], zh: ['有一天，粉圓很累，也不吃東西。', '莉莉和媽媽帶她去看獸醫，很快她就好了！'],
          art: () => roomBg({ wall: '#e8f6f4', win: false }) + table(200, 262, 1.1) + T(200, 204, 1, hamster('tired', W)) + hot('vet', '獸醫', T(310, 262, 1.05, kid({ adult: 1, hs: 'bun', hair: '#2a1d16', top: '#5cc35a', coat: '#fff', glasses: 1, m: 'happy', arm: 'point' }))) + T(80, 262, .95, lily('worried')) },
        { en: ['Lily [always] lets Boba sleep in the day.', 'She [never] wakes her up. Good night... I mean, good morning, Boba!'], zh: ['莉莉總是讓粉圓白天睡覺。', '她從來不吵醒她。晚安……不對，早安，粉圓！'],
          art: () => roomBg({ wall: '#fff3dc', winX: 300 }) + cage(150, 262, .9, house(0, -18, 1.4) + T(0, -18, .7, hamster('sleep', W))) + hot('lily', '莉莉', T(340, 262, 1, lily('joy', { arm: 'wave' }))) + heart(250, 70) }
      ],
      quiz: [
        { type: 'pic', q: 'What can Boba chew on?', z: '粉圓可以咬什麼？', opts: [['wood', () => `<g transform="translate(60 80) rotate(-12)"><rect x="-44" y="-14" width="88" height="28" rx="8" fill="#c98b4e"/><path d="M-34 -4 H20 M-20 6 H30" stroke="#a8693a" stroke-width="3" stroke-linecap="round"/><ellipse cx="44" cy="0" rx="6" ry="14" fill="#e3b98a"/></g>`, true], ['candy', () => `<g transform="translate(60 80)"><circle r="18" fill="#ff8fb1"/><path d="M-18 0 L-34 -10 V10Z M18 0 L34 -10 V10Z" fill="#ff8fb1"/></g>`], ['a phone', () => `<rect x="38" y="40" width="44" height="78" rx="8" fill="#272241"/><rect x="44" y="50" width="32" height="54" fill="#69c3ff"/>`]] },
        { type: 'txt', q: 'When does Boba sleep?', z: '粉圓什麼時候睡覺？', opts: [['in the day', '白天', true], ['at night', '晚上'], ['never', '從來不睡']] },
        { type: 'txt', q: 'Why did Lily take Boba to the vet?', z: '莉莉為什麼帶粉圓去看獸醫？', opts: [['She was tired and did not eat.', '她很累又不吃東西。', true], ['She was too big.', '她太大了。'], ['She wanted to swim.', '她想游泳。']] }
      ]
    },
    {
      id: 'ham11', fit: 1, boba: 1, c: '#a8894a', age: '11 歲', unit: 'Our World 5 · Unit 2 Copycat Animals', zhT: '粉圓的求生妙招',
      words: ['stripe', 'prey', 'hunt', 'hide', 'predator', 'escape', 'store', 'supplies', 'shelter', 'frighten'],
      pages: [
        { en: ['Boba’s Wild Tricks'], zh: ['粉圓的求生妙招'],
          art: () => steppe() + hot('hamster', '倉鼠', T(200, 250, 1.8, hamster('joy', W))) + owl(330, 110, .8, 'happy') },
        { en: ['Lily has a dwarf hamster named Boba.', 'She has a gray [stripe] on her head and back.'], zh: ['莉莉有一隻小倉鼠，名字叫粉圓。', '她的頭和背上有一條灰色的條紋。'],
          art: () => roomBg({ wall: '#eef3e2', winX: 300 }) + hot('lily', '莉莉', T(110, 262, 1.05, lily('joy', { arm: 'point' }))) + hot('stripe', '條紋', T(250, 240, 1.9, hamster('happy', W))) },
        { en: ['Boba’s wild cousins live on dry, grassy plains.', 'There, hamsters are [prey]. Owls [hunt] them.'], zh: ['粉圓的野生親戚住在乾燥的草原上。', '在那裡，倉鼠是獵物，貓頭鷹會獵捕牠們。'],
          art: () => steppe() + hot('hunt', '獵捕', owl(300, 120, 1.2)) + hot('prey', '獵物', T(130, 240, 1.2, hamster('scared'))) },
        { en: ['Their gray-brown fur helps them [hide] in the dry grass.', 'Can you see the hamster?'], zh: ['牠們灰棕色的毛，能幫牠們躲在乾草裡。', '你看得到倉鼠嗎？'],
          art: () => steppe() + hot('hide', '躲藏', T(230, 236, 1, hamster('wink', { c: '#bfa77a', belly: '#d9c79a', stripe: '#6b5a3a' }))) + `<g>${R2(14).map(i => `<path d="M${180 + i * 6} 240 q2 -20 5 -28" stroke="#a89548" stroke-width="3" fill="none"/>`).join('')}</g>` + tx(110, 100, '?', { s: 34, c: '#a8894a' }) },
        { en: ['When a [predator] comes, a hamster runs into its tunnel.', 'That is how it can [escape]!'], zh: ['掠食者來的時候，倉鼠會跑進牠的地道。', '牠就是這樣逃走的！'],
          art: () => `<rect width="400" height="280" fill="#cfe8f7"/>` + grass(120) + `<rect y="150" width="400" height="130" fill="#a87a4e"/><path d="M80 150 Q90 200 160 210 H300 Q330 210 330 240" stroke="#6b4a2e" stroke-width="34" fill="none" stroke-linecap="round"/>` + hot('predator', '掠食者', owl(90, 90, 1)) + hot('escape', '逃走', T(200, 222, .7, hamster('surprised'))) },
        { en: ['Hamsters [store] food. They fill their cheeks with seeds.', 'Then they carry the seeds home to their nest.'], zh: ['倉鼠會儲存食物，牠們把種子塞滿臉頰。', '然後把種子帶回家裡的窩。'],
          art: () => steppe() + hot('store', '儲存', T(200, 250, 2, hamster('joy', { cheeks: 1 }))) + [[90, 240], [110, 252], [300, 246], [320, 236], [280, 256]].map(([x, y]) => seed(x, y, 1.8)).join('') },
        { en: ['A burrow is a safe [shelter] under the ground.', 'It has rooms for sleeping and for [supplies] of food.'], zh: ['地洞是地底下安全的避難處。', '裡面有睡覺的房間，也有放存糧的房間。'],
          art: () => `<rect width="400" height="280" fill="#cfe8f7"/>` + grass(60) + `<rect y="80" width="400" height="200" fill="#a87a4e"/><path d="M60 80 V140 H340" stroke="#6b4a2e" stroke-width="26" fill="none"/>` + hot('shelter', '避難處', `<ellipse cx="140" cy="200" rx="60" ry="36" fill="#6b4a2e"/><ellipse cx="140" cy="224" rx="50" ry="10" fill="#e8d4a0"/>` + T(140, 226, .6, hamster('sleep'))) + hot('supplies', '存糧', `<ellipse cx="290" cy="200" rx="56" ry="34" fill="#6b4a2e"/>${R2(12).map(i => seed(256 + (i % 6) * 13, 214 - Math.floor(i / 6) * 9, 1.4)).join('')}`) + `<path d="M140 140 V166 M290 140 V168" stroke="#6b4a2e" stroke-width="20"/>` },
        { en: ['Boba lives in a cage, but she still likes to dig and store food.', 'So Lily gives her deep bedding and a little house.'], zh: ['粉圓住在籠子裡，但她還是喜歡挖洞和存食物。', '所以莉莉給她很厚的墊料和一間小房子。'],
          art: () => roomBg({ wall: '#eef3e2', winX: 300 }) + cage(170, 262, 1, `<rect x="-150" y="-60" width="300" height="42" fill="#f2e3c4"/>` + house(-70, -60, 1.1) + T(40, -60, .9, hamster('joy', { ...W, cheeks: 1 })) + hamWheel(110, -60, .8)) },
        { en: ['Lily never wants to [frighten] Boba.', 'She moves slowly and speaks softly. Now Boba trusts her!'], zh: ['莉莉從來不想嚇到粉圓。', '她動作很慢，說話很輕。現在粉圓很信任她！'],
          art: () => roomBg({ wall: '#eef3e2', win: false }) + hot('lily', '莉莉', T(150, 262, 1.15, lily('joy', { arm: 'hold', item: T(10, -8, .5, hamster('joy', W)) }))) + heart(280, 80) + sparkle(300, 140, .7) }
      ],
      quiz: [
        { type: 'pic', q: 'Which animal hunts hamsters?', z: '哪一種動物會獵捕倉鼠？', opts: [['owl', () => owl(60, 120, 1.2), true], ['hamster', () => T(60, 120, 1.1, hamster('happy'))], ['fish', () => T(60, 80, 1.1, fishC('happy'))]] },
        { type: 'txt', q: 'What does a hamster do when a predator comes?', z: '掠食者來的時候，倉鼠會怎麼做？', opts: [['It runs into its tunnel.', '牠跑進地道。', true], ['It climbs a tree.', '牠爬上樹。'], ['It sings a song.', '牠唱歌。']] },
        { type: 'txt', q: 'Why does Lily move slowly?', z: '莉莉為什麼動作很慢？', opts: [['She doesn’t want to frighten Boba.', '她不想嚇到粉圓。', true], ['She is tired.', '她很累。'], ['She is late.', '她遲到了。']] }
      ]
    },
    {
      id: 'ham12', fit: 1, boba: 1, c: '#7a8ab8', age: '12 歲', unit: 'Our World 5 · Unit 2 Copycat Animals', zhT: '粉圓上科展',
      words: ['species', 'predict', 'data', 'camouflage', 'predator', 'characteristic', 'adapt', 'environment', 'share', 'discover'],
      pages: [
        { en: ['Boba and the Science Fair'], zh: ['粉圓上科展'],
          art: () => night() + cage(170, 262, 1, hot('hamster', '倉鼠', hamWheel(20, -18, 1.4, T(0, -14, .8, hamster('joy', W), { c: 'bob' })))) + T(340, 210, .8, notepad(0, 0, 1, 4)) },
        { en: ['For the science fair, Lily decided to study her hamster, Boba.', 'Boba is a winter white dwarf hamster, a [species] from the cold plains of Asia.'], zh: ['為了科展，莉莉決定研究她的倉鼠粉圓。', '粉圓是一隻冬白侏儒倉鼠，這個物種來自亞洲寒冷的草原。'],
          art: () => roomBg({ wall: '#e3e8f2', winX: 300 }) + hot('lily', '莉莉', T(110, 262, 1.05, lily('happy', { arm: 'point' }))) + hot('species', '物種', T(250, 240, 1.8, hamster('happy', W))) },
        { en: ['First, Lily [predict]ed, “Boba will run most at night.”', 'Then she put a counter on Boba’s wheel.'], zh: ['首先，莉莉預測：「粉圓大多會在晚上跑。」', '接著她在粉圓的滾輪上裝了一個計數器。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + hot('lily', '莉莉', T(90, 262, 1, lily('happy'))) + say(140, 70, 'Most at night!', { tail: -30 }) + hamWheel(270, 250, 1.4) + hot('counter', '計數器', `<rect x="300" y="210" width="60" height="30" rx="5" fill="#272241"/>${tx(330, 231, '0482', { s: 14, c: '#7cf0c8' })}`) },
        { en: ['For a week, she collected [data] every morning and every evening.', 'Her prediction was right. Boba ran several kilometers each night!'], zh: ['她花了一個星期，每天早上和傍晚都收集資料。', '她的預測是對的，粉圓每天晚上都跑好幾公里！'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + hot('data', '資料', `<g transform="translate(200 150)"><rect x="-130" y="-90" width="260" height="170" rx="8" fill="#fff" stroke="#7a8ab8" stroke-width="4"/>${tx(0, -66, 'Night vs. Day', { s: 14 })}<path d="M-100 60 H110 M-100 60 V-50" stroke="#555b70" stroke-width="2"/>${R2(7).map(i => `<rect x="${-90 + i * 28}" y="${60 - (64 + (i * 13) % 26)}" width="10" height="${64 + (i * 13) % 26}" fill="#3b4f9a"/><rect x="${-79 + i * 28}" y="${60 - 8 - (i % 2) * 4}" width="10" height="${8 + (i % 2) * 4}" fill="#ffd23f"/>`).join('')}${tx(-60, 76, 'night', { s: 10, c: '#3b4f9a' })}${tx(30, 76, 'day', { s: 10, c: '#c9a000' })}</g>`) },
        { en: ['Then Lily read about wild hamsters. In winter, their fur can turn white.', 'This [camouflage] helps them hide from a [predator] in the snow.'], zh: ['後來莉莉讀到野生倉鼠的資料：冬天時，牠們的毛會變白。', '這種偽裝能幫牠們在雪地裡躲開掠食者。'],
          art: () => steppe(true) + hot('camouflage', '偽裝', T(220, 240, 1.2, hamster('wink', { c: '#f4f6fa', belly: '#ffffff', stripe: '#c9ccd6' }))) + hot('predator', '掠食者', owl(90, 110, 1)) + tx(120, 46, '?', { s: 28, c: '#7a8ab8' }) },
        { en: ['White winter fur is a [characteristic] of this species.', 'It helps them [adapt] to a cold [environment].'], zh: ['冬天變白的毛是這個物種的特徵。', '它幫助牠們適應寒冷的環境。'],
          art: () => `<rect width="400" height="280" fill="#f4f6fa"/>` + hot('characteristic', '特徵', T(110, 220, 1.3, hamster('happy', { c: '#cfc6b8' })) + T(290, 220, 1.3, hamster('happy', { c: '#f4f6fa', belly: '#fff', stripe: '#c9ccd6' }))) + `<path d="M170 170 H230" stroke="#7a8ab8" stroke-width="5"/><path d="M222 160 L236 170 L222 180" fill="#7a8ab8"/>` + tx(110, 252, 'summer', { s: 14, c: '#a8894a' }) + hot('environment', '環境', tx(290, 252, 'winter', { s: 14, c: '#3b4f9a' })) },
        { en: ['Lily also learned how to keep Boba healthy:', 'a big solid wheel, deep bedding, a sand bath and fresh water every day.'], zh: ['莉莉也學會怎麼讓粉圓保持健康：', '大的實心滾輪、很厚的墊料、沙浴，還有每天換新鮮的水。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + cage(200, 262, 1.15, hamWheel(-90, -18, .9) + sandBath(10, -18, .9) + waterBottle(120, -40, 1.1) + T(10, -26, .55, hamster('joy', W))) + tx(200, 40, '✓ wheel  ✓ bedding  ✓ sand  ✓ water', { s: 12, c: '#3b4f9a' }) },
        { en: ['At the fair, Lily [share]d her results with everyone.', 'Many kids wanted to [discover] more about hamsters!'], zh: ['在科展上，莉莉和大家分享她的結果。', '很多小朋友都想發現更多關於倉鼠的事！'],
          art: () => classBg({ board: tx(160, 92, 'Hamster Science', { s: 18, c: '#fff' }), abc: false }) + hot('lily', '莉莉', T(120, 262, 1, lily('joy', { arm: 'point' }))) + T(240, 262, .85, kid({ hs: 'pony', top: '#ffb43a', skirt: '#33465a', m: 'surprised' })) + T(330, 262, .85, kid({ hs: 'spiky', top: '#8a63d2', m: 'joy', arm: 'up' })) + sparkle(200, 150, .7) }
      ],
      quiz: [
        { type: 'pic', q: 'Which hamster has winter camouflage?', z: '哪一隻倉鼠有冬天的偽裝？', opts: [['white hamster', () => T(60, 120, 1, hamster('happy', { c: '#f4f6fa', belly: '#fff', stripe: '#c9ccd6' })), true], ['brown hamster', () => T(60, 120, 1, hamster('happy', { c: '#a8693a', belly: '#e8c49a', stripe: '#5a3a24' }))], ['owl', () => owl(60, 120, 1.2)]] },
        { type: 'txt', q: 'What did Lily’s data show?', z: '莉莉的資料顯示什麼？', opts: [['Boba ran most at night.', '粉圓大多在晚上跑。', true], ['Boba ran most at lunch.', '粉圓大多在中午跑。'], ['Boba never ran.', '粉圓從來不跑。']] },
        { type: 'txt', q: 'Why can a wild hamster’s fur turn white in winter?', z: '野生倉鼠的毛為什麼會在冬天變白？', opts: [['to hide in the snow', '為了躲在雪地裡', true], ['to look pretty', '為了變漂亮'], ['because it is old', '因為牠老了']] }
      ]
    }
    ,
    /* ── 粉圓系列第 2 集：第 11 天 ── */
    {
      id: 'boba6a', fit: 1, boba: 1, c: '#4fb39a', age: '6 歲', unit: 'Phonics Unit 7 · sh ch', zhT: '粉圓的新家',
      words: ['shop', 'branch', 'shape', 'brush', 'catch', 'chin'],
      pages: [
        { en: ['Boba’s New Home'], zh: ['粉圓的新家'],
          art: () => roomBg({ wall: '#e3f4ee', winX: 290 }) + cage(170, 262, 1, roundHouse(-70, -18, 1) + hot('hamster', '倉鼠', B(30, -18, 1, 'joy')) + hamWheel(105, -18, .8)) + sparkle(330, 190, .8) + sparkle(60, 60, .6) },
        { en: ['Boba is a little hamster.', 'But her cage is too small!'], zh: ['粉圓是一隻小倉鼠。', '可是她的籠子太小了！'],
          art: () => roomBg({ wall: '#e3f4ee', win: false }) + table(200, 262, 1.3) + cage(200, 186, .5, B(0, -18, 2.6, 'worried')) + tx(200, 60, '!', { s: 40, c: '#ef5a3c' }) },
        { en: ['Lily and Mom go to the pet [shop].', 'They get a big new cage.'], zh: ['莉莉和媽媽去寵物店。', '她們買了一個大大的新籠子。'],
          art: () => `<rect width="400" height="280" fill="#cfeefa"/><rect y="230" width="400" height="50" fill="#c9ccd6"/>` + hot('shop', '商店', shopFront(200, 232, 1.2, 'PETS', '#4fb39a', cage(0, -14, .3, B(0, -18, 1.6, 'joy')))) + T(70, 262, .95, lily('joy', { arm: 'point' })) + T(340, 262, .9, mom('happy', { arm: 'wave' })) },
        { en: ['They put in lots of soft bedding.', 'Now Boba can dig and dig!'], zh: ['她們放進很多軟軟的墊料。', '現在粉圓可以一直挖、一直挖！'],
          art: () => roomBg({ wall: '#e3f4ee', win: false }) + cage(200, 262, 1.15, `<path d="M-150 -18 Q-100 -70 -40 -60 Q20 -76 80 -58 Q130 -70 150 -40 V-18Z" fill="#f2e3c4"/>${R2(14).map(i => `<path d="M${-130 + i * 19} ${-44 - (i % 3) * 6} q5 -6 10 0" stroke="#d9c39a" stroke-width="2.5" fill="none"/>`).join('')}` + B(10, -50, .9, 'joy')) },
        { en: ['They put in a wood [branch].', 'Boba can chew on it.'], zh: ['她們放進一根木頭樹枝。', '粉圓可以咬它。'],
          art: () => roomBg({ wall: '#e3f4ee', win: false }) + hot('branch', '樹枝', T(250, 236, 2, branchW())) + B(130, 252, 1.8, 'happy') },
        { en: ['Look at her little house.', 'What [shape] is the door? It is round!'], zh: ['看看她的小房子。', '門是什麼形狀？是圓形的！'],
          art: () => roomBg({ wall: '#e3f4ee', win: false }) + hot('shape', '形狀', roundHouse(200, 250, 2.6)) + `<circle cx="200" cy="198" r="50" fill="none" stroke="#ffd23f" stroke-width="5" stroke-dasharray="10 8"/>` + sparkle(300, 90, .8) },
        { en: ['Mom cleans the old cage with a [brush].', 'Brush, brush, brush!'], zh: ['媽媽用刷子洗舊籠子。', '刷、刷、刷！'],
          art: () => kitchenBg({ win: false }) + T(110, 262, 1, mom('happy', { arm: 'hold' })) + cage(270, 236, .5) + hot('brush', '刷子', T(220, 160, 1.6, brushP(-40, '#4fb39a'))) + bubbles(300, 150) },
        { en: ['Do not chase Boba. Do not try to [catch] her.', 'Put out your hand and let her come to you.'], zh: ['不要追粉圓，不要想抓住她。', '把手伸出來，讓她自己走過來。'],
          art: () => roomBg({ wall: '#e3f4ee', win: false }) + T(110, 262, 1.1, lily('happy', { arm: 'point' })) + hot('catch', '抓', B(290, 256, 1.5, 'happy')) + `<path d="M260 220 q-14 -8 -26 0" stroke="#8a7f9e" stroke-width="3" fill="none" stroke-dasharray="5 5"/>` },
        { en: ['Boba sniffs her new home.', 'She washes her face and [chin] with her paws. She likes it here!'], zh: ['粉圓聞一聞她的新家。', '她用小手洗臉和下巴。她喜歡這裡！'],
          art: () => roomBg({ wall: '#e3f4ee', win: false }) + hot('chin', '下巴', B(200, 252, 2.4, 'joy')) + `<path d="M188 196 Q200 204 212 196" stroke="#ffd23f" stroke-width="4" fill="none"/>` + heart(310, 80) + heart(90, 100, .8, .3) }
      ],
      quiz: [
        { type: 'pic', q: 'What can Boba chew on?', z: '粉圓可以咬什麼？', opts: [['a wood branch', () => T(60, 80, 1.1, branchW()), true], ['candy', () => candy(60, 80, 1.3)], ['a crayon', () => crayon(60, 86, '#3aa8f0', 60)]] },
        { type: 'txt', q: 'Where do Lily and Mom get the new cage?', z: '莉莉和媽媽在哪裡買新籠子？', opts: [['at the pet shop', '在寵物店', true], ['at school', '在學校'], ['at the park', '在公園']] },
        { type: 'txt', q: 'What should you do when Boba is out?', z: '粉圓出來的時候，你應該怎麼做？', opts: [['Put out your hand and wait.', '把手伸出來等她。', true], ['Chase her.', '追她。'], ['Shout at her.', '對她大叫。']] }
      ]
    },
    {
      id: 'boba8a', fit: 1, boba: 1, c: '#e07a5f', age: '8 歲', unit: 'Our World 2 · Unit 4 Inside Our House', zhT: '粉圓去哪裡了？',
      words: ['under', 'armchair', 'behind', 'bookcase', 'next to', 'refrigerator', 'stairs', 'worried', 'rug', 'between', 'in front of', 'above'],
      pages: [
        { en: ['Where Is Boba?'], zh: ['粉圓去哪裡了？'],
          art: () => roomBg({ wall: '#fdeee6', win: false }) + bookcase(80, 214, .9) + armchair(260, 236, 1) + tx(200, 70, '?', { s: 46, c: '#e07a5f' }) + B(330, 262, .55, 'wink') },
        { en: ['One morning, Lily looks in the cage.', 'Oh no! The door is open, and Boba is not there!'], zh: ['有一天早上，莉莉往籠子裡看。', '糟糕！門開著，粉圓不見了！'],
          art: () => roomBg({ wall: '#fdeee6', winX: 40 }) + cage(250, 262, .9, house(-60, -18, 1.1), { open: 1 }) + T(80, 262, 1, lily('surprised')) },
        { en: ['Is Boba [under] the [armchair]?', 'No, there is only a sock.'], zh: ['粉圓在扶手椅下面嗎？', '沒有，只有一隻襪子。'],
          art: () => roomBg({ wall: '#fdeee6', win: false }) + hot('armchair', '扶手椅', armchair(220, 236, 1.5)) + hot('under', '在…下面', sock(220, 256, 1)) + T(70, 262, 1, lily('worried', { arm: 'point' })) },
        { en: ['Is she [behind] the [bookcase]?', 'No, there is only a ball.'], zh: ['她在書櫃後面嗎？', '沒有，只有一顆球。'],
          art: () => roomBg({ wall: '#fdeee6', win: false }) + hot('behind', '在…後面', ball(270, 250, 1.4, 'soccer')) + hot('bookcase', '書櫃', bookcase(220, 262, 1.2)) + T(80, 262, 1, lily('worried')) },
        { en: ['Is she [next to] the [refrigerator]?', 'No, but Dad finds his lost key!'], zh: ['她在冰箱旁邊嗎？', '沒有，不過爸爸找到他弄丟的鑰匙了！'],
          art: () => kitchenBg({ win: false }) + hot('refrigerator', '冰箱', fridge(180, 262, 1.2)) + hot('next to', '在…旁邊', keyI(250, 250, 1.1)) + T(330, 262, 1, dad('joy', { arm: 'up' })) },
        { en: ['Is she on the [stairs]?', 'No. Lily is [worried].'], zh: ['她在樓梯上嗎？', '沒有。莉莉很擔心。'],
          art: () => roomBg({ wall: '#fdeee6', win: false }) + hot('stairs', '樓梯', stairs(180, 262, 1.4)) + hot('worried', '擔心的', T(90, 262, 1.05, lily('worried'))) + drop(110, 150, 1.2) },
        { en: ['Mom has an idea. “Hamsters come out at night.', 'Let’s put some food on the [rug] and wait.”'], zh: ['媽媽有一個主意：「倉鼠晚上會出來。', '我們在地毯上放一些食物，然後等一等。」'],
          art: () => roomBg({ wall: '#fdeee6', win: false }) + hot('rug', '地毯', rug(220, 248, 190, '#e07a5f')) + seed(210, 246, 1.8) + seed(232, 240, 1.8) + T(90, 262, 1, mom('happy', { arm: 'point' })) + T(340, 262, .9, lily('happy')) + say(130, 60, 'I have an idea!', { tail: -20 }) },
        { en: ['That night, the family sits very quietly.', 'Look! Something is moving [between] the shoes!'], zh: ['那天晚上，全家人安安靜靜地坐著。', '你看！鞋子中間有東西在動！'],
          art: () => roomBg({ wall: '#3a3f60', floor: '#5a4a6a', win: 'night', winX: 250 }) + shoes(200, 256, 1.3) + hot('between', '在…中間', B(203, 254, .5, 'happy')) + T(60, 262, .9, lily('surprised', { arm: 'point' })) + tx(200, 196, '!', { s: 24, c: '#ffd23f' }) },
        { en: ['It is Boba! She is [in front of] the food, with big cheeks.', 'Lily lets Boba walk onto her hand.'], zh: ['是粉圓！她在食物前面，臉頰鼓鼓的。', '莉莉讓粉圓自己走到她的手上。'],
          art: () => roomBg({ wall: '#3a3f60', floor: '#5a4a6a', win: 'night', winX: 250 }) + seed(250, 252, 1.8) + seed(270, 246, 1.8) + hot('in front of', '在…前面', B(220, 256, 1.2, 'joy', { cheeks: 1 })) + T(90, 262, 1, lily('joy', { arm: 'hold' })) },
        { en: ['Now Lily always checks the cage door.', 'She puts a sign [above] the cage: “Close the door!” Good night, Boba.'], zh: ['現在莉莉每次都會檢查籠門。', '她在籠子上面貼了一張紙：「要關門！」晚安，粉圓。'],
          art: () => roomBg({ wall: '#fdeee6', win: false }) + cage(200, 262, 1, house(-60, -18, 1.1) + B(40, -18, .8, 'sleep')) + hot('above', '在…上面', sign(200, 76, 'Close the door!', { w: 150, s: 14 })) }
      ],
      quiz: [
        { type: 'pic', q: 'Where was Boba?', z: '粉圓在哪裡？', opts: [['between the shoes', () => shoes(60, 110, 1.1) + B(63, 112, .62, 'happy'), true], ['under the armchair', () => armchair(60, 120, .8)], ['on the stairs', () => stairs(10, 130, .8)]] },
        { type: 'txt', q: 'When do hamsters come out?', z: '倉鼠什麼時候會出來？', opts: [['at night', '晚上', true], ['in the morning', '早上'], ['at lunch', '中午']] },
        { type: 'txt', q: 'What does Lily always check now?', z: '莉莉現在每次都會檢查什麼？', opts: [['the cage door', '籠子的門', true], ['the TV', '電視'], ['the window', '窗戶']] }
      ]
    },
    {
      id: 'boba11a', fit: 1, boba: 1, c: '#5a7fb0', age: '11 歲', unit: 'Our World 5 · Unit 1 Extreme Weather', zhT: '颱風夜的粉圓',
      words: ['predict', 'tropical storm', 'be prepared for', 'supplies', 'store', 'howl', 'go off', 'flashlight', 'shelter', 'emergency'],
      pages: [
        { en: ['Boba and the Typhoon'], zh: ['粉圓和颱風'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'storm', winX: 250 }) + cage(140, 262, .8, house(-40, -18, 1.1) + B(50, -18, .8, 'happy')) + wind(270, 100) },
        { en: ['The weather report [predict]s a [tropical storm].', 'In Taiwan, people call it a typhoon.'], zh: ['氣象報告預測會有熱帶風暴。', '在台灣，我們叫它颱風。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + hot('tropical storm', '熱帶風暴', hurricaneMap(220, 140, 2)) + T(60, 262, .95, lily('surprised')) },
        { en: ['Lily’s family wants to [be prepared for] the storm.', 'They get [supplies]: water, food and batteries.'], zh: ['莉莉家想要為颱風做好準備。', '他們準備了存糧和用品：水、食物和電池。'],
          art: () => kitchenBg({ win: false }) + hot('supplies', '存糧、用品', supplies(220, 250, 1.4)) + T(80, 262, 1, mom('happy', { arm: 'point' })) + T(340, 262, 1, dad('happy', { arm: 'hold' })) },
        { en: ['Lily does not forget Boba.', 'She [store]s extra hamster food and fresh bedding.'], zh: ['莉莉沒有忘記粉圓。', '她多存了一些倉鼠飼料和乾淨的墊料。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false }) + T(90, 262, 1, lily('happy', { arm: 'hold' })) + hot('store', '儲存', `<g transform="translate(250 250)"><rect x="-50" y="-60" width="46" height="60" rx="6" fill="#ffd23f"/>${tx(-27, -24, 'FOOD', { s: 11 })}<rect x="4" y="-50" width="50" height="50" rx="6" fill="#f2e3c4" stroke="#d9c39a" stroke-width="3"/>${tx(29, -20, 'BED', { s: 11, c: '#a8693a' })}</g>`) + B(320, 262, .7, 'joy') },
        { en: ['She moves Boba’s cage away from the window.', 'The middle of the room is safer.'], zh: ['她把粉圓的籠子搬離窗戶。', '房間的中間比較安全。'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'storm', winX: 30 }) + cage(270, 262, .7, house(-40, -18, 1.1) + B(50, -18, .8)) + `<path d="M140 140 H210" stroke="#5a7fb0" stroke-width="6"/><path d="M200 128 L218 140 L200 152" fill="#5a7fb0"/>` + T(110, 262, .9, lily('happy')) },
        { en: ['That night, the wind begins to [howl].', 'Heavy rain hits the windows.'], zh: ['那天晚上，風開始呼呼地吼。', '大雨打在窗戶上。'],
          art: () => stormSky() + rainDrops(40, 0, 400, 20, 270, '#cfe3ff') + hot('howl', '呼嘯', wind(80, 120) + wind(220, 170) + tx(300, 90, 'Whoooo!', { s: 20, c: '#fff' })) + `<rect x="120" y="196" width="160" height="84" fill="#33465a"/><path d="M110 200 L200 150 L290 200Z" fill="#475169"/><rect x="180" y="220" width="40" height="34" fill="#ffd23f"/>` },
        { en: ['Suddenly, the lights [go off]! It is very dark.', 'Dad finds a [flashlight].'], zh: ['突然，燈熄了！好暗。', '爸爸找到一支手電筒。'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'storm', winX: 250, dark: 1 }) + hot('go off', '（燈）熄滅', `<g transform="translate(200 30)"><path d="M0 0 V20" stroke="#555b70" stroke-width="3"/><circle cy="30" r="12" fill="#9fa4b5"/></g>`) + T(120, 262, 1, dad('surprised', { arm: 'hold' })) + hot('flashlight', '手電筒', T(160, 170, 1.2, flashlight(-10))) },
        { en: ['Lily checks on Boba with the flashlight.', 'Boba is asleep in her little house. It is a cozy [shelter].'], zh: ['莉莉拿手電筒去看粉圓。', '粉圓在她的小房子裡睡覺。那是一個溫暖的避難處。'],
          art: () => roomBg({ wall: '#e3e8f2', win: false, dark: 1 }) + `<path d="M120 150 L300 110 L300 250 L120 190Z" fill="#fff6b0" opacity=".35"/>` + hot('shelter', '避難處', house(240, 252, 2.2) + B(240, 252, .9, 'sleep')) + zzz(300, 140) + T(80, 262, .95, lily('happy', { arm: 'hold' })) },
        { en: ['The next morning, the storm is over.', 'Everyone is safe, and so is Boba. They were ready for the [emergency]!'], zh: ['第二天早上，颱風走了。', '大家都平安，粉圓也是。他們為緊急情況做好了準備！'],
          art: () => roomBg({ wall: '#e3e8f2', winX: 250 }) + cage(130, 262, .8, house(-40, -18, 1.1) + B(50, -18, .8, 'joy')) + T(300, 262, .95, lily('joy', { arm: 'up' })) + sparkle(200, 60, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'What did Dad find when the lights went off?', z: '燈熄了的時候，爸爸找到什麼？', opts: [['a flashlight', () => T(50, 80, 1.1, flashlight(-10, false)), true], ['a ball', () => ball(60, 80, 1.8)], ['a plate', () => plate(60, 90, 1.2)]] },
        { type: 'txt', q: 'Where did Lily move Boba’s cage?', z: '莉莉把粉圓的籠子搬到哪裡？', opts: [['away from the window', '離窗戶遠一點的地方', true], ['outside', '外面'], ['into the bathtub', '浴缸裡']] },
        { type: 'txt', q: 'What did Lily store for Boba?', z: '莉莉替粉圓存了什麼？', opts: [['extra food and fresh bedding', '多的飼料和乾淨的墊料', true], ['candy and cake', '糖果和蛋糕'], ['a new phone', '一支新手機']] }
      ]
    },
    {
      id: 'boba12a', fit: 1, boba: 1, c: '#c0603a', age: '12 歲', unit: 'Our World 5 · Unit 4 Life Out There', zhT: '粉圓能住在火星嗎？',
      words: ['debate', 'mars', 'think of', 'atmosphere', 'oxygen', 'data', 'solar system', 'space station', 'astronaut', 'planet'],
      pages: [
        { en: ['Could Boba Live on Mars?'], zh: ['粉圓能住在火星上嗎？'],
          art: () => spaceBg() + planet(300, 90, 46, '#d46a3a') + earth(80, 200, 34) + B(170, 250, 1.2, 'surprised') + tx(240, 200, '?', { s: 34, c: '#ffd23f' }) },
        { en: ['Lily’s class is having a [debate]: Could people live on [Mars|mars] one day?', 'Lily tries to [think of] a fun way to explain her answer.'], zh: ['莉莉的班上要辯論：人類有一天能住在火星上嗎？', '莉莉想了想，想找一個有趣的方式說明她的答案。'],
          art: () => classBg({ board: tx(160, 92, 'Life on Mars?', { s: 18, c: '#fff' }), abc: false }) + hot('debate', '辯論', T(110, 262, .95, kid({ hs: 'spiky', top: '#ffb43a', m: 'happy', arm: 'up' })) + T(320, 262, .95, kid({ hs: 'bob', hair: '#7a4a25', top: '#5cc35a', skirt: '#33465a', m: 'surprised', arm: 'point' }))) + T(215, 262, 1, lily('happy')) },
        { en: ['She asks, “What does Boba need to live?”', 'She makes a list: air, water, food, warmth and a safe home.'], zh: ['她問：「粉圓要活下去，需要什麼？」', '她列了一張清單：空氣、水、食物、溫暖，還有安全的家。'],
          art: () => roomBg({ wall: '#f6e7dc', win: false }) + T(80, 262, 1, lily('happy', { arm: 'hold' })) + `<g transform="translate(250 140)"><rect x="-80" y="-100" width="160" height="200" rx="6" fill="#fffbe6" stroke="#e3dccd" stroke-width="3"/>${['air', 'water', 'food', 'warmth', 'a safe home'].map((t, i) => tx(-60, -66 + i * 34, '✓ ' + t, { s: 16, a: 'start', c: '#c0603a' })).join('')}</g>` + B(150, 262, .6, 'happy') },
        { en: ['Earth’s [atmosphere] gives us [oxygen] to breathe.', 'Mars has a very thin atmosphere, with almost no oxygen.'], zh: ['地球的大氣層給我們呼吸用的氧氣。', '火星的大氣層非常稀薄，幾乎沒有氧氣。'],
          art: () => spaceBg() + hot('atmosphere', '大氣層', `<circle cx="110" cy="150" r="70" fill="#69c3ff" opacity=".35"/>` + earth(110, 150, 54)) + hot('oxygen', '氧氣', tx(110, 252, 'O₂ ✓', { s: 22, c: '#7cf0c8' })) + `<circle cx="290" cy="150" r="56" fill="#f0b48a" opacity=".2"/>` + planet(290, 150, 52, '#d46a3a') + tx(290, 252, 'O₂ ✗', { s: 22, c: '#ff8a8a' }) },
        { en: ['Earth has lots of liquid water.', 'On Mars, most water is frozen ice. Boba could not get a drink there.'], zh: ['地球有很多液態的水。', '火星上大部分的水都結成冰了，粉圓在那裡喝不到水。'],
          art: () => marsBg() + ice(120, 250, 1.6) + ice(300, 236, 1.2) + B(210, 256, 1.1, 'worried') + waterBottle(250, 180, 1) + `<path d="M232 120 L272 170 M272 120 L232 170" stroke="#ef3b2d" stroke-width="6"/>` },
        { en: ['Lily studies [data] about temperatures.', 'On Mars, nights can be colder than minus 70 degrees Celsius!'], zh: ['莉莉研究溫度的資料。', '火星的夜晚可能比攝氏零下 70 度還冷！'],
          art: () => roomBg({ wall: '#f6e7dc', win: false }) + hot('data', '資料', `<g transform="translate(240 140)"><rect x="-110" y="-90" width="220" height="170" rx="8" fill="#fff" stroke="#c0603a" stroke-width="4"/>${tx(-50, -68, 'Earth', { s: 15, c: '#3aa8f0' })}${tx(50, -68, 'Mars', { s: 15, c: '#c0603a' })}<rect x="-74" y="-22" width="48" height="22" fill="#5cc35a"/>${tx(-50, -30, '15°C', { s: 13 })}<rect x="26" y="0" width="48" height="52" fill="#3aa8f0"/>${tx(50, 70, '−70°C', { s: 13 })}<path d="M-100 0 H100" stroke="#555b70" stroke-width="2"/>${tx(-92, 4, '0', { s: 10, c: '#555b70' })}</g>`) + thermo(80, 250, 1.4, .08) },
        { en: ['Of all the planets in our [solar system],', 'only Earth has everything Boba needs.'], zh: ['在我們太陽系的所有行星裡，', '只有地球有粉圓需要的一切。'],
          art: () => spaceBg() + hot('solar system', '太陽系', `<circle cx="20" cy="140" r="60" fill="#ffd23f"/>` + planet(110, 140, 8, '#b8a89a') + planet(150, 140, 12, '#e8c86a') + earth(195, 140, 14) + planet(235, 140, 10, '#d46a3a') + jupiter(300, 140, 26) + planet(370, 140, 18, '#e8d4a0', { ring: '#c9b48a' })) + `<circle cx="195" cy="140" r="22" fill="none" stroke="#7cf0c8" stroke-width="3" stroke-dasharray="6 5"/>` + B(195, 250, .7, 'joy') },
        { en: ['On a [space station], every [astronaut] needs air, water and food sent from Earth.', 'They live inside a sealed home.'], zh: ['在太空站上，每個太空人都需要從地球送去的空氣、水和食物。', '他們住在密閉的家裡。'],
          art: () => spaceBg() + earth(330, 230, 60) + hot('space station', '太空站', `<g transform="translate(170 110)"><rect x="-90" y="-10" width="60" height="20" fill="#3b4f9a"/><rect x="30" y="-10" width="60" height="20" fill="#3b4f9a"/><rect x="-30" y="-22" width="60" height="44" rx="10" fill="#e8e5ef"/><circle cy="0" r="10" fill="#69c3ff"/></g>`) + hot('astronaut', '太空人', T(110, 230, .8, kid({ hs: 'short', top: '#f4f6fa', bot: '#f4f6fa', m: 'joy', arm: 'wave', hat: (hY) => `<circle cy="${hY}" r="34" fill="#bfe6ff" opacity=".45" stroke="#fff" stroke-width="3"/>` }))) },
        { en: ['So Lily’s answer is: “Not on her own!', 'A hamster, or a person, would need a sealed home with air, water and warmth.”'], zh: ['所以莉莉的答案是：「靠自己不行！', '倉鼠或人，都需要一個有空氣、水和溫暖的密閉的家。」'],
          art: () => marsBg() + dome(200, 250, 1.3, `<rect x="-60" y="-14" width="120" height="14" fill="#f2e3c4"/>` + B(-20, -14, .7, 'joy') + T(40, -14, .5, waterBottle(0, 0, 1))) + tank(60, 250, 1, 'O₂') + tank(340, 250, 1, 'H₂O') },
        { en: ['Her classmates loved her idea.', 'After school, Lily told Boba, “Earth is the best [planet] for you.”'], zh: ['同學們都很喜歡她的想法。', '放學後，莉莉跟粉圓說：「地球是最適合你的星球。」'],
          art: () => roomBg({ wall: '#f6e7dc', winX: 250, win: 'night' }) + T(70, 262, .95, lily('joy', { arm: 'point' })) + cage(225, 262, .62, house(-50, -18, 1.1) + B(40, -18, .9, 'joy')) + hot('planet', '行星', earth(360, 200, 26)) + heart(250, 70) }
      ],
      quiz: [
        { type: 'pic', q: 'Which planet has everything Boba needs?', z: '哪一顆行星有粉圓需要的一切？', opts: [['Earth', () => earth(60, 80, 40), true], ['Mars', () => planet(60, 80, 40, '#d46a3a')], ['Jupiter', () => jupiter(60, 80, 40)]] },
        { type: 'txt', q: 'Why is it hard to breathe on Mars?', z: '為什麼在火星上很難呼吸？', opts: [['It has almost no oxygen.', '那裡幾乎沒有氧氣。', true], ['It is too windy.', '風太大了。'], ['It is too small.', '它太小了。']] },
        { type: 'txt', q: 'What must astronauts get from Earth?', z: '太空人必須從地球拿到什麼？', opts: [['air, water and food', '空氣、水和食物', true], ['only toys', '只有玩具'], ['nothing', '什麼都不用']] }
      ]
    }
    ,
    /* ── 粉圓系列第 3 集：第 12 天 ── */
    {
      id: 'boba6b', fit: 1, boba: 1, c: '#e58aa8', age: '6 歲', unit: 'Phonics Unit 3 · gl pl sl', zhT: '粉圓的小盤子',
      words: ['plate', 'slice', 'plum', 'plant', 'slide'],
      pages: [
        { en: ['Boba’s Little Plate'], zh: ['粉圓的小盤子'],
          art: () => roomBg({ wall: '#fde8ef', winX: 290 }) + plate(220, 250, 2, cuke(0, -2, .7)) + B(120, 256, 1.5, 'joy') + heart(330, 190) },
        { en: ['It is snack time!', 'Lily gets a little [plate].'], zh: ['點心時間到了！', '莉莉拿了一個小盤子。'],
          art: () => kitchenBg({ win: false }) + T(110, 262, 1.1, lily('joy', { arm: 'hold' })) + table(260, 262, 1.1) + hot('plate', '盤子', plate(260, 190, 1.7)) },
        { en: ['She puts a thin [slice] of cucumber on it.', 'Boba sniffs it. Yum!'], zh: ['她在上面放了一片薄薄的小黃瓜。', '粉圓聞一聞。好吃！'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('slice', '一片', plate(250, 244, 2.2, cuke(0, -2, .9))) + B(120, 256, 1.8, 'surprised') + `<path d="M170 180 q20 -10 40 4 m-36 14 q20 -10 40 4" stroke="#3e9b47" stroke-width="3" fill="none" opacity=".6"/>` },
        { en: ['Can Boba have a [plum]?', 'No! Sweet fruit is not good for Boba.'], zh: ['粉圓可以吃李子嗎？', '不行！甜甜的水果對粉圓不好。'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('plum', '李子', plum(260, 170, 3.2)) + `<path d="M220 130 L300 210 M300 130 L220 210" stroke="#ef3b2d" stroke-width="8" stroke-linecap="round"/>` + B(110, 256, 1.6, 'worried') },
        { en: ['Can Boba have candy or cake?', 'No, no, no! That is not hamster food.'], zh: ['粉圓可以吃糖果或蛋糕嗎？', '不行、不行、不行！那不是倉鼠的食物。'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + candy(150, 150, 2) + cake(280, 180, 2.4) + `<path d="M100 110 L200 190 M200 110 L100 190 M230 110 L330 200 M330 110 L230 200" stroke="#ef3b2d" stroke-width="7" stroke-linecap="round"/>` + B(210, 262, 1.1, 'surprised') },
        { en: ['Lily has a little [plant] of fresh grass.', 'Boba can eat a tiny bit of it.'], zh: ['莉莉有一小盆新鮮的草。', '粉圓可以吃一點點。'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('plant', '植物', T(260, 250, 2, `<path d="M-20 -30 H20 L15 0 H-15Z" fill="#d9774a"/><rect x="-23" y="-34" width="46" height="8" rx="3" fill="#c0643a"/>${R2(9).map(i => `<path d="M${-16 + i * 4} -34 q${i % 2 ? 4 : -4} -18 ${(i - 4) * 2} -30" stroke="#5cbf4a" stroke-width="3" fill="none"/>`).join('')}`)) + B(130, 256, 1.7, 'joy') },
        { en: ['Boba puts food in her cheeks.', 'Then she runs to her house to hide it.'], zh: ['粉圓把食物塞進臉頰裡。', '然後跑回她的小房子藏起來。'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + house(290, 252, 2) + B(150, 256, 2, 'joy', { cheeks: 1 }) + `<path d="M210 220 H240" stroke="#e58aa8" stroke-width="5" stroke-dasharray="6 6"/>` },
        { en: ['After her snack, Boba goes down her [slide].', 'Wheee!'], zh: ['吃完點心，粉圓溜下她的溜滑梯。', '咻！'],
          art: () => roomBg({ wall: '#fde8ef', win: false }) + hot('slide', '溜滑梯', slideP(200, 262, 1.4)) + T(180, 196, .8, boba('joy'), { r: 38 }) + tx(100, 110, 'Wheee!', { s: 24, c: '#e58aa8' }) },
        { en: ['Lily washes the plate.', 'Thank you, Lily! Good night, Boba.'], zh: ['莉莉把盤子洗乾淨。', '謝謝你，莉莉！晚安，粉圓。'],
          art: () => roomBg({ wall: '#fde8ef', winX: 290, win: 'night' }) + T(110, 262, 1.05, lily('joy', { arm: 'wave' })) + cage(250, 262, .5, house(-40, -18, 1.1) + B(50, -18, .9, 'sleep')) + zzz(300, 150) }
      ],
      quiz: [
        { type: 'pic', q: 'Which snack is good for Boba?', z: '哪一個是粉圓的好點心？', opts: [['cucumber', () => cuke(60, 80, 2), true], ['candy', () => candy(60, 80, 1.3)], ['cake', () => cake(60, 100, 2)]] },
        { type: 'txt', q: 'Why can’t Boba have a plum?', z: '粉圓為什麼不能吃李子？', opts: [['Sweet fruit is not good for her.', '甜的水果對她不好。', true], ['It is too blue.', '它太藍了。'], ['It is a toy.', '它是玩具。']] },
        { type: 'txt', q: 'Where does Boba hide her food?', z: '粉圓把食物藏在哪裡？', opts: [['in her house', '她的小房子裡', true], ['in Lily’s bag', '莉莉的包包裡'], ['under the plate', '盤子下面']] }
      ]
    },
    {
      id: 'boba8b', fit: 1, boba: 1, c: '#8a63d2', age: '8 歲', unit: 'Our World 2 · Unit 6 How Are You?', zhT: '粉圓今天好嗎？',
      words: ['yawning', 'hungry', 'scared', 'worried', 'bored', 'surprised', 'tired', 'smiling'],
      pages: [
        { en: ['How Is Boba Today?'], zh: ['粉圓今天好嗎？'],
          art: () => roomBg({ wall: '#efe8fb', winX: 290 }) + B(80, 250, 1, 'joy') + B(170, 250, 1, 'surprised') + B(260, 250, 1, 'sleep') + B(340, 250, .9, 'tired') + tx(200, 90, '?', { s: 40, c: '#8a63d2' }) },
        { en: ['In the evening, Boba wakes up.', 'She is [yawning]. Yaaawn!'], zh: ['傍晚，粉圓醒來了。', '她在打哈欠。哈～啊！'],
          art: () => roomBg({ wall: '#f3dcc4', win: 'night', winX: 290 }) + house(130, 252, 2) + hot('yawning', '打哈欠', B(230, 256, 1.8, 'tired')) + tx(330, 200, 'Yaaawn!', { s: 18, c: '#8a63d2' }) },
        { en: ['Now she is [hungry].', 'Lily gives her hamster food and fresh water.'], zh: ['現在她肚子餓了。', '莉莉給她倉鼠飼料和新鮮的水。'],
          art: () => roomBg({ wall: '#efe8fb', win: false }) + T(90, 262, 1.05, lily('happy', { arm: 'hold' })) + hot('hungry', '餓的', B(250, 256, 1.5, 'worried')) + seed(310, 250, 1.8) + seed(330, 244, 1.8) + waterBottle(340, 180, 1.1) },
        { en: ['Bang! A door shuts. Boba is [scared].', 'She runs into her house.'], zh: ['砰！一扇門關上了。粉圓嚇了一跳。', '她跑進小房子裡。'],
          art: () => roomBg({ wall: '#efe8fb', win: false }) + `<rect x="20" y="70" width="80" height="144" fill="#a8693a"/><circle cx="88" cy="146" r="5" fill="#ffd23f"/>` + tx(150, 90, 'BANG!', { s: 26, c: '#ef3b2d' }) + house(300, 252, 1.8) + hot('scared', '害怕的', B(220, 256, 1.3, 'scared')) },
        { en: ['Lily is [worried]. She speaks softly, “It’s OK, Boba.”', 'Soon Boba comes out again.'], zh: ['莉莉很擔心。她輕輕地說：「沒事的，粉圓。」', '不久，粉圓又出來了。'],
          art: () => roomBg({ wall: '#efe8fb', win: false }) + hot('worried', '擔心的', T(100, 262, 1.1, lily('worried'))) + say(140, 60, 'It’s OK, Boba.', { tail: -20 }) + house(300, 252, 1.6) + B(230, 256, .9, 'happy') },
        { en: ['Later, Boba sits still. Is she [bored]?', 'Maybe she wants something new.'], zh: ['過了一會兒，粉圓坐著不動。她是不是很無聊？', '也許她想要一些新東西。'],
          art: () => roomBg({ wall: '#efe8fb', win: false }) + cage(200, 262, 1.1, hot('bored', '無聊的', B(0, -18, 1.1, 'bored'))) + tx(290, 90, '...', { s: 30, c: '#8a7f9e' }) },
        { en: ['Lily puts a cardboard tube in the cage.', 'Boba is [surprised]! She runs in and out, in and out.'], zh: ['莉莉在籠子裡放了一個紙捲筒。', '粉圓好驚訝！她跑進去又跑出來，跑進去又跑出來。'],
          art: () => roomBg({ wall: '#efe8fb', win: false }) + cage(200, 262, 1.1, tube(-20, -18, 1.4) + hot('surprised', '驚訝的', B(90, -18, 1, 'surprised'))) + tx(310, 80, '!', { s: 34, c: '#ffd23f' }) },
        { en: ['Boba runs and digs all night.', 'In the morning, she is very [tired].'], zh: ['粉圓整晚又跑又挖。', '到了早上，她好累。'],
          art: () => roomBg({ wall: '#fff3dc', winX: 290 }) + hamWheel(120, 250, 1.3) + hot('tired', '累的', B(260, 256, 1.6, 'tired')) + sun(330, 90, .5) },
        { en: ['Boba goes to sleep, and Lily is [smiling].', 'How are you today?'], zh: ['粉圓去睡覺了，莉莉笑咪咪的。', '你今天好嗎？'],
          art: () => roomBg({ wall: '#fff3dc', winX: 290 }) + hot('smiling', '微笑的', T(110, 262, 1.1, lily('joy'))) + cage(270, 262, .55, house(0, -18, 1.4) + T(0, -18, .7, boba('sleep'))) + heart(200, 70) }
      ],
      quiz: [
        { type: 'pic', q: 'How did Boba feel when the door went bang?', z: '門砰一聲關上時，粉圓覺得怎樣？', opts: [['scared', () => B(60, 120, 1.1, 'scared'), true], ['sleepy', () => B(60, 120, 1.1, 'sleep')], ['happy', () => B(60, 120, 1.1, 'joy')]] },
        { type: 'txt', q: 'What did Lily put in the cage?', z: '莉莉在籠子裡放了什麼？', opts: [['a cardboard tube', '一個紙捲筒', true], ['a toy car', '一台玩具車'], ['a cup of juice', '一杯果汁']] },
        { type: 'txt', q: 'Why was Boba tired in the morning?', z: '粉圓早上為什麼很累？', opts: [['She ran and dug all night.', '她整晚又跑又挖。', true], ['She went to school.', '她去上學。'], ['She watched TV.', '她看電視。']] }
      ]
    },
    {
      id: 'boba11b', fit: 1, boba: 1, c: '#b5602a', age: '11 歲', unit: 'Our World 5 · Unit 3 Music in Our World', zhT: '給粉圓的輕柔音樂',
      words: ['violin', 'perform', 'concert', 'practice', 'frighten', 'melody', 'beat', 'note', 'rhythm', 'musician'],
      pages: [
        { en: ['Quiet Music for Boba'], zh: ['給粉圓的輕柔音樂'],
          art: () => roomBg({ wall: '#fbeee0', win: 'night', winX: 290 }) + T(110, 262, 1.05, lily('joy', { arm: 'hold', item: violin(-20, .9) })) + B(250, 256, 1.2, 'joy') + note(200, 110, 1.2, '#b5602a') + note(320, 140, 1, '#b5602a', .4) },
        { en: ['Lily is learning the [violin].', 'She wants to [perform] at the school [concert].'], zh: ['莉莉在學小提琴。', '她想在學校的音樂會上表演。'],
          art: () => classBg({ board: tx(160, 92, 'Concert: Friday', { s: 18, c: '#fff' }), abc: false }) + hot('violin', '小提琴', T(320, 200, 1.1, violin(20))) + hot('concert', '音樂會', T(120, 262, .95, lily('joy', { arm: 'point' }))) },
        { en: ['Every evening, she must [practice].', 'But evening is when Boba wakes up.'], zh: ['她每天傍晚都要練習。', '可是傍晚正是粉圓起床的時間。'],
          art: () => roomBg({ wall: '#f3dcc4', win: 'night', winX: 290 }) + hot('practice', '練習', T(110, 262, 1.05, lily('happy', { arm: 'hold', item: violin(-20, .9) })) + standMusic(190, 262, 1.2)) + cage(310, 262, .5, house(-40, -18, 1.1) + B(50, -18, .9, 'tired')) },
        { en: ['The first night, Lily plays loudly next to the cage.', 'Boba runs into her house and hides.'], zh: ['第一天晚上，莉莉在籠子旁邊大聲地拉琴。', '粉圓跑進小房子裡躲起來。'],
          art: () => roomBg({ wall: '#f3dcc4', win: false }) + T(100, 262, 1.05, lily('sing', { arm: 'hold', item: violin(-20, .9) })) + R2(5).map(i => note(160 + i * 22, 90 + (i % 2) * 30, 1.3, '#ef3b2d', i * .2)).join('') + cage(290, 262, .6, house(-20, -18, 1.4)) + tx(290, 150, '!!', { s: 22, c: '#ef3b2d' }) },
        { en: ['Lily reads about hamsters. They have very sharp ears.', 'Loud sounds can [frighten] them.'], zh: ['莉莉讀了關於倉鼠的資料：牠們的耳朵非常靈敏。', '很大的聲音會嚇到牠們。'],
          art: () => roomBg({ wall: '#fbeee0', win: false }) + T(90, 262, 1, lily('surprised', { arm: 'hold', item: `<rect x="-16" y="-12" width="32" height="24" fill="#3aa8f0"/>` })) + hot('frighten', '使害怕', B(250, 256, 2.2, 'scared')) + `<path d="M196 100 q-12 12 0 24 M180 92 q-20 20 0 40" stroke="#ef3b2d" stroke-width="4" fill="none"/>` },
        { en: ['So Lily moves to another room to practice.', 'She closes the door, and Boba can run in peace.'], zh: ['所以莉莉改到另一個房間練習。', '她把門關上，粉圓就能安心地跑。'],
          art: () => roomBg({ wall: '#fbeee0', win: false }) + `<rect x="196" y="0" width="12" height="214" fill="#c98b4e"/><rect x="204" y="60" width="0" height="0"/>` + T(100, 262, 1, lily('happy', { arm: 'hold', item: violin(-20, .9) })) + note(150, 100, 1, '#b5602a') + hamWheel(300, 250, 1.1, T(0, -14, .7, boba('joy'), { c: 'bob' })) },
        { en: ['Later, she plays a soft, slow [melody] by the door.', 'Boba comes out and listens.'], zh: ['後來，她在門邊拉一段又輕又慢的旋律。', '粉圓走出來聽。'],
          art: () => roomBg({ wall: '#efe8fb', win: 'night', winX: 290 }) + T(100, 262, 1.05, lily('joy', { arm: 'hold', item: violin(-20, .9) })) + hot('melody', '旋律', `<path d="M160 120 Q200 90 240 120 T320 120" stroke="#8a63d2" stroke-width="3" fill="none" stroke-dasharray="4 6"/>` + note(180, 110, .9, '#8a63d2') + note(250, 120, .9, '#8a63d2', .3) + note(310, 108, .9, '#8a63d2', .6)) + B(280, 256, 1.1, 'happy') },
        { en: ['Lily learns to keep the [beat] and play each [note] clearly.', 'Her [rhythm] gets better and better.'], zh: ['莉莉學會跟上節拍，把每個音拉清楚。', '她的節奏越來越好。'],
          art: () => roomBg({ wall: '#fbeee0', win: false }) + T(90, 262, 1, lily('happy', { arm: 'hold', item: violin(-20, .9) })) + hot('beat', '節拍', `<g transform="translate(220 80)">${R2(4).map(i => `<circle cx="${i * 34}" cy="0" r="10" fill="${i ? '#e8d4c0' : '#b5602a'}"/>`).join('')}</g>`) + hot('note', '音符', note(240, 170, 2.4, '#b5602a')) + hot('rhythm', '節奏', tx(270, 236, 'ta ta ti-ti ta', { s: 15, c: '#b5602a' })) },
        { en: ['At the concert, Lily plays like a real [musician].', 'That night, she tells Boba all about it, very quietly.'], zh: ['在音樂會上，莉莉拉得像個真正的音樂家。', '那天晚上，她把一切都講給粉圓聽，講得非常小聲。'],
          art: () => curtainStage() + hot('musician', '音樂家', T(200, 250, 1.1, lily('joy', { arm: 'hold', item: violin(-20, .9) }))) + note(290, 100, 1.1, '#fff') + note(110, 120, 1, '#fff', .3) }
      ],
      quiz: [
        { type: 'pic', q: 'Which instrument does Lily play?', z: '莉莉演奏哪一種樂器？', opts: [['violin', () => T(60, 80, 1.4, violin(20)), true], ['drum', () => drumS(60, 100, 1.4)], ['guitar', () => T(60, 80, .9, guitar())]] },
        { type: 'txt', q: 'Why did Boba hide on the first night?', z: '第一天晚上粉圓為什麼躲起來？', opts: [['The music was too loud.', '音樂太大聲了。', true], ['She was hungry.', '她肚子餓了。'], ['She wanted to sing.', '她想唱歌。']] },
        { type: 'txt', q: 'Where does Lily practice now?', z: '莉莉現在在哪裡練習？', opts: [['in another room', '在另一個房間', true], ['next to the cage', '在籠子旁邊'], ['inside the cage', '在籠子裡']] }
      ]
    },
    {
      id: 'boba12b', fit: 1, boba: 1, c: '#3e8f6a', age: '12 歲', unit: 'Our World 5 · Unit 9 Cool Vacations', zhT: '誰來照顧粉圓？',
      words: ['camping', 'tent', 'hike', 'would rather', 'nearby', 'guide', 'comfort', 'relax', 'take pictures of', 'get tired of'],
      pages: [
        { en: ['Who Will Take Care of Boba?'], zh: ['誰來照顧粉圓？'],
          art: () => roomBg({ wall: '#e6f2ea', winX: 290 }) + suitcase(110, 262, 1.6) + cage(250, 262, .6, house(-40, -18, 1.1) + B(50, -18, .9, 'surprised')) + tx(200, 80, '?', { s: 40, c: '#3e8f6a' }) },
        { en: ['Lily’s family is going [camping] for three days.', 'They will sleep in a [tent] and [hike] in the mountains.'], zh: ['莉莉家要去露營三天。', '他們會睡在帳篷裡，到山裡健行。'],
          art: () => campBg() + hot('tent', '帳篷', tent(290, 250, 1.3)) + hot('hike', '健行', T(110, 262, 1, lily('joy', { backpack: '#3e8f6a', arm: 'point' }))) + hot('camping', '露營', campfire(200, 262, .8)) },
        { en: ['Lily asks, “Can Boba come too?”', 'Mom says, “Travel can stress a hamster. She [would rather] stay home.”'], zh: ['莉莉問：「粉圓可以一起去嗎？」', '媽媽說：「旅行會讓倉鼠很緊張。她寧願待在家。」'],
          art: () => roomBg({ wall: '#e6f2ea', win: false }) + T(80, 262, 1, lily('worried')) + T(310, 262, 1, mom('happy', { arm: 'point' })) + hot('would rather', '寧願', cage(200, 262, .45, house(-40, -18, 1.1) + B(50, -18, .9, 'joy'))) + say(270, 56, 'Home is best for her.', { tail: 20 }) },
        { en: ['Their neighbor, Grandma Chen, lives [nearby].', 'She agrees to visit Boba every evening.'], zh: ['他們的鄰居陳奶奶住在附近。', '她答應每天傍晚來看粉圓。'],
          art: () => `<rect width="400" height="280" fill="#cfeefa"/><rect y="220" width="400" height="60" fill="#c9ccd6"/>` + `<rect x="20" y="90" width="150" height="130" fill="#f2d2b0"/><rect x="230" y="100" width="150" height="120" fill="#cfe0c8"/><rect x="70" y="150" width="40" height="70" fill="#a8693a"/><rect x="285" y="150" width="40" height="70" fill="#a8693a"/>` + hot('nearby', '附近', T(200, 262, 1, chen('joy', { arm: 'wave' }))) + T(120, 262, .9, lily('joy', { arm: 'wave' })) },
        { en: ['Lily writes a care [guide]: fresh water and a spoon of food every day,', 'plus a small piece of vegetable. No sweets!'], zh: ['莉莉寫了一份照顧指南：每天換新鮮的水、放一匙飼料，', '再加一小塊蔬菜。不可以給甜食！'],
          art: () => roomBg({ wall: '#e6f2ea', win: false }) + hot('guide', '指南', `<g transform="translate(240 140) rotate(-3)"><rect x="-90" y="-100" width="180" height="200" rx="6" fill="#fffbe6" stroke="#e3dccd" stroke-width="3"/>${tx(0, -72, 'Boba Care Guide', { s: 15, c: '#3e8f6a' })}${['✓ fresh water', '✓ 1 spoon of food', '✓ a little veggie', '✗ no sweets'].map((t, i) => tx(-70, -36 + i * 32, t, { s: 14, a: 'start', c: i === 3 ? '#ef3b2d' : '#33465a' })).join('')}</g>`) + T(80, 262, 1, lily('happy', { arm: 'hold' })) },
        { en: ['She adds, “Please clean only the dirty corner.', 'Boba feels the [comfort] of her own smell.”'], zh: ['她又加上一句：「請只清理髒的那個角落。', '粉圓聞到自己的味道會覺得很安心。」'],
          art: () => roomBg({ wall: '#e6f2ea', win: false }) + cage(200, 262, 1.1, house(-70, -18, 1.1) + hot('comfort', '安心、舒適', B(30, -18, 1, 'joy')) + `<ellipse cx="115" cy="-26" rx="28" ry="10" fill="#c9b48a"/>`) + `<circle cx="326" cy="234" r="36" fill="none" stroke="#ef3b2d" stroke-width="4"/>` },
        { en: ['At the campsite, Lily loves to [relax] by the fire.', 'She [takes pictures of|take pictures of] birds and flowers on the trail.'], zh: ['在露營地，莉莉很喜歡在火堆旁放鬆。', '她在步道上拍鳥和花的照片。'],
          art: () => campBg({ night: 1 }) + hot('relax', '放鬆', campfire(220, 262, 1.2) + T(110, 262, 1, lily('joy'))) + hot('take pictures of', '拍…的照片', T(330, 100, 1.6, camera(-10))) + tent(330, 262, .8) },
        { en: ['She never [gets tired of|get tired of] talking about Boba!', 'Every night, Grandma Chen sends a photo: “Boba is running on her wheel.”'], zh: ['她怎麼聊粉圓都聊不膩！', '每天晚上，陳奶奶都傳一張照片來：「粉圓在滾輪上跑呢。」'],
          art: () => campBg({ night: 1 }) + T(110, 262, 1.05, lily('joy', { arm: 'hold' })) + hot('get tired of', '對…厭倦', phone(240, 150, 2.2, hamWheel(0, 14, .32, T(0, -14, .7, boba('joy'))))) + tent(340, 262, .7) },
        { en: ['When the family comes home, Boba is fine.', 'Lily shows her the photos. Boba just yawns. She would rather sleep!'], zh: ['全家回到家時，粉圓好好的。', '莉莉給她看照片，粉圓只打了個哈欠。她寧願睡覺！'],
          art: () => roomBg({ wall: '#e6f2ea', winX: 290 }) + T(90, 262, 1.05, lily('joy', { arm: 'hold' })) + photo(150, 110, 1.3, tent(0, 14, .25), -8) + photo(228, 92, 1.3, campfire(0, 14, .4), 6) + B(260, 256, 1.3, 'tired') + zzz(320, 180) }
      ],
      quiz: [
        { type: 'pic', q: 'Where did the family sleep at the campsite?', z: '全家在露營地睡在哪裡？', opts: [['in a tent', () => tent(60, 130, .8), true], ['in a bed', () => bed(60, 120, .65)], ['in an armchair', () => armchair(60, 120, .8)]] },
        { type: 'txt', q: 'Why did Boba stay home?', z: '粉圓為什麼留在家？', opts: [['Travel can stress a hamster.', '旅行會讓倉鼠很緊張。', true], ['She was too big.', '她太大了。'], ['She did not like Lily.', '她不喜歡莉莉。']] },
        { type: 'txt', q: 'Who took care of Boba?', z: '誰照顧粉圓？', opts: [['Grandma Chen', '陳奶奶', true], ['the vet', '獸醫'], ['nobody', '沒有人']] }
      ]
    }
  );
})();
