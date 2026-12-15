/* 11 歲・英文達人（Our World 5–6） 的繪本。畫圖工具在 kit.js，單字卡在 words.js */
(window.STORIES = window.STORIES || []).push(
  {
    id: 'mimi', c: '#8a4fc4', age: '11 歲', unit: 'Our World 5 · Copycat Animals', zhT: '會模仿的章魚米米',
    words: ['mimic octopus', 'camouflage', 'predator', 'prey', 'hide', 'trick', 'imitate', 'lionfish', 'poisonous', 'spine', 'frighten', 'escape', 'copycat'],
    pages: [
      { en: ['Mimi the [Copycat|copycat]'], zh: ['會模仿的章魚米米'],
        art: () => seaBg() + T(110, 90, .7, lionfish(), { c: 'bob' }) + hot('mimic octopus', '擬態章魚', T(220, 238, 1.5, octo('normal'), { c: 'bob' })) + smallFish(320, 80, 1.1) + smallFish(350, 110, .8, '#ffd23f', .5) },
      { en: ['In the warm, shallow sea lives Mimi, a [mimic octopus].'], zh: ['在溫暖的淺海裡，住著一隻擬態章魚，叫做米米。'],
        art: () => seaBg() + coral(76, 236) + hot('mimic octopus', '擬態章魚', T(210, 240, 1.7, octo('normal'), { c: 'bob' })) + hot('fish', '魚', smallFish(320, 90, 1.1) + smallFish(350, 120, .8, '#ffd23f', .5)) },
      { en: ['Mimi can change color to look just like the sand.', 'This is called [camouflage].'], zh: ['米米會變顏色，變得跟沙子一模一樣。', '這叫做偽裝。'],
        art: () => seaBg() + hot('camouflage', '偽裝', T(200, 266, 1, octo('sand'))) + hot('sand', '沙子', '<path d="M0 250 H400 V280 H0Z" fill="transparent"/>') + '<text x="268" y="170" font-family="Fredoka" font-weight="700" font-size="30" fill="#fff" opacity=".85">?</text>' },
      { en: ['One day, a big fish swims by.', 'It is a [predator], and it is looking for [prey].'], zh: ['有一天，一條大魚游過來。', '牠是掠食者，正在找獵物。'],
        art: () => seaBg() + hot('predator', '掠食者', T(290, 120, 1, bigFish('hungry'), { c: 'bob' })) + hot('prey', '獵物', smallFish(70, 90, 1, '#ffb43a') + smallFish(100, 110, .8, '#ffd23f', .3) + smallFish(64, 130, .7, '#ff8fb1', .6)) + T(150, 252, .8, octo('sand')) },
      { en: ['Mimi tries to [hide] behind a rock,', 'but the big fish sees Mimi!'], zh: ['米米想躲到石頭後面，', '可是大魚看見米米了！'],
        art: () => seaBg() + hot('mimic octopus', '擬態章魚', T(150, 214, 1.1, octo('scared'), { c: 'shake' })) + hot('rock', '石頭', '<path d="M60 250 Q70 196 130 200 Q150 170 190 196 Q230 196 236 250Z" fill="#7c8a99"/><path d="M90 220 Q120 206 150 214" stroke="#95a3b2" stroke-width="5" fill="none" stroke-linecap="round"/>') + hot('predator', '掠食者', T(300, 120, 1, bigFish('hungry'))) + bang(238, 76, .9) },
      { en: ['Quick! Mimi has a [trick].', 'Mimi spreads out all eight arms to [imitate] a [lionfish].'], zh: ['快！米米有一招。', '米米張開八隻腳，模仿獅子魚。'],
        art: () => seaBg() + '<g opacity=".95"><circle cx="96" cy="74" r="56" fill="#fff"/><circle cx="160" cy="132" r="10" fill="#fff"/><circle cx="174" cy="152" r="6" fill="#fff"/></g>' + hot('lionfish', '獅子魚', T(96, 78, .9, lionfish())) + hot('mimic octopus', '擬態章魚', T(250, 214, 1.3, octo('lion'), { c: 'bob' })) },
      { en: ['A [lionfish|lionfish] has [poisonous] [spines|spine].', 'Mimi’s fake [spines|spine] [frighten] the big fish.'], zh: ['獅子魚的棘刺有毒。', '米米裝出來的假棘刺，把大魚嚇壞了。'],
        art: () => seaBg() + hot('spine', '棘刺', T(130, 214, 1.2, octo('lion'))) + hot('big fish', '大魚', T(300, 118, .95, bigFish('scared'), { c: 'shake' })) + bang(232, 60, .9, '!!') },
      { en: ['The big fish swims away.', 'Mimi can [escape] to a safe cave.', '“Being a [copycat] keeps me safe!” says Mimi.'], zh: ['大魚游走了。', '米米可以逃到安全的洞穴裡。', '「當個模仿高手，讓我很安全！」米米說。'],
        art: () => seaBg() + T(350, 70, .45, bigFish('scared'), { f: 1 }) + hot('cave', '洞穴', '<path d="M110 256 Q110 150 200 150 Q290 150 290 256Z" fill="#7c8a99"/><path d="M150 256 Q150 196 200 196 Q250 196 250 256Z" fill="#33465a"/>') + hot('mimic octopus', '擬態章魚', T(200, 258, 1, octo('normal'), { c: 'bob' })) + heart(300, 170) + heart(110, 120, .7, .6) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the lionfish.', z: '哪一個是 lionfish？', say: 'lionfish', opts: [['lionfish', () => T(60, 70, 1.1, lionfish()), true], ['mimic octopus', () => T(60, 128, .95, octo('normal'))], ['predator', () => T(56, 70, .58, bigFish('hungry'))]] },
      { type: 'txt', q: 'Changing color to look like the sand is called ___.', z: '變成跟沙子一樣的顏色，叫做什麼？', opts: [['camouflage', '偽裝', true], ['escape', '逃走'], ['predator', '掠食者']] },
      { type: 'txt', q: 'Why does the big fish swim away?', z: '大魚為什麼游走了？', opts: [['Mimi’s fake spines frighten it.', '米米的假棘刺嚇到牠了。', true], ['It is full.', '牠吃飽了。'], ['It wants to sleep.', '牠想睡覺。']] }
    ]
  },
  {
    id: 'storm', c: '#3f5fa8', age: '11 歲', unit: 'Our World 5 · Extreme Weather', zhT: '準備好迎接暴風雨',
    words: ['predict', 'thunderstorm', 'supplies', 'flashlight', 'be prepared for', 'emergency', 'howl', 'thunder', 'lightning', 'seek shelter'],
    pages: [
      { en: ['Ready for the Storm'], zh: ['準備好迎接暴風雨'],
        art: () => `<rect width="400" height="280" fill="#3b4766"/>${cloud(100, 50, 1.3, '#5d6884')}${cloud(300, 40, 1.4, '#5d6884')}` + bolt(220, 110, 1.3) + rainDrops(26, 6, 396, 70, 200, '#cfe3ff') + house(200, 250, 1.6, '#ffe1b8', '#3f5fa8') + '<rect y="250" width="400" height="30" fill="#4f6b52"/>' + hot('lightning', '閃電', '<rect x="200" y="60" width="44" height="100" fill="transparent"/>') },
      { en: ['On Friday evening, a weather forecaster is on TV.', '“Scientists [predict] a big [thunderstorm] tonight,” she says.'], zh: ['星期五傍晚，電視上有一位氣象預報員。', '「科學家預測今晚會有一場大雷雨。」她說。'],
        art: () => roomBg({ wall: '#f3e6d3', floor: '#b98f6a', win: false }) + hot('TV', '電視', tv(200, 130, 1.4, `<rect width="124" height="76" fill="#6d7a99"/>${cloud(80, 26, .4, '#cfd6e0', '')}${bolt(84, 46, .5)}${T(34, 76, .42, kid({ adult: 1, hs: 'bob', hair: '#2b1d16', top: '#ef5a3c', m: 'happy', arm: 'point' }))}`)) + hot('weather forecaster', '氣象預報員', '<rect x="120" y="80" width="70" height="100" fill="transparent"/>') + T(80, 266, .85, kid({ hs: 'pony', hair: '#3b2a20', top: '#8a63d2', m: 'worried' })) + T(330, 266, .78, kid({ hs: 'curly', hair: '#3b2a20', top: '#5cc35a', m: 'surprised' })) },
      { en: ['Ava and her brother Ben help Mom get [supplies] ready:', 'water, food, and a [flashlight].'], zh: ['艾娃和弟弟班幫媽媽準備生活必需品：', '水、食物，還有手電筒。'],
        art: () => roomBg({ wall: '#f3e6d3', floor: '#b98f6a', win: 'storm', winX: 250 }) + hot('supplies', '生活必需品', supplies(200, 250, 1.3)) + hot('Mom', '媽媽', T(330, 266, .95, kid({ adult: 1, hs: 'bun', hair: '#2b1d16', top: '#3aa8f0', skirt: '#33465a', m: 'happy' }))) + hot('girl', '女孩', T(70, 266, .9, kid({ hs: 'pony', hair: '#3b2a20', top: '#8a63d2', m: 'happy', arm: 'hold', item: '<rect x="-6" y="-26" width="12" height="28" rx="4" fill="#8fd0ff" stroke="#3aa8f0" stroke-width="2"/>' }))) + hot('flashlight', '手電筒', '<rect x="230" y="160" width="60" height="50" fill="transparent"/>') },
      { en: ['“We need to [be prepared for] an [emergency],” Mom says.', '“If the power goes off, we will still be safe.”'], zh: ['「我們要為緊急狀況做好準備。」媽媽說。', '「就算停電了，我們還是會很安全。」'],
        art: () => roomBg({ wall: '#f3e6d3', floor: '#b98f6a', win: 'storm', winX: 40 }) + supplies(250, 250, 1) + hot('Mom', '媽媽', T(200, 266, 1.05, kid({ adult: 1, hs: 'bun', hair: '#2b1d16', top: '#3aa8f0', skirt: '#33465a', m: 'happy', arm: 'wave' }))) + T(330, 266, .8, kid({ hs: 'curly', hair: '#3b2a20', top: '#5cc35a', m: 'happy' })) + '<g transform="translate(300 70)"><rect x="-56" y="-26" width="112" height="44" rx="12" fill="#ef3b2d"/><text y="4" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="17" fill="#fff">BE READY!</text></g>' },
      { en: ['At night, the wind starts to [howl].', 'Boom! [Thunder] rolls across the sky.', 'Flash! [Lightning] lights up the clouds.'], zh: ['到了晚上，風開始呼呼地吼。', '轟！雷聲劃過天空。', '閃！閃電照亮了雲。'],
        art: () => `<rect width="400" height="280" fill="#2a3352"/>${cloud(110, 60, 1.5, '#4d5878')}${cloud(300, 50, 1.6, '#4d5878')}` + hot('lightning', '閃電', bolt(200, 120, 1.5)) + hot('thunder', '打雷', bang(320, 120, 1.1, 'BOOM')) + rainDrops(34, 6, 396, 90, 260, '#cfe3ff') + hot('wind', '風', wind(40, 190) + wind(250, 220)) + T(80, 270, 1, house(0, 0, 1, '#d8c2a2', '#3f5fa8')) },
      { en: ['Then the lights go out!', 'Ben is a little scared.', 'Ava turns on the [flashlight].'], zh: ['接著燈全熄了！', '班有點害怕。', '艾娃打開手電筒。'],
        art: () => roomBg({ wall: '#f3e6d3', floor: '#b98f6a', win: 'storm', winX: 250, dark: 1 }) + hot('flashlight', '手電筒', T(150, 180, 1.2, flashlight(-8))) + hot('girl', '女孩', T(110, 266, 1, kid({ hs: 'pony', hair: '#3b2a20', top: '#8a63d2', m: 'happy', arm: 'hold' }))) + hot('boy', '男孩', T(260, 266, .85, kid({ hs: 'curly', hair: '#3b2a20', top: '#5cc35a', m: 'scared' }), { c: 'shake' })) },
      { en: ['The family [seeks shelter|seek shelter] in the hallway, away from the windows.', 'They tell stories and play games.'], zh: ['一家人到走廊避難，離窗戶遠遠的。', '他們說故事、玩遊戲。'],
        art: () => roomBg({ wall: '#e6d3b8', floor: '#9e7656', win: false }) + '<rect width="400" height="280" fill="#101530" opacity=".35"/><path d="M0 0 L120 40 V214 L0 280Z M400 0 L280 40 V214 L400 280Z" fill="#c9b08f" opacity=".5"/>' + `<g transform="translate(200 160)">${flashlight(90)}</g>` + hot('Mom', '媽媽', T(200, 262, .95, kid({ adult: 1, hs: 'bun', hair: '#2b1d16', top: '#3aa8f0', skirt: '#33465a', m: 'joy', arm: 'hug' }))) + hot('girl', '女孩', T(120, 266, .8, kid({ hs: 'pony', hair: '#3b2a20', top: '#8a63d2', m: 'joy' }))) + hot('boy', '男孩', T(280, 266, .75, kid({ hs: 'curly', hair: '#3b2a20', top: '#5cc35a', m: 'joy' }))) + heart(200, 110) },
      { en: ['In the morning, the storm is over.', 'Ava smiles.', '“Being prepared kept us safe!”'], zh: ['到了早上，暴風雨過去了。', '艾娃笑了。', '「事先準備好，讓我們很安全！」'],
        art: () => meadow() + hot('rainbow', '彩虹', rainbow(200, 200, 140)) + house(320, 214, 1.2, '#ffe1b8', '#3f5fa8') + hot('Mom', '媽媽', T(200, 266, .95, kid({ adult: 1, hs: 'bun', hair: '#2b1d16', top: '#3aa8f0', skirt: '#33465a', m: 'joy' }))) + hot('girl', '女孩', T(120, 266, .9, kid({ hs: 'pony', hair: '#3b2a20', top: '#8a63d2', m: 'joy', arm: 'cheer' }), { c: 'bob' })) + hot('boy', '男孩', T(260, 266, .8, kid({ hs: 'curly', hair: '#3b2a20', top: '#5cc35a', m: 'joy', arm: 'wave' }), { c: 'bob', d: .4 })) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the flashlight.', z: '哪一個是 flashlight？', say: 'flashlight', opts: [['flashlight', () => T(70, 70, 1.5, flashlight(0, false)), true], ['lightning', () => bolt(60, 70, 1.2)], ['supplies', () => supplies(60, 120, .75)]] },
      { type: 'txt', q: 'What do scientists predict?', z: '科學家預測什麼？', opts: [['A big thunderstorm.', '一場大雷雨。', true], ['A hot, sunny day.', '一個炎熱的大晴天。'], ['A snowy morning.', '一個下雪的早上。']] },
      { type: 'txt', q: 'Where does the family seek shelter?', z: '一家人到哪裡避難？', opts: [['In the hallway, away from the windows.', '走廊，離窗戶遠遠的。', true], ['Outside in the garden.', '外面的花園。'], ['Next to a big window.', '大窗戶旁邊。']] }
    ]
  },
  {
    id: 'rosie', c: '#c2552b', age: '11 歲', unit: 'Our World 5 · Life Out There', zhT: '火星探測器蘿西',
    words: ['rover', 'mars', 'planet', 'launch', 'rocket', 'space', 'spacecraft', 'solar system', 'search for', 'data'],
    pages: [
      { en: ['Rosie the [Rover|rover]'], zh: ['火星探測器蘿西'],
        art: () => marsBg() + hot('rover', '探測器', T(200, 248, 1.6, rover('joy'), { c: 'bob' })) + hot('Earth', '地球', earth(330, 50, 14)) },
      { en: ['Rosie is a little [rover].', 'She is going to [Mars], the red [planet].'], zh: ['蘿西是一台小小的探測器。', '她要去火星，那顆紅色的星球。'],
        art: () => spaceBg() + hot('mars', '火星', planet(300, 120, 60, '#d46a3a')) + hot('rover', '探測器', T(120, 230, 1.4, rover('happy'), { c: 'bob' })) + '<path d="M180 180 Q220 140 236 140" stroke="#fff" stroke-width="3" stroke-dasharray="6 8" fill="none"/>' },
      { en: ['Three, two, one…', '[Launch|launch]!', 'A big [rocket] carries Rosie into [space].'], zh: ['三、二、一……', '發射！', '一枚大火箭把蘿西載上太空。'],
        art: () => skyBg({ hills: false }) + '<rect y="236" width="400" height="44" fill="#9aa3b3"/><path d="M150 236 V120 M150 140 H176 M150 190 H176" stroke="#6d7893" stroke-width="6"/>' + hot('rocket', '火箭', rocket(200, 150, 1.2)) + `<g class="rise">${cloud(150, 250, .9, '#eee', '')}${cloud(250, 252, 1, '#eee', '')}</g>` + T(268, 112, .8, `<text font-family="Fredoka" font-weight="700" font-size="38" fill="#ef3b2d">3, 2, 1</text>`) },
      { en: ['The [spacecraft] flies for months.', 'It passes other planets in our [solar system].'], zh: ['太空船飛了好幾個月。', '它經過太陽系裡的其他行星。'],
        art: () => spaceBg() + hot('solar system', '太陽系', sun(40, 140, 1.1) + '<g fill="none" stroke="#fff" opacity=".18" stroke-width="1.5"><circle cx="40" cy="140" r="90"/><circle cx="40" cy="140" r="150"/><circle cx="40" cy="140" r="230"/><circle cx="40" cy="140" r="330"/></g>' + earth(118, 186, 14) + planet(190, 60, 10, '#d46a3a') + planet(330, 200, 30, '#e3b98a', { ring: '#c9a27a' })) + hot('spacecraft', '太空船', rocket(260, 100, .5, { r: 60 })) },
      { en: ['At last, Rosie lands on [Mars].', 'It is cold, dusty, and very red.'], zh: ['終於，蘿西降落在火星上。', '那裡又冷、灰塵又多，而且好紅。'],
        art: () => marsBg() + hot('mars', '火星', '<rect x="0" y="150" width="400" height="130" fill="transparent"/>') + `<g class="drift"><circle cx="90" cy="236" r="14" fill="#e8a07a" opacity=".6"/><circle cx="110" cy="230" r="18" fill="#e8a07a" opacity=".5"/></g>` + hot('rover', '探測器', T(200, 246, 1.4, rover('happy'))) },
      { en: ['Rosie rolls over the rocks.', 'She will [search for] signs of water.'], zh: ['蘿西開過一顆顆石頭。', '她要尋找有水的跡象。'],
        art: () => marsBg() + hot('rover', '探測器', T(180, 244, 1.3, rover('happy', { arm: 1 }), { c: 'bob' })) + '<g transform="translate(320 120)"><circle r="40" fill="#fff" opacity=".9"/><path d="M-6 -16 C4 -4 8 2 8 8 A8 8 0 0 1 -8 8 C-8 2 -4 -4 -6 -16Z" fill="#3aa8f0"/><text y="30" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#272241">?</text></g>' },
      { en: ['She takes photos and sends [data] back to Earth.'], zh: ['她拍照，再把資料傳回地球。'],
        art: () => marsBg() + hot('rover', '探測器', T(120, 248, 1.2, rover('joy'))) + hot('Earth', '地球', earth(340, 50, 24)) + hot('data', '資料', `<g class="beat">${[0, 1, 2].map(i => `<path d="M${170 + i * 50} ${120 - i * 26} q14 -14 28 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${1 - i * .2}"/>`).join('')}</g><g transform="translate(240 160)"><rect x="-20" y="-14" width="40" height="28" rx="4" fill="#fff"/><text y="5" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="12" fill="#3f5fa8">0101</text></g>`) },
      { en: ['On Earth, scientists cheer.', '“Great job, Rosie!”', 'Maybe one day, astronauts will visit [Mars] too.'], zh: ['在地球上，科學家們歡呼。', '「做得好，蘿西！」', '也許有一天，太空人也會去火星。'],
        art: () => roomBg({ wall: '#dfe6f2', floor: '#9aa3b3', win: false }) + hot('screen', '螢幕', screen(200, 90, 1.5, `${marsBg().replace('<rect width="400"', '<rect width="88"')}<g transform="translate(44 44) scale(.3)">${rover('joy')}</g>`)) + hot('scientist', '科學家', T(90, 266, .95, kid({ adult: 1, hs: 'curly', hair: '#2b1d16', skin: '#a86b43', top: '#fff', coat: '#fff', m: 'joy', arm: 'cheer', glasses: 1 }))) + hot('scientist', '科學家', T(310, 266, .95, kid({ adult: 1, hs: 'pony', hair: '#6b3b1f', top: '#3aa8f0', coat: '#fff', m: 'joy', arm: 'cheer' }))) + T(200, 266, .8, kid({ hs: 'bob', hair: '#2b1d16', top: '#ef5a3c', m: 'joy', arm: 'up' })) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the rover.', z: '哪一個是 rover？', say: 'rover', opts: [['rover', () => T(60, 120, .9, rover('happy')), true], ['rocket', () => rocket(60, 70, .55, { fire: false })], ['planet', () => planet(60, 70, 36, '#e3b98a', { ring: '#c9a27a' })]] },
      { type: 'txt', q: 'Mars is called the ___ planet.', z: '火星被叫做什麼顏色的星球？', opts: [['red', '紅色的', true], ['blue', '藍色的'], ['green', '綠色的']] },
      { type: 'txt', q: 'What does Rosie search for?', z: '蘿西在尋找什麼？', opts: [['Signs of water.', '有水的跡象。', true], ['A big rocket.', '一枚大火箭。'], ['Her friends.', '她的朋友。']] }
    ]
  }
);
