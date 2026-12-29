// 聖經人物卡 · 箴言 (Proverbs) — book info + cards.
// Verse text comes from data/proverbs.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/proverbs.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (1 Kings; the New Testament) appear in prose only.
// Flagged rather than decided: how much Solomon wrote; who Agur and Lemuel were; and that proverbs state what is generally
// true, not guarantees for every case.

window.BOOKS.push({
  id: "proverbs",
  zh: "箴言", en: "Proverbs", abbr: { zh: "箴", en: "Prov" },
  chapters: 31,
  order: 20, section: { zh: "詩歌智慧書", en: "Wisdom & Poetry" },
  fan: ["fear_of_yahweh_beginning", "lady_wisdom_calls", "trust_with_all_your_heart"],
  summary: {
    zh: "箴言是智慧的教訓，許多歸於所羅門，另有智慧人的言語、亞古珥和利慕伊勒王母親的話。前九章是父母對兒子的叮嚀，以「智慧」和「愚昧」兩位女子作比喻；第 10–29 章是一條條短箴言；末兩章是亞古珥、利慕伊勒和「才德的婦人」。全書的起點是：敬畏耶和華是知識的開端（1:7）。箴言教人在言語、工作、友誼、金錢和家庭中活得有智慧。",
    en: "Proverbs is wisdom teaching, much of it linked to Solomon, with sayings of the wise, of Agur and of King Lemuel’s mother. Chapters 1–9 are a parent’s counsel to a son, picturing Wisdom and Folly as two women; chapters 10–29 are short sayings; the last two hold Agur, Lemuel and the worthy woman. Its starting point: the fear of Yahweh is the beginning of knowledge (1:7). It trains wise living in speech, work, friendship, money and home."
  },
  outline: [
    { zh: "箴言的目的；智慧呼喊", en: "Purpose; Wisdom cries out" },
    { zh: "尋求智慧如尋銀子", en: "Seek wisdom like silver" },
    { zh: "專心仰賴耶和華", en: "Trust with all your heart" },
    { zh: "要得智慧；保守你心", en: "Get wisdom; guard your heart" },
    { zh: "遠避淫婦", en: "Shun the adulteress" },
    { zh: "察看螞蟻；七樣恨惡", en: "The ant; seven hated things" },
    { zh: "路上的愚昧少年", en: "A simple youth led astray" },
    { zh: "智慧在高處呼喚", en: "Wisdom calls from the heights" },
    { zh: "智慧與愚昧的筵席", en: "Two banquets" },
    { zh: "義人與惡人的言行", en: "Righteous and wicked" },
    { zh: "誠實的天平", en: "Honest scales" },
    { zh: "喜愛管教", en: "Loving discipline" },
    { zh: "謹守言語與同行的人", en: "Guard words and company" },
    { zh: "似乎正路的終點", en: "A way that seems right" },
    { zh: "回答柔和", en: "A gentle answer" },
    { zh: "人謀在神手中", en: "Plans in God’s hands" },
    { zh: "朋友與和睦", en: "Friends and peace" },
    { zh: "舌頭的權柄", en: "The power of the tongue" },
    { zh: "貧富與忍耐", en: "Poverty, wealth and patience" },
    { zh: "酒、言語與公平", en: "Wine, words and honest weights" },
    { zh: "王心在神手中", en: "A king’s heart in God’s hand" },
    { zh: "美名勝大財", en: "A good name" },
    { zh: "智慧人的教訓", en: "Words of the wise" },
    { zh: "不可嫉妒惡人", en: "Do not envy the wicked" },
    { zh: "善待仇敵", en: "Kindness to enemies" },
    { zh: "愚昧人與懶惰人", en: "Fools and sluggards" },
    { zh: "朋友的傷痕；鐵磨鐵", en: "Faithful wounds; iron sharpens" },
    { zh: "義人壯膽如獅", en: "Bold as a lion" },
    { zh: "異象與管教", en: "Vision and discipline" },
    { zh: "亞古珥的言語", en: "The words of Agur" },
    { zh: "利慕伊勒；才德的婦人", en: "Lemuel; the worthy woman" }
  ],
  notes: {
    zh: "小提示：箴言是通常成立的智慧觀察，不是每一次都保證兌現的應許；約伯記和傳道書提醒我們例外很多。許多箴言把兩句對照排列。「淫婦」與「愚昧婦人」是對兒子的警告比喻，並非針對所有女性；第 31 章則高舉女性的智慧和能力。所羅門的智慧見列王紀上 3–4 章。亞古珥與利慕伊勒身分不詳。",
    en: "Good to know: proverbs are observations that generally hold, not guarantees for every case; Job and Ecclesiastes remind us of the exceptions. Many set two lines in contrast. The “adulteress” and the foolish woman are warnings to a son, not a verdict on women; chapter 31 honours a woman’s wisdom and strength. On Solomon’s wisdom see 1 Kings 3–4. Who Agur and Lemuel were is unknown."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "fear_of_yahweh_beginning", book: "proverbs", no: 1, kind: "other", type: "wisdom", rarity: 6,
    zh: "智慧的開端", en: "The Beginning of Wisdom",
    tag: { zh: "敬畏耶和華", en: "The Fear of Yahweh" },
    role: { zh: "全書的起點和鑰匙（1:1–7；9:10）", en: "The book’s starting point and key (1:1–7; 9:10)" },
    ch: [1, 9],
    passages: ["1:1-7", "9:10"],
    moves: [
      { zh: "知識的開端", en: "Where Knowledge Starts", ref: "1:7",
        dzh: "敬畏耶和華是知識的開端",
        den: "The fear of Yahweh is the beginning of knowledge" },
      { zh: "認識至聖者", en: "Knowing the Holy One", ref: "9:10",
        dzh: "敬畏耶和華是智慧的開端；認識至聖者便是聰明。",
        den: "The fear of Yahweh is the beginning of wisdom. The knowledge of the Holy One is understanding." }
    ],
    traits: [
      { k: "identity", zh: "「敬畏」是尊敬信靠，不是恐懼逃避", en: "Fear here means reverent trust, not dread" },
      { k: "strength", zh: "全書首尾呼應（1:7；31:30）", en: "Frames the book (1:7; 31:30)" }
    ],
    lesson: {
      zh: "箴言開宗明義：智慧不是單靠聰明或資訊，起點是敬畏耶和華。承認自己不是宇宙中心，才肯學習、受教。愚妄人不是沒智商，而是藐視訓誨。知道很多不等於懂得生活；先問「我向誰負責」，再問「我該怎樣做」。",
      en: "Proverbs begins by saying wisdom is not cleverness or information alone; it starts with the fear of Yahweh. Only one who admits not being the centre will learn and be taught. The fool is not short of intellect but scorns instruction. Knowing much is not knowing how to live; ask first to whom you answer, then what to do."
    },
    quote: { ref: "1:7",
      zh: "敬畏耶和華是知識的開端",
      en: "The fear of Yahweh is the beginning of knowledge" },
    keyVerses: ["1:1", "1:5", "1:7", "9:10"],
    intro: {
      zh: "一句話定下全書的方向（1:7）。",
      en: "One line sets the course (1:7)."
    },
    tip: {
      zh: "對照約伯記 28:28。",
      en: "Compare Job 28:28."
    },
    related: ["trust_with_all_your_heart", "lady_wisdom_calls"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "do_not_consent_to_sinners", book: "proverbs", no: 2, kind: "other", type: "scheme", rarity: 2,
    zh: "不可隨從惡人", en: "Do Not Consent",
    tag: { zh: "父母的叮嚀", en: "A Parent’s Warning" },
    role: { zh: "全書第一個具體勸告（1:8–19）", en: "The first concrete counsel (1:8–19)" },
    ch: [1],
    passages: ["1:8-19"],
    moves: [
      { zh: "聽父母訓誨", en: "Listen", ref: "1:8",
        dzh: "我兒，要聽你父親的訓誨",
        den: "My son, listen to your father’s instruction" },
      { zh: "拒絕引誘", en: "Say No", ref: "1:10",
        dzh: "我兒，惡人若引誘你，你不可隨從。",
        den: "My son, if sinners entice you, don’t consent." }
    ],
    traits: [
      { k: "strength", zh: "父親和母親的教導並列", en: "Father’s and mother’s teaching together" },
      { k: "identity", zh: "警告「一同發財」的團夥", en: "Warns against gangs promising shared loot" }
    ],
    lesson: {
      zh: "惡人說：「跟我們一起，有分享的財物。」年輕人容易被歸屬感和快錢吸引。智慧的第一課是敢說不；那種生活最後是埋伏自己的命。今天的同儕壓力和捷徑也是一樣。",
      en: "“Come with us, we’ll share the loot.” Young people are drawn by belonging and quick money. The first lesson is daring to say no; such a life ambushes itself. Peer pressure and shortcuts work the same way today."
    },
    quote: { ref: "1:10",
      zh: "惡人若引誘你，你不可隨從",
      en: "if sinners entice you, don’t consent" },
    keyVerses: ["1:8", "1:10", "1:15", "1:19"],
    intro: {
      zh: "第一課：拒絕（1:10）。",
      en: "Lesson one: refuse (1:10)."
    },
    tip: {
      zh: "想想你身邊的影響力。",
      en: "Whose pull is strong on you?"
    },
    related: ["fear_of_yahweh_beginning", "the_strange_woman"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "trust_with_all_your_heart", book: "proverbs", no: 3, kind: "other", type: "faith", rarity: 5,
    zh: "專心仰賴", en: "Trust with All Your Heart",
    tag: { zh: "他必指引你的路", en: "He Will Direct Your Paths" },
    role: { zh: "最廣傳的箴言之一（3:1–12）", en: "One of the best-loved sayings (3:1–12)" },
    ch: [3],
    passages: ["3:1-12", "3:27-28"],
    moves: [
      { zh: "仰賴不自恃", en: "Don’t Lean on Yourself", ref: "3:5",
        dzh: "你要專心仰賴耶和華，不可倚靠自己的聰明",
        den: "Trust in Yahweh with all your heart, and don’t lean on your own understanding." },
      { zh: "行善不推辭", en: "Do Good Now", ref: "3:27",
        dzh: "你手若有行善的力量，不可推辭",
        den: "Don’t withhold good from those to whom it is due" }
    ],
    traits: [
      { k: "strength", zh: "把生活各方面都交給神", en: "Hands every part of life to God" },
      { k: "identity", zh: "管教出於愛（3:11-12）", en: "Discipline flows from love (3:11–12)" }
    ],
    lesson: {
      zh: "「專心仰賴」不是不用頭腦，而是不把自己的判斷當作最後根據。在一切事上認定祂，祂使路平直。同章也說有能力行善就不要拖延。信靠神與善待鄰舍是一件事。",
      en: "Trusting with all your heart does not mean switching off your mind, but not making your own judgment the final word. Acknowledge him in all your ways and he makes the paths straight. The same chapter says do good now when you can: trust in God and care for neighbours belong together."
    },
    quote: { ref: "3:6",
      zh: "在你一切所行的事上都要認定他，他必指引你的路",
      en: "In all your ways acknowledge him, and he will make your paths straight." },
    keyVerses: ["3:5", "3:6", "3:11", "3:12", "3:27"],
    intro: {
      zh: "一條路的祝福（3:5-6）。",
      en: "A blessing for the road (3:5–6)."
    },
    tip: {
      zh: "背下 3:5-6。",
      en: "Learn 3:5–6 by heart."
    },
    related: ["fear_of_yahweh_beginning", "commit_your_works"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "guard_your_heart", book: "proverbs", no: 4, kind: "other", type: "wisdom", rarity: 5,
    zh: "保守你心", en: "Guard Your Heart",
    tag: { zh: "生命的泉源", en: "The Wellspring of Life" },
    role: { zh: "父親傳給兒子的智慧（4 章）", en: "A father hands down wisdom (ch. 4)" },
    ch: [4],
    passages: ["4:1-27"],
    moves: [
      { zh: "要得智慧", en: "Get Wisdom", ref: "4:7",
        dzh: "智慧為首；所以，要得智慧。",
        den: "Wisdom is supreme. Get wisdom." },
      { zh: "保守心", en: "Keep the Heart", ref: "4:23",
        dzh: "你要保守你心，勝過保守一切",
        den: "Keep your heart with all diligence" }
    ],
    traits: [
      { k: "strength", zh: "心、口、眼、腳一併看顧", en: "Watches heart, mouth, eyes and feet" },
      { k: "identity", zh: "智慧代代相傳（4:3-4）", en: "Wisdom passed down generations (4:3–4)" }
    ],
    lesson: {
      zh: "父親回憶自己父親的教導，再傳給兒子。最重要的是保守心，因生命的果效由心發出；然後管口、看前方、走平坦的路。你心裡常想甚麼，生活就流向甚麼。",
      en: "A father recalls his own father’s teaching and passes it on. Above all keep the heart, for life flows from it; then watch your mouth, look ahead and walk straight. What fills the heart shapes the life."
    },
    quote: { ref: "4:18",
      zh: "但義人的路好像黎明的光，越照越明",
      en: "the path of the righteous is like the dawning light" },
    keyVerses: ["4:5", "4:7", "4:18", "4:23", "4:26"],
    intro: {
      zh: "從心開始（4:23）。",
      en: "Start with the heart (4:23)."
    },
    tip: {
      zh: "今天甚麼進了你的心？",
      en: "What entered your heart today?"
    },
    related: ["trust_with_all_your_heart", "the_tongue"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "the_strange_woman", book: "proverbs", no: 5, kind: "other", type: "scheme", rarity: 3,
    zh: "淫婦的蜜語", en: "Honeyed Lips",
    tag: { zh: "始於蜜，終於苦", en: "Honey Then Wormwood" },
    role: { zh: "對婚姻忠誠的警告（5、7 章）", en: "A warning for faithfulness (chs. 5, 7)" },
    ch: [5, 7],
    passages: ["5:1-23", "7:1-27"],
    moves: [
      { zh: "滴蜜的嘴", en: "Dripping Honey", ref: "5:3",
        dzh: "因為淫婦的嘴滴下蜂蜜",
        den: "For the lips of an adulteress drip honey." },
      { zh: "飲自己的井", en: "Your Own Well", ref: "5:15",
        dzh: "你要喝自己池中的水，飲自己井裡的活水。",
        den: "Drink water out of your own cistern, running water out of your own well." }
    ],
    traits: [
      { k: "strength", zh: "正面描寫夫妻之愛", en: "Celebrates married love" },
      { k: "weakness", zh: "引誘先甜後苦", en: "Temptation: sweet first, bitter later" }
    ],
    lesson: {
      zh: "父親教兒子看到結局：甜言蜜語的盡頭是死亡。第 7 章像一幕短劇：無知少年黃昏走近她家。防備的方法不只是禁止，而是珍惜自己的婚姻。今日的誘惑可能在螢幕上，道理相同。",
      en: "The father teaches his son to see the end: smooth words end in death. Chapter 7 is a little drama of a simple youth wandering near her house at dusk. The defence is not only prohibition but cherishing one’s own marriage. Today the lure may be on a screen; the lesson holds."
    },
    quote: { ref: "5:4",
      zh: "至終卻苦似茵蔯",
      en: "in the end she is as bitter as wormwood" },
    keyVerses: ["5:3", "5:4", "5:15", "5:21", "7:21"],
    intro: {
      zh: "看清甜言的盡頭（5:4）。",
      en: "See where the sweet words end (5:4)."
    },
    tip: {
      zh: "這是比喻和勸誡，請連同 31 章一起看。",
      en: "Read it together with chapter 31."
    },
    related: ["do_not_consent_to_sinners", "the_worthy_woman"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "go_to_the_ant", book: "proverbs", no: 6, kind: "other", type: "harvest", rarity: 4,
    zh: "察看螞蟻", en: "Go to the Ant",
    tag: { zh: "夏天預備食物", en: "Store Up in Summer" },
    role: { zh: "給懶惰人的功課（6:6–11）", en: "A lesson for the sluggard (6:6–11)" },
    ch: [6],
    passages: ["6:6-11"],
    moves: [
      { zh: "向小蟲學習", en: "Learn from the Small", ref: "6:6",
        dzh: "懶惰人哪，你去察看螞蟻的動作就可得智慧。",
        den: "Go to the ant, you sluggard. Consider her ways, and be wise" },
      { zh: "按時儲糧", en: "Gather in Season", ref: "6:8",
        dzh: "尚且在夏天預備食物，在收割時聚斂糧食。",
        den: "provides her bread in the summer, and gathers her food in the harvest." }
    ],
    traits: [
      { k: "strength", zh: "不用監工也自動勤勞", en: "Works without an overseer" },
      { k: "weakness", zh: "「再睡片時」的代價", en: "The price of “a little more sleep”" }
    ],
    lesson: {
      zh: "螞蟻沒有元帥和官長，仍在夏天預備。智慧不一定從大人物身上學。箴言也警告：再睡片時，貧窮如強盜來到。這不是說貧窮都因懶惰；其他箴言常為窮人說話。",
      en: "With no chief or ruler the ant still prepares in summer. Wisdom need not come from great people. The warning: a little more sleep and poverty comes like a robber. Not all poverty is laziness; other proverbs defend the poor."
    },
    quote: { ref: "6:6",
      zh: "你去察看螞蟻的動作就可得智慧",
      en: "Consider her ways, and be wise" },
    keyVerses: ["6:6", "6:7", "6:8", "6:10", "6:11"],
    intro: {
      zh: "小小昆蟲作老師（6:6）。",
      en: "A tiny teacher (6:6)."
    },
    tip: {
      zh: "對照 24:30-34 懶人的田。",
      en: "Compare the sluggard’s field, 24:30–34."
    },
    related: ["four_small_but_wise", "seven_things_yahweh_hates"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "seven_things_yahweh_hates", book: "proverbs", no: 7, kind: "other", type: "power", rarity: 3,
    zh: "七樣可憎", en: "Seven Hated Things",
    tag: { zh: "高傲的眼、撒謊的舌", en: "Haughty Eyes, Lying Tongue" },
    role: { zh: "數字箴言（6:16–19）", en: "A numbered saying (6:16–19)" },
    ch: [6],
    passages: ["6:16-19"],
    moves: [
      { zh: "從眼到手", en: "Eyes to Hands", ref: "6:17",
        dzh: "高傲的眼，撒謊的舌，流無辜人血的手",
        den: "haughty eyes, a lying tongue, hands that shed innocent blood" },
      { zh: "布散紛爭", en: "Sowing Strife", ref: "6:19",
        dzh: "並弟兄中布散紛爭的人。",
        den: "he who sows discord among brothers." }
    ],
    traits: [
      { k: "identity", zh: "「六樣，連七樣」的修辭", en: "“Six … yes, seven” pattern" },
      { k: "weakness", zh: "壓軸是挑撥離間", en: "Climaxes in sowing discord" }
    ],
    lesson: {
      zh: "清單從眼睛、舌頭、手、心、腳，到假見證和挑撥。神不只看重大罪行，也看重傲慢和破壞關係的話。傳閒話前想想最後一項。",
      en: "The list runs from eyes, tongue, hands, heart and feet to false witness and discord. God cares not only about great crimes but pride and words that split people. Think of the last one before passing on gossip."
    },
    quote: { ref: "6:16",
      zh: "耶和華所恨惡的有六樣",
      en: "There are six things which Yahweh hates" },
    keyVerses: ["6:16", "6:17", "6:18", "6:19"],
    intro: {
      zh: "一份清單（6:16-19）。",
      en: "A short list (6:16–19)."
    },
    tip: {
      zh: "哪一項最容易潛入你？",
      en: "Which creeps in most easily?"
    },
    related: ["the_tongue", "go_to_the_ant"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "lady_wisdom_calls", book: "proverbs", no: 8, kind: "heavenly", type: "wisdom", rarity: 5,
    zh: "智慧呼喚", en: "Lady Wisdom Calls",
    tag: { zh: "比珍珠更美", en: "Better than Rubies" },
    role: { zh: "智慧以女子形象說話（1:20–33；8 章）", en: "Wisdom speaks as a woman (1:20–33; ch. 8)" },
    ch: [1, 8],
    passages: ["1:20-33", "8:1-36"],
    moves: [
      { zh: "街頭呼喊", en: "Crying in the Streets", ref: "1:20",
        dzh: "智慧在街市上呼喊，在寬闊處發聲",
        den: "Wisdom calls aloud in the street. She utters her voice in the public squares." },
      { zh: "創造之先", en: "Before Creation", ref: "8:30",
        dzh: "那時，我在他那裡為工師",
        den: "then I was the craftsman by his side." }
    ],
    traits: [
      { k: "strength", zh: "公開呼喚，人人可得", en: "Calls openly, to anyone" },
      { k: "identity", zh: "基督徒常聯想到基督與創造（西 1）", en: "Christians link her to Christ and creation (Col 1)" }
    ],
    lesson: {
      zh: "智慧不藏在高塔裡，而在城門、十字路口叫人。她說神創造時她在旁歡躍，喜愛住在世人中。尋得她就尋得生命。智慧是可以找到的，只要願意停下來聽。",
      en: "Wisdom is not hidden in a tower; she calls at gates and crossroads. She was rejoicing beside God at creation and delights to live among people. Whoever finds her finds life. She can be found by anyone who stops to listen."
    },
    quote: { ref: "8:35",
      zh: "因為尋得我的，就尋得生命",
      en: "For whoever finds me, finds life" },
    keyVerses: ["1:20", "8:1", "8:11", "8:22", "8:30", "8:35"],
    intro: {
      zh: "智慧在十字路口等你（8:2）。",
      en: "Wisdom waits at the crossroads (8:2)."
    },
    tip: {
      zh: "對照約翰福音 1:1-3。",
      en: "Compare John 1:1–3."
    },
    related: ["two_banquets", "fear_of_yahweh_beginning"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "two_banquets", book: "proverbs", no: 9, kind: "other", type: "love", rarity: 4,
    zh: "兩場筵席", en: "Two Banquets",
    tag: { zh: "七根柱子的房屋", en: "A House of Seven Pillars" },
    role: { zh: "智慧與愚昧各自請客（9 章）", en: "Wisdom and Folly each invite (ch. 9)" },
    ch: [9],
    passages: ["9:1-18"],
    moves: [
      { zh: "建屋設宴", en: "Building a House", ref: "9:1",
        dzh: "智慧建造房屋，鑿成七根柱子",
        den: "Wisdom has built her house. She has carved out her seven pillars." },
      { zh: "偷水的甜", en: "Stolen Water", ref: "9:17",
        dzh: "偷來的水是甜的，暗吃的餅是好的。",
        den: "Stolen water is sweet. Food eaten in secret is pleasant." }
    ],
    traits: [
      { k: "strength", zh: "智慧的邀請帶來生命", en: "Wisdom’s invitation leads to life" },
      { k: "weakness", zh: "愚昧也用同樣的話招呼人", en: "Folly copies the same call" }
    ],
    lesson: {
      zh: "兩個女子站在高處喊同一句「誰是愚蒙人，可以轉到這裡來」。表面相似，結局相反。今天很多聲音都自稱為好生活；分辨的方法是看它帶人往哪裡。",
      en: "Two women call from high places, using the same words: “Whoever is simple, turn in here.” They sound alike and end opposite. Many voices today promise the good life; tell them apart by where they lead."
    },
    quote: { ref: "9:6",
      zh: "要捨棄愚蒙，就得存活",
      en: "Leave your simple ways, and live." },
    keyVerses: ["9:1", "9:6", "9:10", "9:17", "9:18"],
    intro: {
      zh: "兩張請帖（9:4、16）。",
      en: "Two invitations (9:4, 16)."
    },
    tip: {
      zh: "對照路加福音 14 章大筵席。",
      en: "Compare the great banquet in Luke 14."
    },
    related: ["lady_wisdom_calls", "the_strange_woman"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "a_gentle_answer", book: "proverbs", no: 10, kind: "other", type: "love", rarity: 4,
    zh: "柔和的回答", en: "A Gentle Answer",
    tag: { zh: "使怒消退", en: "Turns Away Wrath" },
    role: { zh: "管住脾氣的智慧（15–16 章）", en: "Wisdom for tempers (chs. 15–16)" },
    ch: [15, 16],
    passages: ["15:1-4", "16:32"],
    moves: [
      { zh: "柔和息怒", en: "Soft Words", ref: "15:1",
        dzh: "回答柔和，使怒消退；言語暴戾，觸動怒氣。",
        den: "A gentle answer turns away wrath, but a harsh word stirs up anger." },
      { zh: "治服己心", en: "Ruling the Spirit", ref: "16:32",
        dzh: "不輕易發怒的，勝過勇士",
        den: "One who is slow to anger is better than the mighty" }
    ],
    traits: [
      { k: "strength", zh: "把自制看得比攻城更強", en: "Self-control beats taking a city" },
      { k: "identity", zh: "短小易記，可即時實行", en: "Short, memorable, usable today" }
    ],
    lesson: {
      zh: "同一件事，語氣能救人也能毀人。忍住反擊不是軟弱，是最大的力量。下次被激怒，先吸一口氣，用低一點的聲音回答。",
      en: "The same matter can be healed or wrecked by tone. Holding back a retort is not weakness but great strength. Next time you are provoked, breathe and answer more softly."
    },
    quote: { ref: "15:1",
      zh: "回答柔和，使怒消退",
      en: "A gentle answer turns away wrath" },
    keyVerses: ["15:1", "15:4", "16:24", "16:32"],
    intro: {
      zh: "火上不加油（15:1）。",
      en: "Don’t add fuel (15:1)."
    },
    tip: {
      zh: "雅各書 1:19 也說慢慢地動怒。",
      en: "James 1:19: slow to anger."
    },
    related: ["the_tongue", "pride_before_the_fall"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "commit_your_works", book: "proverbs", no: 11, kind: "other", type: "faith", rarity: 3,
    zh: "交託所謀", en: "Commit Your Plans",
    tag: { zh: "耶和華指引腳步", en: "Yahweh Directs Steps" },
    role: { zh: "計劃與主權（16:1–9）", en: "Plans and providence (16:1–9)" },
    ch: [16],
    passages: ["16:1-9"],
    moves: [
      { zh: "交託", en: "Hand It Over", ref: "16:3",
        dzh: "你所做的，要交託耶和華，你所謀的，就必成立。",
        den: "Commit your deeds to Yahweh, and your plans shall succeed." },
      { zh: "引導", en: "Steps Directed", ref: "16:9",
        dzh: "人心籌算自己的道路；惟耶和華指引他的腳步。",
        den: "A man’s heart plans his course, but Yahweh directs his steps." }
    ],
    traits: [
      { k: "strength", zh: "計劃與信靠並行", en: "Planning and trusting together" },
      { k: "identity", zh: "動機也受衡量（16:2）", en: "Motives are weighed (16:2)" }
    ],
    lesson: {
      zh: "箴言不反對計劃，只是提醒結果不由我們完全掌控。交託不是不做事，而是做了放手。神也看動機，不只成敗。",
      en: "Proverbs does not oppose planning; it says outcomes are not wholly ours. Committing is not doing nothing but doing and then letting go. God weighs motives, not only results."
    },
    quote: { ref: "16:9",
      zh: "惟耶和華指引他的腳步",
      en: "Yahweh directs his steps" },
    keyVerses: ["16:1", "16:2", "16:3", "16:9"],
    intro: {
      zh: "地圖在手，方向在神（16:9）。",
      en: "We map; God steers (16:9)."
    },
    tip: {
      zh: "把本週計劃帶到禱告中。",
      en: "Pray over this week’s plans."
    },
    related: ["trust_with_all_your_heart", "pride_before_the_fall"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "pride_before_the_fall", book: "proverbs", no: 12, kind: "other", type: "power", rarity: 3,
    zh: "驕傲在敗壞先", en: "Pride Before the Fall",
    tag: { zh: "狂心跌倒", en: "A Haughty Spirit" },
    role: { zh: "舉世皆知的箴言（16:18–19）", en: "A world-famous proverb (16:18–19)" },
    ch: [16],
    passages: ["16:18-20"],
    moves: [
      { zh: "跌倒的預兆", en: "The Warning Sign", ref: "16:18",
        dzh: "驕傲在敗壞以先；狂心在跌倒之前。",
        den: "Pride goes before destruction, and a haughty spirit before a fall." }
    ],
    traits: [
      { k: "weakness", zh: "自高讓人看不見危險", en: "Pride blinds to danger" },
      { k: "identity", zh: "英文諺語由此而來", en: "Source of an English saying" }
    ],
    lesson: {
      zh: "跌倒之前往往先覺得自己不會跌。謙卑不是看低自己，而是清楚自己需要人、需要神。掃羅、尼布甲尼撒都是例子。",
      en: "Before a fall often comes the certainty that one will not fall. Humility is not self-contempt but knowing one needs others and God. Saul and Nebuchadnezzar are examples."
    },
    quote: { ref: "16:18",
      zh: "驕傲在敗壞以先",
      en: "Pride goes before destruction" },
    keyVerses: ["16:18", "16:19"],
    intro: {
      zh: "高處的滑跌（16:18）。",
      en: "A slip from on high (16:18)."
    },
    tip: {
      zh: "對照但以理書 4 章。",
      en: "Compare Daniel 4."
    },
    related: ["a_gentle_answer", "commit_your_works"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "friend_loves_at_all_times", book: "proverbs", no: 13, kind: "other", type: "love", rarity: 4,
    zh: "時常親愛的朋友", en: "A Friend at All Times",
    tag: { zh: "鐵磨鐵", en: "Iron Sharpens Iron" },
    role: { zh: "友情的箴言（17、18、27 章）", en: "Proverbs on friendship (chs. 17, 18, 27)" },
    ch: [17, 18, 27],
    passages: ["17:17", "18:24", "27:5-17"],
    moves: [
      { zh: "患難之交", en: "Born for Adversity", ref: "17:17",
        dzh: "朋友乃時常親愛，弟兄為患難而生。",
        den: "A friend loves at all times; and a brother is born for adversity." },
      { zh: "鐵磨鐵", en: "Sharpening", ref: "27:17",
        dzh: "鐵磨鐵，磨出刃來",
        den: "Iron sharpens iron" }
    ],
    traits: [
      { k: "strength", zh: "真朋友敢說實話（27:6）", en: "True friends tell the truth (27:6)" },
      { k: "identity", zh: "比弟兄更親密（18:24）", en: "Closer than a brother (18:24)" }
    ],
    lesson: {
      zh: "好朋友不是只說好聽話；忠誠的傷痕勝過虛偽的親嘴。彼此磨礪會有摩擦，也讓人成長。想想誰是那種朋友，你又是不是。",
      en: "A good friend does not only flatter; faithful wounds beat hollow kisses. Sharpening involves friction and growth. Who is that friend to you, and are you one?"
    },
    quote: { ref: "27:6",
      zh: "朋友加的傷痕出於忠誠",
      en: "Faithful are the wounds of a friend" },
    keyVerses: ["17:17", "18:24", "27:6", "27:9", "27:17"],
    intro: {
      zh: "患難見真情（17:17）。",
      en: "Adversity tests love (17:17)."
    },
    tip: {
      zh: "發訊息給一位老朋友。",
      en: "Message an old friend."
    },
    related: ["a_gentle_answer", "the_tongue"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "the_tongue", book: "proverbs", no: 14, kind: "other", type: "power", rarity: 3,
    zh: "舌頭的權柄", en: "Power of the Tongue",
    tag: { zh: "生死在舌", en: "Death and Life" },
    role: { zh: "言語能救人也能傷人（12、18 章）", en: "Words that heal or harm (chs. 12, 18)" },
    ch: [12, 18],
    passages: ["12:18", "18:21"],
    moves: [
      { zh: "生死權下", en: "Life or Death", ref: "18:21",
        dzh: "生死在舌頭的權下",
        den: "Death and life are in the power of the tongue" }
    ],
    traits: [
      { k: "strength", zh: "智慧人的話醫治人（12:18）", en: "Wise words heal (12:18)" },
      { k: "weakness", zh: "浮躁的話如刀刺人", en: "Rash words pierce like swords" }
    ],
    lesson: {
      zh: "一句話可以讓人活過來或垮下去。說話前問：真的嗎？必要嗎？善嗎？雅各書 3 章也說舌頭像小火燒大林。",
      en: "A sentence can revive or crush. Before speaking ask: is it true, needed, kind? James 3 likens the tongue to a small fire that sets a forest ablaze."
    },
    quote: { ref: "18:21",
      zh: "生死在舌頭的權下",
      en: "Death and life are in the power of the tongue" },
    keyVerses: ["12:18", "12:22", "15:4", "18:21"],
    intro: {
      zh: "小小器官，大大影響（18:21）。",
      en: "A small organ, a great effect (18:21)."
    },
    tip: {
      zh: "今天說一句鼓勵的話。",
      en: "Speak one encouraging word today."
    },
    related: ["a_gentle_answer", "seven_things_yahweh_hates"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "train_up_a_child", book: "proverbs", no: 15, kind: "other", type: "harvest", rarity: 3,
    zh: "教養孩童", en: "Train Up a Child",
    tag: { zh: "到老不偏離", en: "Not Depart When Old" },
    role: { zh: "名譽與教養（22 章）", en: "Reputation and upbringing (ch. 22)" },
    ch: [22],
    passages: ["22:1-6"],
    moves: [
      { zh: "美名為貴", en: "A Good Name", ref: "22:1",
        dzh: "美名勝過大財",
        den: "A good name is more desirable than great riches" },
      { zh: "走當行的道", en: "The Right Path", ref: "22:6",
        dzh: "教養孩童，使他走當行的道",
        den: "Train up a child in the way he should go" }
    ],
    traits: [
      { k: "identity", zh: "「通常」的道理，不是保證書", en: "A general truth, not a warranty" },
      { k: "strength", zh: "早年塑造影響深遠", en: "Early formation runs deep" }
    ],
    lesson: {
      zh: "有些父母因子女離開而自責；這節不是絕對的保證，孩子也有自己的選擇。它鼓勵我們用心陪伴、身教。另有譯法：按孩子的本性引導。",
      en: "Parents whose children drift sometimes blame themselves; this is no iron guarantee, for children choose too. It urges patient care and example. Some read it: guide a child according to their bent."
    },
    quote: { ref: "22:6",
      zh: "就是到老他也不偏離",
      en: "when he is old he will not depart from it" },
    keyVerses: ["22:1", "22:4", "22:6", "22:9"],
    intro: {
      zh: "撒種在年幼（22:6）。",
      en: "Sow early (22:6)."
    },
    tip: {
      zh: "身教常勝於言教。",
      en: "Example teaches more than speech."
    },
    related: ["trust_with_all_your_heart", "lemuels_mother"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "if_your_enemy_is_hungry", book: "proverbs", no: 16, kind: "other", type: "love", rarity: 4,
    zh: "仇敵餓了", en: "If Your Enemy Is Hungry",
    tag: { zh: "炭火堆在頭上", en: "Coals of Fire" },
    role: { zh: "以善勝惡（25:21–22）", en: "Overcoming evil with good (25:21–22)" },
    ch: [25],
    passages: ["25:21-22"],
    moves: [
      { zh: "給他吃喝", en: "Feed Him", ref: "25:21",
        dzh: "你的仇敵若餓了，就給他飯吃",
        den: "If your enemy is hungry, give him food to eat." }
    ],
    traits: [
      { k: "strength", zh: "保羅在羅馬書 12 章引用", en: "Paul quotes it in Romans 12" },
      { k: "identity", zh: "「炭火」常解作羞愧悔改", en: "Coals often read as shame leading to change" }
    ],
    lesson: {
      zh: "對敵人以善相待打破報復的循環。「炭火」的意思有不同解釋，多認為指良心受觸動。這不是說要留在受虐中；是說不讓仇恨做主。",
      en: "Kindness to an enemy breaks the cycle of revenge. The “coals” are debated, often read as pricking the conscience. It is not a call to stay in abuse but not to let hatred rule."
    },
    quote: { ref: "25:22",
      zh: "耶和華也必賞賜你",
      en: "Yahweh will reward you" },
    keyVerses: ["25:21", "25:22"],
    intro: {
      zh: "餓了就給飯（25:21）。",
      en: "If hungry, feed him (25:21)."
    },
    tip: {
      zh: "對照列王紀下 6 章以利沙待敵軍。",
      en: "See Elisha feeding the enemy in 2 Kings 6."
    },
    related: ["a_gentle_answer", "lemuels_mother"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "answer_a_fool", book: "proverbs", no: 17, kind: "other", type: "scheme", rarity: 2,
    zh: "愚昧人的難題", en: "The Fool’s Puzzle",
    tag: { zh: "要不要回答？", en: "Answer or Not?" },
    role: { zh: "兩句看似矛盾的箴言（26 章）", en: "Two seemingly opposite sayings (ch. 26)" },
    ch: [26],
    passages: ["26:1-12"],
    moves: [
      { zh: "不照愚話回", en: "Don’t Answer", ref: "26:4",
        dzh: "不要照愚昧人的愚妄話回答他",
        den: "Don’t answer a fool according to his folly" },
      { zh: "要照愚話回", en: "Do Answer", ref: "26:5",
        dzh: "要照愚昧人的愚妄話回答他",
        den: "Answer a fool according to his folly" }
    ],
    traits: [
      { k: "identity", zh: "智慧在於分辨時機", en: "Wisdom is knowing which, when" },
      { k: "weakness", zh: "愚昧如狗回頭吃所吐的", en: "Folly repeats like a dog to its vomit" }
    ],
    lesson: {
      zh: "兩節相鄰卻相反，故意要人思考：有時回應只會把你拉下去，有時不回應讓人自以為是。箴言不是機械公式，需要判斷力。網上爭吵時很實用。",
      en: "Side by side and opposite, on purpose: sometimes replying drags you down, sometimes silence lets a fool think himself wise. Proverbs are not formulas; they need judgment. Handy in online arguments."
    },
    quote: { ref: "26:11",
      zh: "愚昧人行愚妄事，行了又行",
      en: "so is a fool who repeats his folly" },
    keyVerses: ["26:4", "26:5", "26:11", "26:12"],
    intro: {
      zh: "何時開口？（26:4-5）",
      en: "When to speak? (26:4–5)"
    },
    tip: {
      zh: "回覆前先停一停。",
      en: "Pause before replying."
    },
    related: ["a_gentle_answer", "pride_before_the_fall"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "agur_neither_poverty_nor_riches", book: "proverbs", no: 18, kind: "person", type: "faith", rarity: 4,
    zh: "亞古珥", en: "Agur",
    tag: { zh: "不貧不富", en: "Neither Poverty nor Riches" },
    role: { zh: "謙卑求兩件事的人（30:1–9）", en: "A humble man who asks two things (30:1–9)" },
    ch: [30],
    passages: ["30:1-9"],
    moves: [
      { zh: "兩件祈求", en: "Two Requests", ref: "30:7",
        dzh: "我求你兩件事，在我未死之先",
        den: "Two things I have asked of you" },
      { zh: "知足的禱告", en: "Enough", ref: "30:8",
        dzh: "使我也不貧窮也不富足；賜給我需用的飲食",
        den: "Give me neither poverty nor riches. Feed me with the food that is needful for me" }
    ],
    traits: [
      { k: "strength", zh: "先承認自己無知（30:2-3）", en: "Begins by confessing ignorance (30:2–3)" },
      { k: "identity", zh: "身分不詳的智者", en: "An otherwise unknown sage" }
    ],
    lesson: {
      zh: "富足怕忘記神，貧窮怕偷竊羞辱神名，所以只求夠用。這與主禱文「日用的飲食」相通。知足是一種自由。",
      en: "Riches might make him forget God, poverty might make him steal and shame God’s name, so he asks for enough. It echoes “our daily bread.” Contentment is a kind of freedom."
    },
    quote: { ref: "30:8",
      zh: "使虛假和謊言遠離我",
      en: "Remove far from me falsehood and lies." },
    keyVerses: ["30:2", "30:5", "30:7", "30:8", "30:9"],
    intro: {
      zh: "一個很特別的禱告（30:7-9）。",
      en: "An unusual prayer (30:7–9)."
    },
    tip: {
      zh: "對照馬太福音 6:11。",
      en: "Compare Matthew 6:11."
    },
    related: ["four_small_but_wise", "trust_with_all_your_heart"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "four_small_but_wise", book: "proverbs", no: 19, kind: "other", type: "beast", rarity: 3,
    zh: "四樣小物", en: "Four Small but Wise",
    tag: { zh: "小而甚聰明", en: "Little and Very Wise" },
    role: { zh: "亞古珥的動物觀察（30:24–28）", en: "Agur’s nature study (30:24–28)" },
    ch: [30],
    passages: ["30:24-28"],
    moves: [
      { zh: "弱小的智慧", en: "Small Wisdom", ref: "30:24",
        dzh: "地上有四樣小物，卻甚聰明",
        den: "There are four things which are little on the earth, but they are exceedingly wise" },
      { zh: "磐石安家", en: "Home in the Rocks", ref: "30:26",
        dzh: "沙番是軟弱之類，卻在磐石中造房。",
        den: "The conies are but a feeble folk, yet make they their houses in the rocks." }
    ],
    traits: [
      { k: "strength", zh: "螞蟻、沙番、蝗蟲、守宮", en: "Ant, hyrax, locust and lizard" },
      { k: "identity", zh: "弱者各有生存智慧", en: "The weak have their own wisdom" }
    ],
    lesson: {
      zh: "螞蟻預備、沙番找堅固的住處、蝗蟲合群、守宮進王宮。力量不大也能活得聰明：預先計劃、找穩固根基、彼此合作。",
      en: "Ants prepare, hyraxes choose a safe home, locusts move together and lizards get into palaces. One need not be strong to be wise: plan ahead, find firm ground and cooperate."
    },
    quote: { ref: "30:27",
      zh: "蝗蟲沒有君王，卻分隊而出",
      en: "The locusts have no king, yet they advance in ranks." },
    keyVerses: ["30:24", "30:25", "30:26", "30:27", "30:28"],
    intro: {
      zh: "小動物大智慧（30:24）。",
      en: "Small creatures, great sense (30:24)."
    },
    tip: {
      zh: "你有甚麼「小」的長處？",
      en: "What is your small strength?"
    },
    related: ["go_to_the_ant", "agur_neither_poverty_nor_riches"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "lemuels_mother", book: "proverbs", no: 20, kind: "person", type: "wisdom", rarity: 3,
    zh: "利慕伊勒的母親", en: "King Lemuel’s Mother",
    tag: { zh: "為啞巴開口", en: "Speak for the Mute" },
    role: { zh: "教兒子為王之道的母親（31:1–9）", en: "A mother teaching her son to rule (31:1–9)" },
    ch: [31],
    passages: ["31:1-9"],
    moves: [
      { zh: "母親的真言", en: "A Mother’s Words", ref: "31:1",
        dzh: "是他母親教訓他的真言。",
        den: "the revelation which his mother taught him." },
      { zh: "為弱者伸冤", en: "Defend the Weak", ref: "31:8",
        dzh: "你當為啞巴",
        den: "Open your mouth for the mute" }
    ],
    traits: [
      { k: "strength", zh: "要君王清醒公義", en: "Demands a sober, just king" },
      { k: "identity", zh: "聖經中少有的母親教王訓言", en: "A rare mother’s lesson for a king" }
    ],
    lesson: {
      zh: "她勸兒子不要沉溺酒色，以免忘記律例、屈枉困苦人。權力的目的是替不能自辯的人說話。今天，有誰需要你替他開口？",
      en: "She warns him off women and wine that would make him forget justice and wrong the afflicted. Power exists to speak for those who cannot. Who needs you to speak up today?"
    },
    quote: { ref: "31:9",
      zh: "為困苦和窮乏的辨屈",
      en: "serve justice to the poor and needy" },
    keyVerses: ["31:1", "31:4", "31:5", "31:8", "31:9"],
    intro: {
      zh: "母親教兒子治國（31:1）。",
      en: "A mother teaches statecraft (31:1)."
    },
    tip: {
      zh: "對照撒母耳記下 12 章拿單責王。",
      en: "Compare Nathan confronting David, 2 Samuel 12."
    },
    related: ["the_worthy_woman", "train_up_a_child"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "the_worthy_woman", book: "proverbs", no: 21, kind: "person", type: "harvest", rarity: 5,
    zh: "才德的婦人", en: "The Worthy Woman",
    tag: { zh: "價值勝過珍珠", en: "Worth More than Rubies" },
    role: { zh: "全書以一首字母詩結束（31:10–31）", en: "The book ends with an acrostic (31:10–31)" },
    ch: [31],
    passages: ["31:10-31"],
    moves: [
      { zh: "賙濟窮人", en: "Open Hands", ref: "31:20",
        dzh: "她張手賙濟困苦人，伸手幫補窮乏人。",
        den: "She opens her arms to the poor; yes, she extends her hands to the needy." },
      { zh: "智慧的口", en: "Wise Speech", ref: "31:26",
        dzh: "她開口就發智慧",
        den: "She opens her mouth with wisdom." }
    ],
    traits: [
      { k: "strength", zh: "經營、製作、買賣、濟貧，能幹多面", en: "Trades, makes, manages and gives" },
      { k: "identity", zh: "每節以希伯來字母順序起首", en: "Each verse follows the Hebrew alphabet" }
    ],
    lesson: {
      zh: "她清早起來、買田種葡萄、紡線做衣、幫助窮人，家人稱讚。這不是要女人做完所有事的清單，而是智慧活在日常的圖畫。最後的重點是敬畏耶和華。男人也可以向她學。",
      en: "She rises early, buys fields, plants vineyards, spins and sews and helps the poor, and her family praise her. It is not a checklist for women to do everything but a picture of wisdom lived daily, crowned by fearing Yahweh. Men can learn from her too."
    },
    quote: { ref: "31:30",
      zh: "惟敬畏耶和華的婦女必得稱讚",
      en: "a woman who fears Yahweh, she shall be praised" },
    keyVerses: ["31:10", "31:20", "31:26", "31:28", "31:30"],
    intro: {
      zh: "智慧活出來的樣子（31:10）。",
      en: "What wisdom looks like lived (31:10)."
    },
    tip: {
      zh: "對照路得記 3:11。",
      en: "Compare Ruth 3:11."
    },
    related: ["lemuels_mother", "fear_of_yahweh_beginning"]
  }
);
