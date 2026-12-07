// 聖經人物卡 · 歌羅西書 (Colossians) — book info + cards.
// Verse text comes from data/colossians.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/colossians.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Philemon 10-12, 23; 2 Tim 4:10; Ps 89:27; Gal 4:3, 9; Eph 5-6) appear in prose only.
// Flagged rather than decided: authorship, where Paul was imprisoned, the nature of the "philosophy" (2:8), "firstborn"
// (1:15), "fill up what is lacking in Christ's afflictions" (1:24), "elemental principles" (2:8, 20), the "handwriting" of
// 2:14, Sabbath and festivals (2:16), "worship of angels" (2:18), the household code and slavery (3:18-4:1),
// and the "letter from Laodicea" (4:16).

window.BOOKS.push({
  id: "colossians",
  zh: "歌羅西書", en: "Colossians", abbr: { zh: "西", en: "Col" },
  order: 51, section: { zh: "書信", en: "Epistles" },
  chapters: 4,
  fan: ["image_of_invisible_god", "seek_things_above", "clothed_in_compassion"],
  summary: {
    zh: "歌羅西書是保羅在被囚時寫給歌羅西教會的信。這間教會不是他建立的，而是以巴弗傳福音的結果（1:7）；以巴弗把教會的情形，也把一種吸引人的教導帶來的威脅，告訴了保羅（2:8、16-23）。保羅的回答是基督：愛子是不能看見之神的像，萬有都藉他造、靠他而立，教會的頭（1:15-20）；一切智慧知識都在他裡面藏著（2:3）；神本性一切的豐盛都居住在他裡面（2:9）。然後說，既與基督一同復活，就要「求在上面的事」（3:1），脫去舊人，穿上新人，在家庭與日常生活中，無論做甚麼都像是給主做的（3:5–4:6）。",
    en: "Colossians is Paul’s letter from prison to the church at Colossae. He did not found it; the gospel came there through Epaphras (1:7), who told Paul about the church and about the threat of an attractive teaching (2:8, 16–23). Paul’s answer is Christ: the Son is the image of the invisible God, creator and sustainer of all things, head of the church (1:15–20); all the treasures of wisdom and knowledge are hidden in him (2:3); all the fullness of the Deity dwells in him bodily (2:9). Then, since they were raised with Christ, “seek the things that are above” (3:1), put off the old self and put on the new, and in family and daily life do everything as for the Lord (3:5–4:6)."
  },
  outline: [
    { zh: "感謝與禱告；愛子是神的像；基督在你們心裡；保羅的職分", en: "Thanks and prayer; the Son is the image of God; Christ in you; Paul’s ministry" },
    { zh: "智慧知識都藏在基督裡；不要被哲學擄去；形體卻是基督", en: "Wisdom and knowledge in Christ; beware of philosophy; the substance is Christ" },
    { zh: "求在上面的事；脫去舊人，穿上新人；愛心聯絡全德；家中的關係", en: "Seek what is above; put off the old, put on the new; love as the bond; household relationships" },
    { zh: "恆切禱告；用鹽調和的言語；同工的問安", en: "Steadfast prayer; salted speech; greetings from co-workers" }
  ],
  notes: {
    zh: "小提示：歌羅西書針對的「哲學」是甚麼，經文沒有直接說明，只從保羅的回應可以看出：飲食與節期的規條、謙虛和敬拜天使、與某種異象有關的教導（2:8、16-23）。作者是否保羅，傳統認為是，一些學者因文體和與以弗所書的關係而質疑；這裡按經文自稱的作者呈現（1:1；4:18）。歌羅西、老底嘉和希拉坡里同在呂古斯河谷，信中提到老底嘉（2:1；4:13、15-16）。",
    en: "Good to know: what the “philosophy” was the text does not state directly; it can be seen only through Paul’s reply: rules about food and festivals, humility and worship of angels, and visionary teaching (2:8, 16–23). Tradition holds Paul wrote it, while some scholars question this because of style and its relation to Ephesians; this follows the author the text names (1:1; 4:18). Colossae, Laodicea and Hierapolis were all in the Lycus valley, and the letter mentions Laodicea (2:1; 4:13, 15–16)."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "paul_to_colossae", book: "colossians", no: 1, kind: "person", type: "wisdom", rarity: 6,
    zh: "寫給歌羅西人的保羅", en: "Paul Writing to Colossae",
    tag: { zh: "從未見過面，卻盡心竭力", en: "Never Met, Yet Struggling for Them" },
    role: { zh: "外邦人的使徒", en: "Apostle to the Gentiles" },
    ch: [1, 2, 4],
    passages: ["1:1-8", "2:1-5", "4:18"],
    moves: [
      { zh: "為你們盡心竭力", en: "How Greatly I Struggle for You", ref: "2:1",
        dzh: "我願意你們曉得，我為你們和老底嘉人，並一切沒有與我親自見面的人，是何等地盡心竭力；",
        den: "For I desire to have you know how greatly I struggle for you, and for those at Laodicea, and for as many as have not seen my face in the flesh;" },
      { zh: "記念我的捆鎖", en: "Remember My Bonds", ref: "4:18",
        dzh: "你們要記念我的捆鎖。願恩惠常與你們同在！",
        den: "Remember my bonds. Grace be with you. Amen." }
    ],
    traits: [
      { k: "strength", zh: "從未見過面，卻為他們「盡心竭力」（2:1）", en: "Never met them, yet “struggles” for them (2:1)" },
      { k: "weakness", zh: "在捆鎖之中（4:3、18）", en: "In bonds (4:3, 18)" }
    ],
    lesson: {
      zh: "歌羅西教會不是保羅建立的，是以巴弗傳福音的結果（1:7）；保羅從沒有到過（2:1）。他寫這信，是因為聽說了教會的愛心（1:4、8），也聽說有一種吸引人的教導在威脅他們（2:8、16-23）。他的回答不是反駁一個一個的細節，而是把基督放在中心：他是神的像，是教會的頭，一切智慧知識都在他裡面。",
      en: "The Colossian church was not founded by Paul but through Epaphras (1:7); Paul had never been there (2:1). He writes because he heard of their love (1:4, 8) and of an attractive teaching threatening them (2:8, 16–23). His answer is not to rebut details one by one but to put Christ at the center: he is the image of God, head of the church, and in him are all wisdom and knowledge."
    },
    quote: { ref: "4:18",
      zh: "你們要記念我的捆鎖",
      en: "remember my bonds" },
    keyVerses: ["1:1", "1:2", "1:4", "1:7", "2:1", "2:2", "4:3", "4:16", "4:18"],
    intro: {
      zh: "「奉神旨意作基督耶穌使徒的保羅和兄弟提摩太，寫信給歌羅西的聖徒，在基督裡有忠心的弟兄。」（1:1-2）信中提到的「老底嘉」（2:1；4:13、15-16）和「希拉坡里」（4:13）與歌羅西同在呂古斯河谷。4:16 說要與老底嘉教會交換傳閱書信。作者是否保羅，傳統認為是，一些學者因文體和與以弗所書的關係而質疑；保羅被囚的地點，經文沒有說明。",
      en: "“Paul, an apostle of Christ Jesus through the will of God, and Timothy our brother, to the saints and faithful brothers in Christ at Colossae” (1:1–2). “Laodicea” (2:1; 4:13, 15–16) and “Hierapolis” (4:13) lie in the same Lycus valley as Colossae. 4:16 says to exchange the letter with the church at Laodicea. Tradition holds Paul as author, while some scholars question it because of style and its relation to Ephesians; the place of imprisonment is not stated."
    },
    tip: {
      zh: "「歌羅西哲學」的具體內容，經文沒有說明（2:8、16-23）：有人讀為猶太教的神祕主義，有人讀為猶太與外邦混合的思想；作者是否保羅，也有不同看法。",
      en: "What the “Colossian philosophy” exactly was the text does not say (2:8, 16–23): read as Jewish mysticism, or a blend of Jewish and pagan ideas; authorship is also debated."
    },
    related: ["epaphras_the_founder", "image_of_invisible_god", "beware_philosophy", "fellow_workers"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "epaphras_the_founder", book: "colossians", no: 2, kind: "person", type: "faith", rarity: 4,
    zh: "以巴弗", en: "Epaphras",
    tag: { zh: "他在禱告之間，常為你們竭力地祈求", en: "Always Striving for You in His Prayers" },
    role: { zh: "歌羅西教會的傳福音者（1:7；4:12-13）", en: "The one who brought the gospel to Colossae (1:7; 4:12–13)" },
    ch: [1, 4],
    names: ["以巴弗"], enNames: ["Epaphras"],
    moves: [
      { zh: "忠心的執事", en: "A Faithful Servant", ref: "1:7",
        dzh: "正如你們從我們所親愛、一同作僕人的以巴弗所學的。",
        den: "Even as you learned of Epaphras our beloved fellow servant, who is a faithful servant of Christ on our behalf," },
      { zh: "竭力地祈求", en: "Striving in Prayer", ref: "4:12",
        dzh: "他在禱告之間，常為你們竭力地祈求，願你們在神一切的旨意上得以完全，信心充足，能站立得穩。",
        den: "Always striving for you in his prayers, that you may stand perfect and complete in all the will of God." }
    ],
    traits: [
      { k: "strength", zh: "為歌羅西、老底嘉、希拉坡里的弟兄「多多地勞苦」（4:13）", en: "Has “great zeal” for those in Colossae, Laodicea and Hierapolis (4:13)" },
      { k: "identity", zh: "是歌羅西人，「你們那裡的人」（4:12）", en: "One of the Colossians, “one of you” (4:12)" }
    ],
    lesson: {
      zh: "以巴弗是歌羅西人（4:12），福音是從他傳到歌羅西的（1:7）；他也把教會的消息，包括他們「因聖靈所存的愛心」，帶給保羅（1:8）。保羅對他的見證是：他的祈求是「竭力」的——原文與運動員比賽用的是同一個字根。這是一位在遠處為教會掙扎禱告的人。",
      en: "Epaphras was a Colossian (4:12) and the gospel came to Colossae through him (1:7); he also brought Paul news of the church, including “your love in the Spirit” (1:8). Paul’s testimony: his prayers are “striving” — the same root as an athlete’s contest. He is someone wrestling in prayer from a distance for the church."
    },
    quote: { ref: "4:12",
      zh: "他在禱告之間，常為你們竭力地祈求",
      en: "always striving for you in his prayers" },
    keyVerses: ["1:7", "1:8", "4:12", "4:13"],
    intro: {
      zh: "「正如你們從我們所親愛、一同作僕人的以巴弗所學的。他為我們作了基督忠心的執事。」（1:7）「有古卷」寫作「為你們」，意思略有不同。4:12-13：他「為你們和老底嘉並希拉坡里的弟兄多多地勞苦」。腓利門書 23 稱他為「與我同坐監的」。他與腓立比書的「以巴弗提」是否同一人，經文沒有說明。",
      en: "“Even as you learned of Epaphras our beloved fellow servant, who is a faithful servant of Christ on our behalf” (1:7). Some manuscripts read “on your behalf,” a slight difference. 4:12–13: “he has great zeal for you, and for those in Laodicea, and for those in Hierapolis.” Philemon 23 calls him “my fellow prisoner in Christ Jesus.” Whether he is the same as Epaphroditus of Philippians the text does not say."
    },
    tip: {
      zh: "以巴弗與腓立比書的以巴弗提是否同一人，經文沒有說（兩個名字有關係，但一般視為不同的人）；1:7 的「為我們」與古卷的「為你們」略有不同。",
      en: "Whether Epaphras is Epaphroditus of Philippians the text does not say (the names are related, though generally taken as different people); “on our behalf” (1:7) differs from the manuscript variant “on your behalf.”"
    },
    related: ["paul_to_colossae", "prayer_for_knowledge", "fellow_workers", "image_of_invisible_god"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "prayer_for_knowledge", book: "colossians", no: 3, kind: "other", type: "vision", rarity: 4,
    zh: "滿心知道神的旨意", en: "Filled with the Knowledge of His Will",
    tag: { zh: "他救了我們脫離黑暗的權勢", en: "He Delivered Us out of the Power of Darkness" },
    role: { zh: "保羅的禱告（1:9-14）", en: "Paul’s prayer (1:9–14)" },
    ch: [1],
    passages: ["1:9-14"],
    moves: [
      { zh: "行事為人對得起主", en: "Walk Worthily of the Lord", ref: "1:10",
        dzh: "好叫你們行事為人對得起主，凡事蒙他喜悅，在一切善事上結果子，漸漸地多知道神；",
        den: "That you may walk worthily of the Lord, to please him in all respects, bearing fruit in every good work, and increasing in the knowledge of God;" },
      { zh: "遷到愛子的國裡", en: "Transferred to the Son’s Kingdom", ref: "1:13-14",
        dzh: "他救了我們脫離黑暗的權勢，把我們遷到他愛子的國裡；我們在愛子裡得蒙救贖，罪過得以赦免。",
        den: "Who delivered us out of the power of darkness, and translated us into the Kingdom of the Son of his love; in whom we have redemption, the forgiveness of sins;" }
    ],
    traits: [
      { k: "strength", zh: "「在各樣的力上加力」，好叫人歡歡喜喜地忍耐寬容（1:11）", en: "“Strengthened with all power… for all endurance and perseverance with joy” (1:11)" },
      { k: "identity", zh: "「與眾聖徒在光明中同得基業」（1:12）", en: "“Partakers of the inheritance of the saints in light” (1:12)" }
    ],
    lesson: {
      zh: "這個禱告的次序很清楚：知道神的旨意（1:9）→ 行事為人對得起主，結果子（1:10）→ 得力量，歡歡喜喜地忍耐（1:11）→ 感謝父（1:12）。這裡的「知道」是實際的：智慧悟性，目的是行事。而感謝的根據是已經發生的事：神「救了我們脫離黑暗的權勢，把我們遷到他愛子的國裡」（1:13）。",
      en: "The prayer has a clear order: know God’s will (1:9) → walk worthily and bear fruit (1:10) → be strengthened for joyful endurance (1:11) → give thanks to the Father (1:12). “Knowledge” here is practical wisdom and understanding, aimed at conduct. The ground for thanks is what has already happened: God “delivered us out of the power of darkness, and translated us into the Kingdom of the Son of his love” (1:13)."
    },
    quote: { ref: "1:13",
      zh: "他救了我們脫離黑暗的權勢，把我們遷到他愛子的國裡",
      en: "who delivered us out of the power of darkness, and translated us into the Kingdom of the Son of his love" },
    keyVerses: ["1:9", "1:10", "1:11", "1:12", "1:13", "1:14"],
    intro: {
      zh: "「因此，我們自從聽見的日子，也就為你們不住地禱告祈求，願你們在一切屬靈的智慧悟性上，滿心知道神的旨意。」（1:9）1:12-14 常被看作 1:15-20 那首頌詞的序曲：從「感謝父」到「愛子」。1:13 的「遷」是古代把一批人民遷到新地方的用字，這裡用來說從黑暗的權勢遷到愛子的國。",
      en: "“For this cause, we also, since the day we heard this, don’t cease praying and making requests for you, that you may be filled with the knowledge of his will in all spiritual wisdom and understanding” (1:9). 1:12–14 is often seen as the prelude to the hymn of 1:15–20: from “giving thanks to the Father” to “the Son.” “Translated” (1:13) is the word for moving a people to a new place, here from the power of darkness into the Son’s kingdom."
    },
    tip: {
      zh: "1:12-14 與 1:15-20 之間，是否有明顯的詩歌分段，學者有不同看法；「遷」（metestesen）用於把人民移到新地，是常見的觀察。",
      en: "Whether there is a clear hymn boundary between 1:12–14 and 1:15–20 scholars see differently; “translated” (metestesen) as moving a people to a new place is a common observation."
    },
    related: ["epaphras_the_founder", "image_of_invisible_god", "clothed_in_compassion", "paul_to_colossae"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "image_of_invisible_god", book: "colossians", no: 4, kind: "other", type: "heaven", rarity: 5,
    zh: "不能看見之神的像", en: "The Image of the Invisible God",
    tag: { zh: "使他可以在凡事上居首位", en: "That in All Things He Might Have the Preeminence" },
    role: { zh: "基督的頌詞（1:15-23）", en: "The hymn to Christ (1:15–23)" },
    ch: [1],
    passages: ["1:15-23"],
    moves: [
      { zh: "神的像，首生的", en: "Image of the Invisible God", ref: "1:15",
        dzh: "愛子是那不能看見之神的像，是首生的，在一切被造的以先。",
        den: "Who is the image of the invisible God, the firstborn of all creation." },
      { zh: "萬有靠他而立", en: "In Him All Things Hold Together", ref: "1:17",
        dzh: "他在萬有之先；萬有也靠他而立。",
        den: "He is before all things, and in him all things are held together." }
    ],
    traits: [
      { k: "strength", zh: "萬有都是藉著他造的，又是為他造的（1:16）", en: "All things were created through him and for him (1:16)" },
      { k: "identity", zh: "原文 1:15-20 常被視為早期基督徒的詩歌", en: "1:15–20 is often seen as an early Christian hymn" }
    ],
    lesson: {
      zh: "這首頌詞有兩個部分：基督在創造中居首位（1:15-17），在新造中也居首位（1:18-20）。他是「教會全體之首」，是「從死裡首先復生的」，使他在凡事上居首位。而且藉著他「在十字架上所流的血」，萬有都與神和好了（1:20）。接著說到歌羅西人自己：從前與神隔絕、心裡與他為敵，如今被和好了（1:21-22）。",
      en: "The hymn has two parts: Christ preeminent in creation (1:15–17) and in new creation (1:18–20). He is “the head of the body, the assembly,” “the firstborn from the dead,” so that in all things he might have the preeminence. And through “the blood of his cross” all things are reconciled to God (1:20). Then it turns to the Colossians themselves: once alienated and hostile in mind, now reconciled (1:21–22)."
    },
    quote: { ref: "1:20",
      zh: "藉著他在十字架上所流的血成就了和平",
      en: "having made peace through the blood of his cross" },
    keyVerses: ["1:15", "1:16", "1:17", "1:18", "1:19", "1:20", "1:21", "1:22", "1:23"],
    intro: {
      zh: "「愛子是那不能看見之神的像，是首生的，在一切被造的以先。」（1:15）1:16 說「無論是天上的，地上的；能看見的，不能看見的；或是有位的，主治的，執政的，掌權的」都是藉著他造的，這很可能是對那些提到靈界勢力的教導的回應。1:19 說「父喜歡叫一切的豐盛在他裡面居住」；1:23 說「只要你們在所信的道上恆心」。",
      en: "“Who is the image of the invisible God, the firstborn of all creation” (1:15). 1:16 says all things were created through him, “whether thrones or dominions or principalities or powers,” probably a response to teaching about spiritual powers. 1:19 says “all the fullness was pleased to dwell in him”; 1:23 says “if it is so that you continue in the faith.”"
    },
    tip: {
      zh: "1:15「首生的」指時間上在先，還是地位上居首（參詩篇 89:27），歷史上有許多爭論（如四世紀的亞流之爭）；1:20「叫萬有都與自己和好了」的範圍，各傳統有不同看法；1:23「只要……恆心」與信徒持守的關係，也有不同讀法。",
      en: "“Firstborn” (1:15) as first in time or first in rank (compare Psalm 89:27) has a long history of debate (such as the fourth-century Arian controversy); the extent of “reconcile all things” (1:20) traditions see differently; “if you continue” (1:23) and believers’ perseverance is also read differently."
    },
    related: ["prayer_for_knowledge", "beware_philosophy", "christ_in_you", "seek_things_above"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "christ_in_you", book: "colossians", no: 5, kind: "other", type: "vision", rarity: 4,
    zh: "基督在你們心裡，有榮耀的盼望", en: "Christ in You, the Hope of Glory",
    tag: { zh: "歷世歷代所隱藏的奧祕，如今向他的聖徒顯明了", en: "The Mystery Hidden for Ages, Now Revealed" },
    role: { zh: "保羅的職分（1:24-29）", en: "Paul’s ministry (1:24–29)" },
    ch: [1],
    passages: ["1:24-29"],
    moves: [
      { zh: "基督在你們心裡", en: "Christ in You", ref: "1:27",
        dzh: "神願意叫他們知道，這奧祕在外邦人中有何等豐盛的榮耀，就是基督在你們心裡成了有榮耀的盼望。",
        den: "To whom God was pleased to make known what are the riches of the glory of this mystery among the Gentiles, which is Christ in you, the hope of glory;" },
      { zh: "為教會受苦，倒覺歡樂", en: "Rejoicing in Suffering", ref: "1:24",
        dzh: "現在我為你們受苦，倒覺歡樂；並且為基督的身體，就是為教會，要在我肉身上補滿基督患難的缺欠。",
        den: "Now I rejoice in my sufferings for your sake, and fill up on my part what is lacking of the afflictions of Christ in my flesh for his body’s sake, the assembly;" }
    ],
    traits: [
      { k: "strength", zh: "「照著他在我裡面運用的大能盡心竭力」（1:29）", en: "“Striving according to his working, which works in me mightily” (1:29)" },
      { k: "weakness", zh: "為教會受苦（1:24）", en: "Suffering for the church (1:24)" }
    ],
    lesson: {
      zh: "「奧祕」是歷世歷代隱藏、如今顯明的事：基督在外邦人中（或：在你們心裡）成了有榮耀的盼望（1:27）。保羅的職分是把這奧祕傳全備（1:25），目的是「要把各人在基督裡完完全全地引到神面前」（1:28）。他為這事受苦，卻說「倒覺歡樂」；他的力量是基督「在我裡面運用的大能」（1:29）。",
      en: "The “mystery” is what was hidden for ages and is now revealed: Christ among the Gentiles (or in you), the hope of glory (1:27). Paul’s stewardship is to make the word fully known (1:25), aiming “that we may present every man perfect in Christ Jesus” (1:28). He suffers for this yet “rejoices,” and his strength is Christ’s working “in me mightily” (1:29)."
    },
    quote: { ref: "1:27",
      zh: "基督在你們心裡成了有榮耀的盼望",
      en: "Christ in you, the hope of glory" },
    keyVerses: ["1:24", "1:25", "1:26", "1:27", "1:28", "1:29"],
    intro: {
      zh: "「現在我為你們受苦，倒覺歡樂。」（1:24）「補滿基督患難的缺欠」是新約最難解的句子之一，因為基督的救贖並沒有缺欠。1:26-27 說這奧祕歷世歷代隱藏，如今向聖徒顯明，在外邦人中有何等豐盛的榮耀。1:28 的「完完全全」可譯為「成熟」。",
      en: "“Now I rejoice in my sufferings for your sake” (1:24). “Fill up… what is lacking of the afflictions of Christ” is one of the hardest sentences in the New Testament, since Christ’s saving work lacks nothing. 1:26–27 says the mystery was hidden for ages and is now revealed, with riches of glory among the Gentiles. “Perfect” in 1:28 can also be rendered “mature.”"
    },
    tip: {
      zh: "1:24「補滿基督患難的缺欠」的意思，各傳統有不同讀法：教會要繼續經歷彌賽亞的苦難、使徒的苦難是基督身體的苦難，或天主教傳統對「補贖」的理解；「基督在你們心裡」也可譯為「基督在你們中間」。",
      en: "“Fill up what is lacking of the afflictions of Christ” (1:24) traditions read differently: the church continuing to share the Messiah’s sufferings, the apostle’s suffering as the body’s, or the Catholic tradition’s idea of making up; “Christ in you” can also be “Christ among you.”"
    },
    related: ["paul_to_colossae", "treasures_of_wisdom", "image_of_invisible_god", "epaphras_the_founder"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "treasures_of_wisdom", book: "colossians", no: 6, kind: "other", type: "wisdom", rarity: 3,
    zh: "一切智慧知識都藏在他裡面", en: "Treasures of Wisdom and Knowledge",
    tag: { zh: "在他裡面生根建造，信心堅固", en: "Rooted and Built Up in Him" },
    role: { zh: "保羅為他們的爭戰（2:1-7）", en: "Paul’s struggle for them (2:1–7)" },
    ch: [2],
    passages: ["2:1-7"],
    moves: [
      { zh: "智慧知識都藏在他裡面", en: "All Treasures Hidden in Him", ref: "2:3",
        dzh: "所積蓄的一切智慧知識，都在他裡面藏著。",
        den: "In whom are all the treasures of wisdom and knowledge hidden." },
      { zh: "在他裡面生根建造", en: "Rooted and Built Up", ref: "2:6-7",
        dzh: "你們既然接受了主基督耶穌，就當遵他而行，在他裡面生根建造，信心堅固",
        den: "As you received Christ Jesus, the Lord, walk in him, rooted and built up in him, and established in the faith, abounding in thanksgiving." }
    ],
    traits: [
      { k: "strength", zh: "「因愛心互相聯絡」（2:2）", en: "“Knit together in love” (2:2)" },
      { k: "weakness", zh: "有人「用花言巧語迷惑你們」（2:4）", en: "Some would “delude you with persuasiveness of speech” (2:4)" }
    ],
    lesson: {
      zh: "保羅為歌羅西人、老底嘉人，和一切沒有見過他面的人「盡心竭力」，要他們的心得安慰，因愛心互相聯絡，真知道神的奧祕，就是基督（2:1-2）。理由只有一個：一切智慧知識都在他裡面藏著（2:3）。所以不必去別處找「更深的」東西；不要被花言巧語迷惑，只要照著當初接受他的方式，繼續在他裡面生根建造。",
      en: "Paul “struggles” for the Colossians, the Laodiceans and all who have not seen his face, that their hearts be comforted, knit in love, and truly know the mystery of God, which is Christ (2:1–2). One reason: all the treasures of wisdom and knowledge are hidden in him (2:3). So there is no need to look elsewhere for something “deeper”; do not be deluded by persuasive words, but keep walking as you first received him, rooted and built up in him."
    },
    quote: { ref: "2:3",
      zh: "所積蓄的一切智慧知識，都在他裡面藏著",
      en: "in whom are all the treasures of wisdom and knowledge hidden" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:7"],
    intro: {
      zh: "「我願意你們曉得，我為你們和老底嘉人，並一切沒有與我親自見面的人，是何等地盡心竭力。」（2:1）2:5：「我身子雖與你們相離，心卻與你們同在，見你們循規蹈矩，信基督的心也堅固，我就歡喜了。」2:6-7 用了幾個生活的圖像：行走、生根、建造、堅固。「藏著」在 2:3 是指智慧知識「隱藏」在基督裡，也可以理解為豐富的「儲藏」。",
      en: "“For I desire to have you know how greatly I struggle for you, and for those at Laodicea, and for as many as have not seen my face in the flesh” (2:1). 2:5: “For though I am absent in the flesh, yet am I with you in the spirit, rejoicing and seeing your order, and the steadfastness of your faith in Christ.” 2:6–7 uses images of life: walking, rooting, building, establishing. “Hidden” in 2:3 can be read as concealed or as stored up in abundance."
    },
    tip: {
      zh: "2:3 的「藏著」是指智慧知識「隱藏」（要尋找才找得到），還是「儲藏」（豐富），有不同的強調；「花言巧語」（2:4）的具體內容，經文沒有說明。",
      en: "“Hidden” in 2:3 as concealed (to be searched out) or stored up (abundant) is stressed differently; what the “persuasive speech” (2:4) consisted of the text does not say."
    },
    related: ["christ_in_you", "beware_philosophy", "paul_to_colossae", "shadow_and_substance"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "beware_philosophy", book: "colossians", no: 7, kind: "other", type: "power", rarity: 5,
    zh: "神本性一切的豐盛，居住在基督裡面", en: "All the Fullness of the Deity",
    tag: { zh: "就仗著十字架誇勝", en: "Triumphing Over Them in the Cross" },
    role: { zh: "不要被理學擄去（2:8-15）", en: "Do not be taken captive by philosophy (2:8–15)" },
    ch: [2],
    passages: ["2:8-15"],
    moves: [
      { zh: "與他一同埋葬，一同復活", en: "Buried and Raised with Him", ref: "2:12",
        dzh: "你們既受洗與他一同埋葬，也就在此與他一同復活，都因信那叫他從死裡復活神的功用。",
        den: "Having been buried with him in baptism, in which you were also raised with him through faith in the working of God, who raised him from the dead." },
      { zh: "仗著十字架誇勝", en: "Triumphing in the Cross", ref: "2:15",
        dzh: "既將一切執政的、掌權的擄來，明顯給眾人看，就仗著十字架誇勝。",
        den: "Having stripped the principalities and the powers, he made a show of them openly, triumphing over them in it." }
    ],
    traits: [
      { k: "strength", zh: "「你們在他裡面也得了豐盛」（2:10）", en: "“In him you are made full” (2:10)" },
      { k: "weakness", zh: "有人要用「理學和虛空的妄言」把人擄去（2:8）", en: "Some would “rob you through his philosophy and vain deceit” (2:8)" }
    ],
    lesson: {
      zh: "警告（2:8）之後是答案：神本性一切的豐盛都有形有體地居住在基督裡面（2:9），信徒在他裡面也得了豐盛（2:10）。這豐盛是具體的：受了「不是人手所行的割禮」（2:11），受洗與他一同埋葬、一同復活（2:12），罪被赦免，「字據」被塗抹、釘在十字架上（2:13-14），執政掌權者被繳了械（2:15）。",
      en: "After the warning (2:8) comes the answer: all the fullness of the Deity dwells bodily in Christ (2:9), and in him believers are made full (2:10). The fullness is concrete: a “circumcision not made with hands” (2:11), burial and resurrection with him in baptism (2:12), forgiveness, the “handwriting” wiped out and nailed to the cross (2:13–14), the powers stripped (2:15)."
    },
    quote: { ref: "2:9",
      zh: "神本性一切的豐盛都有形有體地居住在基督裡面",
      en: "in him all the fullness of the Deity dwells bodily" },
    keyVerses: ["2:8", "2:9", "2:10", "2:11", "2:12", "2:13", "2:14", "2:15"],
    intro: {
      zh: "「你們要謹慎，恐怕有人用他的理學和虛空的妄言，不照著基督，乃照人間的遺傳和世上的小學就把你們擄去。」（2:8）「世上的小學」（stoicheia）也出現在加拉太書 4:3、9。2:14 的「字據」（cheirographon）是欠債的字據。2:15 說執政的、掌權的被「擄來，明顯給眾人看」，像凱旋遊行中被展示的戰俘。",
      en: "“Be careful that you don’t let anyone rob you through his philosophy and vain deceit, after the tradition of men, after the elements of the world, and not after Christ” (2:8). “The elements of the world” (stoicheia) also appears in Galatians 4:3, 9. “The handwriting” of 2:14 (cheirographon) is a certificate of debt. 2:15 says the principalities and powers are “stripped… made a show of openly,” like captives displayed in a triumphal procession."
    },
    tip: {
      zh: "「世上的小學」（2:8、20）指基本原理、元素，還是靈界勢力，有不同看法；2:14 的「字據」指律法的要求、人的債務單，或兩者，各傳統讀法不同；2:15 被「擄來」的主詞是基督，還是神，也有不同讀法。",
      en: "“Elements of the world” (2:8, 20) as basic principles, elements or spiritual powers is debated; the “handwriting” of 2:14 as the law’s demands, a debt record or both traditions read differently; whether the subject of 2:15 is Christ or God is also read differently."
    },
    related: ["image_of_invisible_god", "shadow_and_substance", "treasures_of_wisdom", "seek_things_above"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "shadow_and_substance", book: "colossians", no: 8, kind: "other", type: "wisdom", rarity: 3,
    zh: "後事的影兒，形體卻是基督", en: "Shadow and Substance",
    tag: { zh: "不持定元首", en: "Not Holding Firmly to the Head" },
    role: { zh: "規條與謙虛（2:16-23）", en: "Rules and false humility (2:16–23)" },
    ch: [2],
    passages: ["2:16-23"],
    moves: [
      { zh: "後事的影兒", en: "A Shadow of Things to Come", ref: "2:17",
        dzh: "這些原是後事的影兒；那形體卻是基督。",
        den: "Which are a shadow of the things to come; but the body is Christ’s." },
      { zh: "持定元首", en: "Holding Firmly to the Head", ref: "2:19",
        dzh: "不持定元首。全身既然靠著他，筋節得以相助聯絡，就因神大得長進。",
        den: "And not holding firmly to the Head, from whom all the body, being supplied and knit together through the joints and ligaments, grows with God’s growth." }
    ],
    traits: [
      { k: "strength", zh: "「全身……就因神大得長進」（2:19）", en: "The whole body “grows with God’s growth” (2:19)" },
      { k: "weakness", zh: "「不可拿、不可嘗、不可摸」的規條（2:21）", en: "Rules of “Don’t handle, nor taste, nor touch” (2:21)" }
    ],
    lesson: {
      zh: "不要讓人在飲食、節期、月朔、安息日上論斷你們，因為這些是「後事的影兒；那形體卻是基督」（2:16-17）。影子指向實體；抓住影子，卻放開實體，就是本末倒置。這些規條「徒有智慧之名」，苦待己身，卻「在克制肉體的情慾上是毫無功效」（2:23）。真正的長進，來自持定元首（2:19）。",
      en: "Do not let anyone judge you in food, festival, new moon or Sabbath, for these are “a shadow of the things to come; but the body is Christ’s” (2:16–17). A shadow points to the reality; to grasp the shadow and let go of the reality is to reverse them. Such rules “appear like wisdom,” with severity to the body, yet “aren’t of any value against the indulgence of the flesh” (2:23). True growth comes from holding firmly to the Head (2:19)."
    },
    quote: { ref: "2:17",
      zh: "這些原是後事的影兒；那形體卻是基督",
      en: "a shadow of the things to come; but the body is Christ’s" },
    keyVerses: ["2:16", "2:17", "2:18", "2:19", "2:20", "2:21", "2:22", "2:23"],
    intro: {
      zh: "「所以，不拘在飲食上，或節期、月朔、安息日都不可讓人論斷你們。」（2:16）2:18 說的是「故意謙虛和敬拜天使」，與「拘泥在所見過的」（有古卷作「窺察所沒有見過的」）；2:20-23 引述一類規條：「不可拿、不可嘗、不可摸」。這是歌羅西「哲學」最具體的描寫，但它的完整面貌，只能從保羅的反駁去推測。",
      en: "“Let no one therefore judge you in eating, or in drinking, or with respect to a feast day or a new moon or a Sabbath day” (2:16). 2:18 speaks of “a voluntary humility and worshiping of the angels,” and “dwelling in the things which he has not seen” (some manuscripts read “taking his stand on visions”); 2:20–23 quotes a type of rule: “Don’t handle, nor taste, nor touch.” This is the most concrete description of the Colossian “philosophy,” but its full shape can be inferred only from Paul’s reply."
    },
    tip: {
      zh: "2:16 的飲食與節期規條如何應用於今日，各傳統有不同看法；2:18「敬拜天使」可指敬拜天使，也可指天使的敬拜（與天使一同敬拜），學者有不同讀法。",
      en: "How the food and festival rules of 2:16 apply today traditions see differently; “worshiping of the angels” (2:18) can mean worshiping angels or the worship angels offer (joining them), as scholars read differently."
    },
    related: ["beware_philosophy", "seek_things_above", "treasures_of_wisdom", "old_self_put_away"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "seek_things_above", book: "colossians", no: 9, kind: "other", type: "heaven", rarity: 5,
    zh: "求在上面的事", en: "Seek the Things Above",
    tag: { zh: "你們的生命與基督一同藏在神裡面", en: "Your Life Is Hidden with Christ in God" },
    role: { zh: "與基督一同復活（3:1-4）", en: "Raised with Christ (3:1–4)" },
    ch: [3],
    passages: ["3:1-4"],
    moves: [
      { zh: "求在上面的事", en: "Seek the Things Above", ref: "3:1",
        dzh: "所以，你們若真與基督一同復活，就當求在上面的事；那裡有基督坐在神的右邊。",
        den: "If then you were raised together with Christ, seek the things that are above, where Christ is, seated on the right hand of God." },
      { zh: "生命藏在神裡面", en: "Hidden with Christ in God", ref: "3:3",
        dzh: "因為你們已經死了，你們的生命與基督一同藏在神裡面。",
        den: "For you died, and your life is hidden with Christ in God." }
    ],
    traits: [
      { k: "strength", zh: "「基督是我們的生命」（3:4）", en: "“Christ, our life” (3:4)" },
      { k: "weakness", zh: "「不要思念地上的事」（3:2）", en: "“Not on the things that are on the earth” (3:2)" }
    ],
    lesson: {
      zh: "這四節是歌羅西書後半的轉折：從「基督是誰」轉到「所以你們該怎樣活」。次序是先說身份：「你們若真與基督一同復活」；然後才是命令：求在上面的事，思念上面的事。「上面的事」並不是離開世界：下面幾節（3:5–4:6）都是很具體的日常倫理。他顯現的時候，你們也要與他一同顯現在榮耀裡（3:4）。",
      en: "These four verses turn the second half of Colossians from “who Christ is” to “so how you should live.” The order is identity first: “If then you were raised together with Christ”; then the command: seek and set your mind on things above. “Things above” does not mean leaving the world: the following verses (3:5–4:6) are very concrete daily ethics. When he appears, you will appear with him in glory (3:4)."
    },
    quote: { ref: "3:3",
      zh: "你們已經死了，你們的生命與基督一同藏在神裡面",
      en: "you died, and your life is hidden with Christ in God" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4"],
    intro: {
      zh: "「所以，你們若真與基督一同復活，就當求在上面的事。」（3:1）這裡呼應 2:12、20 的「與他一同埋葬、復活」「與基督同死」。3:3 的「藏」說生命是安全的，也是尚未顯明的；3:4 說他顯現的時候，你們也要與他一同顯現在榮耀裡。",
      en: "“If then you were raised together with Christ, seek the things that are above” (3:1). This echoes 2:12, 20 (“buried with him… raised,” “died with Christ”). “Hidden” in 3:3 says life is safe and also not yet revealed; 3:4 says when he appears, you will appear with him in glory."
    },
    tip: {
      zh: "「上面的事」不是說離開世界；接著的 3:5–4:6 都是很具體的日常倫理，這是理解 3:1-4 的上下文；「藏」可指安全，也可指尚未顯明，各有強調。",
      en: "“Things above” does not mean leaving the world; 3:5–4:6 is very concrete daily ethics, the context for 3:1–4; “hidden” can mean secure or not yet revealed, each with its emphasis."
    },
    related: ["old_self_put_away", "clothed_in_compassion", "beware_philosophy", "image_of_invisible_god"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "old_self_put_away", book: "colossians", no: 10, kind: "other", type: "wisdom", rarity: 3,
    zh: "脫去舊人，穿上新人", en: "Put Off the Old Self",
    tag: { zh: "惟有基督是包括一切，又住在各人之內", en: "Christ Is All, and in All" },
    role: { zh: "舊生活與新人（3:5-11）", en: "The old life and the new self (3:5–11)" },
    ch: [3],
    passages: ["3:5-11"],
    moves: [
      { zh: "治死地上的肢體", en: "Put to Death What Is Earthly", ref: "3:5",
        dzh: "所以，要治死你們在地上的肢體，就如淫亂、污穢、邪情、惡慾，和貪婪（貪婪就與拜偶像一樣）。",
        den: "Put to death therefore your members which are on the earth: sexual immorality, uncleanness, depraved passion, evil desire, and covetousness, which is idolatry;" },
      { zh: "基督是包括一切", en: "Christ Is All, and in All", ref: "3:11",
        dzh: "在此並不分希臘人、猶太人，受割禮的、未受割禮的，化外人、西古提人，為奴的、自主的，惟有基督是包括一切，又住在各人之內。",
        den: "Where there can’t be Greek and Jew, circumcision and uncircumcision, barbarian, Scythian, bondservant, freeman; but Christ is all, and in all." }
    ],
    traits: [
      { k: "strength", zh: "新人「在知識上漸漸更新，正如造他主的形像」（3:10）", en: "The new man “is being renewed in knowledge after the image of his Creator” (3:10)" },
      { k: "weakness", zh: "要棄絕惱恨、忿怒、毀謗和污穢的言語（3:8）", en: "Put away anger, wrath, slander and shameful speech (3:8)" }
    ],
    lesson: {
      zh: "兩份名單：地上的肢體（淫亂、污穢、貪婪，3:5）和說話的惡習（惱恨、忿怒、毀謗、說謊，3:8-9）。根據是「你們已經脫去舊人和舊人的行為，穿上了新人」（3:9-10）。新人是一個新的群體：希臘人、猶太人，連「化外人、西古提人」也包括在內，因為「惟有基督是包括一切，又住在各人之內」（3:11）。",
      en: "Two lists: earthly members (sexual immorality, uncleanness, covetousness, 3:5) and vices of speech (anger, slander, lying, 3:8–9). The ground is “you have put off the old man with his doings, and have put on the new man” (3:9–10). The new man is a new community: Greek and Jew, even “barbarian, Scythian,” for “Christ is all, and in all” (3:11)."
    },
    quote: { ref: "3:11",
      zh: "惟有基督是包括一切，又住在各人之內",
      en: "Christ is all, and in all" },
    keyVerses: ["3:5", "3:6", "3:7", "3:8", "3:9", "3:10", "3:11"],
    intro: {
      zh: "「所以，要治死你們在地上的肢體。」（3:5）「貪婪就與拜偶像一樣」與以弗所書 5:5 相同。3:11 提到「西古提人」，是當時被視為最粗野的民族，表示連最被輕視的人也在其中。這裡的「舊人」「新人」與以弗所書 4:22-24 相似。",
      en: "“Put to death therefore your members which are on the earth” (3:5). “Covetousness, which is idolatry” matches Ephesians 5:5. “Scythian” in 3:11 names a people regarded as the most uncivilized, showing even the most despised are included. The “old man” and “new man” here resemble Ephesians 4:22–24."
    },
    tip: {
      zh: "「西古提人」是當時被看為最粗野的民族；「舊人」「新人」是個人的轉變，還是亞當與基督兩個群體，注釋書有不同強調（參以弗所書 4:22-24）。",
      en: "“Scythian” was seen as the most uncivilized people; whether “old man” and “new man” is personal change or the two corporate humanities of Adam and Christ commentaries stress differently (compare Ephesians 4:22–24)."
    },
    related: ["seek_things_above", "clothed_in_compassion", "salt_seasoned_speech", "shadow_and_substance"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "clothed_in_compassion", book: "colossians", no: 11, kind: "other", type: "love", rarity: 5,
    zh: "存憐憫、恩慈、謙虛的心", en: "Clothed in Compassion",
    tag: { zh: "愛心就是聯絡全德的", en: "Love, Which Is the Bond of Perfection" },
    role: { zh: "新人的穿著（3:12-17）", en: "The new self’s clothing (3:12–17)" },
    ch: [3],
    passages: ["3:12-17"],
    moves: [
      { zh: "存憐憫、恩慈、謙虛", en: "Put On Compassion", ref: "3:12",
        dzh: "所以，你們既是神的選民，聖潔蒙愛的人，就要存憐憫、恩慈、謙虛、溫柔、忍耐的心。",
        den: "Put on therefore, as God’s chosen ones, holy and beloved, a heart of compassion, kindness, lowliness, humility, and perseverance;" },
      { zh: "愛心聯絡全德", en: "Love, the Bond of Perfection", ref: "3:14",
        dzh: "在這一切之外，要存著愛心，愛心就是聯絡全德的。",
        den: "Above all these things, walk in love, which is the bond of perfection." }
    ],
    traits: [
      { k: "strength", zh: "「基督的平安在你們心裡作主」（3:15）", en: "“Let the peace of God rule in your hearts” (3:15)" },
      { k: "identity", zh: "「神的選民，聖潔蒙愛的人」（3:12）", en: "“God’s chosen ones, holy and beloved” (3:12)" }
    ],
    lesson: {
      zh: "品格像衣服：先說你是誰（選民、聖潔、蒙愛），然後才說「穿上」憐憫、恩慈、謙虛、溫柔、忍耐。人與人之間有嫌隙是預料中的事，所以「彼此包容，彼此饒恕；主怎樣饒恕了你們，你們也要怎樣饒恕人」（3:13）。愛心像腰帶，把這一切繫在一起。接著是基督的平安作主、基督的道理豐豐富富地存在心裡、詩歌、感謝（3:15-17）。",
      en: "Character is like clothing: first who you are (chosen, holy, beloved), then “put on” compassion, kindness, humility, gentleness, patience. Complaints between people are expected, so “bearing with one another, and forgiving each other… even as Christ forgave you, so you also do” (3:13). Love is like a belt tying it all together. Then the peace of Christ ruling, the word of Christ dwelling richly, songs and thanks (3:15–17)."
    },
    quote: { ref: "3:13",
      zh: "主怎樣饒恕了你們，你們也要怎樣饒恕人",
      en: "even as Christ forgave you, so you also do" },
    keyVerses: ["3:12", "3:13", "3:14", "3:15", "3:16", "3:17"],
    intro: {
      zh: "「所以，你們既是神的選民，聖潔蒙愛的人，就要存憐憫、恩慈、謙虛、溫柔、忍耐的心。」（3:12）和合本的「存」，原文是「穿」。3:15「作主」原文是「作裁判」。3:16 的「詩章、頌詞、靈歌」與以弗所書 5:19 相同；「用各樣的智慧」連到前面還是後面，和合本附注已指出。3:17 是全段的總結：無論做甚麼，都奉主耶穌的名，藉著他感謝父神。",
      en: "“Put on therefore, as God’s chosen ones, holy and beloved, a heart of compassion, kindness, lowliness, humility, and perseverance” (3:12). The 和合本 “have” is “put on” in the Greek. “Rule” in 3:15 is “act as umpire.” The “psalms, hymns, and spiritual songs” of 3:16 match Ephesians 5:19; whether “in all wisdom” attaches to what precedes or follows the 和合本 margin notes. 3:17 sums up: whatever you do, do all in the name of the Lord Jesus, giving thanks to God the Father through him."
    },
    tip: {
      zh: "3:16「用各樣的智慧」連到前面的「豐豐富富地存在心裡」，還是後面的「彼此教導」，各譯本的標點不同；3:15 的「作主」原文有「作裁判」的意思。",
      en: "Whether “in all wisdom” (3:16) attaches to “dwell in you richly” or to “teaching and admonishing” versions punctuate differently; “rule” (3:15) carries the sense of “act as umpire.”"
    },
    related: ["old_self_put_away", "seek_things_above", "household_in_the_lord", "prayer_for_knowledge"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "household_in_the_lord", book: "colossians", no: 12, kind: "other", type: "love", rarity: 3,
    zh: "家中的各種關係", en: "The Household in the Lord",
    tag: { zh: "無論做甚麼，都要從心裡做，像是給主做的", en: "Whatever You Do, Work Heartily, as for the Lord" },
    role: { zh: "妻子、丈夫、兒女、父母、僕人、主人（3:18–4:1）", en: "Wives, husbands, children, fathers, servants, masters (3:18–4:1)" },
    ch: [3, 4],
    passages: ["3:18-25", "4:1"],
    moves: [
      { zh: "不可苦待她們", en: "Don’t Be Bitter", ref: "3:19",
        dzh: "你們作丈夫的，要愛你們的妻子，不可苦待她們。",
        den: "Husbands, love your wives, and don’t be bitter against them." },
      { zh: "從心裡做，像是給主做的", en: "Work Heartily, as for the Lord", ref: "3:23",
        dzh: "無論做甚麼，都要從心裡做，像是給主做的，不是給人做的，",
        den: "And whatever you do, work heartily, as for the Lord, and not for men," }
    ],
    traits: [
      { k: "strength", zh: "每一方都被直接說到，主人也要「公公平平地待僕人」（4:1）", en: "Each side is addressed directly; masters must “give to your servants that which is just and equal” (4:1)" },
      { k: "weakness", zh: "對奴隸制度本身沒有直接的評論，需要誠實面對", en: "No direct comment on slavery itself, which must be faced honestly" }
    ],
    lesson: {
      zh: "這段與以弗所書 5:22–6:9 相似，但更短：三組關係，每組都是雙方被說到，每句都在「主」之下。丈夫不可苦待妻子；父親不可惹兒女的氣；主人要「公公平平」待僕人，「因為知道你們也有一位主在天上」（4:1）。「主並不偏待人」（3:25）對兩邊都適用。",
      en: "This resembles Ephesians 5:22–6:9 but is shorter: three pairs of relationships, both sides addressed in each, all under “the Lord.” Husbands must not be bitter; fathers must not provoke; masters must treat servants “just and equal,” “knowing that you also have a Master in heaven” (4:1). “There is no partiality” (3:25) applies to both sides."
    },
    quote: { ref: "4:1",
      zh: "你們作主人的，要公公平平地待僕人，因為知道你們也有一位主在天上",
      en: "Masters, give to your servants that which is just and equal, knowing that you also have a Master in heaven" },
    keyVerses: ["3:18", "3:19", "3:20", "3:21", "3:22", "3:23", "3:24", "3:25", "4:1"],
    intro: {
      zh: "「你們作妻子的，當順服自己的丈夫，這在主裡面是相宜的。你們作丈夫的，要愛你們的妻子，不可苦待她們。」（3:18-19）3:22-25 對僕人說話的話最長，因為其中有逃走的奴隸阿尼西母（4:9）所在的處境。「僕人」原文是奴隸（doulos）。腓利門書與歌羅西書同時代，也與歌羅西有關。",
      en: "“Wives, be in subjection to your husbands, as is fitting in the Lord. Husbands, love your wives, and don’t be bitter against them” (3:18–19). The words to servants are the longest (3:22–25), in the setting of the household of Onesimus (4:9). “Servants” is the Greek for slaves (doulos). Philemon is from the same time and also concerns Colossae."
    },
    tip: {
      zh: "「僕人」原文是奴隸；這段話對奴隸制度本身沒有直接譴責，也沒有稱許，後世的讀法（包括曾被用來為奴隸制度辯護）是需要誠實面對的歷史；與腓利門書（阿尼西母的故事）一起讀，更能看見這些話的處境。",
      en: "“Servants” is the Greek for slaves; the text neither condemns nor endorses slavery directly, and how it was later read (including to defend slavery) is a history to face honestly; reading it with Philemon (Onesimus’s story) shows its setting more fully."
    },
    related: ["clothed_in_compassion", "salt_seasoned_speech", "fellow_workers", "old_self_put_away"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "salt_seasoned_speech", book: "colossians", no: 13, kind: "other", type: "wisdom", rarity: 3,
    zh: "用鹽調和的言語", en: "Speech Seasoned with Salt",
    tag: { zh: "恆切禱告，用智慧與外人交往", en: "Steadfast in Prayer, Wise Toward Outsiders" },
    role: { zh: "禱告與言語（4:2-6）", en: "Prayer and speech (4:2–6)" },
    ch: [4],
    passages: ["4:2-6"],
    moves: [
      { zh: "給我們開傳道的門", en: "A Door for the Word", ref: "4:2-3",
        dzh: "你們要恆切禱告，在此警醒感恩。也要為我們禱告，求神給我們開傳道的門",
        den: "Continue steadfastly in prayer, watching therein with thanksgiving; praying together for us also, that God may open to us a door for the word," },
      { zh: "好像用鹽調和", en: "Seasoned with Salt", ref: "4:6",
        dzh: "你們的言語要常常帶著和氣，好像用鹽調和，就可知道該怎樣回答各人。",
        den: "Let your speech always be with grace, seasoned with salt, that you may know how you ought to answer each one." }
    ],
    traits: [
      { k: "strength", zh: "「用智慧與外人交往」（4:5）", en: "“Walk in wisdom toward those who are outside” (4:5)" },
      { k: "weakness", zh: "為傳福音的奧祕被捆鎖（4:3）", en: "In bonds for the mystery of Christ (4:3)" }
    ],
    lesson: {
      zh: "在信的結尾，保羅請他們為他禱告，但不是求釋放，而是求「開傳道的門」，使他「按著所該說的話將這奧祕發明出來」（4:3-4）。然後轉向他們與外人的關係：愛惜光陰，用智慧交往；言語「常常帶著和氣，好像用鹽調和」，使人有味，又不敗壞，並且知道「該怎樣回答各人」。",
      en: "Near the end Paul asks for prayer, not for release but for “a door for the word,” that he may “reveal it as I ought to speak” (4:3–4). Then he turns to their relationship with outsiders: redeeming the time, walking in wisdom; speech “always with grace, seasoned with salt,” flavorful and preserving, knowing “how you ought to answer each one.”"
    },
    quote: { ref: "4:6",
      zh: "你們的言語要常常帶著和氣，好像用鹽調和",
      en: "Let your speech always be with grace, seasoned with salt" },
    keyVerses: ["4:2", "4:3", "4:4", "4:5", "4:6"],
    intro: {
      zh: "「你們要恆切禱告，在此警醒感恩。」（4:2）4:3 說「我為此被捆鎖」。「愛惜光陰」（4:5）原文是「贖回時機」，與以弗所書 5:16 相同。「用鹽調和」，鹽在古代用於調味，也用於保存，這個圖像強調言語的味道與不敗壞。",
      en: "“Continue steadfastly in prayer, watching therein with thanksgiving” (4:2). 4:3 says “for which I am also in bonds.” “Redeeming the time” (4:5) is “buying up the opportunity,” as in Ephesians 5:16. “Seasoned with salt”: salt was used both for flavor and for preserving, an image of speech with taste that does not spoil."
    },
    tip: {
      zh: "「愛惜光陰」（4:5）原文是「贖回時機」（與以弗所書 5:16 相同）；「用鹽調和」是使話語有味道、不腐壞，還是有智慧的機智，各有強調。",
      en: "“Redeeming the time” (4:5) is “buying up the opportunity” (as in Ephesians 5:16); “seasoned with salt” as flavorful and uncorrupted, or as wise wit, is stressed differently."
    },
    related: ["household_in_the_lord", "fellow_workers", "paul_to_colossae", "clothed_in_compassion"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "fellow_workers", book: "colossians", no: 14, kind: "person", type: "love", rarity: 3,
    zh: "保羅的同工們", en: "Paul’s Fellow Workers",
    tag: { zh: "所親愛的醫生路加和底馬問你們安", en: "Luke, the Beloved Physician, and Demas Greet You" },
    role: { zh: "問安與託付（4:7-18）", en: "Greetings and charges (4:7–18)" },
    ch: [4],
    names: ["推基古", "阿尼西母", "亞里達古", "馬可", "路加", "底馬", "寧法", "亞基布"],
    enNames: ["Tychicus", "Onesimus", "Aristarchus", "Mark", "Luke", "Demas", "Nymphas", "Archippus"],
    moves: [
      { zh: "阿尼西母，你們那裡的人", en: "Onesimus, One of You", ref: "4:9",
        dzh: "我又打發一位親愛忠心的兄弟阿尼西母同去；他也是你們那裡的人。",
        den: "Together with Onesimus, the faithful and beloved brother, who is one of you." },
      { zh: "要接待馬可", en: "Receive Mark", ref: "4:10",
        dzh: "與我一同坐監的亞里達古問你們安。巴拿巴的表弟馬可也問你們安。",
        den: "Aristarchus, my fellow prisoner, greets you, and Mark, the cousin of Barnabas (concerning whom you received commandments, “if he comes to you, receive him”)," }
    ],
    traits: [
      { k: "strength", zh: "「這三個人」是奉割禮的人中，為神的國與保羅一同做工的（4:11）", en: "“These” are the only fellow workers of the circumcision for God’s Kingdom (4:11)" },
      { k: "weakness", zh: "底馬只被提到名字，沒有稱讚（4:14）；後來的情形見提摩太後書 4:10", en: "Demas is only named, without praise (4:14); his later story is in 2 Timothy 4:10" }
    ],
    lesson: {
      zh: "信的結尾是一長串人名：推基古與阿尼西母帶信（4:7-9），亞里達古、馬可、耶數（猶士都）、以巴弗、路加、底馬問安（4:10-14），寧法和他家裡的教會（4:15），亞基布被勉勵要盡自己的職分（4:17）。福音是靠這樣一個朋友與同工的網絡傳開的，猶太人與外邦人都在其中。保羅最後親筆寫：「你們要記念我的捆鎖」。",
      en: "The letter ends with a long list of names: Tychicus and Onesimus carry the letter (4:7–9); Aristarchus, Mark, Jesus called Justus, Epaphras, Luke and Demas send greetings (4:10–14); Nymphas and the church in his house (4:15); Archippus is urged to fulfill his ministry (4:17). The gospel spread through such a network of friends and co-workers, Jews and Gentiles alike. Paul’s last words in his own hand: “remember my bonds.”"
    },
    quote: { ref: "4:14",
      zh: "所親愛的醫生路加和底馬問你們安",
      en: "Luke, the beloved physician, and Demas greet you" },
    keyVerses: ["4:7", "4:9", "4:10", "4:11", "4:14", "4:15", "4:16", "4:17", "4:18"],
    intro: {
      zh: "「有我親愛的兄弟推基古要將我一切的事都告訴你們。」（4:7）阿尼西母（4:9）與腓利門書的阿尼西母是否同一人，是常見的看法。「巴拿巴的表弟馬可」（4:10）就是後來的馬可福音作者的傳統，但這裡沒有明說。4:16：「你們念了這書信，便交給老底嘉的教會，叫他們也念；你們也要念從老底嘉來的書信。」那封「從老底嘉來的書信」是哪一封，並沒有說明。",
      en: "“All my affairs will be made known to you by Tychicus, the beloved brother” (4:7). That Onesimus (4:9) is the Onesimus of Philemon is a common view. “Mark, the cousin of Barnabas” (4:10) is traditionally the later author of the Gospel of Mark, though the text here does not say. 4:16: “When this letter has been read among you, cause it to be read also in the assembly of the Laodiceans; and that you also read the letter from Laodicea.” Which “letter from Laodicea” that is is not stated."
    },
    tip: {
      zh: "「從老底嘉來的書信」（4:16）是哪一封，已失傳，或就是以弗所書（傳閱的信），有不同推測；阿尼西母與腓利門書的關係，歌羅西書這裡沒有說到他的故事。",
      en: "What “the letter from Laodicea” (4:16) was — lost, or Ephesians as a circular letter — is guessed differently; Colossians does not tell Onesimus’s story, which is in Philemon."
    },
    related: ["epaphras_the_founder", "paul_to_colossae", "salt_seasoned_speech", "household_in_the_lord"]
  }

);
