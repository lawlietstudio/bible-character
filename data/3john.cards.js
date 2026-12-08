// 聖經人物卡 · 約翰三書 (3 John) — book info + cards.
// Verse text comes from data/3john.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/3john.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// The 和合本 has 15 verses and the WEB 14 (WEB joins v. 15 to v. 14), so v. 15 is cited by 和合本 only.
// External references (2 John 10–11; Acts 18:2; Rom 16:23; 1 Cor 1:14; Matt 10:40–42) appear in prose only.
// Flagged rather than decided: who "the elder" is, whether Gaius is the Gaius of Rom 16:23 or 1 Cor 1:14 (a common Roman name),
// what Diotrephes' offense was (rejecting the elder's authority, a letter, or itinerant missionaries), whether he held a
// formal office, and how verse 2 ("prosper in all things") is used today (it is a greeting formula, not a promise of wealth).

window.BOOKS.push({
  id: "3john",
  zh: "約翰三書", en: "3 John", abbr: { zh: "約參", en: "3 Jn" },
  order: 64, section: { zh: "書信", en: "Epistles" },
  chapters: 1,
  fan: ["elder_to_gaius", "fellow_workers_for_the_truth", "diotrephes_loves_to_be_first"],
  summary: {
    zh: "約翰三書是新約字數最少的一卷書，也是約翰寫給一位個人的信。「長老」寫信給「親愛的該猶」，為他按真理而行、接待旅行傳道人而歡喜（1-8 節）。接下來是一個對比：「好在教會中為首的丟特腓」不接待長老的人，還禁止別人接待，並將接待的人趕出教會（9-10 節）；然後是勸勉：「不要效法惡，只要效法善」，並為低米丟作見證（11-12 節）。最後是盼望當面談論，與問安（13-15 節）。這是新約中唯一一封看見早期教會內部領導權衝突的信。",
    en: "3 John has the fewest words of any New Testament book and is John’s letter to one person. “The elder” writes “to Gaius the beloved,” rejoicing that he walks in truth and receives traveling preachers (vv. 1–8). Then a contrast: Diotrephes, “who loves to be first” in the church, refuses the elder’s people, forbids others from receiving them, and throws those who do out of the assembly (vv. 9–10); then the exhortation, “don’t imitate that which is evil, but that which is good,” and a testimony for Demetrius (vv. 11–12). It closes with the hope to speak face to face and greetings (vv. 13–15). It is the one letter in the New Testament that shows an internal power conflict in an early church."
  },
  outline: [
    { zh: "長老與該猶；接待旅行弟兄；好為首的丟特腓；效法善；低米丟；當面談論", en: "The elder and Gaius; receiving traveling brothers; Diotrephes who loves to be first; imitating good; Demetrius; face to face" }
  ],
  notes: {
    zh: "小提示：「長老」是誰，信中沒有說，傳統認為是使徒約翰。該猶是一個很常見的羅馬名字，新約裡有好幾位（羅馬書 16:23；哥林多前書 1:14；使徒行傳 19:29；20:4），這位與其他是否同一人，無法確定。丟特腓的錯誤究竟是甚麼（拒絕長老的權柄、拒絕一封信，或拒絕巡迴的傳道人），學者有不同看法。2 節「凡事興盛，身體健壯」是當時書信的問安公式，不是對財富的應許。",
    en: "Good to know: the letter does not say who “the elder” is; tradition holds he is the apostle John. Gaius is a very common Roman name, and several appear in the New Testament (Romans 16:23; 1 Corinthians 1:14; Acts 19:29; 20:4); whether this one is the same as any cannot be determined. What Diotrephes’ offense was (rejecting the elder’s authority, a letter, or itinerant preachers) scholars see differently. v. 2 (“prosper in all things and be healthy”) is a standard letter greeting of the time, not a promise of wealth."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "elder_to_gaius", book: "3john", no: 1, kind: "person", type: "love", rarity: 6,
    zh: "寫給該猶的長老", en: "The Elder Writing to Gaius",
    tag: { zh: "我的喜樂沒有比這個大的", en: "I Have No Greater Joy" },
    role: { zh: "長老與親愛的該猶（1-4 節）", en: "The elder and the beloved Gaius (vv. 1–4)" },
    ch: [1],
    passages: ["1:1-4"],
    moves: [
      { zh: "願你凡事興盛", en: "That You May Prosper", ref: "1:2",
        dzh: "我願你凡事興盛，身體健壯，正如你的靈魂興盛一樣。",
        den: "I pray that you may prosper in all things and be healthy, even as your soul prospers." },
      { zh: "按真理而行的喜樂", en: "No Greater Joy", ref: "1:4",
        dzh: "我聽見我的兒女們按真理而行，我的喜樂就沒有比這個大的。",
        den: "I have no greater joy than this, to hear about my children walking in truth." }
    ],
    traits: [
      { k: "strength", zh: "「正如你的靈魂興盛一樣」（1:2）", en: "“Even as your soul prospers” (1:2)" },
      { k: "weakness", zh: "該猶是誰，除了名字外沒有別的資料", en: "Nothing is known of Gaius apart from this letter" }
    ],
    lesson: {
      zh: "約翰稱該猶為「親愛的」，在這封短信裡說了四次（1、2、5、11 節）。2 節的祈願是當時書信常用的問安：願你身體健壯，如同你的靈魂興盛一樣；它不是對財富的應許，而是一位老人對朋友的關心。4 節說：他最大的喜樂，是聽見他的兒女們按真理而行；這與二約翰 4 說的幾乎一樣。",
      en: "John calls Gaius “beloved,” four times in this short letter (vv. 1, 2, 5, 11). The wish in v. 2 was a common letter greeting of the time: may you be healthy as your soul prospers; it is not a promise of wealth but an old man’s care for a friend. v. 4: his greatest joy is to hear that his children walk in the truth, almost the same as 2 John 4."
    },
    quote: { ref: "1:2",
      zh: "我願你凡事興盛，身體健壯，正如你的靈魂興盛一樣",
      en: "I pray that you may prosper in all things and be healthy, even as your soul prospers" },
    keyVerses: ["1:1", "1:2", "1:3", "1:4"],
    intro: {
      zh: "「作長老的寫信給親愛的該猶，就是我誠心所愛的。」（1:1）新約有好幾位叫「該猶」的人，這位與其他是否同一人，無法確定。2 節常被用來支持「信徒凡事必定興盛」的看法，但這是一句當時書信的問安公式，而且「正如你的靈魂興盛一樣」顯示約翰不是在應許財富。",
      en: "“The elder to Gaius the beloved, whom I love in truth” (1:1). The New Testament has several men named Gaius, and whether this one is any of the others cannot be determined. v. 2 is often used to support the view that believers will prosper in everything, but it is a standard letter greeting, and “even as your soul prospers” shows John is not promising wealth."
    },
    tip: {
      zh: "2 節常被用來支持「信徒凡事必定興盛」，但這是當時書信的問安公式，不是財富的應許；新約有好幾位叫該猶的人，這位是誰無法確定。",
      en: "v. 2 is often used to support the view that believers will prosper in everything, but it is a standard letter greeting, not a promise of wealth; several men are named Gaius in the New Testament and which this is cannot be determined."
    },
    related: ["fellow_workers_for_the_truth", "diotrephes_loves_to_be_first", "demetrius_good_testimony", "imitate_the_good"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "fellow_workers_for_the_truth", book: "3john", no: 2, kind: "other", type: "love", rarity: 4,
    zh: "一同為真理做工", en: "Fellow Workers for the Truth",
    tag: { zh: "接待旅行的弟兄", en: "Receiving the Traveling Brothers" },
    role: { zh: "該猶的接待（5-8 節）", en: "Gaius’s hospitality (vv. 5–8)" },
    ch: [1],
    passages: ["1:5-8"],
    moves: [
      { zh: "所行的都是忠心的", en: "A Faithful Work", ref: "1:5",
        dzh: "親愛的兄弟啊，凡你向作客旅之弟兄所行的都是忠心的。",
        den: "Beloved, you do a faithful work in whatever you accomplish for those who are brothers and strangers." },
      { zh: "應該接待這樣的人", en: "We Ought to Receive Such", ref: "1:8",
        dzh: "所以我們應該接待這樣的人，叫我們與他們一同為真理做工。",
        den: "We therefore ought to receive such, that we may be fellow workers for the truth." }
    ],
    traits: [
      { k: "strength", zh: "他們「對於外邦人一無所取」（1:7）", en: "They took “nothing from the Gentiles” (1:7)" },
      { k: "weakness", zh: "旅行傳道人要靠別人接待，才能前行（1:6）", en: "Traveling preachers depended on others’ hospitality to continue (1:6)" }
    ],
    lesson: {
      zh: "該猶接待的是「作客旅的弟兄」，其中有些是他不認識的人（1:5）。他們「為主的名出外」，沒有向外邦人要甚麼（1:7），所以全靠信徒的支持。約翰說：這是「與他們一同為真理做工」（1:8）。原來接待不是小事，而是參與傳福音的方式。要注意，這與二約翰 10 的「不要接待」並不矛盾：接待誰，是由他是否「為真理」而定。",
      en: "Gaius received “brothers and strangers,” some unknown to him (v. 5). They “went out for the sake of the Name,” taking nothing from the Gentiles (v. 7), so they depended on believers’ support. John says this makes us “fellow workers for the truth” (v. 8). Hospitality is not minor but a way of sharing in the mission. Note it does not contradict “don’t receive” in 2 John 10: whom to receive depends on whether they work “for the truth.”"
    },
    quote: { ref: "1:8",
      zh: "我們應該接待這樣的人，叫我們與他們一同為真理做工",
      en: "We therefore ought to receive such, that we may be fellow workers for the truth" },
    keyVerses: ["1:5", "1:6", "1:7", "1:8"],
    intro: {
      zh: "「他們在教會面前證明了你的愛；你若配得過神，幫助他們往前行，這就好了。」（1:6）7 節「為主的名（原文是那名）出外」的「那名」指耶穌；「外邦人」指不信的人，或當時的外邦人，各譯本有不同理解。早期教會的旅行傳道人也見於馬太福音 10:9-14 與《十二使徒遺訓》。",
      en: "“They have testified about your love before the assembly. You will do well to send them forward on their journey in a way worthy of God” (1:6). “The Name” in v. 7 refers to Jesus; “the Gentiles” as unbelievers or the pagans of the time translations take differently. Traveling preachers in the early church also appear in Matthew 10:9–14 and the Didache."
    },
    tip: {
      zh: "「為主的名（原文是那名）出外」的「那名」指耶穌；早期教會的旅行傳道人也見於馬太福音 10:9-14；與二約翰 10 的「不接待」對讀，接待與否是看對方是否傳真理。",
      en: "“The Name” (v. 7) refers to Jesus; traveling preachers in the early church also appear in Matthew 10:9–14; read with “don’t receive” in 2 John 10, whether to receive depends on whether the visitor serves the truth."
    },
    related: ["elder_to_gaius", "diotrephes_loves_to_be_first", "imitate_the_good", "demetrius_good_testimony"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "diotrephes_loves_to_be_first", book: "3john", no: 3, kind: "person", type: "scheme", rarity: 5,
    zh: "好為首的丟特腓", en: "Diotrephes, Who Loves to Be First",
    tag: { zh: "不接待弟兄，禁止人接待", en: "Doesn’t Receive the Brothers and Forbids Those Who Would" },
    role: { zh: "教會裡的領導權衝突（9-10 節）", en: "A power conflict in the church (vv. 9–10)" },
    ch: [1],
    names: ["丟特腓"], enNames: ["Diotrephes"],
    moves: [
      { zh: "好為首的丟特腓", en: "Diotrephes Loves to Be First", ref: "1:9",
        dzh: "但那在教會中好為首的丟特腓不接待我們。",
        den: "I wrote to the assembly, but Diotrephes, who loves to be first among them, doesn’t accept what we say." },
      { zh: "將接待的人趕出教會", en: "Throws Them Out of the Assembly", ref: "1:10",
        dzh: "他自己不接待弟兄，有人願意接待，他也禁止，並且將接待弟兄的人趕出教會。",
        den: "neither does he himself receive the brothers, and those who would, he forbids and throws out of the assembly." }
    ],
    traits: [
      { k: "weakness", zh: "「好為首」，用惡言妄論長老（1:9-10）", en: "“Loves to be first,” slanders the elder with wicked words (1:9–10)" },
      { k: "identity", zh: "新約中少數被點名批評的教會領袖", en: "One of the few church leaders named and criticized in the New Testament" }
    ],
    lesson: {
      zh: "丟特腓的名字只出現在這裡。他「好為首」（1:9），並且做了三件事：用惡言妄論長老；不接待弟兄；禁止別人接待，還把接待的人趕出教會（1:10）。他的問題是不是教義（他可能並沒有講假教訓），而是權力：他不願意接受長老的權柄。這提醒我們，教會的傷害不只來自錯誤的教訓，也來自錯誤的領導。約翰沒有咒詛他，只說：「我若去，必要提說他所行的事」（1:10）。",
      en: "Diotrephes’ name appears only here. He “loves to be first” (v. 9) and does three things: slanders the elder with wicked words; refuses the brothers; forbids others to receive them and throws them out of the assembly (v. 10). His problem seems to be not doctrine (he may not have taught false teaching) but power: he would not accept the elder’s authority. This reminds us that harm in churches comes not only from false teaching but also from false leadership. John does not curse him: “if I come, I will call attention to his deeds” (v. 10)."
    },
    quote: { ref: "1:9",
      zh: "那在教會中好為首的丟特腓不接待我們",
      en: "Diotrephes, who loves to be first among them, doesn’t accept what we say" },
    keyVerses: ["1:9", "1:10", "1:11"],
    intro: {
      zh: "「我曾略略地寫信給教會，但那在教會中好為首的丟特腓不接待我們。」（1:9）丟特腓的具體過錯，學者有不同看法：是拒絕長老的權柄，或拒絕一封信，或拒絕巡迴傳道人。他是否擔任正式職務（如主教），也不確定。這是新約中很少見的、直接點名批評一位教會領袖的經文。",
      en: "“I wrote to the assembly, but Diotrephes, who loves to be first among them, doesn’t accept what we say” (1:9). Diotrephes’ exact offense scholars see differently: rejecting the elder’s authority, a letter, or itinerant preachers. Whether he held a formal office (such as bishop) is also uncertain. It is a rare New Testament text that directly names and criticizes a church leader."
    },
    tip: {
      zh: "丟特腓的具體過錯，學者有不同看法：拒絕長老的權柄、拒絕一封信，或拒絕巡迴傳道人；他是否擔任正式職務也不確定。",
      en: "Diotrephes’ exact offense scholars see differently: rejecting the elder’s authority, a letter, or itinerant preachers; whether he held a formal office is also uncertain."
    },
    related: ["fellow_workers_for_the_truth", "imitate_the_good", "demetrius_good_testimony", "elder_to_gaius"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "imitate_the_good", book: "3john", no: 4, kind: "other", type: "wisdom", rarity: 3,
    zh: "不要效法惡，只要效法善", en: "Imitate the Good",
    tag: { zh: "行善的屬乎神", en: "He Who Does Good Is of God" },
    role: { zh: "給該猶的勸勉（11 節）", en: "The exhortation to Gaius (v. 11)" },
    ch: [1],
    passages: ["1:11"],
    moves: [
      { zh: "只要效法善", en: "Imitate the Good", ref: "1:11",
        dzh: "親愛的兄弟啊，不要效法惡，只要效法善。",
        den: "Beloved, don’t imitate that which is evil, but that which is good." },
      { zh: "行善的屬乎神", en: "He Who Does Good Is of God", ref: "1:11",
        dzh: "行善的屬乎神；行惡的未曾見過神。",
        den: "He who does good is of God. He who does evil hasn’t seen God." }
    ],
    traits: [
      { k: "strength", zh: "簡單而清楚的原則：善惡是看行為（1:11）", en: "A simple, clear principle: good and evil are seen in deeds (1:11)" },
      { k: "weakness", zh: "「未曾見過神」這句話很直接，不必過度擴大", en: "“Hasn’t seen God” is blunt and should not be stretched too far" }
    ],
    lesson: {
      zh: "在丟特腓與低米丟之間，約翰放了一句最簡單的勸勉：「不要效法惡，只要效法善」（1:11）。「行善的屬乎神」，是約翰書信一貫的看法：生命要在行為上顯出（約壹 3:7-10）。這句話放在這裡很貼切：該猶身邊有一個壞榜樣，也有一個好榜樣，他要選擇效法誰。",
      en: "Between Diotrephes and Demetrius, John places the simplest exhortation: “Don’t imitate that which is evil, but that which is good” (v. 11). “He who does good is of God” is typical of John’s letters: life shows in deeds (1 John 3:7–10). The saying fits here: Gaius has a bad example and a good example near him, and must choose whom to imitate."
    },
    quote: { ref: "1:11",
      zh: "不要效法惡，只要效法善",
      en: "don’t imitate that which is evil, but that which is good" },
    keyVerses: ["1:11"],
    intro: {
      zh: "「親愛的兄弟啊，不要效法惡，只要效法善。行善的屬乎神；行惡的未曾見過神。」（1:11）「未曾見過神」，在約翰的用法裡指沒有真正認識神（參約壹 3:6；4:20）。這句話不是對每個人的審判，而是對照丟特腓的行為與低米丟的見證。",
      en: "“Beloved, don’t imitate that which is evil, but that which is good. He who does good is of God. He who does evil hasn’t seen God” (1:11). “Hasn’t seen God” in John’s usage means has not truly known God (compare 1 John 3:6; 4:20). The saying is not a judgment on everyone but a contrast between Diotrephes’ conduct and Demetrius’s testimony."
    },
    tip: {
      zh: "「未曾見過神」在約翰的用法裡指沒有真正認識神（參約壹 3:6；4:20）；這句話是對照丟特腓與低米丟，不是對每個人的審判。",
      en: "“Hasn’t seen God” in John’s usage means has not truly known God (compare 1 John 3:6; 4:20); the saying contrasts Diotrephes and Demetrius, not a judgment on everyone."
    },
    related: ["diotrephes_loves_to_be_first", "demetrius_good_testimony", "elder_to_gaius", "fellow_workers_for_the_truth"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "demetrius_good_testimony", book: "3john", no: 5, kind: "person", type: "faith", rarity: 4,
    zh: "有眾人作見證的低米丟", en: "Demetrius, Who Has Everyone’s Testimony",
    tag: { zh: "有真理給他作見證", en: "The Truth Itself Testifies for Him" },
    role: { zh: "被推薦的人（12 節）", en: "The man recommended (v. 12)" },
    ch: [1],
    names: ["低米丟"], enNames: ["Demetrius"],
    moves: [
      { zh: "有眾人給他作見證", en: "The Testimony of All", ref: "1:12",
        dzh: "低米丟行善，有眾人給他作見證，又有真理給他作見證。",
        den: "Demetrius has the testimony of all, and of the truth itself;" },
      { zh: "我們的見證是真的", en: "Our Testimony Is True", ref: "1:12",
        dzh: "就是我們也給他作見證。你也知道我們的見證是真的。",
        den: "yes, we also testify, and you know that our testimony is true." }
    ],
    traits: [
      { k: "strength", zh: "三重見證：眾人、真理、長老（1:12）", en: "Threefold testimony: everyone, the truth itself, the elder (1:12)" },
      { k: "weakness", zh: "他是誰，除了這一節外沒有別的資料", en: "Nothing is known of him beyond this verse" }
    ],
    lesson: {
      zh: "低米丟的名字也只出現在這裡。他很可能是帶著這封信的人（所以約翰推薦他），也可能是另一位旅行傳道人。約翰給他的推薦有三層：眾人、真理自己、長老（1:12）。與丟特腓對比：一個「好為首」，一個「行善」；一個是被議論的，一個是有見證的。教會的榜樣不在於名位，而在於生活。",
      en: "Demetrius also appears only here. He was probably the bearer of this letter (hence John’s recommendation), or another traveling preacher. John’s recommendation has three layers: everyone, the truth itself, the elder (v. 12). Compare Diotrephes: one “loves to be first,” the other “does good”; one is spoken about, the other has testimony. A church’s example lies not in position but in life."
    },
    quote: { ref: "1:12",
      zh: "低米丟行善，有眾人給他作見證，又有真理給他作見證",
      en: "Demetrius has the testimony of all, and of the truth itself" },
    keyVerses: ["1:12"],
    intro: {
      zh: "「低米丟行善，有眾人給他作見證，又有真理給他作見證，就是我們也給他作見證。你也知道我們的見證是真的。」（1:12）低米丟可能是這封信的持信人，這樣的推薦信在當時很常見（參羅馬書 16:1-2；哥林多後書 3:1）。他與使徒行傳 19:24 的銀匠底米丟是否同一人，沒有證據。",
      en: "“Demetrius has the testimony of all, and of the truth itself; yes, we also testify, and you know that our testimony is true” (3:12). Demetrius was probably the bearer of this letter; such recommendations were common at the time (compare Romans 16:1–2; 2 Corinthians 3:1). Whether he is the same as the silversmith Demetrius of Acts 19:24 there is no evidence."
    },
    tip: {
      zh: "低米丟可能是這封信的持信人，這樣的推薦信在當時很常見（參羅馬書 16:1-2）；他與使徒行傳 19:24 的銀匠同名，沒有證據是同一人。",
      en: "Demetrius was probably the bearer of this letter, and such recommendations were common (compare Romans 16:1–2); he shares his name with the silversmith of Acts 19:24, with no evidence they are the same."
    },
    related: ["imitate_the_good", "diotrephes_loves_to_be_first", "elder_to_gaius", "fellow_workers_for_the_truth"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "face_to_face_peace", book: "3john", no: 6, kind: "other", type: "heaven", rarity: 2,
    zh: "願你平安，朋友問你安", en: "Peace to You; the Friends Greet You",
    tag: { zh: "我們就當面談論", en: "We Will Speak Face to Face" },
    role: { zh: "結尾（13-15 節）", en: "Closing (vv. 13–15)" },
    ch: [1],
    passages: ["1:13-15"],
    moves: [
      { zh: "快快地見你", en: "To See You Soon", ref: "1:14",
        dzh: "但盼望快快地見你，我們就當面談論。",
        den: "but I hope to see you soon, and we will speak face to face." },
      { zh: "請替我按著姓名問朋友安", en: "Greet the Friends by Name", ref: "1:15",
        dzh: "願你平安。眾位朋友都問你安。請你替我按著姓名問眾位朋友安。",
        den: "Peace be to you. The friends greet you. Greet the friends by name." }
    ],
    traits: [
      { k: "strength", zh: "「朋友」一詞：信徒之間是朋友（1:15）", en: "“Friends”: believers are friends to each other (1:15)" },
      { k: "weakness", zh: "「按著姓名」：問安要具體，不能只是籠統（1:15）", en: "“By name”: greeting must be specific, not general (1:15)" }
    ],
    lesson: {
      zh: "結尾和二約翰很像：約翰有許多事要寫，卻不願意用筆墨寫出來，盼望快快地見面（1:13-14）。有趣的是最後一句：「請你替我按著姓名問眾位朋友安」（1:15）。在一封談到教會衝突的短信裡，約翰沒有忘記每一個有名字的人；「朋友」（philoi）是約翰福音 15:13-15 耶穌用的字，信徒彼此是朋友。",
      en: "The ending resembles 2 John: John has many things to write but prefers not to use pen and ink, hoping to meet soon (vv. 13–14). The last line is touching: “Greet the friends by name” (v. 15). In a short letter about church conflict, John does not forget each person with a name; “friends” (philoi) is the word Jesus uses in John 15:13–15, so believers are friends to each other."
    },
    quote: { ref: "1:14",
      zh: "但盼望快快地見你，我們就當面談論",
      en: "I hope to see you soon, and we will speak face to face" },
    keyVerses: ["1:13", "1:14", "1:15"],
    intro: {
      zh: "「我原有許多事要寫給你，卻不願意用筆墨寫給你，但盼望快快地見你，我們就當面談論。」（1:13-14）和合本有 15 節，WEB 把第 15 節合在第 14 節，所以經文在兩種譯本中節數略有不同。「願你平安」是當時猶太人常見的問安（shalom）。",
      en: "“I had many things to write to you, but I am unwilling to write to you with ink and pen; but I hope to see you soon, and we will speak face to face” (1:13–14). The 和合本 has 15 verses while the WEB joins verse 15 to verse 14, so verse numbers differ slightly between versions. “Peace be to you” is the usual Jewish greeting (shalom)."
    },
    tip: {
      zh: "和合本有 15 節，WEB 把第 15 節合在第 14 節；「願你平安」是當時猶太人常見的問安（shalom）；與二約翰 12 幾乎相同。",
      en: "The 和合本 has 15 verses while the WEB joins verse 15 to 14; “peace be to you” is the usual Jewish greeting (shalom); nearly identical to 2 John 12."
    },
    related: ["elder_to_gaius", "demetrius_good_testimony", "fellow_workers_for_the_truth", "imitate_the_good"]
  }

);
