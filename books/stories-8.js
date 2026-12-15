/* 8 歲・單字勇士（Our World 1–4） 的繪本。畫圖工具在 kit.js，單字卡在 words.js */
(window.STORIES = window.STORIES || []).push(
  {
    id: 'pip', c: '#1f6fb2', age: '8 歲', unit: 'Our World 2 · 天氣、衣服、心情', zhT: '熊貓皮皮的下雨天',
    words: ['monday', 'rainy', 'bored', 'fly a kite', 'raincoat', 'boots', 'umbrella', 'laughing', 'sunny', 'windy', 'surprised', 'smiling'],
    pages: [
      { en: ['Pip’s [Rainy|rainy] Day'], zh: ['熊貓皮皮的下雨天'],
        art: () => outside('rain') + rainDrops(26, 10, 390, 10, 180) + puddle(200, 262, 70) + hot('panda', '熊貓', T(200, 258, 1.25, panda('smiling', { coat: 1, boots: 1, umb: 1 }), { c: 'bob' })) },
      { en: ['It is [Monday|monday].', 'It is [rainy].'], zh: ['今天星期一。', '今天下雨。'],
        art: () => room(true) + hot('window', '窗戶', '<rect x="40" y="44" width="150" height="112" fill="transparent"/>') + calendar(260, 60) + hot('panda', '熊貓', T(300, 262, .9, panda('smiling'))) },
      { en: ['Pip the [panda] is [bored].', '“I can’t [fly a kite] today,” says Pip.'], zh: ['熊貓皮皮好無聊。', '「今天不能放風箏了。」皮皮說。'],
        art: () => room(true) + hot('kite', '風箏', `<g transform="translate(330 150) rotate(-14)"><path d="M0 -30 L20 0 L0 34 L-20 0Z" fill="#ef5a3c"/><path d="M0 -30 L20 0 L0 0Z" fill="#ffd23f"/><path d="M0 0 L-20 0 L0 34Z" fill="#3aa8f0"/><path d="M0 34 q-6 14 0 30" stroke="${K}" stroke-width="2" fill="none"/></g>`) + hot('panda', '熊貓', T(220, 262, 1.2, panda('bored'))) + '<text x="262" y="132" font-family="Fredoka" font-size="22" fill="#8a7f9e">z z</text>' },
      { en: ['Mom smiles.', '“Put on your [raincoat] and [boots]!”'], zh: ['媽媽笑了。', '「穿上雨衣和靴子吧！」'],
        art: () => room(true) + hot('Mom', '媽媽', T(120, 262, 1.3, panda('smiling', { bow: 1, apron: 1 }))) + hot('raincoat', '雨衣', '<g transform="translate(200 150)"><path d="M-26 0 Q0 -10 26 0 L32 54 Q0 62 -32 54Z" fill="#ffd23f"/><path d="M-14 -4 Q0 -24 14 -4" fill="#ffd23f"/><path d="M0 -2 V56" stroke="#e9a800" stroke-width="2"/></g>') + hot('boots', '靴子', '<g transform="translate(230 248)"><rect x="-26" y="-22" width="20" height="24" rx="6" fill="#e53935"/><rect x="4" y="-22" width="20" height="24" rx="6" fill="#e53935"/></g>') + hot('panda', '熊貓', T(320, 262, 1, panda('surprised'))) },
      { en: ['Pip takes a big [umbrella] and goes outside.'], zh: ['皮皮拿著一把大雨傘出門了。'],
        art: () => outside('rain') + rainDrops(30, 10, 390, 10, 190) + hot('panda', '熊貓', T(220, 262, 1.25, panda('smiling', { coat: 1, boots: 1 }), { c: 'bob' })) + hot('umbrella', '雨傘', T(220, 262, 1.25, umbShape, { c: 'bob' })) },
      { en: ['Splash! Splash!', 'Pip jumps in the puddles.', 'Pip is [laughing]!'], zh: ['啪嗒！啪嗒！', '皮皮在水坑裡跳來跳去。', '皮皮哈哈大笑！'],
        art: () => outside('rain') + rainDrops(20, 10, 390, 10, 170) + hot('puddle', '水坑', puddle(200, 262, 90) + puddle(60, 246, 40) + puddle(346, 250, 44)) + [[150, 238], [250, 236], [170, 226], [232, 224]].map(([x, y], i) => `<g class="bob" style="animation-delay:${i * .2}s">${drop(x, y, 1.6, '#7cb8de')}</g>`).join('') + hot('panda', '熊貓', T(200, 236, 1.2, panda('laughing', { coat: 1, boots: 1, up: 1 }), { c: 'bob' })) },
      { en: ['Then the rain stops.', 'It is [sunny] and [windy].', 'Pip is [surprised]. “Look! A rainbow!”'], zh: ['後來雨停了。', '出太陽了，也起風了。', '皮皮好驚訝。「看！是彩虹！」'],
        art: () => outside('sun') + hot('rainbow', '彩虹', rainbow(262, 190, 112)) + hot('sunny', '晴朗的', '<circle cx="340" cy="52" r="46" fill="transparent"/>') + hot('windy', '起風的', wind(250, 110)) + hot('panda', '熊貓', T(200, 262, 1.2, panda('surprised', { coat: 1, boots: 1 }))) },
      { en: ['“Now I can [fly a kite]!”', 'The kite goes up, up, up.', 'Pip is [smiling].'], zh: ['「現在我可以放風箏了！」', '風箏飛呀飛，飛得好高。', '皮皮笑瞇瞇。'],
        art: () => outside('sun') + wind(60, 90) + `<path d="M196 196 Q260 150 302 104" stroke="${K}" stroke-width="1.6" fill="none"/>` + hot('kite', '風箏', kite(304, 76, 1.1)) + hot('panda', '熊貓', T(170, 262, 1.25, panda('smiling', { coat: 1, boots: 1, up: 1 }))) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the umbrella.', z: '哪一個是 umbrella？', say: 'umbrella', opts: [['umbrella', () => `<g transform="translate(60 150) scale(.75)"><g transform="translate(-34 0)">${umbShape}</g></g>`, true], ['boots', () => '<g transform="translate(60 100) scale(2)"><rect x="-26" y="-22" width="20" height="24" rx="6" fill="#e53935"/><rect x="4" y="-22" width="20" height="24" rx="6" fill="#e53935"/></g>'], ['kite', () => kite(60, 46, 1.1)]] },
      { type: 'pic', q: 'At the start, how does Pip feel?', z: '故事一開始，皮皮覺得怎麼樣？', opts: [['bored', () => T(60, 128, 1, panda('bored')), true], ['laughing', () => T(60, 128, 1, panda('laughing'))], ['surprised', () => T(60, 128, 1, panda('surprised'))]] },
      { type: 'txt', q: 'What does Pip do when it is sunny and windy?', z: '出太陽又起風的時候，皮皮做了什麼？', opts: [['Pip flies a kite.', '皮皮放風箏。', true], ['Pip goes to bed.', '皮皮去睡覺。'], ['Pip eats lunch.', '皮皮吃午餐。']] }
    ]
  },
  {
    id: 'zoo', c: '#2e8b4a', age: '8 歲', unit: 'Our World 2 · Awesome Animals', zhT: '米亞去動物園',
    words: ['elephant', 'long trunk', 'giraffe', 'monkey', 'swing', 'kangaroo', 'hop', 'penguin', 'swim', 'parrot', 'colorful feathers'],
    pages: [
      { en: ['A Day at the Zoo'], zh: ['動物園的一天'],
        art: () => zooBg({ sign: 40 }) + tree(330, 214, .9) + hot('giraffe', '長頸鹿', T(300, 262, .85, giraffe('happy'))) + hot('elephant', '大象', T(190, 262, .8, elephant('joy'))) + hot('girl', '女孩', T(90, 266, .9, kid({ hs: 'pony', hair: '#2b1d16', top: '#ef5a3c', skirt: '#3aa8f0', m: 'joy', arm: 'wave' }), { c: 'bob' })) },
      { en: ['Today Mia and Dad go to the zoo.', 'Mia is so happy!'], zh: ['今天米亞和爸爸去動物園。', '米亞好開心！'],
        art: () => zooBg({ sign: 250 }) + hot('Dad', '爸爸', T(120, 266, 1, kid({ adult: 1, hs: 'short', hair: '#2b1d16', beard: 1, top: '#2e8b4a', m: 'happy', arm: 'down' }))) + hot('girl', '女孩', T(190, 266, 1, kid({ hs: 'pony', hair: '#2b1d16', top: '#ef5a3c', skirt: '#3aa8f0', m: 'joy', arm: 'cheer' }), { c: 'bob' })) },
      { en: ['First they see an [elephant].', 'It has a [long trunk].', 'Splash! It sprays water on Dad.'], zh: ['他們先看到一隻大象。', '牠有一條長長的鼻子。', '嘩啦！牠把水噴到爸爸身上。'],
        art: () => zooBg() + pool(110, 252, 90) + hot('elephant', '大象', T(140, 236, 1.15, elephant('joy', { spray: 1 }))) + hot('long trunk', '長鼻子', '<rect x="180" y="100" width="70" height="60" fill="transparent"/>') + hot('Dad', '爸爸', T(300, 266, .95, kid({ adult: 1, hs: 'short', hair: '#2b1d16', beard: 1, top: '#2e8b4a', m: 'surprised', arm: 'up' }), { c: 'shake' })) + rainDrops(10, 270, 340, 90, 150, '#69c3ff') + hot('girl', '女孩', T(360, 266, .8, kid({ hs: 'pony', hair: '#2b1d16', top: '#ef5a3c', skirt: '#3aa8f0', m: 'joy' }))) },
      { en: ['Next they see a [giraffe].', 'It is very tall.', 'It eats leaves from a high tree.'], zh: ['接著他們看到一隻長頸鹿。', '牠好高好高。', '牠吃高高樹上的葉子。'],
        art: () => zooBg() + tree(286, 214, 1.15, '#4fae4a', { still: 1 }) + hot('giraffe', '長頸鹿', T(220, 262, 1.1, giraffe('joy', { eat: 1 }))) + hot('girl', '女孩', T(80, 266, .9, kid({ hs: 'pony', hair: '#2b1d16', top: '#ef5a3c', skirt: '#3aa8f0', m: 'surprised', arm: 'point' }))) },
      { en: ['Look at the [monkey]!', 'It can [swing] from tree to tree.'], zh: ['看那隻猴子！', '牠可以從一棵樹盪到另一棵樹。'],
        art: () => zooBg() + tree(80, 214, 1.1, '#4fae4a', { still: 1 }) + tree(330, 214, 1.1, '#4fae4a', { still: 1 }) + '<path d="M96 110 Q200 170 316 104" stroke="#3f8a35" stroke-width="5" fill="none"/>' + hot('monkey', '猴子', T(204, 216, 1, monkey('joy', { swing: 1 }), { c: 'sway' })) + hot('girl', '女孩', T(70, 270, .8, kid({ hs: 'pony', hair: '#2b1d16', top: '#ef5a3c', skirt: '#3aa8f0', m: 'joy', arm: 'cheer' }))) },
      { en: ['The [kangaroo] can [hop].', 'Mia hops too.', 'Hop, hop, hop!'], zh: ['袋鼠會跳。', '米亞也跟著跳。', '跳、跳、跳！'],
        art: () => zooBg() + hot('kangaroo', '袋鼠', T(130, 236, 1.15, kangaroo('joy', { hop: 1, baby: 1 }), { c: 'bob' })) + '<ellipse cx="130" cy="262" rx="30" ry="5" fill="#000" opacity=".12"/>' + hot('girl', '女孩', T(280, 244, 1, kid({ hs: 'pony', hair: '#2b1d16', top: '#ef5a3c', skirt: '#3aa8f0', m: 'joy', arm: 'up' }), { c: 'bob', d: .3 })) + '<ellipse cx="280" cy="266" rx="24" ry="5" fill="#000" opacity=".12"/>' },
      { en: ['The [penguin] can’t fly,', 'but it can [swim] very fast.'], zh: ['企鵝不會飛，', '可是牠游泳游得很快。'],
        art: () => zooBg() + '<rect x="40" y="170" width="320" height="100" rx="20" fill="#3aa8f0"/><rect x="50" y="178" width="300" height="84" rx="16" fill="#5cc3f2"/><path d="M80 196 q12 -5 24 0 M250 230 q12 -5 24 0" stroke="#d9f3ff" stroke-width="3" fill="none"/>' + hot('penguin', '企鵝', T(210, 226, 1.3, penguin('joy', { swim: 1 }), { c: 'drift' })) + hot('penguin', '企鵝', T(330, 178, .9, penguin('happy'))) },
      { en: ['A [parrot] has [colorful feathers].', '“Hello, Mia!” says the [parrot].', 'Mia laughs. “What a fun day!”'], zh: ['鸚鵡有五顏六色的羽毛。', '「哈囉，米亞！」鸚鵡說。', '米亞笑了。「今天好好玩！」'],
        art: () => zooBg() + tree(110, 214, 1.1, '#4fae4a', { branch: 1, still: 1 }) + hot('parrot', '鸚鵡', T(156, 142, 1, parrot('joy'))) + hot('colorful feathers', '彩色羽毛', '<rect x="130" y="80" width="50" height="100" fill="transparent"/>') + '<g transform="translate(200 60)"><rect x="0" y="-16" width="92" height="30" rx="14" fill="#fff"/><path d="M8 10 L-6 22 L18 12Z" fill="#fff"/><text x="46" y="5" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="15" fill="#272241">Hello!</text></g>' + hot('Dad', '爸爸', T(260, 266, .95, kid({ adult: 1, hs: 'short', hair: '#2b1d16', beard: 1, top: '#2e8b4a', m: 'joy' }))) + hot('girl', '女孩', T(330, 266, .9, kid({ hs: 'pony', hair: '#2b1d16', top: '#ef5a3c', skirt: '#3aa8f0', m: 'joy', arm: 'cheer' }), { c: 'bob' })) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the kangaroo.', z: '哪一個是 kangaroo？', say: 'kangaroo', opts: [['kangaroo', () => T(56, 130, .95, kangaroo('happy')), true], ['giraffe', () => T(60, 136, .55, giraffe('happy'))], ['penguin', () => T(60, 128, 1.3, penguin('happy'))]] },
      { type: 'pic', q: 'Who has a long trunk?', z: '誰有長長的鼻子？', opts: [['elephant', () => T(52, 128, .75, elephant('happy')), true], ['monkey', () => T(60, 128, 1.1, monkey('happy'))], ['parrot', () => T(58, 108, 1, parrot('happy'))]] },
      { type: 'txt', q: 'What can the penguin do very fast?', z: '企鵝可以很快地做什麼？', opts: [['It can swim.', '牠會游泳。', true], ['It can fly.', '牠會飛。'], ['It can hop.', '牠會跳。']] }
    ]
  },
  {
    id: 'leo', c: '#e07b00', age: '8 歲', unit: 'Our World 2 · Day by Day', zhT: '里歐快遲到了！',
    words: ['in the morning', 'get up', 'wash my face', 'brush my teeth', 'get dressed', 'eat breakfast', 'go to school', 'late'],
    pages: [
      { en: ['Leo Is [Late|late]!'], zh: ['里歐快遲到了！'],
        art: () => schoolBg({ h: 8 }) + hot('boy', '男孩', T(200, 262, 1.2, kid({ hs: 'spiky', hair: '#3b2a20', top: '#3aa8f0', m: 'surprised', arm: 'up', backpack: '#ffb43a' }), { c: 'bob' })) + bang(280, 120, .9, '!') },
      { en: ['It is seven o’clock [in the morning].', 'Ring, ring!', 'But Leo does not [get up].'], zh: ['現在是早上七點。', '鈴、鈴！', '可是里歐沒有起床。'],
        art: () => roomBg({ wall: '#e8f1fb', floor: '#c9a27a', winX: 230 }) + hot('bed', '床', bed(150, 250, 1.2, { sleeper: '<g transform="translate(66 -6) rotate(-90) scale(.72)">' + kid({ m: 'sleep', pj: 1, top: '#7cb8de' }) + '</g>' })) + hot('alarm clock', '鬧鐘', clockA(300, 210, 1.1, { ring: 1 })) + zzz(150, 160, 1.1) },
      { en: ['“Leo, [get up]!” says Mom.', 'Leo is so sleepy.'], zh: ['「里歐，起床了！」媽媽說。', '里歐好想睡。'],
        art: () => roomBg({ wall: '#e8f1fb', floor: '#c9a27a', winX: 230 }) + bed(120, 250, 1, { blanket: '#7cb8de' }) + hot('Mom', '媽媽', T(300, 266, 1, kid({ adult: 1, hs: 'bun', hair: '#4a2c1a', top: '#ff8fb1', skirt: '#8a63d2', m: 'happy', arm: 'wave' }))) + hot('boy', '男孩', T(170, 262, .95, kid({ hs: 'spiky', hair: '#3b2a20', top: '#7cb8de', pj: 1, m: 'tired' }))) },
      { en: ['Leo jumps out of bed.', '“I [wash my face].', 'I [brush my teeth].”'], zh: ['里歐跳下床。', '「我洗臉。', '我刷牙。」'],
        art: () => roomBg({ wall: '#dff4f1', floor: '#b9d9e8', win: false }) + '<g opacity=".35">' + Array.from({ length: 8 }, (_, i) => `<path d="M${i * 52} 0 V214" stroke="#fff" stroke-width="2"/>`).join('') + '</g>' + hot('sink', '洗手台', sinkMirror(250, 214, 1.1)) + hot('boy', '男孩', T(160, 262, 1.1, kid({ hs: 'spiky', hair: '#3b2a20', top: '#7cb8de', pj: 1, m: 'joy', arm: 'hold', item: toothbrush(-60) }), { c: 'bob' })) + hot('toothbrush', '牙刷', '<rect x="180" y="110" width="40" height="40" fill="transparent"/>') + '<g class="rise"><circle cx="210" cy="110" r="5" fill="#fff" stroke="#bfe6ff"/><circle cx="222" cy="96" r="4" fill="#fff" stroke="#bfe6ff"/></g>' },
      { en: ['“I [get dressed].”', 'Oops!', 'Leo’s shirt is on backwards.'], zh: ['「我換衣服。」', '糟糕！', '里歐的衣服穿反了。'],
        art: () => roomBg({ wall: '#e8f1fb', floor: '#c9a27a', winX: 230 }) + hot('boy', '男孩', T(170, 262, 1.3, kid({ hs: 'spiky', hair: '#3b2a20', top: '#ef5a3c', back: 1, m: 'surprised', arm: 'up' }))) + hot('shirt', '上衣', '<rect x="140" y="140" width="60" height="70" fill="transparent"/>') + bang(250, 110, .8, '?') },
      { en: ['“I [eat breakfast].”', 'Leo eats an egg and toast very fast.'], zh: ['「我吃早餐。」', '里歐很快地吃完一顆蛋和吐司。'],
        art: () => roomBg({ wall: '#fff4d9', floor: '#d6b48a', winX: 250 }) + wallClock(100, 70, 1, 7.5) + hot('breakfast', '早餐', table(200, 262, 1.2, breakfast())) + hot('boy', '男孩', T(110, 266, 1, kid({ hs: 'spiky', hair: '#3b2a20', top: '#ef5a3c', m: 'joy', arm: 'hold', item: '<rect x="-6" y="-8" width="14" height="12" rx="3" fill="#e7b46a"/>' }), { c: 'bob' })) },
      { en: ['Now Leo can [go to school].', 'He runs, runs, runs!'], zh: ['現在里歐可以去上學了。', '他跑呀、跑呀、跑！'],
        art: () => schoolBg({ x: 300, h: 8 }) + hot('boy', '男孩', T(130, 262, 1.1, kid({ hs: 'spiky', hair: '#3b2a20', top: '#ef5a3c', m: 'joy', arm: 'cheer', backpack: '#ffb43a' }), { c: 'bob', r: 8 })) + '<path d="M40 200 h40 M30 220 h46 M44 240 h36" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' + hot('school', '學校', '<rect x="180" y="60" width="240" height="150" fill="transparent"/>') },
      { en: ['The bell rings.', 'Leo is not [late]!', '“Good morning, Leo!” says his teacher.'], zh: ['鐘響了。', '里歐沒有遲到！', '「早安，里歐！」老師說。'],
        art: () => schoolBg({ h: 8 }) + hot('teacher', '老師', T(260, 266, 1, kid({ adult: 1, hs: 'bob', hair: '#6b3b1f', top: '#8a63d2', skirt: '#33465a', glasses: 1, m: 'joy', arm: 'wave' }))) + hot('boy', '男孩', T(170, 266, .95, kid({ hs: 'spiky', hair: '#3b2a20', top: '#ef5a3c', m: 'joy', arm: 'cheer', backpack: '#ffb43a' }), { c: 'bob' })) + heart(214, 150, .8) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the toothbrush.', z: '哪一個是 toothbrush（牙刷）？', say: 'toothbrush', opts: [['toothbrush', () => `<g transform="translate(60 84) scale(1.8)">${toothbrush(-30)}</g>`, true], ['alarm clock', () => clockA(60, 96, 1.3)], ['breakfast', () => `<g transform="translate(48 100) scale(1.5)">${breakfast(0, 0)}</g>`]] },
      { type: 'txt', q: 'What does Leo do first in the morning?', z: '早上里歐第一件事做什麼？', opts: [['He gets up.', '他起床。', true], ['He goes to school.', '他去上學。'], ['He eats lunch.', '他吃午餐。']] },
      { type: 'txt', q: 'Is Leo late for school?', z: '里歐上學遲到了嗎？', opts: [['No, he is not late.', '沒有，他沒遲到。', true], ['Yes, he is very late.', '有，他遲到很久。'], ['He does not go to school.', '他沒去上學。']] }
    ]
  }
);
