// 聖經人物卡 · 約翰二書 (2 John) — book info + cards.
// Verse text comes from data/2john.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/2john.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (1 John 2–4; 3 John; Matt 22:37–40; John 13:34; Rom 16:17; Gal 1:8–9) appear in prose only.
// Flagged rather than decided: who "the elder" is, whether "the chosen lady and her children" are a woman and her family or a
// church and its members (and "your chosen sister," v. 13), "the teaching of Christ" (teaching about Christ or by Christ),
// the "we" / "you" variant at v. 8, and how far the command not to receive or greet a false teacher (vv. 10–11) extends.

window.BOOKS.push({
  id: "2john",
  zh: "約翰二書", en: "2 John", abbr: { zh: "約貳", en: "2 Jn" },
  order: 63, section: { zh: "書信", en: "Epistles" },
  chapters: 1,
  fan: ["elder_and_the_chosen_lady", "walking_in_truth", "many_deceivers"],
  summary: {
    zh: "約翰二書只有十三節，是新約最短的書信之一。作者自稱「長老」，寫給「蒙揀選的太太和她的兒女」（1 節）。信的內容有四個部分：問安，說明愛是「為真理的緣故」（1-3 節）；為「有照我們從父所受之命令遵行真理」的兒女歡喜，並勸勉彼此相愛（4-6 節）；警告「許多迷惑人的出來，他們不認耶穌基督是成了肉身來的」（7-9 節）；叮囑不要接待不傳這教訓的人（10-11 節）；最後盼望當面談論，使喜樂滿足（12-13 節）。",
    en: "2 John has only thirteen verses, one of the shortest letters in the New Testament. The author calls himself “the elder” and writes “to the chosen lady and her children” (v. 1). The letter has four parts: a greeting that says love is “for the truth’s sake” (vv. 1–3); joy that some of her children walk in the truth “as we have been commanded by the Father,” and the exhortation to love one another (vv. 4–6); a warning that “many deceivers have gone out into the world” who do not confess that Jesus Christ came in the flesh (vv. 7–9); a charge not to receive anyone who does not bring this teaching (vv. 10–11); and the hope to speak face to face so that joy may be made full (vv. 12–13)."
  },
  outline: [
    { zh: "長老與蒙揀選的太太；真理與愛；遵行誡命；迷惑人的；基督的教訓；不接待；當面談論", en: "The elder and the chosen lady; truth and love; walking in commandments; deceivers; the teaching of Christ; not receiving; face to face" }
  ],
  notes: {
    zh: "小提示：「長老」是誰，信中沒有說；傳統認為就是使徒約翰（也是約翰福音、約翰一書與三書的作者），也有人認為是另一位稱為「長老約翰」的人。「蒙揀選的太太」是一位婦女，還是一間教會，各傳統有不同讀法；13 節「蒙揀選之姊妹的兒女」支持後者（指姊妹教會）。約翰二書與一書的內容很相近（尤其是 1 John 2:18-27；4:1-3）。",
    en: "Good to know: the letter does not say who “the elder” is; tradition holds he is the apostle John (also author of the Gospel and 1 and 3 John), while some propose another figure called “John the Elder.” Whether “the chosen lady” is a woman or a church traditions read differently; “the children of your chosen sister” (v. 13) supports the latter (a sister church). 2 John is close in content to 1 John (especially 1 John 2:18–27; 4:1–3)."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "elder_and_the_chosen_lady", book: "2john", no: 1, kind: "person", type: "love", rarity: 6,
    zh: "長老與蒙揀選的太太", en: "The Elder and the Chosen Lady",
    tag: { zh: "就是我誠心所愛的", en: "Whom I Love in Truth" },
    role: { zh: "寫信的長老與收信的太太（1-3 節）", en: "The writing elder and the receiving lady (vv. 1–3)" },
    ch: [1],
    passages: ["1:1-3"],
    moves: [
      { zh: "我誠心所愛的", en: "Whom I Love in Truth", ref: "1:1",
        dzh: "作長老的寫信給蒙揀選的太太和她的兒女，就是我誠心所愛的。",
        den: "The elder, to the chosen lady and her children, whom I love in truth" },
      { zh: "真理永遠與我們同在", en: "The Truth Will Be with Us Forever", ref: "1:2",
        dzh: "這真理存在我們裡面，也必永遠與我們同在。",
        den: "for the truth’s sake, which remains in us, and it will be with us forever" }
    ],
    traits: [
      { k: "strength", zh: "愛是「為真理的緣故」，也是「一切知道真理之人所愛的」（1:1-2）", en: "Love is “for the truth’s sake,” shared by “all those who know the truth” (1:1–2)" },
      { k: "weakness", zh: "「長老」和「太太」是誰，信中沒有說", en: "The letter does not say who “the elder” or “the lady” is" }
    ],
    lesson: {
      zh: "這封信從愛開始：愛不是空泛的感情，而是「為真理的緣故」（1:2）；真理也不是冷冰冰的教義，而是「存在我們裡面，也必永遠與我們同在」。所以「恩惠、憐憫、平安」是「在真理和愛心上」賜下的（1:3）。這兩個詞「真理」和「愛」，貫穿全信（出現在 1、2、3、4、5、6 節）。",
      en: "The letter begins with love: not vague feeling, but love “for the truth’s sake” (v. 2); and truth is not cold doctrine but “remains in us, and it will be with us forever.” So “grace, mercy and peace” are given “in truth and love” (v. 3). These two words, truth and love, run through the letter (vv. 1–6)."
    },
    quote: { ref: "1:2",
      zh: "這真理存在我們裡面，也必永遠與我們同在",
      en: "which remains in us, and it will be with us forever" },
    keyVerses: ["1:1", "1:2", "1:3", "1:13"],
    intro: {
      zh: "「作長老的寫信給蒙揀選的太太（或譯：教會；下同）和她的兒女，就是我誠心所愛的。」（1:1）「長老」傳統認為是使徒約翰，也有人認為是另一位「長老約翰」。「蒙揀選的太太」是一位婦女還是一間教會，各傳統有不同讀法；13 節的「蒙揀選之姊妹的兒女」支持後者。",
      en: "“The elder, to the chosen lady and her children, whom I love in truth” (1:1). Tradition holds “the elder” is the apostle John; some propose another “John the Elder.” Whether “the chosen lady” is a woman or a church traditions read differently; “the children of your chosen sister” (v. 13) supports the latter."
    },
    tip: {
      zh: "「蒙揀選的太太」是一位婦女，還是一間教會，各傳統有不同讀法，13 節「蒙揀選之姊妹的兒女」支持後者；「長老」傳統認為是使徒約翰。",
      en: "“The chosen lady” as a woman or a church traditions read differently, and “the children of your chosen sister” (v. 13) supports the latter; tradition holds “the elder” is the apostle John."
    },
    related: ["walking_in_truth", "many_deceivers", "teaching_of_christ", "face_to_face_joy"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "walking_in_truth", book: "2john", no: 2, kind: "other", type: "love", rarity: 4,
    zh: "遵行真理，彼此相愛", en: "Walking in Truth and Love",
    tag: { zh: "這並不是新命令，乃是從起初所受的", en: "Not a New Commandment, but One from the Beginning" },
    role: { zh: "兒女的喜樂與愛的定義（4-6 節）", en: "The children’s joy and the definition of love (vv. 4–6)" },
    ch: [1],
    passages: ["1:4-6"],
    moves: [
      { zh: "遵行真理，就甚歡喜", en: "Walking in Truth", ref: "1:4",
        dzh: "我見你的兒女，有照我們從父所受之命令遵行真理的，就甚歡喜。",
        den: "I rejoice greatly that I have found some of your children walking in truth, even as we have been commanded by the Father." },
      { zh: "照他的命令行，這就是愛", en: "This Is Love: Walk by His Commandments", ref: "1:6",
        dzh: "我們若照他的命令行，這就是愛。",
        den: "This is love, that we should walk according to his commandments." }
    ],
    traits: [
      { k: "strength", zh: "愛有定義：照他的命令行（1:6）", en: "Love is defined: walking according to his commandments (1:6)" },
      { k: "weakness", zh: "只有「有」兒女這樣行，不是全部（1:4）", en: "Only “some” of her children are walking in truth, not all (1:4)" }
    ],
    lesson: {
      zh: "約翰喜樂，是因為看見兒女「遵行真理」（1:4）。他勸的是「我們大家要彼此相愛」（1:5）：這不是新命令，而是「從起初所受的」（約壹 2:7；約 13:34）。然後他給愛一個定義：「我們若照他的命令行，這就是愛」（1:6）。愛與順服在約翰的書信裡不是對立的，而是同一件事的兩面；1:4「有」的用字也暗示並非每個人都是這樣。",
      en: "John rejoices because he sees children “walking in truth” (v. 4). What he urges is “that we love one another” (v. 5): not a new command but “from the beginning” (1 John 2:7; John 13:34). Then he defines love: “This is love, that we should walk according to his commandments” (v. 6). Love and obedience are not opposites in John’s letters but two sides of one thing; “some” in v. 4 also hints that not everyone was walking so."
    },
    quote: { ref: "1:6",
      zh: "我們若照他的命令行，這就是愛",
      en: "This is love, that we should walk according to his commandments" },
    keyVerses: ["1:4", "1:5", "1:6"],
    intro: {
      zh: "「我見你的兒女，有照我們從父所受之命令遵行真理的，就甚歡喜。」（1:4）「有」說的是「一些」，不是「全部」，這是對這封信的收信人情況的一個線索。1:5「這並不是我寫一條新命令給你」與約壹 2:7-8 的說法一致；約壹 2:8 說它也是「新」的，兩個說法並不矛盾。",
      en: "“I rejoice greatly that I have found some of your children walking in truth, even as we have been commanded by the Father” (1:4). “Some” rather than “all” is a clue about the recipients. 1:5 (“not as though I wrote to you a new commandment”) agrees with 1 John 2:7–8, which also calls it “new”; the two statements do not contradict."
    },
    tip: {
      zh: "1:4「有」說的是一些，不是全部，是這封信收信人情況的線索；1:5 說這「不是新命令」，而約壹 2:8 說它也是「新」的，兩個說法並不矛盾。",
      en: "“Some” in v. 4 rather than “all” is a clue about the recipients; v. 5 says it is “not a new commandment” while 1 John 2:8 also calls it “new,” and the two do not contradict."
    },
    related: ["elder_and_the_chosen_lady", "many_deceivers", "teaching_of_christ", "face_to_face_joy"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "many_deceivers", book: "2john", no: 3, kind: "other", type: "beast", rarity: 4,
    zh: "許多迷惑人的出來了", en: "Many Deceivers Have Gone Out",
    tag: { zh: "不認耶穌基督是成了肉身來的", en: "Don’t Confess That Jesus Christ Came in the Flesh" },
    role: { zh: "迷惑人、敵基督的（7-8 節）", en: "The deceiver and the Antichrist (vv. 7–8)" },
    ch: [1],
    passages: ["1:7-8"],
    moves: [
      { zh: "許多迷惑人的出來", en: "Many Deceivers", ref: "1:7",
        dzh: "因為世上有許多迷惑人的出來，他們不認耶穌基督是成了肉身來的。",
        den: "For many deceivers have gone out into the world, those who don’t confess that Jesus Christ came in the flesh." },
      { zh: "你們要小心", en: "Watch Yourselves", ref: "1:8",
        dzh: "你們要小心，不要失去你們（有古卷：我們）所做的工，乃要得著滿足的賞賜。",
        den: "Watch yourselves, that we don’t lose the things which we have accomplished, but that we receive a full reward." }
    ],
    traits: [
      { k: "strength", zh: "「要得著滿足的賞賜」（1:8）", en: "“That we receive a full reward” (1:8)" },
      { k: "weakness", zh: "不認耶穌基督「成了肉身」（1:7）", en: "They don’t confess that Jesus Christ “came in the flesh” (1:7)" }
    ],
    lesson: {
      zh: "約翰的警告和約翰一書很相似：「許多迷惑人的出來，他們不認耶穌基督是成了肉身來的」（1:7；參約壹 4:1-3）。他把「迷惑人的」和「敵基督的」放在一起，因為他們否認基督的真正人性。警告的目的是「要小心」，不是恐懼：不要失去「所做的工」，要「得著滿足的賞賜」（1:8）。",
      en: "John’s warning resembles 1 John: “Many deceivers have gone out into the world, those who don’t confess that Jesus Christ came in the flesh” (v. 7; compare 1 John 4:1–3). He places “the deceiver” and “the Antichrist” together, since they deny Christ’s true humanity. The warning’s purpose is to “watch yourselves,” not fear: not to lose what has been accomplished, but to “receive a full reward” (v. 8)."
    },
    quote: { ref: "1:7",
      zh: "世上有許多迷惑人的出來，他們不認耶穌基督是成了肉身來的",
      en: "many deceivers have gone out into the world, those who don’t confess that Jesus Christ came in the flesh" },
    keyVerses: ["1:7", "1:8"],
    intro: {
      zh: "「因為世上有許多迷惑人的出來，他們不認耶穌基督是成了肉身來的；這就是那迷惑人、敵基督的。」（1:7）1:8「你們（有古卷：我們）所做的工」有兩種讀法，是抄本的差異，意思略有不同（是讀者的工，還是包括使徒們的工）。這些迷惑人具體是誰，經文沒有說；後來的教會傳統常把這種教導與「幻影說」（認為基督只是看起來有肉身）連在一起。",
      en: "“For many deceivers have gone out into the world, those who don’t confess that Jesus Christ came in the flesh. This is the deceiver and the Antichrist” (1:7). 1:8 (“which we / you have accomplished”) has two readings, a manuscript difference with a slightly different sense (the readers’ work, or also the apostles’). Who these deceivers were the text does not say; later church tradition often linked this teaching to docetism (the view that Christ only appeared to have a body)."
    },
    tip: {
      zh: "1:8「你們（有古卷：我們）所做的工」是抄本的差異；這些迷惑人具體是誰，經文沒有說，後來常把這種教導與「幻影說」（認為基督只是看起來有肉身）連在一起。",
      en: "“You (some manuscripts: we) have accomplished” in v. 8 is a manuscript difference; who these deceivers were the text does not say, and this teaching was later often linked to docetism (the view that Christ only appeared to have a body)."
    },
    related: ["elder_and_the_chosen_lady", "teaching_of_christ", "do_not_receive_him", "walking_in_truth"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "teaching_of_christ", book: "2john", no: 4, kind: "other", type: "faith", rarity: 3,
    zh: "基督的教訓", en: "The Teaching of Christ",
    tag: { zh: "常守這教訓的，就有父又有子", en: "He Who Remains Has Both the Father and the Son" },
    role: { zh: "住在教訓裡（9 節）", en: "Remaining in the teaching (v. 9)" },
    ch: [1],
    passages: ["1:9"],
    moves: [
      { zh: "越過教訓，就沒有神", en: "Transgressing the Teaching", ref: "1:9",
        dzh: "凡越過基督的教訓不常守著的，就沒有神。",
        den: "Whoever transgresses and doesn’t remain in the teaching of Christ, doesn’t have God." },
      { zh: "常守教訓，有父又有子", en: "Remaining: Father and Son", ref: "1:9",
        dzh: "常守這教訓的，就有父又有子。",
        den: "He who remains in the teaching, the same has both the Father and the Son." }
    ],
    traits: [
      { k: "strength", zh: "「就有父又有子」（1:9）", en: "“Has both the Father and the Son” (1:9)" },
      { k: "weakness", zh: "「越過」教訓的，「就沒有神」（1:9）", en: "Whoever “transgresses” the teaching “doesn’t have God” (1:9)" }
    ],
    lesson: {
      zh: "約翰把重點放在「常守」：「常守這教訓的，就有父又有子」（1:9）。這是對「進步」或「越過」的一個警告：「凡越過基督的教訓不常守著的，就沒有神」。對約翰來說，認識父與認識子是不能分開的（約壹 2:23；約 14:6）；真正的前進，是更深地住在已經領受的真理裡。",
      en: "John’s emphasis is on remaining: “He who remains in the teaching, the same has both the Father and the Son” (v. 9). It is a warning against “advancing” or “going beyond”: “whoever transgresses and doesn’t remain in the teaching of Christ doesn’t have God.” For John, knowing the Father and knowing the Son cannot be separated (1 John 2:23; John 14:6); true progress is to remain more deeply in the truth already received."
    },
    quote: { ref: "1:9",
      zh: "常守這教訓的，就有父又有子",
      en: "He who remains in the teaching, the same has both the Father and the Son" },
    keyVerses: ["1:9"],
    intro: {
      zh: "「凡越過基督的教訓不常守著的，就沒有神；常守這教訓的，就有父又有子。」（1:9）「基督的教訓」可以是「基督所傳的教訓」（耶穌自己的教導），也可以是「關於基督的教訓」（教會所傳的基督的福音），原文的屬格有兩種讀法；上下文（7 節、約壹 2:22-23）較常被讀為後者。",
      en: "“Whoever transgresses and doesn’t remain in the teaching of Christ doesn’t have God. He who remains in the teaching, the same has both the Father and the Son” (1:9). “The teaching of Christ” can be “the teaching Christ gave” (Jesus’s own teaching) or “the teaching about Christ” (the church’s gospel of Christ); the Greek genitive allows both. The context (v. 7; 1 John 2:22–23) is more often read as the latter."
    },
    tip: {
      zh: "「基督的教訓」可以是基督所傳的，也可以是關於基督的，原文的屬格有兩種讀法，上下文較常被讀為後者。",
      en: "“The teaching of Christ” can be the teaching Christ gave or the teaching about Christ, and the Greek genitive allows both; the context is more often read as the latter."
    },
    related: ["many_deceivers", "do_not_receive_him", "walking_in_truth", "elder_and_the_chosen_lady"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "do_not_receive_him", book: "2john", no: 5, kind: "other", type: "scheme", rarity: 3,
    zh: "不要接他到家裡", en: "Don’t Receive Him into Your House",
    tag: { zh: "問他安的，就在他的惡行上有分", en: "He Who Welcomes Him Participates in His Evil Deeds" },
    role: { zh: "對傳假教訓者的接待（10-11 節）", en: "Hospitality toward a false teacher (vv. 10–11)" },
    ch: [1],
    passages: ["1:10-11"],
    moves: [
      { zh: "不要接他到家裡", en: "Don’t Receive Him", ref: "1:10",
        dzh: "若有人到你們那裡，不是傳這教訓，不要接他到家裡，也不要問他的安。",
        den: "If anyone comes to you, and doesn’t bring this teaching, don’t receive him into your house, and don’t welcome him," },
      { zh: "在他的惡行上有分", en: "Participating in His Evil Deeds", ref: "1:11",
        dzh: "因為問他安的，就在他的惡行上有分。",
        den: "for he who welcomes him participates in his evil deeds." }
    ],
    traits: [
      { k: "strength", zh: "愛真理，也保護教會（1:10）", en: "Loves the truth and protects the church (1:10)" },
      { k: "weakness", zh: "最容易被誤用的一段：不是對所有意見不同者的規則", en: "The most easily misused passage: not a rule for everyone who disagrees" }
    ],
    lesson: {
      zh: "這是約翰書信中最嚴厲的一句話：不是傳「這教訓」的人，不要接他到家裡，也不要問他的安（1:10）。但要記得當時的背景：早期教會靠旅行傳道人的接待，一位傳假教訓的旅行者若被接待，就等於給他講台與資助；「問他的安」不只是打招呼，也含有認可他的意思（1:11）。與三約翰 5-8 對讀就會看到：約翰一邊要人接待真傳道人，一邊拒絕接待傳假教訓的人。所以這不是對所有意見不同者的規則，而是對否認基督的傳道人說的。",
      en: "This is the sharpest sentence in John’s letters: if anyone doesn’t bring “this teaching,” don’t receive him into your house or welcome him (v. 10). Remember the background: the early church relied on hospitality for traveling preachers, and receiving a false teacher would give him a platform and support; “welcome” was not only a greeting but also approval (v. 11). Read with 3 John 5–8: John asks hospitality for true preachers while refusing it to false ones. So this is not a rule for everyone who disagrees, but concerns preachers who deny Christ."
    },
    quote: { ref: "1:11",
      zh: "因為問他安的，就在他的惡行上有分",
      en: "he who welcomes him participates in his evil deeds" },
    keyVerses: ["1:10", "1:11"],
    intro: {
      zh: "「若有人到你們那裡，不是傳這教訓，不要接他到家裡，也不要問他的安。」（1:10）這句話應如何應用，各傳統有不同看法：有人用它來嚴格劃界，有人強調它只針對否認基督的傳道人，也有人指出主耶穌自己曾與罪人同席（路加福音 15:2）。三約翰 9-10 則說丟特腓「不接待弟兄」，是相反的錯誤。",
      en: "“If anyone comes to you, and doesn’t bring this teaching, don’t receive him into your house, and don’t welcome him” (1:10). How this applies traditions see differently: some use it to draw strict lines, some stress it concerns only preachers who deny Christ, and some note Jesus himself ate with sinners (Luke 15:2). 3 John 9–10 describes Diotrephes, who “doesn’t receive the brothers,” the opposite error."
    },
    tip: {
      zh: "這句話如何應用，各傳統有不同看法：有人用它來嚴格劃界，有人強調只針對否認基督的傳道人；三約翰 9-10 的丟特腓則是「不接待弟兄」，是相反的錯誤。",
      en: "How this applies traditions see differently: some use it to draw strict lines, some stress it concerns only preachers who deny Christ; Diotrephes in 3 John 9–10 “doesn’t receive the brothers,” the opposite error."
    },
    related: ["many_deceivers", "teaching_of_christ", "walking_in_truth", "face_to_face_joy"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "face_to_face_joy", book: "2john", no: 6, kind: "other", type: "heaven", rarity: 2,
    zh: "當面談論，喜樂滿足", en: "Face to Face, That Joy May Be Full",
    tag: { zh: "不願意用紙墨寫出來", en: "I Don’t Want to Do So with Paper and Ink" },
    role: { zh: "結尾與問安（12-13 節）", en: "Closing and greetings (vv. 12–13)" },
    ch: [1],
    passages: ["1:12-13"],
    moves: [
      { zh: "與你們當面談論", en: "To Speak Face to Face", ref: "1:12",
        dzh: "但盼望到你們那裡，與你們當面談論，使你們的喜樂滿足。",
        den: "but I hope to come to you, and to speak face to face, that our joy may be made full." },
      { zh: "你姊妹的兒女問你安", en: "Your Sister’s Children Greet You", ref: "1:13",
        dzh: "你那蒙揀選之姊妹的兒女都問你安。",
        den: "The children of your chosen sister greet you." }
    ],
    traits: [
      { k: "strength", zh: "喜樂在相見中「滿足」（1:12）", en: "Joy is “made full” in meeting (1:12)" },
      { k: "weakness", zh: "「許多事要寫」，卻沒有寫下來（1:12）", en: "“Many things to write,” yet not written down (1:12)" }
    ],
    lesson: {
      zh: "約翰是個老人，也是個牧者：他有許多事，卻不願意只用紙墨寫出來，因為他知道有些事要面對面說（1:12）。「使你們的喜樂滿足」呼應約壹 1:4。結尾的問安也告訴我們，這封信是從一間教會寫給另一間教會的：「你那蒙揀選之姊妹的兒女都問你安」（1:13）。",
      en: "John is an old man and a pastor: he has many things to say but prefers not to use only paper and ink, knowing some things must be said face to face (v. 12). “That our joy may be made full” echoes 1 John 1:4. The closing greeting also suggests this letter passes between churches: “The children of your chosen sister greet you” (v. 13)."
    },
    quote: { ref: "1:12",
      zh: "與你們當面談論，使你們的喜樂滿足",
      en: "to speak face to face, that our joy may be made full" },
    keyVerses: ["1:12", "1:13"],
    intro: {
      zh: "「我還有許多事要寫給你們，卻不願意用紙墨寫出來，但盼望到你們那裡，與你們當面談論，使你們的喜樂滿足。」（1:12）三約翰 13-14 有幾乎一樣的話。「你那蒙揀選之姊妹的兒女」支持把「蒙揀選的太太」讀為一間教會的看法。",
      en: "“Having many things to write to you, I don’t want to do so with paper and ink, but I hope to come to you, and to speak face to face, that our joy may be made full” (1:12). 3 John 13–14 has nearly the same words. “The children of your chosen sister” supports reading “the chosen lady” as a church."
    },
    tip: {
      zh: "三約翰 13-14 有幾乎一樣的結尾；「你那蒙揀選之姊妹的兒女」支持把「蒙揀選的太太」讀為一間教會。",
      en: "3 John 13–14 has a nearly identical ending; “the children of your chosen sister” supports reading “the chosen lady” as a church."
    },
    related: ["elder_and_the_chosen_lady", "walking_in_truth", "many_deceivers", "do_not_receive_him"]
  }

);
