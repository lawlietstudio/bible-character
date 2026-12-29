// 聖經人物卡 · 詩篇 (Psalms) — book info + cards.
// Verse text comes from data/psalms.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/psalms.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Samuel–Kings, the Gospels, Acts, Hebrews) appear in prose only.
// Flagged rather than decided: who wrote which psalm (the titles name David, Asaph, the sons of Korah, Moses and others);
// how far Psalms 2, 22 and 110 speak directly of the Messiah; and how to read the curses such as 137:9.

window.BOOKS.push({
  id: "psalms",
  zh: "詩篇", en: "Psalms", abbr: { zh: "詩", en: "Ps" },
  chapters: 150,
  order: 19, section: { zh: "詩歌智慧書", en: "Wisdom & Poetry" },
  fan: ["yahweh_is_my_shepherd", "god_our_refuge", "a_lamp_to_my_feet"],
  summary: {
    zh: "詩篇是以色列的詩歌集和禱告書，共一百五十篇，分五卷（1–41、42–72、73–89、90–106、107–150）。標題提到大衛、亞薩、可拉後裔、摩西等人。內容包括讚美、哀歌、感恩、認罪、智慧、君王詩和上行之詩。詩人把喜樂、恐懼、憤怒和疑惑都帶到神面前。第一篇立起兩條道路，最後一篇以「凡有氣息的都要讚美耶和華」作結。新約多次引用詩篇論到基督。",
    en: "Psalms is Israel’s songbook and prayer book: 150 poems in five books (1–41, 42–72, 73–89, 90–106, 107–150). The titles name David, Asaph, the sons of Korah, Moses and others. They praise, lament, give thanks, confess, teach wisdom, celebrate the king and sing on the way up to Jerusalem. Joy, fear, anger and doubt are all brought before God. Psalm 1 sets out two ways; Psalm 150 ends, “Let everything that has breath praise Yah!” The New Testament often quotes them of Christ."
  },
  outline: [
    { zh: "兩條道路", en: "Two ways" },
    { zh: "受膏的君王", en: "The anointed king" },
    { zh: "逃避押沙龍時的信靠", en: "Trust while fleeing Absalom" },
    { zh: "平安入睡", en: "Lying down in peace" },
    { zh: "早晨的禱告", en: "A morning prayer" },
    { zh: "病中流淚", en: "Tears in sickness" },
    { zh: "向公義的審判者申訴", en: "Appeal to the righteous judge" },
    { zh: "人算甚麼", en: "What is man?" },
    { zh: "稱謝神的公義", en: "Thanks for God’s justice" },
    { zh: "為何站得遠", en: "Why do you stand far off?" },
    { zh: "投靠神不飛逃", en: "Taking refuge, not fleeing" },
    { zh: "虛謊與純淨的言語", en: "Empty words and pure words" },
    { zh: "要到幾時呢", en: "How long?" },
    { zh: "愚頑人說沒有神", en: "The fool says there is no God" },
    { zh: "誰能寄居你帳幕", en: "Who may dwell in your tent?" },
    { zh: "好處不在你以外", en: "No good apart from you" },
    { zh: "眼中的瞳人", en: "The apple of your eye" },
    { zh: "大衛得救的凱歌", en: "David’s song of rescue" },
    { zh: "諸天與律法", en: "The skies and the law" },
    { zh: "出戰前的祝福", en: "A blessing before battle" },
    { zh: "王的勝利", en: "The king’s victory" },
    { zh: "為甚麼離棄我", en: "Why have you forsaken me?" },
    { zh: "耶和華是我的牧者", en: "Yahweh is my shepherd" },
    { zh: "榮耀的王進來", en: "The King of glory comes in" },
    { zh: "求指教我道路", en: "Teach me your paths" },
    { zh: "求鑒察我的正直", en: "Vindicate my integrity" },
    { zh: "亮光與拯救", en: "Light and salvation" },
    { zh: "磐石啊，不要緘默", en: "My rock, do not be silent" },
    { zh: "耶和華的聲音", en: "The voice of Yahweh" },
    { zh: "哀哭變為跳舞", en: "Mourning into dancing" },
    { zh: "交託靈魂在你手", en: "Into your hand my spirit" },
    { zh: "蒙赦免的福", en: "The joy of forgiveness" },
    { zh: "向造物主歌唱", en: "Sing to the Creator" },
    { zh: "嘗嘗主恩的滋味", en: "Taste and see" },
    { zh: "求你為我爭辯", en: "Contend for me" },
    { zh: "慈愛上及諸天", en: "Love reaching the heavens" },
    { zh: "不要心懷不平", en: "Do not fret" },
    { zh: "罪的重擔", en: "The weight of sin" },
    { zh: "人生如呼吸", en: "Life is a breath" },
    { zh: "耐性等候", en: "I waited patiently" },
    { zh: "被密友背叛", en: "Betrayed by a close friend" },
    { zh: "如鹿切慕溪水", en: "As the deer pants" },
    { zh: "求發亮光引導", en: "Send out your light" },
    { zh: "為何使我們蒙羞", en: "Why are we shamed?" },
    { zh: "王的婚禮詩", en: "A royal wedding song" },
    { zh: "神是避難所", en: "God our refuge" },
    { zh: "神作全地的王", en: "God, king of all the earth" },
    { zh: "大君王的城", en: "City of the great King" },
    { zh: "財富不能贖命", en: "Wealth cannot ransom a life" },
    { zh: "神要的是感恩", en: "God wants thanksgiving" },
    { zh: "清潔的心", en: "A clean heart" },
    { zh: "如青橄欖樹", en: "Like a green olive tree" },
    { zh: "愚頑人的光景", en: "The way of the fool" },
    { zh: "以你的名救我", en: "Save me by your name" },
    { zh: "重擔卸給耶和華", en: "Cast your burden on Yahweh" },
    { zh: "懼怕時倚靠你", en: "When I am afraid" },
    { zh: "在你翅膀蔭下", en: "In the shadow of your wings" },
    { zh: "不公的審判者", en: "Unjust judges" },
    { zh: "求救脫離仇敵", en: "Deliver me from enemies" },
    { zh: "戰敗後的呼求", en: "After defeat" },
    { zh: "比我更高的磐石", en: "The rock higher than I" },
    { zh: "默默等候神", en: "My soul waits in silence" },
    { zh: "乾旱之地的渴慕", en: "Thirst in a dry land" },
    { zh: "暗中的毒舌", en: "Secret plots" },
    { zh: "恩典為年歲的冠冕", en: "You crown the year" },
    { zh: "全地向神歡呼", en: "Shout to God, all the earth" },
    { zh: "願萬民稱讚你", en: "Let the peoples praise you" },
    { zh: "願神興起", en: "Let God arise" },
    { zh: "深水中的呼救", en: "Sinking in deep waters" },
    { zh: "求速速搭救", en: "Hurry to help me" },
    { zh: "年老時不要丟棄我", en: "Do not cast me off when old" },
    { zh: "公義君王的禱告", en: "Prayer for a just king" },
    { zh: "惡人亨通的困惑", en: "The puzzle of the wicked" },
    { zh: "聖所被毀的哀歌", en: "Lament for the ruined sanctuary" },
    { zh: "神按定期審判", en: "God judges in his time" },
    { zh: "神在猶大被認識", en: "God known in Judah" },
    { zh: "追念神的作為", en: "Remembering God’s deeds" },
    { zh: "向後代傳述", en: "Telling the next generation" },
    { zh: "耶路撒冷荒涼", en: "Jerusalem laid waste" },
    { zh: "求眷顧這葡萄樹", en: "Restore your vine" },
    { zh: "大大張口", en: "Open your mouth wide" },
    { zh: "神審判諸神", en: "God judges the gods" },
    { zh: "列國同謀攻擊", en: "Nations conspire" },
    { zh: "你的居所何等可愛", en: "How lovely your dwelling" },
    { zh: "慈愛和誠實相遇", en: "Love and truth meet" },
    { zh: "困苦人的祈求", en: "A needy man’s prayer" },
    { zh: "生在錫安的人", en: "Born in Zion" },
    { zh: "最黑暗的哀歌", en: "The darkest lament" },
    { zh: "大衛之約", en: "The covenant with David" },
    { zh: "數算自己的日子", en: "Numbering our days" },
    { zh: "至高者的隱密處", en: "The secret place" },
    { zh: "安息日的詩歌", en: "A Sabbath song" },
    { zh: "耶和華作王", en: "Yahweh reigns" },
    { zh: "伸冤的神", en: "The God who avenges" },
    { zh: "不可硬著心", en: "Do not harden your hearts" },
    { zh: "向耶和華唱新歌", en: "Sing a new song" },
    { zh: "公義公平是寶座根基", en: "Righteousness, the throne’s base" },
    { zh: "發聲歡呼", en: "Make a joyful noise" },
    { zh: "他本為聖", en: "He is holy" },
    { zh: "普天下當歡呼", en: "Shout for joy, all lands" },
    { zh: "君王的立志", en: "A king’s resolve" },
    { zh: "困苦人的禱告", en: "Prayer of the afflicted" },
    { zh: "我的心哪，稱頌主", en: "Bless Yahweh, my soul" },
    { zh: "創造的頌歌", en: "Hymn of creation" },
    { zh: "他記念他的約", en: "He remembers his covenant" },
    { zh: "屢次背叛仍蒙憐憫", en: "Rebellion and mercy" },
    { zh: "他們在苦難中哀求", en: "They cried in their trouble" },
    { zh: "我心堅定", en: "My heart is steadfast" },
    { zh: "被誣告者的呼求", en: "Cry of the falsely accused" },
    { zh: "麥基洗德等次的祭司", en: "Priest like Melchizedek" },
    { zh: "敬畏是智慧的開端", en: "The beginning of wisdom" },
    { zh: "敬畏者的福", en: "Blessed is the one who fears" },
    { zh: "高舉卑微的人", en: "He lifts the lowly" },
    { zh: "以色列出埃及", en: "When Israel left Egypt" },
    { zh: "榮耀歸你的名", en: "Glory to your name" },
    { zh: "我愛耶和華", en: "I love Yahweh" },
    { zh: "萬國當讚美", en: "Praise him, all nations" },
    { zh: "匠人所棄的石頭", en: "The rejected stone" },
    { zh: "神話語的字母詩", en: "Acrostic on God’s word" },
    { zh: "謊言中的呼求", en: "Among lying tongues" },
    { zh: "向山舉目", en: "Lifting my eyes to the hills" },
    { zh: "為耶路撒冷求平安", en: "Pray for Jerusalem’s peace" },
    { zh: "仰望主人的手", en: "Eyes on the master’s hand" },
    { zh: "若不是耶和華幫助", en: "Had Yahweh not been with us" },
    { zh: "好像錫安山", en: "Like Mount Zion" },
    { zh: "流淚撒種", en: "Sowing in tears" },
    { zh: "若不是耶和華建造", en: "Unless Yahweh builds" },
    { zh: "敬畏者的家", en: "The blessed household" },
    { zh: "自幼屢遭苦害", en: "Afflicted from youth" },
    { zh: "從深處呼求", en: "Out of the depths" },
    { zh: "斷過奶的孩子", en: "Like a weaned child" },
    { zh: "為大衛記念誓言", en: "David’s vow" },
    { zh: "弟兄和睦同居", en: "Brothers in unity" },
    { zh: "夜間稱頌", en: "A night blessing" },
    { zh: "讚美耶和華的作為", en: "Praise for his works" },
    { zh: "他的慈愛永遠長存", en: "His love endures forever" },
    { zh: "巴比倫的河邊", en: "By the rivers of Babylon" },
    { zh: "一心稱謝", en: "Thanks with a whole heart" },
    { zh: "你鑒察我", en: "You have searched me" },
    { zh: "求脫離強暴人", en: "Rescue from the violent" },
    { zh: "求禁守我的口", en: "Guard my mouth" },
    { zh: "洞中的禱告", en: "Prayer in the cave" },
    { zh: "清晨聽你的慈愛", en: "Your love in the morning" },
    { zh: "爭戰與豐盛的福", en: "Battle and blessing" },
    { zh: "耶和華有恩惠", en: "Yahweh is gracious" },
    { zh: "不要倚靠君王", en: "Do not trust in princes" },
    { zh: "醫好傷心的人", en: "He heals the brokenhearted" },
    { zh: "萬物讚美", en: "All creation praise" },
    { zh: "聖民歡唱", en: "The faithful sing" },
    { zh: "凡有氣息的都要讚美", en: "Let all that breathes praise" }
  ],
  notes: {
    zh: "小提示：詩篇是詩，多用平行句（兩句互相呼應）和比喻，不宜逐字當作命題。標題中的「大衛的詩」可指大衛所寫、為他而寫或歸於他的集子。天主教和部分傳統的篇號與新教相差一篇。第 3、18、51 篇的標題連結大衛生平。詩中有咒詛敵人的話（如 137:9、109 篇），是受害者把復仇交給神的呼喊，不是叫人照做。「細拉」可能是音樂記號。",
    en: "Good to know: the psalms are poetry, full of parallel lines and pictures, not propositions to read flatly. “A psalm of David” may mean by him, for him or from his collection. Catholic and some other numberings differ by one from the Protestant. Titles of Psalms 3, 18 and 51 tie them to David’s life. The curses on enemies (137:9; Ps 109) are victims handing vengeance to God, not instructions. “Selah” is probably a musical mark."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "two_ways", book: "psalms", no: 1, kind: "other", type: "wisdom", rarity: 4,
    zh: "兩條道路", en: "Two Ways",
    tag: { zh: "溪水旁的樹", en: "A Tree by the Stream" },
    role: { zh: "詩篇的大門（詩 1）", en: "The doorway of the Psalter (Ps 1)" },
    ch: [1],
    passages: ["1:1-6"],
    moves: [
      { zh: "晝夜思想", en: "Day and Night", ref: "1:2",
        dzh: "惟喜愛耶和華的律法，晝夜思想",
        den: "his delight is in Yahweh’s law. On his law he meditates day and night." },
      { zh: "按時結果", en: "Fruit in Season", ref: "1:3",
        dzh: "他要像一棵樹栽在溪水旁，按時候結果子",
        den: "He will be like a tree planted by the streams of water, that produces its fruit in its season" }
    ],
    traits: [
      { k: "strength", zh: "紮根在神的話裡", en: "Rooted in God’s word" },
      { k: "identity", zh: "以「有福」開始整本詩篇", en: "Opens the whole book with “blessed”" }
    ],
    lesson: {
      zh: "第一篇像詩集的前言：有福的人不跟從惡人的計謀、不停留在罪人的路上、不坐在譏笑者中間，而是喜愛耶和華的教導，日夜默想。他像溪邊的樹，有根、有果、不枯乾；惡人卻像糠秕被風吹散。「順利」不是凡事稱心，而是生命有根基。詩篇邀請你先問：我扎根在哪裡？",
      en: "Psalm 1 is the preface: the blessed person does not follow wicked counsel, linger on sinners’ paths or sit among mockers, but delights in Yahweh’s teaching and ponders it day and night. They are like a tree by streams, rooted and fruitful, while the wicked are chaff. Prospering is not getting everything one wants but having roots. The Psalter first asks: where are you planted?"
    },
    quote: { ref: "1:3",
      zh: "他要像一棵樹栽在溪水旁",
      en: "He will be like a tree planted by the streams of water" },
    keyVerses: ["1:1", "1:2", "1:3", "1:4", "1:6"],
    intro: {
      zh: "兩種人，兩條路，兩種結局（1:6）。",
      en: "Two kinds of people, two roads, two ends (1:6)."
    },
    tip: {
      zh: "把 1:3 和耶利米書 17:7-8 對讀。",
      en: "Read 1:3 beside Jeremiah 17:7–8."
    },
    related: ["a_lamp_to_my_feet", "the_anointed_king"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "the_anointed_king", book: "psalms", no: 2, kind: "heavenly", type: "power", rarity: 4,
    zh: "受膏君王", en: "The Anointed King",
    tag: { zh: "你是我的兒子", en: "You Are My Son" },
    role: { zh: "列國反抗，神立自己的王（詩 2）", en: "The nations rebel; God installs his king (Ps 2)" },
    ch: [2],
    passages: ["2:1-12"],
    moves: [
      { zh: "列國爭鬧", en: "The Nations Rage", ref: "2:1",
        dzh: "外邦為甚麼爭鬧？",
        den: "Why do the nations rage, and the peoples plot a vain thing?" },
      { zh: "神的宣告", en: "The Decree", ref: "2:7",
        dzh: "你是我的兒子，我今日生你。",
        den: "You are my son. Today I have become your father." }
    ],
    traits: [
      { k: "identity", zh: "君王詩；新約多次引用論耶穌", en: "A royal psalm, often quoted of Jesus" },
      { k: "strength", zh: "投靠祂的人有福", en: "Blessed are those who take refuge in him" }
    ],
    lesson: {
      zh: "君王們聯合起來反抗耶和華和祂的受膏者，神卻發笑：我已立我的君在錫安。詩人宣告「你是我的兒子」。原來可能用於大衛王朝君王的加冕；新約（徒 4、13；來 1）把它用在耶穌身上。結尾不是恐嚇了事：凡投靠祂的都是有福的。面對世界的喧囂，不必驚惶。",
      en: "Kings join against Yahweh and his anointed, and God laughs: I have set my king on Zion. The decree follows: you are my son. It may have crowned a Davidic king; the New Testament (Acts 4, 13; Heb 1) applies it to Jesus. It ends not in threat alone: blessed are all who take refuge in him. Amid the world’s noise there is no need to panic."
    },
    quote: { ref: "2:12",
      zh: "凡投靠他的，都是有福的",
      en: "Blessed are all those who take refuge in him." },
    keyVerses: ["2:1", "2:4", "2:6", "2:7", "2:12"],
    intro: {
      zh: "列國喧嚷，天上有王（2:4）。",
      en: "Nations clamour; a king reigns above (2:4)."
    },
    tip: {
      zh: "與詩 110 同讀。",
      en: "Read with Psalm 110."
    },
    related: ["two_ways", "priest_forever"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "what_is_man", book: "psalms", no: 3, kind: "other", type: "heaven", rarity: 4,
    zh: "人算甚麼", en: "What Is Man?",
    tag: { zh: "榮耀尊貴為冠冕", en: "Crowned with Glory" },
    role: { zh: "仰望星空的驚歎（詩 8）", en: "Wonder under the night sky (Ps 8)" },
    ch: [8],
    passages: ["8:1-9"],
    moves: [
      { zh: "仰觀星月", en: "Looking Up", ref: "8:3",
        dzh: "我觀看你指頭所造的天，並你所陳設的月亮星宿",
        den: "When I consider your heavens, the work of your fingers, the moon and the stars" },
      { zh: "得蒙眷顧", en: "Cared For", ref: "8:4",
        dzh: "人算甚麼，你竟顧念他？",
        den: "what is man, that you think of him?" }
    ],
    traits: [
      { k: "identity", zh: "人雖渺小，卻受託管理受造界（8:6）", en: "Small, yet given charge of creation (8:6)" },
      { k: "strength", zh: "首尾呼應：你的名在全地何其美", en: "Frames with “how majestic is your name”" }
    ],
    lesson: {
      zh: "詩人看星空，覺得人多麼微小；轉念一想，神竟顧念人，賜他榮耀尊貴，叫他管理飛鳥和魚。渺小與尊貴同時成立，既不驕傲，也不自卑。尊貴帶來責任：管理不是掠奪。希伯來書 2 章把這詩用在耶穌身上。今晚抬頭看看天空吧。",
      en: "Looking at the night sky the poet feels how small people are, then marvels that God thinks of them, crowns them with glory and gives them charge of birds and fish. Smallness and dignity hold together, neither pride nor self-contempt. Dignity brings responsibility: dominion is not plunder. Hebrews 2 applies the psalm to Jesus. Look up tonight."
    },
    quote: { ref: "8:4",
      zh: "世人算甚麼，你竟眷顧他",
      en: "What is the son of man, that you care for him?" },
    keyVerses: ["8:1", "8:3", "8:4", "8:5", "8:9"],
    intro: {
      zh: "最小的人，最大的尊榮（8:5）。",
      en: "Small yet crowned (8:5)."
    },
    tip: {
      zh: "對照創世記 1:26-28。",
      en: "Compare Genesis 1:26–28."
    },
    related: ["the_heavens_declare", "you_have_searched_me"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "the_heavens_declare", book: "psalms", no: 4, kind: "other", type: "heaven", rarity: 4,
    zh: "諸天述說", en: "The Heavens Declare",
    tag: { zh: "無言無語的宣講", en: "A Speech Without Words" },
    role: { zh: "兩本書：天空與律法（詩 19）", en: "Two books: sky and law (Ps 19)" },
    ch: [19],
    passages: ["19:1-14"],
    moves: [
      { zh: "諸天傳揚", en: "The Skies Speak", ref: "19:1",
        dzh: "諸天述說神的榮耀；穹蒼傳揚他的手段。",
        den: "The heavens declare the glory of God. The expanse shows his handiwork." },
      { zh: "律法甦醒人心", en: "The Law Restores", ref: "19:7",
        dzh: "耶和華的律法全備，能甦醒人心",
        den: "Yahweh’s law is perfect, restoring the soul." }
    ],
    traits: [
      { k: "strength", zh: "從宇宙轉到內心", en: "Moves from the cosmos to the heart" },
      { k: "identity", zh: "以求潔淨和蒙悅納作結", en: "Ends asking to be cleansed and accepted" }
    ],
    lesson: {
      zh: "詩分三段：天空無聲地宣告神的榮耀；律法清楚地光照人心；詩人最後求神赦免自己「隱而未現的過錯」。敬拜的路徑是：看見、聽見、省察。C.S. 路易斯稱它是詩篇中最美的詩之一。結尾的禱告常用作講道或默想前的祈禱。",
      en: "In three movements the sky silently declares God’s glory, the law clearly lights the heart, and the poet asks to be forgiven even hidden faults: see, hear, examine. C. S. Lewis called it one of the greatest of the psalms. Its closing line is often prayed before preaching or meditation."
    },
    quote: { ref: "19:14",
      zh: "願我口中的言語、心裡的意念在你面前蒙悅納",
      en: "Let the words of my mouth and the meditation of my heart be acceptable in your sight" },
    keyVerses: ["19:1", "19:7", "19:10", "19:12", "19:14"],
    intro: {
      zh: "天空和聖經一同說話（19:1、7）。",
      en: "Sky and Scripture speak together (19:1, 7)."
    },
    tip: {
      zh: "羅馬書 10:18 引用 19:4。",
      en: "Romans 10:18 quotes 19:4."
    },
    related: ["what_is_man", "creation_hymn", "a_lamp_to_my_feet"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "why_have_you_forsaken_me", book: "psalms", no: 5, kind: "other", type: "vision", rarity: 5,
    zh: "為甚麼離棄我", en: "Why Have You Forsaken Me?",
    tag: { zh: "從哀哭到列國敬拜", en: "From Cry to World Praise" },
    role: { zh: "耶穌在十架上引用的哀歌（詩 22）", en: "The lament Jesus quoted on the cross (Ps 22)" },
    ch: [22],
    passages: ["22:1-31"],
    moves: [
      { zh: "被離棄的呼喊", en: "Forsaken", ref: "22:1",
        dzh: "我的神，我的神！為甚麼離棄我？",
        den: "My God, my God, why have you forsaken me?" },
      { zh: "分衣拈鬮", en: "Lots for Clothing", ref: "22:18",
        dzh: "他們分我的外衣，為我的裡衣拈鬮。",
        den: "They divide my garments among them. They cast lots for my clothing." }
    ],
    traits: [
      { k: "strength", zh: "絕望中仍稱「我的神」", en: "Still says “my God” in despair" },
      { k: "identity", zh: "福音書多次引用（太 27；約 19）", en: "Quoted often in the Gospels (Matt 27; John 19)" }
    ],
    lesson: {
      zh: "詩以被離棄的呼喊開始，描寫受嘲笑、被圍攻、手腳被扎、衣服被分。第 22 節起忽然轉為讚美，地的四極都要歸向耶和華。耶穌在十架上引第一句；基督徒認為整篇預表祂的受難。即使你不確定是誰的聲音，它教你：痛苦可以照實向神說，而哀歌可以走向盼望。",
      en: "It opens with a cry of abandonment and describes mockery, encircling enemies, pierced hands and feet and divided clothes. From verse 22 it turns to praise as the ends of the earth turn to Yahweh. Jesus cried its first line on the cross, and Christians see his passion throughout. Whoever’s voice it is, it teaches that pain can be told to God honestly and lament can move toward hope."
    },
    quote: { ref: "22:27",
      zh: "地的四極都要想念耶和華",
      en: "All the ends of the earth shall remember and turn to Yahweh." },
    keyVerses: ["22:1", "22:16", "22:18", "22:22", "22:27"],
    intro: {
      zh: "十字架前一千年的哀歌（22:1）。",
      en: "A lament long before the cross (22:1)."
    },
    tip: {
      zh: "讀完全篇，別停在第一節。",
      en: "Read to the end; do not stop at verse 1."
    },
    related: ["yahweh_is_my_shepherd", "the_stone_the_builders_rejected"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "yahweh_is_my_shepherd", book: "psalms", no: 6, kind: "other", type: "love", rarity: 6,
    zh: "耶和華是我的牧者", en: "The Lord Is My Shepherd",
    tag: { zh: "死蔭幽谷中與我同在", en: "With Me in the Valley" },
    role: { zh: "最廣為人知的詩篇（詩 23）", en: "The best-loved psalm of all (Ps 23)" },
    ch: [23],
    passages: ["23:1-6"],
    moves: [
      { zh: "青草溪水", en: "Green Pastures", ref: "23:2",
        dzh: "他使我躺臥在青草地上，領我在可安歇的水邊。",
        den: "He makes me lie down in green pastures. He leads me beside still waters." },
      { zh: "幽谷同行", en: "Through the Valley", ref: "23:4",
        dzh: "我雖然行過死蔭的幽谷，也不怕遭害，因為你與我同在",
        den: "Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me." }
    ],
    traits: [
      { k: "strength", zh: "從「他」轉為「你」：最黑暗處最親近", en: "Shifts from “he” to “you” in the dark" },
      { k: "identity", zh: "牧者與主人兩幅圖畫", en: "Shepherd and host, two pictures" }
    ],
    lesson: {
      zh: "只有六節：耶和華像牧人供應、引導、保護；又像主人擺設筵席。最黑暗的一節裡，詩人不再說「他」，改口對神說「你與我同在」。詩沒有應許沒有幽谷，而是在幽谷中有同伴。約翰福音 10 章裡耶穌自稱好牧人。很多人在病床和墓前背誦它。",
      en: "In six verses Yahweh is shepherd who provides, leads and protects, then host who spreads a table. At the darkest point the poet stops saying “he” and says to God, “you are with me.” No promise of no valley, only company in it. In John 10 Jesus calls himself the good shepherd. Many say it at sickbeds and gravesides."
    },
    quote: { ref: "23:1",
      zh: "耶和華是我的牧者，我必不致缺乏",
      en: "Yahweh is my shepherd: I shall lack nothing." },
    keyVerses: ["23:1", "23:2", "23:4", "23:5", "23:6"],
    intro: {
      zh: "「耶和華是我的牧者。」（23:1）",
      en: "“Yahweh is my shepherd” (23:1)."
    },
    tip: {
      zh: "試著背下全篇，只有六節。",
      en: "Try learning all six verses by heart."
    },
    related: ["why_have_you_forsaken_me", "shadow_of_the_almighty", "i_lift_up_my_eyes"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "lift_up_your_heads", book: "psalms", no: 7, kind: "other", type: "power", rarity: 3,
    zh: "榮耀的王", en: "The King of Glory",
    tag: { zh: "眾城門抬起頭", en: "Lift Up, O Gates" },
    role: { zh: "迎接神進入聖所的詩歌（詩 24）", en: "A song welcoming God into the holy place (Ps 24)" },
    ch: [24],
    passages: ["24:1-10"],
    moves: [
      { zh: "萬物屬祂", en: "All Is His", ref: "24:1",
        dzh: "地和其中所充滿的，世界和住在其間的，都屬耶和華。",
        den: "The earth is Yahweh’s, with its fullness; the world, and those who dwell therein." },
      { zh: "城門抬頭", en: "Open the Gates", ref: "24:7",
        dzh: "眾城門哪，你們要抬起頭來！",
        den: "Lift up your heads, you gates!" }
    ],
    traits: [
      { k: "strength", zh: "一問一答的禮拜對唱", en: "Sung as question and answer" },
      { k: "identity", zh: "問誰能登耶和華的山：手潔心清的人", en: "Who may ascend? Clean hands, pure heart" }
    ],
    lesson: {
      zh: "先宣告全地屬神，再問誰能到祂面前（手潔心清），最後城門被喚醒迎接榮耀的王。可能用於約櫃進城的禮儀。敬拜不只是歌聲，也問我們的手和心。基督教傳統在升天節常唱它。",
      en: "It declares that the earth is God’s, asks who may come before him (clean hands, pure heart) and finally calls the gates to open for the King of glory, perhaps sung as the ark entered the city. Worship is not only song; it asks about hands and hearts. Christian tradition often sings it at Ascension."
    },
    quote: { ref: "24:10",
      zh: "他是榮耀的王",
      en: "Yahweh of Armies is the King of glory!" },
    keyVerses: ["24:1", "24:3", "24:4", "24:7", "24:10"],
    intro: {
      zh: "門打開，王進來（24:7）。",
      en: "The gates open and the King enters (24:7)."
    },
    tip: {
      zh: "撒母耳記下 6 章：約櫃進耶路撒冷。",
      en: "See 2 Samuel 6, the ark comes to Jerusalem."
    },
    related: ["one_day_in_your_courts", "shout_for_joy_all_lands"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "my_light_and_salvation", book: "psalms", no: 8, kind: "other", type: "faith", rarity: 3,
    zh: "亮光與拯救", en: "My Light and Salvation",
    tag: { zh: "我還怕誰呢", en: "Whom Shall I Fear?" },
    role: { zh: "危機中的信心與渴望（詩 27）", en: "Courage and longing in danger (Ps 27)" },
    ch: [27],
    passages: ["27:1-14"],
    moves: [
      { zh: "只求一事", en: "One Thing", ref: "27:4",
        dzh: "有一件事，我曾求耶和華，我仍要尋求",
        den: "One thing I have asked of Yahweh, that I will seek after" },
      { zh: "壯膽等候", en: "Wait and Be Strong", ref: "27:14",
        dzh: "要等候耶和華！當壯膽，堅固你的心！",
        den: "Wait for Yahweh. Be strong, and let your heart take courage." }
    ],
    traits: [
      { k: "strength", zh: "以「不怕」開始，也誠實地呼求", en: "Begins fearless yet pleads honestly" },
      { k: "identity", zh: "「一件事」顯出最深的渴望", en: "“One thing” shows the deepest desire" }
    ],
    lesson: {
      zh: "詩人面對敵軍也不怕，因耶和華是亮光；可是下半篇又求神不要掩面。信心不是從不搖動，而是在害怕時把眼目放在神身上。最深的願望不是敵人消失，而是住在神面前。最後一節像對自己說話：等候！",
      en: "Facing an army the poet will not fear, for Yahweh is light; yet in the second half he begs God not to hide his face. Faith is not never wavering but looking to God while afraid. His deepest wish is not the enemy gone but living in God’s presence. The last verse is self-talk: wait!"
    },
    quote: { ref: "27:1",
      zh: "耶和華是我的亮光，是我的拯救",
      en: "Yahweh is my light and my salvation." },
    keyVerses: ["27:1", "27:4", "27:9", "27:14"],
    intro: {
      zh: "黑暗裡點一盞燈（27:1）。",
      en: "A lamp lit in the dark (27:1)."
    },
    tip: {
      zh: "寫下你的「一件事」。",
      en: "Name your own “one thing”."
    },
    related: ["god_our_refuge", "one_day_in_your_courts"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "sins_forgiven_and_covered", book: "psalms", no: 9, kind: "other", type: "love", rarity: 3,
    zh: "蒙赦免的福", en: "The Joy of Forgiveness",
    tag: { zh: "不再隱瞞", en: "No More Hiding" },
    role: { zh: "認罪得釋放的詩（詩 32）", en: "A song of release through confession (Ps 32)" },
    ch: [32],
    passages: ["32:1-11"],
    moves: [
      { zh: "坦承過犯", en: "Owning Up", ref: "32:5",
        dzh: "我向你陳明我的罪，不隱瞞我的惡。",
        den: "I acknowledged my sin to you. I didn’t hide my iniquity." },
      { zh: "指示道路", en: "Guided Onward", ref: "32:8",
        dzh: "我要教導你，指示你當行的路",
        den: "I will instruct you and teach you in the way which you shall go." }
    ],
    traits: [
      { k: "strength", zh: "從沉默的壓力到歡呼", en: "From silent pressure to shouts of joy" },
      { k: "identity", zh: "保羅在羅馬書 4 章引用", en: "Paul quotes it in Romans 4" }
    ],
    lesson: {
      zh: "大衛說閉口不認罪時，骨頭枯乾；一承認，就得赦免。隱藏使人疲累，坦白帶來自由。神不只赦免，也願意教導你走前路。如果有放不下的事，向神、也向可信的人說出來。",
      en: "While he kept silent, David says, his bones wasted; the moment he confessed he was forgiven. Hiding wears us out; openness frees. God does not only forgive but offers to teach the road ahead. If something weighs on you, tell God and someone you trust."
    },
    quote: { ref: "32:1",
      zh: "得赦免其過、遮蓋其罪的，這人是有福的",
      en: "Blessed is he whose disobedience is forgiven, whose sin is covered." },
    keyVerses: ["32:1", "32:3", "32:5", "32:8", "32:11"],
    intro: {
      zh: "有福的不是從未犯錯的人（32:1）。",
      en: "Blessed is not the faultless but the forgiven (32:1)."
    },
    tip: {
      zh: "與詩 51 一起讀。",
      en: "Read alongside Psalm 51."
    },
    related: ["create_in_me_a_clean_heart", "out_of_the_depths"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "do_not_fret", book: "psalms", no: 10, kind: "other", type: "wisdom", rarity: 3,
    zh: "不要心懷不平", en: "Do Not Fret",
    tag: { zh: "默然等候", en: "Wait Quietly" },
    role: { zh: "寫給看見惡人亨通的人（詩 37）", en: "For those who watch the wicked thrive (Ps 37)" },
    ch: [37],
    passages: ["37:1-11"],
    moves: [
      { zh: "行善倚靠", en: "Trust and Do Good", ref: "37:3",
        dzh: "你當倚靠耶和華而行善",
        den: "Trust in Yahweh, and do good." },
      { zh: "交託道路", en: "Commit Your Way", ref: "37:5",
        dzh: "當將你的事交託耶和華，並倚靠他，他就必成全。",
        den: "Commit your way to Yahweh. Trust also in him, and he will do this" }
    ],
    traits: [
      { k: "strength", zh: "把焦慮換成行善", en: "Swaps anxiety for doing good" },
      { k: "identity", zh: "字母詩；「溫柔的人承受地土」", en: "An acrostic; the meek inherit the land" }
    ],
    lesson: {
      zh: "詩人多次說「不要心懷不平」。憤憤不平會耗盡人；他建議倚靠神、行善、默然等候。這不是叫人忽視不公，而是不讓惡人決定你的心情和方向。耶穌說「溫柔的人有福了」引自 37:11。",
      en: "Three times it says, do not fret. Resentment eats us up; the psalm advises trusting, doing good and waiting quietly. It does not say ignore injustice but do not let the wicked set your mood and direction. Jesus’ “blessed are the meek” echoes 37:11."
    },
    quote: { ref: "37:4",
      zh: "又要以耶和華為樂",
      en: "Also delight yourself in Yahweh" },
    keyVerses: ["37:1", "37:3", "37:4", "37:5", "37:11"],
    intro: {
      zh: "別急著羨慕，也別急著動怒（37:1）。",
      en: "Do not envy and do not rage (37:1)."
    },
    tip: {
      zh: "與詩 73 對讀。",
      en: "Set beside Psalm 73."
    },
    related: ["until_i_entered_the_sanctuary", "two_ways"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "as_the_deer_pants", book: "psalms", no: 11, kind: "other", type: "love", rarity: 4,
    zh: "如鹿切慕溪水", en: "As the Deer",
    tag: { zh: "我的心哪，你為何憂悶", en: "Why So Downcast?" },
    role: { zh: "流亡中思念神的可拉後裔詩（詩 42–43）", en: "A Korahite longing from exile (Ps 42–43)" },
    ch: [42, 43],
    passages: ["42:1-11", "43:1-5"],
    moves: [
      { zh: "渴想永生神", en: "Thirst for God", ref: "42:1",
        dzh: "神啊，我的心切慕你，如鹿切慕溪水。",
        den: "As the deer pants for the water brooks, so my soul pants after you, God." },
      { zh: "對自己說話", en: "Speaking to the Soul", ref: "42:11",
        dzh: "我的心哪，你為何憂悶？",
        den: "Why are you in despair, my soul?" }
    ],
    traits: [
      { k: "strength", zh: "正視低落情緒，又勸自己盼望", en: "Faces low mood and coaches itself to hope" },
      { k: "identity", zh: "兩篇共用同一副歌，原可能是一篇", en: "A shared refrain; perhaps once one psalm" }
    ],
    lesson: {
      zh: "詩人離聖殿很遠，晝夜流淚，回想昔日同眾人朝拜。他不壓抑，也不任由情緒做主，而是反問自己的心：為何憂悶？要仰望神。三次重複的副歌像呼吸一樣。憂鬱若持續影響生活，也應尋求幫助。",
      en: "Far from the temple the poet weeps day and night and remembers the festal crowd. He neither suppresses nor surrenders to his feelings but questions his own soul: why downcast? Hope in God. The refrain returns like breathing. Where low mood persists and disrupts life, seek help too."
    },
    quote: { ref: "42:2",
      zh: "我的心渴想神，就是永生神",
      en: "My soul thirsts for God, for the living God." },
    keyVerses: ["42:1", "42:2", "42:5", "42:11", "43:3"],
    intro: {
      zh: "像口渴的鹿（42:1）。",
      en: "Like a thirsty deer (42:1)."
    },
    tip: {
      zh: "下次心情低落時，試試問自己 42:11。",
      en: "When low, ask yourself 42:11."
    },
    related: ["one_day_in_your_courts", "out_of_the_depths", "by_the_rivers_of_babylon"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "god_our_refuge", book: "psalms", no: 12, kind: "other", type: "power", rarity: 5,
    zh: "神是我們的避難所", en: "God Is Our Refuge",
    tag: { zh: "要休息，要知道我是神", en: "Be Still and Know" },
    role: { zh: "地震山搖時的詩歌（詩 46）", en: "A song for when the mountains shake (Ps 46)" },
    ch: [46],
    passages: ["46:1-11"],
    moves: [
      { zh: "患難中的幫助", en: "Present Help", ref: "46:1",
        dzh: "神是我們的避難所，是我們的力量",
        den: "God is our refuge and strength, a very present help in trouble." },
      { zh: "停下認識祂", en: "Be Still", ref: "46:10",
        dzh: "你們要休息，要知道我是神！",
        den: "Be still, and know that I am God." }
    ],
    traits: [
      { k: "strength", zh: "山搖地動也不懼怕", en: "Unafraid though mountains fall" },
      { k: "identity", zh: "馬丁路德《堅固保障》的靈感", en: "Inspired Luther’s “A Mighty Fortress”" }
    ],
    lesson: {
      zh: "即使地變山崩、列國喧嚷，神與祂的城同在。「休息」原意也是「住手」：停止爭戰和掙扎，認出祂才是神。這不是消極，而是不必自己扛起世界。災難和新聞讓人心亂時，讀這篇。",
      en: "Though the earth changes, mountains crumble and nations roar, God is with his city. “Be still” also means “cease”: stop striving and know he is God. Not passivity, but not having to carry the world alone. Read it when disasters and headlines unsettle you."
    },
    quote: { ref: "46:10",
      zh: "要知道我是神",
      en: "know that I am God" },
    keyVerses: ["46:1", "46:2", "46:4", "46:7", "46:10"],
    intro: {
      zh: "風浪中的安靜（46:10）。",
      en: "Stillness in the storm (46:10)."
    },
    tip: {
      zh: "停一分鐘，只念 46:10。",
      en: "Take one minute and repeat 46:10."
    },
    related: ["shadow_of_the_almighty", "my_light_and_salvation", "they_cried_in_their_trouble"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "create_in_me_a_clean_heart", book: "psalms", no: 13, kind: "other", type: "faith", rarity: 5,
    zh: "清潔的心", en: "A Clean Heart",
    tag: { zh: "求你按慈愛憐恤我", en: "Have Mercy on Me" },
    role: { zh: "大衛犯罪後的悔罪詩（詩 51）", en: "David’s prayer after his great sin (Ps 51)" },
    ch: [51],
    passages: ["51:1-19"],
    moves: [
      { zh: "直認不諱", en: "I Know My Sin", ref: "51:3",
        dzh: "因為，我知道我的過犯；我的罪常在我面前。",
        den: "For I know my transgressions. My sin is constantly before me." },
      { zh: "求造新心", en: "Create in Me", ref: "51:10",
        dzh: "神啊，求你為我造清潔的心",
        den: "Create in me a clean heart, O God." }
    ],
    traits: [
      { k: "strength", zh: "不找藉口，只倚靠慈愛", en: "No excuses, only mercy" },
      { k: "weakness", zh: "背景是姦淫和殺人（撒下 11–12）", en: "Behind it: adultery and murder (2 Sam 11–12)" }
    ],
    lesson: {
      zh: "大衛被先知拿單指出罪後寫成。他不只求赦免，更求神改變心：造清潔的心、恢復救恩之樂。神要的不是祭物表演，而是憂傷痛悔的心。要記得：認罪不抹掉對受害者的傷害，拿單事件的後果仍在。",
      en: "Written after the prophet Nathan exposed David. He asks not only pardon but a changed heart: create a clean heart, restore the joy of salvation. God wants not a show of sacrifice but a broken and contrite heart. Remember that confession does not erase harm done to victims; the consequences in Samuel remain."
    },
    quote: { ref: "51:17",
      zh: "神啊，憂傷痛悔的心，你必不輕看",
      en: "A broken and contrite heart, O God, you will not despise." },
    keyVerses: ["51:1", "51:3", "51:10", "51:12", "51:17"],
    intro: {
      zh: "一個君王跪下（51:1）。",
      en: "A king on his knees (51:1)."
    },
    tip: {
      zh: "撒母耳記下 12 章讀拿單的比喻。",
      en: "Read Nathan’s parable in 2 Samuel 12."
    },
    related: ["sins_forgiven_and_covered", "out_of_the_depths", "bless_yahweh_my_soul"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "until_i_entered_the_sanctuary", book: "psalms", no: 14, kind: "other", type: "wisdom", rarity: 4,
    zh: "直到進入聖所", en: "Until I Entered the Sanctuary",
    tag: { zh: "我的腳幾乎失閃", en: "My Feet Nearly Slipped" },
    role: { zh: "亞薩對惡人亨通的掙扎（詩 73）", en: "Asaph wrestles with the prosperity of the wicked (Ps 73)" },
    ch: [73],
    passages: ["73:1-28"],
    moves: [
      { zh: "心懷不平", en: "Envy Confessed", ref: "73:3",
        dzh: "我見惡人和狂傲人享平安就心懷不平。",
        den: "I was envious of the arrogant, when I saw the prosperity of the wicked." },
      { zh: "轉念", en: "The Turning", ref: "73:17",
        dzh: "等我進了神的聖所，思想他們的結局。",
        den: "Until I entered God’s sanctuary, and considered their latter end." }
    ],
    traits: [
      { k: "strength", zh: "誠實承認嫉妒和懷疑", en: "Honest about envy and doubt" },
      { k: "identity", zh: "詩篇第三卷的開篇", en: "Opens the third book of Psalms" }
    ],
    lesson: {
      zh: "詩人看惡人健壯富足，覺得自己持守清白是徒然。轉捩點是進聖所，看見整幅圖畫：惡人的結局如夢，而自己有神。最後他說：除你以外，在天上我有誰呢。改變的不是處境，是眼界。",
      en: "Seeing the wicked healthy and rich, the poet thought keeping clean was pointless. The turning point is the sanctuary, where he sees the whole picture: their end is like a dream, and he has God: “Whom do I have in heaven?” His situation does not change; his sight does."
    },
    quote: { ref: "73:26",
      zh: "但神是我心裡的力量",
      en: "God is the strength of my heart" },
    keyVerses: ["73:2", "73:3", "73:17", "73:25", "73:28"],
    intro: {
      zh: "從嫉妒到滿足（73:25）。",
      en: "From envy to contentment (73:25)."
    },
    tip: {
      zh: "約伯記也問同樣的問題。",
      en: "Job asks the same question."
    },
    related: ["do_not_fret", "teach_us_to_number_our_days"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "one_day_in_your_courts", book: "psalms", no: 15, kind: "other", type: "love", rarity: 3,
    zh: "院宇一日", en: "A Day in Your Courts",
    tag: { zh: "寧可看門", en: "Rather a Doorkeeper" },
    role: { zh: "朝聖者對聖殿的思念（詩 84）", en: "A pilgrim’s love for the temple (Ps 84)" },
    ch: [84],
    passages: ["84:1-12"],
    moves: [
      { zh: "何等可愛", en: "How Lovely", ref: "84:1",
        dzh: "萬軍之耶和華啊，你的居所何等可愛！",
        den: "How lovely are your dwellings, Yahweh of Armies!" },
      { zh: "勝過千日", en: "Better than a Thousand", ref: "84:10",
        dzh: "在你的院宇住一日，勝似在別處住千日",
        den: "For a day in your courts is better than a thousand." }
    ],
    traits: [
      { k: "strength", zh: "羨慕連麻雀燕子都有的親近", en: "Envies even the sparrows their nearness" },
      { k: "identity", zh: "可拉後裔原是守門人（代上 26）", en: "The Korahites were gatekeepers (1 Chr 26)" }
    ],
    lesson: {
      zh: "詩人羨慕麻雀在祭壇邊築巢。「寧可在神殿中看門」：卑微的位置在神面前，勝過尊貴的位置在惡中。快樂不在地位高低，而在與誰同在。",
      en: "The poet envies sparrows nesting by the altars. “I would rather be a doorkeeper”: a lowly place near God beats a fine one among the wicked. Happiness lies not in rank but in whose company one keeps."
    },
    quote: { ref: "84:10",
      zh: "寧可在我神殿中看門",
      en: "I would rather be a doorkeeper in the house of my God" },
    keyVerses: ["84:1", "84:3", "84:4", "84:10", "84:11"],
    intro: {
      zh: "朝聖路上的歌（84:5）。",
      en: "A song on the pilgrim road (84:5)."
    },
    tip: {
      zh: "想想哪個地方讓你感到「在家」。",
      en: "Where do you feel at home with God?"
    },
    related: ["as_the_deer_pants", "lift_up_your_heads", "i_lift_up_my_eyes"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "teach_us_to_number_our_days", book: "psalms", no: 16, kind: "other", type: "wisdom", rarity: 4,
    zh: "數算日子", en: "Number Our Days",
    tag: { zh: "千年如一日", en: "A Thousand Years as a Day" },
    role: { zh: "標題歸於摩西的禱告（詩 90）", en: "A prayer titled as Moses’ (Ps 90)" },
    ch: [90],
    passages: ["90:1-17"],
    moves: [
      { zh: "千年如昨", en: "Yesterday", ref: "90:4",
        dzh: "在你看來，千年如已過的昨日",
        den: "For a thousand years in your sight are just like yesterday when it is past" },
      { zh: "求智慧的心", en: "A Wise Heart", ref: "90:12",
        dzh: "求你指教我們怎樣數算自己的日子",
        den: "teach us to count our days, that we may gain a heart of wisdom." }
    ],
    traits: [
      { k: "strength", zh: "坦然面對生命短暫", en: "Faces mortality squarely" },
      { k: "identity", zh: "唯一標題歸於摩西的詩篇", en: "The only psalm titled as Moses’" }
    ],
    lesson: {
      zh: "神從亙古到永遠，人卻如草早發晚枯。這不叫人悲觀，而是叫人珍惜：數算日子，得智慧的心。結尾求神使手中的工堅立。死亡意識讓我們分辨輕重。",
      en: "God is from everlasting; people are like grass that sprouts at dawn and withers at dusk. Not gloom but care: count the days and gain a wise heart. It ends asking God to establish the work of our hands. Remembering death sorts what matters."
    },
    quote: { ref: "90:12",
      zh: "好叫我們得著智慧的心",
      en: "that we may gain a heart of wisdom" },
    keyVerses: ["90:1", "90:2", "90:4", "90:12", "90:17"],
    intro: {
      zh: "永恆面前的短暫人生（90:2）。",
      en: "A brief life before eternity (90:2)."
    },
    tip: {
      zh: "彼得後書 3:8 引用 90:4。",
      en: "2 Peter 3:8 echoes 90:4."
    },
    related: ["until_i_entered_the_sanctuary", "shadow_of_the_almighty"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "shadow_of_the_almighty", book: "psalms", no: 17, kind: "other", type: "faith", rarity: 4,
    zh: "全能者的蔭下", en: "Shadow of the Almighty",
    tag: { zh: "翅膀底下", en: "Under His Wings" },
    role: { zh: "危險中的信靠詩（詩 91）", en: "A psalm of trust in danger (Ps 91)" },
    ch: [91],
    passages: ["91:1-16"],
    moves: [
      { zh: "投靠隱密處", en: "The Secret Place", ref: "91:1",
        dzh: "住在至高者隱密處的，必住在全能者的蔭下。",
        den: "He who dwells in the secret place of the Most High will rest in the shadow of the Almighty." },
      { zh: "翅膀遮蓋", en: "Under His Wings", ref: "91:4",
        dzh: "你要投靠在他的翅膀底下",
        den: "Under his wings you will take refuge." }
    ],
    traits: [
      { k: "strength", zh: "用母鳥護雛形容神的保護", en: "God sheltering like a mother bird" },
      { k: "identity", zh: "魔鬼在試探中引用 91:11（太 4）", en: "The devil quotes 91:11 (Matt 4)" }
    ],
    lesson: {
      zh: "詩中保護的應許非常寬闊；耶穌受試探時，魔鬼引它叫祂跳下，耶穌說不可試探主。所以它不是要人冒險的保證，也不是說信的人必無災病。重點在住在祂裡面：患難中祂同在。",
      en: "Its promises are sweeping; in the temptation the devil quoted it to make Jesus leap, and Jesus answered: do not test the Lord. So it is no licence for recklessness, nor a guarantee that believers never fall ill. The heart of it is dwelling with him, who is with us in trouble."
    },
    quote: { ref: "91:2",
      zh: "他是我的避難所，是我的山寨",
      en: "He is my refuge and my fortress" },
    keyVerses: ["91:1", "91:2", "91:4", "91:11", "91:15"],
    intro: {
      zh: "風暴中的避難處（91:2）。",
      en: "A refuge in the storm (91:2)."
    },
    tip: {
      zh: "留意 91:15：「患難中我與他同在」。",
      en: "Note 91:15: “I will be with him in trouble.”"
    },
    related: ["god_our_refuge", "i_lift_up_my_eyes", "yahweh_is_my_shepherd"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "shout_for_joy_all_lands", book: "psalms", no: 18, kind: "other", type: "harvest", rarity: 2,
    zh: "普天歡呼", en: "Shout for Joy",
    tag: { zh: "他的慈愛存到永遠", en: "His Love Endures" },
    role: { zh: "進殿感恩的短歌（詩 100）", en: "A short song for entering with thanks (Ps 100)" },
    ch: [100],
    passages: ["100:1-5"],
    moves: [
      { zh: "歡呼事奉", en: "Serve with Gladness", ref: "100:2",
        dzh: "你們當樂意事奉耶和華，當來向他歌唱！",
        den: "Serve Yahweh with gladness. Come before his presence with singing." },
      { zh: "我們屬祂", en: "We Are His", ref: "100:3",
        dzh: "我們是他造的，也是屬他的",
        den: "It is he who has made us, and we are his." }
    ],
    traits: [
      { k: "strength", zh: "邀請全地，不只一國", en: "Invites all lands, not one nation" },
      { k: "identity", zh: "標題是「稱謝詩」", en: "Titled a psalm of thanksgiving" }
    ],
    lesson: {
      zh: "五節包含五個邀請：歡呼、事奉、來、曉得、稱謝。理由簡單：神本為善，慈愛永存。感恩不是忽略難處，而是記得自己屬於誰。",
      en: "Five verses hold a string of invitations: shout, serve, come, know, give thanks. The reason is simple: God is good and his love endures. Thanksgiving does not ignore trouble; it remembers whose we are."
    },
    quote: { ref: "100:5",
      zh: "耶和華本為善",
      en: "For Yahweh is good." },
    keyVerses: ["100:1", "100:3", "100:4", "100:5"],
    intro: {
      zh: "歡呼著進門（100:4）。",
      en: "Come in with shouting (100:4)."
    },
    tip: {
      zh: "讀出聲來。",
      en: "Read it aloud."
    },
    related: ["bless_yahweh_my_soul", "let_everything_that_breathes"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "bless_yahweh_my_soul", book: "psalms", no: 19, kind: "other", type: "love", rarity: 4,
    zh: "我的心哪，稱頌主", en: "Bless the Lord, O My Soul",
    tag: { zh: "不可忘記恩惠", en: "Forget Not His Benefits" },
    role: { zh: "細數恩典的詩（詩 103）", en: "A psalm counting mercies (Ps 103)" },
    ch: [103],
    passages: ["103:1-22"],
    moves: [
      { zh: "記念恩惠", en: "Remember", ref: "103:2",
        dzh: "不可忘記他的一切恩惠！",
        den: "don’t forget all his benefits" },
      { zh: "父親般憐恤", en: "A Father’s Pity", ref: "103:13",
        dzh: "父親怎樣憐恤他的兒女，耶和華也怎樣憐恤敬畏他的人！",
        den: "Like a father has compassion on his children, so Yahweh has compassion on those who fear him." }
    ],
    traits: [
      { k: "strength", zh: "用東西、天地衡量赦免", en: "Measures forgiveness by east and west" },
      { k: "identity", zh: "引出埃及記 34:6 的神名宣告", en: "Echoes God’s self-revelation in Exod 34:6" }
    ],
    lesson: {
      zh: "詩人命令自己的心稱頌：赦免、醫治、救贖、滿足。人容易忘恩，所以要刻意記念。神知道我們不過是塵土，所以憐恤。想想今天三件可感恩的事。",
      en: "The poet orders his own soul to bless: forgiving, healing, redeeming, satisfying. We forget easily, so we must remember on purpose. God knows we are dust and pities us. Name three things to thank him for today."
    },
    quote: { ref: "103:12",
      zh: "東離西有多遠，他叫我們的過犯離我們也有多遠",
      en: "As far as the east is from the west, so far has he removed our transgressions from us." },
    keyVerses: ["103:1", "103:2", "103:8", "103:12", "103:13"],
    intro: {
      zh: "自己勸自己感恩（103:1）。",
      en: "Stirring oneself to thanks (103:1)."
    },
    tip: {
      zh: "出埃及記 34:6 對照 103:8。",
      en: "Compare 103:8 with Exodus 34:6."
    },
    related: ["create_in_me_a_clean_heart", "creation_hymn", "shout_for_joy_all_lands"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "creation_hymn", book: "psalms", no: 20, kind: "other", type: "beast", rarity: 4,
    zh: "創造的頌歌", en: "Hymn of Creation",
    tag: { zh: "遍地滿了豐富", en: "The Earth Is Full" },
    role: { zh: "從山泉到海獸的大合唱（詩 104）", en: "From springs to sea creatures (Ps 104)" },
    ch: [104],
    passages: ["104:1-35"],
    moves: [
      { zh: "供養萬物", en: "He Feeds All", ref: "104:14",
        dzh: "他使草生長，給六畜吃，使菜蔬發長，供給人用",
        den: "He causes the grass to grow for the livestock, and plants for man to cultivate" },
      { zh: "更新地面", en: "Renewing", ref: "104:30",
        dzh: "你發出你的靈，牠們便受造；你使地面更換為新。",
        den: "You send out your Spirit and they are created. You renew the face of the ground." }
    ],
    traits: [
      { k: "strength", zh: "野獸、飛鳥、人一同受顧念", en: "Beasts, birds and people all cared for" },
      { k: "identity", zh: "海中的力威亞探不再可怕，只是玩耍", en: "Leviathan merely plays in the sea" }
    ],
    lesson: {
      zh: "詩人繞著創造走一圈：雲彩、山泉、野驢、飛鳥、月亮、獅子、大海。人只是其中一員，晚上獅子覓食，日出人去做工。約伯記裡可怕的力威亞探在這裡只是神造來嬉戲的。觀察大自然是敬拜。",
      en: "The poet circles creation: clouds, springs, wild donkeys, birds, moon, lions and sea. People are one member among many: lions hunt by night, people work by day. Job’s fearsome Leviathan here is made to play. Watching nature can be worship."
    },
    quote: { ref: "104:24",
      zh: "耶和華啊，你所造的何其多",
      en: "Yahweh, how many are your works!" },
    keyVerses: ["104:1", "104:14", "104:24", "104:26", "104:30"],
    intro: {
      zh: "一場自然紀錄片式的讚美（104:24）。",
      en: "Praise like a nature documentary (104:24)."
    },
    tip: {
      zh: "對照創世記 1 章的次序。",
      en: "Compare the order of Genesis 1."
    },
    related: ["the_heavens_declare", "bless_yahweh_my_soul"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "they_cried_in_their_trouble", book: "psalms", no: 21, kind: "other", type: "power", rarity: 3,
    zh: "風浪中呼求", en: "They Cried in Trouble",
    tag: { zh: "他使狂風止息", en: "He Stills the Storm" },
    role: { zh: "四類遇難者得救的故事（詩 107）", en: "Four kinds of people rescued (Ps 107)" },
    ch: [107],
    passages: ["107:1-43"],
    moves: [
      { zh: "哀求蒙救", en: "Cry and Rescue", ref: "107:6",
        dzh: "於是，他們在苦難中哀求耶和華",
        den: "Then they cried to Yahweh in their trouble" },
      { zh: "平靜風浪", en: "A Calm", ref: "107:29",
        dzh: "他使狂風止息，波浪就平靜。",
        den: "He makes the storm a calm, so that its waves are still." }
    ],
    traits: [
      { k: "strength", zh: "四次副歌：呼求—拯救—稱謝", en: "Four rounds of cry, rescue, thanks" },
      { k: "identity", zh: "詩篇第五卷的開篇", en: "Opens the fifth book of Psalms" }
    ],
    lesson: {
      zh: "迷路的、被囚的、病重的、海上遇風暴的：各有困境，有的是自己招來的。他們呼求，神都搭救。故事的結論是：要因祂的慈愛和奇事稱謝。無論困境怎麼來的，呼求都不嫌遲。",
      en: "Lost wanderers, prisoners, the sick and sailors in a storm, some through their own fault, all cry out and are saved. The conclusion: give thanks for his love and wonders. However the trouble came, it is not too late to cry."
    },
    quote: { ref: "107:30",
      zh: "風息浪靜，他們便歡喜",
      en: "Then they are glad because it is calm" },
    keyVerses: ["107:1", "107:6", "107:23", "107:29", "107:43"],
    intro: {
      zh: "從深海到港口（107:30）。",
      en: "From the deep to the harbour (107:30)."
    },
    tip: {
      zh: "對照馬可福音 4:35-41。",
      en: "Compare Mark 4:35–41."
    },
    related: ["god_our_refuge", "out_of_the_depths"]
  },

  // ── 022 ──────────────────────────────────────────────────────────────────
  {
    id: "priest_forever", book: "psalms", no: 22, kind: "heavenly", type: "vision", rarity: 4,
    zh: "永遠的祭司", en: "A Priest Forever",
    tag: { zh: "麥基洗德的等次", en: "Order of Melchizedek" },
    role: { zh: "兼君王和祭司的主（詩 110）", en: "Lord who is both king and priest (Ps 110)" },
    ch: [110],
    passages: ["110:1-7"],
    moves: [
      { zh: "坐在右邊", en: "At My Right Hand", ref: "110:1",
        dzh: "耶和華對我主說：你坐在我的右邊",
        den: "Yahweh says to my Lord, “Sit at my right hand" },
      { zh: "起誓立祭司", en: "A Sworn Priesthood", ref: "110:4",
        dzh: "你是照著麥基洗德的等次永遠為祭司。",
        den: "You are a priest forever in the order of Melchizedek." }
    ],
    traits: [
      { k: "identity", zh: "新約引用最多的舊約經文之一", en: "Among the most quoted in the New Testament" },
      { k: "strength", zh: "王與祭司合一", en: "King and priest in one" }
    ],
    lesson: {
      zh: "短短七節，卻在新約反覆出現：耶穌用 110:1 問大衛之子的身分（太 22）；希伯來書用麥基洗德解釋祂的祭司職分。原初背景可能是王的登基。掌權的主同時是代求的祭司。",
      en: "Seven short verses, yet the New Testament returns to them: Jesus asks about David’s son using 110:1 (Matt 22), and Hebrews explains his priesthood through Melchizedek. It may first have been a royal enthronement. The ruling Lord is also the interceding priest."
    },
    quote: { ref: "110:4",
      zh: "耶和華起了誓，決不後悔",
      en: "Yahweh has sworn, and will not change his mind" },
    keyVerses: ["110:1", "110:2", "110:4", "110:5"],
    intro: {
      zh: "神起誓立一位王（110:4）。",
      en: "God swears an oath for a king (110:4)."
    },
    tip: {
      zh: "創世記 14 章的麥基洗德、希伯來書 7 章。",
      en: "See Genesis 14 and Hebrews 7."
    },
    related: ["the_anointed_king", "the_stone_the_builders_rejected"]
  },

  // ── 023 ──────────────────────────────────────────────────────────────────
  {
    id: "the_stone_the_builders_rejected", book: "psalms", no: 23, kind: "other", type: "vision", rarity: 4,
    zh: "棄石成角石", en: "The Rejected Cornerstone",
    tag: { zh: "這是耶和華所定的日子", en: "The Day Yahweh Made" },
    role: { zh: "節期中的感恩詩（詩 118）", en: "A festival thanksgiving (Ps 118)" },
    ch: [118],
    passages: ["118:1-29"],
    moves: [
      { zh: "房角石", en: "Cornerstone", ref: "118:22",
        dzh: "匠人所棄的石頭已成了房角的頭塊石頭。",
        den: "The stone which the builders rejected has become the cornerstone." },
      { zh: "奉名而來", en: "In Yahweh’s Name", ref: "118:26",
        dzh: "奉耶和華名來的是應當稱頌的！",
        den: "Blessed is he who comes in Yahweh’s name!" }
    ],
    traits: [
      { k: "strength", zh: "被推倒仍蒙扶助", en: "Pushed down yet helped" },
      { k: "identity", zh: "耶穌榮入聖城時群眾呼喊它", en: "Shouted at Jesus’ entry into Jerusalem" }
    ],
    lesson: {
      zh: "詩人被敵人圍困、幾乎跌倒，耶和華幫助他。被建造者丟棄的石頭成為房角石，意味神使人看不起的成為關鍵。耶穌和彼得都引用 118:22。今天就是可以歡喜的日子。",
      en: "Surrounded and nearly toppled, the poet is helped by Yahweh. The stone the builders threw out becomes the cornerstone: God makes the despised decisive. Both Jesus and Peter quote 118:22. Today is a day to be glad in."
    },
    quote: { ref: "118:24",
      zh: "這是耶和華所定的日子，我們在其中要高興歡喜",
      en: "This is the day that Yahweh has made." },
    keyVerses: ["118:1", "118:6", "118:22", "118:24", "118:26"],
    intro: {
      zh: "節期的遊行詩歌（118:27）。",
      en: "A processional for the feast (118:27)."
    },
    tip: {
      zh: "馬太福音 21 章多次引用。",
      en: "Matthew 21 quotes it twice."
    },
    related: ["why_have_you_forsaken_me", "priest_forever"]
  },

  // ── 024 ──────────────────────────────────────────────────────────────────
  {
    id: "a_lamp_to_my_feet", book: "psalms", no: 24, kind: "other", type: "wisdom", rarity: 5,
    zh: "腳前的燈", en: "A Lamp to My Feet",
    tag: { zh: "最長的詩篇", en: "The Longest Psalm" },
    role: { zh: "一百七十六節的字母詩（詩 119）", en: "A 176-verse acrostic (Ps 119)" },
    ch: [119],
    passages: ["119:1-176"],
    moves: [
      { zh: "藏話在心", en: "Hidden in the Heart", ref: "119:11",
        dzh: "我將你的話藏在心裡，免得我得罪你。",
        den: "I have hidden your word in my heart, that I might not sin against you." },
      { zh: "路上的光", en: "Light for the Path", ref: "119:105",
        dzh: "你的話是我腳前的燈，是我路上的光。",
        den: "Your word is a lamp to my feet, and a light for my path." }
    ],
    traits: [
      { k: "strength", zh: "22 段，每段 8 節同一字母起首", en: "22 stanzas of 8, each on one letter" },
      { k: "weakness", zh: "末節仍承認自己像迷路的羊", en: "Still admits going astray (119:176)" }
    ],
    lesson: {
      zh: "詩人用律法、法度、訓詞、律例等詞，幾乎節節提到神的話。燈照腳前，不是照亮十年後；足夠走下一步。愛神的話的人也會迷路，所以末節求神尋找僕人。一次讀一段就好。",
      en: "Using law, testimonies, precepts and statutes, almost every verse mentions God’s word. A lamp lights the feet, not the next ten years: enough for the next step. Lovers of the word can still stray, so the last verse asks God to seek his servant. Read one stanza at a time."
    },
    quote: { ref: "119:105",
      zh: "你的話是我腳前的燈",
      en: "Your word is a lamp to my feet" },
    keyVerses: ["119:9", "119:11", "119:105", "119:130", "119:176"],
    intro: {
      zh: "詩篇裡的字母大山（119）。",
      en: "A great alphabet mountain (Ps 119)."
    },
    tip: {
      zh: "每天讀 8 節，22 天讀完。",
      en: "Read eight verses a day for 22 days."
    },
    related: ["two_ways", "the_heavens_declare"]
  },

  // ── 025 ──────────────────────────────────────────────────────────────────
  {
    id: "i_lift_up_my_eyes", book: "psalms", no: 25, kind: "other", type: "faith", rarity: 4,
    zh: "向山舉目", en: "I Lift My Eyes",
    tag: { zh: "保護你的不打盹", en: "He Does Not Slumber" },
    role: { zh: "上行之詩：朝聖路上的祝福（詩 121）", en: "A Song of Ascents, blessing the traveller (Ps 121)" },
    ch: [121],
    passages: ["121:1-8"],
    moves: [
      { zh: "幫助何來", en: "Where Is Help?", ref: "121:1",
        dzh: "我要向山舉目；我的幫助從何而來？",
        den: "I will lift up my eyes to the hills. Where does my help come from?" },
      { zh: "不打盹", en: "No Slumber", ref: "121:4",
        dzh: "保護以色列的，也不打盹也不睡覺。",
        den: "he who keeps Israel will neither slumber nor sleep." }
    ],
    traits: [
      { k: "strength", zh: "「保護」一詞反覆六次", en: "“Keep” repeated six times" },
      { k: "identity", zh: "上行之詩（120–134）之一", en: "One of the Songs of Ascents (120–134)" }
    ],
    lesson: {
      zh: "朝聖者看著山路（可能有強盜和危險），問幫助何來：來自造天地的主。白日太陽、夜間月亮，出入都蒙看顧。守護者不睡覺，你可以安心睡。出門前的祝福常引這篇。",
      en: "A pilgrim looks at the hill road, perhaps with bandits, and asks where help comes from: from the maker of heaven and earth. Sun by day, moon by night, going out and coming in: all kept. The keeper never sleeps, so you may. It is often prayed at departures."
    },
    quote: { ref: "121:8",
      zh: "你出你入，耶和華要保護你",
      en: "Yahweh will keep your going out and your coming in" },
    keyVerses: ["121:1", "121:2", "121:4", "121:7", "121:8"],
    intro: {
      zh: "出門人的祝福（121:8）。",
      en: "A blessing for the traveller (121:8)."
    },
    tip: {
      zh: "送別時念給親友。",
      en: "Say it over someone leaving."
    },
    related: ["shadow_of_the_almighty", "those_who_sow_in_tears", "yahweh_is_my_shepherd"]
  },

  // ── 026 ──────────────────────────────────────────────────────────────────
  {
    id: "those_who_sow_in_tears", book: "psalms", no: 26, kind: "other", type: "harvest", rarity: 4,
    zh: "流淚撒種", en: "Sowing in Tears",
    tag: { zh: "歡呼收割", en: "Reaping with Joy" },
    role: { zh: "歸回者的歡笑與禱告（詩 126）", en: "The laughter and prayer of the returned (Ps 126)" },
    ch: [126],
    passages: ["126:1-6"],
    moves: [
      { zh: "好像做夢", en: "Like Dreaming", ref: "126:1",
        dzh: "當耶和華將那些被擄的帶回錫安的時候，我們好像做夢的人。",
        den: "When Yahweh brought back those who returned to Zion, we were like those who dream." },
      { zh: "帶禾捆回來", en: "Bringing Sheaves", ref: "126:6",
        dzh: "必要歡歡樂樂地帶禾捆回來！",
        den: "will certainly come again with joy, carrying his sheaves." }
    ],
    traits: [
      { k: "strength", zh: "在復興未完時繼續撒種", en: "Keeps sowing before the restoring is done" },
      { k: "identity", zh: "與以斯拉、尼希米時代相連", en: "Linked to the days of Ezra and Nehemiah" }
    ],
    lesson: {
      zh: "歸回的喜樂像做夢，但復興未完全，所以又求神使被擄的歸回。流淚撒種是明知辛苦仍做正事；收成未必立刻看見。堅持是盼望的行動。",
      en: "Returning was like a dream, yet the restoring was unfinished, so they pray for more. To sow in tears is to do the right, hard thing without yet seeing fruit; persevering is hope in action."
    },
    quote: { ref: "126:5",
      zh: "流淚撒種的，必歡呼收割",
      en: "Those who sow in tears will reap in joy." },
    keyVerses: ["126:1", "126:2", "126:4", "126:5", "126:6"],
    intro: {
      zh: "淚水澆灌的田（126:5）。",
      en: "A field watered with tears (126:5)."
    },
    tip: {
      zh: "想想你正在「撒」的種。",
      en: "What seed are you sowing now?"
    },
    related: ["by_the_rivers_of_babylon", "i_lift_up_my_eyes"]
  },

  // ── 027 ──────────────────────────────────────────────────────────────────
  {
    id: "out_of_the_depths", book: "psalms", no: 27, kind: "other", type: "faith", rarity: 3,
    zh: "從深處呼求", en: "Out of the Depths",
    tag: { zh: "勝於守夜的等天亮", en: "More than Watchmen" },
    role: { zh: "一首上行的悔罪詩（詩 130）", en: "A penitential song of ascents (Ps 130)" },
    ch: [130],
    passages: ["130:1-8"],
    moves: [
      { zh: "深處呼喊", en: "From the Depths", ref: "130:1",
        dzh: "耶和華啊，我從深處向你求告！",
        den: "Out of the depths I have cried to you, Yahweh." },
      { zh: "等候天亮", en: "Waiting for Dawn", ref: "130:6",
        dzh: "我的心等候主，勝於守夜的，等候天亮",
        den: "My soul longs for the Lord more than watchmen long for the morning" }
    ],
    traits: [
      { k: "strength", zh: "從個人呼求到為全以色列盼望", en: "From one cry to hope for all Israel" },
      { k: "identity", zh: "拉丁文開頭「De profundis」", en: "Known as De profundis" }
    ],
    lesson: {
      zh: "深處是罪咎和絕望。若神記下所有罪，沒人能站住；可是祂有赦免之恩。於是詩人像守夜者等天亮一樣等候——天必亮。等候中仍可以抱著祂的話。",
      en: "The depths are guilt and despair. If God kept a tally none could stand, yet with him is forgiveness. So the poet waits as watchmen wait for morning, which surely comes, holding on to his word."
    },
    quote: { ref: "130:4",
      zh: "但在你有赦免之恩",
      en: "there is forgiveness with you" },
    keyVerses: ["130:1", "130:3", "130:4", "130:5", "130:6"],
    intro: {
      zh: "黑夜裡等黎明（130:6）。",
      en: "Waiting for dawn (130:6)."
    },
    tip: {
      zh: "奧古斯丁、路德都喜愛此篇。",
      en: "Augustine and Luther loved it."
    },
    related: ["create_in_me_a_clean_heart", "sins_forgiven_and_covered", "as_the_deer_pants"]
  },

  // ── 028 ──────────────────────────────────────────────────────────────────
  {
    id: "brothers_in_unity", book: "psalms", no: 28, kind: "other", type: "love", rarity: 2,
    zh: "和睦同居", en: "Brothers in Unity",
    tag: { zh: "何等善，何等美", en: "How Good and Pleasant" },
    role: { zh: "三節的小詩（詩 133）", en: "A tiny song of three verses (Ps 133)" },
    ch: [133],
    passages: ["133:1-3"],
    moves: [
      { zh: "何等美好", en: "How Good", ref: "133:1",
        dzh: "看哪，弟兄和睦同居是何等地善，何等地美！",
        den: "See how good and how pleasant it is for brothers to live together in unity!" },
      { zh: "甘露降下", en: "Dew of Hermon", ref: "133:3",
        dzh: "又好比黑門的甘露降在錫安山",
        den: "like the dew of Hermon, that comes down on the hills of Zion" }
    ],
    traits: [
      { k: "strength", zh: "用膏油和甘露形容合一", en: "Unity as oil and dew" },
      { k: "identity", zh: "大衛上行之詩", en: "A Song of Ascents of David" }
    ],
    lesson: {
      zh: "合一像膏亞倫的油流到衣襟，像清晨甘露滋潤乾地：豐盛、滋潤、是恩賜。朝聖者同往耶路撒冷，正需要和睦。合一不是大家一樣，而是一同住得下。",
      en: "Unity is like the oil on Aaron running to his robes, like dew on dry ground: lavish, refreshing, a gift. Pilgrims travelling together needed it. Unity is not sameness but living well together."
    },
    quote: { ref: "133:1",
      zh: "弟兄和睦同居是何等地善",
      en: "how pleasant it is for brothers to live together in unity" },
    keyVerses: ["133:1", "133:2", "133:3"],
    intro: {
      zh: "一首合一的歌（133:1）。",
      en: "A song of unity (133:1)."
    },
    tip: {
      zh: "約翰福音 17 章耶穌為合一禱告。",
      en: "Jesus prays for unity in John 17."
    },
    related: ["shout_for_joy_all_lands", "i_lift_up_my_eyes"]
  },

  // ── 029 ──────────────────────────────────────────────────────────────────
  {
    id: "by_the_rivers_of_babylon", book: "psalms", no: 29, kind: "other", type: "faith", rarity: 3,
    zh: "巴比倫河邊", en: "By the Rivers of Babylon",
    tag: { zh: "怎能唱耶和華的歌", en: "How Can We Sing?" },
    role: { zh: "被擄者的鄉愁與憤怒（詩 137）", en: "Exiles’ longing and rage (Ps 137)" },
    ch: [137],
    passages: ["137:1-9"],
    moves: [
      { zh: "掛起琴來", en: "Harps Hung Up", ref: "137:2",
        dzh: "我們把琴掛在那裡的柳樹上",
        den: "On the willows in that land, we hung up our harps." },
      { zh: "不忘聖城", en: "Never Forget", ref: "137:5",
        dzh: "耶路撒冷啊，我若忘記你，情願我的右手忘記技巧！",
        den: "If I forget you, Jerusalem, let my right hand forget its skill." }
    ],
    traits: [
      { k: "strength", zh: "異鄉中不忘自己是誰", en: "Remembers who they are in a foreign land" },
      { k: "weakness", zh: "末節是極其殘酷的咒詛（137:9）", en: "Ends in a fearful curse (137:9)" }
    ],
    lesson: {
      zh: "擄掠者逼他們唱錫安歌取樂，他們哭著掛起琴。最後的詛咒駭人，是剛經歷屠城的受害者向神發出的呼喊；它沒有叫人動手，卻也不能美化。耶穌教我們愛仇敵。讀它，先聽見創傷。",
      en: "Captors demand songs for sport; the exiles weep and hang up their harps. The last curse is horrifying: a cry to God from survivors of a massacre. It does not tell anyone to act, nor should it be prettified; Jesus teaches love of enemies. Read it first as trauma."
    },
    quote: { ref: "137:4",
      zh: "我們怎能在外邦唱耶和華的歌呢",
      en: "How can we sing Yahweh’s song in a foreign land?" },
    keyVerses: ["137:1", "137:2", "137:4", "137:5", "137:6"],
    intro: {
      zh: "琴掛在柳樹上（137:2）。",
      en: "Harps on the willows (137:2)."
    },
    tip: {
      zh: "對照耶利米書 29 章給被擄者的信。",
      en: "Compare Jeremiah 29, the letter to exiles."
    },
    related: ["those_who_sow_in_tears", "as_the_deer_pants"]
  },

  // ── 030 ──────────────────────────────────────────────────────────────────
  {
    id: "you_have_searched_me", book: "psalms", no: 30, kind: "other", type: "heaven", rarity: 5,
    zh: "你鑒察我", en: "You Have Searched Me",
    tag: { zh: "受造奇妙可畏", en: "Wonderfully Made" },
    role: { zh: "被完全認識的默想（詩 139）", en: "Meditation on being fully known (Ps 139)" },
    ch: [139],
    passages: ["139:1-24"],
    moves: [
      { zh: "無處可逃", en: "Nowhere to Flee", ref: "139:7",
        dzh: "我往哪裡去躲避你的靈？",
        den: "Where could I go from your Spirit?" },
      { zh: "母腹中編織", en: "Knit in the Womb", ref: "139:13",
        dzh: "我在母腹中，你已覆庇我。",
        den: "You knit me together in my mother’s womb." }
    ],
    traits: [
      { k: "strength", zh: "被全知的神認識，卻不畏懼", en: "Known completely and unafraid" },
      { k: "identity", zh: "以「求你鑒察我」作結", en: "Ends: “Search me, God”" }
    ],
    lesson: {
      zh: "神知道坐下起來、話未出口；無論升天下海祂都在。起初像逃避，後來轉為感恩：我受造奇妙可畏。最後詩人主動邀請鑒察——既已被知，何不讓祂引導。你不需要在祂面前裝。",
      en: "God knows when you sit and rise and every unspoken word; in heaven or the depths he is there. It begins like flight and turns to thanks: I am fearfully and wonderfully made. Finally the poet invites the search: already known, why not be led? You need not pretend before him."
    },
    quote: { ref: "139:14",
      zh: "因我受造，奇妙可畏",
      en: "I am fearfully and wonderfully made" },
    keyVerses: ["139:1", "139:7", "139:14", "139:23", "139:24"],
    intro: {
      zh: "沒有一處是祂不在的（139:8）。",
      en: "There is no place he is not (139:8)."
    },
    tip: {
      zh: "以 139:23-24 作晚禱。",
      en: "Pray 139:23–24 at night."
    },
    related: ["what_is_man", "out_of_the_depths"]
  },

  // ── 031 ──────────────────────────────────────────────────────────────────
  {
    id: "let_everything_that_breathes", book: "psalms", no: 31, kind: "other", type: "power", rarity: 4,
    zh: "凡有氣息的讚美", en: "Let All That Breathes",
    tag: { zh: "大合奏的終章", en: "The Great Finale" },
    role: { zh: "詩篇的最後一聲（詩 150）", en: "The last word of the Psalter (Ps 150)" },
    ch: [150],
    passages: ["150:1-6"],
    moves: [
      { zh: "樂器齊鳴", en: "Every Instrument", ref: "150:3",
        dzh: "要用角聲讚美他，鼓瑟彈琴讚美他！",
        den: "Praise him with the sounding of the trumpet! Praise him with harp and lyre!" },
      { zh: "擊鼓跳舞", en: "Drum and Dance", ref: "150:4",
        dzh: "擊鼓跳舞讚美他！",
        den: "Praise him with tambourine and dancing!" }
    ],
    traits: [
      { k: "strength", zh: "六節裡十多次「讚美」", en: "“Praise” over a dozen times in six verses" },
      { k: "identity", zh: "第 146–150 篇的哈利路亞結尾", en: "Ends the Hallelujah psalms 146–150" }
    ],
    lesson: {
      zh: "詩篇走過哀哭、疑惑、認罪，終點是讚美。在哪裡、為何、用甚麼、誰來讚美——一一回答。最後是「凡有氣息的」：包括你，也包括仍在學唱歌的你。",
      en: "The Psalter has passed through weeping, doubt and confession and ends in praise: where, why, with what and who. The last answer: everything that breathes, including you, even while you are still learning the song."
    },
    quote: { ref: "150:6",
      zh: "凡有氣息的都要讚美耶和華",
      en: "Let everything that has breath praise Yah!" },
    keyVerses: ["150:1", "150:2", "150:3", "150:6"],
    intro: {
      zh: "哈利路亞（150:6）。",
      en: "Hallelujah (150:6)."
    },
    tip: {
      zh: "找一首你喜歡的詩歌唱出來。",
      en: "Sing a song you love."
    },
    related: ["two_ways", "shout_for_joy_all_lands", "bless_yahweh_my_soul"]
  }
);
