/* 11 歲・知識小達人：每天一本新書（day = 第幾天開放）。單字來自單字樂園 Our World 5，句子寫得比較簡單。畫圖工具在 kit.js、kit2.js */
(() => {
  const jay = (m = 'happy', o = {}) => kid({ hs: 'spiky', hair: '#2a1d16', top: '#3aa8f0', bot: '#33465a', skin: '#e9b48a', m, ...o });
  const nina = (m = 'happy', o = {}) => kid({ hs: 'bob', hair: '#3b2a20', top: '#ffb43a', skirt: '#5cc35a', m, ...o });
  const grandpa = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bald', hair: '#c9ccd6', top: '#8a63d2', bot: '#33465a', glasses: 1, beard: 1, m, ...o });
  const night = () => spaceBg() + `<path d="M0 230 Q120 200 220 222 T400 214 V280 H0Z" fill="#2c3d63"/>`;

  (window.STORIES = window.STORIES || []).push(
    {
      id: 'band11', day: 1, c: '#8a63d2', age: '11 歲', unit: 'Our World 5 · Unit 3 Music in Our World', zhT: '樂團少了一個鼓手',
      words: ['band', 'guitar', 'flute', 'saxophone', 'drum', 'practice', 'rhythm', 'perform', 'concert'],
      pages: [
        { en: ['The Band Needs a Drummer'], zh: ['樂團少了一個鼓手'],
          art: () => curtainStage() + hot('drum', '鼓', drumS(200, 250, 2)) + note(120, 100) + note(290, 80, .9, '#ffd23f', .3) + tx(200, 150, '?', { s: 40, c: '#fff' }) },
        { en: ['Jay is in the school [band].', 'Nina plays the [guitar]. Leo plays the [flute].'], zh: ['傑在學校的樂團裡。', '妮娜彈吉他，里歐吹長笛。'],
          art: () => schoolBg() + hot('nina', '妮娜', T(110, 262, 1, nina('joy', { arm: 'hold', item: guitar(-20, .7) }))) + hot('flute', '長笛', T(220, 262, 1, kid({ hs: 'short', top: '#5cc35a', m: 'sing', arm: 'hold' }) + flute(10, -96, .9, -10))) + hot('jay', '傑', T(320, 262, 1, jay('happy', { arm: 'hold', item: sax(10, .6) }))) },
        { en: ['Jay plays the [saxophone].', 'But today the drummer is sick.'], zh: ['傑吹薩克斯風。', '可是今天鼓手生病了。'],
          art: () => schoolBg() + hot('saxophone', '薩克斯風', T(140, 262, 1.2, jay('worried', { arm: 'hold', item: sax(10, .7) }))) + hot('drum', '鼓', drumS(290, 262, 1.6)) + tx(290, 160, '?', { s: 34, c: '#8a63d2' }) },
        { en: ['The [concert] is on Friday.', '“Who can play the [drum]?” asks Ms. Lin.'], zh: ['音樂會在星期五。', '「誰會打鼓？」林老師問。'],
          art: () => schoolBg() + hot('poster', '海報', `<g transform="translate(300 90)"><rect x="-50" y="-40" width="100" height="80" rx="4" fill="#fff" stroke="#e3dccd" stroke-width="2"/>${tx(0, -12, 'CONCERT', { s: 14, c: '#8a63d2' })}${tx(0, 10, 'Friday', { s: 13 })}${note(-24, 32, .6)}${note(24, 30, .6, '#ef5a3c')}</g>`) + hot('teacher', '老師', T(150, 262, 1.05, kid({ adult: 1, hs: 'bun', hair: '#2a1d16', top: '#ef5a3c', skirt: '#33465a', m: 'worried', arm: 'point' }))) },
        { en: ['Jay wants to help.', 'He begins to [practice] every day.'], zh: ['傑想幫忙。', '他開始每天練習。'],
          art: () => roomBg({ wall: '#efe6ff', win: 'night', winX: 270 }) + hot('drum', '鼓', drumS(200, 262, 1.5)) + hot('jay', '傑', T(130, 262, 1.05, jay('happy', { arm: 'up' }))) + note(250, 120) + note(300, 150, .8, '#ef5a3c', .3) },
        { en: ['It is hard. Jay can’t keep the [rhythm].', 'Boom, boom… oops!'], zh: ['好難喔，傑跟不上節奏。', '咚、咚……糟糕！'],
          art: () => roomBg({ wall: '#efe6ff', win: 'night', winX: 270 }) + drumS(200, 262, 1.5) + hot('jay', '傑', T(130, 262, 1.05, jay('worried', { arm: 'up' }))) + bang(260, 110, .9, 'oops') },
        { en: ['Nina helps him. “Count with me: one, two, three, four!”', 'Now Jay can keep the [rhythm].'], zh: ['妮娜幫他：「跟我一起數：一、二、三、四！」', '現在傑跟得上節奏了。'],
          art: () => roomBg({ wall: '#efe6ff', win: 'day', winX: 270 }) + drumS(200, 262, 1.5) + hot('jay', '傑', T(130, 262, 1.05, jay('joy', { arm: 'up' }))) + hot('nina', '妮娜', T(300, 262, 1, nina('joy', { arm: 'wave' }))) + say(290, 90, '1, 2, 3, 4!', { tail: 10 }) },
        { en: ['On Friday, the [band] [perform]s at the [concert].', 'Everyone claps. Jay is so proud!'], zh: ['星期五，樂團在音樂會上表演。', '大家都在拍手，傑好驕傲！'],
          art: () => curtainStage() + hot('drum', '鼓', drumS(200, 250, 1.4)) + hot('jay', '傑', T(200, 226, .9, jay('joy', { arm: 'cheer' }))) + T(90, 262, .9, nina('joy', { arm: 'hold', item: guitar(-20, .7) })) + T(320, 262, .9, kid({ hs: 'short', top: '#5cc35a', m: 'joy', arm: 'cheer' })) + note(140, 80) + note(270, 70, .9, '#ffd23f', .3) + sparkle(200, 60, .9) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the saxophone.', z: '哪一個是 saxophone？', say: 'saxophone', opts: [['saxophone', () => `<g transform="translate(60 70)">${sax(0, .9)}</g>`, true], ['guitar', () => `<g transform="translate(60 80)">${guitar(0, .9)}</g>`], ['flute', () => flute(60, 70, 1.2, -30)]] },
        { type: 'txt', q: 'Why does the band need a drummer?', z: '樂團為什麼需要鼓手？', opts: [['The drummer is sick.', '鼓手生病了。', true], ['The drum is broken.', '鼓壞掉了。'], ['Jay is sick.', '傑生病了。']] },
        { type: 'txt', q: 'How does Nina help Jay?', z: '妮娜怎麼幫傑？', opts: [['She counts with him.', '她和他一起數拍子。', true], ['She plays the drum.', '她幫他打鼓。'], ['She sings a song.', '她唱一首歌。']] }
      ]
    },
    {
      id: 'trap11', day: 2, c: '#4f9e3a', age: '11 歲', unit: 'Our World 5 · Unit 6 Amazing Plants!', zhT: '會吃蟲的捕蠅草',
      words: ['venus flytrap', 'leaf', 'attract', 'fly', 'trap', 'digest', 'nutrient', 'root', 'stem'],
      pages: [
        { en: ['A Plant That Eats Bugs'], zh: ['會吃蟲的捕蠅草'],
          art: () => roomBg({ wall: '#eaf7e4', winX: 230 }) + table(200, 262, 1.4) + hot('venus flytrap', '捕蠅草', flytrap(200, 200, 1.3)) + fly(290, 100, 1.3) },
        { en: ['Nina has a new plant.', 'It is a [Venus flytrap|venus flytrap].'], zh: ['妮娜有一盆新植物。', '它是捕蠅草。'],
          art: () => roomBg({ wall: '#eaf7e4', winX: 230 }) + table(260, 262, 1.2) + hot('venus flytrap', '捕蠅草', flytrap(260, 200, 1.2)) + hot('nina', '妮娜', T(110, 262, 1.1, nina('joy', { arm: 'point' }))) },
        { en: ['Each [leaf] looks like a mouth.', 'It has red color and a sweet smell.'], zh: ['每一片葉子都像一張嘴巴。', '它是紅色的，還有甜甜的味道。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#8fd16a"/>` + hot('leaf', '葉子', flytrap(200, 360, 2.8)) + `<path d="M260 120 q10 -14 0 -28 m12 30 q10 -14 0 -28" stroke="#ff8fb1" stroke-width="3" fill="none" opacity=".8"/>` },
        { en: ['The red color and the smell [attract] insects.', 'Here comes a [fly]!'], zh: ['紅色和味道會吸引昆蟲。', '一隻蒼蠅飛來了！'],
          art: () => roomBg({ wall: '#eaf7e4', winX: 40 }) + table(220, 262, 1.4) + flytrap(220, 200, 1.3) + hot('fly', '蒼蠅', fly(320, 90, 1.6)) + `<path d="M310 104 Q270 140 236 120" stroke="#8a7f9e" stroke-width="2" stroke-dasharray="4 6" fill="none"/>` },
        { en: ['The fly lands on the leaf.', 'Snap! The [trap] shuts.'], zh: ['蒼蠅停在葉子上。', '啪！陷阱合起來了。'],
          art: () => roomBg({ wall: '#eaf7e4', winX: 40 }) + table(220, 262, 1.4) + hot('trap', '陷阱', flytrap(220, 200, 1.3, true)) + bang(300, 80, .9, 'SNAP') + hot('nina', '妮娜', T(90, 262, 1, nina('surprised'))) },
        { en: ['The plant will [digest] the fly.', 'The fly gives the plant [nutrient|nutrient]s.'], zh: ['植物會把蒼蠅消化掉。', '蒼蠅給植物養分。'],
          art: () => roomBg({ wall: '#eaf7e4', win: false }) + hot('venus flytrap', '捕蠅草', flytrap(140, 240, 2.4, true)) + notepad(300, 140, 1.4, 4) + tx(300, 116, 'fly', { s: 12 }) + tx(300, 138, '↓', { s: 16 }) + tx(300, 160, 'food!', { s: 12, c: '#4f9e3a' }) },
        { en: ['Why does it eat bugs?', 'Its home has poor soil. The [root|root]s can’t get much food.'], zh: ['它為什麼要吃蟲？', '它的家鄉土壤不好，根拿不到多少養分。'],
          art: () => skyBg() + `<rect y="150" width="400" height="130" fill="#8a5a34"/><path d="M0 150 H400" stroke="#6b4426" stroke-width="5"/>` + hot('stem', '莖', `<path d="M200 150 V70" stroke="#4f9e3a" stroke-width="7"/>`) + `<path d="M200 70 q-30 -18 -40 6 q20 6 40 -6z M200 70 q30 -18 40 6 q-20 6 -40 -6z" fill="#5cbf4a"/>` + hot('root', '根', `<path d="M200 150 q-30 30 -50 60 M200 150 q10 40 0 80 M200 150 q30 26 56 46" stroke="#e8c49a" stroke-width="5" fill="none" stroke-linecap="round"/>`) + tx(310, 230, 'poor soil', { s: 14, c: '#fff' }) },
        { en: ['Nina gives it water every day.', '“Grow big, my hungry plant!”'], zh: ['妮娜每天幫它澆水。', '「長大吧，我愛吃東西的植物！」'],
          art: () => roomBg({ wall: '#eaf7e4', winX: 230 }) + table(260, 262, 1.2) + flytrap(260, 200, 1.2) + hot('nina', '妮娜', T(130, 262, 1.1, nina('joy', { arm: 'hold' }))) + drop(200, 160, 1.4) + drop(214, 176, 1.2) + heart(200, 80) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the Venus flytrap.', z: '哪一個是 Venus flytrap？', say: 'venus flytrap', opts: [['Venus flytrap', () => flytrap(60, 120, 1.2), true], ['fly', () => fly(60, 70, 2.4)], ['plant', () => potPlant(60, 120, 1.2)]] },
        { type: 'txt', q: 'What attracts the insects?', z: '什麼會吸引昆蟲？', opts: [['the red color and the smell', '紅色和味道', true], ['the water', '水'], ['the roots', '根']] },
        { type: 'txt', q: 'Why does the plant eat bugs?', z: '這種植物為什麼吃蟲？', opts: [['Its soil is poor.', '它的土壤不好。', true], ['It has no leaves.', '它沒有葉子。'], ['It is angry.', '它在生氣。']] }
      ]
    },
    {
      id: 'robot11', day: 3, c: '#2e8b8f', age: '11 歲', unit: 'Our World 5 · Unit 8 Reduce, Reuse, Recycle', zhT: '用垃圾做機器人',
      words: ['trash', 'junk', 'reuse', 'cardboard', 'container', 'metal', 'glass', 'recycle', 'reduce'],
      pages: [
        { en: ['The Junk Robot'], zh: ['用垃圾做機器人'],
          art: () => meadow() + hot('robot', '機器人', boxRobot(200, 262, 1.6, 'joy')) + sparkle(130, 80, .8) + sparkle(280, 70, .7, '#7cf0c8', .3) },
        { en: ['Jay looks at the [trash] at home.', 'There is a lot of [junk]!'], zh: ['傑看看家裡的垃圾。', '好多廢物喔！'],
          art: () => kitchenBg() + hot('junk', '廢物', junk(260, 262, 1.6)) + can(330, 262, 1.2) + bottle(190, 262, 1) + hot('jay', '傑', T(100, 262, 1.1, jay('surprised'))) },
        { en: ['“Let’s [reuse] it,” says Grandpa.', '“We can make a robot!”'], zh: ['「我們來重複利用吧。」爺爺說。', '「我們可以做一個機器人！」'],
          art: () => kitchenBg() + hot('grandpa', '爺爺', T(140, 262, 1.05, grandpa('joy', { arm: 'point' }))) + hot('jay', '傑', T(280, 262, 1, jay('joy'))) + say(220, 70, 'Let’s make a robot!', { tail: -40 }) },
        { en: ['They use a [cardboard] box for the body.', 'A plastic [container] is the head.'], zh: ['他們用紙箱做身體。', '一個塑膠容器當頭。'],
          art: () => roomBg({ wall: '#e3f5f2', win: false }) + hot('cardboard', '紙箱', `<g transform="translate(160 250)"><rect x="-40" y="-60" width="80" height="60" fill="#c9a06b"/><path d="M-40 -60 l-14 -16 H40 l14 16" fill="#d9b07a"/><path d="M-40 -30 H40" stroke="#a8804a" stroke-width="2"/></g>`) + hot('container', '容器', `<g transform="translate(270 200)"><rect x="-26" y="-22" width="52" height="40" rx="8" fill="#7fd3f0" opacity=".8"/><rect x="-30" y="-28" width="60" height="10" rx="4" fill="#3aa8f0"/></g>`) + T(70, 262, .9, jay('happy', { arm: 'point' })) },
        { en: ['The arms are [metal] cans.', 'The eyes are [glass] bottle caps.'], zh: ['手臂是金屬罐子。', '眼睛是玻璃瓶的瓶蓋。'],
          art: () => roomBg({ wall: '#e3f5f2', win: false }) + hot('metal', '金屬罐', can(140, 240, 2, '#9fa4b5') + can(190, 240, 2, '#9fa4b5')) + hot('glass', '玻璃瓶', bottle(280, 250, 2, '#8fe0b0')) + `<circle cx="330" cy="240" r="9" fill="#ffd23f" stroke="#e9a800" stroke-width="2"/><circle cx="356" cy="240" r="9" fill="#ffd23f" stroke="#e9a800" stroke-width="2"/>` },
        { en: ['Beep, beep! The robot is done.', 'Jay calls it Bolt.'], zh: ['嗶嗶！機器人做好了。', '傑叫它波特。'],
          art: () => roomBg({ wall: '#e3f5f2', win: false }) + hot('robot', '機器人', boxRobot(200, 262, 1.5, 'joy')) + hot('jay', '傑', T(80, 262, 1, jay('joy', { arm: 'cheer' }))) + T(330, 262, 1, grandpa('joy')) + tx(270, 90, 'Beep!', { s: 18, c: '#2e8b8f' }) },
        { en: ['Some trash can’t be a robot.', 'Jay puts it in the bins to [recycle] it.'], zh: ['有些垃圾不能做成機器人。', '傑把它們放進回收桶回收。'],
          art: () => outside('sun') + hot('recycle', '回收', recycleBin(170, 262, 1.3, '#3aa8f0', 'PAPER') + recycleBin(250, 262, 1.3, '#5cc35a', 'GLASS') + recycleBin(330, 262, 1.3, '#ffb43a', 'CANS')) + hot('jay', '傑', T(80, 262, 1, jay('happy', { arm: 'hold', item: bottle(0, 10, .8) }))) },
        { en: ['“We can [reduce] our trash,” says Jay.', 'Bolt says, “Beep! Good job!”'], zh: ['「我們可以減少垃圾。」傑說。', '波特說：「嗶！做得好！」'],
          art: () => meadow() + hot('robot', '機器人', boxRobot(260, 262, 1.3, 'joy')) + hot('jay', '傑', T(140, 262, 1.1, jay('joy', { arm: 'wave' }))) + heart(200, 80) + say(310, 90, 'Good job!', { tail: -20 }) }
      ],
      quiz: [
        { type: 'pic', q: 'Which one is metal?', z: '哪一個是金屬做的？', opts: [['a can', () => can(60, 110, 2.6, '#9fa4b5'), true], ['a box', () => `<g transform="translate(60 110)"><rect x="-40" y="-60" width="80" height="60" fill="#c9a06b"/><path d="M-40 -60 l-14 -16 H40 l14 16" fill="#d9b07a"/></g>`], ['a bottle', () => bottle(60, 120, 2.2, '#8fe0b0')]] },
        { type: 'txt', q: 'What is the robot’s body?', z: '機器人的身體是什麼？', opts: [['a cardboard box', '一個紙箱', true], ['a glass bottle', '一個玻璃瓶'], ['a metal can', '一個金屬罐']] },
        { type: 'txt', q: 'What does Jay do with the other trash?', z: '傑怎麼處理其他垃圾？', opts: [['He recycles it.', '他把它回收。', true], ['He eats it.', '他把它吃掉。'], ['He throws it in the river.', '他把它丟進河裡。']] }
      ]
    },
    {
      id: 'camp11', day: 4, c: '#ef8a3a', age: '11 歲', unit: 'Our World 5 · Unit 9 Cool Vacations', zhT: '和爺爺去露營',
      words: ['camping', 'tent', 'put on sunscreen', 'hike', 'trail', 'rope', 'bridge', 'wildlife', 'take pictures of'],
      pages: [
        { en: ['[Camping|camping] with Grandpa'], zh: ['和爺爺去露營'],
          art: () => campBg() + hot('tent', '帳篷', tent(220, 240, 1.2)) + hot('grandpa', '爺爺', T(110, 262, 1, grandpa('joy', { hat: strawHat }))) + T(330, 262, .9, nina('joy', { arm: 'wave' })) },
        { en: ['Nina and Grandpa go [camping] in the mountains.', 'First, they put up a [tent].'], zh: ['妮娜和爺爺去山上露營。', '首先，他們搭起帳篷。'],
          art: () => campBg() + hot('tent', '帳篷', tent(200, 250, 1.3)) + hot('nina', '妮娜', T(90, 262, 1, nina('happy', { arm: 'up' }))) + hot('grandpa', '爺爺', T(320, 262, 1, grandpa('happy', { arm: 'point' }))) },
        { en: ['The sun is strong.', 'They [put on sunscreen].'], zh: ['太陽很大。', '他們擦上防曬乳。'],
          art: () => campBg() + `<circle cx="340" cy="48" r="44" fill="#ffd23f" opacity=".3"/>` + hot('sunscreen', '防曬乳', `<g transform="translate(200 150) rotate(-14)"><rect x="-12" y="-30" width="24" height="44" rx="6" fill="#ffb43a"/><rect x="-8" y="-38" width="16" height="10" rx="2" fill="#fff"/>${tx(0, -2, 'SPF', { s: 8, c: '#fff' })}</g>`) + hot('nina', '妮娜', T(120, 262, 1.05, nina('happy', { arm: 'hold' }))) + hot('grandpa', '爺爺', T(290, 262, 1, grandpa('happy', { hat: strawHat }))) },
        { en: ['They [hike] on a [trail].', 'It goes up, up, up!'], zh: ['他們沿著步道健行。', '步道一直往上爬！'],
          art: () => campBg() + `<path d="M0 270 Q120 250 200 210 T400 140" stroke="#e8d3a8" stroke-width="26" fill="none"/>` + pine(80, 200, .9) + pine(330, 214, 1) + hot('nina', '妮娜', T(200, 226, .85, nina('happy', { backpack: '#ef5a3c' }))) + hot('grandpa', '爺爺', T(120, 254, .9, grandpa('happy', { hat: strawHat, backpack: '#3aa8f0' }))) },
        { en: ['They see a [rope] [bridge].', 'Nina is a little scared.'], zh: ['他們看到一座繩索吊橋。', '妮娜有一點害怕。'],
          art: () => campBg() + `<rect x="120" y="190" width="160" height="90" fill="#3aa8f0"/>` + hot('bridge', '吊橋', ropeBridge(110, 196, 180)) + hot('nina', '妮娜', T(80, 212, .85, nina('scared'))) + T(330, 212, .85, grandpa('happy', { hat: strawHat, arm: 'wave' })) },
        { en: ['Grandpa holds her hand.', 'Step by step, they go across.'], zh: ['爺爺牽著她的手。', '他們一步一步走過去。'],
          art: () => campBg() + `<rect x="120" y="190" width="160" height="90" fill="#3aa8f0"/>` + ropeBridge(110, 196, 180) + hot('nina', '妮娜', T(180, 214, .8, nina('worried', { arm: 'hold' }))) + hot('grandpa', '爺爺', T(230, 216, .8, grandpa('happy', { hat: strawHat }))) },
        { en: ['On the other side, they see [wildlife].', 'A deer and a bird!'], zh: ['在對面，他們看到野生動物。', '一隻鹿和一隻鳥！'],
          art: () => campBg() + hot('deer', '鹿', `<g transform="translate(260 250)"><ellipse cx="0" cy="-40" rx="34" ry="18" fill="#c08a4a"/><rect x="-26" y="-30" width="7" height="30" fill="#a8693a"/><rect x="18" y="-30" width="7" height="30" fill="#a8693a"/><path d="M26 -50 L44 -84" stroke="#c08a4a" stroke-width="12" stroke-linecap="round"/><ellipse cx="50" cy="-88" rx="14" ry="10" fill="#c08a4a"/><path d="M44 -96 l-6 -14 m6 14 l8 -16" stroke="#7a4a25" stroke-width="3"/><circle cx="54" cy="-90" r="2" fill="${K}"/>${[-18, -6, 6].map(x => `<circle cx="${x}" cy="-46" r="3" fill="#fff" opacity=".8"/>`).join('')}</g>`) + hot('bird', '鳥', bird(150, 90, 1.4, '#ef5a3c')) + hot('wildlife', '野生動物', '<rect x="100" y="60" width="240" height="200" fill="transparent"/>') + T(70, 262, .8, nina('surprised')) },
        { en: ['Nina wants to [take pictures of] them.', 'Click! What a great day!'], zh: ['妮娜想幫牠們拍照。', '喀嚓！真是美好的一天！'],
          art: () => campBg({ night: true }) + campfire(200, 262, 1.2) + tent(320, 250, .9) + hot('camera', '相機', T(110, 262, 1.05, nina('joy', { arm: 'hold', item: camera(-10) }))) + T(260, 262, .9, grandpa('joy')) + flashPop(140, 130) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the tent.', z: '哪一個是 tent？', say: 'tent', opts: [['tent', () => tent(60, 110, .7), true], ['bridge', () => ropeBridge(10, 70, 100)], ['campfire', () => campfire(60, 110, 1)]] },
        { type: 'txt', q: 'Why do they put on sunscreen?', z: '他們為什麼擦防曬乳？', opts: [['The sun is strong.', '太陽很大。', true], ['It is raining.', '在下雨。'], ['It is night.', '是晚上了。']] },
        { type: 'txt', q: 'What wildlife do they see?', z: '他們看到什麼野生動物？', opts: [['a deer and a bird', '一隻鹿和一隻鳥', true], ['a lion and a tiger', '一隻獅子和一隻老虎'], ['a fish and a whale', '一條魚和一隻鯨魚']] }
      ]
    },
    {
      id: 'boat11', day: 5, c: '#ef3b2d', age: '11 歲', unit: 'Our World 5 · Unit 5 Art Lost and Found', zhT: '一起划龍舟',
      words: ['dragon boat', 'tradition', 'racer', 'cooperate', 'culture', 'share', 'community'],
      pages: [
        { en: ['Row the [Dragon Boat|dragon boat]!'], zh: ['一起划龍舟'],
          art: () => riverBg() + hot('dragon boat', '龍舟', T(200, 206, .9, dragonBoat(0, 0, 1, 5), { c: 'bob' })) + sparkle(300, 60, .8) },
        { en: ['Every year, Jay’s town has a [dragon boat] race.', 'It is an old [tradition].'], zh: ['每年，傑住的小鎮都有龍舟比賽。', '這是一個古老的傳統。'],
          art: () => riverBg() + dragonBoat(150, 200, .7, 5) + dragonBoat(290, 230, .7, 5, { c: '#3aa8f0', shirt: '#fff' }) + hot('flag', '旗子', flagS(60, 150, 1.2)) },
        { en: ['This year Jay is a [racer].', 'He is on the red team.'], zh: ['今年傑是選手。', '他在紅隊。'],
          art: () => riverBg({ hills: 1 }) + `<rect y="150" width="400" height="20" fill="#c9a06b"/>` + hot('racer', '選手', T(200, 160, 1.1, jay('joy', { top: '#ef3b2d', arm: 'cheer' }))) + T(110, 160, .9, kid({ hs: 'pony', top: '#ef3b2d', m: 'joy' })) + T(290, 160, .9, kid({ hs: 'curly', skin: '#b8794a', top: '#ef3b2d', m: 'joy' })) },
        { en: ['At first, the team can’t row well.', 'Everyone rows at a different time.'], zh: ['一開始，隊伍划得不好。', '每個人划槳的時間都不一樣。'],
          art: () => riverBg() + hot('dragon boat', '龍舟', T(200, 210, 1, dragonBoat(0, 0, 1, 5, { m: 'worried' }), { c: 'shake' })) + bang(310, 90, .8, '?!') },
        { en: ['The drummer says, “We must [cooperate]!”', '“Row with the drum. Boom, boom, boom!”'], zh: ['鼓手說：「我們要合作！」', '「跟著鼓聲划。咚、咚、咚！」'],
          art: () => riverBg() + dragonBoat(220, 220, 1, 5) + hot('drum', '鼓', drumS(110, 190, 1)) + say(120, 100, 'Boom, boom!', { tail: 0 }) },
        { en: ['Now they row together.', 'The boat is fast!'], zh: ['現在他們一起划。', '船好快！'],
          art: () => riverBg() + hot('dragon boat', '龍舟', T(220, 212, 1, dragonBoat(0, 0, 1, 5), { c: 'drift' })) + wind(20, 130) + wind(30, 180) },
        { en: ['The red team wins!', 'People cheer. They eat rice dumplings and [share] them.'], zh: ['紅隊贏了！', '大家歡呼，一起吃粽子、分享粽子。'],
          art: () => outside('sun') + hot('dumplings', '粽子', `<g transform="translate(200 220)">${[-30, 0, 30].map(x => `<path d="M${x - 16} 10 L${x} -18 L${x + 16} 10Z" fill="#5cbf4a" stroke="#3e9b47" stroke-width="2"/><path d="M${x - 10} 0 H${x + 10}" stroke="#c9a06b" stroke-width="2"/>`).join('')}</g>`) + T(90, 262, 1, jay('joy', { top: '#ef3b2d', arm: 'cheer' })) + T(320, 262, 1, grandpa('joy')) + trophy(200, 150, 1) },
        { en: ['The race brings the [community] together.', 'Jay loves his [culture]!'], zh: ['比賽讓整個社區團結在一起。', '傑很愛自己的文化！'],
          art: () => riverBg() + dragonBoat(200, 214, .8, 5) + `<rect y="150" width="400" height="20" fill="#c9a06b"/>` + [60, 120, 280, 340].map((x, i) => T(x, 160, .7, kid({ hs: ['short', 'pony', 'bun', 'curly'][i], top: ['#ffb43a', '#5cc35a', '#8a63d2', '#3aa8f0'][i], adult: i === 2, m: 'joy', arm: 'cheer' }))).join('') + hot('jay', '傑', T(200, 160, .9, jay('joy', { top: '#ef3b2d', arm: 'wave' }))) + heart(200, 40) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the dragon boat.', z: '哪一個是 dragon boat？', say: 'dragon boat', opts: [['dragon boat', () => dragonBoat(60, 90, .4, 3), true], ['ship', () => ship(60, 100, .7)], ['drum', () => drumS(60, 100, 1.4)]] },
        { type: 'txt', q: 'Why can’t the team row well at first?', z: '一開始隊伍為什麼划不好？', opts: [['They row at different times.', '他們划的時間不一樣。', true], ['The boat is too small.', '船太小了。'], ['The river is dry.', '河水乾了。']] },
        { type: 'txt', q: 'What helps them row together?', z: '什麼幫他們一起划？', opts: [['the drum', '鼓聲', true], ['the rain', '雨'], ['a camera', '相機']] }
      ]
    },
    {
      id: 'stripe11', day: 6, c: '#e9a800', age: '11 歲', unit: 'Our World 5 · Unit 2 Copycat Animals', zhT: '穿條紋衣的小蒼蠅',
      words: ['insect', 'stripe', 'wasp', 'predator', 'trick', 'copy', 'avoid', 'hide'],
      pages: [
        { en: ['The Fly in Stripes'], zh: ['穿條紋衣的小蒼蠅'],
          art: () => meadow() + hot('fly', '條紋蒼蠅', wasp(200, 140, 2.4, { fly: 1 })) + flower(120, 214, '#ffcf3f') + flower(290, 214, '#ff8fb1') },
        { en: ['Hover is a little [insect].', 'She is a fly, but she has yellow and black [stripe|stripe]s.'], zh: ['小飛是一隻小昆蟲。', '她是一隻蒼蠅，可是身上有黃黑條紋。'],
          art: () => meadow() + hot('insect', '昆蟲', wasp(200, 130, 2, { fly: 1 })) + hot('stripe', '條紋', `<rect x="180" y="134" width="40" height="40" fill="transparent"/>`) + flower(80, 214) + flower(330, 214, '#b68cff') },
        { en: ['A [wasp] has stripes too.', 'It can sting!'], zh: ['黃蜂也有條紋。', '牠會螫人！'],
          art: () => meadow() + hot('wasp', '黃蜂', wasp(200, 130, 2)) + bang(270, 180, .8, '!') + flower(80, 214) },
        { en: ['A bird is a [predator].', 'It wants to eat Hover.'], zh: ['鳥是掠食者。', '牠想吃掉小飛。'],
          art: () => meadow() + tree(80, 220, 1.3) + hot('predator', '掠食者', bird(140, 110, 2, '#3aa8f0', 'angry')) + hot('fly', '條紋蒼蠅', wasp(300, 130, 1.2, { fly: 1 })) },
        { en: ['But the bird sees her stripes.', '“A wasp! It can sting me!”'], zh: ['可是鳥看到她的條紋。', '「是黃蜂！牠會螫我！」'],
          art: () => meadow() + bird(140, 110, 2, '#3aa8f0', 'scared') + wasp(300, 130, 1.2, { fly: 1 }) + say(150, 50, 'A wasp!', { tail: -10 }) },
        { en: ['The bird flies away.', 'It wants to [avoid] wasps.'], zh: ['鳥飛走了。', '牠想避開黃蜂。'],
          art: () => meadow() + bird(90, 70, 1.4, '#3aa8f0', 'scared') + wind(140, 90) + hot('fly', '條紋蒼蠅', wasp(280, 150, 1.4, { fly: 1 })) + sparkle(320, 110, .7) },
        { en: ['Hover’s stripes are a [trick].', 'She does not sting. She can only [copy] the wasp’s look.'], zh: ['小飛的條紋是個小把戲。', '她不會螫人，她只是模仿黃蜂的樣子。'],
          art: () => meadow() + hot('wasp', '黃蜂', wasp(130, 140, 1.6)) + hot('fly', '條紋蒼蠅', wasp(270, 140, 1.6, { fly: 1 })) + tx(200, 140, '=', { s: 34 }) + tx(200, 70, 'copy', { s: 18, c: '#e9a800' }) },
        { en: ['Some animals [hide]. Some animals trick.', 'Hover is safe in her stripes!'], zh: ['有些動物會躲起來，有些會用把戲。', '小飛穿著條紋，很安全！'],
          art: () => meadow() + flower(120, 214, '#ffcf3f') + flower(200, 214, '#ff8fb1') + flower(290, 214, '#b68cff') + hot('fly', '條紋蒼蠅', wasp(200, 120, 1.8, { fly: 1 })) + heart(260, 70) + sparkle(130, 80, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'Which one can sting?', z: '哪一個會螫人？', opts: [['the wasp', () => wasp(60, 70, 2.2), true], ['the fly', () => fly(60, 70, 2.4)], ['the bird', () => bird(60, 70, 2.4, '#3aa8f0')]] },
        { type: 'txt', q: 'Why does the bird fly away?', z: '鳥為什麼飛走？', opts: [['It thinks Hover is a wasp.', '牠以為小飛是黃蜂。', true], ['It is tired.', '牠累了。'], ['It sees a cat.', '牠看到一隻貓。']] },
        { type: 'txt', q: 'Can Hover sting?', z: '小飛會螫人嗎？', opts: [['No, she can’t.', '不，她不會。', true], ['Yes, she can.', '會，她會。'], ['Only at night.', '只有晚上會。']] }
      ]
    },
    {
      id: 'star11', day: 7, c: '#3b4f9a', age: '11 歲', unit: 'Our World 5 · Unit 4 Life Out There', zhT: '用望遠鏡看星星',
      words: ['telescope', 'space', 'planet', 'jupiter', 'orbit', 'comet', 'the milky way', 'galaxy'],
      pages: [
        { en: ['A Night with a [Telescope|telescope]'], zh: ['用望遠鏡看星星'],
          art: () => night() + hot('telescope', '望遠鏡', telescope(200, 250, 1.6, -30)) + jupiter(320, 70, 22) + comet(110, 60, .6) },
        { en: ['Jay has a new [telescope].', 'Tonight he wants to look at [space].'], zh: ['傑有一台新的望遠鏡。', '今晚他想看看太空。'],
          art: () => night() + hot('telescope', '望遠鏡', telescope(240, 250, 1.4, -30)) + hot('jay', '傑', T(120, 262, 1.1, jay('joy', { arm: 'point' }))) + hot('space', '太空', '<rect x="0" y="0" width="400" height="160" fill="transparent"/>') },
        { en: ['He sees a bright [planet].', 'It is [Jupiter|jupiter]!'], zh: ['他看到一顆很亮的行星。', '是木星！'],
          art: () => spaceBg() + `<circle cx="200" cy="140" r="110" fill="#000" opacity=".35"/>` + hot('jupiter', '木星', jupiter(200, 140, 70)) },
        { en: ['Jupiter is very big.', 'Many moons [orbit] it.'], zh: ['木星非常大。', '有很多衛星繞著它轉。'],
          art: () => spaceBg() + jupiter(200, 140, 60) + hot('orbit', '軌道', `<ellipse cx="200" cy="140" rx="150" ry="44" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 8" opacity=".7"/>`) + `<g class="spin-slow" style="transform-origin:200px 140px"><circle cx="350" cy="140" r="7" fill="#e8eef5"/></g>` + `<circle cx="62" cy="128" r="6" fill="#c9ccd6"/>` },
        { en: ['Look! A [comet]!', 'It has a long, bright tail.'], zh: ['看！一顆彗星！', '它有一條又長又亮的尾巴。'],
          art: () => night() + hot('comet', '彗星', comet(300, 80, 1.4)) + telescope(110, 250, 1.1, -20) + hot('jay', '傑', T(200, 262, 1, jay('surprised', { arm: 'point' }))) },
        { en: ['Grandpa says, “Now look up. That is [the Milky Way|the milky way].”'], zh: ['爺爺說：「現在往上看，那就是銀河。」'],
          art: () => spaceBg() + hot('the milky way', '銀河', milkyWay()) + `<path d="M0 230 Q120 200 220 222 T400 214 V280 H0Z" fill="#2c3d63"/>` + hot('grandpa', '爺爺', T(120, 262, 1, grandpa('happy', { arm: 'point' }))) + T(260, 262, .9, jay('joy')) },
        { en: ['The Milky Way is our [galaxy].', 'It has billions of stars.'], zh: ['銀河是我們的星系。', '它有好幾十億顆星星。'],
          art: () => spaceBg() + hot('galaxy', '星系', `<g transform="translate(200 140)" class="spin-slow"><ellipse rx="140" ry="40" fill="#bfa8ff" opacity=".25"/><ellipse rx="90" ry="26" fill="#d8c8ff" opacity=".35"/><ellipse rx="30" ry="14" fill="#fff4c2"/>${R2(40).map(i => `<circle cx="${((i * 37) % 260) - 130}" cy="${((i * 23) % 70) - 35}" r="1.4" fill="#fff"/>`).join('')}</g>`) + tx(270, 220, 'We are here!', { s: 13, c: '#fff' }) + `<path d="M250 206 L236 160" stroke="#fff" stroke-width="2"/>` },
        { en: ['Jay feels very small.', '“[Space|space] is so big. I want to see more!”'], zh: ['傑覺得自己好渺小。', '「太空好大，我想看更多！」'],
          art: () => night() + milkyWay() + telescope(270, 250, 1.3, -40) + hot('jay', '傑', T(150, 262, 1.1, jay('joy', { arm: 'cheer' }))) + comet(330, 50, .5) + sparkle(80, 70, .7, '#fff') }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the telescope.', z: '哪一個是 telescope？', say: 'telescope', opts: [['telescope', () => telescope(60, 120, .9, -30), true], ['camera', () => `<g transform="translate(60 70) scale(2)">${camera(0)}</g>`], ['comet', () => '<rect x="-10" y="0" width="140" height="140" fill="#141a3a"/>' + comet(100, 60, .7)]] },
        { type: 'txt', q: 'Which planet does Jay see?', z: '傑看到哪一顆行星？', opts: [['Jupiter', '木星', true], ['Mars', '火星'], ['Earth', '地球']] },
        { type: 'txt', q: 'What is the Milky Way?', z: '銀河是什麼？', opts: [['our galaxy', '我們的星系', true], ['a comet', '一顆彗星'], ['a moon', '一顆衛星']] }
      ]
    }
  );
})();
