/* 8 歲・單字勇士：每天一本新書（day = 第幾天開放）。單字都來自單字樂園的 Our World 2。畫圖工具在 kit.js、kit2.js */
(() => {
  const mia = (m = 'happy', o = {}) => kid({ hs: 'pony', hair: '#5a3a24', top: '#ff8fb1', skirt: '#8a63d2', m, ...o });
  const sam = (m = 'happy', o = {}) => kid({ hs: 'short', hair: '#2a1d16', top: '#3aa8f0', bot: '#33465a', skin: '#e9b48a', m, ...o });
  const msBee = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bun', hair: '#7a4a25', top: '#5cc35a', skirt: '#33465a', glasses: 1, m, ...o });
  const gif = (x, y, s, kids) => kids.map(([dx, k]) => T(x + dx, y, s, k)).join('');

  (window.STORIES = window.STORIES || []).push(
    {
      id: 'class8', day: 1, c: '#ef5a3c', age: '8 歲', unit: 'Our World 2 · Unit 1 Fun in Class', zhT: '給老師的生日卡',
      words: ['scissors', 'cutting', 'marker', 'drawing', 'coloring', 'erasing', 'glue', 'gluing', 'writing', 'notebook'],
      pages: [
        { en: ['A Card for Ms. Bee'], zh: ['給老師的生日卡'],
          art: () => classBg({ board: tx(160, 92, 'Happy Birthday!', { s: 20, c: '#fff' }) }) + hot('card', '卡片', card(200, 180, 1.1, heart(0, 0, 2.2), -6)) + hot('mia', '米亞', T(90, 262, 1, mia('joy'))) + hot('sam', '山姆', T(320, 262, 1, sam('joy', { arm: 'wave' }))) },
        { en: ['Today is Ms. Bee’s birthday.', 'Mia and Sam want to make a card for her.'], zh: ['今天是蜜蜂老師的生日。', '米亞和山姆想做一張卡片給她。'],
          art: () => classBg() + hot('teacher', '老師', T(160, 262, 1, msBee('happy'))) + desk(255, 262, 1.2, candleCake(0, 0, .8)) + hot('mia', '米亞', T(320, 262, .9, mia('happy'))) + T(380, 262, .9, sam('happy')) },
        { en: ['Sam is [cutting] red paper.', 'He uses [scissors].'], zh: ['山姆正在剪紅色的紙。', '他用剪刀。'],
          art: () => classBg() + desk(200, 262, 2, `<rect x="-24" y="-12" width="48" height="12" fill="#ef5a3c"/>`) + hot('scissors', '剪刀', scissors(226, 146, .9, -20)) + hot('sam', '山姆', T(130, 262, 1.1, sam('happy', { arm: 'hold' }))) + `<path d="M178 168 l8 10 l-12 4Z" fill="#ef5a3c"/>` },
        { en: ['Mia is [drawing] a cake.', 'She uses a [marker].'], zh: ['米亞正在畫一個蛋糕。', '她用馬克筆。'],
          art: () => classBg() + desk(200, 262, 2) + hot('card', '卡片', card(200, 148, 1.1, `<path d="M-20 14 H20 V-2 H-20Z M-2 -2 V-12" stroke="${K}" stroke-width="2.4" fill="none"/>`)) + hot('marker', '馬克筆', marker(236, 132, 1.3, '#272241', -40)) + hot('mia', '米亞', T(300, 262, 1.1, mia('happy'))) },
        { en: ['Now she is [coloring] the cake pink.', 'Oops! The cake is too big.'], zh: ['她現在正在把蛋糕塗成粉紅色。', '糟糕！蛋糕畫得太大了。'],
          art: () => classBg() + desk(200, 262, 2) + hot('card', '卡片', card(200, 148, 1.1, `<path d="M-34 24 H34 V-14 H-34Z" fill="#ff8fb1" stroke="${K}" stroke-width="2.4"/>`)) + crayon(250, 150, '#ff6fae', -40) + bang(260, 90, .8) + hot('mia', '米亞', T(320, 262, 1.1, mia('surprised'))) },
        { en: ['Mia is [erasing].', 'She draws a small cake.'], zh: ['米亞正在擦掉。', '她畫了一個小蛋糕。'],
          art: () => classBg() + desk(200, 262, 2) + hot('card', '卡片', card(200, 148, 1.1, `<path d="M-14 16 H14 V0 H-14Z" fill="#ff8fb1" stroke="${K}" stroke-width="2"/><path d="M0 0 V-8" stroke="#ef5a3c" stroke-width="3"/>`)) + hot('eraser', '橡皮擦', `<g transform="translate(250 160) rotate(-20)"><rect x="-14" y="-8" width="28" height="16" rx="3" fill="#ffb3c7"/><rect x="2" y="-8" width="12" height="16" rx="3" fill="#3aa8f0"/></g>`) + hot('mia', '米亞', T(320, 262, 1.1, mia('happy'))) },
        { en: ['Sam is [gluing] a red heart on the card.', 'He uses [glue].'], zh: ['山姆正在把紅色愛心黏在卡片上。', '他用膠水。'],
          art: () => classBg() + desk(200, 262, 2) + hot('card', '卡片', card(200, 148, 1.1, heart(-14, 2, 1.8) + `<path d="M6 16 H26 V2 H6Z" fill="#ff8fb1"/>`)) + hot('glue', '膠水', glueB(258, 156, 1)) + hot('sam', '山姆', T(110, 262, 1.1, sam('joy'))) },
        { en: ['Mia is [writing] “Happy Birthday!”', 'They hide the card in a [notebook].'], zh: ['米亞正在寫「生日快樂！」', '他們把卡片藏在筆記本裡。'],
          art: () => classBg() + desk(200, 262, 2) + hot('notebook', '筆記本', notebook(160, 150, 1.4, '#5cc35a')) + hot('card', '卡片', card(250, 140, .8, tx(0, 4, 'Happy Birthday!', { s: 9, f: 'Andika' }), 8)) + hot('mia', '米亞', T(320, 262, 1.1, mia('wink'))) },
        { en: ['“Surprise!”', 'Ms. Bee opens the card. She smiles.', '“Thank you, Mia and Sam!”'], zh: ['「驚喜！」', '蜜蜂老師打開卡片，她笑了。', '「謝謝你們，米亞和山姆！」'],
          art: () => classBg({ board: tx(160, 92, 'Happy Birthday!', { s: 20, c: '#fff' }) }) + hot('teacher', '老師', T(200, 262, 1, msBee('joy', { arm: 'hold', item: card(10, 0, .55, heart(0, 0, 2)) }))) + hot('mia', '米亞', T(90, 262, .95, mia('joy', { arm: 'cheer' }))) + hot('sam', '山姆', T(320, 262, .95, sam('joy', { arm: 'cheer' }))) + heart(200, 50) + sparkle(130, 60, .8) + sparkle(280, 70, .6, '#ff8fb1', .3) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the scissors.', z: '哪一個是 scissors？', say: 'scissors', opts: [['scissors', () => scissors(60, 70, 1.4, -20), true], ['marker', () => marker(60, 70, 1.4, '#3aa8f0', -40)], ['glue', () => glueB(60, 90, 1.4)]] },
        { type: 'txt', q: 'What is Mia drawing?', z: '米亞在畫什麼？', opts: [['a cake', '一個蛋糕', true], ['a dog', '一隻狗'], ['a notebook', '一本筆記本']] },
        { type: 'txt', q: 'Why is Mia erasing?', z: '米亞為什麼要擦掉？', opts: [['The cake is too big.', '蛋糕畫太大了。', true], ['The card is red.', '卡片是紅色的。'], ['Sam is cutting.', '山姆在剪紙。']] }
      ]
    },
    {
      id: 'sun8', day: 2, c: '#ffb43a', age: '8 歲', unit: 'Our World 2 · Unit 3 Fun in the Sun', zhT: '公園裡的小狗麥斯',
      words: ['ride a bike', 'skateboard', 'play soccer', 'running', 'jumping', 'bounce a ball', 'throw a ball', 'catch a ball', 'play tag'],
      pages: [
        { en: ['Max at the Park'], zh: ['公園裡的小狗麥斯'],
          art: () => meadow() + tree(60, 230, 1.2) + hot('dog', '小狗', T(200, 258, 1.4, dog('joy', { collar: 1 }), { c: 'bob' })) + hot('ball', '球', ball(270, 230, 1.3, 'soccer')) },
        { en: ['It is a sunny Saturday.', 'Mia and Sam go to the park with Max, their dog.'], zh: ['這是一個晴朗的星期六。', '米亞和山姆帶他們的狗麥斯去公園。'],
          art: () => meadow() + tree(340, 230, 1.1) + hot('mia', '米亞', T(110, 262, 1, mia('joy'))) + hot('sam', '山姆', T(180, 262, 1, sam('joy'))) + hot('dog', '小狗', T(260, 262, 1, dog('joy', { collar: 1 }))) },
        { en: ['Mia likes to [ride a bike].', 'Sam likes to [skateboard].'], zh: ['米亞喜歡騎腳踏車。', '山姆喜歡溜滑板。'],
          art: () => meadow() + `<path d="M0 250 Q200 236 400 250" stroke="#e8d3a8" stroke-width="22" fill="none"/>` + hot('bike', '腳踏車', bike(120, 258, 1, '#ff6fae', T(-4, -46, .8, mia('joy', { arm: 'hold' })))) + hot('skateboard', '滑板', skateboard(290, 262, 1.1, '#8a63d2', T(0, -14, .85, sam('joy', { arm: 'up' })))) + wind(40, 120) },
        { en: ['Then they [play soccer].', 'Max is [running] after the ball.'], zh: ['接著他們踢足球。', '麥斯追著球跑。'],
          art: () => meadow() + `<g transform="translate(330 214)"><path d="M-30 0 V-60 H30 V0" stroke="#fff" stroke-width="5" fill="none"/></g>` + hot('ball', '足球', T(220, 238, 1.1, ball(0, 0, 1, 'soccer'), { c: 'spin' })) + hot('sam', '山姆', T(130, 262, 1, sam('joy', { arm: 'up' }))) + hot('dog', '小狗', T(270, 262, .9, dog('joy', { collar: 1 }))) + hot('mia', '米亞', T(60, 262, .9, mia('happy'))) },
        { en: ['Oh no! The ball goes over the fence.', 'Max is [jumping]. He can’t get it.'], zh: ['糟糕！球飛過了籬笆。', '麥斯一直跳，可是拿不到。'],
          art: () => meadow({ flowers: false }) + fence(214) + hot('ball', '足球', ball(330, 120, 1.1, 'soccer')) + `<path d="M180 210 Q260 80 330 120" stroke="#fff" stroke-width="3" stroke-dasharray="5 8" fill="none"/>` + hot('dog', '小狗', T(200, 220, 1, dog('surprised', { collar: 1 }), { c: 'bob' })) + bang(260, 70, .8) },
        { en: ['A girl on the other side finds the ball.', 'She is going to [throw a ball] to them.'], zh: ['籬笆另一邊的女孩找到了球。', '她要把球丟回來給他們。'],
          art: () => meadow({ flowers: false }) + fence(214) + hot('girl', '女孩', T(300, 262, 1, kid({ hs: 'curly', hair: '#2a1d16', skin: '#b8794a', top: '#5cc35a', bot: '#33465a', arm: 'up', m: 'joy', item: ball(0, -10, .9, 'soccer') }))) + hot('mia', '米亞', T(110, 262, .9, mia('happy', { arm: 'wave' }))) + say(170, 110, 'Here you go!', { tail: 30, tl: 12 }) },
        { en: ['Max can [catch a ball]!', 'Good dog, Max!'], zh: ['麥斯會接球！', '麥斯好棒！'],
          art: () => meadow() + hot('dog', '小狗', T(200, 220, 1.3, dog('joy', { collar: 1 }) + ball(-8, -52, .7, 'soccer'), { r: -8 })) + sparkle(120, 90, .9) + sparkle(290, 70, .7, '#ff8fb1', .3) + hot('sam', '山姆', T(330, 262, .9, sam('joy', { arm: 'cheer' }))) },
        { en: ['Then they [bounce a ball] and [play tag].', '“You’re it, Max!”'], zh: ['然後他們拍球，還玩鬼抓人。', '「麥斯，換你當鬼！」'],
          art: () => meadow() + hot('mia', '米亞', T(90, 262, 1, mia('joy', { arm: 'point' }))) + hot('ball', '紅球', T(170, 240, 1, ball(0, 0, 1.1, 'red'), { c: 'bob' })) + hot('sam', '山姆', T(250, 262, 1, sam('joy', { arm: 'cheer' }))) + hot('dog', '小狗', T(330, 262, .9, dog('joy', { collar: 1 }), { c: 'bob', d: .3 })) + heart(200, 80) }
      ],
      quiz: [
        { type: 'pic', q: 'What does Sam ride?', z: '山姆溜什麼？', opts: [['a skateboard', () => skateboard(60, 90, 1), true], ['a bike', () => bike(60, 100, .9)], ['a ball', () => ball(60, 80, 2, 'soccer')]] },
        { type: 'txt', q: 'Where does the ball go?', z: '球飛到哪裡去了？', opts: [['over the fence', '飛過籬笆', true], ['into the river', '掉進河裡'], ['up a tree', '飛到樹上']] },
        { type: 'txt', q: 'What can Max do?', z: '麥斯會做什麼？', opts: [['He can catch a ball.', '他會接球。', true], ['He can ride a bike.', '他會騎腳踏車。'], ['He can skateboard.', '他會溜滑板。']] }
      ]
    },
    {
      id: 'house8', day: 3, c: '#8a63d2', age: '8 歲', unit: 'Our World 2 · Unit 4 Inside Our House', zhT: '小貓可可在哪裡？',
      words: ['under', 'armchair', 'behind', 'bookcase', 'next to', 'refrigerator', 'between', 'stairs', 'above', 'fireplace', 'in front of', 'rug'],
      pages: [
        { en: ['Where Is Coco?'], zh: ['小貓可可在哪裡？'],
          art: () => roomBg({ wall: '#efe6ff', winX: 60 }) + hot('cat', '小貓', T(260, 250, 1.4, cat('wink'), { c: 'bob' })) + rug(200, 256, 220) + tx(260, 120, '?', { s: 40, c: '#8a63d2' }) },
        { en: ['“Coco! Where are you?” Mia calls.', 'Her cat likes to hide.'], zh: ['「可可！你在哪裡？」米亞叫著。', '她的貓咪很愛躲起來。'],
          art: () => roomBg({ wall: '#efe6ff', winX: 260 }) + rug(200, 256, 220) + hot('mia', '米亞', T(160, 262, 1.1, mia('worried', { arm: 'wave' }))) + say(250, 90, 'Coco?', { tail: -20 }) },
        { en: ['Is she [under] the [armchair]?', 'No, it’s a sock.'], zh: ['她在扶手椅下面嗎？', '不是，那是一隻襪子。'],
          art: () => roomBg({ wall: '#efe6ff', win: false }) + hot('armchair', '扶手椅', armchair(220, 262, 1.6)) + `<path d="M210 254 q10 -10 22 -4 l10 6 q-6 6 -16 2z" fill="#ffd23f"/>` + hot('mia', '米亞', T(90, 262, 1, mia('worried'))) },
        { en: ['Is she [behind] the [bookcase]?', 'No, it’s a ball.'], zh: ['她在書櫃後面嗎？', '不是，那是一顆球。'],
          art: () => roomBg({ wall: '#efe6ff', win: false }) + hot('bookcase', '書櫃', bookcase(220, 262, 1.3)) + hot('ball', '球', ball(300, 250, 1, 'red')) + hot('mia', '米亞', T(90, 262, 1, mia('worried'))) },
        { en: ['Is she [next to] the [refrigerator]?', 'No, Dad is there.'], zh: ['她在冰箱旁邊嗎？', '不是，那是爸爸。'],
          art: () => kitchenBg({ winX: 60 }) + hot('refrigerator', '冰箱', fridge(220, 262, 1.2)) + hot('dad', '爸爸', T(300, 262, 1, kid({ adult: 1, hs: 'short', hair: '#5a3a24', top: '#3aa8f0', bot: '#33465a', beard: 1, m: 'happy', arm: 'wave' }))) + hot('mia', '米亞', T(90, 262, 1, mia('worried'))) },
        { en: ['Is she [between] the boxes on the [stairs]?', 'No, it’s a teddy bear.'], zh: ['她在樓梯上的兩個箱子中間嗎？', '不是，那是一隻泰迪熊。'],
          art: () => roomBg({ wall: '#efe6ff', win: false }) + hot('stairs', '樓梯', stairs(180, 262, 1.3)) + `<rect x="232" y="154" width="28" height="24" fill="#d9a36b"/><rect x="292" y="128" width="28" height="24" fill="#d9a36b"/>` + T(276, 154, .36, bear('happy')) + hot('mia', '米亞', T(90, 262, 1, mia('worried'))) },
        { en: ['Mia sits [in front of] the [fireplace].', 'She hears “Meow!” [above] her.'], zh: ['米亞坐在壁爐前面。', '她聽到頭上傳來「喵！」'],
          art: () => roomBg({ wall: '#efe6ff', win: false }) + hot('fireplace', '壁爐', fireplace(270, 214, 1.2)) + hot('cat', '小貓', T(290, 70, .75, cat('happy'))) + tx(340, 44, 'Meow!', { s: 18, c: '#8a63d2' }) + rug(150, 256, 180) + hot('mia', '米亞', T(120, 268, 1.05, mia('surprised'))) },
        { en: ['Coco is on the shelf above the [fireplace]!', 'Mia gives Coco a big hug.'], zh: ['可可在壁爐上面的架子上！', '米亞給可可一個大大的擁抱。'],
          art: () => roomBg({ wall: '#efe6ff', win: false }) + fireplace(280, 214, 1.1) + rug(160, 256, 220) + hot('mia', '米亞', T(150, 262, 1.2, mia('joy', { arm: 'hold', item: T(-6, 6, .5, cat('joy', { still: 1 })) }))) + heart(150, 60) + sparkle(90, 80, .7) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the armchair.', z: '哪一個是 armchair？', say: 'armchair', opts: [['armchair', () => armchair(60, 100, .9), true], ['bookcase', () => bookcase(60, 120, .7)], ['refrigerator', () => fridge(60, 120, .7)]] },
        { type: 'txt', q: 'Who is next to the refrigerator?', z: '誰在冰箱旁邊？', opts: [['Dad', '爸爸', true], ['Coco', '可可'], ['a teddy bear', '一隻泰迪熊']] },
        { type: 'txt', q: 'Where is Coco at the end?', z: '最後可可在哪裡？', opts: [['above the fireplace', '在壁爐上面', true], ['under the armchair', '在扶手椅下面'], ['behind the bookcase', '在書櫃後面']] }
      ]
    },
    {
      id: 'feel8', day: 4, c: '#3aa8f0', age: '8 歲', unit: 'Our World 2 · Unit 6 How Are You?', zhT: '小狗波波的一天',
      words: ['tired', 'yawning', 'hungry', 'thirsty', 'silly', 'laughing', 'scared', 'crying', 'worried', 'smiling'],
      pages: [
        { en: ['How Are You, Bobo?'], zh: ['小狗波波的一天'],
          art: () => meadow() + house(320, 214, 1.4) + hot('dog', '小狗', T(180, 258, 1.5, dog('joy', { c: '#f2d6a2', d: '#c08a4a', collar: 1 }), { c: 'bob' })) },
        { en: ['Bobo wakes up. He is [tired].', 'He is [yawning].'], zh: ['波波醒來了，他好累。', '他在打哈欠。'],
          art: () => roomBg({ wall: '#e3f1ff', win: 'day', winX: 260 }) + bed(150, 262, 1) + hot('dog', '小狗', T(160, 220, 1, dog('tired', { c: '#f2d6a2', d: '#c08a4a', collar: 1 }))) + zzz(200, 120) },
        { en: ['Now he is [hungry] and [thirsty].', 'Yum! Food and water!'], zh: ['現在他肚子餓又口渴。', '好吃！有食物和水！'],
          art: () => kitchenBg() + hot('bowl', '碗', bowl(150, 252, 1.4, '#ef5a3c', '<circle cx="-8" cy="-16" r="6" fill="#a8693a"/><circle cx="6" cy="-17" r="6" fill="#8a5a34"/>')) + bowl(250, 252, 1.4, '#3aa8f0', '<ellipse cx="0" cy="-14" rx="18" ry="4" fill="#7cc6ff"/>') + hot('dog', '小狗', T(200, 262, 1, dog('joy', { c: '#f2d6a2', d: '#c08a4a', collar: 1 }))) },
        { en: ['Bobo puts a sock on his head.', 'He is [silly]! Sam is [laughing].'], zh: ['波波把襪子戴在頭上。', '他好搞笑！山姆哈哈大笑。'],
          art: () => roomBg({ wall: '#e3f1ff', winX: 60 }) + hot('dog', '小狗', T(250, 262, 1.2, dog('wink', { c: '#f2d6a2', d: '#c08a4a', collar: 1 }) + `<path d="M-30 -80 Q-8 -96 14 -82 L20 -98 Q30 -96 30 -86 Q24 -70 -4 -72Z" fill="#ffd23f"/>`)) + hot('sam', '山姆', T(120, 262, 1, sam('joy', { arm: 'cheer' }))) + tx(120, 100, 'Ha ha!', { s: 18, c: '#ef5a3c' }) },
        { en: ['Boom! Thunder! Bobo is [scared].', 'He hides under the bed.'], zh: ['轟！打雷了！波波好害怕。', '他躲到床底下。'],
          art: () => roomBg({ wall: '#cfd8e8', win: 'storm', winX: 260 }) + bed(160, 262, 1) + hot('dog', '小狗', T(150, 268, .8, dog('scared', { c: '#f2d6a2', d: '#c08a4a', collar: 1 }), { c: 'shake' })) + bang(310, 60, .9, 'BOOM') },
        { en: ['Bobo’s ball is gone. He is [crying].', 'Sam is [worried].'], zh: ['波波的球不見了，他在哭。', '山姆很擔心。'],
          art: () => meadow({ flowers: false }) + hot('dog', '小狗', T(160, 262, 1.1, dog('cry', { c: '#f2d6a2', d: '#c08a4a', collar: 1 }))) + hot('sam', '山姆', T(290, 262, 1, sam('worried'))) + tx(220, 90, '?', { s: 34, c: '#3aa8f0' }) },
        { en: ['Sam finds the ball in the garden.', '“Here it is, Bobo!”'], zh: ['山姆在花園裡找到了球。', '「波波，在這裡！」'],
          art: () => meadow() + bush(90, 214, 1.4) + bush(320, 214, 1.2) + hot('sam', '山姆', T(220, 262, 1, sam('joy', { arm: 'up', item: ball(0, -10, .9, 'red') }))) + sparkle(220, 70, .8) },
        { en: ['Now Bobo is [smiling].', 'Sam is happy too.'], zh: ['現在波波笑了。', '山姆也很開心。'],
          art: () => meadow() + hot('dog', '小狗', T(160, 262, 1.2, dog('joy', { c: '#f2d6a2', d: '#c08a4a', collar: 1 }), { c: 'bob' })) + ball(220, 252, .9, 'red') + hot('sam', '山姆', T(290, 262, 1, sam('joy', { arm: 'wave' }))) + heart(200, 80) }
      ],
      quiz: [
        { type: 'pic', q: 'Which Bobo is scared?', z: '哪一個波波在害怕？', opts: [['scared', () => T(60, 128, .9, dog('scared', { c: '#f2d6a2', d: '#c08a4a' })), true], ['smiling', () => T(60, 128, .9, dog('joy', { c: '#f2d6a2', d: '#c08a4a' }))], ['tired', () => T(60, 128, .9, dog('tired', { c: '#f2d6a2', d: '#c08a4a' }))]] },
        { type: 'txt', q: 'Why is Bobo scared?', z: '波波為什麼害怕？', opts: [['He hears thunder.', '他聽到打雷。', true], ['He is hungry.', '他肚子餓。'], ['He is silly.', '他在搞笑。']] },
        { type: 'txt', q: 'Why is Bobo crying?', z: '波波為什麼哭？', opts: [['His ball is gone.', '他的球不見了。', true], ['He is thirsty.', '他口渴。'], ['Sam is laughing.', '山姆在笑。']] }
      ]
    },
    {
      id: 'work8', day: 5, c: '#5cc35a', age: '8 歲', unit: 'Our World 2 · Unit 8 The World of Work', zhT: '長大想做什麼？',
      words: ['farmer', 'doctor', 'firefighter', 'vet', 'police officer', 'singer', 'scientist', 'artist', 'bus driver'],
      pages: [
        { en: ['What Do You Want to Be?'], zh: ['長大想做什麼？'],
          art: () => classBg({ board: tx(160, 92, 'Dress-Up Day', { s: 22, c: '#fff' }) }) + gif(60, 262, .8, [[0, kid({ hat: fireHat, top: '#ef5a3c', m: 'joy' })], [90, kid({ hat: strawHat, top: '#5cc35a', bot: '#3a6fb0', m: 'joy', hs: 'pony', hair: '#7a4a25' })], [180, kid({ hat: beret('#8a63d2'), top: '#ffb43a', m: 'joy', skin: '#e9b48a', hs: 'bob' })], [270, kid({ hat: policeCap, top: '#1f3a6b', m: 'joy', skin: '#b8794a' })]]) },
        { en: ['It is Dress-Up Day at school.', 'Ms. Bee asks, “What do you want to be?”'], zh: ['今天是學校的扮裝日。', '蜜蜂老師問：「你們長大想做什麼？」'],
          art: () => classBg() + hot('teacher', '老師', T(200, 262, 1.05, msBee('happy', { arm: 'point' }))) + say(290, 70, 'What do you want to be?', { tail: -60, tl: -14 }) },
        { en: ['Ana wants to be a [farmer].', 'She wants to grow corn.'], zh: ['安娜想當農夫。', '她想種玉米。'],
          art: () => meadow({ flowers: false }) + fence(214) + corn(280, 240, 1.6) + corn(320, 236, 1.4, 10) + hot('farmer', '農夫', T(170, 262, 1.1, kid({ hat: strawHat, top: '#5cc35a', bot: '#3a6fb0', m: 'joy', hs: 'pony', hair: '#7a4a25' }))) },
        { en: ['Leo wants to be a [firefighter].', 'Ben wants to be a [police officer].'], zh: ['里歐想當消防員。', '班想當警察。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9ccd6"/>` + hot('firefighter', '消防員', T(130, 262, 1.1, kid({ hat: fireHat, top: '#ef5a3c', bot: '#33465a', m: 'joy' }))) + hot('police officer', '警察', T(280, 262, 1.1, kid({ hat: policeCap, top: '#1f3a6b', bot: '#15294d', m: 'happy', skin: '#b8794a' }))) },
        { en: ['Kim wants to be a [doctor].', 'Sam wants to be a [vet]. He loves animals.'], zh: ['金想當醫生。', '山姆想當獸醫，他很愛動物。'],
          art: () => roomBg({ wall: '#e9f7f2', win: false }) + hot('doctor', '醫生', T(120, 262, 1.1, kid({ coat: '#fff', top: '#7cc6ff', m: 'happy', hs: 'bob', hair: '#2a1d16', item: '' }) + T(0, -76, 1, steth))) + hot('vet', '獸醫', T(270, 262, 1.1, kid({ coat: '#fff', top: '#3aa8f0', m: 'joy', skin: '#e9b48a', arm: 'hold', item: T(4, 4, .45, cat('happy', { still: 1 })) }))) },
        { en: ['Mia wants to be a [singer].', 'Tom wants to be an [artist].'], zh: ['米亞想當歌手。', '湯姆想當藝術家。'],
          art: () => curtainStage() + hot('singer', '歌手', T(130, 262, 1.1, mia('sing', { arm: 'hold', item: mic(-10) }))) + note(80, 110) + note(180, 90, .8, '#ff6fae', .3) + hot('artist', '藝術家', T(290, 262, 1.1, kid({ hat: beret('#8a63d2'), top: '#ffb43a', m: 'happy', skin: '#e9b48a', arm: 'hold', item: paintbrush(0, 0, .8, '#3aa8f0', -30) }))) },
        { en: ['Kai wants to be a [scientist].', 'Lily wants to be a [bus driver].'], zh: ['凱想當科學家。', '莉莉想當公車司機。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9ccd6"/>` + hot('scientist', '科學家', T(80, 262, 1, kid({ coat: '#fff', glasses: 1, top: '#8a63d2', m: 'surprised', hs: 'spiky', arm: 'hold', item: `<path d="M-4 -12 h8 v8 l8 14 h-24 l8 -14z" fill="#7cf0c8" stroke="#555b70" stroke-width="2"/>` }))) + bus(280, 250, .9, '#ffc83d') + hot('bus driver', '公車司機', T(200, 268, 1, kid({ hs: 'pony', hair: '#7a4a25', top: '#3aa8f0', bot: '#1f3a6b', cap: '#1f3a6b', m: 'joy', arm: 'wave' }))) },
        { en: ['“And you, Ms. Bee?”', '“I am a teacher. I love my job!”'], zh: ['「那老師你呢？」', '「我是老師，我很愛我的工作！」'],
          art: () => classBg({ board: tx(160, 92, 'I love my job!', { s: 20, c: '#fff' }) }) + hot('teacher', '老師', T(200, 262, 1.05, msBee('joy', { arm: 'cheer' }))) + gif(60, 262, .7, [[0, mia('joy')], [280, sam('joy', { coat: '#fff' })]]) + heart(200, 40) + sparkle(110, 60, .7) }
      ],
      quiz: [
        { type: 'pic', q: 'Who is the firefighter?', z: '誰是消防員？', opts: [['firefighter', () => T(60, 136, .9, kid({ hat: fireHat, top: '#ef5a3c', m: 'joy' })), true], ['farmer', () => T(60, 136, .9, kid({ hat: strawHat, top: '#5cc35a', bot: '#3a6fb0', m: 'joy', hs: 'pony', hair: '#7a4a25' }))], ['police officer', () => T(60, 136, .9, kid({ hat: policeCap, top: '#1f3a6b', m: 'happy', skin: '#b8794a' }))]] },
        { type: 'txt', q: 'What does Sam want to be?', z: '山姆想當什麼？', opts: [['a vet', '獸醫', true], ['a singer', '歌手'], ['a bus driver', '公車司機']] },
        { type: 'txt', q: 'What is Ms. Bee’s job?', z: '蜜蜂老師的工作是什麼？', opts: [['She is a teacher.', '她是老師。', true], ['She is a doctor.', '她是醫生。'], ['She is an artist.', '她是藝術家。']] }
      ]
    },
    {
      id: 'eat8', day: 6, c: '#ff8f3a', age: '8 歲', unit: 'Our World 2 · Unit 9 Let’s Eat!', zhT: '熊熊一家去野餐',
      words: ['bread', 'cheese', 'tomatoes', 'carrots', 'corn', 'grapes', 'nuts', 'yogurt', 'hamburger', 'ice cream'],
      pages: [
        { en: ['The Bears’ Picnic'], zh: ['熊熊一家去野餐'],
          art: () => meadow() + tree(60, 226, 1.3) + picnic(220, 262, 220) + hot('basket', '野餐籃', basket(220, 240, 1.2, grapes(-10, -34, .7) + bread(14, -32, .5))) + hot('bear', '熊', T(330, 262, 1, bear('joy'), { c: 'bob' })) },
        { en: ['The bears go on a picnic.', 'Papa Bear makes sandwiches with [bread] and [cheese].'], zh: ['熊熊一家去野餐。', '熊爸爸用麵包和起司做三明治。'],
          art: () => meadow() + picnic(200, 262, 240) + hot('bread', '麵包', bread(170, 236, 1.2)) + hot('cheese', '起司', cheese(240, 238, 1.2)) + hot('papa', '熊爸爸', T(90, 262, 1.1, bear('happy'))) + T(330, 262, .7, bear('joy', { c: '#c58a5a' })) },
        { en: ['Mama Bear has [tomatoes] and [carrots].', 'Baby Bear has [corn].'], zh: ['熊媽媽帶了番茄和紅蘿蔔。', '熊寶寶帶了玉米。'],
          art: () => meadow() + picnic(200, 262, 240) + hot('tomatoes', '番茄', tomato(150, 236, 1.1) + tomato(176, 240, .9)) + hot('carrots', '紅蘿蔔', carrot(220, 236, 1, -60) + carrot(240, 242, 1, -70)) + hot('corn', '玉米', corn(300, 240, 1, -70)) + hot('mama', '熊媽媽', T(70, 262, 1, bear('happy', { c: '#c58a5a', d: '#a0683a' }))) + T(350, 262, .65, bear('joy')) },
        { en: ['They have [grapes], [nuts] and [yogurt] too.', '“Let’s eat!”'], zh: ['他們還有葡萄、堅果和優格。', '「開動囉！」'],
          art: () => meadow() + picnic(200, 262, 260) + hot('grapes', '葡萄', grapes(130, 236, 1)) + hot('nuts', '堅果', nuts(190, 244, 1)) + hot('yogurt', '優格', yogurt(250, 240, 1)) + say(300, 100, 'Let’s eat!', { tail: -20 }) + T(330, 262, .9, bear('joy')) },
        { en: ['But look! Ants!', 'The ants want the food too.'], zh: ['可是你看！有螞蟻！', '螞蟻也想吃這些食物。'],
          art: () => meadow({ flowers: false }) + picnic(200, 262, 260) + bread(160, 236, 1) + cheese(230, 238, 1) + hot('ants', '螞蟻', ant(90, 256, 1.2) + ant(120, 250, 1.2, .2) + ant(270, 250, 1.2, .4) + ant(300, 256, 1.2, .1)) + bang(200, 110, .9) + T(350, 262, .8, bear('surprised')) },
        { en: ['Baby Bear has an idea.', 'He gives the ants some bread.'], zh: ['熊寶寶想到一個好方法。', '他分一點麵包給螞蟻。'],
          art: () => meadow() + picnic(260, 262, 200) + hot('bread', '麵包', bread(100, 252, .6)) + ant(80, 262, 1) + ant(120, 262, 1, .3) + hot('baby', '熊寶寶', T(180, 262, .8, bear('joy'))) + sparkle(150, 120, .7) },
        { en: ['Now everyone is happy.', 'Papa Bear eats a [hamburger].'], zh: ['現在大家都很開心。', '熊爸爸吃一個漢堡。'],
          art: () => meadow() + picnic(200, 262, 240) + hot('hamburger', '漢堡', hamburger(230, 230, 1.2)) + hot('papa', '熊爸爸', T(120, 262, 1.1, bear('joy'))) + ant(300, 250, 1) + ant(320, 256, 1, .3) },
        { en: ['Last, they eat [ice cream].', 'What a yummy picnic!'], zh: ['最後，他們吃冰淇淋。', '真是好吃的野餐！'],
          art: () => meadow() + picnic(200, 262, 260) + hot('ice cream', '冰淇淋', iceCream(200, 170, 1.4)) + T(100, 262, 1, bear('joy')) + T(300, 262, .9, bear('joy', { c: '#c58a5a', d: '#a0683a' })) + T(200, 262, .6, bear('joy')) + heart(150, 70) + heart(260, 60, .8, .3) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the corn.', z: '哪一個是 corn？', say: 'corn', opts: [['corn', () => corn(60, 70, 1.4), true], ['carrots', () => carrot(60, 70, 1.4)], ['grapes', () => grapes(60, 70, 1.4)]] },
        { type: 'txt', q: 'Who wants the food too?', z: '誰也想吃這些食物？', opts: [['the ants', '螞蟻', true], ['the birds', '小鳥'], ['the dogs', '小狗']] },
        { type: 'txt', q: 'What does Baby Bear give the ants?', z: '熊寶寶給螞蟻什麼？', opts: [['some bread', '一點麵包', true], ['some ice cream', '一點冰淇淋'], ['a hamburger', '一個漢堡']] }
      ]
    },
    {
      id: 'snow8', day: 7, c: '#5a8fd6', age: '8 歲', unit: 'Our World 2 · Unit 2 Boots and Bathing Suits', zhT: '下雪的星期五',
      words: ['friday', 'snowy', 'cold', 'coat', 'sweater', 'hat', 'gloves', 'boots', 'jacket'],
      pages: [
        { en: ['A [Snowy|snowy] [Friday|friday]'], zh: ['下雪的星期五'],
          art: () => snowBg() + snowFall(26) + hot('snowman', '雪人', snowman(260, 262, .9)) + hot('mia', '米亞', T(130, 262, 1, mia('joy', { coat: '#ef5a3c', hat: winterHat('#3aa8f0') }))) },
        { en: ['It is [Friday|friday]. It is [snowy] and [cold].', 'Mia wants to play outside.'], zh: ['今天星期五，下雪了，好冷。', '米亞想到外面玩。'],
          art: () => roomBg({ wall: '#e3f1ff', win: false }) + `<rect x="220" y="40" width="140" height="110" rx="6" fill="#cfe3f3" stroke="#fff" stroke-width="8"/><path d="M226 130 Q290 110 354 128 V144 H226Z" fill="#fff"/>${[[240, 60], [270, 84], [300, 58], [330, 90], [252, 108], [316, 118], [344, 64], [286, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#fff"/>`).join('')}` + `<g transform="translate(70 60)"><rect width="74" height="78" rx="8" fill="#fff" stroke="#e0cfb4" stroke-width="2"/><rect width="74" height="22" rx="8" fill="#3aa8f0"/><rect y="14" width="74" height="8" fill="#3aa8f0"/>${tx(37, 16, 'FRIDAY', { s: 12, c: '#fff' })}${tx(37, 64, '5', { s: 34 })}</g>` + hot('mia', '米亞', T(160, 262, 1.1, mia('happy', { pj: 1 }))) },
        { en: ['Mom says, “Put on your [sweater] and your [coat].”'], zh: ['媽媽說：「穿上你的毛衣和外套。」'],
          art: () => roomBg({ wall: '#e3f1ff', win: false }) + hot('mom', '媽媽', T(110, 262, 1.05, kid({ adult: 1, hs: 'bob', hair: '#5a3a24', top: '#8a63d2', skirt: '#33465a', m: 'happy', arm: 'point' }))) + hot('sweater', '毛衣', `<g transform="translate(240 150)"><path d="M-30 -30 H30 L44 -4 L32 4 L26 -6 V36 H-26 V-6 L-32 4 L-44 -4Z" fill="#ffb43a"/><path d="M-26 20 H26 M-26 28 H26" stroke="#e98a2e" stroke-width="3"/></g>`) + hot('coat', '外套', `<g transform="translate(330 150)"><path d="M-30 -34 H30 L40 40 H-40Z" fill="#ef5a3c"/><path d="M0 -34 V40" stroke="#c62828" stroke-width="3"/>${[-14, 4, 22].map(y => `<circle cx="6" cy="${y}" r="3" fill="#fff"/>`).join('')}</g>`) },
        { en: ['“Put on your [hat] and your [gloves].”', '“And your [boots]!”'], zh: ['「戴上帽子和手套。」', '「還有穿上靴子！」'],
          art: () => roomBg({ wall: '#e3f1ff', win: false }) + hot('hat', '帽子', `<g transform="translate(100 150) scale(1.7)">${winterHat('#3aa8f0')(20, 0, 24)}</g>`) + hot('gloves', '手套', glove(190, 130, 1, '#5cc35a', -10) + glove(220, 134, 1, '#5cc35a', 10)) + hot('boots', '靴子', `<g transform="translate(300 230)"><path d="M-30 0 V-50 H-8 V-18 H6 V0Z" fill="#8a5a34"/><path d="M14 0 V-50 H36 V-18 H50 V0Z" fill="#8a5a34"/></g>`) + T(340, 140, .6, cat('happy')) },
        { en: ['Mia is ready! She goes outside.', 'She meets Sam. He has a [jacket].'], zh: ['米亞準備好了！她走到外面。', '她遇到山姆，他穿著夾克。'],
          art: () => snowBg() + snowFall(20) + hot('mia', '米亞', T(130, 262, 1.1, mia('joy', { coat: '#ef5a3c', hat: winterHat('#3aa8f0'), arm: 'wave' }))) + hot('sam', '山姆', T(270, 262, 1.1, sam('joy', { coat: '#5cc35a', arm: 'wave' }))) },
        { en: ['Sam is [cold]. He has no hat.', 'Brrr!'], zh: ['山姆好冷，他沒戴帽子。', '好冷喔！'],
          art: () => snowBg() + snowFall(24) + hot('sam', '山姆', T(200, 262, 1.25, sam('worried', { coat: '#5cc35a', arm: 'hug' }), { c: 'shake' })) + tx(290, 110, 'Brrr!', { s: 22, c: '#3a6fb0' }) },
        { en: ['Mia gives Sam her [hat].', '“Thank you, Mia!”'], zh: ['米亞把她的帽子給山姆。', '「謝謝你，米亞！」'],
          art: () => snowBg() + snowFall(18) + hot('mia', '米亞', T(130, 262, 1.1, mia('happy', { coat: '#ef5a3c', arm: 'hold' }))) + hot('sam', '山姆', T(260, 262, 1.1, sam('joy', { coat: '#5cc35a', hat: winterHat('#3aa8f0') }))) + heart(200, 80) },
        { en: ['Together they make a big snowman.', 'He has a [hat] too!'], zh: ['他們一起堆了一個大雪人。', '雪人也戴著帽子！'],
          art: () => snowBg() + snowFall(20) + hot('snowman', '雪人', snowman(200, 262, 1.1, { hat: 1 })) + T(90, 262, 1, mia('joy', { coat: '#ef5a3c', arm: 'cheer' })) + T(310, 262, 1, sam('joy', { coat: '#5cc35a', hat: winterHat('#3aa8f0'), arm: 'cheer' })) + sparkle(200, 50, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the gloves.', z: '哪一個是 gloves？', say: 'gloves', opts: [['gloves', () => glove(46, 80, 1.2, '#5cc35a', -10) + glove(76, 84, 1.2, '#5cc35a', 10), true], ['boots', () => `<g transform="translate(50 110)"><path d="M-30 0 V-50 H-8 V-18 H6 V0Z" fill="#8a5a34"/><path d="M14 0 V-50 H36 V-18 H50 V0Z" fill="#8a5a34"/></g>`], ['hat', () => `<g transform="translate(60 90) scale(1.7)">${winterHat('#3aa8f0')(20, 0, 24)}</g>`]] },
        { type: 'txt', q: 'What day is it?', z: '今天星期幾？', opts: [['Friday', '星期五', true], ['Monday', '星期一'], ['Wednesday', '星期三']] },
        { type: 'txt', q: 'Why is Sam cold?', z: '山姆為什麼好冷？', opts: [['He has no hat.', '他沒有戴帽子。', true], ['He has no boots.', '他沒有穿靴子。'], ['He is swimming.', '他在游泳。']] }
      ]
    }
  );
})();
