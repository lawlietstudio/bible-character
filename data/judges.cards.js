// 聖經人物卡 · 士師記 (Judges) — book info + cards.
// Verse text comes from data/judges.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/judges.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Josh 1, 24; Num 6; 1 Sam 12:11, 31; 2 Sam 11:21; Isa 9:4; Ps 83:9–11; Heb 11:32–34) appear in prose only.
// Flagged rather than decided: the cycle pattern and its literary shape; Ehud's assassination and "a message from God" (3:20)
// (deception in war); Jael's killing of a guest after a promise of shelter (4:21), praised in the song (5:24) and
// whether the narrator approves; Gideon's fleece, and his ephod (8:27); Jephthah's vow and what happened to his daughter
// (11:30–40: a literal sacrifice, or lifelong dedication); Samson as a flawed deliverer; the Hebrew "Manasseh" (suspended
// nun) for "Moses" in 18:30; the horror of chapters 19–21 (recorded, not approved: the refrain "no king in Israel").

window.BOOKS.push({
  id: "judges",
  zh: "士師記", en: "Judges", abbr: { zh: "士", en: "Judg" },
  chapters: 21,
  order: 7, section: { zh: "歷史書", en: "History" },
  fan: ["samson", "deborah", "gideon"],
  summary: {
    zh: "約書亞死後，以色列人沒有一位像他的領袖。士師記用一個反覆的循環來寫這段黑暗的歲月：百姓離棄耶和華、去拜巴力；神把他們交在仇敵手中；他們呼求；神興起一位「士師」拯救他們；士師死後，他們又墮落，而且比先前更差（2:10-19）。書中有十二位士師，從俄陀聶、以笏、底波拉與巴拉、基甸、耶弗他，到參孫；他們一個比一個有缺點，從有信心的人，到有勇無謀、甚至令人不安的人。最後五章（17–21）完全沒有拯救者：偶像、被擄的利未人的妾、便雅憫支派的內戰；全書以一句話作結：「那時，以色列中沒有王，各人任意而行」（21:25）。這是一本誠實的書：它記載，而不是認可。",
    en: "After Joshua’s death Israel had no leader like him. Judges tells this dark period in a repeating cycle: the people abandon Yahweh and serve the Baals; God hands them over to enemies; they cry out; God raises up a “judge” to save them; when the judge dies they fall again, worse than before (2:10–19). The twelve judges run from Othniel, Ehud, Deborah and Barak, and Gideon, through Jephthah to Samson; each is more flawed than the last, from people of faith to the impulsive and the disturbing. The last five chapters (17–21) have no deliverer at all: idols, a Levite’s concubine, a civil war against Benjamin; the book closes, “In those days there was no king in Israel. Everyone did that which was right in his own eyes” (21:25). It is an honest book: it records, it does not approve."
  },
  outline: [
    { zh: "猶大與各支派沒有趕盡迦南人", en: "Judah and the tribes fail to drive out the Canaanites" },
    { zh: "約書亞世代之後；士師的循環", en: "After Joshua’s generation; the cycle of the judges" },
    { zh: "俄陀聶、以笏與珊迦", en: "Othniel, Ehud and Shamgar" },
    { zh: "底波拉、巴拉與雅億", en: "Deborah, Barak and Jael" },
    { zh: "底波拉之歌", en: "The Song of Deborah" },
    { zh: "米甸欺壓；基甸蒙召", en: "Midian’s oppression; Gideon called" },
    { zh: "三百人與瓶子、火把", en: "Three hundred men, pitchers and torches" },
    { zh: "追趕米甸王；基甸的以弗得", en: "Pursuing the Midianite kings; Gideon’s ephod" },
    { zh: "亞比米勒與約坦的比喻", en: "Abimelech and Jotham’s fable" },
    { zh: "陀拉、睚珥；亞捫人欺壓", en: "Tola and Jair; the Ammonite oppression" },
    { zh: "耶弗他與他的誓願", en: "Jephthah and his vow" },
    { zh: "耶弗他與以法蓮人；三位士師", en: "Jephthah and Ephraim; three minor judges" },
    { zh: "參孫的出生預告", en: "The announcement of Samson’s birth" },
    { zh: "參孫娶亭拿的女子", en: "Samson’s marriage at Timnah" },
    { zh: "參孫與驢腮骨", en: "Samson and the jawbone" },
    { zh: "大利拉；參孫之死", en: "Delilah; Samson’s death" },
    { zh: "米迦的偶像與利未人", en: "Micah’s idol and the Levite" },
    { zh: "但支派遷往拉億", en: "The tribe of Dan moves to Laish" },
    { zh: "基比亞的暴行", en: "The outrage at Gibeah" },
    { zh: "以色列與便雅憫的內戰", en: "Israel’s war against Benjamin" },
    { zh: "為便雅憫找妻子；「各人任意而行」", en: "Wives for Benjamin; “everyone did what was right in his own eyes”" }
  ],
  notes: {
    zh: "小提示：士師記的順序不是嚴格的年代：第 1–16 章由士師的循環串起，17–21 章是附錄式的兩個故事（米迦與但支派、基比亞的暴行），開頭與結尾都有「那時以色列中沒有王」的副歌。書中許多敘事（以笏刺殺、雅億的帳棚橛子、耶弗他的誓願、參孫的復仇、基比亞的事）令人不安；經文只是記載，並沒有說都是對的，讀時要分辨「記載」與「認可」。希伯來書 11:32 把基甸、巴拉、參孫與耶弗他列在信心的人當中；這是對他們信心的肯定，不是對他們所有行為的認可。",
    en: "Good to know: Judges isn’t strictly chronological: chapters 1–16 are strung on the cycle of judges, and 17–21 are two appendix-like stories (Micah and Dan, the outrage at Gibeah), with the refrain “in those days there was no king in Israel” at the end. Many narratives here are disturbing (Ehud’s assassination, Jael’s tent peg, Jephthah’s vow, Samson’s revenge, the events at Gibeah); the text records them without saying they were right, so distinguish “recorded” from “approved.” Hebrews 11:32 lists Gideon, Barak, Samson and Jephthah among the people of faith: an affirmation of their faith, not of everything they did."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "the_cycle_of_the_judges", book: "judges", no: 1, kind: "other", type: "wisdom", rarity: 3,
    zh: "士師的循環", en: "The Cycle of the Judges",
    tag: { zh: "離棄、受欺壓、呼求、拯救", en: "Sin, Oppression, Cry, Rescue" },
    role: { zh: "全書的結構（2:6-3:6）", en: "The pattern of the whole book (2:6–3:6)" },
    ch: [2, 3],
    passages: ["2:6-23", "3:1-6"],
    moves: [
      { zh: "行惡", en: "They Did Evil", ref: "2:11",
        dzh: "以色列人行耶和華眼中看為惡的事，去事奉諸巴力。",
        den: "The children of Israel did that which was evil in Yahweh’s sight, and served the Baals." },
      { zh: "興起士師", en: "A Judge Raised Up", ref: "2:18",
        dzh: "耶和華為他們興起士師，就與那士師同在。",
        den: "When Yahweh raised up judges for them, then Yahweh was with the judge, and saved them out of the hand of their enemies all the days of the judge" }
    ],
    traits: [
      { k: "strength", zh: "神聽見呼求，一次又一次拯救（2:16, 18）", en: "God hears the cry and rescues again and again (2:16, 18)" },
      { k: "weakness", zh: "士師死後，百姓比先前更差（2:19）", en: "When the judge dies, the people are worse than before (2:19)" }
    ],
    lesson: {
      zh: "「那世代的人也都歸了自己的列祖。後來有別的世代興起，不知道耶和華，也不知道耶和華為以色列人所行的事」（2:10）。這是全書的鑰匙：一代人的信仰沒有傳下去。接著是反覆的循環：以色列人行惡，事奉諸巴力（2:11-13）；耶和華把他們交在仇敵手中（2:14-15）；他們哀聲歎氣呼求；「耶和華興起士師，士師就拯救他們脫離搶奪他們人的手」（2:16）；但士師死後，「他們就轉去行惡，比他們列祖更甚」（2:19）。這個循環沒有結束，只是愈轉愈低。「士師」不是只有法官，而是拯救者與領袖。",
      en: "“After all that generation were gathered to their fathers, another generation arose after them, who didn’t know Yahweh, nor the work which he had done for Israel” (2:10). This is the key to the book: one generation’s faith was not handed on. Then the repeated cycle: Israel does evil, serving the Baals (2:11–13); Yahweh hands them over to enemies (2:14–15); they groan and cry out; “Yahweh raised up judges, who saved them out of the hand of those who plundered them” (2:16); but when the judge dies, “they turned back, and corrupted themselves more than their fathers” (2:19). The cycle never ends; it spirals downward. A “judge” here is not just a legal official but a deliverer and leader."
    },
    quote: { ref: "2:16",
      zh: "耶和華興起士師，士師就拯救他們脫離搶奪他們人的手",
      en: "Yahweh raised up judges, who saved them out of the hand of those who plundered them" },
    keyVerses: ["2:7", "2:10", "2:11", "2:14", "2:16", "2:18", "2:19", "3:7", "3:9", "3:12", "3:15"],
    intro: {
      zh: "「後來有別的世代興起，不知道耶和華。」（2:10）循環的細節是文學的框架，並不是每一位士師都精確地照著它；許多學者認為書的編者用它來解釋為何需要王（17:6；21:25）。",
      en: "“Another generation arose… who didn’t know Yahweh” (2:10). The cycle’s details are a literary frame, and not every judge fits it exactly; many scholars see the editor using it to explain why a king was needed (17:6; 21:25)."
    },
    tip: {
      zh: "循環是文學框架，並非每位士師都精確符合；它的目的是說明為何需要王。",
      en: "The cycle is a literary frame; not every judge fits exactly; its purpose is to explain why a king was needed."
    },
    related: ["othniel", "ehud", "deborah", "outrage_at_gibeah"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "othniel", book: "judges", no: 2, kind: "person", type: "faith", rarity: 2,
    zh: "俄陀聶", en: "Othniel",
    tag: { zh: "第一位士師", en: "The First Judge" },
    role: { zh: "迦勒的兄弟，擊敗美索不達米亞王（3:7-11）", en: "Caleb’s kinsman, who defeated the king of Mesopotamia (3:7–11)" },
    ch: [1, 3],
    names: ["俄陀聶"],
    moves: [
      { zh: "興起的拯救者", en: "A Savior Raised Up", ref: "3:9",
        dzh: "耶和華就為他們興起一位拯救者救他們，就是迦勒兄弟基納斯的兒子俄陀聶。",
        den: "Yahweh raised up a savior to the children of Israel, who saved them, even Othniel the son of Kenaz" },
      { zh: "太平四十年", en: "Forty Years of Rest", ref: "3:11",
        dzh: "於是國中太平四十年。基納斯的兒子俄陀聶死了。",
        den: "The land had rest forty years, then Othniel the son of Kenaz died." }
    ],
    traits: [
      { k: "strength", zh: "最「完整」的士師：沒有被記上污點（3:9-11）", en: "The most “complete” judge: no blemish recorded (3:9–11)" },
      { k: "identity", zh: "耶和華的靈降在他身上（3:10）", en: "Yahweh’s Spirit came on him (3:10)" }
    ],
    lesson: {
      zh: "以色列人事奉諸巴力，耶和華把他們交在美索不達米亞王古珊‧利薩田手中八年；他們呼求，耶和華就興起俄陀聶（3:7-9）。他是迦勒的兄弟（或姪兒），在士師記 1:12-13 已經因攻取基列‧西弗，娶了迦勒的女兒押撒。「耶和華的靈降在他身上，他就作了以色列的士師，出去爭戰」（3:10），之後國中太平四十年。他是士師的標準：神的靈、人的順服、全國太平；後來的士師就一個比一個複雜。",
      en: "Israel served the Baals, and Yahweh sold them into the hand of Cushan Rishathaim, king of Mesopotamia, for eight years; they cried out, and Yahweh raised up Othniel (3:7–9). He was Caleb’s kinsman (brother or nephew), who had already taken Kiriath Sepher and married Caleb’s daughter Achsah (1:12–13). “Yahweh’s Spirit came on him, and he judged Israel; and he went out to war” (3:10), and the land had rest forty years. He is the model judge: God’s Spirit, a man’s obedience, peace for the land; the later judges grow more complicated."
    },
    quote: { ref: "3:10",
      zh: "耶和華的靈降在他身上，他就作了以色列的士師，出去爭戰",
      en: "Yahweh’s Spirit came on him, and he judged Israel" },
    keyVerses: ["1:12", "1:13", "3:7", "3:8", "3:9", "3:10", "3:11"],
    intro: {
      zh: "「耶和華的靈降在他身上。」（3:10）基納斯是迦勒的祖先（基尼洗人，書 14:6）；俄陀聶是迦勒的「兄弟」還是更年輕的親族，原文可以兩讀。他的故事簡短，沒有任何缺點，像是士師的樣板。",
      en: "“Yahweh’s Spirit came on him” (3:10). Kenaz was an ancestor of Caleb (Kenizzite, Josh 14:6); whether Othniel was Caleb’s “brother” or a younger kinsman the Hebrew allows both. His story is brief and without blemish, like a template for the judges."
    },
    tip: {
      zh: "俄陀聶是迦勒的「兄弟」或較年輕的親族，原文可兩讀；他像是士師的樣板。",
      en: "Othniel is Caleb’s “brother” or younger kinsman (the Hebrew allows both); he reads as the template judge."
    },
    related: ["the_cycle_of_the_judges", "ehud", "shamgar", "deborah"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "ehud", book: "judges", no: 3, kind: "person", type: "scheme", rarity: 3,
    zh: "以笏", en: "Ehud",
    tag: { zh: "左手便雅憫人", en: "The Left-Handed Benjamite" },
    role: { zh: "刺殺摩押王伊磯倫的士師（3:12-30）", en: "The judge who killed Eglon king of Moab (3:12–30)" },
    ch: [3, 4],
    names: ["以笏"],
    moves: [
      { zh: "兩刃的劍", en: "The Two-Edged Sword", ref: "3:21",
        dzh: "以笏便伸左手，從右腿上拔出劍來，刺入王的肚腹。",
        den: "Ehud put out his left hand, and took the sword from his right thigh, and thrust it into his body" },
      { zh: "吹角召集", en: "The Trumpet Call", ref: "3:30",
        dzh: "這樣，摩押就被以色列人制伏了。國中太平八十年。",
        den: "So Moab was subdued that day under the hand of Israel. Then the land had rest eighty years." }
    ],
    traits: [
      { k: "strength", zh: "機智：利用左手的「弱點」與藏起的劍（3:15-16）", en: "Cunning: turned left-handedness and a hidden sword to advantage (3:15–16)" },
      { k: "weakness", zh: "用「從神來的話」作掩護去刺殺（3:20）", en: "Used “a message from God” as cover for an assassination (3:20)" }
    ],
    lesson: {
      zh: "以色列人再行惡，摩押王伊磯倫欺壓他們十八年；他們呼求，耶和華興起「左手便雅憫人」以笏（3:12-15）。以笏打了一把兩刃的劍，藏在右腿衣服裡面，獻禮物給伊磯倫，又說：「王啊，我有一件機密事奏告你」，「我奉神的命報告你一件事」（3:19-20）；王起身，他就刺入王的肚腹（3:21）。他出去之後，吹角召集以法蓮山地的人，擊殺摩押人，「國中太平八十年」（3:30）。這個故事有幽默、諷刺，但也是暗殺；經文並沒有評論他的方法，只說耶和華興起他。",
      en: "Israel again does evil, and Eglon king of Moab oppresses them for eighteen years; they cry out, and Yahweh raises up Ehud, “a left-handed Benjamite” (3:12–15). Ehud makes a double-edged sword and hides it on his right thigh under his clothes, brings the tribute to Eglon, and says, “I have a secret message for you, O king,” “I have a message from God to you” (3:19–20); the king rises, and Ehud thrusts the sword into his body (3:21). He then blows the trumpet in the hill country of Ephraim and Moab is crushed; “the land had rest eighty years” (3:30). The story has humor and irony, but it is an assassination; the text does not comment on his methods, only that Yahweh raised him up."
    },
    quote: { ref: "3:15",
      zh: "耶和華就為他們興起一位拯救者",
      en: "Yahweh raised up a savior for them" },
    keyVerses: ["3:12", "3:15", "3:16", "3:19", "3:20", "3:21", "3:27", "3:28", "3:30"],
    intro: {
      zh: "「我奉神的命報告你一件事。」（3:20）「左手」的希伯來文是「右手受限制」，便雅憫（意思是「右手之子」）的諷刺。以笏用假話靠近王，聖經是否認可，不同的讀法：有人視為古代戰爭中的詭計，有人視為經文只是記載。",
      en: "“I have a message from God to you” (3:20). “Left-handed” in Hebrew is “restricted in the right hand,” an irony for a man of Benjamin (“son of the right hand”). Whether Scripture approves his deceptive approach is read differently: as ancient wartime ruse, or simply recorded."
    },
    tip: {
      zh: "便雅憫意思是「右手之子」，以笏卻是「左手」；他用假話接近王，聖經是否認可有不同讀法。",
      en: "Benjamin means “son of the right hand,” yet Ehud is left-handed; whether his deception is approved is read differently."
    },
    related: ["othniel", "shamgar", "deborah", "the_cycle_of_the_judges"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "shamgar", book: "judges", no: 4, kind: "person", type: "power", rarity: 1,
    zh: "珊迦", en: "Shamgar",
    tag: { zh: "趕牛的棍子", en: "The Ox Goad" },
    role: { zh: "只有一節經文的士師（3:31）", en: "The judge with a single verse (3:31)" },
    ch: [3, 5],
    names: ["珊迦"],
    moves: [
      { zh: "用趕牛的棍子", en: "With an Ox Goad", ref: "3:31",
        dzh: "他用趕牛的棍子打死六百非利士人。他也救了以色列人。",
        den: "who struck six hundred men of the Philistines with an ox goad. He also saved Israel." },
      { zh: "大道無人行走", en: "The Highways Were Empty", ref: "5:6",
        dzh: "在亞拿之子珊迦的時候，又在雅億的日子，大道無人行走。",
        den: "In the days of Shamgar the son of Anath, in the days of Jael, the highways were unoccupied." }
    ],
    traits: [
      { k: "strength", zh: "以日常的農具作武器（3:31）", en: "A farm tool as weapon (3:31)" },
      { k: "identity", zh: "「亞拿的兒子」：名字像是外族的（3:31）", en: "“Son of Anath”: a name that sounds non-Israelite (3:31)" }
    ],
    lesson: {
      zh: "「以笏之後，有亞拿的兒子珊迦，他用趕牛的棍子打死六百非利士人。他也救了以色列人」（3:31）。這是珊迦的全部記載：一節經文。他的名字（亞拿是迦南女神的名）與稱號「亞拿的兒子」，使一些學者認為他不是以色列人，或是從軍的人。底波拉的歌也提到他的日子，說「大道無人行走，都是繞道而行」（5:6），顯示當時路上不安全。神的拯救，有時用的是一位幾乎沒有留下名字的人，與一根趕牛的棍子。",
      en: "“After him was Shamgar the son of Anath, who struck six hundred men of the Philistines with an ox goad. He also saved Israel” (3:31). That is all we are told: a single verse. His name and title, “son of Anath” (Anath was a Canaanite goddess), lead some scholars to think he was not an Israelite, or was a soldier by title. The Song of Deborah mentions his days, “the highways were unoccupied. The travelers walked through byways” (5:6), showing roads were unsafe. God’s rescue sometimes uses a man who left almost no record and an ox goad."
    },
    quote: { ref: "3:31",
      zh: "他用趕牛的棍子打死六百非利士人",
      en: "who struck six hundred men of the Philistines with an ox goad" },
    keyVerses: ["3:31", "5:6"],
    intro: {
      zh: "「他也救了以色列人。」（3:31）珊迦在 3:31 與 5:6 出現，是否算作正式的「士師」，有不同看法；他的名字是胡利安或迦南的名字。",
      en: "“He also saved Israel” (3:31). Shamgar appears at 3:31 and 5:6; whether he counts as a formal “judge” is seen differently; his name is Hurrian or Canaanite."
    },
    tip: {
      zh: "珊迦是否算作正式的「士師」有不同看法；他的名字可能是胡利安或迦南的名字。",
      en: "Whether Shamgar counts as a formal “judge” is seen differently; his name may be Hurrian or Canaanite."
    },
    related: ["ehud", "deborah", "othniel", "jael"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "deborah", book: "judges", no: 5, kind: "person", type: "vision", rarity: 5,
    zh: "底波拉", en: "Deborah",
    tag: { zh: "以色列的母", en: "A Mother in Israel" },
    role: { zh: "女先知與士師，與巴拉一同擊敗西西拉（4–5 章）", en: "Prophetess and judge who, with Barak, defeated Sisera (chs. 4–5)" },
    ch: [4, 5],
    names: ["底波拉"],
    moves: [
      { zh: "我必與你同去", en: "I Will Go with You", ref: "4:9",
        dzh: "我必與你同去，只是你在所行的路上得不著榮耀。",
        den: "I will surely go with you. Nevertheless, the journey that you take won’t be for your honor; for Yahweh will sell Sisera into a woman’s hand." },
      { zh: "作以色列的母", en: "A Mother in Israel", ref: "5:7",
        dzh: "直到我底波拉興起，等我興起作以色列的母。",
        den: "They ceased until I, Deborah, arose; Until I arose a mother in Israel." }
    ],
    traits: [
      { k: "strength", zh: "在棕樹下為百姓判斷，也帶出戰場（4:5, 9）", en: "Judged under her palm tree and went to the battlefield (4:5, 9)" },
      { k: "identity", zh: "女先知、士師、詩人：詩歌（5 章）是舊約最古老的詩之一", en: "Prophetess, judge, poet: her song (ch. 5) is among the oldest Hebrew poetry" }
    ],
    lesson: {
      zh: "「有一位女先知名叫底波拉，是拉比多的妻，當時作以色列的士師」（4:4）。迦南王耶賓的將軍西西拉有九百輛鐵車，欺壓以色列二十年（4:3）。底波拉召巴拉說，耶和華吩咐他率領一萬人到他泊山；巴拉說：「你若同我去，我就去；你若不同我去，我就不去」（4:8）。她說會去，只是這次得勝的榮耀要歸一個婦人（4:9）。在基順河，神使西西拉的車輛混亂；西西拉逃跑，死在雅億手中。第 5 章是底波拉與巴拉的歌，頌讚耶和華，也頌讚「作以色列的母」（5:7）。國中太平四十年（5:31）。",
      en: "“Now Deborah, a prophetess, the wife of Lappidoth, judged Israel at that time” (4:4). Sisera, commander of King Jabin of Canaan, had nine hundred iron chariots and oppressed Israel twenty years (4:3). Deborah calls Barak and says Yahweh commands him to lead ten thousand men to Mount Tabor; Barak says, “If you will go with me, then I will go; but if you will not go with me, I will not go” (4:8). She will go, but the glory of this victory will go to a woman (4:9). At the Kishon, God throws Sisera’s chariots into confusion; Sisera flees and is killed by Jael. Chapter 5 is the song of Deborah and Barak, praising Yahweh and the “mother in Israel” (5:7). The land had rest forty years (5:31)."
    },
    quote: { ref: "4:4",
      zh: "有一位女先知名叫底波拉，是拉比多的妻，當時作以色列的士師",
      en: "Deborah, a prophetess, the wife of Lappidoth, judged Israel at that time" },
    keyVerses: ["4:4", "4:5", "4:6", "4:8", "4:9", "4:14", "5:3", "5:7", "5:20", "5:31"],
    intro: {
      zh: "「我底波拉興起，等我興起作以色列的母。」（5:7）底波拉是士師記中唯一明確被稱為先知的士師，也是聖經中少有的女性領袖。「巴拉」不願單獨上戰場，是出於懼怕或是尊敬先知，有不同讀法；希伯來書 11:32 提到他的信心。",
      en: "“I, Deborah, arose, a mother in Israel” (5:7). Deborah is the only judge explicitly called a prophet, and one of the few female leaders in the Bible. Whether Barak’s insisting she come was timidity or respect for the prophet is read differently; Hebrews 11:32 mentions his faith."
    },
    tip: {
      zh: "底波拉之歌（5 章）是聖經最古老的詩之一；巴拉要她同去，是膽怯或尊敬，有不同讀法。",
      en: "The Song of Deborah (ch. 5) is among the oldest poetry in the Bible; Barak’s asking her to come is read as timidity or respect."
    },
    related: ["jael", "gideon", "ehud", "the_cycle_of_the_judges"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "jael", book: "judges", no: 6, kind: "person", type: "power", rarity: 4,
    zh: "雅億", en: "Jael",
    tag: { zh: "比眾婦人多得福氣", en: "Blessed Above Women" },
    role: { zh: "用帳棚橛子殺了西西拉的婦人（4:17-22；5:24-27）", en: "The woman who killed Sisera with a tent peg (4:17–22; 5:24–27)" },
    ch: [4, 5],
    names: ["雅億"],
    moves: [
      { zh: "奶子與被", en: "Milk and a Blanket", ref: "4:19",
        dzh: "雅億就打開皮袋，給他奶子喝，仍舊把他遮蓋。",
        den: "She opened a bottle of milk, and gave him a drink, and covered him." },
      { zh: "帳棚的橛子", en: "The Tent Peg", ref: "4:21",
        dzh: "雅億取了帳棚的橛子，手裡拿著錘子，輕悄悄地到他旁邊。",
        den: "Then Jael Heber’s wife took a tent peg, and took a hammer in her hand, and went softly to him" }
    ],
    traits: [
      { k: "strength", zh: "決斷：把敵軍的將軍留在她的帳棚中（4:21）", en: "Decisive: ended the enemy commander in her tent (4:21)" },
      { k: "weakness", zh: "殺了一位在她的帳棚中得到保護的客人（4:18-21）", en: "Killed a guest who had been given shelter in her tent (4:18–21)" }
    ],
    lesson: {
      zh: "兵敗的西西拉步行逃到基尼人希百之妻雅億的帳棚，因為希百家與耶賓王和好（4:17）。雅億出來迎接，請他進去，用被遮蓋他，給他奶子喝，答應替他把風（4:18-20）。西西拉睡著後，雅億取了帳棚的橛子與錘子，將橛子釘進他的鬢角，釘入地裡，西西拉就死了（4:21）。底波拉的歌說：「願基尼人希百的妻雅億比眾婦人多得福氣，比住帳棚的婦人更蒙福祉」（5:24）。這是否是經文認可雅億違反款待的規矩，歷來有不同的看法：有人認為歌是在慶祝得勝，有人覺得敘事保持沉默，也有人覺得令人不安。",
      en: "The defeated Sisera flees on foot to the tent of Jael, wife of Heber the Kenite, because Heber’s clan was at peace with King Jabin (4:17). Jael goes out to meet him, invites him in, covers him with a rug, gives him milk, and agrees to stand guard (4:18–20). When he is asleep Jael takes a tent peg and a hammer and drives the peg through his temple into the ground, and he dies (4:21). Deborah’s song says, “Jael shall be blessed above women, the wife of Heber the Kenite; blessed shall she be above women in the tent” (5:24). Whether the text approves her breaking the rule of hospitality is seen differently: some say the song celebrates the victory, some that the narrative stays silent, and others find it disturbing."
    },
    quote: { ref: "5:24",
      zh: "願基尼人希百的妻雅億比眾婦人多得福氣",
      en: "Jael shall be blessed above women" },
    keyVerses: ["4:9", "4:17", "4:18", "4:19", "4:21", "4:22", "5:24", "5:26", "5:27"],
    intro: {
      zh: "「雅億比眾婦人多得福氣。」（5:24）底波拉在 4:9 預言了「一個婦人」，應驗在雅億，而不是底波拉。與古代近東的款待規矩（庇護客人）比較，雅億的行為令人不安，也有人認為她是以色列神的僕人，不受與耶賓的條約約束。",
      en: "“Jael shall be blessed above women” (5:24). Deborah’s “a woman’s hand” in 4:9 is fulfilled by Jael, not Deborah. Against the ancient Near Eastern rule of protecting a guest her act is disturbing; others see her as a servant of Israel’s God, not bound by her clan’s treaty with Jabin."
    },
    tip: {
      zh: "雅億違反款待的規矩，是否被認可，有不同看法；底波拉在 4:9 預言的「婦人」是她。",
      en: "Whether Jael’s breach of hospitality is approved is seen differently; the “woman” of 4:9 is her."
    },
    related: ["deborah", "ehud", "shamgar", "gideon"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "gideon", book: "judges", no: 7, kind: "person", type: "faith", rarity: 5,
    zh: "基甸", en: "Gideon",
    tag: { zh: "大能的勇士", en: "Mighty Man of Valor" },
    role: { zh: "在酒醡打麥子的人，被召拯救以色列脫離米甸（6–8 章）", en: "The man threshing wheat in a winepress, called to save Israel from Midian (chs. 6–8)" },
    ch: [6, 7, 8],
    names: ["基甸"],
    moves: [
      { zh: "羊毛的試驗", en: "The Fleece", ref: "6:37",
        dzh: "我就把一團羊毛放在禾場上：若單是羊毛上有露水，別的地方都是乾的。",
        den: "behold, I will put a fleece of wool on the threshing floor; if there is dew on the fleece only, and it is dry on all the ground" },
      { zh: "惟有耶和華管理", en: "Yahweh Shall Rule", ref: "8:23",
        dzh: "我不管理你們，我的兒子也不管理你們，惟有耶和華管理你們。",
        den: "I will not rule over you, neither shall my son rule over you. Yahweh shall rule over you." }
    ],
    traits: [
      { k: "strength", zh: "拆毀父親的巴力壇；拒絕作王（6:25-27；8:23）", en: "Tore down his father’s Baal altar; refused to be king (6:25–27; 8:23)" },
      { k: "weakness", zh: "不斷求證據；後來製造以弗得，成為網羅（6:36-40；8:27）", en: "Kept asking for signs; later made an ephod that became a snare (6:36–40; 8:27)" }
    ],
    lesson: {
      zh: "基甸在酒醡那裡打麥子，為要躲避米甸人。耶和華的使者向他顯現說：「大能的勇士啊，耶和華與你同在！」（6:12）他回答：「我家在瑪拿西支派中是至貧窮的。我在我父家是至微小的」（6:15）。他先拆毀父親的巴力壇（6:25-27），又用羊毛兩次求神證明（6:36-40）。耶和華把他的軍隊減到三百人（7 章），用瓶子、火把與角聲擊潰米甸人。百姓要立他為王，他說：「我不管理你們，我的兒子也不管理你們，惟有耶和華管理你們」（8:23）；但他用金子造了以弗得，「這就作了基甸和他全家的網羅」（8:27）。他是軟弱的人，也是被神使用的人。",
      en: "Gideon is threshing wheat in a winepress to hide it from the Midianites. Yahweh’s angel appears and says, “Yahweh is with you, you mighty man of valor!” (6:12). He replies, “my family is the poorest in Manasseh, and I am the least in my father’s house” (6:15). He first tears down his father’s Baal altar (6:25–27), then asks God twice for proof with a fleece (6:36–40). Yahweh whittles his army to three hundred (ch. 7), and with pitchers, torches and trumpets the Midianites are routed. When the people want to make him king he says, “I will not rule over you, neither shall my son rule over you. Yahweh shall rule over you” (8:23); yet he makes an ephod from gold, and “it became a snare to Gideon, and to his house” (8:27). A weak man, and a man God used."
    },
    quote: { ref: "6:12",
      zh: "大能的勇士啊，耶和華與你同在",
      en: "Yahweh is with you, you mighty man of valor" },
    keyVerses: ["6:12", "6:14", "6:15", "6:16", "6:25", "6:34", "6:37", "7:7", "8:23", "8:27"],
    intro: {
      zh: "「耶和華與你同在，大能的勇士啊。」（6:12）基甸另有名字「耶路‧巴力」（6:32），意思是「讓巴力與他爭辯」。羊毛的試驗常被當作「尋求神的旨意」的範例，但經文裡，那是對一個已經很明確的吩咐的懷疑（6:14, 16），這是否是好的榜樣，有不同看法。",
      en: "“Yahweh is with you, you mighty man of valor” (6:12). Gideon’s other name is Jerubbaal (6:32), “let Baal contend with him.” The fleece is often used as a model for “seeking God’s will,” but in the text it follows an already clear command (6:14, 16), so whether it’s a good example is seen differently."
    },
    tip: {
      zh: "羊毛的試驗是否是「尋求神旨意」的好榜樣，有不同看法；他是在神已經清楚吩咐之後才要求。",
      en: "Whether the fleece is a good model for “seeking God’s will” is seen differently; he asked after God had already spoken clearly."
    },
    related: ["gideons_three_hundred", "abimelech", "deborah", "jephthah"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "gideons_three_hundred", book: "judges", no: 8, kind: "other", type: "power", rarity: 4,
    zh: "基甸的三百人", en: "Gideon’s Three Hundred",
    tag: { zh: "人數過多，我不能交給你", en: "Too Many for Me to Give Victory" },
    role: { zh: "縮減軍隊、瓶子與火把（7 章）", en: "Reducing the army, pitchers and torches (ch. 7)" },
    ch: [7],
    passages: ["7:1-25"],
    moves: [
      { zh: "舔水的三百人", en: "The Three Hundred Who Lapped", ref: "7:7",
        dzh: "我要用這舔水的三百人拯救你們，將米甸人交在你手中。",
        den: "By the three hundred men who lapped will I save you, and deliver the Midianites into your hand." },
      { zh: "打破瓶子", en: "Break the Pitchers", ref: "7:20",
        dzh: "三隊的人就都吹角，打破瓶子，喊叫說：耶和華和基甸的刀！",
        den: "The three companies blew the trumpets, broke the pitchers, and held the torches in their left hands" }
    ],
    traits: [
      { k: "strength", zh: "得勝不靠人數，免得自誇（7:2）", en: "Victory not by numbers, lest Israel boast (7:2)" },
      { k: "identity", zh: "從三萬二千人，減到一萬，再減到三百（7:3-7）", en: "From 32,000 men, to 10,000, to 300 (7:3–7)" }
    ],
    lesson: {
      zh: "基甸召了三萬二千人，耶和華卻說：「跟隨你的人過多，我不能將米甸人交在他們手中，免得以色列人向我誇大，說：是我們自己的手救了我們」（7:2）。懼怕的可以回去，兩萬二千人走了；剩下的一萬人，到水邊試驗：用手捧水舔著喝的，共三百人（7:3-6）。「我要用這舔水的三百人拯救你們」（7:7）。夜裡，基甸把三百人分成三隊，每人拿著角、空瓶與瓶中的火把，一聲令下，打破瓶子、吹角，喊「耶和華和基甸的刀！」米甸人驚慌，彼此用刀相殺（7:19-22）。這是一場「不靠人數」的戰事。",
      en: "Gideon gathers 32,000 men, but Yahweh says, “The people who are with you are too many for me to give the Midianites into their hand, lest Israel brag against me, saying, ‘My own hand has saved me’” (7:2). The fearful may go home, and 22,000 leave; at the water the remaining 10,000 are tested, and those who lap with their hands number three hundred (7:3–6). “By the three hundred men who lapped will I save you” (7:7). That night Gideon divides them into three companies, each man with a trumpet and an empty jar with a torch inside; at the signal they break the jars, blow the trumpets and shout, “The sword of Yahweh and of Gideon!” The Midianites panic and turn their swords on each other (7:19–22). A battle won not by numbers."
    },
    quote: { ref: "7:2",
      zh: "跟隨你的人過多，我不能將米甸人交在他們手中",
      en: "The people who are with you are too many for me to give the Midianites into their hand" },
    keyVerses: ["7:2", "7:3", "7:4", "7:6", "7:7", "7:15", "7:16", "7:19", "7:20", "7:21", "7:22"],
    intro: {
      zh: "「耶和華和基甸的刀！」（7:20）以賽亞書 9:4 稱這場得勝為「米甸的日子」，詩篇 83:9-11 也記念。「舔水」的區別為何有意義，經文沒有解釋，也有許多猜測。",
      en: "“The sword of Yahweh and of Gideon!” (7:20). Isaiah 9:4 calls it “the day of Midian,” and Psalm 83:9–11 remembers it. Why lapping versus kneeling matters the text doesn’t explain, and there are many guesses."
    },
    tip: {
      zh: "「舔水」的區別為何有意義，經文沒有解釋；以賽亞書 9:4 稱這日為「米甸的日子」。",
      en: "Why lapping matters the text doesn’t explain; Isaiah 9:4 calls it “the day of Midian.”"
    },
    related: ["gideon", "abimelech", "deborah", "jephthah"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "abimelech", book: "judges", no: 9, kind: "person", type: "scheme", rarity: 3,
    zh: "亞比米勒", en: "Abimelech",
    tag: { zh: "荊棘作王", en: "The Bramble King" },
    role: { zh: "基甸的兒子，殺了七十個兄弟自立為王（9 章）", en: "Gideon’s son who killed seventy brothers and made himself king (ch. 9)" },
    ch: [8, 9, 10],
    names: ["亞比米勒"],
    moves: [
      { zh: "殺了七十個弟兄", en: "Seventy Brothers on One Stone", ref: "9:5",
        dzh: "將他弟兄、耶路‧巴力的眾子七十人都殺在一塊磐石上。",
        den: "killed his brothers the sons of Jerubbaal, being seventy persons, on one stone: but Jotham the youngest son of Jerubbaal was left; for he hid himself." },
      { zh: "上磨石", en: "The Upper Millstone", ref: "9:53",
        dzh: "有一個婦人把一塊上磨石拋在亞比米勒的頭上，打破了他的腦骨。",
        den: "A certain woman cast an upper millstone on Abimelech’s head, and broke his skull." }
    ],
    traits: [
      { k: "weakness", zh: "用暴力與示劍人的錢奪取王位（9:4-6）", en: "Seized the kingship with violence and Shechem’s money (9:4–6)" },
      { k: "identity", zh: "約坦的比喻：荊棘願作樹的王（9:7-15）", en: "Jotham’s fable: the bramble who agrees to be king of the trees (9:7–15)" }
    ],
    lesson: {
      zh: "基甸死後，他的妾所生的兒子亞比米勒，用示劍人給他的銀子雇了一些匪徒，「將他弟兄、耶路‧巴力的眾子七十人都殺在一塊磐石上；只剩下耶路‧巴力的小兒子約坦，因為他躲藏了」（9:5）。約坦站在基利心山頂，講了一個比喻：樹木想立王，橄欖樹、無花果樹與葡萄樹都拒絕，只有荊棘肯答應，還說「不然，願火從荊棘裡出來，燒滅黎巴嫩的香柏樹」（9:15）。三年後，亞比米勒與示劍人反目，他攻打提備斯時，「有一個婦人把一塊上磨石拋在亞比米勒的頭上」（9:53），他要拿兵器的少年人殺了他，免得人說他是被婦人所殺。經文總結：「神報應亞比米勒向他父親所行的惡」（9:56）。",
      en: "After Gideon’s death his son Abimelech, born of a concubine, hires worthless men with silver from Shechem and “killed his brothers the sons of Jerubbaal, being seventy persons, on one stone: but Jotham the youngest son of Jerubbaal was left; for he hid himself” (9:5). Jotham stands on Mount Gerizim and tells a fable: the trees want a king, the olive, fig and vine refuse, only the bramble agrees, and adds, “if not, let fire come out of the bramble, and devour the cedars of Lebanon” (9:15). Three years later Abimelech and Shechem fall out, and at Thebez “a certain woman cast an upper millstone on Abimelech’s head” (9:53); he tells his armor bearer to kill him so that none say a woman killed him. The verdict: “God repaid the wickedness of Abimelech, which he did to his father” (9:56)."
    },
    quote: { ref: "9:56",
      zh: "神報應亞比米勒向他父親所行的惡",
      en: "God repaid the wickedness of Abimelech" },
    keyVerses: ["8:31", "9:4", "9:5", "9:7", "9:15", "9:23", "9:53", "9:54", "9:56"],
    intro: {
      zh: "「神報應亞比米勒向他父親所行的惡。」（9:56）亞比米勒的名字意思是「我父是王」，與基甸在 8:23 的「我不作王」形成對比。他是以色列歷史第一個稱「王」的人，卻是最糟的開始，也是對君主制的警告。",
      en: "“God repaid the wickedness of Abimelech” (9:56). His name means “my father is king,” in contrast to Gideon’s refusal in 8:23. He is the first in Israel to rule as “king,” a bad start and a warning about monarchy."
    },
    tip: {
      zh: "亞比米勒的名字意思是「我父是王」，與基甸的「我不作王」對比；約坦的比喻是聖經最古老的比喻之一。",
      en: "His name means “my father is king,” contrasting Gideon’s refusal; Jotham’s fable is among the oldest in the Bible."
    },
    related: ["gideon", "gideons_three_hundred", "jephthah", "the_cycle_of_the_judges"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "jephthah", book: "judges", no: 10, kind: "person", type: "faith", rarity: 4,
    zh: "耶弗他", en: "Jephthah",
    tag: { zh: "那個致命的誓願", en: "The Fatal Vow" },
    role: { zh: "被趕出的勇士，擊敗亞捫人，並發了一個誓願（10:6-12:7）", en: "The outcast warrior who defeated Ammon and made a vow (10:6–12:7)" },
    ch: [11, 12],
    names: ["耶弗他"],
    moves: [
      { zh: "許願", en: "The Vow", ref: "11:31",
        dzh: "無論甚麼人，先從我家門出來迎接我，就必歸你，我也必將他獻上為燔祭。",
        den: "whatever comes out of the doors of my house to meet me… it shall be Yahweh’s, and I will offer it up for a burnt offering." },
      { zh: "女兒的回答", en: "His Daughter’s Answer", ref: "11:36",
        dzh: "父啊，你既向耶和華開口，就當照你口中所說的向我行。",
        den: "My father, you have opened your mouth to Yahweh; do to me according to that which has proceeded out of your mouth" }
    ],
    traits: [
      { k: "strength", zh: "被兄弟趕出後，仍然回來領導國家（11:1-11）", en: "Driven out by his brothers, he returned to lead the nation (11:1–11)" },
      { k: "weakness", zh: "在耶和華的靈降在他身上之後，仍然發了一個倉促的誓願（11:29-31）", en: "Even after the Spirit came on him, he made a rash vow (11:29–31)" }
    ],
    lesson: {
      zh: "耶弗他是基列人，是妓女的兒子，被同父異母的兄弟趕走，後來亞捫人攻打，基列的長老又請他回來作首領（11:1-11）。「耶和華的靈降在耶弗他身上」（11:29），他向耶和華許願：「你若將亞捫人交在我手中，我從亞捫人那裡平平安安回來的時候，無論甚麼人，先從我家門出來迎接我，就必歸你，我也必將他獻上為燔祭」（11:30-31）。得勝歸來，首先出來迎接他的，是他獨生的女兒，拿著鼓跳舞（11:34）。他撕裂衣服，說：「我已經向耶和華開口許願，不能挽回」；女兒說：「你既向耶和華開口，就當照你口中所說的向我行」（11:35-36）。兩個月後，「父親就照所許的願向她行了」（11:39），以色列的女子每年為她哀哭四天（11:40）。他到底有沒有真的獻祭她，是舊約最令人不安的問題之一：有人認為是字面的燔祭，有人認為是終身奉獻為處女。",
      en: "Jephthah the Gileadite, the son of a prostitute, is driven out by his half-brothers, but when Ammon attacks, Gilead’s elders ask him to come back as leader (11:1–11). “Yahweh’s Spirit came on Jephthah” (11:29), and he vows to Yahweh, “If you will indeed deliver the children of Ammon into my hand, then it shall be, that whatever comes out of the doors of my house to meet me, when I return in peace from the children of Ammon, it shall be Yahweh’s, and I will offer it up for a burnt offering” (11:30–31). The first to meet him is his only child, his daughter, with tambourines and dances (11:34). He tears his clothes: “I have opened my mouth to Yahweh, and I can’t go back”; she says, “do to me according to that which has proceeded out of your mouth” (11:35–36). After two months “he did with her according to his vow” (11:39), and the daughters of Israel mourn her four days each year (11:40). Whether he actually sacrificed her is one of the most disturbing questions in the Old Testament: some read a literal burnt offering, others a lifelong dedication as a virgin."
    },
    quote: { ref: "11:29",
      zh: "耶和華的靈降在耶弗他身上",
      en: "Yahweh’s Spirit came on Jephthah" },
    keyVerses: ["11:1", "11:6", "11:11", "11:29", "11:30", "11:31", "11:34", "11:35", "11:36", "11:39", "11:40"],
    intro: {
      zh: "「我已經向耶和華開口許願，不能挽回。」（11:35）律法禁止獻人為祭（利 18:21；申 12:31），也允許贖回誓願（利 27）。經文沒有評論這個誓願是好是壞，只說他照著行了；希伯來書 11:32 仍列他在信心的人中。這個故事有不同的讀法，也有人視為對士師時代黑暗的批判。",
      en: "“I have opened my mouth to Yahweh, and I can’t go back” (11:35). The law forbids human sacrifice (Lev 18:21; Deut 12:31) and allows redeeming vows (Lev 27). The text does not pass judgment on the vow, only that he did it; Hebrews 11:32 still lists him among the people of faith. The story is read in different ways, some seeing it as a critique of the darkness of the judges’ age."
    },
    tip: {
      zh: "耶弗他是否真的獻了女兒有不同讀法（字面的燔祭，或終身奉獻）；律法禁止人祭（申 12:31）。",
      en: "Whether Jephthah actually sacrificed his daughter is read differently (a literal burnt offering, or lifelong dedication); the law forbids human sacrifice (Deut 12:31)."
    },
    related: ["gideon", "abimelech", "samson", "outrage_at_gibeah"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "manoahs_wife", book: "judges", no: 11, kind: "person", type: "faith", rarity: 3,
    zh: "瑪挪亞與他的妻子", en: "Manoah and His Wife",
    tag: { zh: "耶和華若要殺我們，必不收納燔祭", en: "If Yahweh Wished to Kill Us, He Would Not Have Accepted Our Offering" },
    role: { zh: "參孫的父母，遇見耶和華的使者（13 章）", en: "Samson’s parents, who met Yahweh’s angel (ch. 13)" },
    ch: [13, 16],
    names: ["瑪挪亞"],
    moves: [
      { zh: "預告", en: "The Announcement", ref: "13:3",
        dzh: "向來你不懷孕，不生育，如今你必懷孕生一個兒子。",
        den: "See now, you are barren and childless; but you shall conceive, and bear a son." },
      { zh: "婦人的推論", en: "The Wife’s Reasoning", ref: "13:23",
        dzh: "耶和華若要殺我們，必不從我們手裡收納燔祭和素祭。",
        den: "If Yahweh were pleased to kill us, he wouldn’t have received a burnt offering and a meal offering at our hand" }
    ],
    traits: [
      { k: "strength", zh: "婦人比丈夫更冷靜，看見使者就知道意思（13:6, 23）", en: "The wife is calmer than her husband and understands what she sees (13:6, 23)" },
      { k: "identity", zh: "沒有名字的婦人：聖經裡許多重要人物的母親都是不育的", en: "The unnamed woman: many key figures in Scripture have barren mothers" }
    ],
    lesson: {
      zh: "但支派有一個瑪挪亞，他的妻不生育。耶和華的使者向婦人顯現，告訴她將懷孕生一個兒子，要她不可喝清酒濃酒、不可吃不潔之物；孩子要作拿細耳人，「不可用剃頭刀剃他的頭」，「他必起首拯救以色列人脫離非利士人的手」（13:2-5）。婦人把這件事告訴丈夫，瑪挪亞求神再差使者來教導他們（13:8）。使者再來，又被獻燔祭的火焰升天，瑪挪亞說：「我們必要死，因為看見了神」（13:22）；他的妻子卻說：「耶和華若要殺我們，必不從我們手裡收納燔祭和素祭，並不將這一切事指示我們」（13:23）。她的推論冷靜而有信心。",
      en: "A man of Dan named Manoah has a barren wife. Yahweh’s angel appears to the woman and says she will conceive a son; she must not drink wine or strong drink or eat anything unclean; the boy will be a Nazirite, “No razor shall come on his head,” and “He shall begin to save Israel out of the hand of the Philistines” (13:2–5). She tells her husband, and Manoah asks God to send the messenger again to teach them (13:8). The angel returns and ascends in the flame of the offering; Manoah says, “We shall surely die, because we have seen God” (13:22); his wife replies, “If Yahweh were pleased to kill us, he wouldn’t have received a burnt offering and a meal offering at our hand, and he wouldn’t have shown us all these things” (13:23). Her reasoning is calm and full of faith."
    },
    quote: { ref: "13:23",
      zh: "耶和華若要殺我們，必不從我們手裡收納燔祭和素祭",
      en: "If Yahweh were pleased to kill us, he wouldn’t have received a burnt offering and a meal offering at our hand" },
    keyVerses: ["13:2", "13:3", "13:5", "13:8", "13:12", "13:19", "13:20", "13:22", "13:23", "13:24"],
    intro: {
      zh: "「不可用剃頭刀剃他的頭。」（13:5）拿細耳人（民 6 章）的規定通常是自願的，且有期限；參孫是少數「從出母胎」就歸神的終身拿細耳人（與撒母耳、施洗約翰相似）。婦人沒有名字，但她的信心與洞察使她成為這個故事的主角之一。",
      en: "“No razor shall come on his head” (13:5). The Nazirite rules (Num 6) are usually voluntary and temporary; Samson is one of the few lifelong Nazirites “from the womb” (like Samuel and John the Baptist). The woman is unnamed, but her faith and insight make her one of the story’s main figures."
    },
    tip: {
      zh: "拿細耳人通常是自願的、有期限的；參孫是少數終身的（與撒母耳、施洗約翰相似）。",
      en: "Nazirite vows are usually voluntary and temporary; Samson is one of the few lifelong ones (like Samuel and John the Baptist)."
    },
    related: ["samson", "delilah", "gideon", "the_cycle_of_the_judges"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "samson", book: "judges", no: 12, kind: "person", type: "power", rarity: 6,
    zh: "參孫", en: "Samson",
    tag: { zh: "我情願與非利士人同死", en: "Let Me Die with the Philistines" },
    role: { zh: "力大無比的拿細耳人士師（13–16 章）", en: "The Nazirite judge of enormous strength (chs. 13–16)" },
    ch: [13, 14, 15, 16],
    names: ["參孫"],
    moves: [
      { zh: "撕裂獅子", en: "Tearing the Lion", ref: "14:6",
        dzh: "耶和華的靈大大感動參孫，他雖然手無器械，卻將獅子撕裂。",
        den: "Yahweh’s Spirit came mightily on him, and he tore him as he would have torn a young goat; and he had nothing in his hand" },
      { zh: "驢腮骨", en: "The Jawbone", ref: "15:15",
        dzh: "他見一塊未乾的驢腮骨，就伸手拾起來，用以擊殺一千人。",
        den: "He found a fresh jawbone of a donkey, put out his hand, took it, and struck a thousand men with it." }
    ],
    traits: [
      { k: "strength", zh: "耶和華的靈降在他身上，力量超乎常人（14:6, 19；15:14）", en: "Yahweh’s Spirit came on him, strength beyond human (14:6, 19; 15:14)" },
      { k: "weakness", zh: "被欲望與報復所牽引，「他卻不知道耶和華已經離開他了」（16:20）", en: "Led by desire and revenge; “he didn’t know that Yahweh had departed from him” (16:20)" }
    ],
    lesson: {
      zh: "參孫是從母胎就歸神的拿細耳人（13:5）。他的故事是士師記最長的，卻也最令人不安：他喜愛非利士女子（14:1-3），他的謎語、他殺了三十人付賭債（14:19）、他用狐狸尾巴上的火把燒莊稼（15:4-5）、他用驢腮骨殺了一千人（15:15）。耶和華的靈一次又一次降在他身上，但他自己的生活一直在偏離。他愛上大利拉，終於說出頭髮的祕密，被剜去眼睛，在監裡推磨（16:21），「然而他的頭髮被剃之後，又漸漸長起來了」（16:22）。他最後禱告：「主耶和華啊，求你眷念我…求你賜我這一次的力量」，就推倒房子的柱子，「參孫死時所殺的人比活著所殺的還多」（16:28-30）。他的故事沒有被美化：他是一位被神使用的拯救者，同時也是一個失敗的人。",
      en: "Samson is a Nazirite from the womb (13:5). His is the longest story in Judges, and the most disturbing: he desires a Philistine woman (14:1–3), his riddle, his killing thirty men to pay a wager (14:19), setting fields on fire with torches tied to foxes’ tails (15:4–5), striking a thousand with a donkey’s jawbone (15:15). Yahweh’s Spirit comes on him again and again, but his own life keeps drifting. He loves Delilah, finally tells her the secret of his hair, has his eyes put out, and grinds at the mill in prison (16:21), “However the hair of his head began to grow again after he was shaved” (16:22). He prays, “Lord Yahweh, remember me, please, and strengthen me, please, only this once, God,” and pushes down the pillars of the house, “the dead that he killed at his death were more than those who he killed in his life” (16:28–30). His story isn’t glamorized: a deliverer God used, and a failure."
    },
    quote: { ref: "16:28",
      zh: "神啊，求你賜我這一次的力量",
      en: "strengthen me, please, only this once, God" },
    keyVerses: ["13:5", "13:24", "14:6", "14:19", "15:14", "15:15", "16:17", "16:20", "16:21", "16:22", "16:28", "16:30"],
    intro: {
      zh: "「他卻不知道耶和華已經離開他了。」（16:20）希伯來書 11:32 把參孫列在信心的人中。他的故事是否是英雄故事、悲劇，或對士師時代的批評，有不同讀法；他「在以色列作士師二十年」（15:20；16:31），卻沒有「太平」的記載，與先前的士師不同。",
      en: "“He didn’t know that Yahweh had departed from him” (16:20). Hebrews 11:32 lists Samson among the people of faith. Whether his story is a hero tale, a tragedy or a critique of the age is read differently; he “judged Israel twenty years” (15:20; 16:31), but there is no “rest” recorded, unlike earlier judges."
    },
    tip: {
      zh: "參孫是英雄故事、悲劇，或對士師時代的批評，有不同讀法；他是唯一沒有帶來「太平」記載的士師。",
      en: "Samson’s story is read as hero tale, tragedy or critique of the age; he is the one judge with no “rest” recorded."
    },
    related: ["manoahs_wife", "delilah", "jephthah", "gideon"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "delilah", book: "judges", no: 13, kind: "person", type: "scheme", rarity: 3,
    zh: "大利拉", en: "Delilah",
    tag: { zh: "你既不與我同心，怎麼說你愛我呢？", en: "How Can You Say, “I Love You”?" },
    role: { zh: "梭烈谷的婦人，使參孫說出力氣的祕密（16 章）", en: "The woman of the valley of Sorek who coaxed out Samson’s secret (ch. 16)" },
    ch: [16],
    names: ["大利拉"],
    moves: [
      { zh: "告訴我你的力氣", en: "Tell Me Where Your Strength Lies", ref: "16:6",
        dzh: "求你告訴我，你因何有這麼大的力氣，當用何法捆綁剋制你。",
        den: "Please tell me where your great strength lies, and what you might be bound to afflict you." },
      { zh: "同心嗎？", en: "Is Your Heart with Me?", ref: "16:15",
        dzh: "你既不與我同心，怎麼說你愛我呢？你這三次欺哄我。",
        den: "How can you say, ‘I love you,’ when your heart is not with me? You have mocked me these three times" }
    ],
    traits: [
      { k: "strength", zh: "堅持不放棄，天天催逼（16:16）", en: "Persistent: pressed him day after day (16:16)" },
      { k: "weakness", zh: "為了非利士首領的銀子出賣他（16:5）", en: "Betrayed him for the Philistine lords’ silver (16:5)" }
    ],
    lesson: {
      zh: "「後來，參孫在梭烈谷喜愛一個婦人，名叫大利拉」（16:4）。非利士人的首領上去對她說：「你誘他，看他因何有這麼大的力氣…我們各人給你一千一百舍客勒銀子」（16:5）。她問了四次：參孫先後說了用七條青繩、新繩、織進頭髮，都不是真話，每次非利士人來，他都掙脫（16:6-14）。於是她說：「你既不與我同心，怎麼說你愛我呢？」天天催逼，使他心裡煩得要死（16:15-16）。他終於說出實話，她叫人剃了他的頭，「參孫從睡中醒來…他卻不知道耶和華已經離開他了」（16:20）。她的名字意思不確定；經文沒有說她是非利士人，只說她住在梭烈谷。",
      en: "“It came to pass afterward, that he loved a woman in the valley of Sorek, whose name was Delilah” (16:4). The Philistine lords go to her: “Entice him, and see where his great strength lies… and we will each give you eleven hundred pieces of silver” (16:5). She asks him four times: Samson first says seven fresh bowstrings, then new ropes, then weaving his hair, none true, and each time he breaks free when the Philistines come (16:6–14). Then she says, “How can you say, ‘I love you,’ when your heart is not with me?” and presses him day after day until he is vexed to death (16:15–16). At last he tells the truth, she has his head shaved, and “He awoke out of his sleep… But he didn’t know that Yahweh had departed from him” (16:20). The meaning of her name is uncertain; the text does not say she was a Philistine, only that she lived in the valley of Sorek."
    },
    quote: { ref: "16:15",
      zh: "你既不與我同心，怎麼說你愛我呢",
      en: "How can you say, ‘I love you,’ when your heart is not with me?" },
    keyVerses: ["16:4", "16:5", "16:6", "16:10", "16:15", "16:16", "16:17", "16:19", "16:20"],
    intro: {
      zh: "「你既不與我同心，怎麼說你愛我呢？」（16:15）大利拉不是參孫的妻，經文也沒有說她愛他。她的名字可能與「夜」（laylah）或「垂下的頭髮」有關，這些是推測。參孫說出祕密，是他自己的選擇。",
      en: "“How can you say, ‘I love you,’ when your heart is not with me?” (16:15). Delilah was not Samson’s wife, and the text never says she loved him. Her name may relate to “night” (laylah) or “hanging hair,” which are guesses. Telling the secret was Samson’s own choice."
    },
    tip: {
      zh: "大利拉的名字意思不確定；經文沒有說她是非利士人；說出祕密是參孫自己的選擇。",
      en: "The meaning of Delilah’s name is uncertain; the text doesn’t say she was a Philistine; telling the secret was Samson’s choice."
    },
    related: ["samson", "manoahs_wife", "jephthah", "abimelech"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "micah_and_the_danites", book: "judges", no: 14, kind: "person", type: "scheme", rarity: 2,
    zh: "米迦與但支派", en: "Micah and the Danites",
    tag: { zh: "各人任意而行", en: "Everyone Did What Was Right in His Own Eyes" },
    role: { zh: "偶像、被僱的利未人與被奪走的神像（17–18 章）", en: "The idol, the hired Levite and the stolen images (chs. 17–18)" },
    ch: [17, 18],
    names: ["米迦"],
    moves: [
      { zh: "沒有王", en: "No King in Israel", ref: "17:6",
        dzh: "那時以色列中沒有王，各人任意而行。",
        den: "In those days there was no king in Israel. Everyone did that which was right in his own eyes." },
      { zh: "有利未人作祭司", en: "A Levite as My Priest", ref: "17:13",
        dzh: "米迦說：「現在我知道耶和華必賜福與我，因我有一個利未人作祭司。」",
        den: "Then Micah said, “Now know I that Yahweh will do good to me, since I have a Levite as my priest.”" }
    ],
    traits: [
      { k: "weakness", zh: "把自己做的偶像與耶和華的名混在一起（17:3-5）", en: "Mixed his own idol-making with Yahweh’s name (17:3–5)" },
      { k: "identity", zh: "利未人約拿單被僱，然後被但人搶走（18:19-20）", en: "The Levite Jonathan is hired, then taken away by the Danites (18:19–20)" }
    ],
    lesson: {
      zh: "以法蓮山地有一個叫米迦的人，偷了母親的一千一百舍客勒銀子，後來歸還，母親就用二百舍客勒造了雕刻的像與鑄造的像（17:1-4）。他自己有神堂，做了以弗得與家中的神像，又立兒子作祭司（17:5），後來僱了一個流浪的利未人，說：「現在我知道耶和華必賜福與我，因我有一個利未人作祭司」（17:13）。但支派尋找地業，經過他家，奪了神像，也帶走了利未人，攻取了平安無慮的拉億，改名但，「但人就為自己設立那雕刻的像」（18:30）。這兩章沒有士師，顯示以色列的信仰是怎樣被個人化、商品化。",
      en: "A man of Ephraim named Micah steals eleven hundred shekels of silver from his mother, returns it, and she has two hundred shekels made into a carved image and a molten image (17:1–4). He has a shrine, makes an ephod and household idols, installs his son as priest (17:5), and later hires a wandering Levite: “Now know I that Yahweh will do good to me, since I have a Levite as my priest” (17:13). The tribe of Dan, seeking territory, passes his house, seizes the images, takes the Levite, captures peaceful Laish and renames it Dan: “The children of Dan set up for themselves the engraved image” (18:30). These chapters have no judge, showing how Israel’s religion was personalized and commercialized."
    },
    quote: { ref: "17:6",
      zh: "那時以色列中沒有王，各人任意而行",
      en: "In those days there was no king in Israel. Everyone did that which was right in his own eyes" },
    keyVerses: ["17:1", "17:3", "17:5", "17:6", "17:10", "17:13", "18:1", "18:14", "18:27", "18:30"],
    intro: {
      zh: "「各人任意而行。」（17:6）18:30 的「摩西的孫子」，希伯來文抄本的「摩西」多了一個懸空的字母 nun，可讀為「瑪拿西」，許多版本保留為「摩西」，也有版本標明有不同讀法。但城後來成為北國耶羅波安設立金牛犢的所在（王上 12:29）。",
      en: "“Everyone did that which was right in his own eyes” (17:6). In 18:30 the Hebrew “Moses” has a suspended letter nun, which can be read “Manasseh”; many versions keep “Moses,” and some note the variant. Dan later becomes where Jeroboam set up a golden calf (1 Kgs 12:29)."
    },
    tip: {
      zh: "18:30 的「摩西」在希伯來文抄本中有懸空的字母，可讀為「瑪拿西」；但城後來設立了金牛犢（王上 12:29）。",
      en: "In 18:30 “Moses” carries a suspended letter in the Hebrew and can be read “Manasseh”; Dan later received a golden calf (1 Kgs 12:29)."
    },
    related: ["outrage_at_gibeah", "the_cycle_of_the_judges", "samson", "abimelech"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "outrage_at_gibeah", book: "judges", no: 15, kind: "other", type: "beast", rarity: 3,
    zh: "基比亞的暴行", en: "The Outrage at Gibeah",
    tag: { zh: "這樣的事沒有行過，也沒有見過", en: "Such a Deed Has Not Been Done or Seen" },
    role: { zh: "利未人的妾與以色列內戰（19–21 章）", en: "The Levite’s concubine and Israel’s civil war (chs. 19–21)" },
    ch: [19, 20, 21],
    passages: ["19:1-30", "20:1-48", "21:1-25"],
    moves: [
      { zh: "從來沒有這樣的事", en: "Never Such a Deed", ref: "19:30",
        dzh: "從以色列人出埃及地，直到今日，這樣的事沒有行過，也沒有見過。",
        den: "Such a deed has not been done or seen from the day that the children of Israel came up out of the land of Egypt to this day!" },
      { zh: "結語", en: "The Refrain", ref: "21:25",
        dzh: "那時，以色列中沒有王，各人任意而行。",
        den: "In those days there was no king in Israel. Everyone did that which was right in his own eyes." }
    ],
    traits: [
      { k: "weakness", zh: "以色列人的行為，與所多瑪的故事相似（19:22-25；創 19）", en: "The men of Gibeah act like Sodom (19:22–25; Gen 19)" },
      { k: "identity", zh: "全書的終局：在沒有王的日子，以色列像迦南一樣", en: "The book’s end point: in a kingless age, Israel becomes like Canaan" }
    ],
    lesson: {
      zh: "一個住在以法蓮山地的利未人，到伯利恆去接回離家的妾，回程在便雅憫的基比亞借宿，那城的匪徒圍住房子，要玷污他。最後他們強暴那妾，她在天亮時倒在門口，死了（19:22-28）。利未人把她的屍體分成十二塊，送到以色列各地（19:29），全會眾說：「從以色列人出埃及地，直到今日，這樣的事沒有行過，也沒有見過」（19:30）。以色列起來攻打便雅憫，爆發內戰，幾乎滅絕這支派（20 章）；他們又為剩下的便雅憫人尋找妻子，卻使用了更多暴力（21 章）。這幾章沒有拯救者，沒有人尋求神的指引，直到結尾：「那時，以色列中沒有王，各人任意而行」（21:25）。經文記載這一切，並沒有認可。",
      en: "A Levite from the hill country of Ephraim goes to Bethlehem to bring back his estranged concubine and, on the way home, lodges at Gibeah in Benjamin, where the town’s men surround the house. In the end they rape the concubine, and at dawn she falls at the door and dies (19:22–28). The Levite cuts her body into twelve pieces and sends them throughout Israel (19:29), and everyone says, “Such a deed has not been done or seen from the day that the children of Israel came up out of the land of Egypt to this day!” (19:30). Israel rises against Benjamin, and a civil war nearly wipes the tribe out (ch. 20); finding wives for the survivors brings further violence (ch. 21). These chapters have no deliverer and few seek God’s guidance, until the close: “In those days there was no king in Israel. Everyone did that which was right in his own eyes” (21:25). The text records all this and does not approve it."
    },
    quote: { ref: "19:30",
      zh: "從以色列人出埃及地，直到今日，這樣的事沒有行過，也沒有見過",
      en: "Such a deed has not been done or seen from the day that the children of Israel came up out of the land of Egypt" },
    keyVerses: ["19:1", "19:22", "19:25", "19:29", "19:30", "20:1", "20:13", "20:35", "21:3", "21:25"],
    intro: {
      zh: "「這樣的事沒有行過，也沒有見過。」（19:30）這個故事刻意與創世記 19 章所多瑪相似，顯示以色列已經像迦南一樣。何西阿書 9:9；10:9 提到「基比亞的日子」；掃羅的家鄉就是基比亞（撒上 10:26）。讀這段時，要特別分辨「記載」與「認可」；書的結尾說明沒有王的日子有多黑暗。",
      en: "“Such a deed has not been done or seen” (19:30). The story deliberately echoes Sodom in Genesis 19, showing Israel has become like Canaan. Hosea 9:9; 10:9 mention “the days of Gibeah”; Saul’s hometown is Gibeah (1 Sam 10:26). Read it with care, distinguishing “recorded” from “approved”; the book’s end shows how dark a kingless age could be."
    },
    tip: {
      zh: "故事與所多瑪（創世記 19 章）相似；何西阿書 9:9 提到「基比亞的日子」；掃羅是基比亞人。",
      en: "The story echoes Sodom (Gen 19); Hosea 9:9 mentions “the days of Gibeah”; Saul came from Gibeah."
    },
    related: ["micah_and_the_danites", "the_cycle_of_the_judges", "samson", "jephthah"]
  }

);
