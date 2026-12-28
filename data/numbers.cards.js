// 聖經人物卡 · 民數記 (Numbers) — book info + cards.
// Verse text comes from data/numbers.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/numbers.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Deut 1–3, 34; Josh 14; 2 Kgs 18:4; Ps 95, 106; Matt 2:1–12; John 3:14–15; 1 Cor 10:1–11; 2 Pet 2:15–16;
// Jude 11; Heb 3–4; Rev 2:14) appear in prose only.
// Flagged rather than decided: the census numbers, the "Cushite woman" (12:1), what Moses' sin at Meribah was, the "Nephilim"
// (13:33), the harsh judgments of chs. 16, 21, 25 and 31 (including the war on Midian), whether Balaam was a true prophet,
// and the Messianic reading of the "star" (24:17).

window.BOOKS.push({
  id: "numbers",
  zh: "民數記", en: "Numbers", abbr: { zh: "民", en: "Num" },
  chapters: 36,
  order: 4, section: { zh: "律法書", en: "Law" },
  fan: ["balaam", "bronze_serpent", "aaronic_blessing"],
  summary: {
    zh: "民數記的希伯來文書名是「在曠野」。全書從以色列人離開西奈、數點人數開始，到來到摩押平原、準備進入應許地結束，記載了從第二年到第四十年的曠野旅程。故事的主線是一次又一次的埋怨與不信：想念埃及的肉鍋（11 章）、不信神能勝過迦南人（13–14 章）、可拉的叛亂（16 章）、在米利巴的失敗（20 章）；結果是整整一代人死在曠野（14:29-35）。然而，神沒有放棄他們：他賜下嗎哪、鵪鶉、水，赦免、代求、銅蛇的醫治，連外邦先知巴蘭想咒詛，也被改為祝福（22–24 章）。第二代人在 26 章再被數點，準備進入應許地。",
    en: "The Hebrew title of Numbers is “In the Wilderness.” The book begins with the census as Israel leaves Sinai and ends on the plains of Moab, on the edge of the promised land, covering the wilderness years. Its main thread is repeated complaint and unbelief: longing for Egypt’s meat pots (ch. 11), refusing to trust God against the Canaanites (chs. 13–14), Korah’s rebellion (ch. 16), the failure at Meribah (ch. 20); the result is a whole generation dying in the wilderness (14:29–35). Yet God does not abandon them: manna, quail, water, forgiveness, intercession, the healing of the bronze serpent, and even a foreign prophet sent to curse is turned into a blesser (chs. 22–24). In chapter 26 the second generation is counted, ready to enter the land."
  },
  outline: [
    { zh: "第一次人口普查", en: "The first census" },
    { zh: "十二支派的營盤", en: "The camp of the twelve tribes" },
    { zh: "利未人的數點", en: "The Levites counted" },
    { zh: "哥轄、革順與米拉利的職分", en: "The duties of Kohath, Gershon and Merari" },
    { zh: "不潔、疑心與忌邪", en: "Uncleanness and the test of jealousy" },
    { zh: "拿細耳人；祭司的祝福", en: "The Nazirite vow; the priestly blessing" },
    { zh: "各支派的獻禮", en: "The offerings of the tribes" },
    { zh: "燈臺；利未人被潔淨", en: "The lampstand; the Levites cleansed" },
    { zh: "逾越節；雲柱領路", en: "Passover; the cloud leads" },
    { zh: "銀號；離開西奈", en: "The silver trumpets; leaving Sinai" },
    { zh: "怨言；鵪鶉；七十位長老", en: "Complaints; quail; the seventy elders" },
    { zh: "米利暗與亞倫毀謗摩西", en: "Miriam and Aaron speak against Moses" },
    { zh: "十二個探子", en: "The twelve spies" },
    { zh: "百姓不信；四十年的曠野", en: "The people refuse; forty years in the wilderness" },
    { zh: "補充的條例；安息日撿柴的人", en: "More laws; the man gathering wood on the Sabbath" },
    { zh: "可拉的叛亂", en: "Korah’s rebellion" },
    { zh: "亞倫的杖發芽", en: "Aaron’s staff buds" },
    { zh: "祭司與利未人的份", en: "The share of priests and Levites" },
    { zh: "紅母牛的灰", en: "The red heifer" },
    { zh: "米利巴的水；亞倫去世", en: "The water at Meribah; Aaron dies" },
    { zh: "銅蛇；戰勝西宏與噩", en: "The bronze serpent; victory over Sihon and Og" },
    { zh: "巴勒與巴蘭；驢開口", en: "Balak and Balaam; the donkey speaks" },
    { zh: "巴蘭的第一、二次祝福", en: "Balaam’s first and second oracles" },
    { zh: "巴蘭的第三、四次話；星要出於雅各", en: "Balaam’s third and fourth oracles; the star" },
    { zh: "巴力毘珥；非尼哈", en: "Baal of Peor; Phinehas" },
    { zh: "第二次人口普查", en: "The second census" },
    { zh: "西羅非哈的女兒；約書亞被立", en: "Zelophehad’s daughters; Joshua appointed" },
    { zh: "每日與節期的祭", en: "Daily and festival offerings" },
    { zh: "七月節期的祭", en: "Offerings of the seventh month" },
    { zh: "許願的條例", en: "The law of vows" },
    { zh: "向米甸報仇", en: "The war against Midian" },
    { zh: "流便、迦得與瑪拿西半支派", en: "Reuben, Gad and half of Manasseh" },
    { zh: "曠野旅程的路線", en: "The stages of the journey" },
    { zh: "應許地的邊界", en: "The borders of the land" },
    { zh: "利未人的城與逃城", en: "Levitical towns and cities of refuge" },
    { zh: "西羅非哈的女兒的婚嫁", en: "The marriage of Zelophehad’s daughters" }
  ],
  notes: {
    zh: "小提示：傳統認為民數記出於摩西。書中兩次人口普查的數字（1 章、26 章，約六十萬男丁）如何理解（字面、「軍團」或象徵），學者有不同看法。書中有一些難讀的審判（可拉被地吞下 16 章、25 章的瘟疫、31 章向米甸之戰），讀時要分辨「記載」與「認可」，並留意經文的歷史背景。新約把曠野的世代當作警戒（林前 10:1-11；來 3–4 章），也把銅蛇與基督被舉起相連（約 3:14-15）。",
    en: "Good to know: tradition holds Moses wrote Numbers. How to understand the census figures (chs. 1, 26; about 600,000 men), whether literal, “military units,” or symbolic, scholars see differently. The book has hard judgments (Korah swallowed, ch. 16; the plague of ch. 25; the war on Midian, ch. 31); distinguish “recorded” from “approved,” and note the historical setting. The New Testament uses the wilderness generation as a warning (1 Cor 10:1–11; Heb 3–4) and connects the bronze serpent with Christ lifted up (John 3:14–15)."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "census_and_camp", book: "numbers", no: 1, kind: "other", type: "wisdom", rarity: 2,
    zh: "人口普查與營盤", en: "The Census & the Camp",
    tag: { zh: "各歸自己的纛下安營", en: "Every Man by His Own Standard" },
    role: { zh: "十二支派的數點與排列（1–4 章）", en: "The counting and arrangement of the tribes (chs. 1–4)" },
    ch: [1, 2, 3, 4, 26],
    passages: ["1:1-4", "1:47-54", "2:1-34"],
    moves: [
      { zh: "按名數點", en: "Counted by Name", ref: "1:2",
        dzh: "按以色列全會眾的家室、宗族、人名的數目計算所有的男丁。",
        den: "Take a census of all the congregation of the children of Israel, by their families, by their fathers’ houses, according to the number of the names" },
      { zh: "圍著會幕安營", en: "Around the Tent", ref: "2:2",
        dzh: "以色列人要各歸自己的纛下，在本族的旗號那裡，對著會幕的四圍安營。",
        den: "The children of Israel shall encamp every man by his own standard, with the banners of their fathers’ houses" }
    ],
    traits: [
      { k: "strength", zh: "神居中，十二支派在四面（2:2）", en: "God at the center, the twelve tribes on four sides (2:2)" },
      { k: "identity", zh: "利未人不被數入軍隊，專管帳幕（1:47-53）", en: "The Levites, not counted for war, care for the tabernacle (1:47–53)" }
    ],
    lesson: {
      zh: "民數記（Numbers）的書名就是來自這兩次人口普查。出埃及第二年，神吩咐摩西與亞倫按家室、宗族數點二十歲以上能出去打仗的男丁（1:2-3）。總數是六十萬零三千五百五十人（1:46）。第 2 章描繪營盤的排列：會幕居中，利未人圍著帳幕，十二支派分別在東、南、西、北四面，各有旗號。這幅圖像說明：這不是一群散亂的難民，而是一支以神的同在為中心的隊伍。",
      en: "The book’s English name comes from its two censuses. In the second year after the exodus God tells Moses and Aaron to count every man twenty and older able to go to war, by clan and household (1:2–3); the total is 603,550 (1:46). Chapter 2 pictures the camp: the Tent of Meeting in the center, the Levites around it, and the twelve tribes on the east, south, west and north, each under its banner. It is not a drifting crowd of refugees but a company ordered around God’s presence."
    },
    quote: { ref: "1:2",
      zh: "按以色列全會眾的家室、宗族、人名的數目計算所有的男丁",
      en: "according to the number of the names, every male, one by one" },
    keyVerses: ["1:2", "1:3", "1:46", "1:50", "1:53", "2:2", "2:17", "2:34", "26:51"],
    intro: {
      zh: "「你和亞倫要照他們的軍隊數點。」（1:3）六十萬男丁，加上家眷，總人數可能超過兩百萬；這個數字如何理解（字面、把「千」解為「軍團」，或象徵）學者有不同的看法，這是難題。",
      en: "“You and Aaron shall count them by their divisions” (1:3). Six hundred thousand men, with families, would mean over two million people; how to understand the figure (literally, “thousand” as “clan units,” or symbolically) is debated, and it is a real difficulty."
    },
    tip: {
      zh: "六十萬男丁的數字如何理解，學者有字面、「軍團」與象徵等不同看法。",
      en: "How to understand the 600,000 figure (literal, “clan units,” or symbolic) is debated."
    },
    related: ["aaronic_blessing", "twelve_spies", "zelophehads_daughters", "korah"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "aaronic_blessing", book: "numbers", no: 2, kind: "other", type: "love", rarity: 5,
    zh: "祭司的祝福", en: "The Priestly Blessing",
    tag: { zh: "願耶和華賜福給你，保護你", en: "Yahweh Bless You and Keep You" },
    role: { zh: "亞倫和他兒子為百姓祝福（6:22-27）", en: "Aaron and his sons bless the people (6:22–27)" },
    ch: [6],
    passages: ["6:22-27"],
    moves: [
      { zh: "賜福與保護", en: "Bless and Keep", ref: "6:24",
        dzh: "願耶和華賜福給你，保護你。",
        den: "Yahweh bless you, and keep you." },
      { zh: "賜你平安", en: "And Give You Peace", ref: "6:26",
        dzh: "願耶和華向你仰臉，賜你平安。",
        den: "Yahweh lift up his face toward you, and give you peace." }
    ],
    traits: [
      { k: "strength", zh: "三句祝福，一句比一句長，由賜福到平安（6:24-26）", en: "Three blessings, each longer than the last, ending in peace (6:24–26)" },
      { k: "identity", zh: "「他們要如此奉我的名為以色列人祝福」（6:27）", en: "“They shall put my name on the children of Israel” (6:27)" }
    ],
    lesson: {
      zh: "在民數記中，祭司的祝福置在拿細耳人的條例之後、獻禮之前。三句祝福，一句比一句長：第一句求神「賜福給你，保護你」；第二句求神「使他的臉光照你，賜恩給你」；第三句求神「向你仰臉，賜你平安」（6:24-26）。這個祝福不是祭司自己的話，而是神吩咐的：「他們要如此奉我的名為以色列人祝福；我也要賜福給他們」（6:27）。在耶路撒冷附近的墳墓中，曾找到刻有這段祝福的銀卷，是已知最古老的聖經經文抄本之一（約主前七世紀）；今日許多教會的崇拜結尾仍使用這段祝福。",
      en: "In Numbers the priestly blessing sits after the Nazirite law and before the tribal offerings. It has three lines, each longer than the last: “Yahweh bless you, and keep you; Yahweh make his face to shine on you, and be gracious to you; Yahweh lift up his face toward you, and give you peace” (6:24–26). It isn’t the priests’ own wording but God’s command: “So they shall put my name on the children of Israel; and I will bless them” (6:27). Silver scrolls inscribed with these words, found in a tomb near Jerusalem, are among the oldest known copies of biblical text (about the 7th century BC); many churches still end worship with this blessing."
    },
    quote: { ref: "6:26",
      zh: "願耶和華向你仰臉，賜你平安",
      en: "Yahweh lift up his face toward you, and give you peace" },
    keyVerses: ["6:22", "6:23", "6:24", "6:25", "6:26", "6:27"],
    intro: {
      zh: "「願耶和華賜福給你，保護你。」（6:24）「平安」（shalom）有完整、和睦、興盛之意。這個祝福與「耶和華的名」相連；祭司只是傳遞，賜福的是神。",
      en: "“Yahweh bless you, and keep you” (6:24). “Peace” (shalom) means wholeness, harmony and flourishing. The blessing is bound to “Yahweh’s name”; the priests only pass it on, and God gives the blessing."
    },
    tip: {
      zh: "「平安」（shalom）有完整與興盛之意；銀卷（約主前 7 世紀）是已知最古老的聖經經文之一。",
      en: "“Peace” (shalom) means wholeness and flourishing; the silver scrolls (about 7th century BC) are among the oldest known biblical texts."
    },
    related: ["census_and_camp", "twelve_spies", "balaam", "phinehas"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "quail_and_the_seventy_elders", book: "numbers", no: 3, kind: "other", type: "harvest", rarity: 3,
    zh: "鵪鶉與七十位長老", en: "Quail & the Seventy Elders",
    tag: { zh: "惟願耶和華的百姓都受感說話", en: "Would That All Yahweh’s People Were Prophets" },
    role: { zh: "百姓貪肉，摩西得到幫手（11 章）", en: "The craving for meat, and help for Moses (ch. 11)" },
    ch: [11],
    passages: ["11:1-35"],
    moves: [
      { zh: "誰給我們肉吃？", en: "Who Will Give Us Meat?", ref: "11:4",
        dzh: "閒雜人大起貪慾的心；以色列人又哭號說：「誰給我們肉吃呢？」",
        den: "The mixed multitude that was among them lusted exceedingly: and the children of Israel also wept again, and said, “Who will give us meat to eat?" },
      { zh: "靈降在長老身上", en: "The Spirit on the Elders", ref: "11:17",
        dzh: "我要把降於你身上的靈分賜他們，他們就和你同當這管百姓的重任。",
        den: "I will take of the Spirit which is on you, and will put it on them; and they shall bear the burden of the people with you" }
    ],
    traits: [
      { k: "strength", zh: "摩西不再獨自承擔，七十位長老分擔（11:16-17）", en: "Moses no longer carries it alone; seventy elders share the burden (11:16–17)" },
      { k: "weakness", zh: "百姓厭棄嗎哪，想念埃及的魚、瓜、蒜（11:5-6）", en: "The people tire of manna and long for Egypt’s fish, melons and garlic (11:5–6)" }
    ],
    lesson: {
      zh: "離開西奈三天，百姓又發怨言，火燒到營邊（11:1）。接著，「閒雜人」大起貪慾，以色列人也哭號：「誰給我們肉吃呢？我們記得，在埃及的時候不花錢就吃魚，也記得有黃瓜、西瓜、韭菜、蔥、蒜」（11:4-5）。摩西向神訴苦：「這百姓的重擔，我獨自擔當不起」（11:14）。神吩咐他招聚七十位長老，把降在他身上的靈分賜他們（11:16-17）。兩個人，伊利達與米達，沒有到會幕，也在營中受感說話；約書亞想制止，摩西卻說：「惟願耶和華的百姓都受感說話！」（11:29）。",
      en: "Three days from Sinai the people complain again, and fire burns at the edge of the camp (11:1). Then the “mixed multitude” craves meat and Israel weeps: “Who will give us meat to eat? We remember the fish, which we ate in Egypt for nothing; the cucumbers, and the melons, and the leeks, and the onions, and the garlic” (11:4–5). Moses tells God, “I am not able to bear all this people alone” (11:14). God has him gather seventy elders and puts some of the Spirit on them (11:16–17). Two men, Eldad and Medad, who never went to the Tent, also prophesy in the camp; when Joshua tries to stop them Moses says, “I wish that all Yahweh’s people were prophets!” (11:29)."
    },
    quote: { ref: "11:29",
      zh: "惟願耶和華的百姓都受感說話",
      en: "I wish that all Yahweh’s people were prophets" },
    keyVerses: ["11:1", "11:4", "11:5", "11:6", "11:14", "11:16", "11:17", "11:25", "11:29", "11:31", "11:33"],
    intro: {
      zh: "「我獨自擔當不起這百姓。」（11:14）神給了百姓所貪的肉，同時發怒，那地方起名叫「基博羅哈他瓦」（貪慾之墓，11:34）。五旬節（徒 2:17-18）把「惟願耶和華的百姓都受感說話」視為應驗，聖靈澆灌在眾人身上。",
      en: "“I am not able to bear all this people alone” (11:14). God gives them the meat they crave, and also judges them; the place is named Kibroth-hattaavah, “graves of craving” (11:34). Pentecost (Acts 2:17–18) is read as fulfilling “that all Yahweh’s people were prophets,” the Spirit poured out on all."
    },
    tip: {
      zh: "「惟願耶和華的百姓都受感說話」在五旬節（使徒行傳 2 章）被視為應驗。",
      en: "Moses’ wish that all God’s people be prophets is read as fulfilled at Pentecost (Acts 2)."
    },
    related: ["humble_moses", "twelve_spies", "korah", "census_and_camp"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "humble_moses", book: "numbers", no: 4, kind: "other", type: "wisdom", rarity: 3,
    zh: "米利暗與亞倫的毀謗", en: "Miriam & Aaron Speak Against Moses",
    tag: { zh: "摩西為人極其謙和", en: "Moses Was Very Humble" },
    role: { zh: "摩西的兄姊批評他（12 章）", en: "Moses’ siblings criticize him (ch. 12)" },
    ch: [12],
    passages: ["12:1-16"],
    moves: [
      { zh: "難道耶和華單與摩西說話？", en: "Has Yahweh Spoken Only with Moses?", ref: "12:2",
        dzh: "難道耶和華單與摩西說話，不也與我們說話嗎？這話耶和華聽見了。",
        den: "Has Yahweh indeed spoken only with Moses? Hasn’t he spoken also with us?” And Yahweh heard it." },
      { zh: "我的僕人摩西", en: "My Servant Moses", ref: "12:7",
        dzh: "我的僕人摩西不是這樣；他是在我全家盡忠的。",
        den: "My servant Moses is not so. He is faithful in all my house." }
    ],
    traits: [
      { k: "strength", zh: "摩西沒有為自己辯護，而是為米利暗代求（12:13）", en: "Moses doesn’t defend himself but pleads for Miriam (12:13)" },
      { k: "weakness", zh: "米利暗與亞倫的嫉妒與藉口（12:1-2）", en: "Miriam and Aaron’s jealousy and pretext (12:1–2)" }
    ],
    lesson: {
      zh: "米利暗與亞倫「因他所娶的古實女子」毀謗摩西，真正的話是：「難道耶和華單與摩西說話，不也與我們說話嗎？」（12:1-2）這是權力的嫉妒。經文在這裡插了一句旁白：「摩西為人極其謙和，勝過世上的眾人」（12:3）。神把三個人召到會幕，宣告：摩西與他面對面說話，不用謎語（12:6-8）。米利暗長了大痲瘋，白如雪。摩西立刻喊著說：「神啊，求你醫治她！」（12:13）。她在營外隔離七天；「百姓沒有行路，等到米利暗被領進來」（12:15）。",
      en: "Miriam and Aaron speak against Moses “because of the Cushite woman whom he had married,” but the real complaint is: “Has Yahweh indeed spoken only with Moses? Hasn’t he spoken also with us?” (12:1–2). It is jealousy over authority. The narrator adds an aside: “Now the man Moses was very humble, more than all the men who were on the surface of the earth” (12:3). God calls the three to the Tent and declares that he speaks with Moses face to face, not in riddles (12:6–8). Miriam becomes leprous, white as snow. Moses immediately cries, “Heal her, God, I beg you” (12:13). She is shut outside the camp seven days, and “the people didn’t travel until Miriam was brought in again” (12:15)."
    },
    quote: { ref: "12:3",
      zh: "摩西為人極其謙和，勝過世上的眾人",
      en: "Now the man Moses was very humble, more than all the men who were on the surface of the earth" },
    keyVerses: ["12:1", "12:2", "12:3", "12:6", "12:7", "12:8", "12:13", "12:14", "12:15"],
    intro: {
      zh: "「古實女子」（12:1）是誰（西坡拉，米甸人，還是另一位古實，即非洲的女子），學者有不同看法。「謙和」（anav）一語，有人認為是摩西自己寫的，也有人認為是後來編者的附註。",
      en: "Who the “Cushite woman” (12:1) was (Zipporah, a Midianite, or another wife from Cush) scholars see differently. “Humble” (anav) is taken by some as Moses’ own words and by others as a later editor’s note."
    },
    tip: {
      zh: "「古實女子」是誰，有不同看法（西坡拉，或另一位妻子）。",
      en: "Who the “Cushite woman” was (Zipporah, or another wife) is debated."
    },
    related: ["quail_and_the_seventy_elders", "twelve_spies", "korah", "aarons_rod"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "twelve_spies", book: "numbers", no: 5, kind: "other", type: "vision", rarity: 4,
    zh: "十二個探子", en: "The Twelve Spies",
    tag: { zh: "我們自己看著如同蚱蜢", en: "We Were in Our Own Sight as Grasshoppers" },
    role: { zh: "探察迦南、百姓不信（13–14 章）", en: "Scouting Canaan; the people refuse (chs. 13–14)" },
    ch: [13, 14],
    passages: ["13:1-33", "14:1-45"],
    moves: [
      { zh: "我們足能得勝", en: "We Are Well Able", ref: "13:30",
        dzh: "我們立刻上去得那地吧！我們足能得勝。",
        den: "Let us go up at once, and possess it; for we are well able to overcome it!" },
      { zh: "如同蚱蜢", en: "Like Grasshoppers", ref: "13:33",
        dzh: "據我們看，自己就如蚱蜢一樣；據他們看，我們也是如此。",
        den: "We were in our own sight as grasshoppers, and so we were in their sight." }
    ],
    traits: [
      { k: "strength", zh: "探得了美地：流奶與蜜，出產豐富（13:23, 27）", en: "They found a rich land, flowing with milk and honey (13:23, 27)" },
      { k: "weakness", zh: "十個探子報惡信，百姓信了他們，不信神（13:32；14:2-4）", en: "Ten gave a bad report; the people believed them rather than God (13:32; 14:2–4)" }
    ],
    lesson: {
      zh: "神吩咐摩西派十二個人，每支派一個，去窺探迦南。四十天後，他們帶回一串要兩個人抬的葡萄，說那地果然流奶與蜜（13:23, 27）。但十個人說：那裡的人強壯，城邑堅固，我們看自己如蚱蜢（13:28-33）。只有迦勒和約書亞說：「我們足能得勝」（13:30；14:6-9）。百姓哭了一夜，想立首領回埃及，要用石頭打死迦勒和約書亞（14:1-10）。結果：「按你們窺探那地的四十日，一年頂一日，你們要擔當罪孽四十年」（14:34）。這一代，除迦勒與約書亞外，不得進入應許地。",
      en: "God has Moses send twelve men, one from each tribe, to scout Canaan. After forty days they return with a cluster of grapes so heavy two men carry it, and say the land does flow with milk and honey (13:23, 27). But ten say the people are strong, the cities fortified, and “we were in our own sight as grasshoppers” (13:28–33). Only Caleb and Joshua say, “we are well able” (13:30; 14:6–9). The people weep all night, want to choose a leader and go back to Egypt, and talk of stoning Caleb and Joshua (14:1–10). The verdict: “After the number of the days in which you spied out the land, even forty days, for every day a year, you will bear your iniquities, even forty years” (14:34). Except for Caleb and Joshua, that generation will not enter the land."
    },
    quote: { ref: "13:30",
      zh: "我們立刻上去得那地吧！我們足能得勝",
      en: "Let us go up at once, and possess it; for we are well able to overcome it!" },
    keyVerses: ["13:2", "13:23", "13:27", "13:30", "13:31", "13:33", "14:2", "14:9", "14:24", "14:29", "14:34"],
    intro: {
      zh: "「亞衲族人，就是偉人」（13:33）：經文把「偉人」與創世記 6:4 的「偉人」用同一個字（Nephilim），他們是否真的是巨人，探子的報告是否誇大（13:32「報惡信」），學者有不同看法。詩篇 95 篇與希伯來書 3–4 章把這個故事當成對後來信徒的提醒。",
      en: "“The Nephilim, the sons of Anak” (13:33): the word is the same as in Genesis 6:4; whether they were literally giants or the spies exaggerated (13:32, “an evil report”) scholars see differently. Psalm 95 and Hebrews 3–4 take this story as a warning to later believers."
    },
    tip: {
      zh: "「偉人」（Nephilim）是否真是巨人，還是探子誇大，有不同看法；來 3–4 章以此警戒信徒。",
      en: "Whether the Nephilim were real giants or the spies exaggerated is debated; Hebrews 3–4 uses the story as a warning."
    },
    related: ["caleb", "census_and_camp", "korah", "moses_strikes_the_rock"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "caleb", book: "numbers", no: 6, kind: "person", type: "faith", rarity: 4,
    zh: "迦勒", en: "Caleb",
    tag: { zh: "他另有一個心志，專一跟從我", en: "He Had Another Spirit and Followed Me Fully" },
    role: { zh: "探子之一，唯一與約書亞進入應許地的人（13–14 章）", en: "One of the spies; with Joshua, the only adult to enter the land (chs. 13–14)" },
    ch: [13, 14, 26, 32, 34],
    names: ["迦勒"],
    moves: [
      { zh: "安撫百姓", en: "Stilled the People", ref: "13:30",
        dzh: "迦勒在摩西面前安撫百姓，說：「我們立刻上去得那地吧！」",
        den: "Caleb stilled the people before Moses, and said, “Let us go up at once, and possess it" },
      { zh: "專一跟從", en: "Followed Fully", ref: "14:24",
        dzh: "惟獨我的僕人迦勒，因他另有一個心志，專一跟從我。",
        den: "But my servant Caleb, because he had another spirit with him, and has followed me fully" }
    ],
    traits: [
      { k: "strength", zh: "少數人也不隨眾，專一跟從神（14:24）", en: "Stands with the minority and follows God fully (14:24)" },
      { k: "identity", zh: "猶大支派的代表；他的後裔得了那地（14:24；34:19）", en: "The representative of Judah; his offspring receive the land (14:24; 34:19)" }
    ],
    lesson: {
      zh: "迦勒是猶大支派的探子。十個同伴報了壞消息，他卻在摩西面前「安撫百姓」，說：「我們立刻上去得那地吧！我們足能得勝」（13:30）。百姓要用石頭打他，他沒有退讓。神對他的評語是：「我的僕人迦勒，因他另有一個心志，專一跟從我，我就把他領進他所去過的那地」（14:24）。全書的曠野一代人，只有他與約書亞活著進入應許地。他的故事在約書亞記 14 章繼續：八十五歲的迦勒仍然說：「求你將耶和華那日應許我的這山地給我。」",
      en: "Caleb, the spy from Judah, quiets the people before Moses when the other ten bring a bad report: “Let us go up at once, and possess it; for we are well able to overcome it!” (13:30). The people talk of stoning him, but he does not back down. God’s verdict: “My servant Caleb, because he had another spirit with him, and has followed me fully, him I will bring into the land into which he went” (14:24). Of the whole wilderness generation only he and Joshua enter the promised land. His story continues in Joshua 14, where the eighty-five-year-old Caleb still says, “Give me this hill country.”"
    },
    quote: { ref: "14:24",
      zh: "惟獨我的僕人迦勒，因他另有一個心志，專一跟從我",
      en: "But my servant Caleb, because he had another spirit with him, and has followed me fully" },
    keyVerses: ["13:6", "13:30", "14:6", "14:9", "14:24", "14:30", "26:65", "32:12", "34:19"],
    intro: {
      zh: "「他另有一個心志。」（14:24）「專一跟從」直譯是「完全地充滿跟隨」。他是基尼洗族人（32:12；書 14:6）還是猶大人（13:6），學者有不同解釋：可能是外族人被接納入猶大。",
      en: "“He had another spirit with him” (14:24). “Followed me fully” is literally “filled up after me.” Whether he is a Kenizzite (32:12; Josh 14:6) or a Judahite (13:6) is explained in different ways; he may be a foreign clan absorbed into Judah."
    },
    tip: {
      zh: "迦勒是基尼洗族人還是猶大人，有不同解釋（可能是被猶大吸納的外族）。",
      en: "Whether Caleb is a Kenizzite or a Judahite is explained in different ways (perhaps a clan absorbed into Judah)."
    },
    related: ["twelve_spies", "census_and_camp", "korah", "zelophehads_daughters"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "korah", book: "numbers", no: 7, kind: "person", type: "scheme", rarity: 3,
    zh: "可拉", en: "Korah",
    tag: { zh: "你們擅自專權！", en: "You Take Too Much on Yourselves!" },
    role: { zh: "領導叛亂的利未人（16 章）", en: "The Levite who led a rebellion (ch. 16)" },
    ch: [16, 26, 27],
    names: ["可拉"],
    moves: [
      { zh: "擅自專權", en: "You Take Too Much", ref: "16:3",
        dzh: "你們擅自專權！全會眾個個既是聖潔，耶和華也在他們中間。",
        den: "You take too much on yourself, since all the congregation are holy, everyone of them" },
      { zh: "地開了口", en: "The Earth Opened", ref: "16:32",
        dzh: "把他們和他們的家眷，並一切屬可拉的人丁、財物，都吞下去。",
        den: "The earth opened its mouth and swallowed them up, with their households, all of Korah’s men, and all their goods." }
    ],
    traits: [
      { k: "strength", zh: "他的話有真理的一面：「全會眾個個既是聖潔」（16:3）", en: "His claim has some truth: “all the congregation are holy” (16:3)" },
      { k: "weakness", zh: "為自己的權位，攻擊神所設立的人（16:8-11）", en: "Seeks status by attacking those God appointed (16:8–11)" }
    ],
    lesson: {
      zh: "可拉是利未支派哥轄族的人，與流便支派的大坍、亞比蘭等二百五十個首領，聚集攻擊摩西與亞倫：「全會眾個個既是聖潔，耶和華也在他們中間，你們為甚麼自高？」（16:3）。摩西說：你們已經是利未人，專管帳幕，為什麼還要求祭司的職分？（16:8-10）神的審判臨到：地開了口，吞下可拉的同黨，又有火燒滅二百五十個獻香的人（16:31-35）。隔天，百姓又怨，瘟疫發作，亞倫拿著香爐站在活人與死人之間，瘟疫止息（16:46-48）。可拉的子孫並未都滅絕（26:11），後來成為詩篇中「可拉後裔的詩」的歌者。",
      en: "Korah, a Levite of the Kohathite clan, joins Dathan, Abiram and 250 community leaders to confront Moses and Aaron: “all the congregation are holy, everyone of them, and Yahweh is among them. Why do you lift yourselves up above Yahweh’s assembly?” (16:3). Moses asks why Levites, already charged with the tabernacle, are seeking the priesthood too (16:8–10). Judgment falls: the earth opens and swallows Korah’s party, and fire consumes the 250 incense-bearers (16:31–35). The next day the people grumble again, a plague starts, and Aaron stands with his censer between the living and the dead until it stops (16:46–48). Korah’s line does not all die out (26:11); later the “sons of Korah” are singers of psalms."
    },
    quote: { ref: "16:3",
      zh: "你們擅自專權！全會眾個個既是聖潔，耶和華也在他們中間",
      en: "all the congregation are holy, everyone of them, and Yahweh is among them" },
    keyVerses: ["16:1", "16:3", "16:5", "16:10", "16:31", "16:32", "16:33", "16:46", "16:48", "26:10", "26:11"],
    intro: {
      zh: "「可拉的子孫並沒有死。」（26:11）這一章的審判很嚴厲，經文也同時記下了摩西的代求（16:22）。猶大書 11 節把「可拉的背叛」作為對教會中背棄權柄者的警戒；可拉的叛亂是否是出於真心的「平等」要求，有不同的讀法。",
      en: "“The sons of Korah didn’t die” (26:11). The judgment of this chapter is severe, and the text also records Moses’ intercession (16:22). Jude 11 uses “Korah’s rebellion” as a warning to those who reject authority in the church; whether Korah’s protest was a sincere call for equality is read differently."
    },
    tip: {
      zh: "「可拉的子孫並沒有死」（26:11），後來成為詩篇「可拉後裔的詩」的歌者。",
      en: "“The sons of Korah didn’t die” (26:11); they later appear as the singers of the “Psalms of the sons of Korah.”"
    },
    related: ["aarons_rod", "humble_moses", "twelve_spies", "moses_strikes_the_rock"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "aarons_rod", book: "numbers", no: 8, kind: "other", type: "power", rarity: 3,
    zh: "亞倫發芽的杖", en: "Aaron’s Budding Staff",
    tag: { zh: "生了花苞，開了花，結了熟杏", en: "Sprouted, Budded, Blossomed, Bore Ripe Almonds" },
    role: { zh: "神揀選亞倫的記號（17 章）", en: "The sign of God’s choice of Aaron (ch. 17)" },
    ch: [17],
    passages: ["17:1-13"],
    moves: [
      { zh: "杖發了芽", en: "The Staff Sprouted", ref: "17:8",
        dzh: "誰知利未族亞倫的杖已經發了芽，生了花苞，開了花，結了熟杏。",
        den: "behold, Aaron’s rod for the house of Levi had sprouted, budded, produced blossoms, and bore ripe almonds." },
      { zh: "留作記號", en: "A Token Kept", ref: "17:10",
        dzh: "把亞倫的杖還放在法櫃前，給這些背叛之子留作記號。",
        den: "Put back the rod of Aaron before the testimony, to be kept for a token against the children of rebellion" }
    ],
    traits: [
      { k: "strength", zh: "從枯木生出果實，是神揀選的明證（17:8）", en: "Fruit from dead wood: clear proof of God’s choice (17:8)" },
      { k: "identity", zh: "與十二支派的杖一同放在會幕（17:2-7）", en: "Placed in the Tent of the Testimony with the staffs of the twelve tribes (17:2–7)" }
    ],
    lesson: {
      zh: "可拉的叛亂之後，百姓仍在埋怨。神吩咐摩西：每支派取一根杖，寫上族長的名，亞倫的名寫在利未的杖上，放在會幕法櫃前；「我所揀選的那人，他的杖必發芽」（17:5）。第二天早上，只有亞倫的杖發了芽、生了花苞、開了花，又結了熟杏（17:8）。杖要留在法櫃前，作為「給這些背叛之子的記號」（17:10）。希伯來書 9:4 提到，約櫃裡有「發芽的杖」。這根杖提醒人：生命與職分不是靠自己爭來的，是神所賜的。",
      en: "After Korah, the people still murmur. God tells Moses to take a staff from each tribe, writing each leader’s name on his, with Aaron’s name on the staff of Levi, and lay them before the testimony: “The man whom I choose, his rod shall bud” (17:5). Next morning only Aaron’s has sprouted, budded, blossomed and borne ripe almonds (17:8). The staff is kept before the ark “for a token against the children of rebellion” (17:10). Hebrews 9:4 speaks of “Aaron’s rod that budded” in the ark. The staff says that life and calling are not won by contention but given by God."
    },
    quote: { ref: "17:8",
      zh: "誰知利未族亞倫的杖已經發了芽，生了花苞，開了花，結了熟杏",
      en: "Aaron’s rod for the house of Levi had sprouted, budded, produced blossoms, and bore ripe almonds" },
    keyVerses: ["17:2", "17:5", "17:8", "17:10", "17:13"],
    intro: {
      zh: "「我所揀選的那人，他的杖必發芽。」（17:5）杏樹（shaked）是春天最早開花的樹，與耶利米書 1:11-12 的「杏樹枝」有關。杖是否真的放在約櫃裡（來 9:4 的說法），還是放在櫃前（民 17:10），有不同的讀法。",
      en: "“The man whom I choose, his rod shall bud” (17:5). The almond (shaked) is the first tree to blossom in spring, linked to Jeremiah 1:11–12. Whether the staff was kept in the ark (Heb 9:4) or before it (Num 17:10) is read differently."
    },
    tip: {
      zh: "杖是放在約櫃裡（來 9:4），還是櫃前（民 17:10），有不同的讀法。",
      en: "Whether the staff was inside the ark (Heb 9:4) or before it (Num 17:10) is read differently."
    },
    related: ["korah", "humble_moses", "moses_strikes_the_rock", "aaronic_blessing"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "moses_strikes_the_rock", book: "numbers", no: 9, kind: "other", type: "power", rarity: 3,
    zh: "米利巴的水", en: "The Waters of Meribah",
    tag: { zh: "因為你們不信我，必不得領這會眾進去", en: "You Shall Not Bring This Assembly into the Land" },
    role: { zh: "摩西與亞倫的失誤、亞倫去世（20 章）", en: "The failure of Moses and Aaron; Aaron’s death (ch. 20)" },
    ch: [20, 27],
    passages: ["20:1-13", "20:22-29", "27:12-14"],
    moves: [
      { zh: "你們這些背叛的人", en: "You Rebels", ref: "20:10",
        dzh: "摩西說：「你們這些背叛的人聽我說：我為你們使水從這磐石中流出來嗎？」",
        den: "he said to them, “Hear now, you rebels! Shall we bring water out of this rock for you?”" },
      { zh: "必不得進入", en: "Not Into the Land", ref: "20:12",
        dzh: "因為你們不信我，不在以色列人眼前尊我為聖，所以你們必不得領這會眾進我所賜給他們的地去。",
        den: "Because you didn’t believe in me, to sanctify me in the eyes of the children of Israel, therefore you shall not bring this assembly into the land" }
    ],
    traits: [
      { k: "strength", zh: "水依然從磐石湧出，會眾得以喝（20:11）", en: "Water still pours out; the people drink (20:11)" },
      { k: "weakness", zh: "摩西動怒，擊打磐石兩下，沒有照吩咐「吩咐」磐石（20:8, 11）", en: "Moses, angry, strikes the rock twice rather than speaking to it (20:8, 11)" }
    ],
    lesson: {
      zh: "米利暗在加低斯去世（20:1）。會眾沒有水，又與摩西爭鬧。神吩咐摩西：拿杖，吩咐磐石發出水來（20:8）。摩西招聚會眾，說：「你們這些背叛的人聽我說：我為你們使水從這磐石中流出來嗎？」然後舉手，用杖擊打磐石兩下（20:10-11）。水湧出來，但神對摩西、亞倫說：「因為你們不信我，不在以色列人眼前尊我為聖，所以你們必不得領這會眾進我所賜給他們的地去」（20:12）。不久，亞倫在何珥山去世，他的兒子以利亞撒接了祭司的職任（20:22-29）。",
      en: "Miriam dies at Kadesh (20:1). The congregation has no water and quarrels with Moses. God tells him to take the rod and speak to the rock (20:8). Moses gathers the assembly: “Hear now, you rebels! Shall we bring water out of this rock for you?” and then lifts his hand and strikes the rock twice (20:10–11). Water pours out, but God says to Moses and Aaron, “Because you didn’t believe in me, to sanctify me in the eyes of the children of Israel, therefore you shall not bring this assembly into the land which I have given them” (20:12). Soon afterward Aaron dies on Mount Hor, and his son Eleazar takes up the priesthood (20:22–29)."
    },
    quote: { ref: "20:12",
      zh: "因為你們不信我，不在以色列人眼前尊我為聖",
      en: "Because you didn’t believe in me, to sanctify me in the eyes of the children of Israel" },
    keyVerses: ["20:1", "20:8", "20:10", "20:11", "20:12", "20:13", "20:24", "20:28", "27:14"],
    intro: {
      zh: "「米利巴」意思是「爭鬧」。摩西的罪到底是什麼（擊打而非吩咐、發怒、說「我們」使水流出、不信），學者有許多不同的解釋；詩篇 106:32-33 說是因百姓而使他口出狂言。這件事說明：連最忠心的僕人，也不能越過神的聖潔。",
      en: "“Meribah” means “quarrel.” What exactly Moses’ sin was (striking instead of speaking, anger, saying “we” bring water, unbelief) scholars explain in many ways; Psalm 106:32–33 says the people’s rebellion made him speak rashly. The story shows that even the most faithful servant may not trifle with God’s holiness."
    },
    tip: {
      zh: "摩西的失誤到底是什麼（擊打、發怒、說「我們」或不信），有不同的解釋。",
      en: "What exactly Moses’ failing was (striking, anger, saying “we,” or unbelief) is explained in different ways."
    },
    related: ["aarons_rod", "bronze_serpent", "korah", "humble_moses"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "bronze_serpent", book: "numbers", no: 10, kind: "other", type: "faith", rarity: 5,
    zh: "銅蛇", en: "The Bronze Serpent",
    tag: { zh: "凡被咬的，一望這蛇，就必得活", en: "Everyone Who Is Bitten, When He Sees It, Shall Live" },
    role: { zh: "火蛇與銅蛇的醫治（21:4-9）", en: "The venomous snakes and the serpent of bronze (21:4–9)" },
    ch: [21],
    passages: ["21:4-9"],
    moves: [
      { zh: "火蛇", en: "The Venomous Snakes", ref: "21:6",
        dzh: "於是耶和華使火蛇進入百姓中間，蛇就咬他們。以色列人中死了許多。",
        den: "Yahweh sent venomous snakes among the people, and they bit the people. Many people of Israel died." },
      { zh: "一望就活", en: "Look and Live", ref: "21:9",
        dzh: "凡被蛇咬的，一望這銅蛇就活了。",
        den: "If a serpent had bitten any man, when he looked at the serpent of brass, he lived." }
    ],
    traits: [
      { k: "strength", zh: "醫治來自「望」：信靠神所指示的方法（21:8-9）", en: "Healing comes by looking: trust in the way God gave (21:8–9)" },
      { k: "weakness", zh: "百姓又埋怨：「我們的心厭惡這淡薄的食物」（21:5）", en: "The people complain again: “our soul loathes this light bread” (21:5)" }
    ],
    lesson: {
      zh: "百姓繞過以東地，路難走，又怨讟神和摩西：「這裡沒有糧，沒有水，我們的心厭惡這淡薄的食物」（21:5）。神使火蛇進入營中，咬死了許多人。百姓承認有罪，求摩西代禱。神的指示出人意外：「你製造一條火蛇，掛在杆子上；凡被咬的，一望這蛇，就必得活」（21:8）。摩西製造了一條銅蛇，被咬的一望就活了。耶穌對尼哥底母說：「摩西在曠野怎樣舉蛇，人子也必照樣被舉起來，叫一切信他的人都得永生」（約 3:14-15）。",
      en: "Skirting Edom, the people grow discouraged and speak against God and Moses: “there is no bread, and there is no water; and our soul loathes this disgusting food” (21:5). God sends venomous snakes, and many die. The people confess and ask Moses to pray. God’s answer is surprising: “Make a venomous snake, and set it on a pole. It shall happen, that everyone who is bitten, when he sees it, shall live” (21:8). Moses makes a bronze serpent and the bitten who look at it live. Jesus tells Nicodemus, “As Moses lifted up the serpent in the wilderness, even so must the Son of Man be lifted up, that whoever believes in him should not perish, but have eternal life” (John 3:14–15)."
    },
    quote: { ref: "21:8",
      zh: "你製造一條火蛇，掛在杆子上；凡被咬的，一望這蛇，就必得活",
      en: "everyone who is bitten, when he sees it, shall live" },
    keyVerses: ["21:4", "21:5", "21:6", "21:7", "21:8", "21:9"],
    intro: {
      zh: "「摩西便製造一條銅蛇，掛在杆子上。」（21:9）這條銅蛇後來被保存，到了希西家王時，百姓向它燒香，他就把它打碎，稱它為「銅塊」（王下 18:4）。蛇為什麼成為醫治的記號，與古代近東的蛇像、醫神的關係，學者有不同的討論；約翰福音 3:14 把它視為基督被舉起的預表。",
      en: "“Moses made a serpent of brass, and set it on the pole” (21:9). The bronze serpent was later kept, and in Hezekiah’s time the people were burning incense to it, so he broke it and called it “a piece of brass” (2 Kings 18:4). Why a snake became the sign of healing, and its link with serpent images and healing gods in the ancient Near East, scholars discuss; John 3:14 reads it as a type of Christ lifted up."
    },
    tip: {
      zh: "這條銅蛇後來被希西家打碎（王下 18:4）；約翰福音 3:14 把它視為基督被舉起的預表。",
      en: "Hezekiah later broke this serpent (2 Kings 18:4); John 3:14 reads it as a type of Christ lifted up."
    },
    related: ["moses_strikes_the_rock", "balaam", "quail_and_the_seventy_elders", "twelve_spies"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "balaam", book: "numbers", no: 11, kind: "person", type: "vision", rarity: 6,
    zh: "巴蘭", en: "Balaam",
    tag: { zh: "有星要出於雅各", en: "A Star Will Come Out of Jacob" },
    role: { zh: "被僱來咒詛以色列的先知（22–24 章）", en: "The prophet hired to curse Israel (chs. 22–24)" },
    ch: [22, 23, 24, 31],
    passages: ["22:1-41", "23:1-30", "24:1-25", "31:8", "31:16"],
    moves: [
      { zh: "神非人", en: "God Is Not a Man", ref: "23:19",
        dzh: "神非人，必不致說謊，也非人子，必不致後悔。",
        den: "God is not a man, that he should lie, nor a son of man, that he should repent." },
      { zh: "有星要出於雅各", en: "A Star from Jacob", ref: "24:17",
        dzh: "有星要出於雅各，有杖要興於以色列。",
        den: "A star will come out of Jacob. A scepter will rise out of Israel" }
    ],
    traits: [
      { k: "strength", zh: "只說神所賜給他的話：咒詛變祝福（23:12；24:13）", en: "Speaks only what God gives him: curses turn to blessings (23:12; 24:13)" },
      { k: "weakness", zh: "貪圖酬金；後來教唆以色列人拜巴力（31:16）", en: "Drawn by reward; later advised seducing Israel to Baal (31:16)" }
    ],
    lesson: {
      zh: "摩押王巴勒見以色列人人數眾多，就派人帶著酬金，請米所波大米的先知巴蘭來咒詛他們（22:5-6）。巴蘭三番兩次對使者說，他只能說耶和華給他的話；但他還是去了，神的使者站在路上攔阻他，只有他的驢看見（22:21-35）。在山頂上，巴蘭四次開口，每次都是祝福而非咒詛：「神非人，必不致說謊…他發言豈不要成就呢？」（23:19）最後一次，他說：「有星要出於雅各，有杖要興於以色列」（24:17）。新約對巴蘭的評價不高（彼後 2:15；猶 11；啟 2:14）：他貪財，又被視為教以色列人拜巴力的人（31:16）。",
      en: "Seeing Israel’s numbers, King Balak of Moab sends elders with fees for divination to Balaam, a prophet from Mesopotamia, to curse them (22:5–6). Balaam tells the messengers again and again that he can only say what Yahweh gives him; yet he goes, and Yahweh’s angel stands in his way, seen first only by his donkey (22:21–35). On the hilltops Balaam speaks four oracles, each a blessing, not a curse: “God is not a man, that he should lie… Has he said, and will he not do it?” (23:19). The last says, “A star will come out of Jacob. A scepter will rise out of Israel” (24:17). The New Testament has a poor view of Balaam (2 Pet 2:15; Jude 11; Rev 2:14): he loved reward, and Numbers 31:16 says he counseled Israel’s seduction to Baal."
    },
    quote: { ref: "24:17",
      zh: "有星要出於雅各，有杖要興於以色列",
      en: "A star will come out of Jacob. A scepter will rise out of Israel" },
    keyVerses: ["22:5", "22:12", "22:18", "22:20", "22:35", "23:8", "23:12", "23:19", "24:2", "24:13", "24:17", "31:16"],
    intro: {
      zh: "「有星要出於雅各。」（24:17）猶太傳統與基督教傳統都把它讀為彌賽亞的預言；馬太福音 2 章的「星」有人與此相連。巴蘭是真先知還是占卜者，經文兩方面都有證據：他得到神的話（22:9, 20；24:2），但他的動機與結局（31:8）受到譴責。1967 年在約旦的 Deir Alla 找到了提到「巴蘭」的古碑文。",
      en: "“A star will come out of Jacob” (24:17). Jewish and Christian tradition both read this as a messianic prophecy; some link it to the star of Matthew 2. Whether Balaam was a true prophet or a diviner, the text gives evidence both ways: he receives God’s word (22:9, 20; 24:2), but his motives and end (31:8) are condemned. In 1967 an ancient inscription naming a “Balaam” was found at Deir Alla in Jordan."
    },
    tip: {
      zh: "巴蘭是真先知還是占卜者，有不同看法；1967 年 Deir Alla 的碑文也提到「巴蘭」。",
      en: "Whether Balaam was a true prophet or a diviner is debated; a 1967 inscription at Deir Alla names a “Balaam.”"
    },
    related: ["balaams_donkey", "phinehas", "bronze_serpent", "aaronic_blessing"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "balaams_donkey", book: "numbers", no: 12, kind: "other", type: "beast", rarity: 3,
    zh: "會說話的驢", en: "Balaam’s Donkey",
    tag: { zh: "耶和華叫驢開口", en: "Yahweh Opened the Donkey’s Mouth" },
    role: { zh: "看見神的使者的驢（22:21-35）", en: "The donkey who saw the angel (22:21–35)" },
    ch: [22],
    passages: ["22:21-35"],
    moves: [
      { zh: "驢開口", en: "The Donkey Speaks", ref: "22:28",
        dzh: "耶和華叫驢開口，對巴蘭說：「我向你行了甚麼，你竟打我這三次呢？」",
        den: "Yahweh opened the mouth of the donkey, and she said to Balaam, “What have I done to you, that you have struck me these three times?”" },
      { zh: "眼目明亮", en: "Eyes Opened", ref: "22:31",
        dzh: "耶和華使巴蘭的眼目明亮，他就看見耶和華的使者站在路上。",
        den: "Yahweh opened the eyes of Balaam, and he saw Yahweh’s angel standing in the way, with his sword drawn in his hand" }
    ],
    traits: [
      { k: "strength", zh: "比先知更早看見神的使者（22:23, 25, 27）", en: "Saw the angel before the prophet did (22:23, 25, 27)" },
      { k: "identity", zh: "「我不是你從小時直到今日所騎的驢嗎？」（22:30）", en: "“Am I not your donkey… all your life long until today?” (22:30)" }
    ],
    lesson: {
      zh: "巴蘭騎驢上路，神的使者拿著拔出的刀站在路上攔阻，驢三次避開：一次轉進田裡，一次擠到牆邊壓傷巴蘭的腳，一次臥在地上（22:23-27）。巴蘭三次打驢。「耶和華叫驢開口」，驢說：「我不是你從小時直到今日所騎的驢嗎？我素常向你這樣行過嗎？」（22:28-30）接著，耶和華使巴蘭的眼目明亮，他才看見使者，俯伏在地（22:31）。這一幕帶著幽默，也有一個嚴肅的對比：先知看不見的，一頭驢看見了。",
      en: "Balaam is riding his donkey when Yahweh’s angel stands in the road with a drawn sword. The donkey turns aside three times: once into a field, once pressing against a wall and crushing Balaam’s foot, once lying down under him (22:23–27). Balaam beats her each time. Then “Yahweh opened the mouth of the donkey,” and she says, “Am I not your donkey, on which you have ridden all your life long until today? Was I ever in the habit of doing so to you?” (22:28–30). Then Yahweh opens Balaam’s eyes and he sees the angel and falls on his face (22:31). The scene is comic but with a serious contrast: what the prophet could not see, a donkey did."
    },
    quote: { ref: "22:28",
      zh: "耶和華叫驢開口，對巴蘭說",
      en: "Yahweh opened the mouth of the donkey, and she said to Balaam" },
    keyVerses: ["22:21", "22:23", "22:27", "22:28", "22:30", "22:31", "22:32", "22:34"],
    intro: {
      zh: "「你為甚麼這三次打你的驢呢？」（22:32）這件事如何理解（字面的神蹟、異象，或是文學的描寫），有不同的看法；彼得後書 2:16 提到「那啞口的驢以人言攔阻先知的狂妄」。耶和華的使者在這裡是持刀的敵擋者。",
      en: "“Why have you struck your donkey these three times?” (22:32). How to understand it (literal miracle, vision, or literary portrayal) is seen differently; 2 Peter 2:16 mentions “a mute donkey spoke with a man’s voice and stopped the prophet’s madness.” The angel of Yahweh here is an armed adversary on the road."
    },
    tip: {
      zh: "驢開口是字面的神蹟、異象還是文學的描寫，有不同看法；彼得後書 2:16 提到這件事。",
      en: "Whether the speaking donkey is literal miracle, vision or literary portrayal is seen differently; 2 Peter 2:16 mentions it."
    },
    related: ["balaam", "phinehas", "bronze_serpent", "moses_strikes_the_rock"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "phinehas", book: "numbers", no: 13, kind: "person", type: "power", rarity: 3,
    zh: "非尼哈", en: "Phinehas",
    tag: { zh: "他為神有忌邪的心，為以色列人贖罪", en: "He Was Jealous for His God and Made Atonement" },
    role: { zh: "亞倫的孫子、巴力毘珥的事件（25 章）", en: "Aaron’s grandson at Baal of Peor (ch. 25)" },
    ch: [25, 31],
    names: ["非尼哈"],
    moves: [
      { zh: "手拿著槍", en: "He Took a Spear", ref: "25:7",
        dzh: "祭司亞倫的孫子，以利亞撒的兒子非尼哈看見了，就從會中起來，手裡拿著槍。",
        den: "When Phinehas, the son of Eleazar, the son of Aaron the priest, saw it, he rose up from the middle of the congregation, and took a spear in his hand." },
      { zh: "平安的約", en: "A Covenant of Peace", ref: "25:12",
        dzh: "我將我平安的約賜給他。",
        den: "Behold, I give to him my covenant of peace." }
    ],
    traits: [
      { k: "strength", zh: "在眾人猶豫時採取行動，使瘟疫止息（25:8）", en: "Acts when others hesitate, and the plague stops (25:8)" },
      { k: "weakness", zh: "他的行動（用槍刺死兩人）是難讀的經文，容易被濫用", en: "His act (killing two with a spear) is a hard text, easily misused" }
    ],
    lesson: {
      zh: "以色列人在什亭與摩押的女子行淫，並隨她們去拜巴力毘珥（25:1-3）。瘟疫發作，死了二萬四千人（25:9）。一個以色列人當著摩西和全會眾，把一個米甸女子帶進營中；祭司亞倫的孫子非尼哈拿著槍，進了帳篷，將兩人刺透，瘟疫就止息（25:6-8）。神說：他「使我向以色列人所發的怒消了」，賜他「平安的約」，與他的後裔「永遠當祭司職任的約」（25:11-13）。這是一個難讀的故事：它所記的是一個時刻的行動，並不是對私刑的許可；詩篇 106:30-31 稱許他的「站起來」，也有人強調這是對以色列背叛的獨特情況。",
      en: "At Shittim Israel is drawn into sexual immorality with Moabite women and into the worship of Baal of Peor (25:1–3). A plague breaks out and 24,000 die (25:9). When an Israelite brings a Midianite woman into the camp before Moses and the whole congregation, Phinehas, Aaron’s grandson, takes a spear, follows them into the tent and pierces both; the plague stops (25:6–8). God says he “has turned my wrath away” and grants him “my covenant of peace” and an everlasting priesthood (25:11–13). It is a hard story: it records an act in a single crisis, not a license for vigilante violence; Psalm 106:30–31 commends his standing up, while others stress the singular circumstances of Israel’s apostasy."
    },
    quote: { ref: "25:12",
      zh: "我將我平安的約賜給他",
      en: "I give to him my covenant of peace" },
    keyVerses: ["25:1", "25:3", "25:6", "25:7", "25:8", "25:9", "25:11", "25:12", "25:13", "31:6"],
    intro: {
      zh: "「我將我平安的約賜給他。」（25:12）非尼哈的行動在聖經中被稱許（詩 106:30-31），也在歷史上被極端團體援引來為暴力辯護，這是對經文的濫用。讀這段經文要分辨「記載」與「認可」，並留意這是一次特定的歷史情境，而非一般的原則。",
      en: "“I give to him my covenant of peace” (25:12). Phinehas’s act is commended in Scripture (Ps 106:30–31) and has also been invoked historically by extremist groups to justify violence, a misuse of the text. Read it by distinguishing “recorded” from “approved,” as a particular historical crisis, not a general principle."
    },
    tip: {
      zh: "非尼哈的行動在歷史上被極端團體援引來為暴力辯護，這是對經文的濫用；要留意它是特定的歷史情境。",
      en: "Phinehas’s act has been invoked by extremist groups to justify violence, a misuse of the text; note that it is a specific historical crisis."
    },
    related: ["balaam", "bronze_serpent", "korah", "census_and_camp"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "zelophehads_daughters", book: "numbers", no: 14, kind: "person", type: "love", rarity: 4,
    zh: "西羅非哈的女兒", en: "The Daughters of Zelophehad",
    tag: { zh: "為甚麼把我們父親的名除掉呢？", en: "Why Should Our Father’s Name Be Taken Away?" },
    role: { zh: "瑪拉、挪阿、曷拉、密迦、得撒（26–27；36 章）", en: "Mahlah, Noa, Hoglah, Milcah and Tirzah (chs. 26–27; 36)" },
    ch: [26, 27, 33, 36],
    names: ["瑪拉", "挪阿", "曷拉", "密迦", "得撒"],
    moves: [
      { zh: "來到摩西面前", en: "Before Moses", ref: "27:4",
        dzh: "為甚麼因我們的父親沒有兒子就把他的名從他族中除掉呢？",
        den: "Why should the name of our father be taken away from among his family, because he had no son? Give to us a possession among the brothers of our father." },
      { zh: "說得有理", en: "They Speak Right", ref: "27:7",
        dzh: "西羅非哈的女兒說得有理。你定要把地分給她們為業。",
        den: "The daughters of Zelophehad speak right. You shall surely give them a possession of an inheritance among their father’s brothers." }
    ],
    traits: [
      { k: "strength", zh: "勇敢站在摩西、祭司與全會眾面前，據理力爭（27:2-4）", en: "Stood before Moses, the priest and the whole assembly and argued their case (27:2–4)" },
      { k: "identity", zh: "他們的案例成為女兒繼承產業的律例（27:8-11）", en: "Their case becomes the law of daughters’ inheritance (27:8–11)" }
    ],
    lesson: {
      zh: "西羅非哈屬瑪拿西支派，死在曠野，沒有兒子，只有五個女兒。在第二次人口普查之後，要分應許地了，她們擔心父親的名與產業會從族中除掉，就站在會幕門口，在摩西、祭司以利亞撒、首領與全會眾面前，說：「求你們在我們父親的弟兄中分給我們產業」（27:2-4）。摩西把案件呈到耶和華面前，耶和華說：「西羅非哈的女兒說得有理」（27:7）。這成了通則：沒有兒子的，產業歸女兒（27:8）。到了第 36 章，另一個問題出現（出嫁後產業歸屬），神的指示是：她們可以隨意嫁人，只是要嫁同宗支派的人（36:6）。約書亞記 17 章，她們果然領到了產業。",
      en: "Zelophehad of the tribe of Manasseh died in the wilderness with no sons, only five daughters. When the second census comes and the land is about to be divided, they fear their father’s name and inheritance will be lost, so they stand at the door of the Tent before Moses, Eleazar the priest, the leaders and the whole congregation and say, “Give to us a possession among the brothers of our father” (27:2–4). Moses brings their case before Yahweh, who says, “The daughters of Zelophehad speak right” (27:7). It becomes a general law: if a man dies without a son, the inheritance passes to his daughter (27:8). In chapter 36 a follow-up question arises (what happens when they marry), and the answer is that they may marry whom they wish, within their own tribe (36:6). In Joshua 17 they receive their land."
    },
    quote: { ref: "27:7",
      zh: "西羅非哈的女兒說得有理",
      en: "The daughters of Zelophehad speak right" },
    keyVerses: ["26:33", "27:1", "27:2", "27:3", "27:4", "27:5", "27:7", "27:8", "36:2", "36:6", "36:10"],
    intro: {
      zh: "「求你們在我們父親的弟兄中分給我們產業。」（27:4）她們的名字被記在民數記兩次（26:33；27:1），並在約書亞記 17:3-6 再被提到。這是舊約中婦女依法爭取權益、神認為「有理」的重要例子；36 章的限制（嫁同支派）則顯出當時產業與支派的緊密連結。",
      en: "“Give to us a possession among the brothers of our father” (27:4). Their names are recorded twice in Numbers (26:33; 27:1) and again in Joshua 17:3–6. It is an important Old Testament example of women pressing a legal claim and God saying it is “right”; the restriction of ch. 36 (marry within the tribe) shows how tightly land and tribe were bound."
    },
    tip: {
      zh: "她們的名字出現在民數記兩次，也在約書亞記 17 章；36 章的限制顯出產業與支派的緊密連結。",
      en: "Their names appear twice in Numbers and again in Joshua 17; the limit in ch. 36 shows how tightly land and tribe were bound."
    },
    related: ["census_and_camp", "caleb", "aaronic_blessing", "phinehas"]
  }

);
