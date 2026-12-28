// 聖經人物卡 · 出埃及記 (Exodus) — book info + cards.
// Verse text comes from data/exodus.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/exodus.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Gen 15:13–14; Num 11, 20; Deut 5; Josh 24; Ps 78, 105–106; Isa 63:11–12; Matt 5, 22; John 6:31–35;
// 1 Cor 5:7, 10:1–4; 2 Cor 3:7–18; Heb 3, 8–9, 11:23–29; Rev 15:3) appear in prose only.
// Flagged rather than decided: date of the exodus (an early ~1446 BC reading or a ~13th-century BC reading), the numbers
// in 12:37, the route and the "Sea of Reeds" (yam suph), how to read the plagues and Pharaoh's hardened heart, the
// translation of the divine name (3:14), how the Commandments are numbered (Jewish, Catholic/Lutheran, Reformed), the
// strange passage 4:24–26, the slavery laws of ch. 21, the "visiting iniquity" of 34:7, and Aaron's part in the calf.

window.BOOKS.push({
  id: "exodus",
  zh: "出埃及記", en: "Exodus", abbr: { zh: "出", en: "Exo" },
  chapters: 40,
  order: 2, section: { zh: "律法書", en: "Law" },
  fan: ["moses", "passover", "ten_commandments"],
  summary: {
    zh: "出埃及記講的是以色列民族如何成為神的百姓。故事分三段：第 1–15 章，神聽見奴隸的哀聲，差遣摩西，用十災和過紅海的拯救，把以色列人從埃及領出來；第 16–18 章，在曠野，神用嗎哪、水和勝仗供應他們；第 19–40 章，在西奈山，神與他們立約，頒布十誡與律例，又吩咐他們造帳幕，使神可以住在他們中間。中間夾著金牛犢的悲劇：百姓剛立約就背約，摩西代求，神仍然赦免並與他們同行。全書的核心宣告是：「我是耶和華─你的神，曾將你從埃及地為奴之家領出來」（20:2）：先有拯救，才有誡命；先有恩典，才有順服。",
    en: "Exodus tells how Israel became God’s people. It has three movements: chapters 1–15, God hears the cry of slaves, sends Moses, and brings Israel out of Egypt by the ten plagues and the crossing of the sea; chapters 16–18, in the wilderness, God supplies manna, water and victory; chapters 19–40, at Sinai, God makes a covenant with them, gives the Ten Commandments and the laws, and tells them to build a tabernacle so that he may dwell among them. In the middle stands the tragedy of the golden calf: the people break the covenant almost as soon as it is made, Moses intercedes, and God forgives and goes with them. The heart of the book is the sentence “I am Yahweh your God, who brought you out of the land of Egypt, out of the house of bondage” (20:2): rescue comes first, then commandment; grace before obedience."
  },
  outline: [
    { zh: "以色列人在埃及受苦；收生婆", en: "Israel oppressed in Egypt; the midwives" },
    { zh: "摩西出生；逃往米甸", en: "Moses born; flight to Midian" },
    { zh: "燃燒的荊棘", en: "The burning bush" },
    { zh: "摩西的推辭與神蹟；西坡拉", en: "Moses’ objections and signs; Zipporah" },
    { zh: "第一次見法老，工作加重", en: "First audience with Pharaoh; heavier labor" },
    { zh: "神再次應許；摩西與亞倫的家譜", en: "God’s renewed promise; genealogy of Moses and Aaron" },
    { zh: "杖變蛇；第一災：血", en: "The staff-serpent; the first plague: blood" },
    { zh: "青蛙、虱子與蒼蠅", en: "Frogs, gnats and flies" },
    { zh: "畜疫、瘡與冰雹", en: "Livestock plague, boils and hail" },
    { zh: "蝗蟲與黑暗", en: "Locusts and darkness" },
    { zh: "最後一災的預告", en: "The last plague announced" },
    { zh: "逾越節；長子被擊殺；離開埃及", en: "The Passover; the firstborn struck; leaving Egypt" },
    { zh: "歸神的長子；雲柱與火柱", en: "Consecration of the firstborn; the pillars of cloud and fire" },
    { zh: "過紅海", en: "Crossing the sea" },
    { zh: "摩西之歌；米利暗；瑪拉的苦水", en: "The Song of Moses; Miriam; the bitter water at Marah" },
    { zh: "嗎哪與鵪鶉", en: "Manna and quail" },
    { zh: "磐石出水；擊敗亞瑪力人", en: "Water from the rock; victory over Amalek" },
    { zh: "葉忒羅來訪；設立審判官", en: "Jethro’s visit; judges appointed" },
    { zh: "來到西奈山", en: "Arrival at Mount Sinai" },
    { zh: "十誡", en: "The Ten Commandments" },
    { zh: "關於僕人與傷害的條例", en: "Laws on servants and injuries" },
    { zh: "關於財產與社會責任的條例", en: "Laws on property and social duty" },
    { zh: "公義、安息年與三大節期", en: "Justice, the sabbatical year and the three feasts" },
    { zh: "立約；摩西上山四十晝夜", en: "The covenant sealed; Moses goes up the mountain" },
    { zh: "獻物；約櫃、桌子與燈臺的樣式", en: "Offerings; the pattern for the ark, table and lampstand" },
    { zh: "帳幕的幔子與板", en: "The tabernacle’s curtains and frames" },
    { zh: "燔祭壇與院子", en: "The altar and the courtyard" },
    { zh: "祭司的聖衣", en: "The priestly garments" },
    { zh: "祭司的任命", en: "The consecration of the priests" },
    { zh: "香壇、洗濯盆與膏油", en: "The incense altar, the basin and the anointing oil" },
    { zh: "比撒列與亞何利亞伯；安息日", en: "Bezalel and Oholiab; the Sabbath" },
    { zh: "金牛犢", en: "The golden calf" },
    { zh: "摩西與神面對面", en: "Moses speaks with God face to face" },
    { zh: "重寫法版；摩西面皮發光", en: "The tablets renewed; Moses’ shining face" },
    { zh: "安息日與樂意的獻物", en: "The Sabbath and the freewill offerings" },
    { zh: "工匠動工", en: "The craftsmen begin" },
    { zh: "約櫃、桌子與燈臺造成", en: "The ark, table and lampstand made" },
    { zh: "燔祭壇、洗濯盆與院子；用料的帳目", en: "Altar, basin and courtyard; the accounting of materials" },
    { zh: "祭司的衣服造成", en: "The priestly garments made" },
    { zh: "帳幕立起，榮光充滿", en: "The tabernacle raised; glory fills it" }
  ],
  notes: {
    zh: "小提示：傳統認為出埃及記出於摩西；出埃及的年代有「早期（約主前 1446 年）」與「晚期（約主前 13 世紀）」兩種主要說法。「紅海」的希伯來文是 yam suph（蘆葦海），確實位置不能肯定。十災與法老的「心剛硬」，有人強調神的主權，有人強調法老自己的選擇（經文兩者都說）。十誡的分法各傳統不同（猶太教、天主教與信義宗、改革宗各有算法）。書中有難讀的經文（例如 21 章的奴僕條例、4:24-26），讀時要分辨「記載」與「認可」，並留意這些條例在當時近東世界中的限制作用。",
    en: "Good to know: tradition holds Moses wrote Exodus; the date of the exodus is read two main ways, an early date (about 1446 BC) or a late date (13th century BC). The “Red Sea” is Hebrew yam suph (“Sea of Reeds”), and its exact location is uncertain. On the plagues and Pharaoh’s “hardened” heart, some stress God’s sovereignty and some Pharaoh’s own choice (the text says both). The Commandments are numbered differently by Jewish, Catholic/Lutheran and Reformed traditions. Exodus has hard texts (the servant laws of ch. 21, 4:24–26); distinguish what is “recorded” from what is “approved,” and notice how such laws limited practice within their ancient setting."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "shiphrah_and_puah", book: "exodus", no: 1, kind: "person", type: "faith", rarity: 3,
    zh: "施弗拉與普阿", en: "Shiphrah & Puah",
    tag: { zh: "她們敬畏神，不照王的吩咐行", en: "They Feared God, Not the King" },
    role: { zh: "希伯來的兩個收生婆（1:15-21）", en: "The two Hebrew midwives (1:15–21)" },
    ch: [1],
    names: ["施弗拉", "普阿"],
    moves: [
      { zh: "不照王的吩咐", en: "Refused the King", ref: "1:17",
        dzh: "收生婆敬畏神，不照埃及王的吩咐行，竟存留男孩的性命。",
        den: "the midwives feared God, and didn’t do what the king of Egypt commanded them, but saved the baby boys alive." },
      { zh: "神使她們成立家室", en: "God Gave Them Families", ref: "1:21",
        dzh: "收生婆因為敬畏神，神便叫她們成立家室。",
        den: "Because the midwives feared God, he gave them families." }
    ],
    traits: [
      { k: "strength", zh: "敬畏神勝過懼怕王的命令（1:17）", en: "Feared God more than the king’s order (1:17)" },
      { k: "weakness", zh: "在法老面前用巧妙的話解釋（1:19）", en: "Gave Pharaoh a clever explanation (1:19)" }
    ],
    lesson: {
      zh: "出埃及記的第一次抵抗，不是來自摩西，而是兩個小人物。法老要她們在接生時殺死男嬰，她們卻「敬畏神，不照埃及王的吩咐行」（1:17）。被召問時，她們說希伯來婦人「本是健壯的」，收生婆還沒有到，孩子已經生下（1:19）。經文沒有評論她們的話，只說「神厚待收生婆」（1:20）。她們的名字被記下來，埃及王的名字卻沒有。",
      en: "The first act of resistance in Exodus comes not from Moses but from two small people. Pharaoh orders them to kill baby boys at birth, but they “feared God, and didn’t do what the king of Egypt commanded them” (1:17). Summoned, they say Hebrew women are “vigorous” and give birth before the midwife arrives (1:19). The text offers no comment on their words; it says only “God dealt well with the midwives” (1:20). Their names are remembered; the king’s is not."
    },
    quote: { ref: "1:17",
      zh: "收生婆敬畏神，不照埃及王的吩咐行",
      en: "the midwives feared God, and didn’t do what the king of Egypt commanded them" },
    keyVerses: ["1:15", "1:16", "1:17", "1:19", "1:20", "1:21"],
    intro: {
      zh: "「收生婆敬畏神，不照埃及王的吩咐行。」（1:17）她們是希伯來人，或是替希伯來人服務的埃及人，學者有不同看法。她們的回答是否算說謊，基督徒有不同讀法：有人認為神稱許的是她們的敬畏，不是每一句話；也有人看這是在邪惡命令下的保護生命之舉。",
      en: "“The midwives feared God, and didn’t do what the king of Egypt commanded them” (1:17). Whether they were Hebrews or Egyptians serving the Hebrews scholars see differently. Whether their answer counts as a lie Christians read differently: some think God approved their fear of him, not every word; others see a life-saving act under an evil command."
    },
    tip: {
      zh: "她們的回答是否算說謊，有不同讀法；經文稱許的是「敬畏神」與救人。",
      en: "Whether their answer was a lie is read differently; what the text commends is the fear of God and the saving of life."
    },
    related: ["jochebed", "pharaoh_of_the_exodus", "miriam", "moses"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "jochebed", book: "exodus", no: 2, kind: "person", type: "love", rarity: 3,
    zh: "約基別", en: "Jochebed",
    tag: { zh: "她把孩子放進蒲草箱", en: "She Set the Child Afloat" },
    role: { zh: "摩西的母親（2:1-10；6:20）", en: "Moses’ mother (2:1–10; 6:20)" },
    ch: [2, 6],
    passages: ["2:1-10", "6:20"],
    moves: [
      { zh: "藏了三個月", en: "Hid Him Three Months", ref: "2:2",
        dzh: "那女人懷孕，生一個兒子，見他俊美，就藏了他三個月。",
        den: "The woman conceived, and bore a son. When she saw that he was a fine child, she hid him three months." },
      { zh: "蒲草箱", en: "The Papyrus Basket", ref: "2:3",
        dzh: "就取了一個蒲草箱，抹上石漆和石油，將孩子放在裡頭。",
        den: "she took a papyrus basket for him, and coated it with tar and with pitch. She put the child in it, and laid it in the reeds by the river’s bank." }
    ],
    traits: [
      { k: "strength", zh: "用盡辦法保護孩子的性命（2:2-3）", en: "Did everything she could to protect her child (2:2–3)" },
      { k: "identity", zh: "利未人，後來成為摩西的奶媽（2:9）", en: "A Levite, and then Moses’ own nurse (2:9)" }
    ],
    lesson: {
      zh: "出埃及記 2 章沒有說出她的名字，要到 6:20 才說摩西的母親是約基別。她見孩子俊美，就藏了他三個月；藏不住了，就做一個蒲草箱，抹上石漆和石油，放在河邊的蘆荻中。她把孩子交給水，也交給神；而神的答案是：法老的女兒來到河邊，孩子的姊姊走過去，說「我去叫一個奶媽來」。於是約基別在法老家的資助下，奶大自己的兒子（2:7-9）。希伯來書 11:23 說，摩西的父母是憑信心藏他。",
      en: "Exodus 2 doesn’t name her; only 6:20 says Moses’ mother was Jochebed. Seeing that he was a fine child, she hid him three months; when she could hide him no longer she made a papyrus basket, coated it with tar and pitch, and laid it in the reeds by the river. She gave the child to the water, and to God; and the answer came: Pharaoh’s daughter walked down to the river, the child’s sister stepped forward and offered to find a nurse, and Jochebed raised her own son at Pharaoh’s expense (2:7–9). Hebrews 11:23 says Moses’ parents hid him by faith."
    },
    quote: { ref: "2:3",
      zh: "就取了一個蒲草箱，抹上石漆和石油，將孩子放在裡頭",
      en: "she took a papyrus basket for him" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:7", "2:8", "2:9", "6:20"],
    intro: {
      zh: "「後來不能再藏，就取了一個蒲草箱。」（2:3）原文「箱」與挪亞的「方舟」是同一個詞（tevah），兩次都是在洪水（水）中，神用一個小小的船保全生命。",
      en: "“When she could no longer hide him, she took a papyrus basket” (2:3). The Hebrew word for “basket” is the same as Noah’s “ark” (tevah): twice a small vessel carries life safely through water."
    },
    tip: {
      zh: "2 章沒有說出她的名字，名字見於 6:20；「箱」與挪亞的「方舟」是同一個希伯來字。",
      en: "Ch. 2 doesn’t name her (6:20 does); “basket” is the same Hebrew word as Noah’s “ark.”"
    },
    related: ["miriam", "pharaohs_daughter", "moses", "shiphrah_and_puah"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "miriam", book: "exodus", no: 3, kind: "person", type: "vision", rarity: 3,
    zh: "米利暗", en: "Miriam",
    tag: { zh: "女先知拿著鼓歌頌", en: "The Prophetess with the Tambourine" },
    role: { zh: "摩西的姊姊、女先知（2:4-8；15:20-21）", en: "Moses’ sister and a prophetess (2:4–8; 15:20–21)" },
    ch: [2, 15],
    passages: ["2:4-8", "15:20-21"],
    moves: [
      { zh: "在河邊守望", en: "Watching by the River", ref: "2:4",
        dzh: "孩子的姊姊遠遠站著，要知道他究竟怎麼樣。",
        den: "His sister stood far off, to see what would be done to him." },
      { zh: "領人歌頌", en: "Leading the Song", ref: "15:20",
        dzh: "亞倫的姊姊，女先知米利暗，手裡拿著鼓。",
        den: "Miriam the prophetess, the sister of Aaron, took a tambourine in her hand; and all the women went out after her." }
    ],
    traits: [
      { k: "strength", zh: "機智，敢向法老的女兒開口（2:7）", en: "Quick-witted, bold enough to speak to Pharaoh’s daughter (2:7)" },
      { k: "identity", zh: "聖經中第一個被稱為「女先知」的人（15:20）", en: "The first woman the Bible calls a “prophetess” (15:20)" }
    ],
    lesson: {
      zh: "在出埃及記裡，米利暗出現兩次：一次是小女孩，站在河邊看蒲草箱；一次是女先知，在海邊拿著鼓，帶領婦女歌頌。她當年的一句話：「我去叫一個奶媽來」（2:7），使摩西回到母親懷裡。海邊的歌（15:21）是整卷書最古老的詩之一：「你們要歌頌耶和華，因他大大戰勝，將馬和騎馬的投在海中。」民數記 12 章，她與亞倫曾因摩西的妻子與權柄批評摩西，受到管教，百姓也等她好了才拔營（民 12:15）。",
      en: "Miriam appears twice in Exodus: once as a girl standing by the river watching the basket, once as a prophetess with a tambourine leading the women’s song by the sea. One sentence in her girlhood, “Shall I go and call a nurse?” (2:7), returned Moses to his mother’s arms. Her sea-song (15:21) is among the oldest poetry in the book: “Sing to Yahweh, for he has triumphed gloriously. The horse and his rider he has thrown into the sea.” In Numbers 12 she and Aaron criticize Moses and she is disciplined, but the people don’t move on until she is restored (Num 12:15)."
    },
    quote: { ref: "15:21",
      zh: "你們要歌頌耶和華，因他大大戰勝，將馬和騎馬的投在海中",
      en: "Sing to Yahweh, for he has triumphed gloriously" },
    keyVerses: ["2:4", "2:7", "2:8", "15:20", "15:21"],
    intro: {
      zh: "「米利暗應聲說：你們要歌頌耶和華。」（15:21）2 章的「姊姊」沒有名字，一般認為就是米利暗；這一點經文沒有明說，是傳統的理解。她與亞倫、摩西同被稱為神派去領導以色列的人（彌 6:4）。",
      en: "“Miriam answered them, ‘Sing to Yahweh’” (15:21). The unnamed “sister” of ch. 2 is generally taken to be Miriam; the text doesn’t say so, it is the traditional reading. Micah 6:4 names her with Moses and Aaron as leaders God sent to Israel."
    },
    tip: {
      zh: "2 章的「姊姊」沒有名字，視為米利暗是傳統的理解；她的故事在民數記 12 章繼續。",
      en: "Reading the unnamed “sister” of ch. 2 as Miriam is the traditional view; her story continues in Numbers 12."
    },
    related: ["jochebed", "moses", "aaron", "crossing_the_red_sea"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "pharaohs_daughter", book: "exodus", no: 4, kind: "person", type: "love", rarity: 3,
    zh: "法老的女兒", en: "Pharaoh’s Daughter",
    tag: { zh: "她可憐那哭泣的孩子", en: "She Had Compassion on the Crying Child" },
    role: { zh: "從水裡拉出摩西的埃及公主（2:5-10）", en: "The Egyptian princess who drew Moses out (2:5–10)" },
    ch: [2],
    passages: ["2:5-10"],
    moves: [
      { zh: "可憐他", en: "Had Compassion", ref: "2:6",
        dzh: "孩子哭了，她就可憐他，說：「這是希伯來人的一個孩子。」",
        den: "the baby cried. She had compassion on him, and said, “This is one of the Hebrews’ children.”" },
      { zh: "給他起名", en: "She Named Him Moses", ref: "2:10",
        dzh: "她給孩子起名叫摩西，意思說：「因我把他從水裡拉出來。」",
        den: "She named him Moses, and said, “Because I drew him out of the water.”" }
    ],
    traits: [
      { k: "strength", zh: "明知是希伯來人的孩子，仍然收養（2:6, 10）", en: "Adopted him though she knew he was a Hebrew child (2:6, 10)" },
      { k: "identity", zh: "法老的女兒，卻違背父親的命令（1:22；2:6）", en: "Pharaoh’s daughter, acting against her father’s decree (1:22; 2:6)" }
    ],
    lesson: {
      zh: "法老下令把所有希伯來男嬰丟進河裡（1:22），他自己的女兒卻在河邊救起一個。她一打開箱子，看見孩子哭，就動了憐憫；她知道這是希伯來人的孩子，仍然收養他。她給他起的名字「摩西」，在希伯來文與「拉出來」相近（2:10）。神使用一個埃及人的憐憫，把將來要拯救以色列的人，養在法老的宮中。這個故事裡的所有救人者：母親、姊姊、收生婆、公主，都是女人，而且都在權力的邊緣。",
      en: "Pharaoh decrees that every Hebrew baby boy be thrown into the river (1:22), and his own daughter pulls one out of it. When she opens the basket and sees the baby cry, she is moved to pity; she knows he is a Hebrew child, and she adopts him. The name she gives, Moses, sounds like the Hebrew “draw out” (2:10). God uses an Egyptian’s compassion to raise Israel’s future deliverer in Pharaoh’s own house. Every rescuer in this story, the mother, sister, midwives and princess, is a woman, and all stand at the edge of power."
    },
    quote: { ref: "2:6",
      zh: "她就可憐他",
      en: "She had compassion on him" },
    keyVerses: ["2:5", "2:6", "2:7", "2:8", "2:9", "2:10"],
    intro: {
      zh: "「這是希伯來人的一個孩子。」（2:6）經文沒有說出她的名字，也沒有說明她是哪一位法老的女兒（見於埃及的記載與出埃及年代的討論）。「摩西」是埃及語（「所生」，如 Thutmose）還是希伯來文，也有不同看法；2:10 給了一個希伯來文的解釋。",
      en: "“This is one of the Hebrews’ children” (2:6). The text doesn’t name her or say which Pharaoh was her father (a question tied to the date of the exodus). Whether “Moses” is an Egyptian name (“born of,” as in Thutmose) or Hebrew is also discussed; 2:10 gives a Hebrew explanation."
    },
    tip: {
      zh: "經文沒有說她的名字或哪位法老；「摩西」是埃及語還是希伯來文，有不同看法。",
      en: "The text names neither her nor her father; whether “Moses” is Egyptian or Hebrew is discussed."
    },
    related: ["jochebed", "miriam", "moses", "pharaoh_of_the_exodus"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "moses", book: "exodus", no: 5, kind: "person", type: "faith", rarity: 6,
    zh: "摩西", en: "Moses",
    tag: { zh: "耶和華與他面對面說話", en: "Spoke with Yahweh Face to Face" },
    role: { zh: "領以色列人出埃及的先知與領袖（2–40 章）", en: "The prophet and leader who brought Israel out of Egypt (chs. 2–40)" },
    ch: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 24, 25, 30, 31, 32, 33, 34, 35, 36, 38, 39, 40],
    names: ["摩西"],
    moves: [
      { zh: "從水裡拉出來", en: "Drawn Out of the Water", ref: "2:10",
        dzh: "她給孩子起名叫摩西，意思說：「因我把他從水裡拉出來。」",
        den: "She named him Moses, and said, “Because I drew him out of the water.”" },
      { zh: "與神面對面", en: "Face to Face", ref: "33:11",
        dzh: "耶和華與摩西面對面說話，好像人與朋友說話一般。",
        den: "Yahweh spoke to Moses face to face, as a man speaks to his friend." }
    ],
    traits: [
      { k: "strength", zh: "謙卑；為百姓代求，甚至願被塗抹（32:32）", en: "Humble; intercedes for the people, even offering to be blotted out (32:32)" },
      { k: "weakness", zh: "急躁易怒：殺埃及人（2:12）、摔碎法版（32:19）", en: "Hot-tempered: killed the Egyptian (2:12), smashed the tablets (32:19)" }
    ],
    lesson: {
      zh: "摩西在埃及宮中長大，四十歲因殺了一個埃及人而逃到米甸，作了牧羊人。到了燃燒的荊棘前，神說：「我要打發你去見法老」，他連續推辭：「我是甚麼人？」「我素日不是能言的人」「求你打發別人」（3:11；4:10, 13）。神沒有選一個準備好的人，而是選了一個「與神同在」的人（3:12）。他與法老對抗，領百姓過海，在西奈山接受律法，在金牛犢事件中為百姓代求。他終其一生是「僕人」，不是君王；他從來沒有想要屬於自己的國度。",
      en: "Moses grows up in Pharaoh’s house, flees to Midian at forty after killing an Egyptian, and becomes a shepherd. At the burning bush God says, “I will send you to Pharaoh,” and Moses objects again and again: “Who am I?” “I am not eloquent.” “Please send someone else” (3:11; 4:10, 13). God doesn’t choose a prepared man but one whom he will accompany (3:12). Moses confronts Pharaoh, leads the people through the sea, receives the law at Sinai, and pleads for the people after the golden calf. All his life he is a servant, not a king; he never seeks a kingdom of his own."
    },
    quote: { ref: "33:11",
      zh: "耶和華與摩西面對面說話，好像人與朋友說話一般",
      en: "Yahweh spoke to Moses face to face, as a man speaks to his friend" },
    keyVerses: ["2:10", "2:12", "2:15", "3:4", "3:10", "3:11", "3:12", "4:10", "4:13", "14:13", "14:31", "32:19", "32:32", "33:11", "34:29"],
    intro: {
      zh: "「耶和華與摩西面對面說話，好像人與朋友說話一般。」（33:11）傳統認為摩西寫了五經；許多學者認為五經經過編輯，各有看法。他的名字在新約是律法的代名詞（約 1:17），也與基督並列（來 3:1-6）。申命記 34:10 說：以後以色列中再沒有先知像摩西。",
      en: "“Yahweh spoke to Moses face to face, as a man speaks to his friend” (33:11). Tradition says Moses wrote the Pentateuch; many scholars think it was edited over time, and views differ. In the New Testament his name stands for the law (John 1:17) and he is compared with Christ (Heb 3:1–6). Deuteronomy 34:10 says no prophet in Israel has risen like Moses."
    },
    tip: {
      zh: "摩西是否寫了整個五經，有不同看法；他與基督的對照見約翰福音 1:17、希伯來書 3 章。",
      en: "Whether Moses wrote the whole Pentateuch is seen differently; his contrast with Christ is in John 1:17 and Hebrews 3."
    },
    related: ["aaron", "burning_bush_i_am", "ten_commandments", "pharaoh_of_the_exodus"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "burning_bush_i_am", book: "exodus", no: 6, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "燃燒的荊棘", en: "The Burning Bush",
    tag: { zh: "我是自有永有的", en: "I AM WHO I AM" },
    role: { zh: "神在何烈山向摩西顯現（3:1-15）", en: "God appears to Moses at Horeb (3:1–15)" },
    ch: [3, 6],
    passages: ["3:1-15", "6:2-8"],
    moves: [
      { zh: "我實在看見了", en: "I Have Surely Seen", ref: "3:7",
        dzh: "我的百姓在埃及所受的困苦，我實在看見了。",
        den: "I have surely seen the affliction of my people who are in Egypt, and have heard their cry because of their taskmasters" },
      { zh: "我是自有永有的", en: "I AM WHO I AM", ref: "3:14",
        dzh: "神對摩西說：「我是自有永有的」",
        den: "God said to Moses, “I AM WHO I AM,” and he said, “You shall tell the children of Israel this: ‘I AM has sent me to you.’”" }
    ],
    traits: [
      { k: "strength", zh: "聽見哀聲、記念所立的約（2:24；3:7）", en: "Hears the cry and remembers his covenant (2:24; 3:7)" },
      { k: "identity", zh: "「我是」：自有永有的神，也是列祖的神（3:6, 14）", en: "“I AM”: the self-existing God, and the God of the patriarchs (3:6, 14)" }
    ],
    lesson: {
      zh: "摩西在曠野牧羊，看見一叢荊棘著了火，卻沒有燒毀。神從荊棘裡呼叫：「摩西！摩西！」並吩咐他脫鞋，因為那裡是聖地（3:4-5）。神說了四件事：我是你列祖的神；我看見了，也聽見了；我要下來拯救；我要差遣你。摩西問神的名字，神回答：「我是自有永有的」（3:14），又說：「耶和華…是我的名，直到永遠」（3:15）。神不是遠遠的神，而是看見奴隸的苦、並要下來的神。",
      en: "Moses is shepherding in the wilderness when he sees a bush on fire that is not consumed. God calls from it, “Moses! Moses!” and tells him to take off his sandals, for the place is holy ground (3:4–5). God says four things: I am the God of your fathers; I have seen and heard; I have come down to deliver; I will send you. When Moses asks his name, God answers “I AM WHO I AM” (3:14) and adds that “Yahweh” is his name forever (3:15). This is not a distant God but one who sees slaves’ suffering and comes down."
    },
    quote: { ref: "3:14",
      zh: "我是自有永有的",
      en: "I AM WHO I AM" },
    keyVerses: ["3:2", "3:4", "3:5", "3:6", "3:7", "3:8", "3:10", "3:12", "3:14", "3:15", "6:6", "6:7"],
    intro: {
      zh: "「我是自有永有的」（3:14）的希伯來文 ’ehyeh ’asher ’ehyeh，可譯為「我是我所是」、「我是自有永有的」或「我將是我將是的」，各譯本與學者有不同讀法。「耶和華」（YHWH）與「我是」相連。耶穌在約翰福音說「我是」（約 8:58），聽的人明白他在宣稱什麼。",
      en: "The Hebrew of 3:14, ’ehyeh ’asher ’ehyeh, can be rendered “I AM WHO I AM,” “I am what I am,” or “I will be what I will be”; translations and scholars read it differently. “Yahweh” (YHWH) is linked to “I am.” When Jesus says “I am” in John (8:58), his hearers understand what he is claiming."
    },
    tip: {
      zh: "「我是自有永有的」可有不同譯法；「耶和華」的名字與「我是」相連。",
      en: "“I AM WHO I AM” can be translated several ways; the name “Yahweh” is linked to “I am.”"
    },
    related: ["moses", "jethro", "aaron", "passover"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "zipporah", book: "exodus", no: 7, kind: "person", type: "love", rarity: 2,
    zh: "西坡拉", en: "Zipporah",
    tag: { zh: "米甸祭司的女兒，摩西的妻子", en: "The Priest of Midian’s Daughter, Moses’ Wife" },
    role: { zh: "摩西的妻子（2:21-22；4:24-26；18:2-6）", en: "Moses’ wife (2:21–22; 4:24–26; 18:2–6)" },
    ch: [2, 4, 18],
    names: ["西坡拉"],
    moves: [
      { zh: "嫁給摩西", en: "Given to Moses", ref: "2:21",
        dzh: "那人把他的女兒西坡拉給摩西為妻。",
        den: "He gave Moses Zipporah, his daughter." },
      { zh: "為兒子行割禮", en: "Circumcised Her Son", ref: "4:25",
        dzh: "西坡拉就拿一塊火石，割下她兒子的陽皮。",
        den: "Then Zipporah took a flint, and cut off the foreskin of her son" }
    ],
    traits: [
      { k: "strength", zh: "在危急時刻立刻行動（4:25）", en: "Acts at once in a crisis (4:25)" },
      { k: "identity", zh: "米甸人，葉忒羅的女兒（2:16, 21）", en: "A Midianite, daughter of Jethro (2:16, 21)" }
    ],
    lesson: {
      zh: "摩西逃到米甸，在井邊幫祭司的七個女兒趕走牧人，後來娶了其中的西坡拉，生了兒子革舜（2:21-22）。在回埃及的路上，「耶和華遇見摩西，想要殺他」（4:24），西坡拉就拿火石割了兒子的陽皮，把血碰在摩西腳前（4:25）；摩西得救。這段經文是出埃及記最難解的幾節之一：為何遇見、為何要殺，各家有不同的讀法；一般的理解是，摩西沒有為兒子行割禮（創 17:14），而西坡拉做了該做的事。後來她與兩個兒子在葉忒羅處等待摩西（18:2-6）。",
      en: "Fleeing to Midian, Moses helps the priest’s seven daughters at the well and later marries Zipporah, who bears a son, Gershom (2:21–22). On the road back to Egypt, “Yahweh met him, and wanted to kill him” (4:24); Zipporah takes a flint, circumcises her son, and touches Moses’ feet with the blood (4:25), and he is spared. This is among the hardest passages in Exodus, and readers explain why and how differently; the usual view is that Moses had not circumcised his son (Gen 17:14) and Zipporah did what had to be done. Later she and her sons wait with Jethro for Moses (18:2–6)."
    },
    quote: { ref: "2:21",
      zh: "那人把他的女兒西坡拉給摩西為妻",
      en: "He gave Moses Zipporah, his daughter" },
    keyVerses: ["2:21", "2:22", "4:24", "4:25", "4:26", "18:2", "18:3", "18:6"],
    intro: {
      zh: "「耶和華在路上住宿的地方遇見摩西，想要殺他。」（4:24）這段經文的主詞是誰（摩西，還是他的兒子）、「血郎」是什麼意思，學者有許多不同看法。她是米甸人，米甸人在民數記後來成為以色列的敵人（民 31），但在出埃及記，米甸是收留摩西的地方。",
      en: "“Yahweh met him at a lodging place on the road and wanted to kill him” (4:24). Who is meant (Moses or his son) and what “bridegroom of blood” means scholars read in many ways. She was a Midianite; Midian later becomes Israel’s enemy (Num 31), but in Exodus it is the place that gave Moses shelter."
    },
    tip: {
      zh: "4:24-26 是出埃及記最難解的幾節之一，主詞與「血郎」的意思有不同讀法。",
      en: "4:24–26 is among the hardest passages in Exodus; its subject and “bridegroom of blood” are read in different ways."
    },
    related: ["moses", "jethro", "aaron", "burning_bush_i_am"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "aaron", book: "exodus", no: 8, kind: "person", type: "wisdom", rarity: 4,
    zh: "亞倫", en: "Aaron",
    tag: { zh: "摩西的口，也是第一位大祭司", en: "Moses’ Mouth and the First High Priest" },
    role: { zh: "摩西的哥哥、大祭司（4–40 章）", en: "Moses’ brother and the first high priest (chs. 4–40)" },
    ch: [4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 24, 27, 28, 29, 30, 31, 32, 34, 35, 38, 39, 40],
    names: ["亞倫"],
    moves: [
      { zh: "摩西的口", en: "Moses’ Mouth", ref: "4:16",
        dzh: "他要替你對百姓說話；你要以他當作口，他要以你當作神。",
        den: "He will be your spokesman to the people; and it will happen, that he will be to you a mouth, and you will be to him as God." },
      { zh: "鑄了一隻牛犢", en: "He Made the Calf", ref: "32:4",
        dzh: "亞倫從他們手裡接過來，鑄了一隻牛犢。",
        den: "He received what they handed him, fashioned it with an engraving tool, and made it a molten calf." }
    ],
    traits: [
      { k: "strength", zh: "能言，與摩西並肩站在法老面前（4:14；7:1-2）", en: "Eloquent; stood beside Moses before Pharaoh (4:14; 7:1–2)" },
      { k: "weakness", zh: "百姓一催逼，就替他們鑄了金牛犢（32:1-4）", en: "Under pressure, he made the golden calf (32:1–4)" }
    ],
    lesson: {
      zh: "摩西推辭說自己拙口笨舌，神就說：「不是有你的哥哥利未人亞倫嗎？」（4:14）亞倫成了摩西的「口」，在法老面前舉杖行神蹟，也在曠野與摩西一同領導百姓。在亞瑪力人的戰事中，他與戶珥扶著摩西的手（17:12）。他也是被神揀選、穿上聖衣的第一位大祭司（28–29 章）。然而在西奈山下，百姓催他做神像，他竟鑄了金牛犢，還對摩西解釋說「我把金子扔在火裡，這牛犢就出來了」（32:24）。他的故事提醒人：最能幹的僕人，也可能是最軟弱的。",
      en: "When Moses protests that he is slow of speech, God says, “What about Aaron, your brother, the Levite?” (4:14). Aaron becomes Moses’ “mouth,” lifting the rod before Pharaoh and leading the people with him. In the battle with Amalek he and Hur hold up Moses’ hands (17:12). He is also the first high priest, chosen and clothed in the holy garments (chs. 28–29). Yet at the foot of Sinai, when the people press him for gods, he fashions the golden calf and tells Moses, “I threw it into the fire, and out came this calf” (32:24). His story shows that a gifted servant can also be a weak one."
    },
    quote: { ref: "4:14",
      zh: "不是有你的哥哥利未人亞倫嗎？我知道他是能言的",
      en: "What about Aaron, your brother, the Levite? I know that he can speak well" },
    keyVerses: ["4:14", "4:16", "7:1", "7:2", "17:12", "28:1", "28:3", "29:44", "32:1", "32:4", "32:24"],
    intro: {
      zh: "「他要替你對百姓說話。」（4:16）亞倫是利未人，是祭司職任的開始；他的子孫世代作祭司。他在金牛犢事件中的責任，經文寫得很坦白（32:21-25）；他的下一個故事在利未記 10 章。",
      en: "“He will be your spokesman to the people” (4:16). Aaron, a Levite, begins the priesthood, and his descendants serve as priests. The text is frank about his part in the golden calf (32:21–25); his next story is in Leviticus 10."
    },
    tip: {
      zh: "亞倫的家是祭司職任的開始；他在金牛犢事件的責任，經文寫得很坦白。",
      en: "Aaron’s house begins the priesthood; the text is candid about his part in the golden calf."
    },
    related: ["moses", "miriam", "golden_calf", "the_tabernacle"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "pharaoh_of_the_exodus", book: "exodus", no: 9, kind: "person", type: "power", rarity: 4,
    zh: "法老", en: "Pharaoh",
    tag: { zh: "耶和華是誰，使我聽他的話？", en: "Who Is Yahweh, That I Should Listen?" },
    role: { zh: "埃及的王，拒絕讓以色列人離開（1–15 章）", en: "The king of Egypt who refused to let Israel go (chs. 1–15)" },
    ch: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 18],
    names: ["法老"],
    moves: [
      { zh: "我不認識耶和華", en: "I Don’t Know Yahweh", ref: "5:2",
        dzh: "耶和華是誰，使我聽他的話，容以色列人去呢？我不認識耶和華。",
        den: "Who is Yahweh, that I should listen to his voice to let Israel go? I don’t know Yahweh, and moreover I will not let Israel go." },
      { zh: "終於放人", en: "Let Them Go", ref: "12:31",
        dzh: "夜間，法老召了摩西、亞倫來，說：「起來！從我民中出去！」",
        den: "“Rise up, get out from among my people, both you and the children of Israel; and go, serve Yahweh, as you have said!" }
    ],
    traits: [
      { k: "strength", zh: "掌握一個強大帝國的權力與軍隊（14:6-9）", en: "Held a mighty empire’s power and army (14:6–9)" },
      { k: "weakness", zh: "一再口頭答應，災過了又反悔（8:15, 32；9:34）", en: "Promised, then took it back each time the plague passed (8:15, 32; 9:34)" }
    ],
    lesson: {
      zh: "出埃及記沒有說出法老的名字，只用他的職銜；在聖經的眼中，他的「名」不值得記下。他對摩西的第一句話是：「耶和華是誰，使我聽他的話？」（5:2）他不但不讓百姓去，還加重他們的工作。在十災中，經文一方面說「法老硬著心」（8:15, 32；9:34），另一方面說「耶和華使法老的心剛硬」（9:12；10:1）。最後長子被擊殺的夜裡，他讓他們走，隨即又反悔，追到海邊，被海水淹沒（14）。",
      en: "Exodus never names Pharaoh, only his title; the Bible leaves his name unremembered. His first words to Moses are, “Who is Yahweh, that I should listen to his voice?” (5:2). He not only refuses but makes the labor harder. Through the plagues the text says both that “Pharaoh hardened his heart” (8:15, 32; 9:34) and that “Yahweh hardened Pharaoh’s heart” (9:12; 10:1). On the night the firstborn die he lets Israel go, then changes his mind, pursues them to the sea, and is swallowed by the waters (ch. 14)."
    },
    quote: { ref: "5:2",
      zh: "耶和華是誰，使我聽他的話，容以色列人去呢？我不認識耶和華",
      en: "Who is Yahweh, that I should listen to his voice to let Israel go? I don’t know Yahweh" },
    keyVerses: ["1:8", "1:22", "5:2", "7:13", "8:15", "9:12", "9:16", "10:1", "12:31", "14:5", "14:8"],
    intro: {
      zh: "「我叫你存立，是特要向你顯我的大能，並要使我的名傳遍天下。」（9:16）法老是哪一位，因出埃及的年代而有不同看法（如拉美西斯二世、圖特摩斯三世等）。「心剛硬」是神的主權還是法老的選擇，經文兩方面都說，基督徒有不同的強調（羅 9:17）。",
      en: "“For this cause I have made you stand: to show you my power, and that my name may be declared throughout all the earth” (9:16). Which Pharaoh he was depends on the date of the exodus (Ramesses II, Thutmose III and others are suggested). Whether the “hardening” is God’s sovereignty or Pharaoh’s choice the text says both, and Christians stress them differently (Rom 9:17)."
    },
    tip: {
      zh: "法老是哪一位，因出埃及的年代而有不同看法；「心剛硬」是神的主權還是他自己的選擇，經文兩面都說。",
      en: "Which Pharaoh is meant depends on the date of the exodus; the “hardening” is described as both God’s act and Pharaoh’s own."
    },
    related: ["moses", "ten_plagues", "crossing_the_red_sea", "pharaohs_daughter"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "ten_plagues", book: "exodus", no: 10, kind: "other", type: "power", rarity: 4,
    zh: "十災", en: "The Ten Plagues",
    tag: { zh: "埃及人就要知道我是耶和華", en: "The Egyptians Shall Know That I Am Yahweh" },
    role: { zh: "神藉災禍審判埃及（7:14–12:30）", en: "God’s judgments on Egypt (7:14–12:30)" },
    ch: [7, 8, 9, 10, 11, 12],
    passages: ["7:14-25", "8:1-32", "9:1-35", "10:1-29", "11:1-10", "12:29-30"],
    moves: [
      { zh: "黑暗三天", en: "Three Days of Darkness", ref: "10:22",
        dzh: "摩西向天伸杖，埃及遍地就烏黑了三天。",
        den: "Moses stretched out his hand toward the sky, and there was a thick darkness in all the land of Egypt for three days." },
      { zh: "長子之災", en: "The Firstborn", ref: "12:30",
        dzh: "在埃及有大哀號，無一家不死一個人的。",
        den: "there was a great cry in Egypt, for there was not a house where there was not one dead." }
    ],
    traits: [
      { k: "strength", zh: "針對埃及的神與自然，逐步加重（12:12）", en: "Aimed at Egypt’s gods and nature, growing in severity (12:12)" },
      { k: "identity", zh: "不是為了報復，而是要人知道「我是耶和華」（7:5）", en: "Not for vengeance but so that they would know “I am Yahweh” (7:5)" }
    ],
    lesson: {
      zh: "十災依次是：血、青蛙、虱子、蒼蠅、畜疫、瘡、冰雹、蝗蟲、黑暗、長子。多數災害是埃及人熟悉的自然現象，卻在時間、範圍與預告上超乎尋常。每一災都在針對埃及人所敬拜的某些力量（尼羅河、日頭、牲畜…），神說：「我要敗壞埃及一切的神」（12:12）。有幾災把以色列人的地區區分出來（8:22；9:4；10:23：「惟有以色列人家中都有亮光」）。這是一場關於「誰是真神」的對決，也是一場釋放奴隸的審判。",
      en: "The plagues run in order: blood, frogs, gnats, flies, livestock disease, boils, hail, locusts, darkness, and the death of the firstborn. Many are natural events familiar in Egypt, yet extraordinary in timing, scope and prediction. Each strikes at something Egypt revered (the Nile, the sun, the herds), and God says, “Against all the gods of Egypt I will execute judgments” (12:12). Several plagues spare Israel’s region (8:22; 9:4; 10:23: “all the children of Israel had light in their dwellings”). It is a contest over who is God, and a judgment that frees slaves."
    },
    quote: { ref: "7:5",
      zh: "埃及人就要知道我是耶和華",
      en: "The Egyptians shall know that I am Yahweh" },
    keyVerses: ["7:5", "7:20", "8:22", "9:4", "9:16", "10:22", "10:23", "11:5", "12:12", "12:29", "12:30"],
    intro: {
      zh: "「我伸手攻擊埃及…埃及人就要知道我是耶和華。」（7:5）十災與自然現象的關係（神蹟，還是神藉自然運行）、埃及行法術的人（7:11）為何也能行一些事，有不同的讀法。長子被擊殺的事，是整卷書最沉重的一刻，經文並沒有輕描淡寫（12:30）。",
      en: "“The Egyptians shall know that I am Yahweh, when I stretch out my hand on Egypt” (7:5). How the plagues relate to natural events (miracle, or God working through nature), and how Egypt’s magicians (7:11) could do some of the same things, are read differently. The death of the firstborn is the heaviest moment in the book, and the text doesn’t soften it (12:30)."
    },
    tip: {
      zh: "十災與自然現象的關係、埃及術士為何也能行一些事，有不同的讀法。",
      en: "How the plagues relate to natural events and why Egypt’s magicians could match some of them are read differently."
    },
    related: ["pharaoh_of_the_exodus", "moses", "passover", "aaron"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "passover", book: "exodus", no: 11, kind: "other", type: "faith", rarity: 5,
    zh: "逾越節", en: "The Passover",
    tag: { zh: "我一見這血，就越過你們去", en: "When I See the Blood, I Will Pass Over You" },
    role: { zh: "羔羊的血與出埃及的夜晚（12:1-30）", en: "The lamb’s blood and the night of the exodus (12:1–30)" },
    ch: [11, 12, 13],
    passages: ["12:1-14", "12:21-30", "13:3-10"],
    moves: [
      { zh: "血作記號", en: "The Blood as a Sign", ref: "12:13",
        dzh: "我一見這血，就越過你們去。",
        den: "The blood shall be to you for a token on the houses where you are: and when I see the blood, I will pass over you" },
      { zh: "世世代代記念", en: "A Memorial Forever", ref: "12:14",
        dzh: "你們要記念這日，守為耶和華的節，作為永遠的定例。",
        den: "This day shall be to you for a memorial, and you shall keep it a feast to Yahweh: throughout your generations you shall keep it a feast by an ordinance forever." }
    ],
    traits: [
      { k: "strength", zh: "以血與信心把審判隔在門外（12:7, 13, 22-23）", en: "Blood and faith keep judgment outside the door (12:7, 13, 22–23)" },
      { k: "identity", zh: "以色列一年一度的記念，兒女要問「這是甚麼意思」（12:26）", en: "Israel’s yearly memorial; children ask “What does this mean?” (12:26)" }
    ],
    lesson: {
      zh: "在長子之災的前夕，神吩咐以色列各家取一隻沒有殘疾的羔羊，在本月十四日黃昏宰殺，把血塗在門框和門楣上，當夜烤了羊肉，與無酵餅、苦菜一同吃，腰間束帶、手中拿杖，好像隨時要上路（12:3-11）。神說：「我一見這血，就越過你們去」（12:13）。那夜之後，他們得以離開。逾越節從此成為以色列最重要的節日，父母要向孩子講述：「這是獻給耶和華逾越節的祭」（12:27）。新約把基督稱為「我們逾越節的羔羊」（林前 5:7）。",
      en: "On the eve of the last plague God tells each household to take an unblemished lamb, slaughter it at twilight on the fourteenth day, put its blood on the doorposts and lintel, and eat it roasted that night with unleavened bread and bitter herbs, with belts fastened and staff in hand, ready to go (12:3–11). God says, “When I see the blood, I will pass over you” (12:13). After that night they leave. Passover becomes Israel’s central feast, and parents tell the children, “It is the sacrifice of Yahweh’s Passover” (12:27). The New Testament calls Christ “our Passover” lamb (1 Cor 5:7)."
    },
    quote: { ref: "12:13",
      zh: "我一見這血，就越過你們去",
      en: "when I see the blood, I will pass over you" },
    keyVerses: ["12:3", "12:5", "12:7", "12:11", "12:12", "12:13", "12:14", "12:26", "12:27", "12:29", "13:8"],
    intro: {
      zh: "「這是獻給耶和華逾越節的祭。當以色列人在埃及的時候，他擊殺埃及人，越過以色列人的房屋，救了我們各家。」（12:27）「逾越」（pesach）有「越過」與「保護」之意，確切的詞源有不同看法。新約把耶穌的受難與逾越節相連（約 1:29；林前 5:7；彼前 1:19），最後晚餐也在逾越節期間。",
      en: "“It is the sacrifice of Yahweh’s Passover, who passed over the houses of the children of Israel in Egypt, when he struck the Egyptians, and spared our houses” (12:27). The Hebrew pesach is linked to “pass over” and “protect”; its exact origin is debated. The New Testament connects Jesus’ death with Passover (John 1:29; 1 Cor 5:7; 1 Pet 1:19), and the Last Supper falls in Passover season."
    },
    tip: {
      zh: "「逾越」的詞源有不同看法；新約把耶穌的受難與逾越節相連。",
      en: "The origin of “pesach” is debated; the New Testament ties Jesus’ death to Passover."
    },
    related: ["moses", "ten_plagues", "crossing_the_red_sea", "pharaoh_of_the_exodus"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "crossing_the_red_sea", book: "exodus", no: 12, kind: "other", type: "power", rarity: 5,
    zh: "過紅海", en: "Crossing the Sea",
    tag: { zh: "耶和華必為你們爭戰", en: "Yahweh Will Fight for You" },
    role: { zh: "海分開，以色列人走乾地（14–15 章）", en: "The sea divided; Israel crosses on dry ground (chs. 14–15)" },
    ch: [14, 15],
    passages: ["14:5-31", "15:1-21"],
    moves: [
      { zh: "只管站住", en: "Stand Still", ref: "14:13",
        dzh: "不要懼怕，只管站住！看耶和華今天向你們所要施行的救恩。",
        den: "Don’t be afraid. Stand still, and see the salvation of Yahweh, which he will work for you today" },
      { zh: "水成了牆", en: "Walls of Water", ref: "14:22",
        dzh: "以色列人下海中走乾地，水在他們的左右作了牆垣。",
        den: "The children of Israel went into the middle of the sea on the dry ground, and the waters were a wall to them on their right hand, and on their left." }
    ],
    traits: [
      { k: "strength", zh: "神親自爭戰，百姓只要站住（14:14）", en: "God himself fights; the people need only stand still (14:14)" },
      { k: "identity", zh: "舊約的「拯救」原型：脫離奴役（15:2）", en: "The Old Testament’s pattern of salvation: freed from slavery (15:2)" }
    ],
    lesson: {
      zh: "以色列人剛離開埃及，法老就後悔了，帶著戰車追上來，百姓夾在海與追兵之間，就向摩西埋怨。摩西說：「不要懼怕，只管站住！看耶和華今天向你們所要施行的救恩」（14:13）。神使大東風吹了一夜，海水分開，以色列人走乾地過去，水在左右作了牆；埃及的軍兵追進去，水又合起來（14:21-28）。「以色列人看見耶和華向埃及人所行的大事，就敬畏耶和華，又信服他和他的僕人摩西」（14:31）。接著是全書第一首大詩：摩西之歌（15 章）。",
      en: "Israel has barely left Egypt when Pharaoh changes his mind and pursues them with chariots; the people, trapped between sea and army, blame Moses. He says, “Don’t be afraid. Stand still, and see the salvation of Yahweh” (14:13). A strong east wind blows all night, the sea is divided, Israel crosses on dry ground with walls of water on both sides, and the waters close over the pursuing Egyptians (14:21–28). “Israel saw the great work which Yahweh did to the Egyptians, and the people feared Yahweh; and they believed in Yahweh, and in his servant Moses” (14:31). Then comes the book’s first great poem, the Song of Moses (ch. 15)."
    },
    quote: { ref: "14:14",
      zh: "耶和華必為你們爭戰；你們只管靜默，不要作聲",
      en: "Yahweh will fight for you, and you shall be still" },
    keyVerses: ["14:10", "14:13", "14:14", "14:21", "14:22", "14:30", "14:31", "15:1", "15:2", "15:3"],
    intro: {
      zh: "「耶和華必為你們爭戰；你們只管靜默，不要作聲。」（14:14）「紅海」的希伯來文是 yam suph（蘆葦海），確實位置與過海的地點，有北部的湖區、蘇伊士灣等不同看法；風與水的作用，是神蹟還是神藉自然運行，也有不同讀法。新約以過海為洗禮的預表（林前 10:1-2）。",
      en: "“Yahweh will fight for you, and you shall be still” (14:14). The Hebrew is yam suph (“Sea of Reeds”); the exact place of the crossing, whether lakes in the north, the Gulf of Suez or elsewhere, is debated, as is whether the wind and water are miracle or God working through nature. The New Testament reads the crossing as a figure of baptism (1 Cor 10:1–2)."
    },
    tip: {
      zh: "過海的確實地點有不同看法；新約把過海視為洗禮的預表。",
      en: "The exact crossing place is debated; the New Testament sees it as a figure of baptism."
    },
    related: ["moses", "miriam", "pillar_of_cloud_and_fire", "pharaoh_of_the_exodus"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "pillar_of_cloud_and_fire", book: "exodus", no: 13, kind: "heavenly", type: "heaven", rarity: 4,
    zh: "雲柱與火柱", en: "Pillar of Cloud & Fire",
    tag: { zh: "日間雲柱，夜間火柱", en: "Cloud by Day, Fire by Night" },
    role: { zh: "神與百姓同行的記號（13:21-22；14:19-24；40:34-38）", en: "The sign of God going with his people (13:21–22; 14:19–24; 40:34–38)" },
    ch: [13, 14, 40],
    passages: ["13:21-22", "14:19-24", "40:34-38"],
    moves: [
      { zh: "領路", en: "Leading the Way", ref: "13:21",
        dzh: "日間，耶和華在雲柱中領他們的路；夜間，在火柱中光照他們。",
        den: "Yahweh went before them by day in a pillar of cloud, to lead them on their way, and by night in a pillar of fire, to give them light" },
      { zh: "總不離開", en: "Never Departing", ref: "13:22",
        dzh: "日間雲柱，夜間火柱，總不離開百姓的面前。",
        den: "the pillar of cloud by day, and the pillar of fire by night, didn’t depart from before the people." }
    ],
    traits: [
      { k: "strength", zh: "日夜同在，隔開追兵（14:19-20）", en: "Present day and night; stood between Israel and the pursuers (14:19–20)" },
      { k: "identity", zh: "神的榮光，後來停在帳幕之上（40:34-38）", en: "God’s glory, later resting on the tabernacle (40:34–38)" }
    ],
    lesson: {
      zh: "離開埃及後，神沒有只給他們一個方向，而是親自同行：日間是雲柱，夜間是火柱，總不離開百姓的面前（13:21-22）。在海邊，雲柱移到以色列人後面，成了他們與埃及軍隊之間的屏障：對埃及人是黑暗，對以色列人卻是光（14:19-20）。出埃及記的結尾，同一朵雲遮蓋了新造的帳幕，耶和華的榮光充滿其中；雲彩起來，他們就拔營，雲彩不起來，就不行走（40:34-37）。",
      en: "After leaving Egypt, God gives Israel more than a direction: he goes with them, in a pillar of cloud by day and a pillar of fire by night, never departing from before the people (13:21–22). At the sea the pillar moves behind Israel, a barrier between them and Egypt’s army: darkness for the Egyptians, light for Israel (14:19–20). At the end of the book the same cloud covers the newly built tabernacle and Yahweh’s glory fills it; when the cloud lifts the people move, and when it stays they stay (40:34–37)."
    },
    quote: { ref: "13:22",
      zh: "日間雲柱，夜間火柱，總不離開百姓的面前",
      en: "the pillar of cloud by day, and the pillar of fire by night, didn’t depart from before the people" },
    keyVerses: ["13:21", "13:22", "14:19", "14:20", "14:24", "40:34", "40:35", "40:36", "40:37", "40:38"],
    intro: {
      zh: "「耶和華在雲柱中領他們的路。」（13:21）「雲」與「火」在聖經中多次是神臨在的記號（西奈山：19:16-18；以賽亞書 4:5；使徒行傳 2:3）。雲彩與火焰是否是自然現象，經文用神的臨在來描述，不作解釋。",
      en: "“Yahweh went before them by day in a pillar of cloud” (13:21). Cloud and fire are repeated signs of God’s presence in Scripture (Sinai, 19:16–18; Isa 4:5; Acts 2:3). The text describes them as God’s presence and doesn’t explain them as natural phenomena."
    },
    tip: {
      zh: "雲與火是聖經中神臨在的重複記號，從出埃及記到使徒行傳。",
      en: "Cloud and fire are repeated signs of God’s presence, from Exodus to Acts."
    },
    related: ["the_tabernacle", "crossing_the_red_sea", "mount_sinai", "moses"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "manna_from_heaven", book: "exodus", no: 14, kind: "other", type: "harvest", rarity: 4,
    zh: "嗎哪", en: "Manna from Heaven",
    tag: { zh: "這就是耶和華給你們吃的食物", en: "It Is the Bread Which Yahweh Has Given You" },
    role: { zh: "曠野四十年的供應（16 章）", en: "Forty years of provision in the wilderness (ch. 16)" },
    ch: [16],
    passages: ["16:1-36"],
    moves: [
      { zh: "從天降糧", en: "Bread from the Sky", ref: "16:4",
        dzh: "我要將糧食從天降給你們。百姓可以出去，每天收每天的分。",
        den: "Behold, I will rain bread from the sky for you, and the people shall go out and gather a day’s portion every day" },
      { zh: "這是甚麼呢？", en: "What Is It?", ref: "16:15",
        dzh: "以色列人看見，不知道是甚麼，就彼此對問說：「這是甚麼呢？」",
        den: "When the children of Israel saw it, they said to one another, “What is it?” For they didn’t know what it was." }
    ],
    traits: [
      { k: "strength", zh: "每天足夠，多收的不多，少收的不缺（16:18）", en: "Enough for each day; the one who gathered much had no excess (16:18)" },
      { k: "identity", zh: "「嗎哪」意為「這是甚麼？」；吃了四十年（16:15, 35）", en: "“Manna” sounds like “What is it?”; eaten forty years (16:15, 35)" }
    ],
    lesson: {
      zh: "離開埃及才一個半月，百姓就想念「肉鍋旁邊」的日子，向摩西和亞倫埋怨：「你們將我們領出來，到這曠野，是要叫這全會眾都餓死啊」（16:3）。神的回答是：「我要將糧食從天降給你們」（16:4）。每天早晨，地面上有如白霜的小圓物，他們問：「這是甚麼呢？」（16:15）那就是嗎哪。規矩是：每人每天收一份，不可留到早晨；第六天收兩份，第七天安息日不收。這是以色列在安息日誡命頒布之前，已經學到的一課：信靠神的每日供應（16:23-30）。耶穌在約翰福音 6 章說：自己是從天上降下來的糧。",
      en: "A month and a half out of Egypt the people already miss “the meat pots” and complain to Moses and Aaron, “you have brought us out into this wilderness, to kill this whole assembly with hunger” (16:3). God’s answer: “I will rain bread from the sky for you” (16:4). Each morning there is a small round thing like frost on the ground, and they ask, “What is it?” (16:15). That is manna. The rule: gather a day’s portion, none to keep until morning; on the sixth day gather double; on the seventh, the Sabbath, none falls. Before the Sabbath commandment is given at Sinai, they learn to trust God’s daily supply (16:23–30). In John 6 Jesus calls himself the bread that came down from heaven."
    },
    quote: { ref: "16:15",
      zh: "這就是耶和華給你們吃的食物",
      en: "It is the bread which Yahweh has given you to eat" },
    keyVerses: ["16:3", "16:4", "16:14", "16:15", "16:18", "16:23", "16:31", "16:35"],
    intro: {
      zh: "「以色列人吃嗎哪共四十年，直到進了有人居住之地。」（16:35）「嗎哪」（man hu）有「這是甚麼」之意。它是否與自然界的某種分泌物相關，經文用神的供應來描述，並不作解釋。約翰福音 6:31-35 把嗎哪與耶穌的「生命的糧」相連。",
      en: "“The children of Israel ate the manna forty years, until they came to an inhabited land” (16:35). “Manna” (man hu) sounds like “What is it?” Whether it relates to some natural substance the text doesn’t explain; it describes it as God’s provision. John 6:31–35 connects manna with Jesus as the “bread of life.”"
    },
    tip: {
      zh: "「嗎哪」意為「這是甚麼」；約翰福音 6 章把嗎哪與耶穌「生命的糧」相連。",
      en: "“Manna” echoes “What is it?”; John 6 links manna with Jesus as the bread of life."
    },
    related: ["water_from_the_rock", "moses", "aaron", "mount_sinai"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "water_from_the_rock", book: "exodus", no: 15, kind: "other", type: "harvest", rarity: 3,
    zh: "磐石出水", en: "Water from the Rock",
    tag: { zh: "你要擊打磐石，水必流出", en: "Strike the Rock, and Water Will Come Out" },
    role: { zh: "在何烈山的磐石出水（17:1-7）", en: "Water from the rock at Horeb (17:1–7)" },
    ch: [15, 17],
    passages: ["15:22-27", "17:1-7"],
    moves: [
      { zh: "耶和華是否在我們中間", en: "Is Yahweh Among Us?", ref: "17:7",
        dzh: "他們因以色列人爭鬧，並試探耶和華，就給那地方起名叫瑪撒和米利巴。",
        den: "He called the name of the place Massah, and Meribah, because of the quarrel of the children of Israel" },
      { zh: "擊打磐石", en: "Strike the Rock", ref: "17:6",
        dzh: "你要擊打磐石，從磐石裡必有水流出來，使百姓可以喝。",
        den: "You shall strike the rock, and water will come out of it, that the people may drink." }
    ],
    traits: [
      { k: "strength", zh: "在乾旱之地從磐石供水（17:6）", en: "Water from rock in a dry place (17:6)" },
      { k: "weakness", zh: "百姓說：「耶和華是在我們中間不是？」（17:7）", en: "The people ask, “Is Yahweh among us, or not?” (17:7)" }
    ],
    lesson: {
      zh: "在瑪拉，苦水被神指示的一根樹枝變甜（15:25）；在利非訂，沒有水，百姓與摩西爭鬧，說：「你為甚麼把我們從埃及領上來，使我們和我們的兒女、牲畜都渴死呢？」（17:3）神吩咐摩西拿著杖，帶幾個長老走到何烈的磐石前：「我必在何烈的磐石那裡，站在你面前。你要擊打磐石，從磐石裡必有水流出來」（17:6）。那地方被叫做瑪撒（試探）、米利巴（爭鬧）。保羅在哥林多前書 10:4 說，那磐石是基督。",
      en: "At Marah, bitter water is made sweet when God shows Moses a piece of wood (15:25). At Rephidim there is no water, and the people quarrel with Moses: “Why have you brought us up out of Egypt, to kill us and our children and our livestock with thirst?” (17:3). God tells Moses to take his rod and some elders to the rock at Horeb: “I will stand before you there on the rock in Horeb. You shall strike the rock, and water will come out of it” (17:6). The place is named Massah (testing) and Meribah (quarrel). Paul says in 1 Corinthians 10:4 that the rock was Christ."
    },
    quote: { ref: "17:6",
      zh: "你要擊打磐石，從磐石裡必有水流出來，使百姓可以喝",
      en: "You shall strike the rock, and water will come out of it, that the people may drink" },
    keyVerses: ["15:23", "15:25", "15:26", "17:1", "17:2", "17:3", "17:5", "17:6", "17:7"],
    intro: {
      zh: "「耶和華是在我們中間不是？」（17:7）民數記 20 章還有第二次磐石出水，摩西因為擊打（而不是對磐石說話），沒有被允許進入應許地；兩次事件的關係有不同讀法。",
      en: "“Is Yahweh among us, or not?” (17:7). Numbers 20 has a second water-from-the-rock story, in which Moses strikes (rather than speaks to) the rock and is barred from the promised land; how the two events relate is read differently."
    },
    tip: {
      zh: "民數記 20 章有第二次磐石出水，兩次事件的關係有不同讀法。",
      en: "Numbers 20 has a second water-from-the-rock story; how the two relate is read differently."
    },
    related: ["manna_from_heaven", "moses", "amalek_and_raised_hands", "mount_sinai"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "amalek_and_raised_hands", book: "exodus", no: 16, kind: "other", type: "power", rarity: 3,
    zh: "舉起的雙手", en: "The Raised Hands",
    tag: { zh: "摩西何時舉手，以色列就得勝", en: "When Moses Held Up His Hand, Israel Prevailed" },
    role: { zh: "與亞瑪力人之戰（17:8-16）", en: "The battle with Amalek (17:8–16)" },
    ch: [17],
    passages: ["17:8-16"],
    moves: [
      { zh: "舉手與垂手", en: "Hands Up, Hands Down", ref: "17:11",
        dzh: "摩西何時舉手，以色列人就得勝，何時垂手，亞瑪力人就得勝。",
        den: "When Moses held up his hand, Israel prevailed. When he let down his hand, Amalek prevailed." },
      { zh: "亞倫與戶珥扶著", en: "Aaron and Hur Held Him Up", ref: "17:12",
        dzh: "亞倫與戶珥扶著他的手，一個在這邊，一個在那邊。",
        den: "Aaron and Hur held up his hands, the one on the one side, and the other on the other side." }
    ],
    traits: [
      { k: "strength", zh: "合力：摩西、亞倫、戶珥與約書亞（17:9-12）", en: "Teamwork: Moses, Aaron, Hur and Joshua (17:9–12)" },
      { k: "identity", zh: "以色列出埃及後的第一場戰爭（17:8）", en: "Israel’s first battle after the exodus (17:8)" }
    ],
    lesson: {
      zh: "亞瑪力人在利非訂攻擊以色列人（申 25:17-18 說他們專攻掉隊、疲乏的人）。摩西吩咐約書亞：「你為我們選出人來，出去與亞瑪力人爭戰」，他自己則帶著杖站在山頂上（17:9）。摩西舉手，以色列人就得勝；垂手，亞瑪力人就得勝。他的手發沉，亞倫與戶珥搬了石頭，扶著他的手，直到日落（17:12）。摩西築了一座壇，起名「耶和華是我的旌旗」（17:15）。這一幕所說的是：爭戰在地上，勝利卻靠上頭；而領袖也需要同伴扶持。",
      en: "The Amalekites attack at Rephidim (Deut 25:17–18 says they struck the stragglers and weary). Moses tells Joshua, “Choose men for us, and go out, fight with Amalek,” while he himself stands on the hilltop with the rod of God in his hand (17:9). When Moses holds up his hand Israel prevails; when he lets it down Amalek prevails. His hands grow heavy, so Aaron and Hur put a stone under him and hold up his hands until sunset (17:12). Moses builds an altar and names it “Yahweh is my banner” (17:15). The battle is on the ground, but the victory comes from above, and even a leader needs people to hold him up."
    },
    quote: { ref: "17:11",
      zh: "摩西何時舉手，以色列人就得勝，何時垂手，亞瑪力人就得勝",
      en: "When Moses held up his hand, Israel prevailed. When he let down his hand, Amalek prevailed." },
    keyVerses: ["17:8", "17:9", "17:10", "17:11", "17:12", "17:13", "17:14", "17:15", "17:16"],
    intro: {
      zh: "「摩西的手發沉，他們就搬石頭來，放在他以下，他就坐在上面。」（17:12）這是約書亞第一次在經文中出現。「我必將亞瑪力的名號從天下全然塗抹」（17:14）的審判，在後來的歷史（撒上 15 章）引起許多討論。",
      en: "“Moses’ hands were heavy; and they took a stone, and put it under him, and he sat on it” (17:12). Here Joshua first appears. The judgment on Amalek (17:14, “I will utterly blot out the memory of Amalek”) is discussed at length in later history (1 Sam 15)."
    },
    tip: {
      zh: "這是約書亞第一次出現；對亞瑪力的審判在撒母耳記上 15 章再次出現。",
      en: "This is Joshua’s first appearance; the judgment on Amalek returns in 1 Samuel 15."
    },
    related: ["moses", "aaron", "water_from_the_rock", "mount_sinai"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "jethro", book: "exodus", no: 17, kind: "person", type: "wisdom", rarity: 3,
    zh: "葉忒羅", en: "Jethro",
    tag: { zh: "你這做的不好", en: "The Thing You Do Is Not Good" },
    role: { zh: "米甸祭司、摩西的岳父（2–4 章；18 章）", en: "The priest of Midian, Moses’ father-in-law (chs. 2–4; 18)" },
    ch: [3, 4, 18],
    names: ["葉忒羅"],
    moves: [
      { zh: "你獨自辦理不了", en: "Too Heavy for You Alone", ref: "18:18",
        dzh: "你和這些百姓必都疲憊；因為這事太重，你獨自一人辦理不了。",
        den: "You will surely wear away, both you, and this people that is with you; for the thing is too heavy for you." },
      { zh: "揀選有才能的人", en: "Choose Able Men", ref: "18:21",
        dzh: "從百姓中揀選有才能的人，就是敬畏神、誠實無妄、恨不義之財的人。",
        den: "provide out of all the people able men which fear God: men of truth, hating unjust gain" }
    ],
    traits: [
      { k: "strength", zh: "看出問題，提出可行的辦法（18:17-23）", en: "Saw the problem and gave a workable plan (18:17–23)" },
      { k: "identity", zh: "非以色列人的祭司，卻向耶和華獻祭（18:10-12）", en: "A priest outside Israel, who praises Yahweh and offers sacrifice (18:10–12)" }
    ],
    lesson: {
      zh: "葉忒羅（也稱流珥，2:18）先在摩西逃亡時收留他，把女兒嫁給他。聽見神為以色列所行的事之後，他帶著西坡拉和兩個孫子到曠野探訪摩西，說：「耶和華比萬神都大」（18:11），並獻祭，與亞倫和長老一同在神面前吃飯。第二天，他看見摩西從早到晚坐著審判百姓，就說：「你這做的不好…因為這事太重，你獨自一人辦理不了」（18:17-18）。他提出的辦法：設立千夫長、百夫長、五十夫長、十夫長，大事上報，小事自理。摩西「聽從了」（18:24）：這是一位領袖肯接受外人的忠告。",
      en: "Jethro (also called Reuel, 2:18) first shelters Moses in his flight and gives him his daughter. After hearing what God did for Israel, he brings Zipporah and her two sons to meet Moses in the wilderness and says, “Now I know that Yahweh is greater than all gods” (18:11); he offers sacrifice and eats before God with Aaron and the elders. The next day he sees Moses sitting from morning to evening to judge the people and says, “The thing that you do is not good… for the thing is too heavy for you” (18:17–18). His plan: appoint rulers of thousands, hundreds, fifties and tens, bringing only the great matters to Moses. Moses “listened” (18:24): a leader willing to take counsel from an outsider."
    },
    quote: { ref: "18:18",
      zh: "你和這些百姓必都疲憊；因為這事太重，你獨自一人辦理不了",
      en: "for the thing is too heavy for you" },
    keyVerses: ["3:1", "4:18", "18:1", "18:9", "18:11", "18:17", "18:18", "18:21", "18:22", "18:24"],
    intro: {
      zh: "「耶和華比萬神都大。」（18:11）他的名字在經文裡有「流珥」「葉忒羅」等不同稱呼（士 4:11 稱「何巴」），學者對此有不同解釋。他是否在此時信了耶和華，經文沒有明說，他的行動是敬拜與獻祭。",
      en: "“Now I know that Yahweh is greater than all gods” (18:11). The text uses different names for him (Reuel, Jethro; “Hobab” in Judges 4:11), explained in different ways. The text doesn’t say he “converted” at this moment; his actions are worship and sacrifice."
    },
    tip: {
      zh: "葉忒羅、流珥、何巴是否同一人，有不同解釋；他的忠告是聖經中分工與授權的典範。",
      en: "Whether Jethro, Reuel and Hobab are one person is explained in different ways; his counsel is the Bible’s model of delegation."
    },
    related: ["moses", "zipporah", "aaron", "mount_sinai"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "mount_sinai", book: "exodus", no: 18, kind: "other", type: "heaven", rarity: 4,
    zh: "西奈山", en: "Mount Sinai",
    tag: { zh: "你們要歸我作祭司的國度", en: "A Kingdom of Priests and a Holy Nation" },
    role: { zh: "神與以色列立約之地（19、24 章）", en: "Where God makes his covenant with Israel (chs. 19, 24)" },
    ch: [19, 24],
    passages: ["19:1-25", "24:1-18"],
    moves: [
      { zh: "祭司的國度", en: "A Kingdom of Priests", ref: "19:6",
        dzh: "你們要歸我作祭司的國度，為聖潔的國民。",
        den: "and you shall be to me a kingdom of priests, and a holy nation." },
      { zh: "雷轟與火", en: "Thunder and Fire", ref: "19:18",
        dzh: "西奈全山冒煙，因為耶和華在火中降於山上。",
        den: "All of Mount Sinai smoked, because Yahweh descended on it in fire; and its smoke ascended like the smoke of a furnace, and the whole mountain quaked greatly." }
    ],
    traits: [
      { k: "strength", zh: "神親自降臨，與百姓立約（19:18；24:7-8）", en: "God comes down in person and makes a covenant (19:18; 24:7–8)" },
      { k: "identity", zh: "「全地都是我的」：被揀選是為了服事萬民（19:5-6）", en: "“All the earth is mine”: chosen to serve all peoples (19:5–6)" }
    ],
    lesson: {
      zh: "出埃及後第三個月，以色列人來到西奈山下。神先說：「我如何用鷹的翅膀背你們來歸我」，然後提出條件：「你們若實在聽從我的話，遵守我的約，就要在萬民中作屬我的子民，因為全地都是我的。你們要歸我作祭司的國度，為聖潔的國民」（19:4-6）。百姓回答：「凡耶和華所說的，我們都要遵行」（19:8）。第三天，山上雷轟、閃電、密雲、號角聲甚大，全山冒煙，百姓都發顫（19:16-18）。第 24 章，摩西把血灑在壇和百姓身上，立了約，摩西和長老見了神的榮耀，並在山上與他同吃喝（24:8-11）。",
      en: "In the third month after the exodus Israel reaches Mount Sinai. God begins with what he has done, “I bore you on eagles’ wings, and brought you to myself,” and then sets out terms: “If you will indeed obey my voice, and keep my covenant, then you shall be my own possession from among all peoples; for all the earth is mine; and you shall be to me a kingdom of priests, and a holy nation” (19:4–6). The people answer, “All that Yahweh has spoken we will do” (19:8). On the third day there are thunders, lightnings, a thick cloud and a loud trumpet; the whole mountain smokes and the people tremble (19:16–18). In chapter 24 Moses sprinkles blood on the altar and the people to seal the covenant, and he and the elders see God and eat and drink on the mountain (24:8–11)."
    },
    quote: { ref: "19:6",
      zh: "你們要歸我作祭司的國度，為聖潔的國民",
      en: "you shall be to me a kingdom of priests, and a holy nation" },
    keyVerses: ["19:4", "19:5", "19:6", "19:8", "19:16", "19:18", "24:3", "24:7", "24:8", "24:17", "24:18"],
    intro: {
      zh: "「你們要歸我作祭司的國度，為聖潔的國民。」（19:6）西奈山的確實位置不能肯定（傳統認為是西奈半島南部的「摩西山」，也有其他建議）。彼得前書 2:9 把這句話用在教會身上。",
      en: "“You shall be to me a kingdom of priests, and a holy nation” (19:6). The exact location of Sinai is uncertain (tradition points to Jebel Musa in the southern Sinai peninsula; others are proposed). 1 Peter 2:9 applies this phrase to the church."
    },
    tip: {
      zh: "西奈山的確實位置有不同看法；彼得前書 2:9 把「祭司的國度」用在教會身上。",
      en: "The exact site of Sinai is debated; 1 Peter 2:9 applies “kingdom of priests” to the church."
    },
    related: ["ten_commandments", "moses", "pillar_of_cloud_and_fire", "golden_calf"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "ten_commandments", book: "exodus", no: 19, kind: "other", type: "wisdom", rarity: 5,
    zh: "十誡", en: "The Ten Commandments",
    tag: { zh: "我是耶和華─你的神，曾將你從埃及地領出來", en: "I Am Yahweh Your God, Who Brought You Out of Egypt" },
    role: { zh: "神在西奈山親口頒布的十句話（20:1-17）", en: "The ten words spoken by God at Sinai (20:1–17)" },
    ch: [20, 31, 32, 34],
    passages: ["20:1-21", "31:18", "32:15-16", "34:1-4"],
    moves: [
      { zh: "先有拯救", en: "Rescue First", ref: "20:2",
        dzh: "我是耶和華─你的神，曾將你從埃及地為奴之家領出來。",
        den: "I am Yahweh your God, who brought you out of the land of Egypt, out of the house of bondage." },
      { zh: "記念安息日", en: "Remember the Sabbath", ref: "20:8",
        dzh: "當記念安息日，守為聖日。",
        den: "Remember the Sabbath day, to keep it holy." }
    ],
    traits: [
      { k: "strength", zh: "以恩典為開端：神先救他們，才頒布誡命（20:2）", en: "Begins with grace: God rescues first, then commands (20:2)" },
      { k: "identity", zh: "前四條論及神，後六條論及人與人（20:3-17）", en: "The first four concern God, the last six concern people (20:3–17)" }
    ],
    lesson: {
      zh: "十誡的第一句不是「你不可」，而是「我是耶和華─你的神，曾將你從埃及地為奴之家領出來」（20:2）：神先是拯救者，然後才是頒布誡命者。十誡的內容：除了耶和華，不可有別的神；不可雕刻偶像；不可妄稱神的名；記念安息日；孝敬父母；不可殺人；不可姦淫；不可偷盜；不可作假見證；不可貪戀人的房屋與一切屬他的（20:3-17）。誡命寫在兩塊石版上（31:18）。耶穌把全部律法的總綱歸納為愛神和愛人（太 22:37-40）。",
      en: "The first line of the Ten Commandments is not “you shall not” but “I am Yahweh your God, who brought you out of the land of Egypt, out of the house of bondage” (20:2): God is rescuer before he is lawgiver. The commands: no other gods before Yahweh; no carved images; do not misuse his name; remember the Sabbath; honor father and mother; do not murder, commit adultery, steal, bear false witness, or covet your neighbor’s house or anything that is his (20:3–17). They are written on two tablets of stone (31:18). Jesus summed up the whole law as love of God and love of neighbor (Matt 22:37–40)."
    },
    quote: { ref: "20:2",
      zh: "我是耶和華─你的神，曾將你從埃及地為奴之家領出來",
      en: "I am Yahweh your God, who brought you out of the land of Egypt, out of the house of bondage" },
    keyVerses: ["20:1", "20:2", "20:3", "20:4", "20:7", "20:8", "20:12", "20:13", "20:14", "20:15", "20:16", "20:17", "31:18"],
    intro: {
      zh: "「這些話都是神說的。」（20:1）十誡的分法各傳統不同：猶太教把 20:2 算為第一條；天主教與信義宗把「不可有別的神」與「不可雕刻偶像」合為一條，把「貪戀」分為兩條；改革宗則分開偶像與別神。申命記 5 章重述十誡，文字略有不同。",
      en: "“God spoke all these words” (20:1). The numbering differs by tradition: Judaism counts 20:2 as the first word; Catholics and Lutherans combine “no other gods” and “no carved images” and divide “coveting” in two; the Reformed tradition keeps images separate from other gods. Deuteronomy 5 repeats the Commandments with small differences."
    },
    tip: {
      zh: "十誡的分法在猶太教、天主教與信義宗、改革宗之間不同；申命記 5 章重述了十誡。",
      en: "Judaism, Catholic/Lutheran and Reformed traditions number the Commandments differently; Deuteronomy 5 repeats them."
    },
    related: ["mount_sinai", "moses", "golden_calf", "moses_sees_gods_glory"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "golden_calf", book: "exodus", no: 20, kind: "other", type: "scheme", rarity: 4,
    zh: "金牛犢", en: "The Golden Calf",
    tag: { zh: "為我們做神像，可以在我們前面引路", en: "Make Us Gods Who Shall Go Before Us" },
    role: { zh: "百姓剛立約，就背約（32 章）", en: "The people break the covenant almost as soon as it is made (ch. 32)" },
    ch: [32],
    passages: ["32:1-35"],
    moves: [
      { zh: "為我們做神像", en: "Make Us Gods", ref: "32:1",
        dzh: "起來！為我們做神像，可以在我們前面引路。",
        den: "Come, make us gods, which shall go before us" },
      { zh: "摔碎法版", en: "The Tablets Broken", ref: "32:19",
        dzh: "摩西便發烈怒，把兩塊版扔在山下摔碎了。",
        den: "Then Moses’ anger grew hot, and he threw the tablets out of his hands, and broke them beneath the mountain." }
    ],
    traits: [
      { k: "strength", zh: "摩西的代求：「求你赦免他們的罪」（32:11-14, 32）", en: "Moses’ intercession: “forgive their sin” (32:11–14, 32)" },
      { k: "weakness", zh: "不耐等候，就為自己造一個看得見的神（32:1）", en: "Impatient, they make a visible god for themselves (32:1)" }
    ],
    lesson: {
      zh: "摩西在山上四十晝夜，百姓等得不耐煩，聚集到亞倫那裡，說：「起來！為我們做神像，可以在我們前面引路」（32:1）。亞倫收了他們的金耳環，鑄了一隻牛犢，說：「以色列啊，這是領你出埃及地的神」（32:4）。神向摩西說話，要毀滅他們，摩西代求（32:11-13）。下山時，他看見牛犢與跳舞的人，把兩塊版摔碎，把牛犢燒成粉，叫百姓喝。有三千人死了（32:28）。第二天，摩西對百姓說：「你們犯了大罪」，願意上去為他們贖罪，甚至說：「求你從你所寫的冊上塗抹我的名」（32:30-32）。",
      en: "While Moses is on the mountain forty days and nights, the people grow impatient and gather around Aaron: “Come, make us gods, which shall go before us” (32:1). Aaron collects their gold earrings and fashions a calf, and they say, “These are your gods, Israel, which brought you up out of the land of Egypt” (32:4). God tells Moses he will destroy them, and Moses intercedes (32:11–13). Coming down, he sees the calf and the dancing, smashes the tablets, burns the calf, grinds it to powder and makes the people drink it. Three thousand die (32:28). The next day he tells them, “You have sinned a great sin,” and goes up to seek atonement: “if not, please blot me out of your book which you have written” (32:30–32)."
    },
    quote: { ref: "32:1",
      zh: "起來！為我們做神像，可以在我們前面引路",
      en: "Come, make us gods, which shall go before us" },
    keyVerses: ["32:1", "32:2", "32:4", "32:7", "32:11", "32:14", "32:19", "32:20", "32:24", "32:28", "32:31", "32:32", "32:35"],
    intro: {
      zh: "「以色列啊，這是領你出埃及地的神。」（32:4）他們是否把牛犢當成「另一個神」，還是把它當成耶和華的座位或形象（亞倫說「明天要向耶和華守節」，32:5），有不同讀法；兩者經文都視為悖逆。耶羅波安後來在伯特利與但設立的金牛犢（王上 12 章）是同一個模式。",
      en: "“These are your gods, Israel, which brought you up out of the land of Egypt” (32:4). Whether they worshiped the calf as another god or as an image of Yahweh (Aaron says “tomorrow is a feast to Yahweh,” 32:5) is read differently; the text treats both as rebellion. Jeroboam’s golden calves at Bethel and Dan (1 Kings 12) follow the same pattern."
    },
    tip: {
      zh: "金牛犢是代表別的神，還是代表耶和華，有不同讀法；亞倫的角色在申命記 9:20 與利未記 10 章有補充。",
      en: "Whether the calf stood for another god or for Yahweh is read differently; Aaron’s part is expanded in Deuteronomy 9:20 and Leviticus 10."
    },
    related: ["moses", "aaron", "ten_commandments", "moses_sees_gods_glory"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "moses_sees_gods_glory", book: "exodus", no: 21, kind: "heavenly", type: "vision", rarity: 5,
    zh: "神的榮耀與名", en: "God’s Glory and Name",
    tag: { zh: "有憐憫有恩典，不輕易發怒", en: "Merciful, Gracious and Slow to Anger" },
    role: { zh: "摩西求看神的榮耀（33–34 章）", en: "Moses asks to see God’s glory (chs. 33–34)" },
    ch: [33, 34],
    passages: ["33:12-23", "34:1-9", "34:29-35"],
    moves: [
      { zh: "求你顯出榮耀", en: "Show Me Your Glory", ref: "33:18",
        dzh: "摩西說：「求你顯出你的榮耀給我看。」",
        den: "He said, “Please show me your glory.”" },
      { zh: "宣告神的名", en: "The Name Proclaimed", ref: "34:6",
        dzh: "耶和華，耶和華，是有憐憫有恩典的神，不輕易發怒。",
        den: "Yahweh! Yahweh, a merciful and gracious God, slow to anger, and abundant in loving kindness and truth" }
    ],
    traits: [
      { k: "strength", zh: "神的榮耀，就是他的恩慈與名號（33:19；34:6）", en: "God’s glory is his goodness and his name (33:19; 34:6)" },
      { k: "identity", zh: "在金牛犢之後，神仍與百姓同行（33:14-17）", en: "After the calf, God still goes with the people (33:14–17)" }
    ],
    lesson: {
      zh: "金牛犢之後，神說他不與百姓同上去（33:3）；摩西求他仍與他們同行，神就說：「我必親自和你同去，使你得安息」（33:14）。摩西進一步求：「求你顯出你的榮耀給我看。」神回答：「我要顯我一切的恩慈，在你面前經過，宣告我的名」（33:19），並讓摩西躲在磐石穴中，看見他的背，不可看見他的面。第 34 章，神在摩西面前經過，宣告：「耶和華，耶和華，是有憐憫有恩典的神，不輕易發怒，並有豐盛的慈愛和誠實」（34:6）。這句話成為聖經中最常被引用的神的自我描述（民 14:18；詩 103:8；珥 2:13；拿 4:2）。",
      en: "After the calf, God says he will not go up with the people (33:3); Moses pleads that he go with them, and God says, “My presence will go with you, and I will give you rest” (33:14). Moses presses further: “Please show me your glory.” God answers, “I will make all my goodness pass before you, and will proclaim Yahweh’s name before you” (33:19), placing Moses in a cleft of the rock to see his back but not his face. In ch. 34 God passes before him and proclaims, “Yahweh! Yahweh, a merciful and gracious God, slow to anger, and abundant in loving kindness and truth” (34:6). This becomes the most quoted self-description of God in the Bible (Num 14:18; Ps 103:8; Joel 2:13; Jonah 4:2)."
    },
    quote: { ref: "34:6",
      zh: "耶和華，耶和華，是有憐憫有恩典的神，不輕易發怒，並有豐盛的慈愛和誠實",
      en: "a merciful and gracious God, slow to anger, and abundant in loving kindness and truth" },
    keyVerses: ["33:11", "33:14", "33:18", "33:19", "33:20", "33:23", "34:5", "34:6", "34:7", "34:9", "34:29", "34:30"],
    intro: {
      zh: "「你不能看見我的面，因為人見我的面不能存活。」（33:20）與 33:11「面對面說話」的關係，有不同讀法（親密的交談，或是看見神的完整榮耀）。34:7 的「追討他的罪，自父及子，直到三、四代」，並不是說子孫為父親的罪受罰（見結 18 章），而是罪的後果在家族中延續，而慈愛卻是「為千萬人存留」。",
      en: "“You cannot see my face, for man may not see me and live” (33:20). How this relates to “face to face” in 33:11 is read differently (intimate speech versus seeing God’s full glory). 34:7, “visiting the iniquity of the fathers on the children,” is not about children being punished for their parents’ sins (see Ezek 18) but about the consequences of sin continuing in a family, while love is “kept for thousands.”"
    },
    tip: {
      zh: "33:11 的「面對面」與 33:20 的「不能看見我的面」有不同讀法；34:7 並不是說子女為父母的罪受罰。",
      en: "“Face to face” (33:11) and “you cannot see my face” (33:20) are read differently; 34:7 does not say children are punished for their parents’ sins."
    },
    related: ["moses", "golden_calf", "ten_commandments", "burning_bush_i_am"]
  },

  // ── 022 ──────────────────────────────────────────────────────────────────
  {
    id: "bezalel_and_oholiab", book: "exodus", no: 22, kind: "person", type: "harvest", rarity: 3,
    zh: "比撒列與亞何利亞伯", en: "Bezalel & Oholiab",
    tag: { zh: "神的靈充滿了他，使他有智慧", en: "Filled with the Spirit of God, in Wisdom" },
    role: { zh: "帳幕的工匠（31:1-11；35:30–36:2）", en: "The craftsmen of the tabernacle (31:1–11; 35:30–36:2)" },
    ch: [31, 35, 36, 37, 38, 39],
    names: ["比撒列", "亞何利亞伯"],
    moves: [
      { zh: "神的靈充滿了他", en: "Filled with the Spirit", ref: "31:3",
        dzh: "我也以我的靈充滿了他，使他有智慧，有聰明，有知識，能做各樣的工。",
        den: "and I have filled him with the Spirit of God, in wisdom, and in understanding, and in knowledge, and in all kinds of workmanship" },
      { zh: "金、銀、銅與木頭", en: "Gold, Silver and Wood", ref: "31:4",
        dzh: "能想出巧工，用金、銀、銅製造各物。",
        den: "to devise skillful works, to work in gold, and in silver, and in brass" }
    ],
    traits: [
      { k: "strength", zh: "藝術與手藝是神的靈所賜的恩賜（31:3）", en: "Skill and craft as gifts of God’s Spirit (31:3)" },
      { k: "identity", zh: "比撒列屬猶大支派，亞何利亞伯屬但支派（31:2, 6）", en: "Bezalel of Judah, Oholiab of Dan (31:2, 6)" }
    ],
    lesson: {
      zh: "聖經中第一個被說成「被神的靈充滿」的人，不是先知或君王，而是工匠比撒列（31:3）。神說：「我已經題他的名召他」，賜給他智慧、聰明、知識，能用金、銀、銅製造各物、刻寶石、雕木頭。他的助手是但支派的亞何利亞伯（31:6）；神也在「一切心中有智慧的人」的心中放智慧（31:6）。他們造了帳幕、約櫃、桌子、燈臺與祭司的衣服。百姓獻的物太多了，摩西不得不吩咐他們不要再獻（36:5-7）。",
      en: "The first person in the Bible said to be “filled with the Spirit of God” is not a prophet or king but a craftsman, Bezalel (31:3). God says, “I have called him by name,” giving him wisdom, understanding and knowledge to work in gold, silver and bronze, to cut stones and carve wood. His partner is Oholiab of the tribe of Dan (31:6), and God puts wisdom in “all who are wise-hearted.” They make the tabernacle, the ark, the table, the lampstand and the priestly garments. The people bring so much that Moses has to tell them to stop (36:5–7)."
    },
    quote: { ref: "31:3",
      zh: "我也以我的靈充滿了他，使他有智慧，有聰明，有知識，能做各樣的工",
      en: "I have filled him with the Spirit of God, in wisdom, and in understanding, and in knowledge, and in all kinds of workmanship" },
    keyVerses: ["31:1", "31:2", "31:3", "31:4", "31:6", "35:30", "35:31", "35:34", "36:1", "36:2", "38:22"],
    intro: {
      zh: "「我已經題他的名召他。」（31:2）「比撒列」意思是「在神的蔭下」。他的祖父是戶珥，也就是在亞瑪力之戰中與亞倫一起扶摩西雙手的人（17:10-12），有人認為是同一人。",
      en: "“I have called by name Bezalel” (31:2). “Bezalel” means “in the shadow of God.” His grandfather is Hur, who with Aaron held up Moses’ hands against Amalek (17:10–12); many take it to be the same man."
    },
    tip: {
      zh: "「比撒列」意思是「在神的蔭下」；他的祖父戶珥很可能就是扶摩西雙手的戶珥。",
      en: "“Bezalel” means “in the shadow of God”; his grandfather Hur is probably the Hur who held up Moses’ hands."
    },
    related: ["the_tabernacle", "moses", "aaron", "mount_sinai"]
  },

  // ── 023 ──────────────────────────────────────────────────────────────────
  {
    id: "the_tabernacle", book: "exodus", no: 23, kind: "other", type: "heaven", rarity: 4,
    zh: "帳幕", en: "The Tabernacle",
    tag: { zh: "使我可以住在他們中間", en: "That I May Dwell Among Them" },
    role: { zh: "神與百姓同住的帳幕（25–31；35–40 章）", en: "The tent where God dwells with his people (chs. 25–31; 35–40)" },
    ch: [25, 26, 27, 28, 29, 30, 35, 36, 37, 38, 39, 40],
    passages: ["25:8-22", "40:1-38"],
    moves: [
      { zh: "造聖所", en: "Make Me a Sanctuary", ref: "25:8",
        dzh: "又當為我造聖所，使我可以住在他們中間。",
        den: "Let them make me a sanctuary, that I may dwell among them." },
      { zh: "榮光充滿", en: "Glory Fills the Tent", ref: "40:34",
        dzh: "當時，雲彩遮蓋會幕，耶和華的榮光就充滿了帳幕。",
        den: "Then the cloud covered the Tent of Meeting, and Yahweh’s glory filled the tabernacle." }
    ],
    traits: [
      { k: "strength", zh: "「照著我所指示你的樣式」（25:9）", en: "Built “according to the pattern” God showed (25:9)" },
      { k: "identity", zh: "神的居所：約櫃、桌子、燈臺、壇與祭司的服事（25–30 章）", en: "God’s dwelling: ark, table, lampstand, altar, priesthood (chs. 25–30)" }
    ],
    lesson: {
      zh: "西奈山的神，要住在百姓中間：「又當為我造聖所，使我可以住在他們中間。製造帳幕和其中的一切器具都要照我所指示你的樣式」（25:8-9）。帳幕是可以拆下、搬運的聖所：外面是院子與燔祭壇，裡面分為聖所（桌子、燈臺、香壇）與至聖所（約櫃與施恩座）。祭司與他們的聖衣、獻祭的條例，都是為了讓「不潔」的百姓，能夠靠近聖潔的神。出埃及記結尾，帳幕立起，「耶和華的榮光就充滿了帳幕」，連摩西也不能進去（40:34-35）。希伯來書 8–9 章把帳幕視為天上真聖所的影兒。",
      en: "The God of Sinai wants to live among his people: “Let them make me a sanctuary, that I may dwell among them. According to all that I show you, the pattern of the tabernacle, and the pattern of all of its furniture, even so you shall make it” (25:8–9). The tabernacle is a portable sanctuary: courtyard and altar of burnt offering outside; inside the Holy Place (table, lampstand, incense altar) and the Most Holy Place (the ark and mercy seat). The priests, their garments and the sacrificial laws exist so that an unclean people can approach a holy God. At the end of Exodus the tabernacle is raised and “Yahweh’s glory filled the tabernacle,” so that even Moses cannot enter (40:34–35). Hebrews 8–9 reads it as a shadow of the true sanctuary in heaven."
    },
    quote: { ref: "25:8",
      zh: "又當為我造聖所，使我可以住在他們中間",
      en: "Let them make me a sanctuary, that I may dwell among them" },
    keyVerses: ["25:8", "25:9", "25:21", "25:22", "26:30", "29:45", "29:46", "35:30", "39:42", "39:43", "40:33", "40:34", "40:35"],
    intro: {
      zh: "「我要住在以色列人中間，作他們的神。」（29:45）帳幕的樣式與象徵，是照著神所指示的，各部分的意義（如燈臺、陳設餅、約櫃）有不同的解釋。帳幕與伊甸園（創 2–3）、所羅門的聖殿（王上 6–8）及約翰福音 1:14「住在我們中間」有相連的線索。",
      en: "“I will dwell among the children of Israel, and will be their God” (29:45). The tabernacle was built to the pattern God showed, and the meaning of its parts (lampstand, bread of the Presence, ark) is interpreted in different ways. It connects to Eden (Gen 2–3), Solomon’s temple (1 Kings 6–8), and John 1:14, “dwelt among us.”"
    },
    tip: {
      zh: "帳幕各部分的象徵意義有不同解釋；約翰福音 1:14 的「住在我們中間」與帳幕相連。",
      en: "The symbolism of the tabernacle’s parts is interpreted in different ways; John 1:14’s “dwelt among us” echoes it."
    },
    related: ["bezalel_and_oholiab", "pillar_of_cloud_and_fire", "aaron", "mount_sinai"]
  }

);
