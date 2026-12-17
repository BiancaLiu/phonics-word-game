/* 猶太智慧故事繪本：每個級別一本，day 10 開放。全部改寫自公版的傳統故事：
   6 歲：猶太民間故事〈本來可能更糟〉；8 歲：《塔木德》何尼與角豆樹（Taanit 23a）；
   11 歲：《塔木德》屋頂上的希列爾（Yoma 35b）；12 歲：《塔木德》單腳站著學（Shabbat 31a）。
   重點：知足感恩、為未來種樹、熱愛學習、耐心與尊重。 */
(() => {
  const kip = c => (hY, top0) => `<path d="M-13 ${top0 + 4} Q0 ${top0 - 7} 13 ${top0 + 4}Z" fill="${c}"/>`;
  const hood = c => (hY, top0, hR) => `<path d="M${-hR - 4} ${hY + 18} Q${-hR - 7} ${top0 - 9} 0 ${top0 - 7} Q${hR + 7} ${top0 - 9} ${hR + 4} ${hY + 18} L${hR - 1} ${hY + 10} Q${hR - 1} ${hY - 13} 0 ${hY - 15} Q${-hR + 1} ${hY - 13} ${-hR + 1} ${hY + 10}Z" fill="${c}"/>`;
  /* 人物 */
  const rabbi = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#c3c7d0', beard: 1, top: '#3b4a6b', coat: '#34425f', bot: '#2a2f40', hat: kip('#272241'), m, ...o });
  const papa = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#6b4a2f', beard: 1, top: '#5cc35a', bot: '#5a4630', hat: kip('#33465a'), m, ...o });
  const girl = (m = 'happy', o = {}) => kid({ hs: 'bob', hair: '#6b4a2f', top: '#ff8fb1', skirt: '#8a63d2', m, ...o });
  const boy = (m = 'happy', o = {}) => kid({ hs: 'spiky', hair: '#6b4a2f', top: '#ffb43a', bot: '#33465a', m, ...o });
  const honi = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: o.old ? '#d8dbe2' : '#3b2a20', beard: 1, top: '#c98b4e', coat: '#b5793f', bot: '#7a5230', hat: hood('#8fa3bf'), m, ...o });
  const farmer = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bald', hair: '#d8dbe2', beard: 1, top: '#7fa36a', coat: '#6b8f55', bot: '#5a4630', hat: strawHat, m, ...o });
  const hillel = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'curly', hair: '#3b2a20', top: '#9a8664', coat: '#8a7656', bot: '#6b5a40', m, ...o });
  const oldHillel = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#d8dbe2', beard: 1, top: '#f0e6d0', coat: '#e6d8b8', bot: '#bba98a', hat: kip('#3b4a6b'), m, ...o });
  const shammai = (m = 'angry', o = {}) => kid({ adult: 1, hs: 'short', hair: '#55505a', beard: 1, top: '#5d6b8a', coat: '#4c5a78', bot: '#33465a', hat: kip('#272241'), m, ...o });
  const teacher = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'short', hair: '#8a8f9c', beard: 1, top: '#6b5a8a', coat: '#5c4c7a', bot: '#33465a', hat: kip('#272241'), m, ...o });
  const visitor = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'spiky', hair: '#2a1d16', top: '#3aa8f0', coat: '#2f8fd0', bot: '#33465a', skin: '#e9b48a', m, ...o });
  /* 單腳站：把右腳換成抬起來的腳 */
  const oneFoot = (fig, bot = '#33465a') => fig
    .replace(/<rect x="2" y="-50" width="11" height="48" rx="3" fill="[^"]+"\/>/, `<rect x="2" y="-50" width="11" height="22" rx="3" fill="${bot}"/><rect x="2" y="-38" width="30" height="11" rx="5" fill="${bot}"/><rect x="22" y="-38" width="11" height="22" rx="5" fill="${bot}"/><ellipse cx="31" cy="-16" rx="9" ry="5" fill="#272241"/>`)
    .replace(/<ellipse cx="8" cy="-2" rx="9" ry="5" fill="[^"]+"\/>/, '');
  /* 動物、東西 */
  const goat = (x, y, s = 1, m = 'happy') => T(x, y, s, `${shadow(34)}<path d="M-24 -4 V-30 M-12 -4 V-30 M16 -4 V-30 M28 -4 V-30" stroke="#8a8f9c" stroke-width="7" stroke-linecap="round"/><ellipse cx="2" cy="-40" rx="38" ry="22" fill="#f2f0ea"/><path d="M-36 -46 q-10 -2 -10 6" stroke="#f2f0ea" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(40 -58)"><path d="M-6 -16 Q-16 -36 -2 -40 M6 -16 Q2 -36 14 -38" stroke="#b9a57a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="2" cy="-4" rx="16" ry="18" fill="#f2f0ea"/><ellipse cx="-14" cy="-10" rx="9" ry="4" fill="#e3ded2" transform="rotate(-20 -14 -10)"/><ellipse cx="18" cy="-10" rx="9" ry="4" fill="#e3ded2" transform="rotate(20 18 -10)"/>${face(m, 2, -6, .7)}<path d="M-2 12 l4 12 l4 -12Z" fill="#e3ded2"/></g>`);
  const cow = (x, y, s = 1, m = 'happy') => T(x, y, s, `${shadow(44)}<path d="M-34 -4 V-36 M-18 -4 V-36 M22 -4 V-36 M38 -4 V-36" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-34 -4 v-2 M-18 -4 v-2 M22 -4 v-2 M38 -4 v-2" stroke="#55505a" stroke-width="10" stroke-linecap="round"/>
    <rect x="-50" y="-80" width="104" height="52" rx="24" fill="#fff" stroke="#e3dccd" stroke-width="2"/><ellipse cx="-22" cy="-62" rx="14" ry="10" fill="#33303a"/><ellipse cx="22" cy="-46" rx="12" ry="8" fill="#33303a"/><path d="M-50 -64 q-14 6 -10 20" stroke="#fff" stroke-width="4" fill="none"/>
    <g transform="translate(54 -82)"><path d="M-14 -22 q-8 -10 -2 -14 M14 -22 q8 -10 2 -14" stroke="#e8c06a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-6" rx="20" ry="22" fill="#fff" stroke="#e3dccd" stroke-width="2"/><ellipse cx="-20" cy="-14" rx="9" ry="5" fill="#fff" stroke="#e3dccd" stroke-width="2"/><ellipse cx="20" cy="-14" rx="9" ry="5" fill="#fff" stroke="#e3dccd" stroke-width="2"/>${face(m, 0, -12, .75)}<ellipse cx="0" cy="10" rx="14" ry="9" fill="#ffb3c7"/><circle cx="-5" cy="10" r="2" fill="#c2577a"/><circle cx="5" cy="10" r="2" fill="#c2577a"/></g>`);
  const pods = (x, y, s = 1) => T(x, y, s, `<path d="M0 0 q4 14 -2 26" stroke="#6b3f1f" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  const carob = (x, y, s = 1, full = true) => T(x, y, s, `<path d="M-10 0 Q-8 -60 -5 -80 H5 Q8 -60 10 0Z" fill="#8a5a34"/><circle cx="-40" cy="-92" r="38" fill="#3e8a3a"/><circle cx="40" cy="-92" r="38" fill="#3e8a3a"/><circle cx="0" cy="-122" r="44" fill="#4fae4a"/><circle cx="-10" cy="-80" r="34" fill="#4fae4a"/><circle cx="24" cy="-78" r="30" fill="#45a043"/>${full ? [[-50, -96], [-26, -72], [-4, -110], [20, -92], [44, -104], [52, -72], [-40, -124], [10, -64]].map(([a, b]) => pods(a, b, 1)).join('') : ''}`);
  const sapling = (x, y, s = 1) => T(x, y, s, `<ellipse cx="0" cy="0" rx="22" ry="6" fill="#8a5a34"/><path d="M0 0 V-34" stroke="#6b8f3a" stroke-width="4"/><ellipse cx="-10" cy="-26" rx="10" ry="5" fill="#5cbf4a" transform="rotate(-25 -10 -26)"/><ellipse cx="10" cy="-32" rx="10" ry="5" fill="#5cbf4a" transform="rotate(25 10 -32)"/><ellipse cx="0" cy="-38" rx="6" ry="8" fill="#5cbf4a"/>`);
  const shovel = `<g transform="rotate(-10)"><rect x="-2" y="-40" width="4" height="56" fill="#a8693a"/><path d="M-9 16 H9 L6 32 Q0 38 -6 32Z" fill="#9fa4b5"/></g>`;
  const axe = `<g transform="rotate(-30)"><rect x="-2" y="-34" width="4" height="46" fill="#a8693a"/><path d="M2 -34 h12 q4 8 0 14 h-12Z" fill="#9fa4b5"/></g>`;
  const logs = (x, y, s = 1) => T(x, y, s, [[-24, 0], [0, 0], [24, 0], [-12, -16], [12, -16], [0, -32]].map(([a, b]) => `<circle cx="${a}" cy="${b - 8}" r="11" fill="#b5793f"/><circle cx="${a}" cy="${b - 8}" r="6" fill="#e3b98a"/>`).join(''));
  const breadLoaf = (x, y, s = 1) => T(x, y, s, `<ellipse cx="0" cy="-10" rx="22" ry="12" fill="#e8a85a"/><path d="M-10 -16 l4 6 M0 -18 l4 6 M10 -16 l4 6" stroke="#c98b4e" stroke-width="2"/>`);
  const scroll = (x, y, s = 1) => T(x, y, s, `<rect x="-24" y="-20" width="48" height="34" fill="#fff6dc"/><rect x="-30" y="-24" width="8" height="42" rx="4" fill="#a8693a"/><rect x="22" y="-24" width="8" height="42" rx="4" fill="#a8693a"/>${[-12, -4, 4].map(b => `<path d="M-16 ${b} H16" stroke="#c9b48a" stroke-width="2"/>`).join('')}`);
  const stick = `<g transform="rotate(8)"><rect x="-3" y="-70" width="6" height="96" rx="2" fill="#e8c06a"/>${[-60, -48, -36, -24, -12, 0, 12].map(b => `<path d="M-3 ${b} h4" stroke="#8a5a34" stroke-width="1.5"/>`).join('')}</g>`;
  const stoneHouse = (x, y, s = 1, o = {}) => T(x, y, s, `<rect x="-120" y="-130" width="240" height="130" fill="#e7d6b4"/>${R2(5).map(i => `<path d="M-120 ${-104 + i * 26} H120" stroke="#d4c09a" stroke-width="2"/>`).join('')}<rect x="-130" y="-138" width="260" height="12" rx="3" fill="#c9b48a"/>
    <rect x="-20" y="-70" width="40" height="70" rx="20" fill="#7a4a25"/><rect x="-96" y="-100" width="40" height="34" rx="6" fill="${o.dark ? '#33406b' : '#ffd98a'}"/><rect x="56" y="-100" width="40" height="34" rx="6" fill="${o.dark ? '#33406b' : '#ffd98a'}"/>
    <rect x="-30" y="-146" width="60" height="10" rx="3" fill="${o.dark ? '#33406b' : '#ffd98a'}" stroke="#a8936a" stroke-width="3"/>`);
  const grow = (x, y, s = 1, inner = '', st = '#e3d5b2') => T(x, y, s, `<rect x="-60" y="-80" width="120" height="80" rx="6" fill="${st}"/>${inner}`);
  const road = () => skyBg() + `<rect y="200" width="400" height="80" fill="#e8d49a"/><path d="M0 250 Q200 220 400 250" stroke="#d9c07c" stroke-width="30" fill="none"/>` + bush(40, 214, 1, '#9fc26a') + bush(360, 210, .9, '#9fc26a');
  const roofTop = (x, y, s, who) => `<g transform="translate(${x} ${y}) scale(${s})">${who}</g>`;
  const lying = (fig, x, y, s = 1) => `<g transform="translate(${x} ${y}) rotate(-90) scale(${s})">${fig}</g>`;
  /* 只畫頭（給小問題用，表情才看得清楚） */
  const head = m => `<circle cx="60" cy="70" r="44" fill="#f7cba4"/><path d="M22 80 Q60 140 98 80 Q60 106 22 80Z" fill="#d8dbe2"/>${face(m, 60, 72, 1.7)}<path d="M34 34 Q60 14 86 34Z" fill="#3b4a6b"/>`;
  const books = (x, y, s = 1) => T(x, y, s, `<rect x="-26" y="-12" width="52" height="12" rx="2" fill="#3aa8f0"/><rect x="-22" y="-24" width="46" height="12" rx="2" fill="#ef5a3c"/><rect x="-24" y="-36" width="48" height="12" rx="2" fill="#5cc35a"/>`);

  (window.STORIES = window.STORIES || []).push(
    {
      id: 'wis6', day: 10, c: '#8a63d2', age: '6 歲', unit: 'Phonics · Unit 2 cr / Unit 5 sm sn st / Unit 7 ch', zhT: '小房子變大了',
      words: ['crib', 'chick', 'bench', 'stove', 'smell', 'snore', 'smile'],
      pages: [
        { en: ['The Small House'], zh: ['小房子變大了（改寫自猶太民間故事〈本來可能更糟〉）'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#8fd16a"/>` + house(200, 250, 2.2, '#ffe1b8', '#8a63d2') + T(90, 262, .9, papa('happy')) + T(320, 262, .8, girl('joy')) + T(355, 262, .8, boy('joy')) },
        { en: ['Papa lives in a small house with his three kids.', 'The baby sleeps in a [crib]. It is too crowded!'], zh: ['爸爸和三個孩子住在一間小房子裡。', '小寶寶睡在嬰兒床裡。好擠喔！'],
          art: () => roomBg({ wall: '#fdf1dc', winX: 250 }) + hot('crib', '嬰兒床', crib(110, 250, 1.1, `<circle cx="0" cy="-36" r="12" fill="#f7cba4"/><path d="M-6 -36 q3 3 6 0 M2 -36 q3 3 6 0" stroke="${K}" stroke-width="1.6" fill="none"/>`)) + T(220, 262, .85, papa('worried')) + T(290, 262, .8, girl('bored')) + T(350, 262, .8, boy('angry')) },
        { en: ['Papa goes to the wise rabbi. “Help! My house is too small!”', '“Bring your [chick|chick]s inside,” says the rabbi.'], zh: ['爸爸去找有智慧的拉比（猶太老師）：「救命！我的房子太小了！」', '拉比說：「把你的小雞帶進屋裡。」'],
          art: () => outside('sun') + T(120, 262, .95, papa('cry')) + T(270, 262, .95, rabbi('wink', { arm: 'point' })) + say(270, 70, 'Bring your chicks!', { tail: 0 }) },
        { en: ['Now the chicks hop on the [bench].', 'Cheep, cheep! It is so noisy!'], zh: ['現在小雞跳到長椅上。', '啾啾啾！好吵喔！'],
          art: () => roomBg({ wall: '#fdf1dc', winX: 250 }) + hot('bench', '長椅', bench(130, 240, 1.2)) + hot('chick', '小雞', [[90, 168], [130, 168], [170, 168], [200, 262], [60, 262]].map(([x, y]) => T(x, y, .55, chick('joy', { flap: 1 }))).join('')) + T(320, 262, .9, papa('sad')) + tx(130, 90, 'Cheep!', { s: 18, c: '#e9a800' }) },
        { en: ['“Now bring in your goat,” says the rabbi.', 'The goat eats next to the [stove]. What a bad [smell]!'], zh: ['拉比說：「現在把你的山羊帶進來。」', '山羊在爐子旁邊吃東西。好臭喔！'],
          art: () => roomBg({ wall: '#fdf1dc', win: false }) + hot('stove', '爐子', stove(90, 262, 1.2)) + goat(210, 262, 1) + hot('smell', '氣味', T(330, 262, .9, papa('angry')) + `<path d="M280 120 q10 -10 0 -20 q-10 -10 0 -20 M296 124 q10 -10 0 -20 q-10 -10 0 -20" stroke="#9bb54a" stroke-width="4" fill="none" stroke-linecap="round"/>`) },
        { en: ['“Now bring in your cow,” says the rabbi.', 'Moo! Papa cannot sleep. Even the cow [snore|snore]s!'], zh: ['拉比說：「現在把你的牛也帶進來。」', '哞！爸爸睡不著。連牛都在打呼！'],
          art: () => roomBg({ wall: '#cfc6e8', win: 'night' }) + hot('snore', '打呼', cow(150, 262, 1.1, 'sleep') + zzz(230, 110, 1.3)) + T(320, 262, .9, papa('tired')) },
        { en: ['Papa runs back. “Please help me!”', '“Now take all the animals out,” says the rabbi.'], zh: ['爸爸又跑回去：「拜託幫幫我！」', '拉比說：「現在把所有動物都帶出去。」'],
          art: () => outside('sun') + T(120, 262, .95, papa('cry', { arm: 'up' })) + T(270, 262, .95, rabbi('happy', { arm: 'point' })) + say(270, 70, 'Take them all out!', { tail: 0 }) },
        { en: ['The animals go out. The house is quiet and clean.', 'The baby sleeps in the crib. There is room on the bench again.'], zh: ['動物都出去了，房子又安靜又乾淨。', '小寶寶睡在嬰兒床裡，長椅上又有位子了。'],
          art: () => roomBg({ wall: '#fdf1dc', winX: 250 }) + crib(90, 250, 1, `<circle cx="0" cy="-36" r="12" fill="#f7cba4"/><path d="M-6 -36 q3 3 6 0 M2 -36 q3 3 6 0" stroke="${K}" stroke-width="1.6" fill="none"/>`) + zzz(120, 140, .8) + bench(230, 262, 1.1) + T(340, 262, .9, papa('happy')) + sparkle(360, 190, .8) },
        { en: ['“Wow! My house is so big!” says Papa with a big [smile].', 'Be thankful for what you have.'], zh: ['爸爸笑得好開心：「哇！我的房子好大喔！」', '要珍惜自己已經擁有的東西。'],
          art: () => roomBg({ wall: '#fdf1dc', winX: 250 }) + hot('smile', '微笑', T(140, 262, 1, papa('joy', { arm: 'cheer' }))) + T(240, 262, .85, girl('joy', { arm: 'up' })) + T(310, 262, .85, boy('joy', { arm: 'up' })) + heart(200, 60, 1.4) + sparkle(80, 70, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the crib.', z: '哪一個是 crib（嬰兒床）？', say: 'crib', opts: [['crib', () => crib(60, 110, .9), true], ['stove', () => stove(60, 120, .9)], ['bench', () => bench(60, 110, .8)]] },
        { type: 'txt', q: 'What did Papa bring inside first?', z: '爸爸第一次帶進屋裡的是什麼？', opts: [['chicks', '小雞', true], ['a cow', '一頭牛'], ['a bike', '一台腳踏車']] },
        { type: 'txt', q: 'Why did the house feel big at the end?', z: '最後房子為什麼感覺變大了？', opts: [['The animals went out.', '動物都出去了。', true], ['Papa built a new room.', '爸爸蓋了新房間。'], ['The kids moved away.', '孩子們搬走了。']] }
      ]
    },
    {
      id: 'wis8', day: 10, c: '#3e8a3a', age: '8 歲', unit: 'Our World 2 · Unit 2 / 5 / 6 / 8', zhT: '何尼和角豆樹',
      words: ['hot', 'sunny', 'farmer', 'surprised', 'tired', 'get up', 'every day'],
      pages: [
        { en: ['Honi and the Carob Tree'], zh: ['何尼和角豆樹（改寫自猶太經典《塔木德》的故事）'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9d98a"/>` + carob(200, 240, 1.2) + T(80, 262, .9, honi('happy')) + T(330, 262, .85, boy('joy', { arm: 'up' })) },
        { en: ['Long ago, a man named Honi walked down a road.', 'It was [hot] and [sunny].'], zh: ['很久以前，有個叫何尼的人走在路上。', '天氣又熱又晴朗。'],
          art: () => road() + hot('sunny', '晴朗的', sun(320, 60, 1.1)) + hot('hot', '熱的', T(170, 262, 1, honi('tired')) + `<path d="M200 120 q4 6 0 10 M212 116 q4 6 0 10" stroke="#3aa8f0" stroke-width="3" fill="none"/>`) },
        { en: ['He saw an old [farmer].', 'The farmer was planting a little tree.'], zh: ['他看到一位老農夫。', '農夫正在種一棵小樹。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9d98a"/>` + sapling(200, 250, 1.4) + hot('farmer', '農夫', T(280, 262, 1, farmer('happy', { arm: 'hold', item: shovel }))) + T(90, 262, .95, honi('happy')) },
        { en: ['“How long until this tree has fruit?” Honi asked.', '“Seventy years,” the farmer said.'], zh: ['何尼問：「這棵樹要多久才會結果子？」', '農夫說：「七十年。」'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9d98a"/>` + sapling(200, 250, 1.4) + T(90, 262, .95, honi('worried', { arm: 'point' })) + T(300, 262, 1, farmer('happy')) + say(300, 70, '70 years!', { tail: 0 }) + say(110, 60, 'How long?', { tail: 0 }) },
        { en: ['Honi was [surprised].', '“Will you live seventy more years?”'], zh: ['何尼嚇了一跳。', '「你還能再活七十年嗎？」'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9d98a"/>` + hot('surprised', '驚訝的', T(150, 262, 1.15, honi('surprised', { arm: 'up' }))) + sapling(300, 250, 1.2) + tx(150, 70, '!', { s: 40, c: '#ef5a3c' }) },
        { en: ['The farmer smiled. “My grandfather planted trees for me.', 'Now I plant trees for my grandchildren.”'], zh: ['農夫笑著說：「我的爺爺為我種了樹。', '現在，我為我的孫子種樹。」'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9d98a"/>` + carob(70, 230, .7) + carob(340, 230, .7) + sapling(200, 250, 1.2) + T(260, 262, 1, farmer('joy')) + T(140, 262, .7, girl('joy')) + heart(200, 120) },
        { en: ['Honi was [tired]. He sat down by a big rock and fell asleep.', 'He slept for a very, very long time!'], zh: ['何尼累了，他在一塊大石頭旁坐下來，睡著了。', '他睡了好久好久！'],
          art: () => skyBg({ night: 1 }) + `<rect y="214" width="400" height="66" fill="#6f8f5a"/>` + stone(140, 252, 2, '#9a9488') + hot('tired', '累的', lying(honi('sleep'), 300, 250, .8)) + zzz(300, 130, 1.3) },
        { en: ['When Honi [got up|get up], the little tree was big and full of fruit!', 'A boy was picking the fruit.'], zh: ['何尼起來的時候，那棵小樹已經長得又高又大，結滿了果子！', '一個男孩正在摘果子。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9d98a"/>` + carob(220, 250, 1.3) + hot('get up', '起床', T(80, 262, .95, honi('surprised', { old: 1, arm: 'up' }))) + T(300, 262, .85, boy('joy', { arm: 'up' })) },
        { en: ['“My grandfather planted this tree,” the boy said. “We eat its fruit [every day].”', 'Honi smiled. We can plant good things for the future, too.'], zh: ['男孩說：「這棵樹是我爺爺種的，我們每天都吃它的果子。」', '何尼笑了。我們也可以為未來種下好東西。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9d98a"/>` + carob(200, 250, 1.3) + T(80, 262, .95, honi('joy', { old: 1 })) + hot('every day', '每天', T(320, 262, .85, boy('joy', { arm: 'hold', item: `<path d="M0 0 q4 14 -2 26" stroke="#6b3f1f" stroke-width="5" fill="none" stroke-linecap="round"/>` }))) + heart(200, 40) }
      ],
      quiz: [
        { type: 'pic', q: 'What did the farmer plant?', z: '農夫種了什麼？', opts: [['a tree', () => sapling(60, 110, 1.6), true], ['a flower', () => T(60, 110, 3, flower(0, 0, '#ff8fb1'))], ['a house', () => house(60, 120, 1.1)]] },
        { type: 'txt', q: 'Who did the farmer plant the tree for?', z: '農夫是為誰種樹？', opts: [['his grandchildren', '他的孫子', true], ['the king', '國王'], ['Honi', '何尼']] },
        { type: 'txt', q: 'How did Honi feel when he heard “seventy years”?', z: '何尼聽到「七十年」時有什麼感覺？', opts: [['surprised', '驚訝', true], ['bored', '無聊'], ['angry', '生氣']] }
      ]
    },
    {
      id: 'wis11', day: 10, c: '#3b6fb5', age: '11 歲', unit: 'Our World 5 · Unit 1 / 3 / 5', zhT: '屋頂上的希列爾',
      words: ['share', 'blizzard', 'shelter', 'practice', 'generation', 'pass down', 'tradition', 'community'],
      pages: [
        { en: ['Hillel on the Roof'], zh: ['屋頂上的希列爾（改寫自猶太經典《塔木德》的故事）'],
          art: () => snowBg({ night: 1 }) + stoneHouse(200, 240, .95, { dark: 1 }) + roofTop(200, 101, .55, lying(hillel('sleep'), 0, 0, 1)) },
        { en: ['Long ago in Jerusalem, there lived a young man named Hillel.', 'He was poor, so he chopped wood every day to earn a little money.'], zh: ['很久以前，耶路撒冷住著一位叫希列爾的年輕人。', '他很窮，所以每天砍柴賺一點點錢。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#d9c39a"/>` + logs(280, 262, 1.4) + T(140, 262, 1, hillel('happy', { arm: 'hold', item: axe })) },
        { en: ['He paid part of it to enter a school, where great teachers [share|share]d their learning.', 'With the rest, he bought bread.'], zh: ['他用一部分的錢進學校，那裡有偉大的老師分享他們的學問。', '剩下的錢，他拿來買麵包。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#d9c39a"/>` + hot('share', '分享', stoneHouse(240, 262, .9)) + T(80, 262, .95, hillel('joy', { arm: 'hold', item: T(0, 0, .8, `<ellipse cx="0" cy="-4" rx="16" ry="9" fill="#e8a85a"/>`) })) },
        { en: ['One cold Friday, Hillel had earned nothing.', 'The guard would not let him in.'], zh: ['一個寒冷的星期五，希列爾什麼錢都沒賺到。', '守門的人不讓他進去。'],
          art: () => snowBg({ snow: false }) + stoneHouse(240, 262, .9) + T(80, 262, .95, hillel('sad')) + T(240, 262, .8, kid({ adult: 1, hs: 'short', top: '#5d6b8a', bot: '#33465a', beard: 1, m: 'bored', arm: 'point' })) },
        { en: ['But Hillel did not give up.', 'He climbed onto the roof and listened through the window.'], zh: ['可是希列爾沒有放棄。', '他爬上屋頂，從窗戶旁邊聽老師上課。'],
          art: () => snowBg({ snow: false }) + stoneHouse(200, 262, 1.1) + roofTop(200, 102, .6, lying(hillel('happy'), 0, 0, 1)) + `<path d="M150 70 q-12 -10 -2 -22 M136 76 q-12 -10 -2 -22" stroke="#8a63d2" stroke-width="3" fill="none"/>` },
        { en: ['Then snow began to fall. It became a [blizzard]!', 'Hillel was very cold, but he kept listening.'], zh: ['接著開始下雪，變成了一場暴風雪！', '希列爾冷得要命，可是他繼續聽。'],
          art: () => hot('blizzard', '暴風雪', snowBg({ night: 1, n: 60 }) + `<path d="M0 60 q60 -20 120 0 t120 0 t160 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`) + stoneHouse(200, 262, 1.1, { dark: 1 }) + roofTop(200, 102, .6, lying(hillel('scared'), 0, 0, 1)) + `<ellipse cx="200" cy="104" rx="46" ry="8" fill="#fff"/>` },
        { en: ['In the morning, the teachers wondered why the room was so dark.', 'They looked up and found Hillel under the snow!'], zh: ['早上，老師們覺得奇怪，教室怎麼這麼暗？', '他們抬頭一看，發現希列爾被雪蓋住了！'],
          art: () => roomBg({ wall: '#e7d6b4', win: false }) + `<rect x="150" y="20" width="100" height="40" rx="6" fill="#fff" stroke="#a8936a" stroke-width="5"/>` + `<path d="M170 46 q30 -20 60 0" stroke="#c9ccd6" stroke-width="10" fill="none"/>` + T(110, 262, .95, teacher('surprised', { arm: 'point' })) + T(290, 262, .95, teacher('surprised', { hair: '#3b2a20' })) + tx(200, 110, '?', { s: 30, c: '#3b6fb5' }) },
        { en: ['They carried him down to the [shelter] of a warm fire.', 'From that day on, Hillel could study for free.'], zh: ['他們把他抬下來，到溫暖的火爐邊避寒。', '從那天起，希列爾可以免費上學了。'],
          art: () => roomBg({ wall: '#e7d6b4', win: false }) + hot('shelter', '避難處', fireplace(260, 262, .9)) + T(120, 262, .95, hillel('happy', { coat: '#c2577a' })) + T(60, 262, .85, teacher('joy')) + heart(140, 80) },
        { en: ['Hillel kept learning, and he [practice|practice]d what he learned.', 'He became one of the greatest teachers of his time.'], zh: ['希列爾不停地學習，也把學到的事做到生活裡。', '他成為那個時代最偉大的老師之一。'],
          art: () => roomBg({ wall: '#e7d6b4', win: false }) + hot('practice', '練習', T(110, 262, 1, oldHillel('joy', { arm: 'point' }))) + scroll(110, 120, 1.2) + T(230, 262, .7, boy('happy')) + T(290, 262, .7, girl('happy')) + T(350, 262, .7, kid({ hs: 'curly', top: '#5cc35a', bot: '#33465a', m: 'happy' })) },
        { en: ['His teachings were [passed down|pass down] from [generation] to generation.', 'Loving to learn is still a [tradition] in the Jewish [community].'], zh: ['他的教導一代傳一代。', '熱愛學習，到今天仍是猶太社群的傳統。'],
          art: () => roomBg({ wall: '#fdf1dc', winX: 240 }) + hot('generation', '世代', T(80, 262, .95, kid({ adult: 1, hs: 'short', hair: '#d8dbe2', beard: 1, top: '#6b5a8a', bot: '#33465a', hat: kip('#272241'), m: 'joy' })) + T(170, 262, .9, kid({ adult: 1, hs: 'bun', top: '#3aa8f0', skirt: '#33465a', m: 'joy' })) + T(250, 262, .8, girl('joy', { arm: 'hold', item: T(0, 0, .5, scroll(0, 0)) }))) + books(340, 262, 1.2) }
      ],
      quiz: [
        { type: 'pic', q: 'What was the weather that night?', z: '那天晚上的天氣怎麼樣？', opts: [['a blizzard', () => `<rect width="120" height="140" fill="#33406b"/>${R2(16).map(i => `<circle cx="${(i * 37) % 120}" cy="${(i * 53) % 130 + 5}" r="3" fill="#fff"/>`).join('')}`, true], ['sunny', () => sun(60, 70, .9)], ['rainy', () => cloud(60, 60, 1, '#9fb2c6') + rainDrops(8, 30, 90, 80, 120, '#3aa8f0')]] },
        { type: 'txt', q: 'Why did Hillel climb onto the roof?', z: '希列爾為什麼爬上屋頂？', opts: [['He could not go in, but he wanted to learn.', '他進不去，可是他想學習。', true], ['He wanted to look at the stars.', '他想看星星。'], ['He was hiding from the teachers.', '他在躲老師。']] },
        { type: 'txt', q: 'What can we learn from Hillel?', z: '我們可以從希列爾學到什麼？', opts: [['Never give up on learning.', '永遠不要放棄學習。', true], ['Snow is fun to play in.', '在雪裡玩很好玩。'], ['Roofs are good places to sleep.', '屋頂很適合睡覺。']] }
      ]
    },
    {
      id: 'wis12', day: 10, c: '#b5793f', age: '12 歲', unit: 'Our World 5 · Unit 4 / 5 / 9', zhT: '單腳站著學',
      words: ['debate', 'tradition', 'respectful', 'culture', 'think of', 'community'],
      pages: [
        { en: ['Learning on One Foot'], zh: ['單腳站著學（改寫自猶太經典《塔木德》的故事）'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#d9c39a"/>` + T(130, 262, 1, oldHillel('joy')) + T(270, 262, 1, oneFoot(visitor('surprised', { arm: 'up' }))) },
        { en: ['About two thousand years ago, there were two great teachers, Hillel and Shammai.', 'They often had friendly [debate|debate]s about Jewish [tradition] and law.'], zh: ['大約兩千年前，有兩位偉大的老師：希列爾和沙買。', '他們常常友善地辯論猶太的傳統和律法。'],
          art: () => roomBg({ wall: '#e7d6b4', win: false }) + hot('debate', '辯論', T(110, 262, 1, oldHillel('happy', { arm: 'point' })) + T(290, 262, 1, shammai('worried', { arm: 'point' })) + say(110, 60, 'I think…', { tail: 0 }) + say(290, 60, 'But…', { tail: 0 })) + scroll(200, 200, 1) },
        { en: ['One day, a visitor came with a strange challenge.', '“Teach me all your teachings while I stand on one foot!”'], zh: ['有一天，來了一位訪客，提出一個奇怪的挑戰：', '「趁我單腳站著的時候，把你們所有的教導都教給我！」'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#d9c39a"/>` + T(200, 262, 1.05, oneFoot(visitor('wink', { arm: 'up' }))) + say(200, 50, 'On one foot!', { tail: 0 }) },
        { en: ['First, he went to Shammai, who was holding a builder’s measuring stick.', 'Shammai thought the request was not serious, so he sent the man away.'], zh: ['他先去找沙買，沙買手上拿著工匠用的量尺。', '沙買覺得這個要求不認真，就把那個人趕走了。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#d9c39a"/>` + T(120, 262, 1, shammai('angry', { arm: 'hold', item: stick })) + T(300, 262, .95, visitor('sad')) + `<path d="M350 230 h30 m-8 -6 l8 6 l-8 6" stroke="#8a7f9e" stroke-width="3" fill="none"/>` },
        { en: ['Then the visitor went to Hillel and asked the same thing.'], zh: ['接著，訪客去找希列爾，問了一樣的問題。'],
          art: () => roomBg({ wall: '#e7d6b4', win: false }) + T(120, 262, 1, oldHillel('happy')) + T(280, 262, 1, oneFoot(visitor('happy', { arm: 'point' }))) + tx(280, 70, '?', { s: 34, c: '#b5793f' }) },
        { en: ['Hillel did not get angry.', 'He was calm, patient and [respectful].'], zh: ['希列爾沒有生氣。', '他很冷靜、有耐心，也很尊重人。'],
          art: () => roomBg({ wall: '#e7d6b4', win: false }) + hot('respectful', '尊重的', T(200, 262, 1.2, oldHillel('joy', { arm: 'hug' }))) + sparkle(120, 90, .9) + sparkle(290, 110, .8) + heart(200, 40, 1.2) },
        { en: ['He said, “What is hateful to you, do not do to others.', 'That is the whole Torah. The rest explains it. Now go and learn it.”'], zh: ['他說：「你不喜歡別人對你做的事，就不要對別人做。', '這就是妥拉（猶太經典）的全部，其他的都是在解釋它。現在去學吧。」'],
          art: () => roomBg({ wall: '#e7d6b4', win: false }) + T(110, 262, 1, oldHillel('happy', { arm: 'point' })) + T(290, 262, 1, oneFoot(visitor('surprised'))) + say(150, 60, 'Don’t do to others what you hate.', { s: 12 }) + heart(200, 130, 1.3) },
        { en: ['The visitor was amazed.', 'He stayed and became one of Hillel’s students.'], zh: ['訪客聽了好驚訝。', '他留了下來，成為希列爾的學生。'],
          art: () => roomBg({ wall: '#e7d6b4', win: false }) + table(200, 262, 1.2, scroll(0, -10, .9) + books(50, 0, .7)) + T(90, 262, 1, oldHillel('joy')) + T(320, 262, 1, visitor('joy')) },
        { en: ['Today, people from many [culture|culture]s [think of] this as a golden rule.', 'Kindness and patience help build a strong [community].'], zh: ['今天，許多文化的人都把這句話當成「黃金律」。', '仁慈和耐心，能讓社群更團結。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#8fd16a"/>` + hot('community', '社群', [60, 140, 220, 300, 360].map((x, i) => T(x, 262, .8, [kid({ adult: 1, hs: 'bun', top: '#ef5a3c', skirt: '#33465a', skin: '#8a5a34', m: 'joy' }), kid({ hs: 'curly', top: '#5cc35a', bot: '#33465a', m: 'joy', arm: 'up' }), kid({ adult: 1, hs: 'short', top: '#3aa8f0', bot: '#33465a', skin: '#e9b48a', m: 'joy' }), girl('joy', { arm: 'up' }), kid({ adult: 1, hs: 'short', hair: '#d8dbe2', beard: 1, top: '#6b5a8a', bot: '#33465a', hat: kip('#272241'), m: 'joy' })][i])).join('')) + hot('culture', '文化', tx(200, 60, 'Golden Rule', { s: 24, c: '#e9a800' })) + sparkle(100, 50, .8) + sparkle(300, 50, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'How did Hillel answer the visitor?', z: '希列爾用什麼樣的態度回答訪客？', opts: [['calmly', () => head('happy'), true], ['angrily', () => head('angry')], ['sleepily', () => head('sleep')]] },
        { type: 'txt', q: 'What did the visitor ask for?', z: '訪客提出什麼要求？', opts: [['To learn everything while standing on one foot', '單腳站著時學會所有教導', true], ['To buy a measuring stick', '買一把量尺'], ['To build a new house', '蓋一間新房子']] },
        { type: 'txt', q: 'What is Hillel’s rule?', z: '希列爾說的規則是什麼？', opts: [['Don’t do to others what you don’t like.', '自己不喜歡的事，不要對別人做。', true], ['Always win every debate.', '每次辯論都要贏。'], ['Only help your friends.', '只幫助自己的朋友。']] }
      ]
    }
  );
})();
