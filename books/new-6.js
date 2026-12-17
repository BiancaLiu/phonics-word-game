/* 6 歲・小小探險家：每天一本新書（day = 第幾天開放）。單字都來自單字樂園的 Phonics 課。畫圖工具在 kit.js、kit2.js */
(window.STORIES = window.STORIES || []).push(
  {
    id: 'plane6', day: 1, c: '#3aa8f0', age: '6 歲', unit: 'Phonics Unit 3 · gl pl sl', zhT: '小老鼠的紙飛機',
    words: ['plane', 'glue', 'plant', 'plate', 'plum', 'slice', 'slide', 'glove'],
    pages: [
      { en: ['Mouse and the Paper [Plane|plane]'], zh: ['小老鼠的紙飛機'],
        art: () => meadow() + hot('plane', '飛機', paperPlane(250, 90, 1.4, -14)) + hot('mouse', '老鼠', T(150, 258, 1.5, mouse('joy'), { c: 'bob' })) + sparkle(300, 60, .8) },
      { en: ['Mouse makes a paper [plane].', 'She uses [glue].'], zh: ['小老鼠做了一架紙飛機。', '她用了膠水。'],
        art: () => roomBg({ wall: '#fdf1dc', winX: 240 }) + table(170, 262, 1.3) + hot('glue', '膠水', glueB(120, 188, 1.2)) + hot('plane', '飛機', paperPlane(190, 180, 1, -4)) + hot('mouse', '老鼠', T(300, 262, 1.3, mouse('happy'))) },
      { en: ['“Go, [plane], go!”', 'The [plane] flies up, up, up.'], zh: ['「飛吧，飛機，飛吧！」', '飛機一直往上飛。'],
        art: () => meadow() + `<path d="M120 210 Q200 120 280 80" stroke="#fff" stroke-width="4" stroke-dasharray="6 9" fill="none"/>` + hot('plane', '飛機', T(290, 76, 1, paperPlane(0, 0, 1.2, -24), { c: 'drift' })) + hot('mouse', '老鼠', T(110, 258, 1.3, mouse('joy'))) },
      { en: ['It flies over a big [plant].'], zh: ['它飛過一棵大植物。'],
        art: () => meadow() + hot('plant', '植物', potPlant(200, 252, 2.4)) + hot('plane', '飛機', T(250, 70, 1, paperPlane(0, 0, 1.1, -6), { c: 'drift' })) + hot('mouse', '老鼠', T(80, 258, 1.1, mouse('surprised'))) },
      { en: ['Bump!', 'It lands on a [plate] of [plum|plum]s.'], zh: ['碰！', '它掉在一盤李子上。'],
        art: () => meadow({ flowers: false }) + picnic(200, 252, 220) + hot('plate', '盤子', plate(200, 230, 1.4, plum(-14, -4, .9) + plum(14, -4, .9) + plum(0, -16, .9))) + hot('plane', '飛機', paperPlane(214, 196, .9, 18)) + bang(280, 150, .9) },
      { en: ['Mouse eats a [slice] of [plum].', 'Yum!'], zh: ['小老鼠吃了一片李子。', '好吃！'],
        art: () => meadow({ flowers: false }) + picnic(200, 252, 220) + hot('plate', '盤子', plate(250, 232, 1.2, plum(0, -6, .9))) + hot('slice', '一片', plumSlice(150, 160, 2.2)) + hot('mouse', '老鼠', T(140, 252, 1.3, mouse('joy'))) + heart(200, 120) },
      { en: ['Then the wind takes the [plane] to the [slide].'], zh: ['接著，風把飛機吹到溜滑梯那裡。'],
        art: () => meadow() + wind(40, 80) + hot('slide', '溜滑梯', slideP(240, 258, 1.4)) + hot('plane', '飛機', paperPlane(300, 92, .9, 10)) + hot('mouse', '老鼠', T(90, 258, 1.1, mouse('surprised'))) },
      { en: ['Mouse puts on her [glove].', 'Whee! She goes down the [slide].', 'She has her [plane] again!'], zh: ['小老鼠戴上手套。', '咻！她溜下溜滑梯。', '她又拿回她的飛機了！'],
        art: () => meadow() + slideP(240, 258, 1.4) + hot('mouse', '老鼠', T(190, 230, 1.2, mouse('joy'), { r: 24 })) + hot('glove', '手套', glove(214, 172, .9, '#ef5a3c', 30)) + hot('plane', '飛機', paperPlane(150, 140, 1.1, -10)) + sparkle(110, 110, .8) + sparkle(300, 70, .6, '#ff8fb1', .4) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the plum.', z: '哪一個是 plum？', say: 'plum', opts: [['plum', () => plum(60, 120, 2.6), true], ['glove', () => glove(60, 150, 1.6)], ['glue', () => glueB(60, 160, 1.8)]] },
      { type: 'pic', q: 'What does Mouse make?', z: '小老鼠做了什麼？', opts: [['a plane', () => paperPlane(60, 120, 1.3, -10), true], ['a plate', () => plate(60, 130, 1.3)], ['a plant', () => potPlant(60, 170, 1.4)]] },
      { type: 'txt', q: 'How does Mouse get her plane back?', z: '小老鼠怎麼拿回飛機？', opts: [['She goes down the slide.', '她溜下溜滑梯。', true], ['She eats a plum.', '她吃一顆李子。'], ['She uses glue.', '她用膠水。']] }
    ]
  },
  {
    id: 'dot6', day: 2, c: '#3f9a33', age: '6 歲', unit: 'Phonics Unit 4 · dr pr tr', zhT: '小龍朵朵的大鼓',
    words: ['dragon', 'drum', 'trumpet', 'truck', 'track', 'dress', 'prize'],
    pages: [
      { en: ['Dot the [Dragon|dragon]'], zh: ['小龍朵朵'],
        art: () => meadow() + hot('dragon', '龍', T(200, 258, 1.4, dragon('joy'), { c: 'bob' })) + hot('drum', '鼓', drumS(310, 258, 1)) + note(110, 120, 1.2) + note(300, 100, 1, '#ef5a3c', .4) },
      { en: ['Dot is a little [dragon].', 'Dot has a big [drum].'], zh: ['朵朵是一隻小龍。', '朵朵有一個大鼓。'],
        art: () => meadow() + hot('dragon', '龍', T(150, 258, 1.3, dragon('happy'))) + hot('drum', '鼓', drumS(270, 258, 1.6)) },
      { en: ['Boom! Boom! Boom!', 'Dot plays the [drum] all day.'], zh: ['咚！咚！咚！', '朵朵整天都在打鼓。'],
        art: () => meadow() + hot('drum', '鼓', drumS(250, 258, 1.5)) + hot('dragon', '龍', T(170, 258, 1.3, dragon('joy'), { c: 'bob' })) + bang(250, 150, 1, 'BOOM') + note(320, 110) + note(90, 100, 1, '#3aa8f0', .5) },
      { en: ['Frog plays the [trumpet].', 'Toot, toot!'], zh: ['青蛙吹小喇叭。', '嘟，嘟！'],
        art: () => meadow() + hot('frog', '青蛙', T(200, 256, 1.6, frog('joy'))) + hot('trumpet', '小喇叭', `<g transform="translate(250 196)">${trumpet(-20, 1.2)}</g>`) + note(310, 120) + note(330, 90, .8, '#ef5a3c', .3) },
      { en: ['A red [truck] comes down the [track].', '“Come to the music show!”'], zh: ['一輛紅色卡車沿著小路開過來。', '「來參加音樂表演吧！」'],
        art: () => meadow({ flowers: false }) + hot('track', '跑道', '<path d="M0 250 Q200 226 400 250 V268 Q200 244 0 268Z" fill="#d9b27a"/>') + hot('truck', '卡車', T(220, 254, 1.2, truck(0, 0, 1, '#ef5a3c', { load: tx(-21, -28, 'SHOW', { s: 14 }) }), { c: 'bob' })) },
      { en: ['Dot puts on a pink [dress].', 'Frog puts on a hat.'], zh: ['朵朵穿上粉紅色洋裝。', '青蛙戴上帽子。'],
        art: () => roomBg({ wall: '#fde8f0' }) + hot('dress', '洋裝', dress(300, 200, 1.4)) + hot('dragon', '龍', T(170, 262, 1.3, dragon('joy', { item: `<path d="M-22 -2 L-10 -46 H10 L22 -2Z" fill="#ff8fb1" opacity=".95"/>` }))) + hot('frog', '青蛙', T(80, 262, 1, frog('happy') + '<path d="M-16 -42 Q0 -60 16 -42Z" fill="#3aa8f0"/>')) },
      { en: ['At the show, Dot plays the [drum].', 'Frog plays the [trumpet].', 'Everyone claps!'], zh: ['表演時，朵朵打鼓，', '青蛙吹小喇叭。', '大家都拍手！'],
        art: () => curtainStage() + hot('drum', '鼓', drumS(150, 244, 1.2)) + hot('dragon', '龍', T(110, 244, 1, dragon('joy'))) + hot('frog', '青蛙', T(280, 242, 1.3, frog('joy'))) + `<g transform="translate(320 196)">${trumpet(-20, 1)}</g>` + note(200, 110) + note(240, 80, 1, '#ffd23f', .4) },
      { en: ['They get a [prize]!', 'Dot is so happy.'], zh: ['他們得到一個獎盃！', '朵朵好開心。'],
        art: () => curtainStage() + hot('prize', '獎', trophy(200, 230, 1.5)) + hot('dragon', '龍', T(110, 252, 1.1, dragon('joy', { fly: 1 }), { c: 'bob' })) + hot('frog', '青蛙', T(300, 250, 1.3, frog('joy'))) + sparkle(140, 90) + sparkle(270, 80, 1, '#fff', .3) + heart(200, 70) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the drum.', z: '哪一個是 drum？', say: 'drum', opts: [['drum', () => drumS(60, 150, 1.6), true], ['truck', () => truck(60, 140, .8)], ['dress', () => dress(60, 160, 1.1)]] },
      { type: 'pic', q: 'What does Frog play?', z: '青蛙吹什麼？', opts: [['trumpet', () => `<g transform="translate(60 110)">${trumpet(-10, 1.3)}</g>`, true], ['drum', () => drumS(60, 150, 1.6)], ['prize', () => trophy(60, 160, 1.3)]] },
      { type: 'txt', q: 'What do Dot and Frog get?', z: '朵朵和青蛙得到什麼？', opts: [['A prize!', '一個獎盃！', true], ['A truck.', '一輛卡車。'], ['A dress.', '一件洋裝。']] }
    ]
  },
  {
    id: 'king6', day: 3, c: '#e0457b', age: '6 歲', unit: 'Phonics Unit 6 · ng nk', zhT: '國王的粉紅戒指',
    words: ['king', 'ring', 'pink', 'junk', 'tank', 'wink', 'gong', 'bang', 'song'],
    pages: [
      { en: ['The [King|king]’s [Pink|pink] [Ring|ring]'], zh: ['國王的粉紅戒指'],
        art: () => roomBg({ wall: '#f6e3ff', win: false }) + `<rect x="0" y="0" width="400" height="30" fill="#a8233a"/>` + hot('king', '國王', T(200, 262, 1.3, kid({ adult: 1, hs: 'short', hair: '#7a4a25', beard: 1, top: '#8a63d2', m: 'joy', arm: 'wave', hat: crownHat() }))) + hot('ring', '戒指', ringP(290, 120, 1.8)) + sparkle(110, 90) },
      { en: ['This is the [king].', 'He has a [pink] [ring].'], zh: ['這是國王。', '他有一枚粉紅色的戒指。'],
        art: () => roomBg({ wall: '#f6e3ff', win: false }) + hot('king', '國王', T(180, 262, 1.4, kid({ adult: 1, hs: 'short', hair: '#7a4a25', beard: 1, top: '#8a63d2', m: 'happy', arm: 'hold', item: ringP(0, 0, 1.1), hat: crownHat() }))) + sparkle(290, 110) },
      { en: ['Oh no!', 'The [ring] is gone!', 'The [king] is sad.'], zh: ['糟糕！', '戒指不見了！', '國王好難過。'],
        art: () => roomBg({ wall: '#f6e3ff', win: false }) + hot('king', '國王', T(200, 262, 1.4, kid({ adult: 1, hs: 'short', hair: '#7a4a25', beard: 1, top: '#8a63d2', m: 'sad', arm: 'up', hat: crownHat() }), { c: 'shake' })) + bang(300, 110, 1, '?') },
      { en: ['He looks in the [junk].', 'No [ring].'], zh: ['他在一堆舊東西裡找。', '沒有戒指。'],
        art: () => roomBg({ wall: '#f6e3ff', win: false }) + hot('junk', '舊東西', junk(260, 262, 1.6)) + hot('king', '國王', T(120, 262, 1.3, kid({ adult: 1, hs: 'short', hair: '#7a4a25', beard: 1, top: '#8a63d2', m: 'worried', arm: 'point', hat: crownHat() }))) },
      { en: ['He looks in the fish [tank].', 'A fish gives a [wink].'], zh: ['他往魚缸裡看。', '一條魚眨了眨眼。'],
        art: () => roomBg({ wall: '#f6e3ff', win: false }) + table(250, 262, 1.3) + hot('tank', '魚缸', tank(250, 186, 1, T(10, -40, .8, fishC('wink', '#ffb43a'), { c: 'drift' }) + ringP(-30, -16, .8))) + hot('wink', '眨眼', '<rect x="210" y="120" width="60" height="40" fill="transparent"/>') + hot('king', '國王', T(90, 262, 1.2, kid({ adult: 1, hs: 'short', hair: '#7a4a25', beard: 1, top: '#8a63d2', m: 'surprised', arm: 'point', hat: crownHat() }))) },
      { en: ['There it is!', 'The [pink] [ring] is in the [tank]!'], zh: ['在那裡！', '粉紅戒指在魚缸裡！'],
        art: () => roomBg({ wall: '#f6e3ff', win: false }) + table(200, 262, 1.3) + hot('tank', '魚缸', tank(200, 186, 1.1, T(30, -50, .7, fishC('joy', '#ffb43a'), { c: 'drift' }) + ringP(-16, -22, 1.3))) + sparkle(160, 120) + sparkle(250, 110, .8, '#ff8fb1', .4) },
      { en: ['The [king] is so happy.', 'Bang! He hits the [gong].'], zh: ['國王好開心。', '鏘！他敲了大鑼。'],
        art: () => roomBg({ wall: '#f6e3ff', win: false }) + hot('gong', '鑼', gong(270, 262, 1.2, true)) + hot('bang', '碰的一聲', bang(270, 120, 1, 'BANG')) + hot('king', '國王', T(130, 262, 1.3, kid({ adult: 1, hs: 'short', hair: '#7a4a25', beard: 1, top: '#8a63d2', m: 'joy', arm: 'cheer', hat: crownHat() }))) },
      { en: ['Then he sings a [song].', '“I love my [pink] [ring]!”'], zh: ['然後他唱了一首歌。', '「我愛我的粉紅戒指！」'],
        art: () => roomBg({ wall: '#f6e3ff', win: false }) + hot('king', '國王', T(200, 262, 1.4, kid({ adult: 1, hs: 'short', hair: '#7a4a25', beard: 1, top: '#8a63d2', m: 'sing', arm: 'wave', hat: crownHat() }), { c: 'bob' })) + hot('song', '歌', note(110, 120, 1.4) + note(300, 100, 1.2, '#e0457b', .3) + note(320, 160, 1, '#3aa8f0', .6)) + ringP(250, 170, 1) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the ring.', z: '哪一個是 ring？', say: 'ring', opts: [['ring', () => ringP(60, 120, 2.6), true], ['gong', () => gong(60, 190, .9)], ['tank', () => tank(60, 170, .8)]] },
      { type: 'pic', q: 'Where is the ring?', z: '戒指在哪裡？', opts: [['in the tank', () => tank(60, 170, .8, ringP(0, -30, 1.2)), true], ['in the junk', () => junk(60, 160, 1.1)], ['on the gong', () => gong(60, 190, .9)]] },
      { type: 'txt', q: 'What does the king do at the end?', z: '國王最後做了什麼？', opts: [['He sings a song.', '他唱了一首歌。', true], ['He goes to bed.', '他去睡覺。'], ['He eats a fish.', '他吃了一條魚。']] }
    ]
  },
  {
    id: 'shop6', day: 4, c: '#d62839', age: '6 歲', unit: 'Phonics Unit 7 · sh ch', zhT: '小雞的櫻桃店',
    words: ['chick', 'cherry', 'shop', 'ship', 'fish', 'bench', 'catch', 'brush'],
    pages: [
      { en: ['Chick’s [Cherry|cherry] [Shop|shop]'], zh: ['小雞的櫻桃店'],
        art: () => meadow({ flowers: false }) + hot('shop', '商店', shopFront(200, 214, 1.2, 'CHERRIES', '#d62839', cherry(-40, -6, 1) + cherry(0, -6, 1) + cherry(40, -6, 1))) + hot('chick', '小雞', T(310, 262, 1.1, chick('joy'), { c: 'bob' })) },
      { en: ['Chick has a [shop].', 'She sells [cherry|cherry] pies and [cherry|cherry] jam.'], zh: ['小雞有一家店。', '她賣櫻桃派和櫻桃果醬。'],
        art: () => meadow({ flowers: false }) + shopFront(190, 214, 1.2, 'CHERRIES', '#d62839', hot('cherry', '櫻桃', cherry(-40, -6, 1) + cherry(0, -6, 1) + cherry(40, -6, 1))) + hot('chick', '小雞', T(200, 214, .9, chick('happy'))) },
      { en: ['One day, a big [ship] comes.'], zh: ['有一天，一艘大船來了。'],
        art: () => seaSurf({ dock: 140 }) + hot('ship', '船', T(270, 178, 1, ship(0, 0, 1, '#3aa8f0', { flag: '#ef5a3c' }), { c: 'bob' })) + hot('chick', '小雞', T(80, 164, .9, chick('surprised'))) },
      { en: ['A [fish] is on the [ship].', '“I want [cherry|cherry] pie!” says [Fish|fish].'], zh: ['船上有一條魚。', '「我想要櫻桃派！」魚說。'],
        art: () => seaSurf({ dock: 140 }) + ship(270, 178, 1, '#3aa8f0', { flag: '#ef5a3c' }) + hot('fish', '魚', T(252, 120, .8, fishC('joy', '#ffb43a'), { c: 'bob' })) + say(270, 54, 'Cherry pie!', { tail: -10 }) + hot('chick', '小雞', T(80, 164, .9, chick('joy'))) },
      { en: ['Chick runs with a big bag.', 'Oops! The [cherry|cherry]s fall out!'], zh: ['小雞提著一個大袋子跑。', '糟糕！櫻桃掉出來了！'],
        art: () => meadow({ flowers: false }) + hot('chick', '小雞', T(130, 256, 1.2, chick('surprised', { flap: 1 }), { c: 'shake' })) + hot('cherry', '櫻桃', [[210, 230], [250, 248], [290, 222], [330, 250]].map(([x, y], i) => T(x, y, 1, cherry(0, 0, 1), { c: 'bob', d: i * .2 })).join('')) + bang(80, 150, .8) },
      { en: ['[Fish|fish] helps.', '“I can [catch] them!”', '[Fish|fish] jumps and [catch|catch]es the [cherry|cherry]s.'], zh: ['魚來幫忙。', '「我可以接住它們！」', '魚跳起來接住了櫻桃。'],
        art: () => seaSurf({ y: 200 }) + hot('fish', '魚', T(220, 120, 1.1, fishC('joy', '#ffb43a'), { r: -20, c: 'bob' })) + hot('catch', '接住', cherry(170, 100, 1) + cherry(270, 86, 1)) + `<path d="M180 200 Q200 150 216 130" stroke="#fff" stroke-width="3" stroke-dasharray="5 7" fill="none"/>` + bubbles(200, 214, 6) },
      { en: ['They sit on a [bench].', 'They eat [cherry|cherry] pie together.'], zh: ['他們坐在長椅上。', '一起吃櫻桃派。'],
        art: () => meadow() + hot('bench', '長椅', bench(200, 252, 1.4)) + hot('chick', '小雞', T(160, 210, .9, chick('joy'))) + hot('fish', '魚', T(250, 186, .7, fishC('joy', '#ffb43a'))) + T(206, 196, .6, plate(0, 0, 1, '<path d="M-20 0 A20 14 0 0 1 20 0Z" fill="#e8a24c"/>' + cherry(0, -12, .6))) + heart(200, 120) },
      { en: ['Chick gets a [brush].', 'She paints a new sign: “Chick and [Fish|fish]’s [Shop|shop]!”'], zh: ['小雞拿了一支刷子。', '她畫了新招牌：「小雞和魚的店！」'],
        art: () => meadow({ flowers: false }) + shopFront(200, 214, 1.2, 'CHICK & FISH', '#d62839', cherry(-40, -6, 1) + cherry(0, -6, 1) + cherry(40, -6, 1)) + hot('brush', '刷子', `<g transform="translate(300 80)">${brushP(40, '#d62839')}</g>`) + hot('chick', '小雞', T(310, 262, 1, chick('joy'))) + sparkle(110, 50) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the cherry.', z: '哪一個是 cherry？', say: 'cherry', opts: [['cherry', () => cherry(60, 130, 2.6), true], ['fish', () => T(60, 120, 1.2, fishC('happy'))], ['brush', () => `<g transform="translate(60 140)">${brushP(30, '#d62839').replace('rotate(30)', 'rotate(30) scale(2)')}</g>`]] },
      { type: 'pic', q: 'Who comes on the ship?', z: '誰坐船來了？', opts: [['fish', () => T(60, 120, 1.2, fishC('joy')), true], ['king', () => T(60, 200, .7, kid({ adult: 1, beard: 1, top: '#8a63d2', hat: crownHat() }))], ['frog', () => T(60, 160, 1.3, frog('happy'))]] },
      { type: 'txt', q: 'What does Fish catch?', z: '魚接住了什麼？', opts: [['The cherries.', '櫻桃。', true], ['A ship.', '一艘船。'], ['A bench.', '一張長椅。']] }
    ]
  },
  {
    id: 'whale6', day: 5, c: '#2f6b8f', age: '6 歲', unit: 'Phonics Unit 8 · th wh', zhT: '小白鯨洗澡',
    words: ['whale', 'white', 'bath', 'thick', 'teeth', 'whisper', 'wheel', 'thumb'],
    pages: [
      { en: ['The Little [White|white] [Whale|whale]'], zh: ['小白鯨'],
        art: () => seaSurf({ y: 150 }) + hot('whale', '鯨魚', T(200, 226, 1.4, whale('joy', { spout: 1 }), { c: 'bob' })) },
      { en: ['Wes is a [white] [whale].', 'He does not like his [bath].'], zh: ['魏斯是一隻白色的鯨魚。', '他不喜歡洗澡。'],
        art: () => seaSurf({ y: 150 }) + hot('whale', '鯨魚', T(210, 230, 1.3, whale('bored'))) + say(110, 90, 'No bath!', { tail: 30, tl: 10 }) },
      { en: ['“Time for your [bath]!” says Mom.', 'Mom makes [thick] bubbles.'], zh: ['「洗澡時間到了！」媽媽說。', '媽媽做出厚厚的泡泡。'],
        art: () => seaSurf({ y: 150 }) + hot('Mom', '媽媽', T(140, 236, 1.5, whale('happy', { c: '#dce8f3' }))) + hot('whale', '鯨魚', T(300, 240, .9, whale('worried'))) + hot('thick', '厚厚的', bubbles(220, 150, 12, 1.4)) },
      { en: ['Splash! Wes jumps in.', 'The bubbles are fun!'], zh: ['嘩啦！魏斯跳了進去。', '泡泡好好玩！'],
        art: () => seaSurf({ y: 170 }) + bubbles(200, 170, 16, 1.5) + hot('whale', '鯨魚', T(210, 210, 1.2, whale('joy', { spout: 1 }), { r: -10 })) + bang(310, 100, .8) },
      { en: ['Next, Wes brushes his [teeth].', 'Brush, brush, brush.'], zh: ['接著，魏斯刷牙。', '刷、刷、刷。'],
        art: () => seaSurf({ y: 150 }) + hot('whale', '鯨魚', T(220, 232, 1.4, whale('joy'))) + hot('teeth', '牙齒', toothB(140, 160, 1.6)) + bubbles(150, 150, 5) },
      { en: ['Wes sees a [wheel] on the sand.', 'It is from an old ship.'], zh: ['魏斯在沙子上看到一個輪子。', '它是一艘舊船上的。'],
        art: () => seaBg() + hot('wheel', '輪子', shipWheel(260, 220, 1.3)) + hot('whale', '鯨魚', T(140, 170, 1, whale('surprised'), { c: 'drift' })) + smallFish(320, 100, 1) + smallFish(60, 230, .8, '#ff8fb1', .4) },
      { en: ['Wes gives a [whisper]:', '“Mom, look!”', 'Mom gives him a [thumb|thumb]s up.'], zh: ['魏斯小聲地說：', '「媽媽，你看！」', '媽媽對他比了個讚。'],
        art: () => seaBg() + shipWheel(300, 230, 1) + hot('Mom', '媽媽', T(130, 176, 1.3, whale('happy', { c: '#dce8f3' }))) + hot('thumb', '大拇指', `<g transform="translate(60 92)"><rect x="-10" y="-4" width="22" height="24" rx="6" fill="#ffd23f"/><rect x="-6" y="-26" width="9" height="26" rx="4.5" fill="#ffd23f"/></g>`) + hot('whale', '鯨魚', T(270, 150, .8, whale('joy'))) + hot('whisper', '小聲說', say(290, 62, 'Mom, look!', { s: 11 })) },
      { en: ['Now Wes is clean and [white].', 'He loves his [bath]!'], zh: ['現在魏斯又乾淨又白。', '他愛上洗澡了！'],
        art: () => seaSurf({ y: 150 }) + bubbles(200, 140, 8) + hot('whale', '鯨魚', T(200, 228, 1.4, whale('joy', { spout: 1 }), { c: 'bob' })) + sparkle(110, 100) + sparkle(300, 120, .8, '#fff', .4) + heart(270, 60) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the whale.', z: '哪一個是 whale？', say: 'whale', opts: [['whale', () => T(64, 160, .7, whale('happy')), true], ['fish', () => T(60, 120, 1.2, fishC('happy'))], ['crab', () => T(60, 160, 1.2, crab('happy'))]] },
      { type: 'pic', q: 'What does Wes find on the sand?', z: '魏斯在沙子上找到什麼？', opts: [['a wheel', () => shipWheel(60, 120, 1.4), true], ['a ring', () => ringP(60, 120, 2.4)], ['a drum', () => drumS(60, 150, 1.4)]] },
      { type: 'txt', q: 'How does Wes feel at the end?', z: '最後魏斯覺得怎麼樣？', opts: [['He loves his bath.', '他愛上洗澡了。', true], ['He is angry.', '他很生氣。'], ['He is sleepy.', '他很想睡。']] }
    ]
  },
  {
    id: 'clam6', day: 6, c: '#e0457b', age: '6 歲', unit: 'Phonics Unit 1 · bl cl fl', zhT: '蛤蜊克拉的生日',
    words: ['clam', 'clock', 'blue', 'black', 'flag', 'flame', 'clap', 'flute'],
    pages: [
      { en: ['[Clam|clam]’s Birthday'], zh: ['蛤蜊克拉的生日'],
        art: () => seaBg() + hot('clam', '蛤蜊', T(200, 252, 1.8, clam('joy', { open: 1, pearl: 1 }), { c: 'bob' })) + hot('flag', '旗子', flagS(90, 250, 1.2) + flagS(320, 250, 1.1)) + smallFish(300, 90, 1) },
      { en: ['Today is [Clam|clam]’s birthday.', 'But no one comes.', '[Clam|clam] is sad.'], zh: ['今天是蛤蜊克拉的生日。', '可是沒有人來。', '克拉好難過。'],
        art: () => seaBg() + hot('clam', '蛤蜊', T(200, 252, 1.8, clam('sad'))) },
      { en: ['[Clam|clam] looks at the [clock].', 'Tick, tock.'], zh: ['克拉看著時鐘。', '滴答、滴答。'],
        art: () => seaBg() + hot('clock', '時鐘', clockA(270, 230, 1.4)) + hot('clam', '蛤蜊', T(140, 252, 1.6, clam('worried'))) },
      { en: ['Then a [blue] fish swims by.', 'And a [black] fish swims by.', 'They have a [flag].'], zh: ['接著一條藍色的魚游過來。', '還有一條黑色的魚游過來。', '他們拿著一面旗子。'],
        art: () => seaBg() + hot('blue', '藍色', T(120, 110, 1.1, fishC('joy', '#3aa8f0', { d: '#2e7fc0' }), { c: 'drift' })) + hot('black', '黑色', T(260, 140, 1.1, fishC('joy', '#3b3f52', { d: '#272241' }), { c: 'drift', d: .5 })) + hot('flag', '旗子', `<path d="M146 110 L230 136" stroke="#7a5230" stroke-width="2"/><path d="M160 116 L174 120 L170 132 Z M182 122 L196 126 L192 138Z M204 128 L218 132 L214 144Z" fill="#ffd23f"/>`) + T(200, 252, 1.2, clam('surprised')) },
      { en: ['“Surprise!”', 'They bring a cake with a [flame].'], zh: ['「驚喜！」', '他們帶來一個點著蠟燭的蛋糕。'],
        art: () => seaBg() + hot('flame', '火焰', candleCake(200, 220, 1.3)) + T(90, 120, 1, fishC('joy', '#3aa8f0', { d: '#2e7fc0' })) + T(320, 110, 1, fishC('joy', '#3b3f52', { d: '#272241' })) + hot('clam', '蛤蜊', T(320, 256, 1, clam('joy', { open: 1 }))) + bang(110, 220, .9, '!') },
      { en: ['[Clam|clam] blows out the [flame].', 'Everyone [clap|clap]s.', 'Clap, clap, clap!'], zh: ['克拉吹熄蠟燭。', '大家都拍手。', '啪、啪、啪！'],
        art: () => seaBg() + candleCake(220, 220, 1.3, false) + hot('clam', '蛤蜊', T(120, 256, 1.4, clam('joy', { open: 1 }))) + hot('clap', '拍手', bang(70, 120, .8, 'CLAP') + bang(330, 110, .8, 'CLAP')) + T(310, 160, .8, fishC('joy', '#3aa8f0', { d: '#2e7fc0' })) },
      { en: ['An owl plays the [flute].', 'They sing and dance.'], zh: ['一隻貓頭鷹吹笛子。', '大家又唱又跳。'],
        art: () => seaBg() + hot('owl', '貓頭鷹', T(200, 252, 1.1, owl('sing', { flute: 1 }) + '<path d="M-26 -70 Q0 -90 26 -70" stroke="#3aa8f0" stroke-width="5" fill="none"/>')) + hot('flute', '笛子', '<rect x="196" y="160" width="70" height="20" fill="transparent"/>') + note(290, 120) + note(320, 90, 1, '#e0457b', .3) + T(90, 140, .9, fishC('joy', '#3b3f52', { d: '#272241' }), { c: 'bob' }) },
      { en: ['“This is the best birthday!” says [Clam|clam].'], zh: ['「這是最棒的生日！」克拉說。'],
        art: () => seaBg() + flagS(70, 250, 1.1) + flagS(330, 250, 1.1) + hot('clam', '蛤蜊', T(200, 252, 1.8, clam('joy', { open: 1, pearl: 1 }), { c: 'bob' })) + heart(140, 110) + heart(260, 100, 1, .4) + sparkle(200, 60) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the clock.', z: '哪一個是 clock？', say: 'clock', opts: [['clock', () => clockA(60, 160, 1.4), true], ['flag', () => flagS(50, 170, 1.5)], ['clam', () => T(60, 150, 1.4, clam('happy'))]] },
      { type: 'pic', q: 'What color is the first fish?', z: '第一條魚是什麼顏色？', opts: [['blue', () => T(60, 120, 1.2, fishC('happy', '#3aa8f0', { d: '#2e7fc0' })), true], ['black', () => T(60, 120, 1.2, fishC('happy', '#3b3f52', { d: '#272241' }))], ['pink', () => T(60, 120, 1.2, fishC('happy', '#ff8fb1', { d: '#e0457b' }))]] },
      { type: 'txt', q: 'Why is Clam sad at first?', z: '一開始克拉為什麼難過？', opts: [['No one comes.', '沒有人來。', true], ['The cake is bad.', '蛋糕不好吃。'], ['The clock is broken.', '時鐘壞了。']] }
    ]
  },
  {
    id: 'brick6', day: 7, c: '#c8553a', age: '6 歲', unit: 'Phonics Unit 2 · br cr fr', zhT: '青蛙的磚頭屋',
    words: ['frog', 'brick', 'frost', 'front', 'frame', 'crib', 'brave'],
    pages: [
      { en: ['[Frog|frog]’s [Brick|brick] House'], zh: ['青蛙的磚頭屋'],
        art: () => meadow() + hot('brick', '磚頭', brickWall(120, 214, 160, 100)) + '<path d="M110 114 L200 60 L290 114Z" fill="#7a4a25"/><rect x="180" y="160" width="40" height="54" rx="4" fill="#a8693a"/>' + hot('frog', '青蛙', T(320, 256, 1.2, frog('joy'), { c: 'bob' })) },
      { en: ['It is cold.', 'There is [frost] on the grass.', '[Frog|frog] is cold, too.'], zh: ['天氣好冷。', '草地上結了霜。', '青蛙也好冷。'],
        art: () => skyBg({ sun: false }) + grass(214, '#cfe7d9', '#bcdcc9') + hot('frost', '霜', frost(80, 236, 1.4) + frost(150, 250, 1) + frost(290, 240, 1.3) + frost(350, 258, 1)) + hot('frog', '青蛙', T(220, 256, 1.4, frog('scared'), { c: 'shake' })) + snowFall(10) },
      { en: ['“I will make a house,” says [Frog|frog].', '[Frog|frog] gets a [brick].'], zh: ['「我要蓋一間房子。」青蛙說。', '青蛙拿來一塊磚頭。'],
        art: () => meadow({ flowers: false }) + hot('brick', '磚頭', '<rect x="210" y="150" width="56" height="28" rx="3" fill="#c8553a"/><rect x="320" y="230" width="56" height="28" rx="3" fill="#c8553a"/><rect x="330" y="204" width="56" height="28" rx="3" fill="#c8553a"/>') + hot('frog', '青蛙', T(170, 256, 1.4, frog('happy'))) },
      { en: ['One [brick], two [brick|brick]s, three [brick|brick]s!', 'Up goes the wall.'], zh: ['一塊、兩塊、三塊磚頭！', '牆越蓋越高。'],
        art: () => meadow({ flowers: false }) + hot('brick', '磚頭', brickWall(140, 214, 160, 64)) + hot('frog', '青蛙', T(100, 256, 1.2, frog('joy'), { c: 'bob' })) + '<rect x="200" y="122" width="40" height="20" rx="3" fill="#c8553a"/>' + `<path d="M140 120 q20 -20 40 0" stroke="#fff" stroke-width="3" fill="none"/>` },
      { en: ['He puts a door in the [front].'], zh: ['他在前面裝了一扇門。'],
        art: () => meadow({ flowers: false }) + brickWall(120, 214, 160, 100) + '<path d="M110 114 L200 60 L290 114Z" fill="#7a4a25"/>' + hot('front', '前面', '<rect x="180" y="160" width="40" height="54" rx="4" fill="#a8693a"/><circle cx="212" cy="190" r="3" fill="#ffd23f"/>') + hot('frog', '青蛙', T(310, 256, 1.2, frog('joy'))) },
      { en: ['Inside, he puts a [frame] on the wall.', 'It is a picture of Mom.'], zh: ['他在屋子裡的牆上掛一個相框。', '裡面是媽媽的照片。'],
        art: () => roomBg({ wall: '#fde8d4' }) + hot('frame', '相框', picFrame(280, 110, 1.4, '<rect x="-28" y="-24" width="56" height="44" fill="#bfe6ff"/>' + T(0, 18, .7, frog('happy')))) + hot('frog', '青蛙', T(160, 262, 1.4, frog('happy'))) },
      { en: ['Mom comes with Baby [Frog|frog].', 'Baby sleeps in a [crib].'], zh: ['媽媽帶著青蛙寶寶來了。', '寶寶睡在嬰兒床裡。'],
        art: () => roomBg({ wall: '#fde8d4' }) + fireplace(320, 214, .7) + hot('crib', '嬰兒床', crib(200, 262, 1.2, T(0, -30, .7, frog('sleep')))) + zzz(200, 150) + hot('Mom', '媽媽', T(90, 262, 1.3, frog('happy'))) },
      { en: ['“You are so [brave], [Frog|frog]!”', 'Now they are warm in the [brick] house.'], zh: ['「青蛙，你好勇敢！」', '現在他們在磚頭屋裡暖呼呼的。'],
        art: () => skyBg({ night: 1 }) + grass(214, '#3c6b4f', '#335e45') + brickWall(120, 214, 160, 100) + '<path d="M110 114 L200 60 L290 114Z" fill="#7a4a25"/><rect x="140" y="140" width="34" height="30" fill="#ffe680"/><rect x="226" y="140" width="34" height="30" fill="#ffe680"/>' + hot('frog', '青蛙', T(200, 214, .8, frog('joy'))) + heart(200, 40) }
    ],
    quiz: [
      { type: 'pic', q: 'Tap the brick.', z: '哪一個是 brick？', say: 'brick', opts: [['brick', () => '<rect x="22" y="104" width="76" height="36" rx="4" fill="#c8553a"/>', true], ['frame', () => picFrame(60, 120, 1.2)], ['crib', () => crib(60, 170, .9)]] },
      { type: 'pic', q: 'Where does Baby Frog sleep?', z: '青蛙寶寶睡在哪裡？', opts: [['in a crib', () => crib(60, 170, .9, T(0, -30, .6, frog('sleep'))), true], ['in a tank', () => tank(60, 170, .8)], ['on a bench', () => bench(60, 160, .9)]] },
      { type: 'txt', q: 'Why does Frog make a house?', z: '青蛙為什麼要蓋房子？', opts: [['It is cold.', '天氣很冷。', true], ['It is hot.', '天氣很熱。'], ['He is bored.', '他很無聊。']] }
    ]
  }
);
