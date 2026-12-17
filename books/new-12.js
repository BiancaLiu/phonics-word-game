/* 12 歲・閱讀高手：每天一本新書（day = 第幾天開放）。單字來自單字樂園 Our World 5，用過去式說故事。畫圖工具在 kit.js、kit2.js */
(() => {
  const ava = (m = 'happy', o = {}) => kid({ hs: 'pony', hair: '#2a1d16', top: '#2e8b8f', bot: '#33465a', skin: '#e9b48a', m, ...o });
  const max = (m = 'happy', o = {}) => kid({ hs: 'short', hair: '#7a4a25', top: '#ef8a3a', bot: '#33465a', m, ...o });
  const drRao = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bun', hair: '#2a1d16', top: '#5cc35a', bot: '#33465a', skin: '#b8794a', glasses: 1, coat: '#fff', m, ...o });
  const grandma = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bun', hair: '#c9ccd6', top: '#d6336c', skirt: '#8a63d2', glasses: 1, m, ...o });
  const jungle = () => skyBg({ hills: false }) + `<rect y="190" width="400" height="90" fill="#6aa84f"/><path d="M0 190 Q60 150 120 180 Q200 130 280 176 Q340 150 400 170 V200 H0Z" fill="#3e8a3a"/>` + tree(40, 200, 1.2, '#2f7a3a') + tree(360, 200, 1.1, '#2f7a3a');

  (window.STORIES = window.STORIES || []).push(
    {
      id: 'bot12', day: 1, c: '#4f9e3a', age: '12 歲', unit: 'Our World 5 · Unit 6 Amazing Plants!', zhT: '植物學家的筆記本',
      words: ['botanist', 'pitcher plant', 'attract', 'nutrient', 'absorb', 'adapt', 'survival', 'strategy', 'thrive'],
      pages: [
        { en: ['The [Botanist|botanist]’s Notebook'], zh: ['植物學家的筆記本'],
          art: () => jungle() + hot('pitcher plant', '豬籠草', pitcher(220, 250, 1.6) + pitcher(270, 256, 1.2)) + hot('notebook', '筆記本', notepad(110, 140, 1.4, 5)) },
        { en: ['Last summer, Ava traveled with her aunt, Dr. Rao.', 'Dr. Rao is a [botanist]. She studies plants.'], zh: ['去年夏天，艾娃和她的阿姨饒博士一起去旅行。', '饒博士是植物學家，她研究植物。'],
          art: () => jungle() + hot('botanist', '植物學家', T(250, 262, 1.05, drRao('happy', { arm: 'point' }))) + hot('ava', '艾娃', T(130, 262, 1, ava('joy', { backpack: '#ffb43a' }))) },
        { en: ['In the rainforest, they found a strange plant.', 'It looked like a cup. It was a [pitcher plant].'], zh: ['在雨林裡，她們發現一種奇怪的植物。', '它看起來像一個杯子，那是豬籠草。'],
          art: () => jungle() + hot('pitcher plant', '豬籠草', pitcher(220, 256, 2.2)) + hot('ava', '艾娃', T(100, 262, 1, ava('surprised'))) + tx(300, 120, '!', { s: 34, c: '#4f9e3a' }) },
        { en: ['Its bright color and sweet smell [attract]ed insects.', 'An ant climbed up and slipped inside.'], zh: ['它鮮豔的顏色和甜甜的味道吸引了昆蟲。', '一隻螞蟻爬上去，滑了進去。'],
          art: () => jungle() + pitcher(200, 262, 2.4) + hot('ant', '螞蟻', ant(196, 130, 1.4)) + `<path d="M240 150 q10 -14 0 -28 m12 30 q10 -14 0 -28" stroke="#ff8fb1" stroke-width="3" fill="none" opacity=".8"/>` },
        { en: ['“The plant gets [nutrient|nutrient]s from the insects,” Dr. Rao explained.', '“It [absorb]s them through its leaves.”'], zh: ['饒博士解釋：「這種植物從昆蟲身上得到養分。」', '「它用葉子吸收這些養分。」'],
          art: () => jungle() + pitcher(280, 262, 2) + hot('botanist', '植物學家', T(140, 262, 1.05, drRao('happy', { arm: 'point' }))) + say(220, 60, 'Nutrients!', { tail: -30 }) },
        { en: ['The soil there was poor, so the plant had to [adapt].', 'Eating insects was its [survival] [strategy].'], zh: ['那裡的土壤很貧瘠，所以植物必須適應。', '吃昆蟲就是它的生存策略。'],
          art: () => skyBg() + `<rect y="170" width="400" height="110" fill="#8a5a34"/>` + pitcher(200, 200, 1.5) + hot('strategy', '策略', notepad(320, 110, 1.3, 0) + tx(320, 96, 'poor soil', { s: 11 }) + tx(320, 116, '↓', { s: 14 }) + tx(320, 136, 'eat bugs!', { s: 11, c: '#4f9e3a' })) + tx(110, 240, 'poor soil', { s: 14, c: '#fff' }) },
        { en: ['Ava drew the plant in her notebook.', 'She wrote, “Plants are clever!”'], zh: ['艾娃把這株植物畫在筆記本上。', '她寫下：「植物好聰明！」'],
          art: () => jungle() + hot('notebook', '筆記本', notepad(260, 150, 1.8, 0) + pitcher(260, 166, .7) + tx(260, 100, 'Plants are clever!', { s: 9, f: 'Andika' })) + hot('ava', '艾娃', T(130, 262, 1.05, ava('happy', { arm: 'hold', item: `<path d="M0 0 L16 -20" stroke="#ffb43a" stroke-width="4"/>` }))) },
        { en: ['Now Ava grows plants at home.', 'They [thrive] in her sunny window. Maybe she will be a botanist too!'], zh: ['現在艾娃在家裡種植物。', '它們在她陽光充足的窗邊長得很好。也許她以後也會當植物學家！'],
          art: () => roomBg({ wall: '#eaf7e4', winX: 230 }) + table(280, 262, 1.1) + potPlant(250, 198, 1) + pitcher(310, 200, .7) + hot('ava', '艾娃', T(120, 262, 1.1, ava('joy', { arm: 'wave' }))) + sparkle(280, 80, .8) + heart(170, 70) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the pitcher plant.', z: '哪一個是 pitcher plant？', say: 'pitcher plant', opts: [['pitcher plant', () => pitcher(60, 120, 1.2), true], ['Venus flytrap', () => flytrap(60, 120, 1)], ['sprout', () => sprout(60, 110, 2.4)]] },
        { type: 'txt', q: 'How does the pitcher plant get nutrients?', z: '豬籠草怎麼得到養分？', opts: [['from insects', '從昆蟲身上', true], ['from the rain', '從雨水'], ['from rocks', '從石頭']] },
        { type: 'txt', q: 'Why did the plant have to adapt?', z: '這種植物為什麼必須適應？', opts: [['The soil was poor.', '土壤很貧瘠。', true], ['It was too cold.', '天氣太冷。'], ['It had no leaves.', '它沒有葉子。']] }
      ]
    },
    {
      id: 'land12', day: 2, c: '#7a8a4a', age: '12 歲', unit: 'Our World 5 · Unit 8 Reduce, Reuse, Recycle', zhT: '垃圾山變藝術展',
      words: ['landfill', 'environment', 'food scraps', 'compost', 'conserve', 'energy-efficient', 'renewable', 'found art', 'exhibition'],
      pages: [
        { en: ['From [Landfill|landfill] to Art'], zh: ['垃圾山變藝術展'],
          art: () => landfillBg() + hot('art', '藝術', boxRobot(200, 262, 1.3, 'joy')) + sparkle(130, 90, .8) },
        { en: ['Max’s class visited a [landfill].', 'Trucks dumped mountains of trash there every day.'], zh: ['麥克斯的班級去參觀垃圾掩埋場。', '卡車每天都在那裡倒下一座座垃圾山。'],
          art: () => landfillBg() + hot('truck', '卡車', truck(260, 262, 1.1, '#5a8a3a')) + hot('max', '麥克斯', T(90, 262, 1, max('surprised'))) },
        { en: ['“Too much trash hurts our [environment],” the guide said.', 'Max felt worried.'], zh: ['導覽員說：「太多垃圾會傷害我們的環境。」', '麥克斯覺得很擔心。'],
          art: () => landfillBg() + hot('guide', '導覽員', T(250, 262, 1.05, kid({ adult: 1, hs: 'short', top: '#5a8a3a', cap: '#3e6230', m: 'worried', arm: 'point' }))) + T(110, 262, 1, max('worried')) + bird(330, 70, 1, '#9fa4b5', 'sad') },
        { en: ['At home, Max started to change things.', 'He put [food scraps] in a bin to make [compost].'], zh: ['回到家，麥克斯開始做一些改變。', '他把廚餘放進桶子裡做堆肥。'],
          art: () => outside('sun') + hot('compost', '堆肥', compostBin(240, 262, 1.4)) + hot('food scraps', '廚餘', scraps(170, 230, 1.6)) + hot('max', '麥克斯', T(100, 262, 1.05, max('happy', { arm: 'hold' }))) + sprout(320, 262, 1.4) },
        { en: ['He learned to [conserve] water and power.', 'His family bought [energy-efficient] lights.'], zh: ['他學會節約用水和用電。', '他家買了節能燈。'],
          art: () => kitchenBg() + hot('energy-efficient', '節能', `<g transform="translate(200 40)"><path d="M0 0 V20" stroke="#555b70" stroke-width="3"/><circle cy="34" r="16" fill="#fff4c2"/><path d="M-6 30 q6 8 12 0" stroke="#e9a800" stroke-width="2" fill="none"/><g class="pulse"><circle cy="34" r="28" fill="#ffd23f" opacity=".25"/></g></g>`) + hot('max', '麥克斯', T(110, 262, 1.05, max('happy', { arm: 'point' }))) + `<g transform="translate(300 160)"><rect x="-26" y="-6" width="52" height="10" rx="4" fill="#c9ccd6"/><path d="M14 4 v14" stroke="#9fa4b5" stroke-width="4"/>${drop(14, 26, 1.2)}<path d="M-18 -10 l10 -6" stroke="#ef5a3c" stroke-width="3"/></g>` },
        { en: ['On the roof, they put solar panels.', 'Sunlight is a [renewable] energy.'], zh: ['他們在屋頂上裝了太陽能板。', '陽光是一種可再生能源。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#8fd16a"/>` + house(200, 250, 2.2) + hot('renewable', '可再生', solarPanel(170, 112, 1.1) + solarPanel(230, 112, 1.1)) + windmill(340, 240, .9) },
        { en: ['Then Max had an idea.', 'He collected old cans and boxes and made [found art].'], zh: ['接著麥克斯想到一個點子。', '他收集舊罐子和箱子，做成拾得藝術。'],
          art: () => roomBg({ wall: '#f4efe2', win: false }) + hot('found art', '拾得藝術', boxRobot(240, 262, 1.3, 'joy')) + can(320, 262, 1.2) + can(340, 262, 1.2, '#3aa8f0') + hot('max', '麥克斯', T(120, 262, 1.05, max('joy', { arm: 'cheer' }))) },
        { en: ['His school held an art [exhibition].', 'People were amazed at what trash could become!'], zh: ['他的學校辦了一場藝術展覽。', '大家都很驚訝垃圾竟然可以變成這樣！'],
          art: () => roomBg({ wall: '#fff', win: false }) + hot('exhibition', '展覽', picFrame(110, 120, 1.1, can(0, 10, .9) + can(14, 10, .9, '#3aa8f0')) + picFrame(300, 120, 1.1, bottle(0, 18, .9))) + boxRobot(200, 262, 1.1, 'joy') + T(90, 262, .9, max('joy')) + T(320, 262, .9, kid({ adult: 1, hs: 'curly', top: '#8a63d2', m: 'surprised' })) + sparkle(200, 60, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'Where do food scraps go?', z: '廚餘要放到哪裡？', opts: [['the compost bin', () => compostBin(60, 120, 1.2), true], ['the landfill', () => truck(60, 110, .7, '#5a8a3a')], ['the river', () => '<rect x="0" y="50" width="120" height="60" fill="#3aa8f0"/>']] },
        { type: 'txt', q: 'Why was Max worried at the landfill?', z: '麥克斯在掩埋場為什麼擔心？', opts: [['Trash hurts the environment.', '垃圾會傷害環境。', true], ['He lost his bag.', '他的包包不見了。'], ['The truck was late.', '卡車遲到了。']] },
        { type: 'txt', q: 'What did Max make from old cans and boxes?', z: '麥克斯用舊罐子和箱子做了什麼？', opts: [['found art', '拾得藝術', true], ['compost', '堆肥'], ['solar panels', '太陽能板']] }
      ]
    },
    {
      id: 'eco12', day: 3, c: '#1f9bb8', age: '12 歲', unit: 'Our World 5 · Unit 9 Cool Vacations', zhT: '生態之旅去浮潛',
      words: ['passport', 'ecotour', 'go snorkeling', 'stingray', 'wildlife', 'respectful', 'souvenir', 'tourism', 'recommend'],
      pages: [
        { en: ['An [Ecotour|ecotour] Under the Sea'], zh: ['生態之旅去浮潛'],
          art: () => seaBg() + hot('stingray', '魟魚', stingray(200, 140, 1.6)) + smallFish(90, 90) + smallFish(320, 200, 1, '#ff8fb1') },
        { en: ['Last spring, Ava packed her suitcase and her [passport].', 'Her family flew to an island.'], zh: ['去年春天，艾娃整理好行李箱和護照。', '她和家人搭飛機去一座島。'],
          art: () => roomBg({ wall: '#e3f5f2', winX: 260 }) + hot('suitcase', '行李箱', suitcase(200, 262, 1.6)) + hot('passport', '護照', passport(290, 200, 1.4)) + hot('ava', '艾娃', T(100, 262, 1.05, ava('joy'))) },
        { en: ['They joined an [ecotour].', 'The guide taught them about the ocean.'], zh: ['他們參加了一個生態之旅。', '導遊教他們認識海洋。'],
          art: () => skyBg({ hills: false }) + `<rect y="130" width="400" height="80" fill="#3aa8f0"/><path d="M0 200 Q100 190 200 200 T400 198 V280 H0Z" fill="#f2dca8"/>` + hot('guide', '導遊', T(260, 262, 1.05, kid({ adult: 1, hs: 'curly', skin: '#8a5a34', top: '#1f9bb8', shorts: 1, cap: '#ffd23f', m: 'happy', arm: 'point' }))) + T(110, 262, 1, ava('happy', { shorts: 1 })) },
        { en: ['They put on masks and went snorkeling.', 'Ava wanted to [go snorkeling] every day!'], zh: ['他們戴上面罩，去浮潛。', '艾娃想要每天都去浮潛！'],
          art: () => seaBg() + hot('ava', '艾娃', T(200, 150, 1.1, ava('joy', { hat: mask, arm: 'up' }), { r: 80 })) + bubbles(250, 110, 6) + smallFish(320, 200) },
        { en: ['A [stingray] glided under her.', 'It was flat and very calm.'], zh: ['一隻魟魚從她下面滑過。', '牠扁扁的，非常平靜。'],
          art: () => seaBg() + hot('stingray', '魟魚', T(200, 200, 1.6, stingray(0, 0, 1), { c: 'drift' })) + T(200, 70, .7, ava('surprised', { hat: mask }), { r: 80 }) },
        { en: ['“Look, but don’t touch the [wildlife],” the guide said.', '“We must be [respectful].”'], zh: ['導遊說：「可以看，但不要碰野生動物。」', '「我們要有禮貌、懂得尊重。」'],
          art: () => seaBg() + coral(80, 262) + coral(320, 262, '#ffb43a') + hot('wildlife', '野生動物', smallFish(150, 160) + smallFish(250, 120, 1, '#ff8fb1') + stingray(220, 220, .8)) + say(200, 50, 'Don’t touch!', { tail: 0 }) },
        { en: ['Ava bought a [souvenir] made by a local artist.', 'Good [tourism] helps the people who live there.'], zh: ['艾娃買了一個當地藝術家做的紀念品。', '好的觀光能幫助住在那裡的人。'],
          art: () => outside('sun') + hot('souvenir', '紀念品', `<g transform="translate(200 160)"><path d="M-20 20 Q-30 -10 0 -26 Q30 -10 20 20Z" fill="#f2d2b0"/><path d="M-14 4 q14 -12 28 0" stroke="#1f9bb8" stroke-width="3" fill="none"/>${stingray(0, -4, .25)}</g>`) + hot('ava', '艾娃', T(100, 262, 1.05, ava('joy', { arm: 'point' }))) + T(310, 262, 1, kid({ adult: 1, hs: 'bun', skin: '#8a5a34', top: '#ffb43a', skirt: '#ef5a3c', m: 'joy' })) },
        { en: ['At home, Ava wrote a travel review.', '“I [recommend] this ecotour to everyone!”'], zh: ['回家後，艾娃寫了一篇旅遊心得。', '「我推薦大家參加這個生態之旅！」'],
          art: () => roomBg({ wall: '#e3f5f2', winX: 260 }) + desk(200, 262, 1.6, screen(0, -10, .9, `<rect width="88" height="54" fill="#fff"/>${tx(44, 20, '★★★★★', { s: 12, c: '#ffb43a' })}${tx(44, 40, 'I recommend it!', { s: 8, f: 'Andika' })}`)) + hot('ava', '艾娃', T(100, 262, 1.05, ava('joy'))) + heart(300, 80) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the stingray.', z: '哪一個是 stingray？', say: 'stingray', opts: [['stingray', () => stingray(60, 70, 1), true], ['fish', () => T(60, 70, 1.2, fishC('happy'))], ['passport', () => passport(60, 70, 1.6)]] },
        { type: 'txt', q: 'What did the guide say about the wildlife?', z: '導遊對野生動物說了什麼？', opts: [['Look, but don’t touch.', '可以看，但不要碰。', true], ['Feed them bread.', '餵牠們麵包。'], ['Take them home.', '把牠們帶回家。']] },
        { type: 'txt', q: 'Who made Ava’s souvenir?', z: '艾娃的紀念品是誰做的？', opts: [['a local artist', '一位當地藝術家', true], ['the guide', '導遊'], ['Ava’s dad', '艾娃的爸爸']] }
      ]
    },
    {
      id: 'weave12', day: 4, c: '#d6336c', age: '12 歲', unit: 'Our World 5 · Unit 5 Art Lost and Found', zhT: '奶奶的織布機',
      words: ['weave', 'tradition', 'generation', 'pass down', 'pottery', 'clay', 'handcrafted', 'embroidery', 'pride', 'culture'],
      pages: [
        { en: ['Grandma’s Loom'], zh: ['奶奶的織布機'],
          art: () => roomBg({ wall: '#fbe9ef', winX: 270 }) + hot('loom', '織布機', loom(180, 262, 1.4, .7)) + T(310, 262, 1, grandma('joy')) },
        { en: ['When Max visited his grandma, she showed him her loom.', '“I [weave] cloth,” she said.'], zh: ['麥克斯去看奶奶時，奶奶給他看她的織布機。', '「我會織布。」她說。'],
          art: () => roomBg({ wall: '#fbe9ef', winX: 270 }) + loom(200, 262, 1.3, .5) + hot('grandma', '奶奶', T(320, 262, 1, grandma('happy', { arm: 'point' }))) + hot('max', '麥克斯', T(80, 262, .95, max('surprised'))) },
        { en: ['Weaving was a family [tradition].', 'Her mother taught her when she was young.'], zh: ['織布是家族的傳統。', '奶奶小時候，她的媽媽教她織布。'],
          art: () => roomBg({ wall: '#f4e3c9', win: false }) + hot('photo', '老照片', picFrame(200, 130, 1.6, T(-16, 30, .3, kid({ adult: 1, hs: 'bun', hair: '#555b70', top: '#8a7f9e', skirt: '#555b70' })) + T(16, 30, .22, kid({ hs: 'pony', top: '#c9ccd6', skirt: '#8a7f9e' })))) + T(90, 262, .9, grandma('happy')) },
        { en: ['“Each [generation] learns from the one before,” Grandma said.', '“We [pass down] our skills.”'], zh: ['奶奶說：「每一代都向上一代學習。」', '「我們把技藝傳承下去。」'],
          art: () => roomBg({ wall: '#fbe9ef', win: false }) + hot('generation', '世代', [[80, 1.1, grandma('happy')], [200, 1, kid({ adult: 1, hs: 'bob', hair: '#5a3a24', top: '#3aa8f0', skirt: '#33465a', m: 'happy' })], [310, .85, max('joy')]].map(([x, s, k]) => T(x, 262, s, k)).join('')) + `<path d="M120 80 Q160 60 180 80 M240 90 Q270 70 300 100" stroke="#d6336c" stroke-width="3" fill="none" stroke-dasharray="4 6"/>` },
        { en: ['She also made [pottery].', 'She shaped wet [clay] into a bowl.'], zh: ['她也會做陶器。', '她把濕濕的黏土捏成一個碗。'],
          art: () => roomBg({ wall: '#f4e3c9', win: false }) + hot('pottery', '陶器', vase(300, 200, 1.4) + vase(340, 210, 1, '#e8a06b')) + hot('clay', '黏土', wheel(180, 262, 1.6, clayLump(0, -26, .55))) + T(80, 262, 1, grandma('happy', { arm: 'hold' })) },
        { en: ['Max tried it too. It was hard!', 'But Grandma said, “[Handcrafted|handcrafted] things take time.”'], zh: ['麥克斯也試了一下，好難喔！', '但是奶奶說：「手工做的東西要花時間。」'],
          art: () => roomBg({ wall: '#f4e3c9', win: false }) + hot('clay', '黏土', wheel(200, 262, 1.6, `<g transform="skewX(-24)">${clayLump(0, -26, .5)}</g>`)) + hot('max', '麥克斯', T(110, 262, 1, max('worried', { arm: 'hold' }))) + T(310, 262, 1, grandma('happy', { arm: 'wave' })) },
        { en: ['Then she showed him her [embroidery].', 'Tiny flowers were sewn on the cloth.'], zh: ['接著她給他看她的刺繡。', '布上繡著小小的花。'],
          art: () => roomBg({ wall: '#fbe9ef', win: false }) + hot('embroidery', '刺繡', embroid(200, 130, 2.2)) + T(80, 262, .95, max('surprised')) + T(320, 262, 1, grandma('joy')) },
        { en: ['Max felt [pride] in his family’s [culture].', 'He wants to learn to weave next summer!'], zh: ['麥克斯為家人的文化感到驕傲。', '他明年夏天想學織布！'],
          art: () => roomBg({ wall: '#fbe9ef', winX: 270 }) + loom(200, 262, 1.2, .9) + hot('max', '麥克斯', T(100, 262, 1, max('joy', { arm: 'cheer' }))) + T(320, 262, 1, grandma('joy')) + heart(200, 60) + sparkle(140, 80, .7) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the pottery.', z: '哪一個是 pottery？', say: 'pottery', opts: [['pottery', () => vase(60, 110, 1.4), true], ['loom', () => loom(60, 120, .8)], ['embroidery', () => embroid(60, 70, 1.4)]] },
        { type: 'txt', q: 'Who taught Grandma to weave?', z: '誰教奶奶織布？', opts: [['her mother', '她的媽媽', true], ['Max', '麥克斯'], ['her teacher', '她的老師']] },
        { type: 'txt', q: 'What did Grandma say about handcrafted things?', z: '奶奶怎麼說手工做的東西？', opts: [['They take time.', '要花時間。', true], ['They are cheap.', '很便宜。'], ['They are easy.', '很簡單。']] }
      ]
    },
    {
      id: 'torn12', day: 5, c: '#55607a', age: '12 歲', unit: 'Our World 5 · Unit 1 Extreme Weather', zhT: '龍捲風來了',
      words: ['weather forecaster', 'severe storm', 'tornado', 'funnel', 'twist', 'go off', 'seek shelter', 'evacuate', 'researcher'],
      pages: [
        { en: ['The [Tornado|tornado]'], zh: ['龍捲風來了'],
          art: () => stormSky() + `<rect y="214" width="400" height="66" fill="#8aa06a"/>` + hot('tornado', '龍捲風', tornado(220, 250, 1.1)) + house(70, 230, 1) },
        { en: ['One afternoon, Ava watched the news.', 'The [weather forecaster] said a [severe storm] was coming.'], zh: ['有一天下午，艾娃在看新聞。', '氣象播報員說一場劇烈的暴風雨要來了。'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'storm', winX: 290 }) + hot('weather forecaster', '氣象播報員', tv(190, 130, 1.3, `<rect width="124" height="76" fill="#6d7a99"/>${cloud(88, 24, .4, '#cfd6e0', '')}${bolt(92, 44, .5)}${T(34, 76, .42, kid({ adult: 1, hs: 'short', top: '#1f3a6b', m: 'worried', arm: 'point' }))}`)) + hot('ava', '艾娃', T(80, 266, .95, ava('worried'))) },
        { en: ['Later, the sky turned dark green.', 'A [funnel] of wind came down from the clouds.'], zh: ['後來，天空變成暗綠色。', '一道漏斗形的風從雲裡降下來。'],
          art: () => stormSky({ c: '#5f7a6a' }) + `<rect y="214" width="400" height="66" fill="#7a9060"/>` + hot('funnel', '漏斗雲', tornado(260, 230, .9)) + house(90, 230, 1) },
        { en: ['It was a [tornado]! The wind began to [twist].', 'Trees bent and leaves flew.'], zh: ['是龍捲風！風開始旋轉。', '樹被吹彎，葉子到處飛。'],
          art: () => stormSky() + `<rect y="214" width="400" height="66" fill="#8aa06a"/>` + hot('tornado', '龍捲風', tornado(260, 250, 1.2)) + `<g transform="translate(90 230) rotate(18)">${tree(0, 0, 1)}</g>` + wind(20, 120) + [[140, 90], [180, 130], [120, 160]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#5cbf4a" transform="rotate(30 ${x} ${y})"/>`).join('') },
        { en: ['The siren began to [go off].', 'Wooo! Wooo!'], zh: ['警報器開始響了。', '嗚——嗚——！'],
          art: () => stormSky() + `<rect y="214" width="400" height="66" fill="#8aa06a"/>` + hot('siren', '警報器', siren(200, 250, 1.3)) + tx(300, 90, 'Wooo!', { s: 24, c: '#fff' }) + tx(100, 120, 'Wooo!', { s: 18, c: '#fff' }) },
        { en: ['Ava’s family went to [seek shelter] in the basement.', 'They took water and a flashlight.'], zh: ['艾娃一家人到地下室避難。', '他們帶了水和手電筒。'],
          art: () => `<rect width="400" height="280" fill="#4a4258"/><rect y="214" width="400" height="66" fill="#3a3346"/>` + T(330, 190, 1.2, flashlight(180)) + `<path d="M300 190 L120 120 L120 260Z" fill="#fff4c2" opacity=".18"/>` + hot('shelter', '避難處', T(120, 262, .95, ava('scared')) + T(200, 262, 1, kid({ adult: 1, hs: 'short', top: '#3aa8f0', m: 'worried', arm: 'hug' })) + T(260, 262, .8, max('scared'))) + bottle(60, 262, 1.2) },
        { en: ['People near the river had to [evacuate].', 'Buses took them to a safe school.'], zh: ['住在河邊的人必須撤離。', '公車把他們載到安全的學校。'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#c9ccd6"/>` + hot('evacuate', '撤離', bus(200, 262, 1.1, '#ffc83d', { t: 'SAFE SCHOOL' })) + T(330, 262, .8, kid({ adult: 1, hs: 'curly', top: '#8a63d2', m: 'worried', backpack: '#ef5a3c' })) },
        { en: ['The next day, a [researcher] came to study the storm.', 'Ava asked many questions. She wants to study weather too!'], zh: ['隔天，一位研究人員來研究這場暴風雨。', '艾娃問了很多問題，她也想研究天氣！'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#8fd16a"/>` + hot('researcher', '研究人員', T(250, 262, 1.05, kid({ adult: 1, hs: 'spiky', top: '#2e8b8f', glasses: 1, m: 'happy', arm: 'hold', item: notepad(6, -4, .5) }))) + T(120, 262, 1, ava('joy', { arm: 'up' })) + tx(170, 90, '?', { s: 28, c: '#2e8b8f' }) + tx(200, 70, '?', { s: 22, c: '#2e8b8f' }) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the tornado.', z: '哪一個是 tornado？', say: 'tornado', opts: [['tornado', () => tornado(60, 130, .5), true], ['siren', () => siren(60, 130, .8)], ['flashlight', () => T(60, 70, 1.4, flashlight(0, false))]] },
        { type: 'txt', q: 'Where did Ava’s family seek shelter?', z: '艾娃一家人到哪裡避難？', opts: [['in the basement', '在地下室', true], ['on the roof', '在屋頂'], ['by the river', '在河邊']] },
        { type: 'txt', q: 'Why did people near the river evacuate?', z: '河邊的人為什麼要撤離？', opts: [['It was not safe there.', '那裡不安全。', true], ['They wanted to swim.', '他們想去游泳。'], ['They missed the bus.', '他們錯過了公車。']] }
      ]
    },
    {
      id: 'snake12', day: 6, c: '#c8432a', age: '12 歲', unit: 'Our World 5 · Unit 2 Copycat Animals', zhT: '模仿高手王蛇',
      words: ['coral snake', 'poisonous', 'king snake', 'resemble', 'imitate', 'predator', 'defend', 'mongoose', 'cobra'],
      pages: [
        { en: ['The Copycat Snake'], zh: ['模仿高手王蛇'],
          art: () => jungle() + hot('king snake', '王蛇', T(200, 250, 1.4, bandSnake('happy', ['#ef3b2d', '#272241', '#ffd23f']))) },
        { en: ['Dr. Rao showed Max a photo of a [coral snake].', 'It had red, yellow and black bands.'], zh: ['饒博士給麥克斯看一張珊瑚蛇的照片。', '牠身上有紅、黃、黑的條紋。'],
          art: () => roomBg({ wall: '#f4efe2', win: false }) + hot('coral snake', '珊瑚蛇', picFrame(200, 130, 1.8, T(0, 30, .5, bandSnake('angry')))) + T(80, 262, .95, max('surprised')) + T(330, 262, 1, drRao('happy', { arm: 'point' })) },
        { en: ['“It is very [poisonous],” she said.', '“Animals stay away from it.”'], zh: ['她說：「牠的毒性非常強。」', '「動物都會離牠遠遠的。」'],
          art: () => jungle() + hot('poisonous', '有毒的', T(200, 250, 1.3, bandSnake('angry'))) + bang(300, 120, .9, '!') + bird(90, 90, 1.2, '#3aa8f0', 'scared') },
        { en: ['Then she showed him a [king snake].', 'It looked almost the same!'], zh: ['接著她給他看一條王蛇。', '牠看起來幾乎一模一樣！'],
          art: () => jungle() + hot('coral snake', '珊瑚蛇', T(110, 250, .9, bandSnake('angry'))) + hot('king snake', '王蛇', T(290, 250, .9, bandSnake('happy', ['#ef3b2d', '#272241', '#ffd23f']))) + tx(200, 160, '?', { s: 34, c: '#c8432a' }) },
        { en: ['The king snake is not poisonous.', 'But it [resemble]s the coral snake.'], zh: ['王蛇沒有毒。', '但是牠長得很像珊瑚蛇。'],
          art: () => jungle() + hot('king snake', '王蛇', T(200, 250, 1.3, bandSnake('wink', ['#ef3b2d', '#272241', '#ffd23f']))) + say(300, 90, 'I’m safe!', { tail: -20 }) },
        { en: ['It can [imitate] a dangerous snake.', 'So a [predator] thinks, “No, thank you!”'], zh: ['牠會模仿危險的蛇。', '所以掠食者會想：「不了，謝謝！」'],
          art: () => jungle() + T(260, 250, 1, bandSnake('happy', ['#ef3b2d', '#272241', '#ffd23f'])) + hot('predator', '掠食者', bird(110, 100, 1.8, '#8a5a34', 'scared')) + say(110, 40, 'No, thank you!', { tail: 0 }) },
        { en: ['Other animals [defend] themselves in other ways.', 'A [mongoose] is fast. It can even fight a [cobra]!'], zh: ['其他動物用別的方式保護自己。', '貓鼬動作很快，牠甚至可以和眼鏡蛇打鬥！'],
          art: () => jungle() + hot('mongoose', '貓鼬', T(120, 250, 1, mongoose('angry'))) + hot('cobra', '眼鏡蛇', T(280, 250, 1.1, cobra('angry'))) + bang(200, 110, .8, '!') },
        { en: ['Max wrote a report about copycat animals.', '“Some animals are tough. Some are just clever!”'], zh: ['麥克斯寫了一份模仿動物的報告。', '「有些動物很強悍，有些只是很聰明！」'],
          art: () => roomBg({ wall: '#f4efe2', winX: 270 }) + desk(200, 262, 1.6, notepad(0, -20, .9, 4)) + hot('max', '麥克斯', T(100, 262, 1, max('joy', { arm: 'hold' }))) + T(330, 262, .6, bandSnake('happy', ['#ef3b2d', '#272241', '#ffd23f'])) + sparkle(260, 80, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'Which animal can fight a cobra?', z: '哪一種動物可以和眼鏡蛇打鬥？', opts: [['mongoose', () => T(60, 120, .9, mongoose('angry')), true], ['bird', () => bird(60, 80, 2.4, '#8a5a34')], ['king snake', () => T(60, 110, .8, bandSnake('happy', ['#ef3b2d', '#272241', '#ffd23f']))]] },
        { type: 'txt', q: 'Is the king snake poisonous?', z: '王蛇有毒嗎？', opts: [['No, it isn’t.', '沒有，牠沒有毒。', true], ['Yes, very.', '有，毒性很強。'], ['Only in summer.', '只有夏天有毒。']] },
        { type: 'txt', q: 'Why do predators stay away from the king snake?', z: '掠食者為什麼離王蛇遠遠的？', opts: [['It looks like a coral snake.', '牠看起來像珊瑚蛇。', true], ['It is very big.', '牠很大。'], ['It can fly.', '牠會飛。']] }
      ]
    },
    {
      id: 'signal12', day: 7, c: '#2c3d7a', age: '12 歲', unit: 'Our World 5 · Unit 4 Life Out There', zhT: '來自太空的訊號',
      words: ['astrobiologist', 'telescope', 'satellite dishes', 'signal', 'galaxy', 'light year', 'extraterrestrial', 'communicate with', 'debate'],
      pages: [
        { en: ['A [Signal|signal] from Space'], zh: ['來自太空的訊號'],
          art: () => spaceBg() + `<path d="M0 230 Q120 200 220 222 T400 214 V280 H0Z" fill="#2c3d63"/>` + hot('satellite dishes', '衛星天線', dish(140, 250, 1.3, -30) + dish(260, 250, 1.1, -26)) + waves(330, 90, 1.4) },
        { en: ['Ava’s mother is an [astrobiologist].', 'She looks for life on other planets.'], zh: ['艾娃的媽媽是天體生物學家。', '她在其他星球上尋找生命。'],
          art: () => roomBg({ wall: '#e3e8f2', win: 'night', winX: 270 }) + hot('astrobiologist', '天體生物學家', T(170, 262, 1.05, kid({ adult: 1, hs: 'pony', hair: '#2a1d16', skin: '#e9b48a', top: '#3b4f9a', bot: '#33465a', glasses: 1, m: 'happy', arm: 'point' }))) + planet(320, 80, 20, '#e0b088') + T(70, 262, .9, ava('joy')) },
        { en: ['One night, they went to the big [telescope].', 'Huge [satellite dishes] pointed at the sky.'], zh: ['有一天晚上，她們到大型望遠鏡那裡。', '巨大的衛星天線對著天空。'],
          art: () => spaceBg() + `<path d="M0 230 Q120 200 220 222 T400 214 V280 H0Z" fill="#2c3d63"/>` + hot('satellite dishes', '衛星天線', dish(110, 250, 1.4, -30) + dish(230, 250, 1.2, -24) + dish(330, 250, 1, -34)) },
        { en: ['Suddenly, the computer beeped.', 'There was a strange [signal]!'], zh: ['突然，電腦嗶嗶叫。', '有一個奇怪的訊號！'],
          art: () => roomBg({ wall: '#1f2a4a', win: false }) + desk(200, 262, 1.8, screen(0, -10, 1.1, `<rect width="88" height="54" fill="#0d1a2e"/><path d="M4 30 L18 30 L24 12 L32 46 L40 22 L48 34 L60 30 L84 30" stroke="#7cf0c8" stroke-width="2" fill="none"/>`)) + hot('signal', '訊號', waves(300, 90, 1.2)) + bang(110, 80, .8, '!') },
        { en: ['It came from far away in our [galaxy].', 'It was many [light year|light year]s away.'], zh: ['它來自我們星系裡很遠的地方。', '那裡有好幾光年那麼遠。'],
          art: () => spaceBg() + hot('galaxy', '星系', `<g transform="translate(200 140)"><ellipse rx="150" ry="44" fill="#bfa8ff" opacity=".22"/><ellipse rx="90" ry="26" fill="#d8c8ff" opacity=".3"/><ellipse rx="26" ry="12" fill="#fff4c2"/></g>`) + hot('light year', '光年', `<path d="M60 220 H340" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/>${tx(200, 246, 'many light years', { s: 13, c: '#fff' })}<circle cx="60" cy="220" r="5" fill="#3aa8f0"/><circle cx="340" cy="220" r="5" fill="#7cf0c8"/>`) },
        { en: ['“Is it from [extraterrestrial] life?” Ava asked.', 'Her mother smiled. “Maybe. We must check the data.”'], zh: ['「這是外星生命傳來的嗎？」艾娃問。', '媽媽笑著說：「也許吧，我們要先檢查資料。」'],
          art: () => roomBg({ wall: '#1f2a4a', win: false }) + hot('extraterrestrial', '外星生命', `<g transform="translate(200 90)" class="bob"><ellipse cx="0" cy="0" rx="26" ry="30" fill="#7cf0c8"/><ellipse cx="-9" cy="-4" rx="6" ry="9" fill="${K}"/><ellipse cx="9" cy="-4" rx="6" ry="9" fill="${K}"/><path d="M-6 14 q6 6 12 0" stroke="${K}" stroke-width="2" fill="none"/><path d="M-10 -28 l-6 -14 M10 -28 l6 -14" stroke="#7cf0c8" stroke-width="3"/></g>`) + tx(200, 150, '?', { s: 30, c: '#7cf0c8' }) + T(90, 262, 1, ava('surprised')) + T(310, 262, 1.05, kid({ adult: 1, hs: 'pony', hair: '#2a1d16', skin: '#e9b48a', top: '#3b4f9a', glasses: 1, m: 'happy' })) },
        { en: ['The next day, scientists had a big [debate].', 'Should we try to [communicate with] them?'], zh: ['隔天，科學家們展開熱烈的辯論。', '我們應該試著和他們溝通嗎？'],
          art: () => classBg({ board: tx(160, 92, 'Yes or No?', { s: 22, c: '#fff' }), abc: false }) + hot('debate', '辯論', T(110, 262, .95, kid({ adult: 1, hs: 'short', top: '#ef5a3c', m: 'happy', arm: 'up' })) + T(290, 262, .95, kid({ adult: 1, hs: 'bun', top: '#5cc35a', skirt: '#33465a', m: 'worried', arm: 'point' }))) + say(50, 150, 'Yes!', { tail: 30 }) + say(345, 150, 'Not yet!', { tail: -30 }) },
        { en: ['Nobody knows the answer yet.', 'But Ava keeps looking at the stars and wondering.'], zh: ['還沒有人知道答案。', '但是艾娃一直看著星星，充滿好奇。'],
          art: () => spaceBg() + milkyWay() + `<path d="M0 230 Q120 200 220 222 T400 214 V280 H0Z" fill="#2c3d63"/>` + telescope(280, 250, 1.2, -40) + hot('ava', '艾娃', T(150, 262, 1.05, ava('joy', { arm: 'point' }))) + waves(340, 60, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the satellite dish.', z: '哪一個是 satellite dish？', say: 'satellite dishes', opts: [['satellite dish', () => dish(60, 120, 1, -30), true], ['telescope', () => telescope(60, 120, .9, -30)], ['siren', () => siren(60, 130, .8)]] },
        { type: 'txt', q: 'What does Ava’s mother do?', z: '艾娃的媽媽做什麼工作？', opts: [['She looks for life on other planets.', '她在其他星球上尋找生命。', true], ['She makes pottery.', '她做陶器。'], ['She drives a bus.', '她開公車。']] },
        { type: 'txt', q: 'What did the scientists debate?', z: '科學家們在辯論什麼？', opts: [['whether to communicate with them', '要不要和他們溝通', true], ['what to eat for lunch', '午餐要吃什麼'], ['how to build a tent', '怎麼搭帳篷']] }
      ]
    }
  );
})();
