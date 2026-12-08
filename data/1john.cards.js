// 聖經人物卡 · 約翰一書 (1 John) — book info + cards.
// Verse text comes from data/1john.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/1john.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (John 1, 3:16, 13:34, 14:16; Gen 4; 2 John 7; Rev; Matt 22) appear in prose only.
// Flagged rather than decided: authorship and the community's split, "advocate" and "atoning sacrifice" (2:1-2), "world" (2:15),
// "antichrist" and "anointing" (2:18-27), "born of God doesn't sin" (3:6, 9; 5:18), "if our heart condemns" (3:20), the opponents
// (4:1-3), "God is love" (4:8), "water and blood" (5:6) and the later "Johannine Comma" (5:7-8), and "the sin leading to death" (5:16).

window.BOOKS.push({
  id: "1john",
  zh: "約翰一書", en: "1 John", abbr: { zh: "約壹", en: "1 Jn" },
  order: 62, section: { zh: "書信", en: "Epistles" },
  chapters: 5,
  fan: ["god_is_light", "god_is_love", "children_of_god"],
  summary: {
    zh: "約翰一書沒有署名，也沒有一般的問安，開頭是一個見證：「論到從起初原有的生命之道，就是我們所聽見、所看見、親眼看過、親手摸過的」（1:1）。寫信的背景是一次分裂：有人「從我們中間出去」（2:19），並否認耶穌是基督、是成了肉身的（2:22；4:2-3）。作者用簡單、重複的話，一再回到三個檢驗：神就是光，所以要行在光明中、認罪、行義（1:5–2:6）；要彼此相愛，不愛世界（2:7-17；3:11-24；4:7-21）；要相信耶穌是基督、是神的兒子（2:18-27；4:1-6；5:1-12）。寫信的目的是：「要叫你們知道自己有永生」（5:13）。",
    en: "1 John has no author’s name and no usual greeting; it opens with a testimony: “That which was from the beginning, that which we have heard, that which we have seen with our eyes, that which we saw, and our hands touched, concerning the Word of life” (1:1). The background is a split: some “went out from us” (2:19) and denied that Jesus is the Christ come in the flesh (2:22; 4:2–3). In simple, repetitive language the author returns to three tests: God is light, so walk in the light, confess sins, practice righteousness (1:5–2:6); love one another and do not love the world (2:7–17; 3:11–24; 4:7–21); believe that Jesus is the Christ, the Son of God (2:18–27; 4:1–6; 5:1–12). The purpose: “that you may know that you have eternal life” (5:13)."
  },
  outline: [
    { zh: "生命之道；神就是光；認罪蒙赦免", en: "The Word of life; God is light; confession and forgiveness" },
    { zh: "中保耶穌基督；遵守誡命；不要愛世界；敵基督的與恩膏", en: "The advocate Jesus Christ; keeping commandments; do not love the world; antichrists and anointing" },
    { zh: "神的兒女；不犯罪；彼此相愛；為弟兄捨命；行為和誠實", en: "Children of God; not sinning; love one another; laying down life; deed and truth" },
    { zh: "試驗諸靈；神就是愛；愛裡沒有懼怕", en: "Testing the spirits; God is love; no fear in love" },
    { zh: "勝過世界的信心；水、血、聖靈；永生的確據；遠避偶像", en: "The faith that overcomes the world; water, blood and Spirit; assurance of eternal life; keep from idols" }
  ],
  notes: {
    zh: "小提示：約翰一書的作者，傳統認為是使徒約翰（也是約翰福音與約翰二、三書的作者），文體、詞彙與約翰福音很相近；信中自己沒有署名，也有學者主張出自「約翰團體」的長老。信是循環式的：愛、光、真理等主題一再出現，不是按段落一步步推進。古抄本在 5:7-8 另有後來加上的「天上有三位作見證」一段，不在最早的希臘文抄本中，和合本與 WEB 都沒有。",
    en: "Good to know: tradition holds the apostle John wrote 1 John (also the Gospel of John and 2–3 John), and its style and vocabulary are very close to the Gospel; it names no author, and some scholars propose an elder of a “Johannine community.” The letter is cyclical: themes of love, light and truth recur rather than advancing step by step. Some later manuscripts have an added passage at 5:7–8 (“three that bear witness in heaven”) that is not in the earliest Greek manuscripts and not in the 和合本 or WEB."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "john_to_little_children", book: "1john", no: 1, kind: "person", type: "love", rarity: 6,
    zh: "寫給「小子們」的約翰", en: "John Writing to His Little Children",
    tag: { zh: "所聽見、所看見、親眼看過、親手摸過的", en: "What We Have Heard, Seen and Touched" },
    role: { zh: "見證耶穌的老使徒", en: "The old eyewitness of Jesus" },
    ch: [1, 2],
    passages: ["1:1-4", "2:12-14"],
    moves: [
      { zh: "親眼看過、親手摸過", en: "Seen with Our Eyes, Touched with Our Hands", ref: "1:1",
        dzh: "論到從起初原有的生命之道，就是我們所聽見、所看見、親眼看過、親手摸過的。",
        den: "That which we have heard, that which we have seen with our eyes, and our hands touched, concerning the Word of life" },
      { zh: "使你們的喜樂充足", en: "That Our Joy May Be Fulfilled", ref: "1:4",
        dzh: "我們將這些話寫給你們，使你們的喜樂充足。",
        den: "And we write these things to you, that our joy may be fulfilled." }
    ],
    traits: [
      { k: "strength", zh: "用三種感官作見證：聽見、看見、摸過（1:1）", en: "Testifies with three senses: heard, seen, touched (1:1)" },
      { k: "weakness", zh: "沒有署名，也沒有一般的問安", en: "No name and no usual greeting" }
    ],
    lesson: {
      zh: "這封信的開頭不是問安，而是一個見證：生命之道不是理論，是他們「聽見、看見、親眼看過、親手摸過」的（1:1）。「小子們」（teknia）是他一再使用的稱呼，帶著老人對年輕人的疼愛（2:1、12、28；3:7）。他寫信的原因，在信中說了三次：使喜樂充足（1:4）；使你們不犯罪（2:1）；使你們知道自己有永生（5:13）。",
      en: "The letter opens not with a greeting but with testimony: the Word of life is not theory but what they “heard, saw with our eyes, and our hands touched” (1:1). “Little children” (teknia) is his repeated address, with an old man’s affection (2:1, 12, 28; 3:7). He gives the reasons for writing three times: that joy may be fulfilled (1:4); that you may not sin (2:1); that you may know you have eternal life (5:13)."
    },
    quote: { ref: "1:1",
      zh: "所聽見、所看見、親眼看過、親手摸過的",
      en: "that which we have heard, that which we have seen with our eyes" },
    keyVerses: ["1:1", "1:2", "1:3", "1:4", "2:1", "2:12", "2:28", "3:18", "5:13", "5:21"],
    intro: {
      zh: "「論到從起初原有的生命之道，就是我們所聽見、所看見、親眼看過、親手摸過的。」（1:1）開頭的語氣呼應約翰福音的序言。約翰一書的作者，傳統認為是使徒約翰；信中沒有署名，也有學者主張出自「約翰團體」的長老。「我們」是作者與其他見證人，還是作者自稱，也有不同讀法。",
      en: "“That which was from the beginning, that which we have heard, that which we have seen with our eyes, that which we saw, and our hands touched, concerning the Word of life” (1:1). The opening echoes the prologue of John’s Gospel. Tradition holds the apostle John wrote it; it names no author, and some scholars propose an elder of a “Johannine community.” “We” as the author with other witnesses or the author alone is read differently."
    },
    tip: {
      zh: "作者是使徒約翰（傳統），或「約翰團體」的長老，信中沒有署名；「我們」是作者與其他見證人，還是作者自稱，也有不同讀法。",
      en: "Whether the author is the apostle John (tradition) or an elder of a “Johannine community,” the letter does not name; whether “we” is the author with other witnesses or himself alone is also read differently."
    },
    related: ["god_is_light", "children_of_god", "god_is_love", "that_you_may_know"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "god_is_light", book: "1john", no: 2, kind: "other", type: "vision", rarity: 5,
    zh: "神就是光", en: "God Is Light",
    tag: { zh: "我們若認自己的罪，神是信實的，是公義的", en: "If We Confess Our Sins, He Is Faithful and Righteous" },
    role: { zh: "光中的相交與認罪（1:5–2:2）", en: "Fellowship in the light and confession (1:5–2:2)" },
    ch: [1, 2],
    passages: ["1:5-10", "2:1-2"],
    moves: [
      { zh: "神就是光", en: "God Is Light", ref: "1:5",
        dzh: "神就是光，在他毫無黑暗。這是我們從主所聽見、又報給你們的信息。",
        den: "This is the message which we have heard from him and announce to you, that God is light, and in him is no darkness at all." },
      { zh: "我們若認自己的罪", en: "If We Confess Our Sins", ref: "1:9",
        dzh: "我們若認自己的罪，神是信實的，是公義的，必要赦免我們的罪，洗淨我們一切的不義。",
        den: "If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness." }
    ],
    traits: [
      { k: "strength", zh: "「他兒子耶穌的血也洗淨我們一切的罪」（1:7）", en: "“The blood of Jesus Christ, his Son, cleanses us from all sin” (1:7)" },
      { k: "weakness", zh: "「我們若說自己無罪，便是自欺」（1:8）", en: "“If we say that we have no sin, we deceive ourselves” (1:8)" }
    ],
    lesson: {
      zh: "「神就是光，在他毫無黑暗」（1:5）是信息的核心。接著是三個「我們若說……」（1:6、8、10）：說與神相交卻行在黑暗裡，是說謊；說自己無罪，是自欺；說自己沒有犯過罪，是以神為說謊的。每一個假的宣稱，都有一個真的回答：行在光明中，就彼此相交，耶穌的血洗淨一切的罪（1:7）；認自己的罪，神必赦免（1:9）。然後 2:1-2：若有人犯罪，在父那裡有一位中保，就是義者耶穌基督。",
      en: "“God is light, and in him is no darkness at all” (1:5) is the core message. Then three “if we say” (1:6, 8, 10): saying we have fellowship while walking in darkness is lying; saying we have no sin is self-deception; saying we haven’t sinned makes God a liar. Each false claim has a true answer: walk in the light and we have fellowship and the blood of Jesus cleanses from all sin (1:7); confess our sins and he forgives (1:9). Then 2:1–2: if anyone sins, we have an advocate with the Father, Jesus Christ the righteous."
    },
    quote: { ref: "1:9",
      zh: "我們若認自己的罪，神是信實的，是公義的，必要赦免我們的罪",
      en: "If we confess our sins, he is faithful and righteous to forgive us the sins" },
    keyVerses: ["1:5", "1:6", "1:7", "1:8", "1:9", "1:10", "2:1", "2:2"],
    intro: {
      zh: "「神就是光，在他毫無黑暗。這是我們從主所聽見、又報給你們的信息。」（1:5）2:1 的「中保」（parakletos）也譯為「辯護者」「幫助者」，與約翰福音 14:16 稱聖靈的是同一個字。2:2 的「挽回祭」（hilasmos）的意思（平息神的忿怒、除去罪），各傳統有不同強調。「為普天下人的罪」的範圍，見提摩太前書 2:4 的說明。",
      en: "“This is the message which we have heard from him and announce to you, that God is light, and in him is no darkness at all” (1:5). “Advocate” (parakletos, 2:1) is also “helper” or “counselor,” the same word used of the Spirit in John 14:16. “Atoning sacrifice” (hilasmos, 2:2) as appeasing wrath or removing sin traditions emphasize differently. The extent of “the whole world” see the note at 1 Timothy 2:4."
    },
    tip: {
      zh: "2:1 的「中保」（parakletos）也譯為「辯護者」「幫助者」，與約翰福音 14:16 稱聖靈的同一個字；2:2「挽回祭」的意思，各傳統有不同強調；「為普天下人的罪」的範圍見提摩太前書 2:4。",
      en: "“Advocate” (parakletos, 2:1) is also “helper,” the word used of the Spirit in John 14:16; “atoning sacrifice” (2:2) traditions emphasize differently; the extent of “the whole world” see 1 Timothy 2:4."
    },
    related: ["john_to_little_children", "walk_as_he_walked", "god_is_love", "children_of_god"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "walk_as_he_walked", book: "1john", no: 3, kind: "other", type: "wisdom", rarity: 3,
    zh: "照主所行的去行", en: "Walk Just Like He Walked",
    tag: { zh: "我們若遵守他的誡命，就曉得是認識他", en: "This Is How We Know That We Know Him" },
    role: { zh: "認識他的檢驗（2:3-11）", en: "Tests of knowing him (2:3–11)" },
    ch: [2],
    passages: ["2:3-11"],
    moves: [
      { zh: "遵守他的誡命", en: "Keeping His Commandments", ref: "2:3",
        dzh: "我們若遵守他的誡命，就曉得是認識他。",
        den: "This is how we know that we know him: if we keep his commandments." },
      { zh: "愛弟兄的，住在光明中", en: "He Who Loves His Brother Remains in the Light", ref: "2:10",
        dzh: "愛弟兄的，就是住在光明中，在他並沒有絆跌的緣由。",
        den: "He who loves his brother remains in the light, and there is no occasion for stumbling in him." }
    ],
    traits: [
      { k: "strength", zh: "「黑暗漸漸過去，真光已經照耀」（2:8）", en: "“The darkness is passing away, and the true light already shines” (2:8)" },
      { k: "weakness", zh: "「恨他的弟兄，他到如今還是在黑暗裡」（2:9）", en: "“He who says he is in the light and hates his brother is in the darkness” (2:9)" }
    ],
    lesson: {
      zh: "「我認識他」是一個常見的宣稱，約翰給了檢驗：「我們若遵守他的誡命，就曉得是認識他」（2:3）；說「我住在主裡面」的，就該「照主所行的去行」（2:6）。具體的檢驗是愛：說自己在光明中卻恨弟兄的，仍在黑暗裡；愛弟兄的，住在光明中（2:9-10）。這命令是舊的（從起初就聽見的），也是新的（黑暗過去，真光已照耀，2:7-8）。",
      en: "“I know him” is a common claim, and John gives the test: “this is how we know that we know him: if we keep his commandments” (2:3); one who says he remains in him ought “to walk just like he walked” (2:6). The concrete test is love: one who says he is in the light and hates his brother is still in darkness; one who loves his brother remains in the light (2:9–10). The commandment is old (heard from the beginning) and new (darkness passing, the true light shining, 2:7–8)."
    },
    quote: { ref: "2:6",
      zh: "人若說他住在主裡面，就該自己照主所行的去行",
      en: "he who says he remains in him ought himself also to walk just like he walked" },
    keyVerses: ["2:3", "2:4", "2:5", "2:6", "2:7", "2:8", "2:9", "2:10", "2:11"],
    intro: {
      zh: "「我們若遵守他的誡命，就曉得是認識他。」（2:3）2:7-8 說這既是「舊命令」，也是「新命令」，指愛的命令（參約翰福音 13:34）。「弟兄」在約翰書信中指信徒，還是所有的人，學者有不同看法。",
      en: "“This is how we know that we know him: if we keep his commandments” (2:3). 2:7–8 says this is both “an old commandment” and “a new commandment,” meaning the commandment to love (compare John 13:34). Whether “brother” in the Johannine letters means fellow believers or everyone scholars see differently."
    },
    tip: {
      zh: "「舊命令」「新命令」（2:7-8）指愛的命令（參約翰福音 13:34）；「弟兄」在約翰書信中指信徒，還是所有的人，學者有不同看法。",
      en: "“Old” and “new commandment” (2:7–8) refer to the command to love (compare John 13:34); whether “brother” in the Johannine letters means fellow believers or everyone scholars see differently."
    },
    related: ["god_is_light", "love_not_the_world", "love_in_deed_and_truth", "john_to_little_children"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "love_not_the_world", book: "1john", no: 4, kind: "other", type: "scheme", rarity: 4,
    zh: "不要愛世界", en: "Do Not Love the World",
    tag: { zh: "惟獨遵行神旨意的，是永遠常存", en: "He Who Does God’s Will Remains Forever" },
    role: { zh: "小子、父老、少年人（2:12-17）", en: "Children, fathers, young men (2:12–17)" },
    ch: [2],
    passages: ["2:12-17"],
    moves: [
      { zh: "不要愛世界", en: "Don’t Love the World", ref: "2:15",
        dzh: "不要愛世界和世界上的事。人若愛世界，愛父的心就不在他裡面了。",
        den: "Don’t love the world or the things that are in the world. If anyone loves the world, the Father’s love isn’t in him." },
      { zh: "情慾與驕傲", en: "Lust of the Flesh, Lust of the Eyes, Pride of Life", ref: "2:16",
        dzh: "因為，凡世界上的事，就像肉體的情慾、眼目的情慾，並今生的驕傲，都不是從父來的，乃是從世界來的。",
        den: "For all that is in the world, the lust of the flesh, the lust of the eyes, and the pride of life, isn’t the Father’s, but is the world’s." }
    ],
    traits: [
      { k: "strength", zh: "「你們勝了那惡者」（2:13）", en: "“You have overcome the evil one” (2:13)" },
      { k: "weakness", zh: "愛世界，「愛父的心就不在他裡面了」（2:15）", en: "Loving the world: “the Father’s love isn’t in him” (2:15)" }
    ],
    lesson: {
      zh: "約翰先對三種人說話：小子們（罪得赦免）、父老（認識那從起初原有的）、少年人（勝了那惡者，神的道常存在你們裡面）（2:12-14）。然後是一個轉折：「不要愛世界和世界上的事」（2:15）。他把「世界上的事」分成三樣：肉體的情慾、眼目的情慾、今生的驕傲（2:16）。這世界與其上的情慾都要過去，惟獨遵行神旨意的是永遠常存（2:17）。",
      en: "John first speaks to three groups: little children (sins forgiven), fathers (know him who is from the beginning), young men (overcome the evil one, the word of God remains in them) (2:12–14). Then a turn: “Don’t love the world or the things that are in the world” (2:15). He divides “what is in the world” into three: lust of the flesh, lust of the eyes, pride of life (2:16). The world is passing away with its lusts, but he who does God’s will remains forever (2:17)."
    },
    quote: { ref: "2:17",
      zh: "惟獨遵行神旨意的，是永遠常存",
      en: "he who does God’s will remains forever" },
    keyVerses: ["2:12", "2:13", "2:14", "2:15", "2:16", "2:17"],
    intro: {
      zh: "「小子們哪，我寫信給你們，因為你們的罪藉著主名得了赦免。」（2:12）2:13-14 兩次對三種人說話（「我寫信給你們」「我曾寫信給你們」），原因有不同讀法。「世界」（kosmos）在約翰的用法有兩面：被神所愛的世人（約翰福音 3:16），與敵對神的世界秩序（這裡）。",
      en: "“I write to you, little children, because your sins are forgiven you for his name’s sake” (2:12). 2:13–14 twice addresses three groups (“I write” and “I have written”), with the reason read differently. “World” (kosmos) in John has two senses: the people God loves (John 3:16) and the world order opposed to God (here)."
    },
    tip: {
      zh: "「世界」（kosmos）在約翰的用法有兩面：被神所愛的世人（約翰福音 3:16），與敵對神的世界秩序（這裡）；「不要愛世界」不是說不要愛世人或創造。",
      en: "“World” (kosmos) in John has two senses: the people God loves (John 3:16) and the world order opposed to God (here); “do not love the world” does not mean do not love people or creation."
    },
    related: ["walk_as_he_walked", "antichrists_and_anointing", "overcome_the_world", "children_of_god"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "antichrists_and_anointing", book: "1john", no: 5, kind: "other", type: "beast", rarity: 4,
    zh: "敵基督的與恩膏", en: "Antichrists and the Anointing",
    tag: { zh: "他們從我們中間出去，卻不是屬我們的", en: "They Went Out from Us, but They Didn’t Belong to Us" },
    role: { zh: "分裂與真理（2:18-29）", en: "The split and the truth (2:18–29)" },
    ch: [2],
    passages: ["2:18-29"],
    moves: [
      { zh: "好些敵基督的出來了", en: "Many Antichrists Have Arisen", ref: "2:18",
        dzh: "小子們哪，如今是末時了。你們曾聽見說，那敵基督的要來；現在已經有好些敵基督的出來了，",
        den: "Little children, these are the end times, and as you heard that the Antichrist is coming, even now many antichrists have arisen." },
      { zh: "從那聖者受了恩膏", en: "An Anointing from the Holy One", ref: "2:20",
        dzh: "你們從那聖者受了恩膏，並且知道這一切的事。",
        den: "You have an anointing from the Holy One, and you all have knowledge." }
    ],
    traits: [
      { k: "strength", zh: "「你們從主所受的恩膏常存在你們心裡」（2:27）", en: "“The anointing which you received from him remains in you” (2:27)" },
      { k: "weakness", zh: "「他們從我們中間出去，卻不是屬我們的」（2:19）", en: "“They went out from us, but they didn’t belong to us” (2:19)" }
    ],
    lesson: {
      zh: "約翰的語氣沒有激動：如今是末時，你們聽過「敵基督的」要來，現在已經有好些出來了（2:18）。他們的記號是：從信徒中間出去（2:19），並且否認耶穌是基督、否認父與子（2:22-23）。對信徒的勸勉：把從起初所聽見的，常存在心裡，就必住在子裡面，也住在父裡面（2:24）；從主所受的恩膏常存在你們心裡（2:27）。他的總結：「你們要住在主裡面」（2:28）。",
      en: "John’s tone is not excited: it is the last hour; you heard that the Antichrist is coming, and now many antichrists have arisen (2:18). Their marks: they went out from the believers (2:19) and deny that Jesus is the Christ, deny the Father and the Son (2:22–23). His exhortation: let what you heard from the beginning remain in you, and you will remain in the Son and the Father (2:24); the anointing you received from him remains in you (2:27). His summary: “remain in him” (2:28)."
    },
    quote: { ref: "2:22",
      zh: "誰是說謊話的呢？不是那不認耶穌為基督的嗎",
      en: "Who is the liar but he who denies that Jesus is the Christ?" },
    keyVerses: ["2:18", "2:19", "2:20", "2:21", "2:22", "2:23", "2:24", "2:26", "2:27", "2:28"],
    intro: {
      zh: "「小子們哪，如今是末時了。」（2:18）「敵基督」（antichristos）一詞在新約只出現在約翰書信（約壹 2:18、22；4:3；約貳 7）。約翰說的是那些否認耶穌是基督、離開教會的人，這與啟示錄、但以理書中的末世人物的關係，各傳統有不同看法。2:20、27 的「恩膏」指聖靈，或所領受的道，有不同讀法。",
      en: "“Little children, these are the end times” (2:18). “Antichrist” (antichristos) appears in the New Testament only in the Johannine letters (1 John 2:18, 22; 4:3; 2 John 7). John speaks of those who deny Jesus is the Christ and left the church; how this relates to the end-time figures of Revelation and Daniel traditions see differently. The “anointing” (2:20, 27) as the Holy Spirit or the word received is read differently."
    },
    tip: {
      zh: "「敵基督」一詞在新約只出現在約翰書信，指那些否認耶穌是基督、離開教會的人，與啟示錄、但以理書中末世人物的關係，各傳統有不同看法；「恩膏」指聖靈，或所領受的道，有不同讀法。",
      en: "“Antichrist” appears only in the Johannine letters, of those who deny Jesus is the Christ and left the church, and its relation to the end-time figures of Revelation and Daniel traditions see differently; the “anointing” as the Holy Spirit or the word received is read differently."
    },
    related: ["love_not_the_world", "test_the_spirits", "children_of_god", "overcome_the_world"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "children_of_god", book: "1john", no: 6, kind: "other", type: "love", rarity: 5,
    zh: "得稱為神的兒女", en: "Children of God",
    tag: { zh: "主若顯現，我們必要像他", en: "When He Is Revealed, We Will Be Like Him" },
    role: { zh: "父的慈愛與兒女的記號（3:1-10）", en: "The Father’s love and the children’s marks (3:1–10)" },
    ch: [3],
    passages: ["3:1-10"],
    moves: [
      { zh: "何等的慈愛", en: "How Great a Love", ref: "3:1",
        dzh: "你看父賜給我們是何等的慈愛，使我們得稱為神的兒女；我們也真是他的兒女。",
        den: "See how great a love the Father has given to us, that we should be called children of God! And we are." },
      { zh: "必要像他", en: "We Will Be Like Him", ref: "3:2",
        dzh: "親愛的弟兄啊，我們現在是神的兒女，將來如何，還未顯明；但我們知道，主若顯現，我們必要像他",
        den: "Beloved, now we are children of God, and it is not yet revealed what we will be. But we know that, when he is revealed, we will be like him;" }
    ],
    traits: [
      { k: "strength", zh: "「凡向他有這指望的，就潔淨自己，像他潔淨一樣」（3:3）", en: "“Everyone who has this hope set on him purifies himself, even as he is pure” (3:3)" },
      { k: "weakness", zh: "「世人所以不認識我們，是因未曾認識他」（3:1）", en: "“The world doesn’t know us, because it didn’t know him” (3:1)" }
    ],
    lesson: {
      zh: "約翰先說身份：「你看父賜給我們是何等的慈愛，使我們得稱為神的兒女；我們也真是他的兒女」（3:1）。現在已經是，將來還要更多：「主若顯現，我們必要像他，因為必得見他的真體」（3:2）。這個盼望使人潔淨自己（3:3）。然後是兩種人的記號：行義的是神的兒女，犯罪的是屬魔鬼的；神的兒子顯現，是要除掉人的罪，除滅魔鬼的作為（3:5、8）；凡從神生的，就不犯罪（3:9）。",
      en: "John begins with identity: “See how great a love the Father has given to us, that we should be called children of God! And we are” (3:1). Already now, more to come: “when he is revealed, we will be like him; for we will see him just as he is” (3:2). This hope leads to self-purifying (3:3). Then the marks of two kinds of people: those who do righteousness are children of God, those who sin are of the devil; the Son of God was revealed to take away sins and destroy the works of the devil (3:5, 8); whoever is born of God doesn’t sin (3:9)."
    },
    quote: { ref: "3:1",
      zh: "你看父賜給我們是何等的慈愛，使我們得稱為神的兒女",
      en: "See how great a love the Father has given to us, that we should be called children of God" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6", "3:7", "3:8", "3:9", "3:10"],
    intro: {
      zh: "「你看父賜給我們是何等的慈愛，使我們得稱為神的兒女。」（3:1）3:6、9「凡住在他裡面的，就不犯罪」「凡從神生的，就不犯罪」，與 1:8-10「若說自己無罪，便是自欺」如何相合，各傳統有不同解釋：原文是現在式（不持續地犯罪）、指理想的境界，或指新生命的本質。",
      en: "“See how great a love the Father has given to us, that we should be called children of God” (3:1). How 3:6, 9 (“whoever remains in him doesn’t sin”; “whoever is born of God doesn’t commit sin”) fits 1:8–10 (“if we say we have no sin, we deceive ourselves”) traditions explain differently: the Greek present tense (not continuing in sin), an ideal state, or the nature of new life."
    },
    tip: {
      zh: "3:6、9「凡從神生的，就不犯罪」與 1:8-10 如何相合，各傳統有不同解釋：原文是現在式（不持續地犯罪）、指理想的境界，或指新生命的本質。",
      en: "How 3:6, 9 (“whoever is born of God doesn’t sin”) fits 1:8–10 traditions explain differently: the Greek present tense (not continuing in sin), an ideal state, or the nature of new life."
    },
    related: ["john_to_little_children", "god_is_light", "love_in_deed_and_truth", "god_is_love"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "love_in_deed_and_truth", book: "1john", no: 7, kind: "other", type: "love", rarity: 5,
    zh: "在行為和誠實上相愛", en: "Love in Deed and Truth",
    tag: { zh: "主為我們捨命，我們也當為弟兄捨命", en: "He Laid Down His Life for Us; We Ought to Lay Down Ours" },
    role: { zh: "彼此相愛（3:11-24）", en: "Loving one another (3:11–24)" },
    ch: [3],
    passages: ["3:11-24"],
    moves: [
      { zh: "為弟兄捨命", en: "Lay Down Our Lives", ref: "3:16",
        dzh: "主為我們捨命，我們從此就知道何為愛；我們也當為弟兄捨命。",
        den: "By this we know love, because he laid down his life for us. And we ought to lay down our lives for the brothers." },
      { zh: "在行為和誠實上", en: "In Deed and Truth", ref: "3:18",
        dzh: "小子們哪，我們相愛，不要只在言語和舌頭上，總要在行為和誠實上。",
        den: "My little children, let’s not love in word only, or with the tongue only, but in deed and truth." }
    ],
    traits: [
      { k: "strength", zh: "「神比我們的心大，一切事沒有不知道的」（3:20）", en: "“God is greater than our heart, and knows all things” (3:20)" },
      { k: "weakness", zh: "「不可像該隱」（3:12）", en: "“Unlike Cain” (3:12)" }
    ],
    lesson: {
      zh: "這段從該隱說起：他殺了兄弟，因為自己的行為是惡的（3:12）；凡恨弟兄的就是殺人的（3:15）。與此對照的是基督：「主為我們捨命，我們從此就知道何為愛」（3:16）。愛的標準是具體的：看見弟兄窮乏，卻塞住憐恤的心，愛神的心怎能存在他裡面呢？（3:17）所以：「我們相愛，不要只在言語和舌頭上，總要在行為和誠實上」（3:18）。如果心責備我們，「神比我們的心大」（3:20）。",
      en: "This section begins with Cain: he killed his brother because his own deeds were evil (3:12); whoever hates his brother is a murderer (3:15). In contrast is Christ: “By this we know love, because he laid down his life for us” (3:16). The standard of love is concrete: if someone sees a brother in need and closes his heart, how does God’s love remain in him? (3:17). So: “let’s not love in word only, or with the tongue only, but in deed and truth” (3:18). If our heart condemns us, “God is greater than our heart” (3:20)."
    },
    quote: { ref: "3:18",
      zh: "我們相愛，不要只在言語和舌頭上，總要在行為和誠實上",
      en: "let’s not love in word only, or with the tongue only, but in deed and truth" },
    keyVerses: ["3:11", "3:12", "3:14", "3:15", "3:16", "3:17", "3:18", "3:20", "3:23", "3:24"],
    intro: {
      zh: "「我們應當彼此相愛。這就是你們從起初所聽見的命令。」（3:11）3:19-20「我們的心若責備我們，神比我們的心大」的意思（良心的責備是否準確、神的赦免大過良心），有不同讀法。3:16「為弟兄捨命」的「弟兄」指信徒，或一切人，也有不同看法。3:23 把神的命令總結為兩件：信他兒子耶穌基督的名，並彼此相愛。",
      en: "“For this is the message which you heard from the beginning, that we should love one another” (3:11). What 3:19–20, “if our heart condemns us, God is greater than our heart,” means (whether the conscience’s condemnation is accurate, or God’s forgiveness exceeds it) is read differently. “Brothers” in 3:16 as believers or everyone is also read differently. 3:23 sums God’s commandment as two things: believe in the name of his Son Jesus Christ and love one another."
    },
    tip: {
      zh: "3:19-20「我們的心若責備我們，神比我們的心大」的意思（良心的責備是否準確、神的赦免大過良心），有不同讀法；3:16「為弟兄捨命」的「弟兄」指信徒，或一切人，也有不同看法。",
      en: "What “if our heart condemns us, God is greater than our heart” (3:19–20) means (accuracy of the conscience’s verdict, or God’s forgiveness exceeding it) is read differently; “brothers” in 3:16 as believers or everyone is also read differently."
    },
    related: ["children_of_god", "god_is_love", "walk_as_he_walked", "test_the_spirits"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "test_the_spirits", book: "1john", no: 8, kind: "other", type: "vision", rarity: 4,
    zh: "試驗那些靈", en: "Test the Spirits",
    tag: { zh: "那在你們裡面的，比那在世界上的更大", en: "Greater Is He Who Is in You Than He Who Is in the World" },
    role: { zh: "認出神的靈（4:1-6）", en: "Recognizing the Spirit of God (4:1–6)" },
    ch: [4],
    passages: ["4:1-6"],
    moves: [
      { zh: "總要試驗那些靈", en: "Test the Spirits", ref: "4:1",
        dzh: "親愛的弟兄啊，一切的靈，你們不可都信，總要試驗那些靈是出於神的不是，因為世上有許多假先知已經出來了。",
        den: "Beloved, don’t believe every spirit, but test the spirits, whether they are of God, because many false prophets have gone out into the world." },
      { zh: "那在你們裡面的更大", en: "Greater Is He Who Is in You", ref: "4:4",
        dzh: "小子們哪，你們是屬神的，並且勝了他們；因為那在你們裡面的，比那在世界上的更大。",
        den: "You are of God, little children, and have overcome them; because greater is he who is in you than he who is in the world." }
    ],
    traits: [
      { k: "strength", zh: "試驗的標準：「認耶穌基督是成了肉身來的」（4:2）", en: "The test: “confesses that Jesus Christ has come in the flesh” (4:2)" },
      { k: "weakness", zh: "「世上有許多假先知已經出來了」（4:1）", en: "“Many false prophets have gone out into the world” (4:1)" }
    ],
    lesson: {
      zh: "不是每一個說「這是神的靈」的人都可信，所以要「試驗」（4:1）。標準是一個告白：凡靈認耶穌基督是成了肉身來的，就是出於神的（4:2）；不認耶穌，就是敵基督者的靈（4:3）。這不是叫人恐懼：「你們是屬神的，並且勝了他們；因為那在你們裡面的，比那在世界上的更大」（4:4）。另一個辨認的記號是對使徒教導的態度（4:6）。",
      en: "Not everyone who says “this is the Spirit of God” is trustworthy, so “test” (4:1). The standard is a confession: every spirit that confesses Jesus Christ has come in the flesh is of God (4:2); one that does not confess Jesus is the spirit of the Antichrist (4:3). This is not to cause fear: “You are of God, little children, and have overcome them; because greater is he who is in you than he who is in the world” (4:4). Another mark is the attitude toward the apostles’ teaching (4:6)."
    },
    quote: { ref: "4:4",
      zh: "那在你們裡面的，比那在世界上的更大",
      en: "greater is he who is in you than he who is in the world" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:5", "4:6"],
    intro: {
      zh: "「親愛的弟兄啊，一切的靈，你們不可都信，總要試驗那些靈是出於神的不是。」（4:1）4:2-3 的標準，常被讀為針對否認基督真正人性的教導（後來被稱為「幻影說」），但信中沒有給這個名稱。4:6「我們是屬神的」，「我們」指使徒，還是信徒，有不同讀法。",
      en: "“Beloved, don’t believe every spirit, but test the spirits, whether they are of God” (4:1). The standard of 4:2–3 is often read as aimed at teaching that denied Christ’s true humanity (later called docetism), though the letter gives no such name. “We are of God” (4:6) as the apostles or the believers is read differently."
    },
    tip: {
      zh: "4:2-3 的標準，常被讀為針對否認基督真正人性的教導（後來稱為幻影說），信中沒有給這個名稱；4:6「我們是屬神的」指使徒，還是信徒，有不同讀法。",
      en: "The standard of 4:2–3 is often read as aimed at teaching denying Christ’s true humanity (later docetism), though the letter does not name it; “we are of God” (4:6) as the apostles or the believers is read differently."
    },
    related: ["antichrists_and_anointing", "overcome_the_world", "god_is_love", "that_you_may_know"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "god_is_love", book: "1john", no: 9, kind: "other", type: "love", rarity: 5,
    zh: "神就是愛", en: "God Is Love",
    tag: { zh: "愛既完全，就把懼怕除去", en: "Perfect Love Casts Out Fear" },
    role: { zh: "愛的源頭（4:7-21）", en: "The source of love (4:7–21)" },
    ch: [4],
    passages: ["4:7-21"],
    moves: [
      { zh: "神就是愛", en: "God Is Love", ref: "4:8",
        dzh: "沒有愛心的，就不認識神，因為神就是愛。",
        den: "He who doesn’t love doesn’t know God, for God is love." },
      { zh: "愛既完全，就把懼怕除去", en: "Perfect Love Casts Out Fear", ref: "4:18",
        dzh: "愛裡沒有懼怕；愛既完全，就把懼怕除去。因為懼怕裡含著刑罰，懼怕的人在愛裡未得完全。",
        den: "There is no fear in love; but perfect love casts out fear, because fear has punishment. He who fears is not made perfect in love." }
    ],
    traits: [
      { k: "strength", zh: "「從來沒有人見過神，我們若彼此相愛，神就住在我們裡面」（4:12）", en: "“No one has seen God at any time. If we love one another, God remains in us” (4:12)" },
      { k: "weakness", zh: "「不愛他所看見的弟兄，就不能愛沒有看見的神」（4:20）", en: "“He who doesn’t love his brother whom he has seen, how can he love God whom he has not seen?” (4:20)" }
    ],
    lesson: {
      zh: "「愛是從神來的」，所以有愛心的，都是由神而生，並且認識神（4:7）；「神就是愛」（4:8）。這愛是怎樣顯明的：「不是我們愛神，乃是神愛我們，差他的兒子為我們的罪作了挽回祭，這就是愛了」（4:10）。所以愛是回應：「我們愛，因為神先愛我們」（4:19）。這愛使人可以在審判的日子坦然無懼（4:17），因為愛裡沒有懼怕（4:18）。而愛神與愛弟兄是不能分開的（4:20-21）。",
      en: "“Love is of God,” so everyone who loves has been born of God and knows God (4:7); “God is love” (4:8). How this love was shown: “not that we loved God, but that he loved us, and sent his Son as the atoning sacrifice for our sins” (4:10). So love is a response: “We love him, because he first loved us” (4:19). This love gives boldness in the day of judgment (4:17), for there is no fear in love (4:18). And loving God and loving the brother cannot be separated (4:20–21)."
    },
    quote: { ref: "4:10",
      zh: "不是我們愛神，乃是神愛我們，差他的兒子為我們的罪作了挽回祭",
      en: "not that we loved God, but that he loved us, and sent his Son as the atoning sacrifice for our sins" },
    keyVerses: ["4:7", "4:8", "4:9", "4:10", "4:11", "4:12", "4:16", "4:17", "4:18", "4:19", "4:20", "4:21"],
    intro: {
      zh: "「親愛的弟兄啊，我們應當彼此相愛，因為愛是從神來的。」（4:7）「神就是愛」（4:8、16）是在說神的本性，不是說「愛就是神」。「挽回祭」（hilasmos）見 2:2 的說明。4:12「愛他的心在我們裡面得以完全」是神的愛在我們裡面完成，或我們對神的愛，有不同讀法。",
      en: "“Beloved, let us love one another, for love is of God” (4:7). “God is love” (4:8, 16) speaks of God’s nature, not “love is God.” “Atoning sacrifice” (hilasmos) see the note at 2:2. “His love has been perfected in us” (4:12) as God’s love completed in us or our love for him is read differently."
    },
    tip: {
      zh: "「神就是愛」（4:8、16）是在說神的本性，不是說「愛就是神」；4:12「愛他的心在我們裡面得以完全」是神的愛在我們裡面完成，或我們對神的愛，有不同讀法。",
      en: "“God is love” (4:8, 16) speaks of God’s nature, not “love is God”; “his love has been perfected in us” (4:12) as God’s love completed in us or our love for him is read differently."
    },
    related: ["love_in_deed_and_truth", "god_is_light", "children_of_god", "john_to_little_children"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "overcome_the_world", book: "1john", no: 10, kind: "other", type: "power", rarity: 4,
    zh: "勝過世界的，就是我們的信心", en: "The Faith That Overcomes the World",
    tag: { zh: "人有了神的兒子就有生命", en: "He Who Has the Son Has the Life" },
    role: { zh: "信、愛、勝利（5:1-12）", en: "Faith, love and victory (5:1–12)" },
    ch: [5],
    passages: ["5:1-12"],
    moves: [
      { zh: "我們的信心得勝", en: "Our Faith, the Victory", ref: "5:4",
        dzh: "因為凡從神生的，就勝過世界；使我們勝了世界的，就是我們的信心。",
        den: "For whatever is born of God overcomes the world. This is the victory that has overcome the world: your faith." },
      { zh: "有了神的兒子就有生命", en: "Having the Son Is Having Life", ref: "5:12",
        dzh: "人有了神的兒子就有生命，沒有神的兒子就沒有生命。",
        den: "He who has the Son has the life. He who doesn’t have God’s Son doesn’t have the life." }
    ],
    traits: [
      { k: "strength", zh: "「他的誡命不是難守的」（5:3）", en: "“His commandments are not grievous” (5:3)" },
      { k: "identity", zh: "「這藉著水和血而來的，就是耶穌基督」（5:6）", en: "“This is he who came by water and blood, Jesus Christ” (5:6)" }
    ],
    lesson: {
      zh: "三樣東西被連在一起：信耶穌是基督（5:1）、愛神與愛神的兒女（5:1-2）、遵守誡命（5:2-3）。遵守誡命不是重擔（5:3）。得勝的是信心：「使我們勝了世界的，就是我們的信心」，也就是相信耶穌是神的兒子（5:4-5）。見證有三：聖靈、水、血（5:6-8）；神的見證是：他賜給我們永生，這永生在他兒子裡面（5:11）。「人有了神的兒子就有生命」（5:12）。",
      en: "Three things are tied together: believing Jesus is the Christ (5:1), loving God and God’s children (5:1–2), keeping commandments (5:2–3). Keeping commandments is not a burden (5:3). The victory is faith: “the victory that has overcome the world: your faith,” that is, believing Jesus is the Son of God (5:4–5). The testimony is threefold: the Spirit, the water, the blood (5:6–8); God’s testimony is that he gave us eternal life, and this life is in his Son (5:11). “He who has the Son has the life” (5:12)."
    },
    quote: { ref: "5:4",
      zh: "使我們勝了世界的，就是我們的信心",
      en: "This is the victory that has overcome the world: your faith" },
    keyVerses: ["5:1", "5:2", "5:3", "5:4", "5:5", "5:6", "5:8", "5:9", "5:10", "5:11", "5:12"],
    intro: {
      zh: "「凡信耶穌是基督的，都是從神而生。」（5:1）5:6「藉著水和血」指耶穌的受洗與死、他的來臨與死，或聖禮（洗禮與聖餐），各讀法不同。古抄本在 5:7-8 另有後來加上的「天上有三位作見證」一段，不在最早的希臘文抄本中，和合本與 WEB 都沒有。",
      en: "“Whoever believes that Jesus is the Christ has been born of God” (5:1). “Water and blood” (5:6) as Jesus’s baptism and death, his coming and death, or the sacraments (baptism and the Lord’s Supper) is read differently. Some later manuscripts have an added passage at 5:7–8 about “three that bear witness in heaven,” not in the earliest Greek manuscripts and not in the 和合本 or WEB."
    },
    tip: {
      zh: "5:6「藉著水和血」指耶穌的受洗與死，或他的出生與死，或聖禮，各讀法不同；古抄本在 5:7-8 另有後來加上的一段（所謂「約翰逗號」），不在最早的希臘文抄本中，和合本與 WEB 都沒有。",
      en: "“Water and blood” (5:6) as Jesus’s baptism and death, birth and death, or sacraments is read differently; some later manuscripts add a passage at 5:7–8 (the so-called Johannine Comma), not in the earliest Greek manuscripts and not in the 和合本 or WEB."
    },
    related: ["test_the_spirits", "antichrists_and_anointing", "that_you_may_know", "love_not_the_world"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "that_you_may_know", book: "1john", no: 11, kind: "other", type: "heaven", rarity: 4,
    zh: "要叫你們知道自己有永生", en: "That You May Know",
    tag: { zh: "小子們哪，你們要自守，遠避偶像", en: "Little Children, Keep Yourselves from Idols" },
    role: { zh: "寫信的目的與結尾（5:13-21）", en: "The purpose and ending of the letter (5:13–21)" },
    ch: [5],
    passages: ["5:13-21"],
    moves: [
      { zh: "照他的旨意求", en: "Ask According to His Will", ref: "5:14",
        dzh: "我們若照他的旨意求甚麼，他就聽我們，這是我們向他所存坦然無懼的心。",
        den: "This is the boldness which we have toward him, that, if we ask anything according to his will, he listens to us." },
      { zh: "遠避偶像", en: "Keep Yourselves from Idols", ref: "5:21",
        dzh: "小子們哪，你們要自守，遠避偶像！",
        den: "Little children, keep yourselves from idols." }
    ],
    traits: [
      { k: "strength", zh: "三個「我們知道」（5:18、19、20）", en: "Three “we know” (5:18, 19, 20)" },
      { k: "weakness", zh: "「有至於死的罪」，是新約最難解的句子之一（5:16）", en: "“A sin leading to death,” one of the hardest sentences in the New Testament (5:16)" }
    ],
    lesson: {
      zh: "寫信的目的在這裡說明：「我將這些話寫給你們信奉神兒子之名的人，要叫你們知道自己有永生」（5:13）。這是確據，不是揣測。確據帶來的是向神的坦然：照他的旨意求，他就聽（5:14-15）；又有三個「我們知道」：從神生的必不犯罪（5:18）、我們是屬神的，全世界都臥在那惡者手下（5:19）、神的兒子已經來到，使我們認識那位真實的（5:20）。信以一句短短的勸勉作結：「小子們哪，你們要自守，遠避偶像！」（5:21）",
      en: "The purpose of the letter is stated here: “These things I have written to you who believe in the name of the Son of God, that you may know that you have eternal life” (5:13). This is assurance, not guesswork. Assurance brings boldness before God: ask according to his will and he listens (5:14–15); and three “we know”: whoever is born of God doesn’t sin (5:18), we are of God while the whole world lies in the evil one’s power (5:19), the Son of God has come and given understanding to know him who is true (5:20). The letter ends with one short exhortation: “Little children, keep yourselves from idols” (5:21)."
    },
    quote: { ref: "5:13",
      zh: "要叫你們知道自己有永生",
      en: "that you may know that you have eternal life" },
    keyVerses: ["5:13", "5:14", "5:15", "5:16", "5:17", "5:18", "5:19", "5:20", "5:21"],
    intro: {
      zh: "「我將這些話寫給你們信奉神兒子之名的人，要叫你們知道自己有永生。」（5:13）5:16「有至於死的罪，我不說當為這罪祈求」是新約最難解的句子之一：有人讀為叛教、拒絕基督，有人讀為特定的重罪，也有人讀為信徒的肉體之死；約翰沒有說明。5:18 的「凡從神生的，必不犯罪」與 3:9 一樣，見該處的說明。",
      en: "“These things I have written to you who believe in the name of the Son of God, that you may know that you have eternal life” (5:13). 5:16, “There is a sin leading to death. I don’t say that he should make a request for this,” is one of the hardest sentences in the New Testament: read as apostasy or rejection of Christ, as a particular grave sin, or as a believer’s physical death; John does not explain. 5:18 (“whoever is born of God doesn’t sin”) is like 3:9; see the note there."
    },
    tip: {
      zh: "5:16「至於死的罪」是新約最難解的句子之一：有人讀為叛教、拒絕基督，有人讀為特定的重罪，也有人讀為信徒的肉體之死，約翰沒有說明；5:18 的「凡從神生的，必不犯罪」與 3:9 一樣，見該處的說明。",
      en: "“A sin leading to death” (5:16) is one of the hardest sentences in the New Testament: apostasy or rejection of Christ, a particular grave sin, or a believer’s physical death, which John does not explain; 5:18 (“whoever is born of God doesn’t sin”) is like 3:9, see the note there."
    },
    related: ["john_to_little_children", "overcome_the_world", "god_is_love", "test_the_spirits"]
  }

);
