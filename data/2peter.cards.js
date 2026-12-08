// 聖經人物卡 · 彼得後書 (2 Peter) — book info + cards.
// Verse text comes from data/2peter.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/2peter.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Matt 17; Mark 9; Luke 9; Gen 6-7, 19; Num 22-24; Ps 90:4; Jude 4-18; Isa 65:17; Rev 21; 1 Pet 1) appear in prose only.
// Flagged rather than decided: authorship, "partakers of the divine nature" (1:4), "calling and election sure" (1:10),
// "private interpretation" (1:20), Tartarus (2:4), the relation with Jude, "will be burned up / found" (3:10),
// "all should come to repentance" (3:9), and the "hard to understand" things in Paul (3:15-16).

window.BOOKS.push({
  id: "2peter",
  zh: "彼得後書", en: "2 Peter", abbr: { zh: "彼後", en: "2 Pet" },
  order: 61, section: { zh: "書信", en: "Epistles" },
  chapters: 3,
  fan: ["partakers_of_divine_nature", "the_lord_is_patient", "eyewitnesses_of_majesty"],
  summary: {
    zh: "彼得後書是一封告別的信：彼得知道自己「脫離這帳棚的時候快到了」（1:14），要在離世以前把重要的事提醒他們。三個主題：一、神已將一切關乎生命和虔敬的事賜給我們，使我們「與神的性情有分」，所以要殷勤加上德行、知識、節制、忍耐、虔敬、愛弟兄、愛眾人（1:3-11），他所傳的是他親眼見過的威榮，不是捏造的虛言（1:16-21）；二、要提防假師傅，他們否認主、貪財、行淫（第 2 章）；三、有人譏誚「主要降臨的應許在哪裡呢」，彼得說：主不是耽延，乃是寬容，不願有一人沉淪（3:9）；所以要在恩典和知識上有長進（3:18）。",
    en: "2 Peter is a farewell letter: Peter knows “the putting off of my tent comes swiftly” (1:14) and wants to remind them of what matters before he leaves. Three themes: first, God has given us all things pertaining to life and godliness so that we “become partakers of the divine nature,” so add diligently virtue, knowledge, self-control, perseverance, godliness, brotherly affection and love (1:3–11), and what he preached he saw with his own eyes in the majesty, not cunningly devised fables (1:16–21); second, beware of false teachers who deny the Master, are greedy and immoral (ch 2); third, some mock “Where is the promise of his coming?” and Peter says: the Lord is not slow but patient, not wishing that any should perish (3:9); so grow in grace and knowledge (3:18)."
  },
  outline: [
    { zh: "與神的性情有分；加上德行；親眼見過他的威榮；預言如同燈照", en: "Partakers of the divine nature; adding virtue; eyewitnesses of his majesty; prophecy like a lamp" },
    { zh: "假師傅；挪亞與羅得；巴蘭的路；無水的井", en: "False teachers; Noah and Lot; the way of Balaam; wells without water" },
    { zh: "好譏誚的人；主不是耽延；新天新地；在恩典上有長進", en: "Mockers; the Lord is not slow; new heavens and a new earth; grow in grace" }
  ],
  notes: {
    zh: "小提示：彼得後書是新約中作者最有爭議的書信：它的文體與彼得前書不同，被教會接納為正典的過程也較晚。傳統認為是使徒彼得所寫，也有許多學者認為是以他的名所寫（可能是彼得的門徒，在他死後）。這裡按經文自稱的作者呈現（1:1，彼得稱這是第二封信，3:1）。2:1–3:3 與猶大書有許多相同的內容，兩者的關係（誰引用誰，或共用資料），學者有不同看法。",
    en: "Good to know: 2 Peter is the New Testament letter whose authorship is most disputed: its style differs from 1 Peter and its acceptance into the canon came later. Tradition holds the apostle Peter wrote it; many scholars think it was written in his name (perhaps by a disciple after his death). This follows the author the text names (1:1; it calls itself the second letter, 3:1). 2:1–3:3 shares much with Jude, and their relationship (who quoted whom, or shared sources) is debated."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "simon_peter_farewell", book: "2peter", no: 1, kind: "person", type: "wisdom", rarity: 6,
    zh: "快要離世的西門彼得", en: "Simon Peter’s Farewell",
    tag: { zh: "我要盡心竭力，使你們在我去世以後時常記念這些事", en: "That You May Always Remember These Things After My Departure" },
    role: { zh: "耶穌基督的僕人和使徒", en: "A servant and apostle of Jesus Christ" },
    ch: [1, 3],
    passages: ["1:1-2", "1:12-15", "3:1-2"],
    moves: [
      { zh: "脫離這帳棚的時候快到了", en: "The Putting Off of My Tent", ref: "1:14",
        dzh: "因為知道我脫離這帳棚的時候快到了，正如我們主耶穌基督所指示我的。",
        den: "Knowing that the putting off of my tent comes swiftly, even as our Lord Jesus Christ made clear to me." },
      { zh: "提醒你們，激發你們", en: "Stirring You Up by Reminding", ref: "3:1",
        dzh: "親愛的弟兄啊，我現在寫給你們的是第二封信。這兩封都是提醒你們，激發你們誠實的心，",
        den: "This is now, beloved, the second letter that I have written to you; and in both of them I stir up your sincere mind by reminding you;" }
    ],
    traits: [
      { k: "strength", zh: "「我要盡心竭力，使你們在我去世以後時常記念這些事」（1:15）", en: "“I will make every effort that you may always be able to remember these things even after my departure” (1:15)" },
      { k: "weakness", zh: "「我脫離這帳棚的時候快到了」（1:14）", en: "“The putting off of my tent comes swiftly” (1:14)" }
    ],
    lesson: {
      zh: "彼得知道自己離世的時候快到了（1:14），所以寫信的目的很單純：提醒。他說「你們雖然曉得這些事」，我卻要常常提醒（1:12）。這封信的氣氛是一位老使徒的遺言：留下最要緊的事，使他離去以後，人還能時常記念。信的內容是三個提醒：記得神已給了甚麼，記得誰是假的，記得主一定要來。",
      en: "Peter knows the time of his departure is near (1:14), so his purpose is simple: to remind. He says that though they know these things, he will keep reminding them (1:12). The atmosphere is an old apostle’s last words: leaving what matters most so that after he is gone they may still remember. Three reminders: remember what God has given, remember who is false, remember the Lord will come."
    },
    quote: { ref: "1:15",
      zh: "我要盡心竭力，使你們在我去世以後時常記念這些事",
      en: "I will make every effort that you may always be able to remember these things even after my departure" },
    keyVerses: ["1:1", "1:2", "1:12", "1:13", "1:14", "1:15", "3:1", "3:2"],
    intro: {
      zh: "「作耶穌基督僕人和使徒的西門．彼得寫信給那因我們的神和救主耶穌基督之義、與我們同得一樣寶貴信心的人。」（1:1）1:14 說主「所指示我的」，可能指約翰福音 21:18-19 的話。3:1 說這是「第二封信」，一般認為指彼得前書，但也有不同看法。彼得後書的作者是否使徒彼得，是新約中最有爭議的問題之一。",
      en: "“Simon Peter, a servant and apostle of Jesus Christ, to those who have obtained a like precious faith with us in the righteousness of our God and Savior, Jesus Christ” (1:1). What the Lord “made clear to me” (1:14) may refer to John 21:18–19. 3:1 says this is “the second letter,” generally taken as 1 Peter, though differently read by some. Whether the apostle Peter wrote 2 Peter is one of the most disputed questions in the New Testament."
    },
    tip: {
      zh: "彼得後書的作者是否使徒彼得，是新約中最有爭議的問題之一（文體與前書不同，被接納進正典也較晚）；3:1 的「第二封信」一般指彼得前書，但也有不同看法。",
      en: "Whether the apostle Peter wrote 2 Peter is one of the New Testament’s most disputed questions (the style differs from 1 Peter and its acceptance into the canon came later); “the second letter” (3:1) is generally taken as 1 Peter, though read differently by some."
    },
    related: ["partakers_of_divine_nature", "eyewitnesses_of_majesty", "the_lord_is_patient", "grow_in_grace"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "partakers_of_divine_nature", book: "2peter", no: 2, kind: "other", type: "power", rarity: 5,
    zh: "與神的性情有分", en: "Partakers of the Divine Nature",
    tag: { zh: "有了信心，又要加上德行", en: "In Your Faith Supply Moral Excellence" },
    role: { zh: "神賜的與我們該做的（1:3-11）", en: "What God has given and what we add (1:3–11)" },
    ch: [1],
    passages: ["1:3-11"],
    moves: [
      { zh: "賜給我們一切", en: "All Things Pertaining to Life and Godliness", ref: "1:3",
        dzh: "神的神能已將一切關乎生命和虔敬的事賜給我們，皆因我們認識那用自己榮耀和美德召我們的主。",
        den: "Seeing that his divine power has granted to us all things that pertain to life and godliness, through the knowledge of him who called us by his own glory and virtue;" },
      { zh: "得與神的性情有分", en: "Partakers of the Divine Nature", ref: "1:4",
        dzh: "因此，他已將又寶貴又極大的應許賜給我們，叫我們既脫離世上從情慾來的敗壞，就得與神的性情有分。",
        den: "He has granted us his precious and exceedingly great promises, that through these you may become partakers of the divine nature, escaping the world’s corruption." }
    ],
    traits: [
      { k: "strength", zh: "信心、德行、知識、節制、忍耐、虔敬、愛弟兄、愛眾人（1:5-7）", en: "Faith, moral excellence, knowledge, self-control, perseverance, godliness, brotherly affection, love (1:5–7)" },
      { k: "weakness", zh: "缺少這些的，「就是眼瞎，只看見近處的」（1:9）", en: "One who lacks these is “blind, seeing only what is near” (1:9)" }
    ],
    lesson: {
      zh: "順序很重要：先是神已經賜給（1:3-4），然後才是「正因這緣故，你們要分外地殷勤」（1:5）。神的神能已把一切關乎生命和虔敬的事賜給我們，並且用寶貴的應許，使我們得與神的性情有分，脫離敗壞。所以信徒要在信心上一層一層加上德行、知識、節制、忍耐、虔敬、愛弟兄、愛眾人（1:5-7），使人不至閒懶不結果子（1:8），並且使恩召和揀選堅定不移（1:10）。",
      en: "The order matters: first what God has given (1:3–4), then “for this very cause, adding on your part all diligence” (1:5). God’s divine power has given all things pertaining to life and godliness and, through precious promises, made us partakers of the divine nature, escaping corruption. So believers add layer by layer to faith: moral excellence, knowledge, self-control, perseverance, godliness, brotherly affection, love (1:5–7), so as not to be idle or unfruitful (1:8) and to make calling and election sure (1:10)."
    },
    quote: { ref: "1:4",
      zh: "就得與神的性情有分",
      en: "you may become partakers of the divine nature" },
    keyVerses: ["1:3", "1:4", "1:5", "1:6", "1:7", "1:8", "1:9", "1:10", "1:11"],
    intro: {
      zh: "「神的神能已將一切關乎生命和虔敬的事賜給我們。」（1:3）1:5-7 的清單是一種階梯式的文體，每一樣引出下一樣，最後是愛。1:4「與神的性情有分」的意思，各傳統有不同解釋；1:10「使你們所蒙的恩召和揀選堅定不移」，是說信徒用生活來確認，不是自己使神的揀選有效。",
      en: "“Seeing that his divine power has granted to us all things that pertain to life and godliness” (1:3). The list of 1:5–7 is in a stair-step style, each leading to the next, ending in love. What “partakers of the divine nature” (1:4) means traditions explain differently; “make your calling and election sure” (1:10) means believers confirm it by their lives, not make God’s choice effective themselves."
    },
    tip: {
      zh: "「與神的性情有分」（1:4）的意思，各傳統有不同解釋：東正教的 theosis（成聖化）、改革宗強調與基督聯合與道德的更新，也有人只讀為脫離敗壞、分享神的聖潔；1:10「使恩召和揀選堅定不移」是信徒以生活確認，不是使神的揀選有效。",
      en: "“Partakers of the divine nature” (1:4) traditions explain differently: Orthodox theosis, the Reformed stress on union with Christ and moral renewal, or simply escaping corruption and sharing God’s holiness; “make your calling and election sure” (1:10) is confirming by life, not making God’s choice effective."
    },
    related: ["simon_peter_farewell", "eyewitnesses_of_majesty", "the_lord_is_patient", "grow_in_grace"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "eyewitnesses_of_majesty", book: "2peter", no: 3, kind: "other", type: "vision", rarity: 4,
    zh: "親眼見過他的威榮", en: "Eyewitnesses of His Majesty",
    tag: { zh: "預言如同燈照在暗處", en: "A Lamp Shining in a Dark Place" },
    role: { zh: "登山變像與先知的預言（1:16-21）", en: "The Transfiguration and prophecy (1:16–21)" },
    ch: [1],
    passages: ["1:16-21"],
    moves: [
      { zh: "不是捏造的虛言", en: "Not Cunningly Devised Fables", ref: "1:16",
        dzh: "我們從前將我們主耶穌基督的大能和他降臨的事告訴你們，並不是隨從乖巧捏造的虛言，乃是親眼見過他的威榮。",
        den: "For we did not follow cunningly devised fables, when we made known to you the power and coming of our Lord Jesus Christ, but we were eyewitnesses of his majesty." },
      { zh: "這是我的愛子", en: "This Is My Beloved Son", ref: "1:17-18",
        dzh: "「這是我的愛子，我所喜悅的。」我們同他在聖山的時候，親自聽見這聲音從天上出來。",
        den: "“This is my beloved Son, in whom I am well pleased.” We heard this voice come out of heaven when we were with him on the holy mountain." }
    ],
    traits: [
      { k: "strength", zh: "預言「如同燈照在暗處」，直等到天發亮（1:19）", en: "Prophecy “as to a lamp shining in a dark place,” until the day dawns (1:19)" },
      { k: "weakness", zh: "預言「沒有可隨私意解說的」（1:20）", en: "“No prophecy of Scripture is of private interpretation” (1:20)" }
    ],
    lesson: {
      zh: "彼得為他所傳的作見證：不是捏造的虛言，而是親眼見過他的威榮（1:16）。他指的是登山變像：他與耶穌同在聖山，親自聽見天上來的聲音：「這是我的愛子，我所喜悅的」（1:17-18；參馬太福音 17 章）。然後他說到先知的預言：如同燈照在暗處，直等到天發亮、晨星出現（1:19）；預言不是出於人意，乃是人被聖靈感動，說出神的話來（1:21）。",
      en: "Peter testifies to what he preached: not cunningly devised fables but eyewitness of his majesty (1:16). He means the Transfiguration: he was with Jesus on the holy mountain and heard the voice from heaven, “This is my beloved Son, in whom I am well pleased” (1:17–18; compare Matthew 17). Then the prophetic word: like a lamp shining in a dark place until the day dawns and the morning star arises (1:19); prophecy never came by human will but “holy men of God spoke, being moved by the Holy Spirit” (1:21)."
    },
    quote: { ref: "1:16",
      zh: "乃是親眼見過他的威榮",
      en: "we were eyewitnesses of his majesty" },
    keyVerses: ["1:16", "1:17", "1:18", "1:19", "1:20", "1:21"],
    intro: {
      zh: "「我們從前將我們主耶穌基督的大能和他降臨的事告訴你們，並不是隨從乖巧捏造的虛言，乃是親眼見過他的威榮。」（1:16）變像的記載見馬太福音 17 章、馬可福音 9 章、路加福音 9 章。1:19 的「晨星」與民數記 24:17、啟示錄 22:16 的關係，有不同看法。1:20「沒有可隨私意解說的」，是解釋預言不可憑私意，還是預言本身不是出於私意，各傳統有不同讀法。",
      en: "“For we did not follow cunningly devised fables, when we made known to you the power and coming of our Lord Jesus Christ, but we were eyewitnesses of his majesty” (1:16). The Transfiguration is in Matthew 17, Mark 9 and Luke 9. The relation of the “morning star” (1:19) to Numbers 24:17 and Revelation 22:16 is read differently. “No prophecy… of private interpretation” (1:20) as interpreting prophecy privately or prophecy not originating privately is read differently across traditions."
    },
    tip: {
      zh: "1:20「沒有可隨私意解說的」是指解釋預言不可憑私意，還是預言本身不是出於私意（1:21），各傳統有不同讀法；「晨星」（1:19）與民數記 24:17、啟示錄 22:16 的關係，也有不同看法。",
      en: "“Of private interpretation” (1:20) as interpreting prophecy privately or prophecy not coming from private will (1:21) traditions read differently; the relation of the “morning star” (1:19) to Numbers 24:17 and Revelation 22:16 is also read differently."
    },
    related: ["simon_peter_farewell", "partakers_of_divine_nature", "mockers_and_the_day", "the_lord_is_patient"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "lot_and_noah", book: "2peter", no: 4, kind: "other", type: "faith", rarity: 3,
    zh: "挪亞與羅得：主知道搭救敬虔的人", en: "Noah and Lot: The Lord Knows How to Deliver the Godly",
    tag: { zh: "主知道搭救敬虔的人脫離試探", en: "The Lord Knows How to Deliver the Godly out of Temptation" },
    role: { zh: "審判與拯救的例子（2:4-9）", en: "Examples of judgment and rescue (2:4–9)" },
    ch: [2],
    passages: ["2:4-9"],
    moves: [
      { zh: "保護了傳義道的挪亞", en: "Preserved Noah, a Preacher of Righteousness", ref: "2:5",
        dzh: "神也沒有寬容上古的世代，曾叫洪水臨到那不敬虔的世代，卻保護了傳義道的挪亞一家八口。",
        den: "And didn’t spare the ancient world, but preserved Noah with seven others, a preacher of righteousness, when he brought a flood on the world of the ungodly;" },
      { zh: "搭救了義人羅得", en: "Delivered Righteous Lot", ref: "2:7",
        dzh: "只搭救了那常為惡人淫行憂傷的義人羅得。",
        den: "And delivered righteous Lot, who was very distressed by the lustful life of the wicked" }
    ],
    traits: [
      { k: "strength", zh: "主「知道」怎樣搭救敬虔的人（2:9）", en: "The Lord “knows how” to deliver the godly (2:9)" },
      { k: "identity", zh: "羅得「他的義心就天天傷痛」（2:8）", en: "Lot’s “righteous soul” was tormented day by day (2:8)" }
    ],
    lesson: {
      zh: "彼得用創世記的三個例子，說明神的審判與拯救是一起的：犯了罪的天使被丟在黑暗坑中等候審判（2:4）；洪水臨到不敬虔的世代，卻保護了傳義道的挪亞一家八口（2:5）；所多瑪、蛾摩拉被焚燒成灰，卻搭救了那常為惡人淫行憂傷的義人羅得（2:6-8）。結論是：「主知道搭救敬虔的人脫離試探，把不義的人留在刑罰之下，等候審判的日子」（2:9）。",
      en: "Peter uses three examples from Genesis to show judgment and rescue go together: angels who sinned are cast into pits of darkness reserved for judgment (2:4); the flood on the ungodly world while Noah, a preacher of righteousness, and seven others are preserved (2:5); Sodom and Gomorrah reduced to ashes while righteous Lot, distressed by the wicked’s lustful life, is delivered (2:6–8). The conclusion: “the Lord knows how to deliver the godly out of temptation and to keep the unrighteous under punishment for the day of judgment” (2:9)."
    },
    quote: { ref: "2:9",
      zh: "主知道搭救敬虔的人脫離試探",
      en: "the Lord knows how to deliver the godly out of temptation" },
    keyVerses: ["2:4", "2:5", "2:6", "2:7", "2:8", "2:9"],
    intro: {
      zh: "「就是天使犯了罪，神也沒有寬容，曾把他們丟在地獄，交在黑暗坑中，等候審判。」（2:4）「地獄」原文是 Tartarus（塔耳塔羅斯），是希臘神話中的深淵，新約只用這一次。「犯了罪的天使」指創世記 6 章的事，或撒但的墮落，各讀法不同（參猶大書 6）。羅得被稱為「義人」，是與所多瑪的惡相對比。",
      en: "“For if God didn’t spare angels when they sinned, but cast them down to Tartarus, and committed them to pits of darkness, to be reserved for judgment” (2:4). “Hell” is Tartarus, a deep abyss in Greek myth, used only here in the New Testament. “Angels when they sinned” refers to Genesis 6 or the fall of Satan, read differently (compare Jude 6). Lot is called “righteous” in contrast to Sodom’s wickedness."
    },
    tip: {
      zh: "2:4 的「地獄」原文是 Tartarus，新約只用這一次；「犯了罪的天使」指創世記 6 章，或撒但的墮落，各讀法不同（參猶大書 6）；羅得被稱為「義人」，是與所多瑪的惡相對比。",
      en: "“Hell” in 2:4 is Tartarus, used only here in the New Testament; “angels when they sinned” as Genesis 6 or the fall of Satan is read differently (compare Jude 6); Lot is called “righteous” in contrast to Sodom."
    },
    related: ["false_teachers_among_you", "mockers_and_the_day", "the_lord_is_patient", "simon_peter_farewell"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "false_teachers_among_you", book: "2peter", no: 5, kind: "other", type: "scheme", rarity: 3,
    zh: "將來在你們中間必有假師傅", en: "False Teachers Among You",
    tag: { zh: "他們應許人得以自由，自己卻作敗壞的奴僕", en: "Promising Liberty While Themselves Bondservants of Corruption" },
    role: { zh: "假師傅的記號（2:1-3、10-22）", en: "The marks of false teachers (2:1–3, 10–22)" },
    ch: [2],
    passages: ["2:1-3", "2:10-22"],
    moves: [
      { zh: "引進陷害人的異端", en: "Destructive Heresies", ref: "2:1",
        dzh: "從前在百姓中有假先知起來，將來在你們中間也必有假師傅，私自引進陷害人的異端",
        den: "But false prophets also arose among the people, as false teachers will also be among you, who will secretly bring in destructive heresies," },
      { zh: "無水的井", en: "Wells Without Water", ref: "2:17",
        dzh: "這些人是無水的井，是狂風催逼的霧氣，有墨黑的幽暗為他們存留。",
        den: "These are wells without water, clouds driven by a storm; for whom the blackness of darkness has been reserved forever." }
    ],
    traits: [
      { k: "strength", zh: "他們被認出來，是因為貪心、淫行與毀謗（2:2-3、10）", en: "They are recognized by greed, immorality and slander (2:2–3, 10)" },
      { k: "weakness", zh: "巴蘭「貪愛不義之工價」（2:15）", en: "Balaam “loved the wages of wrongdoing” (2:15)" }
    ],
    lesson: {
      zh: "彼得描寫假師傅的記號，不是教義的細節，而是品格：貪心，要用捏造的言語取利（2:3）；放縱情慾（2:10、14）；毀謗在尊位的（2:10）；隨從巴蘭貪愛不義之工價的路（2:15）。他們的話像無水的井：應許人得以自由，自己卻作敗壞的奴僕（2:17-19）。最可怕的是離棄正路的：他們末後的景況，比先前更不好（2:20-22）。",
      en: "Peter describes the marks of false teachers not as doctrinal details but as character: greed, exploiting with deceptive words (2:3); indulging desires (2:10, 14); slandering dignitaries (2:10); following Balaam, who loved the wages of wrongdoing (2:15). Their words are wells without water: promising liberty while themselves bondservants of corruption (2:17–19). Most terrible is turning back: their last state is worse than the first (2:20–22)."
    },
    quote: { ref: "2:19",
      zh: "他們應許人得以自由，自己卻作敗壞的奴僕",
      en: "promising them liberty, while they themselves are bondservants of corruption" },
    keyVerses: ["2:1", "2:2", "2:3", "2:10", "2:12", "2:15", "2:16", "2:17", "2:19", "2:20", "2:22"],
    intro: {
      zh: "「從前在百姓中有假先知起來，將來在你們中間也必有假師傅。」（2:1）2:15-16 提到巴蘭和會說話的驢（民數記 22 章）。2:1–3:3 與猶大書 4-18 有許多相同的內容，兩封信的關係（誰先誰後，或共同引用），學者有不同看法。「毀謗在尊位的」（2:10）所指的是天使，或人間的權柄，也有不同讀法。",
      en: "“But false prophets also arose among the people, as false teachers will also be among you” (2:1). 2:15–16 mention Balaam and the speaking donkey (Numbers 22). 2:1–3:3 shares much with Jude 4–18, and the relation of the two letters (who came first, or shared sources) is debated. “Speak evil of dignitaries” (2:10) as angels or human authorities is also read differently."
    },
    tip: {
      zh: "2:1–3:3 與猶大書 4-18 有許多相同的內容，兩封信的關係學者有不同看法；「毀謗在尊位的」（2:10）所指的是天使，或人間的權柄，也有不同讀法。",
      en: "2:1–3:3 shares much with Jude 4–18, whose relation scholars see differently; “speak evil of dignitaries” (2:10) as angels or human authorities is also read differently."
    },
    related: ["lot_and_noah", "mockers_and_the_day", "grow_in_grace", "simon_peter_farewell"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "mockers_and_the_day", book: "2peter", no: 6, kind: "other", type: "wisdom", rarity: 3,
    zh: "好譏誚的人", en: "The Mockers",
    tag: { zh: "主要降臨的應許在哪裡呢？", en: "Where Is the Promise of His Coming?" },
    role: { zh: "末世的譏誚（3:1-7）", en: "Mockery in the last days (3:1–7)" },
    ch: [3],
    passages: ["3:1-7"],
    moves: [
      { zh: "應許在哪裡呢", en: "Where Is the Promise?", ref: "3:4",
        dzh: "「主要降臨的應許在哪裡呢？因為從列祖睡了以來，萬物與起初創造的時候仍是一樣。」",
        den: "“Where is the promise of his coming? For, from the day that the fathers fell asleep, all things continue as they were from the beginning of the creation.”" },
      { zh: "他們故意忘記", en: "They Willfully Forget", ref: "3:5",
        dzh: "他們故意忘記，從太古，憑神的命有了天，並從水而出、藉水而成的地。",
        den: "For this they willfully forget, that there were heavens from of old, and an earth formed out of water and amid water, by the word of God;" }
    ],
    traits: [
      { k: "strength", zh: "要記念「聖先知預先所說的話」（3:2）", en: "Remember “the words spoken before by the holy prophets” (3:2)" },
      { k: "weakness", zh: "「隨從自己的私慾」譏誚（3:3）", en: "Mockers “walking after their own lusts” (3:3)" }
    ],
    lesson: {
      zh: "彼得預先告訴他們：末世必有好譏誚的人，隨從自己的私慾，說：「主要降臨的應許在哪裡呢？從列祖睡了以來，萬物仍是一樣」（3:3-4）。他們的論點是：歷史一直沒有變，所以不會有審判。彼得的回應是提醒：他們「故意忘記」，神的話曾經創造天地，也曾用水（洪水）毀滅世界；現在的天地也是憑這話存留，等待火的審判（3:5-7）。",
      en: "Peter warns beforehand: in the last days mockers will come, walking after their own lusts, saying, “Where is the promise of his coming? From the day the fathers fell asleep, all things continue as they were” (3:3–4). Their argument: history has not changed, so there will be no judgment. Peter’s reply is a reminder: they “willfully forget” that God’s word created heavens and earth and also destroyed the world by water (the flood); the present heavens and earth are kept by the same word, reserved for fire (3:5–7)."
    },
    quote: { ref: "3:4",
      zh: "主要降臨的應許在哪裡呢",
      en: "Where is the promise of his coming?" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6", "3:7"],
    intro: {
      zh: "「第一要緊的，該知道在末世必有好譏誚的人隨從自己的私慾出來譏誚說。」（3:3）3:4 的「列祖」指猶太人的祖先，還是第一代的基督徒，有不同讀法。3:5-7 把「水」（洪水）與「火」（末日）並列，說明世界曾經被毀，也要被審判。",
      en: "“Knowing this first, that in the last days mockers will come, walking after their own lusts” (3:3). “The fathers” (3:4) as Jewish ancestors or the first generation of Christians is read differently. 3:5–7 sets “water” (the flood) beside “fire” (the end), showing the world was once destroyed and will be judged."
    },
    tip: {
      zh: "3:4 的「列祖」指猶太人的祖先，或第一代的基督徒，有不同讀法；3:5-7 把洪水與末日的火並列。",
      en: "“The fathers” (3:4) as Jewish ancestors or the first Christian generation is read differently; 3:5–7 sets the flood beside the fire of the end."
    },
    related: ["the_lord_is_patient", "false_teachers_among_you", "eyewitnesses_of_majesty", "grow_in_grace"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "the_lord_is_patient", book: "2peter", no: 7, kind: "other", type: "heaven", rarity: 5,
    zh: "主不是耽延，乃是寬容", en: "The Lord Is Not Slow, but Patient",
    tag: { zh: "不願有一人沉淪，乃願人人都悔改", en: "Not Wishing That Any Should Perish" },
    role: { zh: "主的日子與新天新地（3:8-13）", en: "The day of the Lord and new heavens and earth (3:8–13)" },
    ch: [3],
    passages: ["3:8-13"],
    moves: [
      { zh: "一日如千年", en: "A Day Like a Thousand Years", ref: "3:8",
        dzh: "親愛的弟兄啊，有一件事你們不可忘記，就是主看一日如千年，千年如一日。",
        den: "But don’t forget this one thing, beloved, that one day is with the Lord as a thousand years, and a thousand years as one day." },
      { zh: "不是耽延，乃是寬容", en: "Patient, Not Slow", ref: "3:9",
        dzh: "主所應許的尚未成就，有人以為他是耽延，其實不是耽延，乃是寬容你們，不願有一人沉淪，乃願人人都悔改。",
        den: "The Lord is not slow concerning his promise, as some count slowness, but is patient with us, not wishing that any should perish, but that all should repent." }
    ],
    traits: [
      { k: "strength", zh: "「我們照他的應許，盼望新天新地，有義居在其中」（3:13）", en: "“According to his promise, we look for new heavens and a new earth, in which righteousness dwells” (3:13)" },
      { k: "weakness", zh: "「主的日子要像賊來到一樣」（3:10）", en: "“The day of the Lord will come as a thief in the night” (3:10)" }
    ],
    lesson: {
      zh: "譏誚者說主耽延了。彼得的回答有兩層：一、主的時間觀不同，「一日如千年，千年如一日」（3:8，引自詩篇 90:4）；二、所謂的耽延，其實是寬容：「不願有一人沉淪，乃願人人都悔改」（3:9）。那日子一定會來，如同賊一樣（3:10）；所以信徒的問題不是「何時」，而是「你們為人該當怎樣聖潔，怎樣敬虔」（3:11）。他們所盼望的是「新天新地，有義居在其中」（3:13）。",
      en: "The mockers say the Lord is delayed. Peter’s answer has two layers: the Lord’s time differs, “one day is with the Lord as a thousand years” (3:8, from Psalm 90:4); and the so-called delay is patience: “not wishing that any should perish, but that all should come to repentance” (3:9). The day will come like a thief (3:10); so believers’ question is not “when” but “what kind of people ought you to be in holy living and godliness” (3:11). What they hope for is “new heavens and a new earth, in which righteousness dwells” (3:13)."
    },
    quote: { ref: "3:9",
      zh: "乃是寬容你們，不願有一人沉淪，乃願人人都悔改",
      en: "is patient with us, not wishing that any should perish, but that all should come to repentance" },
    keyVerses: ["3:8", "3:9", "3:10", "3:11", "3:12", "3:13"],
    intro: {
      zh: "「親愛的弟兄啊，有一件事你們不可忘記，就是主看一日如千年，千年如一日。」（3:8）3:10「地和其上的物都要燒盡了」，有古卷作「都要顯露」或「都要被發現」，意思有不同讀法（毀滅或煉淨）。3:9 的「人人」見提摩太前書 2:4 的說明。3:13 的「新天新地」呼應以賽亞書 65:17 與啟示錄 21 章。",
      en: "“But don’t forget this one thing, beloved, that one day is with the Lord as a thousand years, and a thousand years as one day” (3:8). 3:10, “the earth and the works that are in it will be burned up,” is “will be found” or “disclosed” in some manuscripts, with different readings (destruction or purification). “All” (3:9) see the note at 1 Timothy 2:4. “New heavens and a new earth” (3:13) echoes Isaiah 65:17 and Revelation 21."
    },
    tip: {
      zh: "3:10「都要燒盡了」，古抄本有「都要顯露」或「都要被發現」的不同寫法，意思有不同讀法（毀滅或煉淨）；3:8 引自詩篇 90:4，不是在給時間表。",
      en: "“Will be burned up” (3:10) is “will be found” or “disclosed” in some manuscripts, with different readings (destruction or purification); 3:8 draws on Psalm 90:4 and gives no timetable."
    },
    related: ["mockers_and_the_day", "grow_in_grace", "partakers_of_divine_nature", "simon_peter_farewell"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "grow_in_grace", book: "2peter", no: 8, kind: "other", type: "harvest", rarity: 3,
    zh: "在恩典和知識上有長進", en: "Grow in the Grace and Knowledge",
    tag: { zh: "要以我主長久忍耐為得救的因由", en: "Regard the Patience of Our Lord as Salvation" },
    role: { zh: "結尾的勸勉（3:14-18）", en: "The closing exhortation (3:14–18)" },
    ch: [3],
    passages: ["3:14-18"],
    moves: [
      { zh: "以主的忍耐為得救", en: "The Patience of Our Lord as Salvation", ref: "3:15",
        dzh: "並且要以我主長久忍耐為得救的因由，就如我們所親愛的兄弟保羅，照著所賜給他的智慧寫了信給你們。",
        den: "Regard the patience of our Lord as salvation; even as our beloved brother Paul also, according to the wisdom given to him, wrote to you;" },
      { zh: "有長進", en: "Grow in Grace", ref: "3:18",
        dzh: "你們卻要在我們主救主耶穌基督的恩典和知識上有長進。",
        den: "But grow in the grace and knowledge of our Lord and Savior Jesus Christ. To him be the glory both now and forever. Amen." }
    ],
    traits: [
      { k: "strength", zh: "稱保羅為「我們所親愛的兄弟」（3:15）", en: "Calls Paul “our beloved brother” (3:15)" },
      { k: "weakness", zh: "「信中有些難明白的」（3:16）", en: "“In those, there are some things that are hard to understand” (3:16)" }
    ],
    lesson: {
      zh: "最後的勸勉是三個動詞：殷勤，使自己沒有玷污，無可指摘，安然見主（3:14）；以主長久的忍耐為得救的因由（3:15）；防備，不要被錯謬帶走（3:17）。最後一句是整封信的總結：「要在我們主救主耶穌基督的恩典和知識上有長進」（3:18）。其間彼得提到保羅的信，說其中有些難明白的，無學問、不堅固的人強解，如強解別的經書一樣（3:16）。",
      en: "The final exhortation is three verbs: be diligent to be found in peace, without defect and blameless (3:14); regard the Lord’s patience as salvation (3:15); beware, lest carried away by error (3:17). The last line sums the letter: “grow in the grace and knowledge of our Lord and Savior Jesus Christ” (3:18). In between, Peter mentions Paul’s letters, with some things hard to understand that the ignorant and unsettled twist, as they do other Scriptures (3:16)."
    },
    quote: { ref: "3:18",
      zh: "恩典和知識上有長進",
      en: "grow in the grace and knowledge of our Lord and Savior Jesus Christ" },
    keyVerses: ["3:14", "3:15", "3:16", "3:17", "3:18"],
    intro: {
      zh: "「親愛的弟兄啊，你們既盼望這些事，就當殷勤，使自己沒有玷污，無可指摘，安然見主。」（3:14）3:16 把保羅的信與「別的經書」並列，是新約內部對保羅書信地位的早期見證；「難明白的」指甚麼，彼得沒有說（有人想到羅馬書），也沒有說所指的信是哪幾封。",
      en: "“Therefore, beloved, seeing that you look for these things, be diligent to be found in peace, without defect and blameless in his sight” (3:14). 3:16 sets Paul’s letters beside “the other Scriptures,” an early internal witness to their standing; what is “hard to understand” Peter does not say (some think of Romans), nor which letters he means."
    },
    tip: {
      zh: "3:16 把保羅的信與「別的經書」並列，是新約內部對保羅書信地位的早期見證；「難明白的」指甚麼，彼得沒有說，也沒有說所指的信是哪幾封。",
      en: "3:16 sets Paul’s letters beside “the other Scriptures,” an early internal witness to their standing; what is “hard to understand” Peter does not say, nor which letters he means."
    },
    related: ["the_lord_is_patient", "mockers_and_the_day", "simon_peter_farewell", "partakers_of_divine_nature"]
  }

);
