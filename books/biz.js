/* 商業思維繪本：每個級別一本，day 9 開放。重點：存錢、訂價、算成本、聽顧客需要、誠實找錢、重複使用材料、口碑和信任 */
(() => {
  const coin = (x, y, s = 1) => T(x, y, s, `<circle r="10" fill="#ffd23f" stroke="#e9a800" stroke-width="2.5"/><path d="M-3 -4 h6 M-3 0 h6 M-3 4 h6" stroke="#e9a800" stroke-width="1.6"/>`);
  const coins = (x, y, n = 3, s = 1) => R2(n).map(i => coin(x + (i % 3) * 12 * s, y - Math.floor(i / 3) * 6 * s - (i % 2) * 3, s)).join('');
  const piggy = (x, y, s = 1) => T(x, y, s, `<ellipse cy="-26" rx="34" ry="26" fill="#ffb3c7"/><circle cx="30" cy="-30" r="12" fill="#ffb3c7"/><ellipse cx="38" cy="-28" rx="6" ry="5" fill="#ff8fb1"/><circle cx="36" cy="-30" r="1.4" fill="${K}"/><circle cx="40" cy="-30" r="1.4" fill="${K}"/>${eye(24, -36, 2.4)}<path d="M18 -48 l6 -10 l4 10" fill="#ff8fb1"/><rect x="-22" y="-6" width="8" height="8" fill="#ff8fb1"/><rect x="12" y="-6" width="8" height="8" fill="#ff8fb1"/><rect x="-8" y="-52" width="16" height="4" rx="2" fill="#c2577a"/>`);
  const stand = (x, y, s = 1, sign = '', top = '', c = '#ef5a3c') => T(x, y, s, `<rect x="-80" y="-60" width="160" height="60" rx="4" fill="#f4d9a8"/><rect x="-84" y="-66" width="168" height="10" rx="3" fill="#c98b4e"/>
    <path d="M-80 -66 V-140 M80 -66 V-140" stroke="#a8693a" stroke-width="6"/><path d="M-92 -140 H92 L80 -118 H-80Z" fill="${c}"/>${R2(6).map(i => `<path d="M${-80 + i * 32} -118 h16 v8 h-16Z" fill="#fff" opacity=".8"/>`).join('')}
    ${sign ? `<rect x="-56" y="-48" width="112" height="34" rx="5" fill="#fff"/>${tx(0, -25, sign, { s: 15, c: K })}` : ''}<g transform="translate(0 -66)">${top}</g>`);
  const juice = (x, y, s = 1, c = '#9b59d0') => T(x, y, s, `<path d="M-10 -30 H10 L7 0 H-7Z" fill="${c}" opacity=".85"/><path d="M-10 -30 H10" stroke="#fff" stroke-width="2"/><path d="M4 -30 L10 -42" stroke="#ef5a3c" stroke-width="2.5"/>`);
  const cupFruit = (x, y, s = 1) => T(x, y, s, `<path d="M-14 -20 H14 L10 0 H-10Z" fill="#fff" stroke="#c9ccd6" stroke-width="2"/><circle cx="-6" cy="-22" r="5" fill="#7b3fa0"/><circle cx="2" cy="-24" r="5" fill="#5cbf4a"/><circle cx="8" cy="-21" r="5" fill="#ffb43a"/>`);
  const tag = (x, y, t, s = 1) => T(x, y, s, `<path d="M-22 -12 H16 L26 0 L16 12 H-22Z" fill="#fff" stroke="#ef5a3c" stroke-width="2"/><circle cx="16" cy="0" r="2.5" fill="#ef5a3c"/>${tx(-3, 5, t, { s: 12, c: '#ef5a3c' })}`);
  const canPlant = (x, y, s = 1, c = '#3aa8f0') => T(x, y, s, `<path d="M0 -26 V-40" stroke="#3e9b47" stroke-width="3"/><ellipse cx="-7" cy="-40" rx="8" ry="4" fill="#5cbf4a" transform="rotate(-25 -7 -40)"/><ellipse cx="7" cy="-42" rx="8" ry="4" fill="#5cbf4a" transform="rotate(25 7 -42)"/><rect x="-12" y="-28" width="24" height="28" rx="3" fill="${c}"/><path d="M-12 -18 H12 M-12 -10 H12" stroke="#fff" stroke-width="2" opacity=".6"/>`);
  const bookmark = (x, y, s = 1, c = '#ff8fb1') => T(x, y, s, `<path d="M-8 -36 H8 V0 L0 -7 L-8 0Z" fill="${c}"/><circle cy="-26" r="4" fill="#fff"/>`);
  const box = (x, y, s = 1) => T(x, y, s, `<path d="M-30 0 V-36 H30 V0Z" fill="#c98b4e"/><path d="M-30 -36 L-20 -48 H40 L30 -36 M30 0 L40 -12 V-48" fill="#b07a42" stroke="#a8693a" stroke-width="1"/>`);
  const mapPin = (x, y, s = 1) => T(x, y, s, `<path d="M0 0 C-14 -16 -14 -36 0 -36 C14 -36 14 -16 0 0Z" fill="#ef5a3c"/><circle cy="-24" r="5" fill="#fff"/>`);
  const stars = (x, y, n = 5, s = 1) => tx(x, y, '★'.repeat(n), { s: 16 * s, c: '#ffb43a' });
  const park = () => skyBg() + `<rect y="214" width="400" height="66" fill="#8fd16a"/>`;
  const field = () => skyBg() + `<rect y="190" width="400" height="90" fill="#6ac05a"/><path d="M40 260 H360 M200 190 V280" stroke="#fff" stroke-width="3" opacity=".7"/><circle cx="200" cy="232" r="22" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;
  const zoe = (m = 'happy', o = {}) => kid({ hs: 'curly', hair: '#2a1d16', top: '#ffb43a', skirt: '#3aa8f0', skin: '#8a5a34', m, ...o });
  const tom = (m = 'happy', o = {}) => kid({ hs: 'short', hair: '#c97a3a', top: '#5cc35a', bot: '#33465a', m, ...o });
  const kai = (m = 'happy', o = {}) => kid({ hs: 'spiky', hair: '#2a1d16', top: '#8a63d2', bot: '#33465a', skin: '#e9b48a', m, ...o });
  const aunt = (m = 'happy', o = {}) => kid({ adult: 1, hs: 'bob', hair: '#5a3a24', top: '#2e8b8f', bot: '#33465a', skin: '#e9b48a', m, ...o });

  (window.STORIES = window.STORIES || []).push(
    {
      id: 'biz6', day: 9, c: '#e9a800', age: '6 歲', unit: 'Phonics · Unit 4 dr pr tr / Unit 6 ng nk', zhT: '小雞的李子店',
      words: ['bank', 'plum', 'sweet', 'shop', 'price', 'print', 'snack', 'smile'],
      pages: [
        { en: ['Chick’s Plum Shop'], zh: ['小雞的李子店'],
          art: () => park() + stand(200, 262, 1, 'PLUMS', [-40, -14, 12, 38].map(x => plum(x, -12, .9)).join('')) + T(330, 262, .9, chick('joy')) },
        { en: ['Chick wants a red kite.', 'She has a [bank], but it has only two coins.'], zh: ['小雞想要一個紅色的風箏。', '她有一個撲滿，可是裡面只有兩個硬幣。'],
          art: () => roomBg({ wall: '#fff3dc', winX: 300 }) + hot('bank', '撲滿', piggy(200, 250, 1.8)) + coins(150, 160, 2, 1.4) + T(90, 262, .9, chick('worried')) + `<path d="M300 60 l30 30 l-30 30 l-30 -30Z" fill="#ef5a3c"/>` },
        { en: ['Chick has a tree with lots of [plum|plum]s.', 'The plums are [sweet]. Yum!'], zh: ['小雞有一棵長滿李子的樹。', '李子甜甜的，好好吃！'],
          art: () => park() + tree(200, 230, 1.6, '#4fae4a') + hot('plum', '李子', [[170, 120], [210, 100], [240, 140], [180, 160], [225, 170]].map(([x, y]) => plum(x, y, 1)).join('')) + hot('sweet', '甜的', T(320, 262, .9, chick('joy'))) },
        { en: ['“I can sell plums!” says Chick.', 'She makes a little [shop].'], zh: ['小雞說：「我可以賣李子！」', '她開了一間小店。'],
          art: () => park() + hot('shop', '商店', stand(200, 262, 1, 'PLUMS')) + T(330, 262, .9, chick('joy', { arm: 'up' })) },
        { en: ['What is a good [price]? Chick thinks.', '“One coin for two plums.” She [print]s a tag.'], zh: ['多少錢才好呢？小雞想一想。', '「兩顆李子一個硬幣。」她印了一張價錢牌。'],
          art: () => roomBg({ wall: '#fff3dc', win: false }) + T(120, 262, .9, chick('happy')) + tx(170, 90, '?', { s: 30, c: '#e9a800' }) + hot('price', '價錢', `<rect x="190" y="110" width="190" height="90" rx="10" fill="#fff" stroke="#ef5a3c" stroke-width="4"/>` + plum(225, 162, 1.3) + plum(260, 162, 1.3) + tx(295, 166, '=', { s: 30, c: '#ef5a3c' }) + coin(340, 155, 1.8)) },
        { en: ['Frog comes to the shop. He wants a [snack].', 'He gives Chick one coin for two plums.'], zh: ['青蛙來到店裡，他想吃點心。', '他給小雞一個硬幣，換兩顆李子。'],
          art: () => park() + stand(180, 262, 1, 'PLUMS', [-30, 0, 30].map(x => plum(x, -12, .9)).join('')) + hot('snack', '點心', T(330, 262, .9, frog('joy'))) + coin(270, 150, 1.4) },
        { en: ['Oops! Frog gives her two coins by mistake.', 'Chick gives one coin back. Frog says, “Thank you!”'], zh: ['哎呀！青蛙不小心給了兩個硬幣。', '小雞把一個硬幣還給他。青蛙說：「謝謝你！」'],
          art: () => park() + T(130, 262, .9, chick('happy', { arm: 'point' })) + T(290, 262, .9, frog('joy')) + coin(210, 160, 1.6) + `<path d="M180 180 Q210 140 240 180" stroke="#e9a800" stroke-width="3" fill="none" stroke-dasharray="5 5"/>` + heart(210, 90) },
        { en: ['Frog tells his friends. Many friends come to the shop!', 'Day by day, Chick’s bank gets heavy.'], zh: ['青蛙告訴他的朋友，很多朋友都來店裡！', '一天一天，小雞的撲滿越來越重。'],
          art: () => roomBg({ wall: '#fff3dc', win: false }) + piggy(200, 250, 1.9) + coins(140, 140, 9, 1.4) + T(80, 262, .85, chick('joy')) },
        { en: ['Now Chick has her red kite.', 'She flies it high, with a big [smile]!'], zh: ['現在小雞有她的紅色風箏了。', '她把風箏放得高高的，笑得好開心！'],
          art: () => park() + `<path d="M300 60 l26 26 l-26 26 l-26 -26Z" fill="#ef5a3c"/><path d="M300 112 Q260 180 210 200" stroke="#555b70" stroke-width="1.5" fill="none"/>` + hot('smile', '微笑', T(200, 262, 1, chick('joy', { arm: 'up' }))) + sparkle(340, 50, .7) }
      ],
      quiz: [
        { type: 'pic', q: 'Tap the bank.', z: '哪一個是 bank（撲滿）？', say: 'bank', opts: [['bank', () => piggy(60, 110, 1.2), true], ['plum', () => plum(60, 70, 2.6)], ['shop', () => stand(60, 130, .5)]] },
        { type: 'txt', q: 'What is the price of two plums?', z: '兩顆李子多少錢？', opts: [['one coin', '一個硬幣', true], ['two coins', '兩個硬幣'], ['ten coins', '十個硬幣']] },
        { type: 'txt', q: 'What does Chick do when Frog gives her too much?', z: '青蛙給太多錢時，小雞怎麼做？', opts: [['She gives one coin back.', '她還一個硬幣。', true], ['She keeps it.', '她留下來。'], ['She runs away.', '她跑走了。']] }
      ]
    },
    {
      id: 'biz8', day: 9, c: '#ef8a3a', age: '8 歲', unit: 'Our World 2 · Unit 9 Let’s Eat!', zhT: '球場邊的水果杯',
      words: ['hot', 'sunny', 'play soccer', 'thirsty', 'hungry', 'snacks', 'grapes', 'mangoes', 'yogurt', 'every day', 'always'],
      pages: [
        { en: ['Zoe’s Fruit Cups'], zh: ['柔伊的水果杯'],
          art: () => field() + stand(200, 262, 1, 'FRUIT CUPS', [-40, 0, 40].map(x => cupFruit(x, 0, 1.1)).join(''), '#ef8a3a') + T(340, 262, .9, zoe('joy', { arm: 'wave' })) },
        { en: ['It was [hot] and [sunny] on Saturday.', 'Lots of kids came to the park to [play soccer].'], zh: ['星期六又熱又晴朗。', '很多小朋友來公園踢足球。'],
          art: () => field() + hot('play soccer', '踢足球', T(130, 262, .9, tom('joy', { arm: 'up' })) + `<circle cx="200" cy="252" r="12" fill="#fff" stroke="${K}" stroke-width="2"/>` + T(290, 262, .9, kai('joy'))) },
        { en: ['After the game, the kids were [thirsty] and [hungry].', 'But there were no [snacks] near the field.'], zh: ['比賽完，小朋友又渴又餓。', '可是球場附近沒有點心可以買。'],
          art: () => field() + hot('thirsty', '口渴的', T(130, 262, .9, tom('tired'))) + hot('hungry', '餓的', T(270, 262, .9, kai('sad'))) + tx(200, 80, '…', { s: 34, c: K }) },
        { en: ['Zoe had an idea. “Kids need a healthy snack!”', 'She made cups of [grapes], [mangoes] and [yogurt].'], zh: ['柔伊想到一個點子：「小朋友需要健康的點心！」', '她做了一杯杯的葡萄、芒果和優格。'],
          art: () => kitchenBg() + hot('zoe', '柔伊', T(100, 262, 1, zoe('joy', { arm: 'up' }))) + table(270, 262, 1.1) + hot('grapes', '葡萄', `<g transform="translate(230 196)">${R2(6).map(i => `<circle cx="${(i % 3) * 9}" cy="${Math.floor(i / 3) * 8}" r="5" fill="#7b3fa0"/>`).join('')}</g>`) + hot('mangoes', '芒果', `<ellipse cx="290" cy="196" rx="14" ry="10" fill="#ffb43a"/>`) + hot('yogurt', '優格', `<rect x="316" y="182" width="20" height="22" rx="3" fill="#fff" stroke="#c9ccd6" stroke-width="2"/>`) },
        { en: ['First, she counted her costs. The fruit and cups cost 30 dollars.', 'So she sold each cup for 5 dollars.'], zh: ['首先，她算了成本：水果和杯子花了 30 元。', '所以她每杯賣 5 元。'],
          art: () => roomBg({ wall: '#fff3dc', win: false }) + notepad(200, 140, 2, 0) + tx(200, 100, 'cost: $30', { s: 15 }) + tx(200, 128, '10 cups × $5', { s: 15 }) + tx(200, 156, '= $50', { s: 15, c: '#3e9b47' }) + T(80, 262, .9, zoe('happy', { arm: 'point' })) },
        { en: ['She sold 10 cups and got 50 dollars.', 'After paying for the fruit, she earned 20 dollars!'], zh: ['她賣了 10 杯，收到 50 元。', '扣掉水果的錢，她賺了 20 元！'],
          art: () => field() + stand(180, 262, 1, '$5', cupFruit(-30, 0) + cupFruit(30, 0), '#ef8a3a') + T(330, 262, .9, tom('joy', { arm: 'hold', item: cupFruit(0, 0, .7) })) + coins(280, 130, 6, 1.2) },
        { en: ['One boy said, “Can I have water too?”', 'The next week, Zoe sold water too. She [always] listened to her customers.'], zh: ['有個男生說：「也可以賣水嗎？」', '下個星期，柔伊也賣水了。她總是聽顧客的需要。'],
          art: () => field() + T(110, 262, .9, kai('happy', { arm: 'point' })) + say(110, 70, 'Water too?', { tail: 0 }) + stand(270, 262, .9, 'WATER $2', bottle(-30, 0, .8) + bottle(0, 0, .8) + bottle(30, 0, .8), '#3aa8f0') },
        { en: ['Zoe did not spend all her money.', 'She saved some [every day]. Soon she bought new soccer shoes!'], zh: ['柔伊沒有把錢全部花掉。', '她每天存一點，很快就買了新的足球鞋！'],
          art: () => roomBg({ wall: '#fff3dc', winX: 300 }) + piggy(120, 250, 1.4) + coins(90, 160, 6, 1.1) + hot('zoe', '柔伊', T(260, 262, 1, zoe('joy', { arm: 'cheer' }))) + sparkle(330, 120, .8) }
      ],
      quiz: [
        { type: 'pic', q: 'What did Zoe sell?', z: '柔伊賣什麼？', opts: [['fruit cups', () => T(60, 100, 2.2, cupFruit(0, 0)), true], ['hamburgers', () => `<g transform="translate(60 80)"><path d="M-28 -4 Q0 -36 28 -4Z" fill="#e8a05a"/><rect x="-30" y="-4" width="60" height="10" fill="#7a4a25"/><rect x="-28" y="6" width="56" height="8" rx="4" fill="#e8a05a"/></g>`], ['ice cream', () => `<g transform="translate(60 90)"><path d="M-14 -10 L0 30 L14 -10Z" fill="#e8b27a"/><circle cy="-18" r="16" fill="#ff8fb1"/></g>`]] },
        { type: 'txt', q: 'Why did Zoe start her shop?', z: '柔伊為什麼開店？', opts: [['Kids were hungry and thirsty.', '小朋友又餓又渴。', true], ['It was snowy.', '下雪了。'], ['Her dog was sad.', '她的狗很難過。']] },
        { type: 'txt', q: 'How much money did Zoe earn?', z: '柔伊賺了多少錢？', opts: [['20 dollars', '20 元', true], ['50 dollars', '50 元'], ['5 dollars', '5 元']] }
      ]
    },
    {
      id: 'biz11', day: 9, c: '#3e9b47', age: '11 歲', unit: 'Our World 5 · Unit 8 Reduce, Reuse, Recycle', zhT: '舊罐子變小盆栽',
      words: ['reuse', 'junk', 'material', 'cardboard', 'tool', 'choose', 'choice', 'design', 'handcrafted', 'plenty of'],
      pages: [
        { en: ['The Can Garden Shop'], zh: ['舊罐子盆栽店'],
          art: () => park() + stand(200, 262, 1, 'CAN GARDEN', [-50, -18, 14, 46].map((x, i) => canPlant(x, 0, .9, ['#3aa8f0', '#ef5a3c', '#ffb43a', '#8a63d2'][i])).join(''), '#3e9b47') },
        { en: ['The school fair was in two weeks.', 'Kai and Tom wanted to sell something, but they had little money.'], zh: ['學校園遊會再兩個星期就到了。', '凱和湯姆想賣東西，可是他們沒什麼錢。'],
          art: () => classBg({ board: tx(160, 92, 'School Fair!', { s: 20, c: '#fff' }), abc: false }) + T(120, 262, .95, kai('worried')) + T(280, 262, .95, tom('happy', { arm: 'point' })) },
        { en: ['“Let’s [reuse] old things!” said Tom.', 'They collected [junk]: cans, jars and [cardboard] boxes.'], zh: ['湯姆說：「我們來重複利用舊東西吧！」', '他們收集了一些廢物：罐子、瓶子和紙箱。'],
          art: () => outside('sun') + hot('junk', '廢物', can(150, 262, 1.4) + can(176, 262, 1.4, '#3aa8f0') + bottle(210, 262, 1.2)) + hot('cardboard', '硬紙板', box(300, 262, 1.6)) + T(70, 262, .9, tom('joy', { arm: 'up' })) },
        { en: ['Their [material|material]s were free, so their cost was low.', 'They used a [tool] to make holes in the cans.'], zh: ['他們的材料都是免費的，所以成本很低。', '他們用工具在罐子上打洞。'],
          art: () => roomBg({ wall: '#eef3e2', win: false }) + table(200, 262, 1.4) + can(170, 180, 1.4) + hot('tool', '工具', `<g transform="translate(240 168) rotate(30)"><rect x="-4" y="-30" width="8" height="30" fill="#9fa4b5"/><rect x="-7" y="0" width="14" height="24" rx="4" fill="#ef5a3c"/></g>`) + T(80, 262, .9, kai('happy', { arm: 'point' })) },
        { en: ['They painted the cans and planted herbs in them.', 'Each one was [handcrafted] and a little different.'], zh: ['他們把罐子塗上顏色，種上香草。', '每一個都是手工做的，每個都有點不一樣。'],
          art: () => roomBg({ wall: '#eef3e2', win: false }) + hot('handcrafted', '手工製作的', [100, 160, 220, 280].map((x, i) => canPlant(x, 230, 1.6, ['#3aa8f0', '#ef5a3c', '#ffb43a', '#8a63d2'][i])).join('')) + sparkle(330, 120, .8) },
        { en: ['At the fair, people could [choose] their favorite color.', 'Having a [choice] made customers happy.'], zh: ['在園遊會上，大家可以選自己喜歡的顏色。', '有得選讓顧客很開心。'],
          art: () => park() + stand(180, 262, 1, '$3 each', [-50, -18, 14, 46].map((x, i) => canPlant(x, 0, .9, ['#3aa8f0', '#ef5a3c', '#ffb43a', '#8a63d2'][i])).join(''), '#3e9b47') + hot('choose', '選擇', T(330, 262, .95, aunt('happy', { arm: 'point' }))) },
        { en: ['A teacher said, “The cans are too heavy for my desk.”', 'So Kai and Tom changed their [design]. They made small cardboard pots too.'], zh: ['一位老師說：「罐子放我桌上太重了。」', '所以凱和湯姆改了設計，也做了小小的紙盆。'],
          art: () => classBg({ board: '', abc: false }) + say(90, 60, 'Too heavy!', { tail: 0 }) + T(90, 262, .95, kid({ adult: 1, hs: 'bun', top: '#d6336c', skirt: '#33465a', glasses: 1, m: 'worried' })) + hot('design', '設計', box(260, 262, .8) + canPlant(300, 262, 1, '#ffb43a')) },
        { en: ['They sold all of them and had [plenty of] money left.', 'They gave part to the school garden. Good business can help others too!'], zh: ['他們全部賣光了，還剩下很多錢。', '他們把一部分捐給學校花園。好的生意也可以幫助別人！'],
          art: () => park() + coins(150, 120, 9, 1.4) + T(100, 262, .95, kai('joy', { arm: 'cheer' })) + T(300, 262, .95, tom('joy', { arm: 'up' })) + potPlant(200, 262, 1.4) + heart(260, 80) }
      ],
      quiz: [
        { type: 'pic', q: 'What did Kai and Tom make?', z: '凱和湯姆做了什麼？', opts: [['can planters', () => canPlant(60, 120, 2), true], ['robots', () => boxRobot(60, 130, .8)], ['kites', () => kite(60, 70, 1.6)]] },
        { type: 'txt', q: 'Why was their cost low?', z: '他們的成本為什麼很低？', opts: [['Their materials were free.', '材料都是免費的。', true], ['Their teacher paid.', '老師幫他們付錢。'], ['They sold nothing.', '他們什麼都沒賣。']] },
        { type: 'txt', q: 'What did they do when the teacher said the cans were too heavy?', z: '老師說罐子太重時，他們怎麼做？', opts: [['They changed their design.', '他們改了設計。', true], ['They got angry.', '他們生氣了。'], ['They closed the shop.', '他們把店關了。']] }
      ]
    },
    {
      id: 'biz12', day: 9, c: '#2e8b8f', age: '12 歲', unit: 'Our World 5 · Unit 9 Cool Vacations', zhT: '阿姨的單車導覽',
      words: ['tourist', 'local', 'take a tour', 'guide', 'trail', 'bridge', 'relax', 'recommend', 'community', 'future'],
      pages: [
        { en: ['Aunt May’s Bike Tours'], zh: ['梅阿姨的單車導覽'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#8fd16a"/><path d="M0 250 Q200 220 400 250" stroke="#d9c39a" stroke-width="16" fill="none"/>` + bike(160, 258, 1, '#2e8b8f', T(0, -30, .6, aunt('joy'))) + bike(280, 258, .9, '#ffb43a') },
        { en: ['Last summer, Kai helped his aunt with her small business.', 'She rented bikes to [tourist|tourist]s in their town.'], zh: ['去年夏天，凱幫阿姨做她的小生意。', '她在他們的小鎮租單車給觀光客。'],
          art: () => outside('sun') + hot('tourist', '觀光客', T(300, 262, .95, kid({ adult: 1, hs: 'bun', top: '#ff8fb1', bot: '#33465a', cap: '#ffd23f', m: 'happy', backpack: '#3aa8f0' }))) + bike(170, 258, 1, '#2e8b8f') + T(80, 262, .95, kai('happy')) },
        { en: ['But business was slow. Many shops in town rented bikes.', '“How can we be different?” Kai asked.'], zh: ['可是生意不太好，鎮上很多店都在租單車。', '凱問：「我們要怎麼做才會不一樣？」'],
          art: () => outside('sun') + [80, 200, 320].map(x => T(x, 250, .7, `<rect x="-60" y="-90" width="120" height="90" fill="#ffe1b8"/><path d="M-70 -90 H70 L60 -110 H-60Z" fill="#ef5a3c"/>${tx(0, -50, 'BIKES', { s: 18 })}`)).join('') + tx(200, 60, '?', { s: 34, c: '#2e8b8f' }) },
        { en: ['They asked visitors what they wanted.', 'Many said, “We want to [take a tour] with someone [local].”'], zh: ['他們問遊客想要什麼。', '很多人說：「我們想跟當地人一起去導覽。」'],
          art: () => outside('sun') + notepad(80, 140, 1.4, 4) + T(180, 262, .9, kai('happy', { arm: 'hold' })) + T(300, 262, .95, kid({ adult: 1, hs: 'curly', top: '#3aa8f0', bot: '#33465a', m: 'happy', arm: 'point' })) + say(300, 60, 'A local tour!', { tail: 0 }) },
        { en: ['So Aunt May became a [guide].', 'She led riders along a river [trail] and over an old stone [bridge].'], zh: ['所以梅阿姨當起了導遊。', '她帶騎士沿著河邊步道，騎過一座古老的石橋。'],
          art: () => skyBg() + `<rect y="190" width="400" height="90" fill="#8fd16a"/><path d="M0 230 H400" stroke="#3aa8f0" stroke-width="30"/>` + hot('bridge', '橋', `<path d="M120 236 Q200 170 280 236" stroke="#9fa4b5" stroke-width="18" fill="none"/>`) + hot('trail', '小路', `<path d="M0 262 Q100 250 200 262 T400 258" stroke="#d9c39a" stroke-width="12" fill="none"/>`) + hot('guide', '導遊', bike(200, 205, .8, '#2e8b8f', T(0, -30, .6, aunt('joy', { arm: 'point' })))) },
        { en: ['They stopped at a [local] tea farm to [relax].', 'The farm sold more tea, and the tourists loved it.'], zh: ['他們在當地的茶園停下來休息。', '茶園賣出更多茶，觀光客也很喜歡。'],
          art: () => skyBg() + `<rect y="170" width="400" height="110" fill="#5cae4a"/>${R2(5).map(i => `<path d="M0 ${185 + i * 20} Q200 ${175 + i * 20} 400 ${185 + i * 20}" stroke="#3e8a3a" stroke-width="8" fill="none"/>`).join('')}` + hot('relax', '放鬆', T(140, 262, .9, kid({ adult: 1, hs: 'bun', top: '#ff8fb1', bot: '#33465a', m: 'joy' })) + T(260, 262, .9, kid({ adult: 1, hs: 'curly', top: '#3aa8f0', bot: '#33465a', m: 'joy' }))) + `<g transform="translate(200 200)"><path d="M-10 -14 H10 V0 Q0 6 -10 0Z" fill="#fff"/><path d="M-4 -22 q4 -6 0 -10 M4 -22 q4 -6 0 -10" stroke="#c9ccd6" stroke-width="2" fill="none"/></g>` },
        { en: ['Happy riders wrote good reviews and began to [recommend] the tour.', 'Soon, the tours were full every weekend.'], zh: ['開心的騎士寫了好評，開始推薦這個導覽。', '很快，每個週末的導覽都額滿了。'],
          art: () => roomBg({ wall: '#e3f5f2', win: false }) + hot('recommend', '推薦', screen(200, 140, 2.2, `<rect width="88" height="54" fill="#fff"/>${stars(44, 18, 5, .8)}${tx(44, 36, 'We recommend it!', { s: 7, f: 'Andika' })}`)) + T(70, 262, .9, kai('joy')) + T(330, 262, .95, aunt('joy')) },
        { en: ['Aunt May hired two more local guides.', 'Her business helped the whole [community].'], zh: ['梅阿姨又請了兩位當地導遊。', '她的生意幫助了整個社區。'],
          art: () => outside('sun') + hot('community', '社區', [70, 160, 250, 340].map((x, i) => T(x, 262, .85, [aunt('joy'), kid({ adult: 1, hs: 'short', top: '#5cc35a', bot: '#33465a', m: 'joy' }), kid({ adult: 1, hs: 'bob', top: '#ffb43a', skirt: '#33465a', m: 'joy' }), kai('joy', { arm: 'up' })][i])).join('')) + heart(200, 70) },
        { en: ['Kai learned a big lesson: listen to people, solve their problems, and keep their trust.', 'In the [future], he wants to start his own business!'], zh: ['凱學到很重要的一課：聽大家的需要、解決問題、守住信任。', '將來，他想開創自己的事業！'],
          art: () => skyBg() + `<rect y="214" width="400" height="66" fill="#8fd16a"/>` + hot('future', '未來', T(200, 262, 1.1, kai('joy', { arm: 'cheer' }))) + tx(90, 90, 'listen', { s: 16, c: '#2e8b8f' }) + tx(310, 90, 'solve', { s: 16, c: '#2e8b8f' }) + tx(200, 50, 'trust', { s: 18, c: '#ef5a3c' }) + sparkle(130, 140, .7) + sparkle(280, 140, .7) }
      ],
      quiz: [
        { type: 'pic', q: 'What did Aunt May rent to tourists?', z: '梅阿姨租什麼給觀光客？', opts: [['bikes', () => bike(60, 110, .7, '#2e8b8f'), true], ['boats', () => `<path d="M14 80 H106 L90 104 H30Z" fill="#ef5a3c"/><path d="M60 80 V30 L90 74Z" fill="#fff"/>`], ['tents', () => tent(60, 110, .75)]] },
        { type: 'txt', q: 'How did Aunt May make her business different?', z: '梅阿姨怎麼讓她的生意不一樣？', opts: [['She became a local tour guide.', '她當了當地導遊。', true], ['She made her bikes cheaper.', '她把單車變便宜。'], ['She closed on weekends.', '她週末不開店。']] },
        { type: 'txt', q: 'How did the business help the community?', z: '這個生意怎麼幫助社區？', opts: [['It gave jobs and helped the tea farm.', '提供工作，也幫了茶園。', true], ['It made the town noisy.', '讓小鎮很吵。'], ['It closed other shops.', '讓別的店關門。']] }
      ]
    }
  );
})();
