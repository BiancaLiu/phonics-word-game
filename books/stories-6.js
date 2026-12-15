/* 6 歲・小小探險家（Phonics 拼音） 的繪本。畫圖工具在 kit.js，單字卡在 words.js */
(window.STORIES = window.STORIES || []).push(
  {
    id: 'crab', c: '#c8432a', age: '6 歲', unit: 'Phonics Unit 2 · br cr fr', zhT: '勇敢的小螃蟹',
    words: ['crab', 'frog', 'cross', 'crane', 'front', 'brave'],
    pages: [
      { en: ['The [Brave|brave] Little [Crab|crab]'], zh: ['勇敢的小螃蟹'],
        art: () => streamBg() + hot('frog', '青蛙', T(272, 252, 1.4, frog('joy'), { c: 'bob', d: .4 })) + hot('crab', '螃蟹', T(150, 254, 1.5, crab('brave'), { c: 'bob' })) + heart(212, 150, 1.2) },
      { en: ['This is [Crab|crab].', '[Crab|crab] is small and red.'], zh: ['這是小螃蟹。', '小螃蟹又小又紅。'],
        art: () => streamBg() + hot('stone', '石頭', '<ellipse cx="300" cy="248" rx="34" ry="16" fill="#b9b2a6"/><ellipse cx="292" cy="242" rx="14" ry="5" fill="#d8d2c7"/>') + hot('crab', '螃蟹', T(190, 256, 1.9, crab('happy'), { c: 'bob' })) },
      { en: ['This is [Frog|frog].', '[Frog|frog] is [Crab|crab]’s best friend.'], zh: ['這是青蛙。', '青蛙是小螃蟹最好的朋友。'],
        art: () => streamBg() + hot('frog', '青蛙', T(240, 254, 1.8, frog('joy'), { c: 'bob' })) + hot('crab', '螃蟹', T(118, 256, 1.15, crab('happy'))) + heart(178, 140) + heart(300, 130, .8, .5) },
      { en: ['“Let’s [cross] the stream!” says [Frog|frog].', '“We can play on the other side!”'], zh: ['「我們過小溪吧！」青蛙說。', '「我們可以去對岸玩！」'],
        art: () => streamBg() + hot('stream', '小溪', '<path d="M0 176 Q100 168 200 176 T400 174 V214 Q300 222 200 214 T0 216Z" fill="transparent"/>') + hot('frog', '青蛙', T(140, 254, 1.35, frog('joy'), { c: 'bob' })) + hot('crab', '螃蟹', T(240, 256, 1.15, crab('happy'))) + `<path d="M192 232 Q200 196 196 150" stroke="#fff" stroke-width="5" stroke-dasharray="7 8" fill="none" stroke-linecap="round"/><path d="M186 160 l10 -12 l8 14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` },
      { en: ['Oh no!', 'A big [crane] stands in [front] of them.'], zh: ['糟糕！', '一隻大鶴站在牠們的前面。'],
        art: () => streamBg() + hot('crane', '鶴', T(250, 252, 1.15, crane('stand'), { f: 1 })) + hot('frog', '青蛙', T(88, 258, 1, frog('scared'), { c: 'shake' })) + hot('crab', '螃蟹', T(150, 260, .9, crab('oh'))) + bang(130, 160, 1) },
      { en: ['The [crane] wants to eat [Frog|frog]!', '[Frog|frog] is so scared.'], zh: ['大鶴想吃掉青蛙！', '青蛙好害怕。'],
        art: () => streamBg() + hot('crane', '鶴', T(250, 252, 1.15, crane('bend'), { f: 1 })) + hot('frog', '青蛙', T(116, 258, 1.25, frog('scared'), { c: 'shake' })) + hot('crab', '螃蟹', T(186, 262, .95, crab('oh'))) },
      { en: ['[Crab|crab] is small, but [Crab|crab] is [brave].', 'Snap! [Crab|crab] pinches the [crane|crane]’s toe.', '“Ouch!” The [crane] flies away.'], zh: ['小螃蟹很小，可是小螃蟹很勇敢。', '喀嚓！小螃蟹夾住大鶴的腳趾。', '「哎喲！」大鶴飛走了。'],
        art: () => streamBg() + hot('crane', '鶴', T(276, 248, 1.1, crane('ouch'), { f: 1 })) + hot('crab', '螃蟹', T(212, 258, 1.2, crab('brave'), { c: 'bob' })) + hot('frog', '青蛙', T(90, 256, 1, frog('happy'))) + bang(250, 200, 1, 'SNAP!') },
      { en: ['“You are so [brave]!” says [Frog|frog].', 'Now they [cross] the stream together.'], zh: ['「你好勇敢！」青蛙說。', '現在牠們一起過小溪。'],
        art: () => streamBg() + hot('crane', '鶴', T(340, 70, .55, crane('fly'), { c: 'bob' })) + '<ellipse cx="160" cy="200" rx="30" ry="10" fill="#b9b2a6"/><ellipse cx="250" cy="204" rx="30" ry="10" fill="#b9b2a6"/>' + hot('frog', '青蛙', T(160, 202, 1.1, frog('joy'), { c: 'bob' })) + hot('crab', '螃蟹', T(250, 206, 1, crab('happy'), { c: 'bob', d: .5 })) + heart(206, 120) + heart(120, 110, .7, .6) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the crane.', z: '哪一個是 crane？', say: 'crane', opts: [['crane', () => T(48, 135, .7, crane('stand')), true], ['crab', () => T(60, 128, 1.05, crab('happy'))], ['frog', () => T(60, 128, 1.5, frog('happy'))]] },
      { type: 'pic', q: 'Who is brave?', z: '誰很勇敢？', opts: [['crab', () => T(60, 128, 1.05, crab('brave')), true], ['frog', () => T(60, 128, 1.5, frog('scared'))], ['crane', () => T(48, 135, .7, crane('ouch'))]] },
      { type: 'txt', q: 'What do Crab and Frog do at the end?', z: '最後，小螃蟹和青蛙做了什麼？', opts: [['They cross the stream.', '牠們一起過小溪。', true], ['They go to sleep.', '牠們去睡覺。'], ['They fly away.', '牠們飛走了。']] }
    ]
  },
  {
    id: 'kip', c: '#2f8fd8', age: '6 歲', unit: 'Phonics Unit 1 · bl cl fl', zhT: '小雞奇奇和藍色飛艇',
    words: ['blue', 'blimp', 'black', 'flag', 'flap', 'flute', 'cliff', 'clap'],
    pages: [
      { en: ['Kip and the [Blue|blue] [Blimp|blimp]'], zh: ['小雞奇奇和藍色飛艇'],
        art: () => meadow() + hot('blimp', '飛艇', blimp(250, 90, .9)) + hot('chick', '小雞', T(130, 250, 1.5, chick('joy', { hat: '#272241' }), { c: 'bob' })) },
      { en: ['This is Kip.', 'Kip is a little chick with a [black] hat.'], zh: ['這是奇奇。', '奇奇是一隻戴著黑帽子的小雞。'],
        art: () => meadow() + bush(330, 230, 1.3) + hot('chick', '小雞', T(190, 252, 2.1, chick('happy', { hat: '#272241' }), { c: 'bob' })) + hot('black hat', '黑帽子', '<circle cx="196" cy="140" r="26" fill="transparent"/>') },
      { en: ['Look up!', 'A big [blue] [blimp] is in the sky.', 'It has a red [flag] on top.'], zh: ['往上看！', '天上有一艘藍色的大飛艇。', '飛艇上面有一面紅旗子。'],
        art: () => meadow() + hot('blimp', '飛艇', blimp(220, 96, 1.2)) + hot('flag', '旗子', '<rect x="200" y="12" width="44" height="44" fill="transparent"/>') + hot('chick', '小雞', T(80, 252, 1.2, chick('surprised', { hat: '#272241' }))) },
      { en: ['“I want to go up!” says Kip.', 'Kip [flaps|flap] and [flaps|flap].', 'But Kip is too small to fly.'], zh: ['「我想上去！」奇奇說。', '奇奇拍拍翅膀，拍了又拍。', '可是奇奇太小了，飛不起來。'],
        art: () => meadow() + blimp(300, 70, .6) + hot('chick', '小雞', T(190, 248, 1.9, chick('worried', { hat: '#272241', flap: 1 }), { c: 'shake' })) + '<path d="M120 170 q-10 -6 -16 4 M262 170 q10 -6 16 4" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>' },
      { en: ['Kip’s friend Owl has a [flute].', '“I can help!” says Owl.', 'Toot, toot! Owl plays a happy song.'], zh: ['奇奇的朋友貓頭鷹有一支長笛。', '「我可以幫你！」貓頭鷹說。', '嘟、嘟！貓頭鷹吹了一首快樂的歌。'],
        art: () => meadow() + tree(330, 232, 1) + hot('owl', '貓頭鷹', T(220, 250, 1.4, owl('joy', { flute: 1 }), { c: 'bob' })) + hot('flute', '長笛', '<rect x="214" y="170" width="86" height="30" fill="transparent"/>') + note(300, 120, 1.2, '#2f8fd8') + note(330, 96, 1, '#ef5a3c', .4) + note(270, 92, .9, '#8a63d2', .8) + hot('chick', '小雞', T(90, 252, 1.3, chick('happy', { hat: '#272241' }))) },
      { en: ['The [blimp] hears the song.', 'It comes down, down, down to the [cliff].'], zh: ['飛艇聽到了歌聲。', '它往下、往下、往下，降落到懸崖上。'],
        art: () => meadow({ flowers: false }) + hot('cliff', '懸崖', cliff(250, 150)) + hot('blimp', '飛艇', blimp(300, 96, .8, { flag: true })) + '<path d="M300 20 v24 m-8 -8 l8 8 8 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + T(80, 252, 1.1, owl('joy', { flute: 1 })) + note(140, 150, 1, '#2f8fd8') + hot('chick', '小雞', T(170, 252, 1.2, chick('joy', { hat: '#272241' }), { c: 'bob' })) },
      { en: ['Kip hops in.', 'Up goes the [blue] [blimp]!', 'Kip waves the [flag].'], zh: ['奇奇跳了進去。', '藍色飛艇飛上去了！', '奇奇揮著旗子。'],
        art: () => skyBg({ hills: false }) + cloud(70, 200, 1) + cloud(330, 220, .8) + hot('blimp', '飛艇', blimp(200, 130, 1.3, { flag: false, rider: chick('joy', { hat: '#272241' }) })) + hot('flag', '旗子', flagS(232, 182, .7)) },
      { en: ['Owl plays the [flute].', 'All the friends [clap].', 'Clap, clap, clap!'], zh: ['貓頭鷹吹著長笛。', '所有的朋友都在拍手。', '啪、啪、啪！'],
        art: () => meadow() + blimp(300, 56, .55, { rider: chick('joy', { hat: '#272241' }) }) + hot('owl', '貓頭鷹', T(110, 250, 1.2, owl('joy', { flute: 1 }), { c: 'bob' })) + hot('frog', '青蛙', T(220, 254, 1.1, frog('joy'), { c: 'bob', d: .3 })) + hot('crab', '螃蟹', T(310, 256, 1, crab('happy'), { c: 'bob', d: .6 })) + bang(220, 150, .9, 'CLAP!') + heart(170, 120) + heart(280, 130, .8, .5) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the blimp.', z: '哪一個是 blimp？', say: 'blimp', opts: [['blimp', () => blimp(60, 70, .6), true], ['flag', () => flagS(52, 110, 1.3)], ['flute', () => flute(60, 64, 1.2, -20)]] },
      { type: 'pic', q: 'Who plays the flute?', z: '誰吹長笛？', opts: [['owl', () => T(60, 124, .95, owl('joy', { flute: 1 })), true], ['chick', () => T(60, 124, 1.5, chick('happy', { hat: '#272241' }))], ['frog', () => T(60, 124, 1.5, frog('happy'))]] },
      { type: 'txt', q: 'Where does the blimp come down?', z: '飛艇降落在哪裡？', opts: [['To the cliff.', '懸崖上。', true], ['Into the sea.', '海裡。'], ['On a truck.', '卡車上。']] }
    ]
  },
  {
    id: 'sid', c: '#3f9a33', age: '6 歲', unit: 'Phonics Unit 5 · sm sn st sw', zhT: '愛打呼的小蛇',
    words: ['snake', 'snore', 'stone', 'stop', 'stove', 'smell', 'sweet', 'snack', 'smile', 'swing', 'swim'],
    pages: [
      { en: ['The [Snake|snake] Who [Snores|snore]'], zh: ['愛打呼的小蛇'],
        art: () => meadow() + hot('stone', '石頭', stone(200, 262, 1.6)) + hot('snake', '蛇', T(186, 240, 1.4, snake('sleep'))) + zzz(290, 120, 1.3) },
      { en: ['This is Sid.', 'Sid is a green [snake].', 'Sid likes to sleep on a warm [stone].'], zh: ['這是小希。', '小希是一條綠色的蛇。', '小希喜歡在暖暖的石頭上睡覺。'],
        art: () => meadow() + tree(340, 232, .9) + hot('stone', '石頭', stone(180, 262, 1.8)) + hot('snake', '蛇', T(166, 236, 1.5, snake('happy'), { c: 'bob' })) },
      { en: ['Zzz…', 'Sid [snores|snore].', '[Snore|snore], [snore|snore]!', 'The birds can’t sleep.'], zh: ['呼……', '小希在打呼。', '呼嚕、呼嚕！', '鳥兒都睡不著了。'],
        art: () => meadow({ night: true }) + tree(330, 232, 1, '#3d7a4a', { still: 1 }) + hot('birds', '鳥', bird(310, 110, 1.2, '#3aa8f0', 'angry') + bird(350, 124, 1, '#ff8fb1', 'angry', .3)) + hot('stone', '石頭', stone(150, 262, 1.6)) + hot('snake', '蛇', T(136, 240, 1.4, snake('sleep'), { c: 'shake' })) + zzz(220, 140, 1.4) },
      { en: ['“[Stop]!” say the birds.', 'But Sid can’t hear them.'], zh: ['「停下來！」鳥兒們說。', '可是小希聽不到。'],
        art: () => meadow({ night: true }) + tree(330, 232, 1, '#3d7a4a', { still: 1 }) + bang(250, 76, 1.2, 'STOP!') + hot('birds', '鳥', bird(310, 110, 1.2, '#3aa8f0', 'angry') + bird(350, 124, 1, '#ff8fb1', 'angry', .3)) + stone(150, 262, 1.6, '#8f897f') + hot('snake', '蛇', T(136, 240, 1.4, snake('sleep'))) + zzz(220, 150, 1.1) },
      { en: ['In the morning, Mouse bakes a cake on the [stove].', 'Mmm… Sid can [smell] it.'], zh: ['早上，老鼠在爐子上烤蛋糕。', '嗯……小希聞到味道了。'],
        art: () => meadow() + hot('stove', '爐子', stove(270, 256, 1.2, { on: 1 })) + hot('cake', '蛋糕', cake(270, 168, 1)) + steam(270, 150) + hot('mouse', '老鼠', T(340, 256, 1, mouse('happy', { chef: 1, apron: 1 }))) + hot('snake', '蛇', T(90, 250, 1.1, snake('happy'))) + '<path d="M180 160 q20 -10 40 0 t40 0" stroke="#ff8fb1" stroke-width="3" fill="none" stroke-dasharray="4 6"/>' },
      { en: ['Sid wakes up.', '“I [smell] a [sweet] [snack]!”'], zh: ['小希醒來了。', '「我聞到一個甜甜的點心！」'],
        art: () => meadow() + hot('snake', '蛇', T(150, 246, 1.6, snake('surprised'), { c: 'bob' })) + hot('cake', '蛋糕', cake(320, 236, 1.5)) + steam(320, 196) + bang(260, 100, .8) },
      { en: ['Mouse gives Sid a piece.', 'Sid has a big [smile].'], zh: ['老鼠給小希一塊。', '小希笑得好開心。'],
        art: () => meadow() + hot('mouse', '老鼠', T(290, 254, 1.3, mouse('joy', { chef: 1, apron: 1 }))) + hot('snake', '蛇', T(120, 246, 1.6, snake('joy'), { c: 'bob' })) + hot('cake', '蛋糕', cake(232, 196, .8)) + heart(200, 110) + heart(140, 90, .7, .5) },
      { en: ['Now Sid can play.', 'Sid can [swing] on a tree', 'and [swim] in the pond!'], zh: ['現在小希可以玩了。', '小希可以在樹上盪鞦韆，', '還可以在池塘裡游泳！'],
        art: () => meadow({ flowers: false }) + hot('pond', '池塘', pond(290, 250, 100)) + tree(100, 236, 1.1, '#4fae4a', { branch: 1, still: 1 }) + hot('swing', '鞦韆', `<g class="sway" style="transform-origin:150px 160px"><path d="M134 160 V214 M168 160 V214" stroke="#7a5230" stroke-width="3"/><rect x="126" y="212" width="50" height="8" rx="3" fill="#ef5a3c"/>${T(146, 212, .55, snake('joy'))}</g>`) + T(300, 254, .8, `<path d="M-40 0 q20 -14 40 0 t40 0" stroke="#3f9a33" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="-8" rx="18" ry="14" fill="#5cbf4a"/>${face('joy', 50, -12, .7)}`, { c: 'bob' }) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the stove.', z: '哪一個是 stove？', say: 'stove', opts: [['stove', () => stove(60, 124, .9), true], ['stone', () => stone(60, 110, 1)], ['cake', () => cake(60, 96, 1.5)]] },
      { type: 'pic', q: 'Who snores?', z: '誰在打呼？', opts: [['snake', () => T(52, 118, .68, snake('sleep')), true], ['mouse', () => T(60, 124, 1, mouse('happy', { chef: 1 }))], ['bird', () => bird(60, 70, 2, '#3aa8f0')]] },
      { type: 'txt', q: 'What does Sid smell?', z: '小希聞到什麼？', opts: [['A sweet snack.', '甜甜的點心。', true], ['Some smoke.', '一些煙。'], ['A big fish.', '一條大魚。']] }
    ]
  }
);
