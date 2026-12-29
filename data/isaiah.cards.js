// 聖經人物卡 · 以賽亞書 (Isaiah) — book info + cards.
// Verse text comes from data/isaiah.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/isaiah.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (2 Kings; Ezra; the New Testament) appear in prose only.
// Flagged rather than decided: how many authors or stages lie behind the book (many scholars see chs. 40–66 as later);
// what 7:14 and the “servant” passages meant first and how they apply to Christ; and the identity of the “morning star” in 14:12.

window.BOOKS.push({
  id: "isaiah",
  zh: "以賽亞書", en: "Isaiah", abbr: { zh: "賽", en: "Isa" },
  chapters: 66,
  order: 23, section: { zh: "先知書", en: "Prophets" },
  fan: ["the_suffering_servant", "holy_holy_holy", "wings_like_eagles"],
  summary: {
    zh: "以賽亞在猶大王烏西雅到希西家年間作先知。他蒙召時看見聖潔的主（6 章）。前三十九章責備不義和倚靠外邦，也預告彌賽亞和平的國度；36–39 章記希西家面對亞述；40 章起是安慰的信息：被擄者得歸回，神膏立古列，又有受苦的僕人為眾人的罪受害（53 章）。全書以新天新地作結。新約多次引用以賽亞。",
    en: "Isaiah prophesied in Judah from the days of Uzziah to Hezekiah. His call shows the holy Lord (ch. 6). Chapters 1–39 rebuke injustice and reliance on foreign powers and foretell a messianic reign of peace; chs. 36–39 tell of Hezekiah and Assyria; from ch. 40 comes comfort: the exiles will return, God anoints Cyrus, and a suffering servant bears the sin of many (ch. 53). It ends with new heavens and a new earth. The New Testament quotes Isaiah often."
  },
  outline: [
    { zh: "悖逆的兒女；彼此辯論", en: "Rebellious children; let us reason" },
    { zh: "刀打成犁頭", en: "Swords into plowshares" },
    { zh: "審判驕傲的猶大", en: "Judgment on proud Judah" },
    { zh: "耶和華的苗", en: "The Branch of Yahweh" },
    { zh: "葡萄園之歌", en: "Song of the vineyard" },
    { zh: "聖哉！以賽亞蒙召", en: "Holy! Isaiah’s call" },
    { zh: "以馬內利的兆頭", en: "The sign of Immanuel" },
    { zh: "亞述洪水將至", en: "The flood of Assyria" },
    { zh: "有一嬰孩為我們而生", en: "A child is born" },
    { zh: "亞述是怒氣的棍", en: "Assyria, the rod of anger" },
    { zh: "耶西的枝子", en: "The shoot of Jesse" },
    { zh: "得救者的詩歌", en: "A song of salvation" },
    { zh: "論巴比倫", en: "Against Babylon" },
    { zh: "明亮之星墜落", en: "The morning star falls" },
    { zh: "論摩押", en: "Against Moab" },
    { zh: "摩押的哀哭", en: "Moab’s weeping" },
    { zh: "論大馬士革", en: "Against Damascus" },
    { zh: "論古實", en: "Concerning Cush" },
    { zh: "埃及、亞述與以色列同蒙福", en: "Egypt and Assyria blessed" },
    { zh: "赤身行走的兆頭", en: "A barefoot sign" },
    { zh: "巴比倫傾倒", en: "Babylon has fallen" },
    { zh: "異象谷", en: "The valley of vision" },
    { zh: "論推羅", en: "Against Tyre" },
    { zh: "大地空虛", en: "The earth laid waste" },
    { zh: "吞滅死亡", en: "Death swallowed up" },
    { zh: "十分平安", en: "Perfect peace" },
    { zh: "耶和華的葡萄園復興", en: "The vineyard restored" },
    { zh: "寶貴的房角石", en: "A precious cornerstone" },
    { zh: "嘴唇親近心遠離", en: "Lips near, hearts far" },
    { zh: "歸回安息得救", en: "Saved by returning and rest" },
    { zh: "不要下埃及求助", en: "Do not rely on Egypt" },
    { zh: "公義的王", en: "A righteous king" },
    { zh: "耶和華是我們的王", en: "Yahweh is our king" },
    { zh: "審判列國", en: "Judgment on the nations" },
    { zh: "曠野開花", en: "The desert blooms" },
    { zh: "拉伯沙基的挑戰", en: "Rabshakeh’s taunt" },
    { zh: "希西家禱告；亞述敗退", en: "Hezekiah prays; Assyria falls" },
    { zh: "希西家病得醫治", en: "Hezekiah healed" },
    { zh: "巴比倫使者", en: "Envoys from Babylon" },
    { zh: "安慰我的百姓", en: "Comfort my people" },
    { zh: "不要害怕", en: "Fear not" },
    { zh: "壓傷的蘆葦", en: "The bruised reed" },
    { zh: "你是屬我的；新事", en: "You are mine; a new thing" },
    { zh: "不要怕；古列", en: "Fear not; Cyrus" },
    { zh: "耶和華的受膏者古列", en: "Cyrus, the anointed" },
    { zh: "直到髮白我仍懷抱", en: "Carried to old age" },
    { zh: "巴比倫受辱", en: "Babylon humbled" },
    { zh: "苦難爐中的熬煉", en: "Refined in the furnace" },
    { zh: "外邦人的光", en: "A light to the nations" },
    { zh: "受教者的舌頭", en: "A taught tongue" },
    { zh: "仰望磐石", en: "Look to the rock" },
    { zh: "何等佳美的腳蹤", en: "Beautiful feet; the servant" },
    { zh: "受苦的僕人", en: "The suffering servant" },
    { zh: "永遠的慈愛", en: "Everlasting love" },
    { zh: "都來就近水", en: "Come to the waters" },
    { zh: "萬民禱告的殿", en: "A house of prayer for all" },
    { zh: "義人死亡；痛悔的人", en: "The contrite revived" },
    { zh: "真正的禁食", en: "The true fast" },
    { zh: "罪使人與神隔絕", en: "Sin separates" },
    { zh: "興起發光", en: "Arise, shine" },
    { zh: "傳好信息給貧窮人", en: "Good news to the poor" },
    { zh: "錫安的新名", en: "Zion’s new name" },
    { zh: "踹酒醡的那位", en: "The winepress" },
    { zh: "你是窯匠", en: "You are the potter" },
    { zh: "新天新地", en: "New heavens and earth" },
    { zh: "天是座位地是腳凳", en: "Heaven my throne" }
  ],
  notes: {
    zh: "小提示：以賽亞書跨越幾百年的背景，不少學者認為 40–55 章針對被擄時期、56–66 章針對歸回後，可能由門徒承續；也有人主張出於一位。新約把「童女生子」「受苦僕人」和「傳好信息給貧窮人」應用在耶穌身上。「明亮之星」原文指巴比倫王的墜落，後世另有解讀。亞述、巴比倫、波斯相繼登場；列王紀下 18–20 章記同一段希西家事蹟。",
    en: "Good to know: the book spans centuries of settings; many scholars think chs. 40–55 address the exile and 56–66 the return, perhaps carried on by disciples, while others hold to one author. The New Testament applies the virgin birth, the suffering servant and good news to the poor to Jesus. The “morning star” first speaks of the fall of Babylon’s king, though later readings differ. 2 Kings 18–20 tells the Hezekiah story too."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "come_let_us_reason", book: "isaiah", no: 1, kind: "other", type: "faith", rarity: 4,
    zh: "彼此辯論", en: "Let Us Reason Together",
    tag: { zh: "硃紅變雪白", en: "Scarlet Made White" },
    role: { zh: "全書開卷的控訴與邀請（1 章）", en: "The book’s opening charge and invitation (ch. 1)" },
    ch: [1],
    passages: ["1:1-20"],
    moves: [
      { zh: "猶大的控訴", en: "A Vision Begins", ref: "1:1",
        dzh: "亞摩斯的兒子以賽亞得默示，論到猶大和耶路撒冷。",
        den: "The vision of Isaiah the son of Amoz, which he saw concerning Judah and Jerusalem" },
      { zh: "罪得洗淨", en: "Washed White", ref: "1:18",
        dzh: "你們的罪雖像硃紅，必變成雪白",
        den: "Though your sins be as scarlet, they shall be as white as snow." }
    ],
    traits: [
      { k: "strength", zh: "責備之中仍伸手邀請", en: "Invites even while rebuking" },
      { k: "weakness", zh: "百姓的敬拜和行為脫節", en: "Worship cut off from conduct" }
    ],
    lesson: {
      zh: "神責備百姓像悖逆的兒女，獻很多祭卻欺壓孤寡。祂要的是停止作惡、學習行善、為寡婦辨屈。接著卻說「來，彼此辯論」：罪再深也能洗淨。責備的目的不是定罪，而是招回。",
      en: "God charges his people as rebellious children: many sacrifices, yet the fatherless and widow are wronged. He wants them to stop evil, learn good and plead for the widow. Then: “Come, let us reason”; the deepest sin can be washed. Rebuke aims to call home, not only to condemn."
    },
    quote: { ref: "1:18",
      zh: "你們來，我們彼此辯論",
      en: "Come now, and let us reason together" },
    keyVerses: ["1:1", "1:16", "1:17", "1:18"],
    intro: {
      zh: "先責備，後邀請（1:18）。",
      en: "Rebuke, then invitation (1:18)."
    },
    tip: {
      zh: "1:16-17 是很具體的行動清單。",
      en: "1:16–17 is a concrete to-do list."
    },
    related: ["mountain_of_the_house", "the_fast_i_choose"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "mountain_of_the_house", book: "isaiah", no: 2, kind: "other", type: "vision", rarity: 5,
    zh: "刀打成犁頭", en: "Swords into Plowshares",
    tag: { zh: "不再學習戰事", en: "War No More" },
    role: { zh: "末後萬民上耶和華的山（2:1–5）", en: "All nations go up to Yahweh’s mountain (2:1–5)" },
    ch: [2],
    passages: ["2:1-5"],
    moves: [
      { zh: "萬民流歸", en: "Nations Stream", ref: "2:2",
        dzh: "耶和華殿的山必堅立，超乎諸山",
        den: "the mountain of Yahweh’s house shall be established on the top of the mountains" },
      { zh: "刀變犁頭", en: "Weapons Remade", ref: "2:4",
        dzh: "他們要將刀打成犁頭，把槍打成鐮刀。",
        den: "they shall beat their swords into plowshares, and their spears into pruning hooks." }
    ],
    traits: [
      { k: "strength", zh: "和平由教導和公斷帶來", en: "Peace through teaching and judgment" },
      { k: "identity", zh: "聯合國總部刻有 2:4", en: "Its words stand near the United Nations" }
    ],
    lesson: {
      zh: "異象裡萬民自願上山學神的道，於是武器變農具，沒有人再學打仗。和平不是只靠停火，而是靠同一位公義的審判者和改變的心。彌迦書 4 章也有幾乎相同的話。今天可以從和解身邊的人開始。",
      en: "Nations stream up to learn God’s ways, so weapons become farm tools and war is no longer studied. Peace needs more than ceasefire: a just judge and changed hearts. Micah 4 says nearly the same. We can start by making peace close at hand."
    },
    quote: { ref: "2:4",
      zh: "這國不舉刀攻擊那國；他們也不再學習戰事",
      en: "Nation shall not lift up sword against nation" },
    keyVerses: ["2:2", "2:3", "2:4", "2:5"],
    intro: {
      zh: "一幅世界和平的圖畫（2:4）。",
      en: "A picture of world peace (2:4)."
    },
    tip: {
      zh: "對照彌迦書 4:1-4。",
      en: "Compare Micah 4:1–4."
    },
    related: ["a_shoot_from_jesse", "new_heavens_new_earth_isaiah"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "song_of_the_vineyard", book: "isaiah", no: 3, kind: "other", type: "harvest", rarity: 4,
    zh: "葡萄園之歌", en: "Song of the Vineyard",
    tag: { zh: "野葡萄", en: "Wild Grapes" },
    role: { zh: "先知唱的比喻（5:1–7）", en: "A parable sung by the prophet (5:1–7)" },
    ch: [5],
    passages: ["5:1-7"],
    moves: [
      { zh: "悉心栽種", en: "Planted with Care", ref: "5:2",
        dzh: "指望結好葡萄，反倒結了野葡萄。",
        den: "He looked for it to yield grapes, but it yielded wild grapes." },
      { zh: "公平與暴虐", en: "Justice Missing", ref: "5:7",
        dzh: "他指望的是公平，誰知倒有暴虐",
        den: "he looked for justice, but, behold, oppression" }
    ],
    traits: [
      { k: "identity", zh: "葡萄園代表以色列", en: "The vineyard stands for Israel" },
      { k: "weakness", zh: "蒙恩卻結壞果", en: "Favoured yet bearing bad fruit" }
    ],
    lesson: {
      zh: "開始像情歌：我所愛的有葡萄園，悉心照料。結果卻是野葡萄。謎底：園子是以色列，神找公平只見流血，找公義只聞冤聲。信仰的果子就是對人公正。耶穌也用葡萄園作比喻（太 21）。",
      en: "It begins like a love song about a well-tended vineyard that yields wild grapes. The answer: the vineyard is Israel; God looked for justice and saw bloodshed, for righteousness and heard cries. The fruit of faith is fair dealing. Jesus picks up the image (Matt 21)."
    },
    quote: { ref: "5:7",
      zh: "葡萄園就是以色列家",
      en: "For the vineyard of Yahweh of Armies is the house of Israel" },
    keyVerses: ["5:1", "5:2", "5:4", "5:7"],
    intro: {
      zh: "一首越唱越痛的歌（5:4）。",
      en: "A song that turns bitter (5:4)."
    },
    tip: {
      zh: "對照約翰福音 15 章葡萄樹。",
      en: "Compare the vine of John 15."
    },
    related: ["woe_call_evil_good", "lips_far_from_the_heart"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "woe_call_evil_good", book: "isaiah", no: 4, kind: "other", type: "scheme", rarity: 2,
    zh: "顛倒善惡的禍哉", en: "Calling Evil Good",
    tag: { zh: "以暗為光", en: "Darkness for Light" },
    role: { zh: "一串「禍哉」之一（5:8–23）", en: "One of a chain of woes (5:8–23)" },
    ch: [5],
    passages: ["5:8-23"],
    moves: [
      { zh: "顛倒黑白", en: "Upside Down", ref: "5:20",
        dzh: "那些稱惡為善，稱善為惡，以暗為光，以光為暗",
        den: "Woe to those who call evil good, and good evil" }
    ],
    traits: [
      { k: "weakness", zh: "貪併房屋土地、徹夜宴樂", en: "Grabbing land, feasting all night" },
      { k: "identity", zh: "一連六個「禍哉」", en: "Six woes in a row" }
    ],
    lesson: {
      zh: "當社會把貪婪叫成功、把誠實叫愚蠢，道德的指南針就壞了。這裡提醒先省察自己有沒有用好聽的詞包裝壞事。",
      en: "When greed is called success and honesty folly, the moral compass is broken. Ask first whether you dress up wrong in fine words."
    },
    quote: { ref: "5:20",
      zh: "那些稱惡為善，稱善為惡",
      en: "Woe to those who call evil good, and good evil" },
    keyVerses: ["5:8", "5:11", "5:20", "5:23"],
    intro: {
      zh: "顛倒是非的世代（5:20）。",
      en: "A world turned upside down (5:20)."
    },
    tip: {
      zh: "留意你常用的婉轉說法。",
      en: "Watch your own euphemisms."
    },
    related: ["song_of_the_vineyard", "lips_far_from_the_heart"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "holy_holy_holy", book: "isaiah", no: 5, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "聖哉聖哉聖哉", en: "Holy, Holy, Holy",
    tag: { zh: "撒拉弗與紅炭", en: "Seraphim and the Coal" },
    role: { zh: "以賽亞蒙召的異象（6:1–13）", en: "Isaiah’s call vision (6:1–13)" },
    ch: [6],
    passages: ["6:1-13"],
    moves: [
      { zh: "聖哉頌", en: "The Thrice-Holy", ref: "6:3",
        dzh: "聖哉！聖哉！聖哉！萬軍之耶和華；他的榮光充滿全地！",
        den: "Holy, holy, holy, is Yahweh of Armies! The whole earth is full of his glory!" },
      { zh: "紅炭潔淨", en: "The Cleansing Coal", ref: "6:7",
        dzh: "你的罪孽便除掉，你的罪惡就赦免了。",
        den: "your iniquity is taken away, and your sin forgiven." }
    ],
    traits: [
      { k: "identity", zh: "「主」坐高寶座，衣裳遮滿聖殿", en: "The Lord high and lifted up" },
      { k: "strength", zh: "蒙潔淨後回應差遣", en: "Cleansed, then sent" }
    ],
    lesson: {
      zh: "在烏西雅王死的那年，以賽亞看見更高的王。撒拉弗遮臉歌頌神的聖潔，他看見自己嘴唇不潔；紅炭潔淨他，然後他回答「請差遣我」。敬拜、認罪、得赦、使命，次序很清楚。",
      en: "In the year King Uzziah died Isaiah saw a higher king. Seraphim veil their faces and sing God’s holiness; he sees his unclean lips; a coal cleanses him, then he answers “send me.” Worship, confession, pardon, mission, in order."
    },
    quote: { ref: "6:8",
      zh: "我在這裡，請差遣我",
      en: "Here I am. Send me!" },
    keyVerses: ["6:1", "6:3", "6:5", "6:7", "6:8"],
    intro: {
      zh: "聖殿中看見榮耀（6:1）。",
      en: "Glory seen in the temple (6:1)."
    },
    tip: {
      zh: "啟示錄 4 章有相似的歌頌。",
      en: "Revelation 4 sings a like song."
    },
    related: ["the_suffering_servant", "comfort_my_people"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "ahaz_and_the_sign", book: "isaiah", no: 6, kind: "person", type: "scheme", rarity: 4,
    zh: "亞哈斯與兆頭", en: "Ahaz and the Sign",
    tag: { zh: "以馬內利", en: "Immanuel" },
    role: { zh: "猶大王亞哈斯不肯信靠（7 章）", en: "King Ahaz of Judah refuses to trust (ch. 7)" },
    ch: [7],
    passages: ["7:1-17"],
    moves: [
      { zh: "迎見君王", en: "Meeting the King", ref: "7:3",
        dzh: "你和你的兒子施亞雅述出去",
        den: "Go out now to meet Ahaz, you, and Shearjashub your son" },
      { zh: "以馬內利兆頭", en: "Immanuel", ref: "7:14",
        dzh: "必有童女懷孕生子，給他起名叫以馬內利",
        den: "the virgin will conceive, and bear a son, and shall call his name Immanuel." }
    ],
    traits: [
      { k: "weakness", zh: "面對威脅靠亞述不靠神", en: "Leans on Assyria, not God" },
      { k: "identity", zh: "馬太福音 1:23 引用 7:14", en: "Matthew 1:23 quotes 7:14" }
    ],
    lesson: {
      zh: "敵軍聯盟逼近，王的心像樹被風吹動。先知叫他安靜信靠，他拒絕求兆頭。神仍給兆頭：以馬內利，神與我們同在。原意和「童女」的譯法學者有討論；基督徒認為在耶穌身上完全應驗。害怕時，別急著找捷徑。",
      en: "Enemy allies approach and the king’s heart shakes like trees in wind. The prophet urges quiet trust; he declines a sign, yet God gives one: Immanuel, God with us. Scholars debate the first sense and “virgin”; Christians see it fulfilled in Jesus. When afraid, do not grab shortcuts."
    },
    quote: { ref: "7:14",
      zh: "主自己要給你們一個兆頭",
      en: "the Lord himself will give you a sign" },
    keyVerses: ["7:2", "7:4", "7:9", "7:14"],
    intro: {
      zh: "王的驚惶與神的同在（7:14）。",
      en: "A king’s panic and God’s presence (7:14)."
    },
    tip: {
      zh: "列王紀下 16 章記亞哈斯向亞述求助。",
      en: "2 Kings 16 tells of Ahaz courting Assyria."
    },
    related: ["a_child_is_born", "returning_and_rest"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "a_child_is_born", book: "isaiah", no: 7, kind: "other", type: "vision", rarity: 5,
    zh: "嬰孩為我們而生", en: "A Child Is Born",
    tag: { zh: "和平的君", en: "Prince of Peace" },
    role: { zh: "黑暗中的大光（9:1–7）", en: "A great light in the dark (9:1–7)" },
    ch: [9],
    passages: ["9:1-7"],
    moves: [
      { zh: "黑暗見光", en: "Light in Darkness", ref: "9:2",
        dzh: "在黑暗中行走的百姓看見了大光",
        den: "The people who walked in darkness have seen a great light." },
      { zh: "政權在肩", en: "Government on His Shoulders", ref: "9:6",
        dzh: "因有一嬰孩為我們而生；有一子賜給我們。",
        den: "For to us a child is born. To us a son is given" }
    ],
    traits: [
      { k: "strength", zh: "以公平公義堅立國度", en: "A kingdom upheld by justice" },
      { k: "identity", zh: "聖誕節常誦讀", en: "Read at Christmas" }
    ],
    lesson: {
      zh: "北方地帶曾受蹂躪，卻要先見大光。一位王有四個尊號：奇妙策士、全能的神、永在的父、和平的君。世上王朝靠刀槍，這王靠公義。盼望不是等局勢變好，而是有一位王。",
      en: "The north, once ravaged, will see the light first. A king bears four names: Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace. Thrones rest on swords; his on justice. Hope is not waiting for better times but having this king."
    },
    quote: { ref: "9:6",
      zh: "和平的君",
      en: "Prince of Peace" },
    keyVerses: ["9:1", "9:2", "9:6", "9:7"],
    intro: {
      zh: "黑暗盡頭的光（9:2）。",
      en: "Light at the end of dark (9:2)."
    },
    tip: {
      zh: "馬太福音 4:15-16 引用。",
      en: "Matthew 4:15–16 quotes it."
    },
    related: ["a_shoot_from_jesse", "ahaz_and_the_sign"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "a_shoot_from_jesse", book: "isaiah", no: 8, kind: "other", type: "beast", rarity: 5,
    zh: "耶西的枝子", en: "The Shoot of Jesse",
    tag: { zh: "豺狼與羊羔同居", en: "Wolf and Lamb" },
    role: { zh: "砍倒的樹幹長出新枝（11:1–10）", en: "New growth from a cut stump (11:1–10)" },
    ch: [11],
    passages: ["11:1-10"],
    moves: [
      { zh: "靈住在身", en: "The Spirit Rests", ref: "11:2",
        dzh: "耶和華的靈必住在他身上",
        den: "Yahweh’s Spirit will rest on him" },
      { zh: "猛獸和平", en: "Peaceful Beasts", ref: "11:6",
        dzh: "豺狼必與綿羊羔同居，豹子與山羊羔同臥",
        den: "The wolf will live with the lamb, and the leopard will lie down with the young goat" }
    ],
    traits: [
      { k: "strength", zh: "不憑外貌判斷，為貧窮人公斷", en: "Judges not by sight, defends the poor" },
      { k: "identity", zh: "耶西是大衛的父親", en: "Jesse was David’s father" }
    ],
    lesson: {
      zh: "大衛家像被砍的樹，卻長出新枝。他得神的靈，公義行事，連受造界也和好：小孩牽猛獸。這是終極和平的圖畫，讓我們不對世界絕望。",
      en: "David’s house is like a felled tree that sprouts. Its king has God’s Spirit and rules justly, and creation itself is reconciled: a child leads wild beasts. This picture of final peace keeps us from despair."
    },
    quote: { ref: "11:6",
      zh: "小孩子要牽引牠們",
      en: "a little child will lead them" },
    keyVerses: ["11:1", "11:2", "11:4", "11:6", "11:9"],
    intro: {
      zh: "樹樁發芽（11:1）。",
      en: "A stump sprouts (11:1)."
    },
    tip: {
      zh: "羅馬書 15:12 引用。",
      en: "Romans 15:12 quotes it."
    },
    related: ["a_child_is_born", "new_heavens_new_earth_isaiah"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "god_is_my_salvation", book: "isaiah", no: 9, kind: "other", type: "love", rarity: 3,
    zh: "救恩的詩歌", en: "Song of Salvation",
    tag: { zh: "主是我的力量", en: "My Strength and Song" },
    role: { zh: "得救者的短歌（12 章）", en: "A short song of the rescued (ch. 12)" },
    ch: [12],
    passages: ["12:1-6"],
    moves: [
      { zh: "倚靠不懼", en: "Trust, Unafraid", ref: "12:2",
        dzh: "看哪！神是我的拯救；我要倚靠他，並不懼怕。",
        den: "Behold, God is my salvation. I will trust, and will not be afraid" }
    ],
    traits: [
      { k: "strength", zh: "從怒氣轉為安慰", en: "From anger to comfort" },
      { k: "identity", zh: "呼應摩西紅海之歌（出 15）", en: "Echoes Moses’ song (Exod 15)" }
    ],
    lesson: {
      zh: "在審判和盼望之後，先知插入一首短歌：神怒氣轉消，安慰我。快樂地從救恩的泉源打水。人被救之後自然想唱。",
      en: "After judgment and hope comes a short song: your anger has turned and you comfort me; draw water with joy from the wells of salvation. The rescued want to sing."
    },
    quote: { ref: "12:2",
      zh: "主耶和華是我的力量，是我的詩歌",
      en: "for Yah, Yahweh, is my strength and song" },
    keyVerses: ["12:1", "12:2", "12:3", "12:5"],
    intro: {
      zh: "從救恩井裡打水（12:3）。",
      en: "Water from wells of salvation (12:3)."
    },
    tip: {
      zh: "對照出埃及記 15 章。",
      en: "Compare Exodus 15."
    },
    related: ["a_shoot_from_jesse", "perfect_peace"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "fall_of_the_morning_star", book: "isaiah", no: 10, kind: "other", type: "power", rarity: 3,
    zh: "明亮之星墜落", en: "Fall of the Morning Star",
    tag: { zh: "驕傲直上雲霄", en: "Pride to the Heavens" },
    role: { zh: "嘲諷巴比倫王的輓歌（13–14 章）", en: "A taunt over Babylon’s king (chs. 13–14)" },
    ch: [13, 14],
    passages: ["13:19", "14:4-23"],
    moves: [
      { zh: "巴比倫傾倒", en: "Babylon Overthrown", ref: "13:19",
        dzh: "必像神所傾覆的所多瑪、蛾摩拉一樣。",
        den: "will be like when God overthrew Sodom and Gomorrah." },
      { zh: "從天墜落", en: "Fallen from Heaven", ref: "14:12",
        dzh: "明亮之星，早晨之子啊，你何竟從天墜落？",
        den: "How you have fallen from heaven, morning star, son of the dawn!" }
    ],
    traits: [
      { k: "weakness", zh: "心裡說「我要升到天上」", en: "“I will ascend to heaven”" },
      { k: "identity", zh: "原文指巴比倫王；後世有人聯想撒但", en: "First the king of Babylon; some later link Satan" }
    ],
    lesson: {
      zh: "那位以為自己像至上者的王，最後落到陰間，連蟲子覆蓋他。驕傲的權勢終會倒下。暴政有盡頭，這給受壓迫者盼望，也提醒有權的人。",
      en: "A king who thought himself like the Most High ends in Sheol under worms. Proud power falls. Tyranny has an end: hope for the oppressed, warning to the powerful."
    },
    quote: { ref: "14:12",
      zh: "你何竟從天墜落",
      en: "How you have fallen from heaven" },
    keyVerses: ["13:19", "14:12", "14:13", "14:15"],
    intro: {
      zh: "高處的墜落（14:12）。",
      en: "A fall from the heights (14:12)."
    },
    tip: {
      zh: "對照但以理書 4 章尼布甲尼撒。",
      en: "Compare Nebuchadnezzar in Daniel 4."
    },
    related: ["egypt_and_assyria_blessed", "the_taunt_of_rabshakeh"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "egypt_and_assyria_blessed", book: "isaiah", no: 11, kind: "other", type: "love", rarity: 3,
    zh: "仇敵也蒙福", en: "Even Enemies Blessed",
    tag: { zh: "埃及我的百姓", en: "Egypt My People" },
    role: { zh: "出人意料的應許（19:18–25）", en: "A startling promise (19:18–25)" },
    ch: [19],
    passages: ["19:18-25"],
    moves: [
      { zh: "三國同福", en: "Three Blessed", ref: "19:25",
        dzh: "埃及─我的百姓，亞述─我手的工作，以色列─我的產業，都有福了！",
        den: "Blessed be Egypt my people, Assyria the work of my hands, and Israel my inheritance." }
    ],
    traits: [
      { k: "strength", zh: "神的心寬過民族界線", en: "God’s heart crosses borders" },
      { k: "identity", zh: "舊約中少見的普世圖畫", en: "A rare universal vision" }
    ],
    lesson: {
      zh: "埃及和亞述是以色列的大敵，先知卻說有一天他們要一同敬拜，同稱為神的百姓。想想你視為「那邊的人」的，神怎樣看他們。",
      en: "Egypt and Assyria were Israel’s great enemies, yet one day all will worship together and be called God’s own. How does God see those you call “them”?"
    },
    quote: { ref: "19:25",
      zh: "埃及─我的百姓",
      en: "Blessed be Egypt my people" },
    keyVerses: ["19:19", "19:22", "19:23", "19:25"],
    intro: {
      zh: "敵人變成弟兄（19:25）。",
      en: "Foes become family (19:25)."
    },
    tip: {
      zh: "對照約拿書。",
      en: "Compare Jonah."
    },
    related: ["mountain_of_the_house", "house_of_prayer_for_all"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "death_swallowed_up", book: "isaiah", no: 12, kind: "other", type: "heaven", rarity: 5,
    zh: "吞滅死亡", en: "Death Swallowed Up",
    tag: { zh: "擦去眼淚", en: "Tears Wiped Away" },
    role: { zh: "山上為萬民設的筵席（25:6–9）", en: "A feast for all peoples on the mountain (25:6–9)" },
    ch: [24, 25],
    passages: ["24:1-6", "25:6-9"],
    moves: [
      { zh: "大地空虛", en: "Earth Emptied", ref: "24:1",
        dzh: "耶和華使地空虛，變為荒涼",
        den: "Yahweh makes the earth empty, makes it waste" },
      { zh: "死亡吞滅", en: "Death Swallowed", ref: "25:8",
        dzh: "他已經吞滅死亡直到永遠。",
        den: "He has swallowed up death forever!" }
    ],
    traits: [
      { k: "strength", zh: "筵席向萬民敞開", en: "The feast is for all peoples" },
      { k: "identity", zh: "啟示錄 21:4 引用其意", en: "Echoed in Revelation 21:4" }
    ],
    lesson: {
      zh: "24 章描繪全地受審，緊接著卻是盛宴和勝過死亡。神親手擦去眼淚。保羅在哥林多前書 15 章引用這話論復活。哭泣有盡頭。",
      en: "Chapter 24 paints the earth under judgment, and next comes a feast and death defeated: God himself wipes away tears. Paul quotes it on resurrection (1 Cor 15). Weeping has an end."
    },
    quote: { ref: "25:8",
      zh: "主耶和華必擦去各人臉上的眼淚",
      en: "The Lord Yahweh will wipe away tears from off all faces." },
    keyVerses: ["24:1", "25:6", "25:8", "25:9"],
    intro: {
      zh: "最後一滴眼淚（25:8）。",
      en: "The last tear (25:8)."
    },
    tip: {
      zh: "啟示錄 21:4。",
      en: "Revelation 21:4."
    },
    related: ["new_heavens_new_earth_isaiah", "perfect_peace"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "perfect_peace", book: "isaiah", no: 13, kind: "other", type: "faith", rarity: 4,
    zh: "十分平安", en: "Perfect Peace",
    tag: { zh: "堅心倚賴", en: "A Steadfast Mind" },
    role: { zh: "猶大地的得勝詩歌（26 章）", en: "A victory song of Judah (ch. 26)" },
    ch: [26],
    passages: ["26:1-9"],
    moves: [
      { zh: "平安保守", en: "Kept in Peace", ref: "26:3",
        dzh: "堅心倚賴你的，你必保守他十分平安",
        den: "You will keep whoever’s mind is steadfast in perfect peace" }
    ],
    traits: [
      { k: "strength", zh: "希伯來文 shalom shalom", en: "Hebrew: shalom, shalom" },
      { k: "identity", zh: "「耶和華是永久的磐石」", en: "“Yah is an everlasting rock”" }
    ],
    lesson: {
      zh: "平安不是沒有事，而是心有根基。兩次重複「平安」表示完全。焦慮時，把念頭拉回到神身上。",
      en: "Peace is not nothing happening but a mind with a footing. The doubled “shalom” means complete. When anxious, steer your thoughts back to God."
    },
    quote: { ref: "26:3",
      zh: "你必保守他十分平安",
      en: "in perfect peace, because he trusts in you" },
    keyVerses: ["26:1", "26:3", "26:4", "26:8"],
    intro: {
      zh: "安穩的心（26:3）。",
      en: "A settled mind (26:3)."
    },
    tip: {
      zh: "把 26:3 寫在桌前。",
      en: "Put 26:3 where you work."
    },
    related: ["returning_and_rest", "god_is_my_salvation"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "precious_cornerstone", book: "isaiah", no: 14, kind: "other", type: "vision", rarity: 3,
    zh: "寶貴的房角石", en: "A Precious Cornerstone",
    tag: { zh: "信靠不著急", en: "No Haste for the Trusting" },
    role: { zh: "對抗虛假保障的宣告（28:14–18）", en: "Against false securities (28:14–18)" },
    ch: [28],
    passages: ["28:14-22"],
    moves: [
      { zh: "根基石", en: "Foundation Stone", ref: "28:16",
        dzh: "我在錫安放一塊石頭作為根基",
        den: "I lay in Zion for a foundation a stone" }
    ],
    traits: [
      { k: "identity", zh: "彼得和保羅引用作基督的預表", en: "Peter and Paul apply it to Christ" },
      { k: "weakness", zh: "領袖以謊言作避難所", en: "Leaders hide in lies" }
    ],
    lesson: {
      zh: "掌權者自以為與死亡立約可以安全，其實是謊言。神放下真正的根基，信的人不必慌忙。建在哪裡，決定風暴時站不站得住。",
      en: "Rulers think a pact with death keeps them safe; it is a lie. God lays a true foundation, and whoever trusts need not panic. What you build on decides whether you stand."
    },
    quote: { ref: "28:16",
      zh: "信靠的人必不著急",
      en: "He who believes shall not act hastily." },
    keyVerses: ["28:15", "28:16", "28:17"],
    intro: {
      zh: "一塊可靠的石頭（28:16）。",
      en: "A stone you can trust (28:16)."
    },
    tip: {
      zh: "對照彼得前書 2:6。",
      en: "Compare 1 Peter 2:6."
    },
    related: ["perfect_peace", "returning_and_rest"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "lips_far_from_the_heart", book: "isaiah", no: 15, kind: "other", type: "scheme", rarity: 2,
    zh: "嘴唇與心", en: "Lips Near, Heart Far",
    tag: { zh: "領受人的吩咐", en: "Commands Learned by Rote" },
    role: { zh: "形式化的敬虔（29:9–16）", en: "Religion by rote (29:9–16)" },
    ch: [29],
    passages: ["29:9-16"],
    moves: [
      { zh: "嘴親心遠", en: "Lip Service", ref: "29:13",
        dzh: "因為這百姓親近我，用嘴唇尊敬我，心卻遠離我",
        den: "Because this people draws near with their mouth and honors me with their lips, but they have removed their heart far from me" }
    ],
    traits: [
      { k: "weakness", zh: "把敬虔變成背誦", en: "Faith becomes recitation" },
      { k: "identity", zh: "耶穌引用（太 15:8）", en: "Quoted by Jesus (Matt 15:8)" }
    ],
    lesson: {
      zh: "嘴巴可以很虔誠，心卻在別處。神要的不是正確的台詞。禱告時誠實說出心裡真實的話，勝過漂亮詞句。",
      en: "Mouths can be devout while hearts are elsewhere. God is not after correct lines. An honest prayer beats a polished one."
    },
    quote: { ref: "29:13",
      zh: "心卻遠離我",
      en: "they have removed their heart far from me" },
    keyVerses: ["29:13", "29:15", "29:16"],
    intro: {
      zh: "敬拜可以空心（29:13）。",
      en: "Worship can be hollow (29:13)."
    },
    tip: {
      zh: "對照阿摩司書 5:21-24。",
      en: "Compare Amos 5:21–24."
    },
    related: ["song_of_the_vineyard", "the_fast_i_choose", "we_are_the_clay"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "returning_and_rest", book: "isaiah", no: 16, kind: "other", type: "faith", rarity: 4,
    zh: "歸回安息", en: "Returning and Rest",
    tag: { zh: "這是正路", en: "This Is the Way" },
    role: { zh: "不倚靠埃及的呼籲（30–31 章）", en: "A call not to lean on Egypt (chs. 30–31)" },
    ch: [30, 31],
    passages: ["30:15-21", "31:1-3"],
    moves: [
      { zh: "安靜得力", en: "Quiet Strength", ref: "30:15",
        dzh: "你們得救在乎歸回安息；你們得力在乎平靜安穩",
        den: "You will be saved in returning and rest. Your strength will be in quietness and in confidence." },
      { zh: "後邊的聲音", en: "A Voice Behind", ref: "30:21",
        dzh: "這是正路，要行在其間。",
        den: "This is the way. Walk in it." }
    ],
    traits: [
      { k: "weakness", zh: "倚靠戰馬車輛（31:1）", en: "Trust in horses and chariots (31:1)" },
      { k: "strength", zh: "神仍等候要施恩（30:18）", en: "God waits to be gracious (30:18)" }
    ],
    lesson: {
      zh: "領袖急著向埃及結盟，先知說得救在乎歸回安息。百姓不肯。神仍等候施恩，並應許在岔路上指引。忙亂時停下來聽。",
      en: "Leaders rush to Egypt; the prophet says salvation lies in returning and rest. They refuse. God still waits to be gracious and promises guidance at the fork. Stop and listen when frantic."
    },
    quote: { ref: "30:21",
      zh: "這是正路，要行在其間",
      en: "This is the way. Walk in it." },
    keyVerses: ["30:15", "30:18", "30:21", "31:1"],
    intro: {
      zh: "忙亂中的安靜（30:15）。",
      en: "Quiet in the rush (30:15)."
    },
    tip: {
      zh: "今天留十分鐘安靜。",
      en: "Keep ten quiet minutes today."
    },
    related: ["perfect_peace", "wings_like_eagles"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "the_desert_blooms", book: "isaiah", no: 17, kind: "other", type: "harvest", rarity: 4,
    zh: "曠野開花", en: "The Desert Blooms",
    tag: { zh: "瞎子看見、瘸子跳躍", en: "The Blind See, the Lame Leap" },
    role: { zh: "歸回之路的喜樂圖畫（35 章）", en: "A joyful picture of the way home (ch. 35)" },
    ch: [35],
    passages: ["35:1-10"],
    moves: [
      { zh: "荒地開花", en: "Blossom Like a Rose", ref: "35:1",
        dzh: "曠野和乾旱之地必然歡喜；沙漠也必快樂",
        den: "The wilderness and the dry land will be glad. The desert will rejoice" },
      { zh: "瘸子跳躍", en: "Leaping", ref: "35:6",
        dzh: "那時，瘸子必跳躍像鹿；啞巴的舌頭必能歌唱。",
        den: "Then the lame man will leap like a deer, and the tongue of the mute will sing" }
    ],
    traits: [
      { k: "identity", zh: "耶穌用此回答施洗約翰（太 11）", en: "Jesus echoes it to John (Matt 11)" },
      { k: "strength", zh: "有一條聖路", en: "There is a Holy Way" }
    ],
    lesson: {
      zh: "審判之後，乾地開花、軟手強壯、瞎眼得見。歸回的人沿聖路唱歌回錫安。荒涼不是結局。",
      en: "After judgment dry ground blooms, weak hands grow strong and blind eyes open; the redeemed walk a holy way singing home. Desolation is not the end."
    },
    quote: { ref: "35:5",
      zh: "那時，瞎子的眼必睜開",
      en: "Then the eyes of the blind will be opened" },
    keyVerses: ["35:1", "35:3", "35:5", "35:6", "35:10"],
    intro: {
      zh: "沙漠變花園（35:1）。",
      en: "Desert to garden (35:1)."
    },
    tip: {
      zh: "對照馬太福音 11:4-5。",
      en: "Compare Matthew 11:4–5."
    },
    related: ["comfort_my_people", "good_news_to_the_poor"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "the_taunt_of_rabshakeh", book: "isaiah", no: 18, kind: "person", type: "scheme", rarity: 3,
    zh: "拉伯沙基的嘲諷", en: "Rabshakeh’s Taunt",
    tag: { zh: "你倚靠甚麼", en: "What Is Your Confidence?" },
    role: { zh: "亞述王的代表在城下叫陣（36 章）", en: "Assyria’s officer taunts at the walls (ch. 36)" },
    ch: [36],
    passages: ["36:1-22"],
    moves: [
      { zh: "心理戰", en: "War of Words", ref: "36:4",
        dzh: "你所倚靠的有甚麼可仗賴的呢？",
        den: "What confidence is this in which you trust?" }
    ],
    traits: [
      { k: "weakness", zh: "把神與列國偶像相提並論", en: "Ranks God with idols" },
      { k: "identity", zh: "用希伯來語喊話嚇百姓", en: "Shouts in Hebrew to frighten people" }
    ],
    lesson: {
      zh: "亞述用事實、威脅和利誘攻心。希西家的臣僕沉默不答。面對動搖信心的聲音，不必每句都回應。",
      en: "Assyria wages war on the mind with facts, threats and bribes. Hezekiah’s men stay silent. Not every voice that shakes faith needs an answer."
    },
    quote: { ref: "36:4",
      zh: "亞述大王如此說",
      en: "Thus says the great king, the king of Assyria" },
    keyVerses: ["36:4", "36:13", "36:15", "36:18", "36:21"],
    intro: {
      zh: "城下叫陣（36:13）。",
      en: "A taunt beneath the wall (36:13)."
    },
    tip: {
      zh: "列王紀下 18 章記同一事。",
      en: "2 Kings 18 records the same."
    },
    related: ["hezekiah_spreads_the_letter", "returning_and_rest"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "hezekiah_spreads_the_letter", book: "isaiah", no: 19, kind: "person", type: "faith", rarity: 4,
    zh: "展開信件禱告", en: "Spreading the Letter",
    tag: { zh: "把恐嚇攤在神面前", en: "Lay the Threat Before God" },
    role: { zh: "希西家面對亞述（37 章）", en: "Hezekiah faces Assyria (ch. 37)" },
    ch: [37],
    passages: ["37:1-38"],
    moves: [
      { zh: "撕衣入殿", en: "To the House of Yahweh", ref: "37:1",
        dzh: "撕裂衣服，披上麻布，進了耶和華的殿",
        den: "tore his clothes, covered himself with sackcloth, and went into Yahweh’s house." },
      { zh: "展開書信", en: "The Letter Spread Out", ref: "37:14",
        dzh: "將書信在耶和華面前展開。",
        den: "spread it before Yahweh." }
    ],
    traits: [
      { k: "strength", zh: "把難題交給神而非硬撐", en: "Takes the crisis to God" },
      { k: "identity", zh: "以賽亞傳回應許", en: "Isaiah brings God’s answer" }
    ],
    lesson: {
      zh: "面對威脅信，王沒有只開軍事會議，而是進聖殿，把信打開給神看。以賽亞傳話：亞述不能入城。把讓你害怕的東西具體地帶到禱告中。",
      en: "With the threatening letter the king did not only call a war council; he went to the temple and spread it open before God. Isaiah sent word: Assyria will not enter. Bring your actual fear into prayer."
    },
    quote: { ref: "37:14",
      zh: "就上耶和華的殿，將書信在耶和華面前展開",
      en: "went up to Yahweh’s house, and spread it before Yahweh." },
    keyVerses: ["37:1", "37:6", "37:14", "37:36"],
    intro: {
      zh: "把信打開在神前（37:14）。",
      en: "Open the letter before God (37:14)."
    },
    tip: {
      zh: "寫下你的難題，帶到禱告裡。",
      en: "Write your problem and pray over it."
    },
    related: ["hezekiah_fifteen_years", "the_taunt_of_rabshakeh"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "hezekiah_fifteen_years", book: "isaiah", no: 20, kind: "person", type: "faith", rarity: 3,
    zh: "增添十五年", en: "Fifteen More Years",
    tag: { zh: "聽見你的禱告", en: "I Heard Your Prayer" },
    role: { zh: "希西家病中得醫（38–39 章）", en: "Hezekiah healed, then tested (chs. 38–39)" },
    ch: [38, 39],
    passages: ["38:1-22", "39:1-8"],
    moves: [
      { zh: "淚眼蒙聽", en: "Tears Seen", ref: "38:5",
        dzh: "我聽見了你的禱告，看見了你的眼淚。",
        den: "I have heard your prayer. I have seen your tears." },
      { zh: "警告被擄", en: "A Warning", ref: "39:6",
        dzh: "都要被擄到巴比倫去",
        den: "will be carried to Babylon." }
    ],
    traits: [
      { k: "strength", zh: "病中向牆禱告", en: "Prays turned to the wall" },
      { k: "weakness", zh: "向巴比倫使者炫耀寶物", en: "Shows off to Babylon’s envoys" }
    ],
    lesson: {
      zh: "王病危時哭求，神增壽十五年；康復後他向巴比倫使者展示所有寶庫，以賽亞預言被擄。蒙恩之後更要謹慎，驕傲常在平安時抬頭。",
      en: "Near death he wept and prayed and was given fifteen years; recovered, he showed Babylon’s envoys all his treasure, and Isaiah foretold exile. After mercy take care: pride rises in calm times."
    },
    quote: { ref: "38:5",
      zh: "我必加增你十五年的壽數",
      en: "I will add fifteen years to your life." },
    keyVerses: ["38:2", "38:5", "39:2", "39:6"],
    intro: {
      zh: "一次延命，一次炫耀（38–39 章）。",
      en: "Life extended, treasures shown (chs. 38–39)."
    },
    tip: {
      zh: "列王紀下 20 章。",
      en: "2 Kings 20."
    },
    related: ["hezekiah_spreads_the_letter", "comfort_my_people"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "comfort_my_people", book: "isaiah", no: 21, kind: "other", type: "love", rarity: 5,
    zh: "安慰我的百姓", en: "Comfort My People",
    tag: { zh: "神的話永遠立定", en: "The Word Stands Forever" },
    role: { zh: "安慰之書開場（40:1–11）", en: "The book of comfort opens (40:1–11)" },
    ch: [40],
    passages: ["40:1-11"],
    moves: [
      { zh: "安慰", en: "Comfort", ref: "40:1",
        dzh: "你們要安慰，安慰我的百姓。",
        den: "Comfort, comfort my people" },
      { zh: "預備道路", en: "Prepare the Way", ref: "40:3",
        dzh: "在曠野預備耶和華的路",
        den: "Prepare the way of Yahweh in the wilderness!" }
    ],
    traits: [
      { k: "identity", zh: "施洗約翰引用 40:3", en: "John the Baptist takes up 40:3" },
      { k: "strength", zh: "草必枯乾，神話永存", en: "Grass withers, the word stands" }
    ],
    lesson: {
      zh: "對被擄已久的人，第一句是安慰而非責備：服役期滿了。神像牧人抱起羊羔。受傷的人先需要安慰。",
      en: "To long-exiled people the first word is comfort, not rebuke: your service is over. God carries lambs like a shepherd. The wounded need comfort first."
    },
    quote: { ref: "40:8",
      zh: "草必枯乾，花必凋殘，惟有我們神的話必永遠立定",
      en: "The grass withers, the flower fades; but the word of our God stands forever." },
    keyVerses: ["40:1", "40:3", "40:5", "40:8", "40:11"],
    intro: {
      zh: "流亡中的第一聲安慰（40:1）。",
      en: "First comfort in exile (40:1)."
    },
    tip: {
      zh: "《彌賽亞》以此開場。",
      en: "Handel’s Messiah opens here."
    },
    related: ["wings_like_eagles", "the_anointed_cyrus"]
  },

  // ── 022 ──────────────────────────────────────────────────────────────────
  {
    id: "wings_like_eagles", book: "isaiah", no: 22, kind: "other", type: "power", rarity: 5,
    zh: "如鷹展翅", en: "Wings Like Eagles",
    tag: { zh: "等候的重新得力", en: "Those Who Wait Renew" },
    role: { zh: "神的偉大與疲乏人的力量（40:12–31）", en: "God’s greatness and strength for the weary (40:12–31)" },
    ch: [40],
    passages: ["40:12-31"],
    moves: [
      { zh: "永不疲乏", en: "Never Weary", ref: "40:28",
        dzh: "並不疲乏，也不困倦",
        den: "doesn’t faint. He isn’t weary." },
      { zh: "鷹翼高飛", en: "Soaring", ref: "40:31",
        dzh: "但那等候耶和華的必重新得力。",
        den: "those who wait for Yahweh will renew their strength." }
    ],
    traits: [
      { k: "strength", zh: "青年都會倒，等候者仍起來", en: "Youths fall; the waiting rise" },
      { k: "identity", zh: "以一連串問句顯神偉大", en: "Questions that show God’s greatness" }
    ],
    lesson: {
      zh: "被擄者疑心神看不見他們。先知問：你不知道嗎？創造地極的主不疲乏。祂把力量給軟弱的人。等候不是發呆，是持續仰望。",
      en: "Exiles thought God had lost sight of them. Do you not know? The Creator never tires and gives power to the faint. To wait is not idling but keeping one’s eyes on him."
    },
    quote: { ref: "40:31",
      zh: "他們必如鷹展翅上騰",
      en: "They will mount up with wings like eagles." },
    keyVerses: ["40:27", "40:28", "40:29", "40:31"],
    intro: {
      zh: "累了的人有翅膀（40:31）。",
      en: "Wings for the weary (40:31)."
    },
    tip: {
      zh: "疲累時讀 40:28-31。",
      en: "Read 40:28–31 when worn out."
    },
    related: ["comfort_my_people", "fear_not_i_am_with_you"]
  },

  // ── 023 ──────────────────────────────────────────────────────────────────
  {
    id: "fear_not_i_am_with_you", book: "isaiah", no: 23, kind: "other", type: "faith", rarity: 5,
    zh: "不要害怕", en: "Do Not Be Afraid",
    tag: { zh: "我曾提你的名", en: "I Called You by Name" },
    role: { zh: "水火中同在的應許（41:10；43:1–2）", en: "Promise of presence through water and fire (41:10; 43:1–2)" },
    ch: [41, 43],
    passages: ["41:8-14", "43:1-7", "43:16-21"],
    moves: [
      { zh: "扶持", en: "Upheld", ref: "41:10",
        dzh: "你不要害怕，因為我與你同在",
        den: "Don’t you be afraid, for I am with you." },
      { zh: "水火同行", en: "Through Water and Fire", ref: "43:2",
        dzh: "你從水中經過，我必與你同在",
        den: "When you pass through the waters, I will be with you" }
    ],
    traits: [
      { k: "identity", zh: "「你是屬我的」", en: "“You are mine”" },
      { k: "strength", zh: "舊事之後有新事（43:19）", en: "A new thing follows (43:19)" }
    ],
    lesson: {
      zh: "經過水火，不是免去，而是有人同行。神叫以色列的名字，說「你是屬我的」。43:19 又說要在曠野開道路。害怕時念自己的名字在祂口中。",
      en: "Through water and fire is not around them, but with company. God calls Israel by name: you are mine. 43:19 adds a road in the desert. In fear, hear your own name on his lips."
    },
    quote: { ref: "43:1",
      zh: "我曾提你的名召你，你是屬我的",
      en: "I have called you by your name. You are mine." },
    keyVerses: ["41:10", "43:1", "43:2", "43:19"],
    intro: {
      zh: "最常被背誦的應許（41:10）。",
      en: "A much-memorised promise (41:10)."
    },
    tip: {
      zh: "背下 41:10。",
      en: "Learn 41:10 by heart."
    },
    related: ["wings_like_eagles", "engraved_on_my_palms"]
  },

  // ── 024 ──────────────────────────────────────────────────────────────────
  {
    id: "the_bruised_reed", book: "isaiah", no: 24, kind: "heavenly", type: "love", rarity: 4,
    zh: "壓傷的蘆葦", en: "The Bruised Reed",
    tag: { zh: "不喧嚷、不熄滅", en: "Gentle Justice" },
    role: { zh: "第一首僕人之歌（42:1–4）", en: "The first servant song (42:1–4)" },
    ch: [42],
    passages: ["42:1-9"],
    moves: [
      { zh: "蒙揀選", en: "Chosen", ref: "42:1",
        dzh: "我所扶持所揀選、心裡所喜悅的！",
        den: "my chosen, in whom my soul delights" },
      { zh: "溫柔公義", en: "Gentle Justice", ref: "42:3",
        dzh: "壓傷的蘆葦，他不折斷；將殘的燈火，他不吹滅。",
        den: "He won’t break a bruised reed. He won’t quench a dimly burning wick." }
    ],
    traits: [
      { k: "strength", zh: "溫柔卻不灰心", en: "Gentle yet undiscouraged" },
      { k: "identity", zh: "馬太福音 12 章引用", en: "Quoted in Matthew 12" }
    ],
    lesson: {
      zh: "這位僕人要把公理帶給萬民，但方式不是吵鬧、壓人。快斷的、快熄的，他小心保護。強者的公義應當有溫柔。",
      en: "The servant brings justice to the nations without shouting or crushing; the nearly broken and nearly out he tends. True justice is gentle."
    },
    quote: { ref: "42:3",
      zh: "壓傷的蘆葦，他不折斷",
      en: "He won’t break a bruised reed." },
    keyVerses: ["42:1", "42:3", "42:4", "42:6"],
    intro: {
      zh: "溫柔的僕人（42:2-3）。",
      en: "A quiet servant (42:2–3)."
    },
    tip: {
      zh: "今天對脆弱的人溫柔一點。",
      en: "Be gentle with someone fragile today."
    },
    related: ["light_to_the_nations", "the_suffering_servant"]
  },

  // ── 025 ──────────────────────────────────────────────────────────────────
  {
    id: "the_anointed_cyrus", book: "isaiah", no: 25, kind: "person", type: "power", rarity: 4,
    zh: "受膏者古列", en: "Cyrus, the Anointed",
    tag: { zh: "我的牧人", en: "My Shepherd" },
    role: { zh: "神興起的波斯王（44:28–45:13）", en: "The Persian king God raises up (44:28–45:13)" },
    ch: [44, 45],
    passages: ["44:24-28", "45:1-13", "45:22-25"],
    moves: [
      { zh: "牧人使命", en: "The Shepherd", ref: "44:28",
        dzh: "論古列說：他是我的牧人",
        den: "Who says of Cyrus, ‘He is my shepherd" },
      { zh: "城門敞開", en: "Doors Opened", ref: "45:1",
        dzh: "也要放鬆列王的腰帶，使城門在他面前敞開",
        den: "to open the doors before him, and the gates shall not be shut" }
    ],
    traits: [
      { k: "identity", zh: "外邦王被稱作「受膏者」", en: "A foreign king called anointed" },
      { k: "strength", zh: "神掌管帝國興衰", en: "God steers empires" }
    ],
    lesson: {
      zh: "神甚至用不認識祂的王成就旨意：古列下令歸回重建（參以斯拉記 1）。祂的工作超出我們的圈子。",
      en: "God uses even a king who does not know him: Cyrus decrees the return (see Ezra 1). God’s work reaches past our circles."
    },
    quote: { ref: "45:22",
      zh: "地極的人都當仰望我，就必得救",
      en: "Look to me, and be saved, all the ends of the earth" },
    keyVerses: ["44:28", "45:1", "45:5", "45:22"],
    intro: {
      zh: "一位外邦受膏者（45:1）。",
      en: "A foreign anointed one (45:1)."
    },
    tip: {
      zh: "對照以斯拉記 1:1-4。",
      en: "Compare Ezra 1:1–4."
    },
    related: ["comfort_my_people", "carried_to_old_age"]
  },

  // ── 026 ──────────────────────────────────────────────────────────────────
  {
    id: "carried_to_old_age", book: "isaiah", no: 26, kind: "other", type: "love", rarity: 3,
    zh: "直到髮白", en: "Carried to Old Age",
    tag: { zh: "我仍懷抱", en: "I Will Carry You" },
    role: { zh: "對比偶像與神（46–48 章）", en: "Idols carried, God carries (chs. 46–48)" },
    ch: [46, 48],
    passages: ["46:1-7", "48:10"],
    moves: [
      { zh: "懷抱到老", en: "To Grey Hairs", ref: "46:4",
        dzh: "直到你們年老，我仍這樣",
        den: "Even to old age I am he" },
      { zh: "苦難爐", en: "Furnace", ref: "48:10",
        dzh: "你在苦難的爐中，我揀選你。",
        den: "I have chosen you in the furnace of affliction." }
    ],
    traits: [
      { k: "identity", zh: "偶像要人抬，神抬人", en: "Idols must be carried; God carries" },
      { k: "strength", zh: "終生的照顧", en: "Care for a lifetime" }
    ],
    lesson: {
      zh: "巴比倫的神像要牲口馱著，成了負擔；耶和華卻背負祂的百姓。一生到老，祂仍背著你。問自己：你背著甚麼，甚麼背著你？",
      en: "Babylon’s gods ride on beasts as a burden; Yahweh carries his people, into old age. Ask what you are carrying, and what carries you."
    },
    quote: { ref: "46:4",
      zh: "直到你們髮白，我仍懷搋",
      en: "even to gray hairs I will carry you" },
    keyVerses: ["46:1", "46:4", "48:10"],
    intro: {
      zh: "誰背誰？（46:3-4）",
      en: "Who carries whom? (46:3–4)"
    },
    tip: {
      zh: "為家中長者禱告。",
      en: "Pray for the elderly near you."
    },
    related: ["engraved_on_my_palms", "the_anointed_cyrus"]
  },

  // ── 027 ──────────────────────────────────────────────────────────────────
  {
    id: "light_to_the_nations", book: "isaiah", no: 27, kind: "other", type: "vision", rarity: 4,
    zh: "外邦人的光", en: "A Light to the Nations",
    tag: { zh: "直到地極", en: "To the Ends of the Earth" },
    role: { zh: "第二、三首僕人之歌（49–50 章）", en: "The second and third servant songs (chs. 49–50)" },
    ch: [49, 50],
    passages: ["49:1-7", "50:4-9"],
    moves: [
      { zh: "作列邦之光", en: "Light Given", ref: "49:6",
        dzh: "我還要使你作外邦人的光",
        den: "I will also give you as a light to the nations" },
      { zh: "受教的舌", en: "A Taught Tongue", ref: "50:4",
        dzh: "主耶和華賜我受教者的舌頭",
        den: "The Lord Yahweh has given me the tongue of those who are taught" }
    ],
    traits: [
      { k: "strength", zh: "任人打仍不退後（50:6）", en: "Does not turn back though struck (50:6)" },
      { k: "identity", zh: "保羅引用 49:6（徒 13）", en: "Paul cites 49:6 (Acts 13)" }
    ],
    lesson: {
      zh: "僕人一度覺得勞碌無功，神卻說使命要更大：不只復興雅各，還要照亮萬邦。每早晨先聽，才能用話扶助疲乏的人。",
      en: "The servant feels his labour wasted, yet God says the task is bigger: not only Jacob but the nations. Listening each morning comes before sustaining the weary with a word."
    },
    quote: { ref: "49:6",
      zh: "叫你施行我的救恩，直到地極",
      en: "that you may be my salvation to the end of the earth" },
    keyVerses: ["49:4", "49:6", "50:4", "50:6"],
    intro: {
      zh: "從一國到萬國（49:6）。",
      en: "From one nation to all (49:6)."
    },
    tip: {
      zh: "早晨安靜聆聽。",
      en: "Listen quietly in the morning."
    },
    related: ["the_bruised_reed", "the_suffering_servant"]
  },

  // ── 028 ──────────────────────────────────────────────────────────────────
  {
    id: "engraved_on_my_palms", book: "isaiah", no: 28, kind: "other", type: "love", rarity: 4,
    zh: "銘刻在掌上", en: "Engraved on My Palms",
    tag: { zh: "母親忘了我也不忘", en: "I Will Not Forget You" },
    role: { zh: "對錫安「被遺忘」的回答（49:14–16）", en: "Answering Zion’s sense of being forgotten (49:14–16)" },
    ch: [49, 54],
    passages: ["49:14-18", "54:4-10"],
    moves: [
      { zh: "母親與神", en: "More than a Mother", ref: "49:15",
        dzh: "即或有忘記的，我卻不忘記你。",
        den: "Yes, these may forget, yet I will not forget you!" },
      { zh: "慈愛不移", en: "Unmoved Love", ref: "54:10",
        dzh: "但我的慈愛必不離開你",
        den: "my loving kindness will not depart from you" }
    ],
    traits: [
      { k: "strength", zh: "山可挪移，愛不挪移", en: "Mountains move; love does not" },
      { k: "identity", zh: "以母愛比喻神", en: "A mother’s love as image of God" }
    ],
    lesson: {
      zh: "錫安說神離棄了我。神回答：母親或會忘記，我不會；我把你刻在掌上。感到被遺忘的人，可以抓住這話。",
      en: "Zion says God has forsaken me. God answers: a mother may forget, I will not; you are graven on my palms. Hold this when you feel forgotten."
    },
    quote: { ref: "49:16",
      zh: "看哪，我將你銘刻在我掌上",
      en: "Behold, I have engraved you on the palms of my hands." },
    keyVerses: ["49:15", "49:16", "54:10"],
    intro: {
      zh: "掌上的名字（49:16）。",
      en: "A name on the palm (49:16)."
    },
    tip: {
      zh: "給母親打個電話。",
      en: "Call your mother."
    },
    related: ["fear_not_i_am_with_you", "come_to_the_waters"]
  },

  // ── 029 ──────────────────────────────────────────────────────────────────
  {
    id: "beautiful_feet", book: "isaiah", no: 29, kind: "other", type: "harvest", rarity: 3,
    zh: "佳美的腳蹤", en: "Beautiful Feet",
    tag: { zh: "你的神作王了", en: "Your God Reigns" },
    role: { zh: "報信人奔向錫安（52:7–10）", en: "A messenger runs to Zion (52:7–10)" },
    ch: [52],
    passages: ["52:7-10"],
    moves: [
      { zh: "傳佳音", en: "Good News", ref: "52:7",
        dzh: "你的神作王了！",
        den: "Your God reigns!" }
    ],
    traits: [
      { k: "identity", zh: "保羅引用（羅 10:15）", en: "Paul quotes it (Rom 10:15)" },
      { k: "strength", zh: "守望者一同歡呼", en: "Watchmen shout together" }
    ],
    lesson: {
      zh: "荒城的守望者看見跑來的人，聽見最好的消息。帶好消息的腳是美麗的。今天有誰需要你帶一個好消息？",
      en: "Watchmen on the ruined walls see a runner with the best news; feet that carry it are beautiful. Who needs good news from you today?"
    },
    quote: { ref: "52:7",
      zh: "對錫安說：你的神作王了",
      en: "says to Zion, “Your God reigns!”" },
    keyVerses: ["52:7", "52:8", "52:9", "52:10"],
    intro: {
      zh: "奔跑的好消息（52:7）。",
      en: "Good news running (52:7)."
    },
    tip: {
      zh: "寫一則鼓勵訊息。",
      en: "Send an encouraging message."
    },
    related: ["comfort_my_people", "the_suffering_servant"]
  },

  // ── 030 ──────────────────────────────────────────────────────────────────
  {
    id: "the_suffering_servant", book: "isaiah", no: 30, kind: "heavenly", type: "love", rarity: 6,
    zh: "受苦的僕人", en: "The Suffering Servant",
    tag: { zh: "因他受的鞭傷得醫治", en: "By His Wounds We Are Healed" },
    role: { zh: "第四首僕人之歌（52:13–53:12）", en: "The fourth servant song (52:13–53:12)" },
    ch: [52, 53],
    passages: ["52:13-15", "53:1-12"],
    moves: [
      { zh: "為我們受害", en: "Pierced for Us", ref: "53:5",
        dzh: "哪知他為我們的過犯受害，為我們的罪孽壓傷。",
        den: "he was pierced for our transgressions. He was crushed for our iniquities." },
      { zh: "默默如羊", en: "Silent Lamb", ref: "53:7",
        dzh: "他像羊羔被牽到宰殺之地",
        den: "As a lamb that is led to the slaughter" }
    ],
    traits: [
      { k: "strength", zh: "被藐視卻擔當他人", en: "Despised, yet bears others" },
      { k: "identity", zh: "腓利向衣索比亞太監講解（徒 8）", en: "Philip explains it to the Ethiopian (Acts 8)" }
    ],
    lesson: {
      zh: "人以為他受神懲罰，原來他為眾人受害。他不還口，代求，最後看見勞苦的功效。基督徒相信他就是耶穌；猶太傳統多解作以色列群體。無論如何，代替別人承擔的愛震撼人心。",
      en: "Onlookers think God strikes him; in truth he suffers for many. Silent, interceding, he sees the fruit of his toil. Christians believe this is Jesus; Jewish tradition often reads Israel as a people. Either way, love that bears another’s load is astonishing."
    },
    quote: { ref: "53:6",
      zh: "我們都如羊走迷；各人偏行己路",
      en: "All we like sheep have gone astray." },
    keyVerses: ["52:13", "53:3", "53:5", "53:6", "53:11"],
    intro: {
      zh: "舊約最深刻的篇章之一（53 章）。",
      en: "One of the deepest chapters of the Old Testament (ch. 53)."
    },
    tip: {
      zh: "慢慢讀，然後讀彼得前書 2:21-25。",
      en: "Read slowly, then 1 Peter 2:21–25."
    },
    related: ["the_bruised_reed", "light_to_the_nations", "holy_holy_holy"]
  },

  // ── 031 ──────────────────────────────────────────────────────────────────
  {
    id: "come_to_the_waters", book: "isaiah", no: 31, kind: "other", type: "love", rarity: 4,
    zh: "就近水來", en: "Come to the Waters",
    tag: { zh: "不用銀錢", en: "Without Money" },
    role: { zh: "白白的邀請（55 章）", en: "A free invitation (ch. 55)" },
    ch: [55],
    passages: ["55:1-13"],
    moves: [
      { zh: "白白得喝", en: "Free Drink", ref: "55:1",
        dzh: "沒有銀錢的也可以來",
        den: "he who has no money, buy, and eat!" },
      { zh: "話不徒返", en: "Word Not Void", ref: "55:11",
        dzh: "我口所出的話也必如此，決不徒然返回",
        den: "so is my word that goes out of my mouth: it will not return to me void" }
    ],
    traits: [
      { k: "strength", zh: "恩典白給，不能賺取", en: "Grace given, not earned" },
      { k: "identity", zh: "神的意念高過人（55:8-9）", en: "God’s thoughts higher (55:8–9)" }
    ],
    lesson: {
      zh: "人花錢買不能飽足的東西，神卻邀請白白得滿足。趁可尋找時尋求祂。祂的道路高過我們，意味祂的赦免超乎想像。",
      en: "We spend money on what cannot fill; God invites to free satisfaction. Seek him while he may be found. His ways are higher, meaning his pardon goes beyond imagining."
    },
    quote: { ref: "55:9",
      zh: "天怎樣高過地，照樣，我的道路高過你們的道路",
      en: "as the heavens are higher than the earth, so are my ways higher than your ways" },
    keyVerses: ["55:1", "55:6", "55:8", "55:11"],
    intro: {
      zh: "免費的水（55:1）。",
      en: "Water without price (55:1)."
    },
    tip: {
      zh: "對照約翰福音 7:37。",
      en: "Compare John 7:37."
    },
    related: ["engraved_on_my_palms", "house_of_prayer_for_all"]
  },

  // ── 032 ──────────────────────────────────────────────────────────────────
  {
    id: "house_of_prayer_for_all", book: "isaiah", no: 32, kind: "other", type: "faith", rarity: 3,
    zh: "萬民禱告的殿", en: "A House of Prayer for All",
    tag: { zh: "外邦人與太監", en: "Outsiders Welcomed" },
    role: { zh: "敞開聖殿的應許（56–57 章）", en: "A temple open to outsiders (chs. 56–57)" },
    ch: [56, 57],
    passages: ["56:1-8", "57:15-21"],
    moves: [
      { zh: "歡迎外人", en: "Welcome", ref: "56:7",
        dzh: "我的殿必稱為萬民禱告的殿。",
        den: "my house will be called a house of prayer for all peoples." },
      { zh: "與痛悔者同居", en: "With the Contrite", ref: "57:15",
        dzh: "也與心靈痛悔謙卑的人同居",
        den: "with him also who is of a contrite and humble spirit" }
    ],
    traits: [
      { k: "identity", zh: "耶穌引 56:7 潔淨聖殿", en: "Jesus quotes it cleansing the temple" },
      { k: "strength", zh: "高高在上卻近謙卑人", en: "High above, yet near the humble" }
    ],
    lesson: {
      zh: "昔日被排除的太監和外邦人，只要持守，都得一席之地。至高者與痛悔的人同住。想想教會或聚會中，誰覺得自己是外人。",
      en: "Eunuchs and foreigners once shut out receive a place if they hold fast. The High One dwells with the contrite. Who feels an outsider among you?"
    },
    quote: { ref: "56:7",
      zh: "使他們在禱告我的殿中喜樂",
      en: "make them joyful in my house of prayer" },
    keyVerses: ["56:3", "56:7", "57:15"],
    intro: {
      zh: "門向外人打開（56:7）。",
      en: "The door opens to outsiders (56:7)."
    },
    tip: {
      zh: "主動招呼一位新人。",
      en: "Welcome a newcomer."
    },
    related: ["come_to_the_waters", "egypt_and_assyria_blessed"]
  },

  // ── 033 ──────────────────────────────────────────────────────────────────
  {
    id: "the_fast_i_choose", book: "isaiah", no: 33, kind: "other", type: "harvest", rarity: 4,
    zh: "所揀選的禁食", en: "The Fast I Choose",
    tag: { zh: "分餅給飢餓人", en: "Share Your Bread" },
    role: { zh: "真敬虔的行動（58–59 章）", en: "Devotion that acts (chs. 58–59)" },
    ch: [58, 59],
    passages: ["58:1-12", "59:1-2"],
    moves: [
      { zh: "解除軛", en: "Break the Yoke", ref: "58:6",
        dzh: "使被欺壓的得自由，折斷一切的軛嗎？",
        den: "to let the oppressed go free, and that you break every yoke?" },
      { zh: "分享食物", en: "Share Bread", ref: "58:7",
        dzh: "不是要把你的餅分給飢餓的人",
        den: "Isn’t it to distribute your bread to the hungry" }
    ],
    traits: [
      { k: "strength", zh: "把信仰化成公義和慈惠", en: "Turns faith into justice and mercy" },
      { k: "weakness", zh: "一邊禁食一邊欺壓人", en: "Fasting while exploiting" }
    ],
    lesson: {
      zh: "人怨神不看他們禁食，神卻指出他們欺壓工人、爭吵。真正的禁食是放人自由、分食、接待。這樣光就照耀，像澆灌的園子。",
      en: "People complain God ignores their fasting; he points to their exploited workers and quarrels. The true fast frees, feeds and shelters; then light breaks out and life is a watered garden."
    },
    quote: { ref: "58:11",
      zh: "你必像澆灌的園子，又像水流不絕的泉源",
      en: "you shall be like a watered garden, and like a spring of water" },
    keyVerses: ["58:3", "58:6", "58:7", "58:11", "59:1"],
    intro: {
      zh: "敬虔看行動（58:6-7）。",
      en: "Piety shows in action (58:6–7)."
    },
    tip: {
      zh: "做一件 58:7 的事。",
      en: "Do one thing from 58:7."
    },
    related: ["come_let_us_reason", "good_news_to_the_poor", "lips_far_from_the_heart"]
  },

  // ── 034 ──────────────────────────────────────────────────────────────────
  {
    id: "arise_and_shine", book: "isaiah", no: 34, kind: "other", type: "heaven", rarity: 4,
    zh: "興起發光", en: "Arise and Shine",
    tag: { zh: "榮耀照耀你", en: "Glory Has Risen on You" },
    role: { zh: "錫安的光榮圖畫（60、62 章）", en: "Zion’s glory (chs. 60, 62)" },
    ch: [60, 62],
    passages: ["60:1-22", "62:1-5"],
    moves: [
      { zh: "起來發光", en: "Arise", ref: "60:1",
        dzh: "興起，發光！因為你的光已經來到！",
        den: "Arise, shine; for your light has come" },
      { zh: "新名", en: "New Name", ref: "62:2",
        dzh: "你必得新名的稱呼",
        den: "you will be called by a new name" }
    ],
    traits: [
      { k: "identity", zh: "列國帶禮物來", en: "Nations bring gifts" },
      { k: "strength", zh: "被棄城變喜悅的名", en: "A forsaken city gets a new name" }
    ],
    lesson: {
      zh: "歸回後現實仍艱難，先知卻叫人起來發光：光不是自己製造的，是神的榮耀照上。新的名字表示新的身分。",
      en: "Life after the return was hard, yet: arise, shine; the light is not homemade but God’s glory rising on you. A new name means a new identity."
    },
    quote: { ref: "60:1",
      zh: "耶和華的榮耀發現照耀你",
      en: "Yahweh’s glory has risen on you." },
    keyVerses: ["60:1", "60:3", "62:2"],
    intro: {
      zh: "黑暗中起身（60:1）。",
      en: "Rise in the dark (60:1)."
    },
    tip: {
      zh: "對照馬太福音 2 章博士獻禮。",
      en: "Compare the Magi in Matthew 2."
    },
    related: ["good_news_to_the_poor", "new_heavens_new_earth_isaiah"]
  },

  // ── 035 ──────────────────────────────────────────────────────────────────
  {
    id: "good_news_to_the_poor", book: "isaiah", no: 35, kind: "heavenly", type: "vision", rarity: 5,
    zh: "傳好信息給窮人", en: "Good News to the Poor",
    tag: { zh: "華冠代替灰塵", en: "Beauty for Ashes" },
    role: { zh: "受膏者的使命（61:1–4）", en: "The anointed one’s mission (61:1–4)" },
    ch: [61, 63],
    passages: ["61:1-4", "63:7-10"],
    moves: [
      { zh: "受膏使命", en: "Anointed to Proclaim", ref: "61:1",
        dzh: "主耶和華的靈在我身上",
        den: "The Lord Yahweh’s Spirit is on me" },
      { zh: "喜樂代哀", en: "Joy for Mourning", ref: "61:3",
        dzh: "喜樂油代替悲哀；讚美衣代替憂傷之靈",
        den: "the oil of joy for mourning, the garment of praise for the spirit of heaviness" }
    ],
    traits: [
      { k: "identity", zh: "耶穌在拿撒勒誦讀此段", en: "Jesus read this at Nazareth (Luke 4)" },
      { k: "strength", zh: "使悲哀者成公義樹", en: "Mourners become oaks of righteousness" }
    ],
    lesson: {
      zh: "受膏者報告被擄得釋放、安慰悲哀人。耶穌在會堂念完說「今天應驗了」。神的同工也要參與這使命。63:9 說祂在他們苦難中同受苦難。",
      en: "The anointed proclaims freedom to captives and comfort to mourners; Jesus read it and said, “today it is fulfilled.” God’s people share the mission. 63:9 adds that in their affliction he was afflicted."
    },
    quote: { ref: "63:9",
      zh: "他們在一切苦難中，他也同受苦難",
      en: "In all their affliction he was afflicted" },
    keyVerses: ["61:1", "61:2", "61:3", "63:9"],
    intro: {
      zh: "禧年的聲音（61:2）。",
      en: "The sound of jubilee (61:2)."
    },
    tip: {
      zh: "讀路加福音 4:16-21。",
      en: "Read Luke 4:16–21."
    },
    related: ["the_desert_blooms", "the_fast_i_choose"]
  },

  // ── 036 ──────────────────────────────────────────────────────────────────
  {
    id: "we_are_the_clay", book: "isaiah", no: 36, kind: "other", type: "faith", rarity: 3,
    zh: "我們是泥", en: "We Are the Clay",
    tag: { zh: "你是窯匠", en: "You Are Our Potter" },
    role: { zh: "認罪的群體禱告（63:15–64:12）", en: "A community’s penitent prayer (63:15–64:12)" },
    ch: [64],
    passages: ["64:1-12"],
    moves: [
      { zh: "泥與匠", en: "Clay and Potter", ref: "64:8",
        dzh: "我們是泥，你是窯匠",
        den: "We are the clay, and you our potter." }
    ],
    traits: [
      { k: "strength", zh: "仍稱神為父", en: "Still calls God Father" },
      { k: "identity", zh: "哀歌形式的祈求", en: "A lament-shaped plea" }
    ],
    lesson: {
      zh: "聖城荒廢，百姓認罪，仍呼「你是我們的父」。泥在匠手中，代表可被重塑。失敗不是最後形狀。",
      en: "The holy city lies waste; the people confess and still call: you are our Father. Clay in a potter’s hands can be reshaped; failure is not the final shape."
    },
    quote: { ref: "64:8",
      zh: "你仍是我們的父",
      en: "you are our Father" },
    keyVerses: ["64:1", "64:6", "64:8"],
    intro: {
      zh: "破碎中的禱告（64:8）。",
      en: "A prayer in ruins (64:8)."
    },
    tip: {
      zh: "對照耶利米書 18 章陶匠。",
      en: "Compare the potter in Jeremiah 18."
    },
    related: ["new_heavens_new_earth_isaiah", "lips_far_from_the_heart"]
  },

  // ── 037 ──────────────────────────────────────────────────────────────────
  {
    id: "new_heavens_new_earth_isaiah", book: "isaiah", no: 37, kind: "other", type: "heaven", rarity: 5,
    zh: "新天新地", en: "New Heavens, New Earth",
    tag: { zh: "從前的事不再記念", en: "Former Things Forgotten" },
    role: { zh: "全書的結局（65–66 章）", en: "The book’s finale (chs. 65–66)" },
    ch: [65, 66],
    passages: ["65:17-25", "66:1-2", "66:12-24"],
    moves: [
      { zh: "新造", en: "New Creation", ref: "65:17",
        dzh: "看哪！我造新天新地",
        den: "I create new heavens and a new earth" },
      { zh: "如母親安慰", en: "Like a Mother", ref: "66:13",
        dzh: "母親怎樣安慰兒子，我就照樣安慰你們",
        den: "As one whom his mother comforts, so will I comfort you." }
    ],
    traits: [
      { k: "strength", zh: "和平遍及受造界", en: "Peace fills creation" },
      { k: "identity", zh: "啟示錄 21 章承接", en: "Taken up in Revelation 21" }
    ],
    lesson: {
      zh: "哭聲不再聞，人建屋居住、享所勞碌之果，猛獸不傷害。天是神的座位，祂卻看顧虛心痛悔的人。盼望讓我們今日仍栽種建造。",
      en: "Weeping is heard no more; people build and live, enjoy their work, and beasts do no harm. Heaven is his throne, yet he looks to the humble and contrite. Hope lets us plant and build today."
    },
    quote: { ref: "65:25",
      zh: "在我聖山的遍處，這一切都不傷人，不害物",
      en: "They will not hurt nor destroy in all my holy mountain" },
    keyVerses: ["65:17", "65:25", "66:1", "66:2", "66:13"],
    intro: {
      zh: "最後一幅畫面（65:17）。",
      en: "The last picture (65:17)."
    },
    tip: {
      zh: "對照啟示錄 21 章。",
      en: "Compare Revelation 21."
    },
    related: ["death_swallowed_up", "a_shoot_from_jesse", "mountain_of_the_house"]
  }
);
