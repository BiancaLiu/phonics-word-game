/* 每本書多 2 題小問題（共 5 題），放在原本最後一題前面 */
(function () {
const QMORE = {
"crab": [
{
"q": "Who is Crab’s best friend?",
"z": "誰是小螃蟹最好的朋友？",
"opts": [
[
"Frog.",
"青蛙。",
true
],
[
"The crane.",
"鶴。"
],
[
"A fish.",
"一條魚。"
]
]
},
{
"q": "What does Crab do to the crane?",
"z": "小螃蟹對鶴做了什麼？",
"opts": [
[
"Crab pinches its toe.",
"夾牠的腳趾。",
true
],
[
"Crab bites its wing.",
"咬牠的翅膀。"
],
[
"Crab sings to it.",
"對牠唱歌。"
]
]
}
],
"kip": [
{
"q": "What is on Kip’s head?",
"z": "奇奇頭上戴著什麼？",
"opts": [
[
"A black hat.",
"一頂黑帽子。",
true
],
[
"A red flag.",
"一面紅旗子。"
],
[
"A blue hat.",
"一頂藍帽子。"
]
]
},
{
"q": "Why can’t Kip fly up?",
"z": "奇奇為什麼飛不上去？",
"opts": [
[
"Kip is too small.",
"奇奇太小了。",
true
],
[
"Kip is too big.",
"奇奇太大了。"
],
[
"Kip is too sleepy.",
"奇奇太睏了。"
]
]
}
],
"sid": [
{
"q": "Where does Sid like to sleep?",
"z": "小希喜歡睡在哪裡？",
"opts": [
[
"On a warm stone.",
"在溫暖的石頭上。",
true
],
[
"In a cold pond.",
"在冰冷的池塘裡。"
],
[
"On a hot stove.",
"在熱熱的爐子上。"
]
]
},
{
"q": "Who bakes a cake?",
"z": "誰烤了蛋糕？",
"opts": [
[
"Mouse.",
"老鼠。",
true
],
[
"The birds.",
"小鳥們。"
],
[
"Sid.",
"小希。"
]
]
}
],
"plane6": [
{
"q": "What does Mouse use to make the plane?",
"z": "小老鼠用什麼做飛機？",
"opts": [
[
"She uses glue.",
"她用膠水。",
true
],
[
"She uses a glove.",
"她用手套。"
],
[
"She uses a plate.",
"她用盤子。"
]
]
},
{
"q": "Where does the plane land first?",
"z": "飛機先降落在哪裡？",
"opts": [
[
"On a plate of plums.",
"在一盤李子上。",
true
],
[
"On a big plant.",
"在一棵大植物上。"
],
[
"In a little pond.",
"在小池塘裡。"
]
]
}
],
"dot6": [
{
"q": "What does Dot put on?",
"z": "朵朵穿上什麼？",
"opts": [
[
"A pink dress.",
"粉紅色的洋裝。",
true
],
[
"A red hat.",
"紅色的帽子。"
],
[
"A blue dress.",
"藍色的洋裝。"
]
]
},
{
"q": "What comes down the track?",
"z": "什麼沿著軌道開過來？",
"opts": [
[
"A red truck.",
"一輛紅色卡車。",
true
],
[
"A big dragon.",
"一隻大龍。"
],
[
"A blue plane.",
"一架藍色飛機。"
]
]
}
],
"king6": [
{
"q": "Why is the king sad?",
"z": "國王為什麼難過？",
"opts": [
[
"His ring is gone.",
"他的戒指不見了。",
true
],
[
"His fish is sick.",
"他的魚生病了。"
],
[
"His gong is broken.",
"他的鑼壞了。"
]
]
},
{
"q": "What does the fish do?",
"z": "魚做了什麼？",
"opts": [
[
"It gives a wink.",
"牠眨眨眼。",
true
],
[
"It sings a song.",
"牠唱一首歌。"
],
[
"It hits the gong.",
"牠敲鑼。"
]
]
}
],
"shop6": [
{
"q": "What does Chick sell?",
"z": "小雞賣什麼？",
"opts": [
[
"Cherry pies and jam.",
"櫻桃派和果醬。",
true
],
[
"Fish and big ships.",
"魚和大船。"
],
[
"Plums and cake.",
"李子和蛋糕。"
]
]
},
{
"q": "What does Chick paint at the end?",
"z": "小雞最後畫了什麼？",
"opts": [
[
"A new sign.",
"一個新招牌。",
true
],
[
"A big ship.",
"一艘大船。"
],
[
"A red bench.",
"一張紅色長椅。"
]
]
}
],
"whale6": [
{
"q": "Who makes thick bubbles?",
"z": "誰弄出厚厚的泡泡？",
"opts": [
[
"Mom.",
"媽媽。",
true
],
[
"Wes.",
"魏斯。"
],
[
"A crab.",
"一隻螃蟹。"
]
]
},
{
"q": "What does Wes do after his bath?",
"z": "洗完澡後，魏斯做什麼？",
"opts": [
[
"He brushes his teeth.",
"他刷牙。",
true
],
[
"He goes to sleep.",
"他去睡覺。"
],
[
"He eats a fish.",
"他吃一條魚。"
]
]
}
],
"clam6": [
{
"q": "What do the fish bring?",
"z": "魚帶來了什麼？",
"opts": [
[
"A cake with a flame.",
"點著火的蛋糕。",
true
],
[
"A box of toys.",
"一盒玩具。"
],
[
"A big black hat.",
"一頂黑色大帽子。"
]
]
},
{
"q": "Who plays the flute?",
"z": "誰吹長笛？",
"opts": [
[
"An owl.",
"一隻貓頭鷹。",
true
],
[
"Clam.",
"克拉。"
],
[
"The blue fish.",
"藍色的魚。"
]
]
}
],
"brick6": [
{
"q": "What is on the grass?",
"z": "草地上有什麼？",
"opts": [
[
"Frost.",
"霜。",
true
],
[
"Flowers.",
"花。"
],
[
"Plums.",
"李子。"
]
]
},
{
"q": "What is in the frame?",
"z": "相框裡是什麼？",
"opts": [
[
"A picture of Mom.",
"媽媽的照片。",
true
],
[
"A picture of a crab.",
"一隻螃蟹的照片。"
],
[
"A picture of a house.",
"一間房子的照片。"
]
]
}
],
"ham6": [
{
"q": "Where does Boba sleep in the day?",
"z": "粉圓白天睡在哪裡？",
"opts": [
[
"In her little house.",
"在她的小房子裡。",
true
],
[
"On her wheel.",
"在她的滾輪上。"
],
[
"On the slide.",
"在溜滑梯上。"
]
]
},
{
"q": "Why does Boba chew a wood stick?",
"z": "粉圓為什麼咬木棒？",
"opts": [
[
"To keep her teeth short.",
"讓牙齒保持短短的。",
true
],
[
"To make her teeth white.",
"讓牙齒變白。"
],
[
"To build a little house.",
"蓋一間小房子。"
]
]
}
],
"boba6a": [
{
"q": "Why do they get a new cage?",
"z": "他們為什麼買新籠子？",
"opts": [
[
"The old one is too small.",
"舊的太小了。",
true
],
[
"The old one is too big.",
"舊的太大了。"
],
[
"The old one is blue.",
"舊的是藍色的。"
]
]
},
{
"q": "What shape is the door?",
"z": "小房子的門是什麼形狀？",
"opts": [
[
"It is round.",
"圓形的。",
true
],
[
"It is square.",
"方形的。"
],
[
"It is a star.",
"星星形狀的。"
]
]
}
],
"boba6b": [
{
"q": "What does Boba do after her snack?",
"z": "吃完點心後，粉圓做什麼？",
"opts": [
[
"She goes down her slide.",
"她溜滑梯。",
true
],
[
"She takes a bath.",
"她洗澡。"
],
[
"She eats some cake.",
"她吃蛋糕。"
]
]
},
{
"q": "Who washes the plate?",
"z": "誰洗盤子？",
"opts": [
[
"Lily.",
"莉莉。",
true
],
[
"Mom.",
"媽媽。"
],
[
"Boba.",
"粉圓。"
]
]
}
],
"biz6": [
{
"q": "What does Chick want to get?",
"z": "小雞想要得到什麼？",
"opts": [
[
"A red kite.",
"一個紅色風箏。",
true
],
[
"A blue ball.",
"一顆藍色的球。"
],
[
"A plum tree.",
"一棵李子樹。"
]
]
},
{
"q": "Who does Frog tell?",
"z": "青蛙告訴了誰？",
"opts": [
[
"His friends.",
"他的朋友們。",
true
],
[
"His mom.",
"他的媽媽。"
],
[
"The king.",
"國王。"
]
]
}
],
"wis6": [
{
"q": "Who does Papa go to for help?",
"z": "爸爸去找誰幫忙？",
"opts": [
[
"The wise rabbi.",
"智慧的拉比。",
true
],
[
"The king.",
"國王。"
],
[
"His mom.",
"他的媽媽。"
]
]
},
{
"q": "Where does the goat eat?",
"z": "山羊在哪裡吃東西？",
"opts": [
[
"Next to the stove.",
"在爐子旁邊。",
true
],
[
"In the crib.",
"在嬰兒床裡。"
],
[
"On the bench.",
"在長椅上。"
]
]
}
],
"pip": [
{
"q": "What does Mom tell Pip to put on?",
"z": "媽媽叫皮皮穿上什麼？",
"opts": [
[
"a raincoat and boots",
"雨衣和雨靴",
true
],
[
"a hat and gloves",
"帽子和手套"
],
[
"a coat and a sweater",
"外套和毛衣"
]
]
},
{
"q": "What does Pip see after the rain stops?",
"z": "雨停了以後，皮皮看到什麼？",
"opts": [
[
"a rainbow",
"一道彩虹",
true
],
[
"a snowman",
"一個雪人"
],
[
"a little bird",
"一隻小鳥"
]
]
}
],
"zoo": [
{
"q": "Who goes to the zoo with Mia?",
"z": "誰和米亞一起去動物園？",
"opts": [
[
"Dad",
"爸爸",
true
],
[
"Mom",
"媽媽"
],
[
"her teacher",
"她的老師"
]
]
},
{
"q": "What does the giraffe eat?",
"z": "長頸鹿吃什麼？",
"opts": [
[
"leaves from a high tree",
"高高樹上的葉子",
true
],
[
"fish in the water",
"水裡的魚"
],
[
"bananas on the ground",
"地上的香蕉"
]
]
}
],
"leo": [
{
"q": "What is wrong with Leo’s shirt?",
"z": "里歐的襯衫怎麼了？",
"opts": [
[
"It is on backwards.",
"穿反了。",
true
],
[
"It is too small.",
"太小了。"
],
[
"It is very wet.",
"濕透了。"
]
]
},
{
"q": "What does Leo eat for breakfast?",
"z": "里歐早餐吃什麼？",
"opts": [
[
"an egg and toast",
"一顆蛋和吐司",
true
],
[
"rice and soup",
"白飯和湯"
],
[
"a big hamburger",
"一個大漢堡"
]
]
}
],
"class8": [
{
"q": "What does Sam glue on the card?",
"z": "山姆把什麼黏在卡片上？",
"opts": [
[
"a red heart",
"一顆紅色愛心",
true
],
[
"a pink cake",
"一個粉紅色蛋糕"
],
[
"a yellow star",
"一顆黃色星星"
]
]
},
{
"q": "Where do they hide the card?",
"z": "他們把卡片藏在哪裡？",
"opts": [
[
"in a notebook",
"在筆記本裡",
true
],
[
"under a desk",
"在桌子下面"
],
[
"in a lunch box",
"在午餐盒裡"
]
]
}
],
"sun8": [
{
"q": "What does Mia like to do?",
"z": "米亞喜歡做什麼？",
"opts": [
[
"ride a bike",
"騎腳踏車",
true
],
[
"play the piano",
"彈鋼琴"
],
[
"swim in the pool",
"在游泳池游泳"
]
]
},
{
"q": "Who finds the ball?",
"z": "誰找到了球？",
"opts": [
[
"a girl on the other side",
"另一邊的一個女孩",
true
],
[
"a boy on a skateboard",
"一個溜滑板的男孩"
],
[
"Max, their little dog",
"他們的小狗麥斯"
]
]
}
],
"house8": [
{
"q": "What is under the armchair?",
"z": "扶手椅下面有什麼？",
"opts": [
[
"a sock",
"一隻襪子",
true
],
[
"a ball",
"一顆球"
],
[
"a teddy bear",
"一隻泰迪熊"
]
]
},
{
"q": "What does Mia give Coco at the end?",
"z": "最後米亞給可可什麼？",
"opts": [
[
"a big hug",
"一個大大的擁抱",
true
],
[
"a small fish",
"一條小魚"
],
[
"a red ball",
"一顆紅色的球"
]
]
}
],
"feel8": [
{
"q": "What does Bobo put on his head?",
"z": "波波把什麼放在頭上？",
"opts": [
[
"a sock",
"一隻襪子",
true
],
[
"a hat",
"一頂帽子"
],
[
"a bowl",
"一個碗"
]
]
},
{
"q": "Where does Sam find the ball?",
"z": "山姆在哪裡找到球？",
"opts": [
[
"in the garden",
"在花園裡",
true
],
[
"under the bed",
"在床底下"
],
[
"in the kitchen",
"在廚房裡"
]
]
}
],
"work8": [
{
"q": "What day is it at school?",
"z": "今天學校是什麼日子？",
"opts": [
[
"Dress-Up Day",
"變裝日",
true
],
[
"Sports Day",
"運動會"
],
[
"Book Day",
"閱讀日"
]
]
},
{
"q": "What does Ana want to grow?",
"z": "安娜想種什麼？",
"opts": [
[
"corn",
"玉米",
true
],
[
"flowers",
"花"
],
[
"apples",
"蘋果"
]
]
}
],
"eat8": [
{
"q": "What does Papa Bear make?",
"z": "熊爸爸做了什麼？",
"opts": [
[
"sandwiches with bread and cheese",
"用麵包和起司做的三明治",
true
],
[
"a cake with grapes",
"加了葡萄的蛋糕"
],
[
"soup with carrots",
"加了紅蘿蔔的湯"
]
]
},
{
"q": "What do the bears eat last?",
"z": "熊熊一家最後吃什麼？",
"opts": [
[
"ice cream",
"冰淇淋",
true
],
[
"yogurt",
"優格"
],
[
"corn",
"玉米"
]
]
}
],
"snow8": [
{
"q": "What does Mom tell Mia to put on first?",
"z": "媽媽先叫米亞穿上什麼？",
"opts": [
[
"a sweater and a coat",
"毛衣和外套",
true
],
[
"a hat and gloves",
"帽子和手套"
],
[
"a raincoat and boots",
"雨衣和靴子"
]
]
},
{
"q": "What do Mia and Sam make together?",
"z": "米亞和山姆一起做了什麼？",
"opts": [
[
"a big snowman",
"一個大雪人",
true
],
[
"a snow house",
"一間雪屋"
],
[
"a snow cake",
"一個雪蛋糕"
]
]
}
],
"ham8": [
{
"q": "What is on Boba’s head?",
"z": "粉圓的頭上有什麼？",
"opts": [
[
"a gray stripe",
"一條灰色條紋",
true
],
[
"a red bow",
"一個紅色蝴蝶結"
],
[
"a white spot",
"一個白色斑點"
]
]
},
{
"q": "What does Lily give Boba in the evening?",
"z": "傍晚莉莉給粉圓什麼？",
"opts": [
[
"food, carrot and water",
"食物、紅蘿蔔和水",
true
],
[
"candy and juice",
"糖果和果汁"
],
[
"milk and cookies",
"牛奶和餅乾"
]
]
}
],
"boba8a": [
{
"q": "What does Dad find next to the refrigerator?",
"z": "爸爸在冰箱旁邊找到什麼？",
"opts": [
[
"his lost key",
"他弄丟的鑰匙",
true
],
[
"a lost sock",
"一隻不見的襪子"
],
[
"the lost hamster",
"走失的倉鼠"
]
]
},
{
"q": "Where does Mom want to put food?",
"z": "媽媽想把食物放在哪裡？",
"opts": [
[
"on the rug",
"在地毯上",
true
],
[
"in the cage",
"在籠子裡"
],
[
"on the stairs",
"在樓梯上"
]
]
}
],
"boba8b": [
{
"q": "What did Lily do when Boba was scared?",
"z": "粉圓害怕的時候，莉莉做了什麼？",
"opts": [
[
"She spoke softly.",
"她輕聲說話。",
true
],
[
"She shouted loudly.",
"她大聲喊叫。"
],
[
"She went to bed.",
"她去睡覺了。"
]
]
},
{
"q": "How does Lily feel at the end?",
"z": "故事最後，莉莉覺得怎麼樣？",
"opts": [
[
"She is smiling.",
"她在微笑。",
true
],
[
"She is crying.",
"她在哭。"
],
[
"She is angry.",
"她在生氣。"
]
]
}
],
"biz8": [
{
"q": "What did one boy want too?",
"z": "有一個男孩還想要什麼？",
"opts": [
[
"water",
"水",
true
],
[
"juice",
"果汁"
],
[
"ice cream",
"冰淇淋"
]
]
},
{
"q": "What did Zoe buy with her savings?",
"z": "柔伊用存下來的錢買了什麼？",
"opts": [
[
"new soccer shoes",
"新的足球鞋",
true
],
[
"a new bike",
"一台新腳踏車"
],
[
"a big doll",
"一個大娃娃"
]
]
}
],
"wis8": [
{
"q": "Where did Honi fall asleep?",
"z": "何尼在哪裡睡著了？",
"opts": [
[
"by a big rock",
"在一塊大石頭旁邊",
true
],
[
"under the little tree",
"在小樹下面"
],
[
"in his house",
"在他家裡"
]
]
},
{
"q": "What did Honi see when he got up?",
"z": "何尼醒來時看到什麼？",
"opts": [
[
"a big tree full of fruit",
"一棵結滿果實的大樹",
true
],
[
"a little tree with no fruit",
"一棵沒有果實的小樹"
],
[
"an old farmer planting trees",
"一位正在種樹的老農夫"
]
]
}
],
"mimi": [
{
"q": "What does Mimi do when the big fish sees her?",
"z": "大魚看到米米時，米米做了什麼？",
"opts": [
[
"She pretends to be a lionfish.",
"她假裝成一隻獅子魚。",
true
],
[
"She hides under the sand.",
"她躲到沙子下面。"
],
[
"She bites the big fish.",
"她咬了大魚。"
]
]
},
{
"q": "In the story, what does “predator” mean?",
"z": "在故事裡，「predator」是什麼意思？",
"opts": [
[
"An animal that hunts other animals.",
"會獵捕其他動物的動物。",
true
],
[
"An animal that sleeps in a cave.",
"在洞裡睡覺的動物。"
],
[
"A plant that grows in the sea.",
"長在海裡的植物。"
]
]
}
],
"storm": [
{
"q": "What happens when the lights go out?",
"z": "燈熄了的時候發生什麼事？",
"opts": [
[
"Ava turns on the flashlight.",
"艾娃打開手電筒。",
true
],
[
"Ben goes outside to play.",
"班跑到外面玩。"
],
[
"Mom goes to sleep right away.",
"媽媽馬上去睡覺。"
]
]
},
{
"q": "In the story, what does “supplies” mean?",
"z": "在故事裡，「supplies」是什麼意思？",
"opts": [
[
"Things you need, like food and water.",
"需要的東西，像食物和水。",
true
],
[
"Loud sounds in the night sky.",
"夜空中很大的聲音。"
],
[
"A safe place away from windows.",
"遠離窗戶的安全地方。"
]
]
}
],
"rosie": [
{
"q": "How does Rosie get into space?",
"z": "蘿西怎麼到太空去？",
"opts": [
[
"A big rocket carries her.",
"一枚大火箭載她去。",
true
],
[
"She rolls up a tall mountain.",
"她滾上一座高山。"
],
[
"A big bird carries her.",
"一隻大鳥載她去。"
]
]
},
{
"q": "In the story, what does “data” mean?",
"z": "在故事裡，「data」是什麼意思？",
"opts": [
[
"Facts and information.",
"事實和資訊。",
true
],
[
"Rocks and red dust.",
"石頭和紅色的灰塵。"
],
[
"Planets near the sun.",
"靠近太陽的行星。"
]
]
}
],
"band11": [
{
"q": "What does Jay do to help the band?",
"z": "傑做了什麼來幫忙樂團？",
"opts": [
[
"He practices the drum every day.",
"他每天練習打鼓。",
true
],
[
"He finds a new drummer.",
"他找到一個新鼓手。"
],
[
"He plays the guitar for Nina.",
"他幫妮娜彈吉他。"
]
]
},
{
"q": "In the story, what does “rhythm” mean?",
"z": "在故事裡，「rhythm」是什麼意思？",
"opts": [
[
"A steady pattern of beats.",
"穩定、有規律的拍子。",
true
],
[
"A loud cheer from people.",
"人們大聲的歡呼。"
],
[
"A kind of music instrument.",
"一種樂器。"
]
]
}
],
"trap11": [
{
"q": "What happens when the fly lands on the leaf?",
"z": "蒼蠅停在葉子上時發生什麼事？",
"opts": [
[
"The trap shuts. Snap!",
"陷阱啪一聲關起來！",
true
],
[
"The fly eats the leaf.",
"蒼蠅把葉子吃掉。"
],
[
"The leaf turns blue.",
"葉子變成藍色。"
]
]
},
{
"q": "In the story, what does “digest” mean?",
"z": "在故事裡，「digest」是什麼意思？",
"opts": [
[
"Break down food to use it.",
"把食物分解來吸收。",
true
],
[
"Smell something sweet.",
"聞到甜甜的味道。"
],
[
"Give water to a plant.",
"幫植物澆水。"
]
]
}
],
"robot11": [
{
"q": "Who helps Jay make the robot?",
"z": "誰幫傑做機器人？",
"opts": [
[
"Grandpa",
"爺爺",
true
],
[
"Nina",
"妮娜"
],
[
"Ms. Lin",
"林老師"
]
]
},
{
"q": "In the story, what does “reuse” mean?",
"z": "在故事裡，「reuse」是什麼意思？",
"opts": [
[
"Use something again.",
"把東西再用一次。",
true
],
[
"Throw something away.",
"把東西丟掉。"
],
[
"Buy something new.",
"買新的東西。"
]
]
}
],
"camp11": [
{
"q": "How does Grandpa help Nina cross the bridge?",
"z": "爺爺怎麼幫妮娜過橋？",
"opts": [
[
"He holds her hand.",
"他牽著她的手。",
true
],
[
"He carries her on his back.",
"他把她背在背上。"
],
[
"He gives her a rope.",
"他給她一條繩子。"
]
]
},
{
"q": "In the story, what does “trail” mean?",
"z": "在故事裡，「trail」是什麼意思？",
"opts": [
[
"A path for walking in nature.",
"在大自然裡走路的小路。",
true
],
[
"A small house made of cloth.",
"用布做的小房子。"
],
[
"A bridge made of rope.",
"用繩子做的橋。"
]
]
}
],
"boat11": [
{
"q": "Which team wins the dragon boat race?",
"z": "哪一隊贏了龍舟比賽？",
"opts": [
[
"The red team",
"紅隊",
true
],
[
"The blue team",
"藍隊"
],
[
"The green team",
"綠隊"
]
]
},
{
"q": "In the story, what does “cooperate” mean?",
"z": "在故事裡，「cooperate」是什麼意思？",
"opts": [
[
"Work together as a team.",
"像一個團隊一起合作。",
true
],
[
"Row faster than everyone.",
"划得比大家都快。"
],
[
"Stop and take a rest.",
"停下來休息。"
]
]
}
],
"stripe11": [
{
"q": "What does Hover look like?",
"z": "小飛長什麼樣子？",
"opts": [
[
"She has yellow and black stripes.",
"她有黃色和黑色的條紋。",
true
],
[
"She has red and white spots.",
"她有紅色和白色的斑點。"
],
[
"She has long blue wings.",
"她有長長的藍色翅膀。"
]
]
},
{
"q": "In the story, what does “avoid” mean?",
"z": "在故事裡，「avoid」是什麼意思？",
"opts": [
[
"Stay away from something.",
"遠離某樣東西。",
true
],
[
"Look for something.",
"尋找某樣東西。"
],
[
"Play with something.",
"跟某樣東西玩。"
]
]
}
],
"star11": [
{
"q": "What does the comet have?",
"z": "彗星有什麼？",
"opts": [
[
"A long, bright tail",
"一條又長又亮的尾巴",
true
],
[
"Many moons",
"很多顆衛星"
],
[
"Billions of stars",
"數十億顆星星"
]
]
},
{
"q": "In the story, what does “orbit” mean?",
"z": "在故事裡，「orbit」是什麼意思？",
"opts": [
[
"Move in a circle around something.",
"繞著某個東西轉圈。",
true
],
[
"Shine with a bright light.",
"發出明亮的光。"
],
[
"Fall down to the ground.",
"掉到地上。"
]
]
}
],
"ham11": [
{
"q": "How do hamsters carry seeds home?",
"z": "倉鼠怎麼把種子帶回家？",
"opts": [
[
"They fill their cheeks with seeds.",
"牠們把種子塞滿臉頰。",
true
],
[
"They hold seeds with their tails.",
"牠們用尾巴拿種子。"
],
[
"They roll seeds with their noses.",
"牠們用鼻子滾種子。"
]
]
},
{
"q": "In the story, what does “shelter” mean?",
"z": "在故事裡，「shelter」是什麼意思？",
"opts": [
[
"A safe place to stay.",
"可以待著的安全地方。",
true
],
[
"Food that animals store.",
"動物儲存的食物。"
],
[
"An animal that hunts others.",
"會獵捕別的動物的動物。"
]
]
}
],
"boba11a": [
{
"q": "What was Boba doing when Lily checked on her?",
"z": "莉莉去看粉圓時，粉圓在做什麼？",
"opts": [
[
"She was asleep in her house.",
"她在小房子裡睡覺。",
true
],
[
"She was running on her wheel.",
"她在滾輪上跑步。"
],
[
"She was hiding under the bed.",
"她躲在床底下。"
]
]
},
{
"q": "In the story, what does “predict” mean?",
"z": "在故事裡，「predict」是什麼意思？",
"opts": [
[
"Say what will happen later.",
"說出之後會發生什麼事。",
true
],
[
"Get food and water ready.",
"準備好食物和水。"
],
[
"Make a very loud sound.",
"發出很大的聲音。"
]
]
}
],
"boba11b": [
{
"q": "What happened when Lily played a soft melody?",
"z": "莉莉演奏輕柔的旋律時，發生了什麼事？",
"opts": [
[
"Boba came out and listened.",
"粉圓跑出來聽。",
true
],
[
"Boba ran away and hid.",
"粉圓跑走躲起來。"
],
[
"Boba fell asleep right away.",
"粉圓馬上睡著了。"
]
]
},
{
"q": "In the story, what does “melody” mean?",
"z": "在故事裡，「melody」是什麼意思？",
"opts": [
[
"A tune made of musical notes.",
"由音符組成的曲調。",
true
],
[
"A room for practicing music.",
"練習音樂的房間。"
],
[
"A person who plays music.",
"演奏音樂的人。"
]
]
}
],
"biz11": [
{
"q": "What did Kai and Tom do with their extra money?",
"z": "凱和湯姆怎麼用多出來的錢？",
"opts": [
[
"They gave part to the school garden.",
"他們把一部分捐給學校花園。",
true
],
[
"They bought new toys for themselves.",
"他們幫自己買了新玩具。"
],
[
"They spent it all on candy.",
"他們全部拿去買糖果。"
]
]
},
{
"q": "In the story, what does “handcrafted” mean?",
"z": "在故事裡，「handcrafted」是什麼意思？",
"opts": [
[
"Made by hand, one by one.",
"一個一個用手做的。",
true
],
[
"Bought from a big store.",
"從大商店買來的。"
],
[
"Made by a big machine.",
"用大機器做的。"
]
]
}
],
"wis11": [
{
"q": "What happened after the teachers found Hillel?",
"z": "老師們發現希列爾以後，發生了什麼事？",
"opts": [
[
"He could study for free.",
"他可以免費讀書。",
true
],
[
"He had to leave the school.",
"他必須離開學校。"
],
[
"He had to chop more wood.",
"他必須砍更多木頭。"
]
]
},
{
"q": "In the story, what does “pass down” mean?",
"z": "在故事裡，「pass down」是什麼意思？",
"opts": [
[
"Give to people who come later.",
"傳給後來的人。",
true
],
[
"Climb down from a roof.",
"從屋頂爬下來。"
],
[
"Fall down like snow.",
"像雪一樣落下來。"
]
]
}
],
"lena": [
{
"q": "How did Lena’s song change the people in her town?",
"z": "蓮娜的曲子怎麼改變了鎮上的人？",
"opts": [
[
"They listened to the rain in a new way.",
"他們用新的方式聆聽雨聲。",
true
],
[
"They asked the rain to stop falling.",
"他們希望雨不要再下了。"
],
[
"They moved away to a sunny town.",
"他們搬到一個晴朗的小鎮。"
]
]
},
{
"q": "In the story, what does “compose” mean?",
"z": "在故事裡，「compose」是什麼意思？",
"opts": [
[
"to write a new piece of music",
"寫出一首新的曲子",
true
],
[
"to play music very loudly",
"非常大聲地演奏音樂"
],
[
"to clean a musical instrument",
"清潔一件樂器"
]
]
}
],
"tomas": [
{
"q": "Why was everyone in Tomas’s village safe after the eruption?",
"z": "火山噴發後，為什麼托馬斯村子裡的人都平安？",
"opts": [
[
"They listened to the scientists and left.",
"他們聽科學家的話離開了。",
true
],
[
"They hid inside their strong houses.",
"他們躲在堅固的房子裡。"
],
[
"The lava flowed away from the farms.",
"岩漿流向遠離農田的地方。"
]
]
},
{
"q": "In the story, what does “dormant” mean?",
"z": "在故事裡，「dormant」是什麼意思？",
"opts": [
[
"quiet or sleeping for a long time",
"安靜或沉睡了很久",
true
],
[
"very hot and about to explode",
"非常熱而且快要爆發"
],
[
"covered with tall green trees",
"長滿高大的綠色樹木"
]
]
}
],
"bot12": [
{
"q": "What attracted insects to the pitcher plant?",
"z": "是什麼吸引昆蟲靠近豬籠草？",
"opts": [
[
"its bright color and sweet smell",
"它鮮豔的顏色和甜甜的香味",
true
],
[
"its loud buzzing sound",
"它很大的嗡嗡聲"
],
[
"its soft white flowers",
"它柔軟的白色花朵"
]
]
},
{
"q": "In the story, what does “thrive” mean?",
"z": "在故事裡，「thrive」是什麼意思？",
"opts": [
[
"to grow strong and healthy",
"長得強壯又健康",
true
],
[
"to slowly dry up and die",
"慢慢乾掉然後死去"
],
[
"to catch small insects",
"抓住小昆蟲"
]
]
}
],
"land12": [
{
"q": "Why did Max’s family put solar panels on the roof?",
"z": "麥克斯家為什麼在屋頂裝太陽能板？",
"opts": [
[
"to use energy that will not run out",
"使用不會用完的能源",
true
],
[
"to keep the rain out of the house",
"不讓雨水進到屋子裡"
],
[
"to make their house look more modern",
"讓房子看起來更現代"
]
]
},
{
"q": "In the story, what does “conserve” mean?",
"z": "在故事裡，「conserve」是什麼意思？",
"opts": [
[
"to use less so it lasts",
"少用一點讓它用得更久",
true
],
[
"to buy more of something",
"買更多某樣東西"
],
[
"to throw something away",
"把某樣東西丟掉"
]
]
}
],
"eco12": [
{
"q": "How does good tourism help the island?",
"z": "好的觀光怎麼幫助這座島？",
"opts": [
[
"It helps the people who live there.",
"它幫助住在那裡的人。",
true
],
[
"It brings more trash to the beach.",
"它把更多垃圾帶到海灘。"
],
[
"It keeps all the visitors away.",
"它讓所有遊客都不來。"
]
]
},
{
"q": "In the story, what does “respectful” mean?",
"z": "在故事裡，「respectful」是什麼意思？",
"opts": [
[
"showing care and causing no harm",
"表現出關心，不造成傷害",
true
],
[
"being loud and very excited",
"很吵而且非常興奮"
],
[
"being afraid of wild animals",
"害怕野生動物"
]
]
}
],
"weave12": [
{
"q": "How did Max feel about his family’s culture at the end?",
"z": "故事最後，麥克斯對家族的文化有什麼感覺？",
"opts": [
[
"He felt proud of it.",
"他感到很驕傲。",
true
],
[
"He felt bored by it.",
"他覺得很無聊。"
],
[
"He felt it was useless.",
"他覺得它沒有用。"
]
]
},
{
"q": "In the story, what does “pass down” mean?",
"z": "在故事裡，「pass down」是什麼意思？",
"opts": [
[
"to teach or give to younger people",
"教給或傳給年輕的一代",
true
],
[
"to drop something on the floor",
"把東西掉在地上"
],
[
"to sell something at a market",
"在市場上賣東西"
]
]
}
],
"torn12": [
{
"q": "Why did the siren go off?",
"z": "警報器為什麼響起來？",
"opts": [
[
"to warn people about the tornado",
"警告大家龍捲風來了",
true
],
[
"to start the school day",
"宣布學校開始上課"
],
[
"to call people to the river",
"叫大家到河邊去"
]
]
},
{
"q": "In the story, what does “seek shelter” mean?",
"z": "在故事裡，「seek shelter」是什麼意思？",
"opts": [
[
"to find a safe place to stay",
"找一個安全的地方待著",
true
],
[
"to look for something you lost",
"尋找你弄丟的東西"
],
[
"to build a brand-new house",
"蓋一棟全新的房子"
]
]
}
],
"snake12": [
{
"q": "What did Max learn about how animals stay safe?",
"z": "麥克斯學到動物怎麼保護自己？",
"opts": [
[
"Some are tough, and some are clever.",
"有些很強悍，有些很聰明。",
true
],
[
"All snakes are very dangerous.",
"所有的蛇都非常危險。"
],
[
"Predators never eat any snakes.",
"掠食者從來不吃蛇。"
]
]
},
{
"q": "In the story, what does “imitate” mean?",
"z": "在故事裡，「imitate」是什麼意思？",
"opts": [
[
"to copy how something looks or acts",
"模仿某樣東西的外表或動作",
true
],
[
"to attack another animal",
"攻擊另一種動物"
],
[
"to hide under the ground",
"躲到地底下"
]
]
}
],
"signal12": [
{
"q": "Why didn’t Ava’s mother say the signal was from aliens?",
"z": "艾娃的媽媽為什麼沒有說訊號來自外星人？",
"opts": [
[
"They had to check the data first.",
"他們必須先檢查資料。",
true
],
[
"She did not hear Ava’s question.",
"她沒有聽到艾娃的問題。"
],
[
"She knew it came from a phone.",
"她知道訊號來自一支手機。"
]
]
},
{
"q": "In the story, what does “extraterrestrial” mean?",
"z": "在故事裡，「extraterrestrial」是什麼意思？",
"opts": [
[
"from somewhere outside planet Earth",
"來自地球以外的地方",
true
],
[
"very old and broken",
"非常老舊而且壞掉"
],
[
"living deep in the sea",
"住在很深的海裡"
]
]
}
],
"ham12": [
{
"q": "Why did Lily put a counter on Boba’s wheel?",
"z": "莉莉為什麼在粉圓的滾輪上裝計數器？",
"opts": [
[
"to test her prediction about running",
"測試她對跑步的預測",
true
],
[
"to make the wheel spin faster",
"讓滾輪轉得更快"
],
[
"to stop Boba from running at night",
"讓粉圓晚上不要跑"
]
]
},
{
"q": "In the story, what does “predict” mean?",
"z": "在故事裡，「predict」是什麼意思？",
"opts": [
[
"to say what you think will happen",
"說出你認為會發生的事",
true
],
[
"to write down what already happened",
"寫下已經發生的事"
],
[
"to show your results to others",
"把你的結果給別人看"
]
]
}
],
"boba12a": [
{
"q": "What was Lily’s answer in the class debate?",
"z": "莉莉在班上辯論的答案是什麼？",
"opts": [
[
"Only inside a sealed home with air and water",
"只能住在有空氣和水的密封家裡",
true
],
[
"Yes, because Mars is just like Earth",
"可以，因為火星和地球一模一樣"
],
[
"No, because Mars is too far away",
"不行，因為火星太遠了"
]
]
},
{
"q": "In the story, what does “atmosphere” mean?",
"z": "在故事裡，「atmosphere」是什麼意思？",
"opts": [
[
"the layer of air around a planet",
"包圍行星的一層空氣",
true
],
[
"the frozen water on a planet",
"行星上結冰的水"
],
[
"a big rock moving in space",
"在太空中移動的大石頭"
]
]
}
],
"boba12b": [
{
"q": "Why did Lily ask Grandma Chen to clean only the dirty corner?",
"z": "莉莉為什麼請陳奶奶只清理髒的角落？",
"opts": [
[
"Boba feels comfort from her own smell.",
"粉圓聞到自己的味道會覺得安心。",
true
],
[
"Lily wanted to save some food.",
"莉莉想省下一些食物。"
],
[
"Grandma Chen did not have much time.",
"陳奶奶沒有很多時間。"
]
]
},
{
"q": "In the story, what does “would rather” mean?",
"z": "在故事裡，「would rather」是什麼意思？",
"opts": [
[
"to like one choice more than another",
"比較喜歡其中一個選擇",
true
],
[
"to be afraid of doing something",
"害怕做某件事"
],
[
"to do something very quickly",
"很快地做某件事"
]
]
}
],
"biz12": [
{
"q": "What big lesson did Kai learn from the bike tours?",
"z": "凱從單車導覽學到什麼重要的道理？",
"opts": [
[
"Listen to people and solve their problems.",
"傾聽別人並解決他們的問題。",
true
],
[
"Always make your prices the lowest.",
"價錢永遠要訂得最便宜。"
],
[
"Do every job all by yourself.",
"每件工作都要自己一個人做。"
]
]
},
{
"q": "In the story, what does “recommend” mean?",
"z": "在故事裡，「recommend」是什麼意思？",
"opts": [
[
"to tell others that something is good",
"告訴別人某樣東西很好",
true
],
[
"to ask to get your money back",
"要求把錢退回來"
],
[
"to rent a bike for one day",
"租一台單車一天"
]
]
}
],
"wis12": [
{
"q": "Why did Shammai send the visitor away?",
"z": "沙買為什麼把訪客趕走？",
"opts": [
[
"He thought the request was not serious.",
"他覺得這個要求不認真。",
true
],
[
"He was too busy building a house.",
"他忙著蓋房子沒有空。"
],
[
"The visitor had come too late.",
"訪客來得太晚了。"
]
]
},
{
"q": "In the story, what does “debate” mean?",
"z": "在故事裡，「debate」是什麼意思？",
"opts": [
[
"a talk where people share different views",
"大家分享不同看法的討論",
true
],
[
"a long trip to a faraway place",
"去遠方的一趟長途旅行"
],
[
"a game of standing on one foot",
"單腳站立的遊戲"
]
]
}
]
};
(window.STORIES || []).forEach(b => { const m = QMORE[b.id]; if (m && b.quiz.length === 3) b.quiz.splice(2, 0, ...m.map(q => ({ type: 'txt', q: q.q, z: q.z, opts: q.opts }))); });
})();
