// 聖經人物卡 · 猶大書 (Jude) — book info + cards.
// Verse text comes from data/jude.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/jude.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Matt 13:55; Mark 6:3; Acts 15; Gen 4, 6; Num 16, 22–24; Exod; Zech 3:2; 2 Pet 2; 1 Enoch 1:9) appear in prose only.
// Flagged rather than decided: whether Jude is the Lord's brother, the relationship with 2 Peter (who used whom), "the Lord" or
// "Jesus" at v. 5 (manuscripts vary), who the "angels who left their domain" are (v. 6), "strange flesh" (v. 7), the source of the
// Michael story (v. 9) and of the Enoch quotation (vv. 14–15; 1 Enoch is not in Protestant canons), and the textual variants
// in vv. 22–23 (two or three groups of people) and in v. 25 ("before all time").

window.BOOKS.push({
  id: "jude",
  zh: "猶大書", en: "Jude", abbr: { zh: "猶", en: "Jude" },
  order: 65, section: { zh: "書信", en: "Epistles" },
  chapters: 1,
  fan: ["jude_servant_of_jesus", "contend_for_the_faith", "able_to_keep_you_from_stumbling"],
  summary: {
    zh: "猶大書只有二十五節。作者自稱是「耶穌基督的僕人，雅各的弟兄猶大」（1 節），本來要寫「同得救恩」，卻「不得不寫信勸你們，要為從前一次交付聖徒的真道竭力地爭辯」（3 節），因為「有些人偷著進來」，把神的恩變作放縱情慾的機會，並且不認主（4 節）。他用舊約的例子警告：出埃及後不信的人、不守本位的天使、所多瑪與蛾摩拉（5-7 節）；用米迦勒的故事對照這些人的狂妄（8-10 節）；用該隱、巴蘭、可拉和一連串意象描述他們（11-13 節）；引用以諾的預言（14-16 節）。然後轉向信徒：記念使徒的話，在真道上造就自己、在聖靈裡禱告、保守自己常在神的愛中，並憐憫、搭救動搖的人（17-23 節）。結尾是整卷新約最著名的頌讚之一：「那能保守你們不失腳……的我們的救主─獨一的神」（24-25 節）。",
    en: "Jude has only twenty-five verses. The author calls himself “a servant of Jesus Christ, and brother of James” (v. 1); he meant to write about “our common salvation” but was “constrained to write to you exhorting you to contend earnestly for the faith which was once for all delivered to the saints” (v. 3), because “certain men crept in secretly,” turning God’s grace into indecency and denying the Master (v. 4). He warns with Old Testament examples: the unbelievers after the exodus, the angels who left their domain, Sodom and Gomorrah (vv. 5–7); contrasts their arrogance with Michael’s restraint (vv. 8–10); describes them with Cain, Balaam, Korah and a string of images (vv. 11–13); and quotes Enoch’s prophecy (vv. 14–16). Then he turns to believers: remember the apostles’ words, build yourselves up on your most holy faith, pray in the Holy Spirit, keep yourselves in God’s love, and have mercy on and rescue those who waver (vv. 17–23). The ending is one of the best-known doxologies in the New Testament: “to him who is able to keep them from stumbling … to God our Savior, who alone is wise” (vv. 24–25)."
  },
  outline: [
    { zh: "猶大問安；為真道竭力爭辯；偷著進來的人；舊約的警戒；米迦勒；該隱、巴蘭、可拉；以諾的預言；造就自己；保守你們不失腳的神", en: "Jude’s greeting; contend for the faith; those who crept in; Old Testament warnings; Michael; Cain, Balaam, Korah; Enoch’s prophecy; building yourselves up; the God who keeps you from stumbling" }
  ],
  notes: {
    zh: "小提示：作者「雅各的弟兄猶大」，傳統認為是耶穌的弟弟之一（馬太福音 13:55），耶路撒冷教會領袖雅各的弟弟；他沒有自稱是主的弟兄，而只稱「耶穌基督的僕人」。猶大書 4-18 節與彼得後書第 2 章有許多相似之處，誰引用誰，學者有不同看法（猶大書較短，常被認為在先）。猶大書引用了不在聖經正典中的作品：以諾一書（14-15 節）；米迦勒的故事（9 節）也見於猶太傳統，是否出於《摩西升天記》，無法確定。",
    en: "Good to know: the author, “Jude, brother of James,” is held by tradition to be one of the Lord’s brothers (Matthew 13:55), brother of James the leader of the Jerusalem church; he does not call himself the Lord’s brother, only “a servant of Jesus Christ.” Jude 4–18 closely parallels 2 Peter 2, and who used whom scholars see differently (Jude, being shorter, is often placed first). Jude cites writings outside the biblical canon: 1 Enoch (vv. 14–15); the story of Michael (v. 9) also appears in Jewish tradition, and whether it comes from the Assumption of Moses cannot be determined."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "jude_servant_of_jesus", book: "jude", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "耶穌基督的僕人猶大", en: "Jude, Servant of Jesus Christ",
    tag: { zh: "雅各的弟兄", en: "Brother of James" },
    role: { zh: "寫信的人（1-2 節）", en: "The letter’s author (vv. 1–2)" },
    ch: [1],
    passages: ["1:1-2"],
    moves: [
      { zh: "被召、蒙愛、蒙保守", en: "Called, Loved, Kept", ref: "1:1",
        dzh: "寫信給那被召、在父神裡蒙愛、為耶穌基督保守的人。",
        den: "to those who are called, sanctified by God the Father, and kept for Jesus Christ:" },
      { zh: "願憐恤、平安、慈愛多多", en: "Mercy, Peace and Love Be Multiplied", ref: "1:2",
        dzh: "願憐恤、平安、慈愛多多地加給你們。",
        den: "Mercy to you and peace and love be multiplied." }
    ],
    traits: [
      { k: "strength", zh: "自稱「耶穌基督的僕人」，而不是耶穌的弟弟（1:1）", en: "Calls himself “servant of Jesus Christ,” not the Lord’s brother (1:1)" },
      { k: "weakness", zh: "他是哪一位猶大，信中沒有說", en: "The letter does not say which Jude he is" }
    ],
    lesson: {
      zh: "猶大沒有利用自己的身份：傳統認為他是耶穌的弟弟（馬太福音 13:55；馬可福音 6:3），他卻只說「耶穌基督的僕人，雅各的弟兄」（1 節）。對讀者的稱呼有三個：被召、蒙愛、為耶穌基督保守的人。這三個詞也預備了全信的主題：讀者在危險中，但他們是蒙保守的（24 節）。",
      en: "Jude does not use his position: tradition holds he was the Lord’s brother (Matthew 13:55; Mark 6:3), yet he says only “servant of Jesus Christ, and brother of James” (v. 1). He describes his readers in three ways: called, loved, kept for Jesus Christ. These three words also prepare the letter’s theme: the readers are in danger, but they are kept (v. 24)."
    },
    quote: { ref: "1:1",
      zh: "耶穌基督的僕人，雅各的弟兄猶大",
      en: "Jude, a servant of Jesus Christ, and brother of James" },
    keyVerses: ["1:1", "1:2", "1:3", "1:17", "1:20", "1:21", "1:24", "1:25"],
    intro: {
      zh: "「耶穌基督的僕人，雅各的弟兄猶大，寫信給那被召、在父神裡蒙愛、為耶穌基督保守的人。」（1:1）傳統認為作者是耶穌的弟弟猶大（馬太福音 13:55），雅各是耶路撒冷教會的領袖（使徒行傳 15:13）。也有學者認為是較晚的作者借用猶大的名，這是一個有不同看法的問題。",
      en: "“Jude, a servant of Jesus Christ, and brother of James, to those who are called, sanctified by God the Father, and kept for Jesus Christ” (1:1). Tradition holds the author is the Lord’s brother Jude (Matthew 13:55), James being the leader of the Jerusalem church (Acts 15:13). Some scholars think a later author used Jude’s name, a question with different views."
    },
    tip: {
      zh: "傳統認為作者是耶穌的弟弟猶大，雅各是耶路撒冷教會的領袖；也有學者認為是較晚的作者借用猶大的名，是有不同看法的問題。",
      en: "Tradition holds the author is the Lord’s brother Jude and James the Jerusalem leader; some scholars think a later author used Jude’s name, a question with different views."
    },
    related: ["contend_for_the_faith", "keep_yourselves_in_gods_love", "able_to_keep_you_from_stumbling", "egypt_angels_and_sodom"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "contend_for_the_faith", book: "jude", no: 2, kind: "other", type: "power", rarity: 5,
    zh: "為真道竭力地爭辯", en: "Contend Earnestly for the Faith",
    tag: { zh: "從前一次交付聖徒的真道", en: "Once for All Delivered to the Saints" },
    role: { zh: "寫信的原因（3-4 節）", en: "Why Jude writes (vv. 3–4)" },
    ch: [1],
    passages: ["1:3-4"],
    moves: [
      { zh: "竭力地爭辯", en: "Contend Earnestly", ref: "1:3",
        dzh: "要為從前一次交付聖徒的真道竭力地爭辯。",
        den: "to contend earnestly for the faith which was once for all delivered to the saints." },
      { zh: "偷著進來的人", en: "Those Who Crept In", ref: "1:4",
        dzh: "有些人偷著進來，將我們神的恩變作放縱情慾的機會。",
        den: "certain men crept in secretly… turning the grace of our God into indecency" }
    ],
    traits: [
      { k: "strength", zh: "「竭力地爭辯」，動詞帶有運動場上拼搏的意思（1:3）", en: "“Contend earnestly,” a verb with the sense of an athlete’s struggle (1:3)" },
      { k: "weakness", zh: "原本要寫「同得救恩」，卻因危機而改變主題（1:3）", en: "He meant to write on “our common salvation” but crisis changed his subject (1:3)" }
    ],
    lesson: {
      zh: "猶大本來想寫一封談「同得救恩」的信，卻「不得不」改寫成一封警告信（1:3）。「爭辯」的方向有兩面：是「為真道」，而不是為了爭辯。「從前一次交付」說明信仰有一個已經交付的內容，不是每一代重新發明；而危險是「偷著進來」的人，他們不是公開反對教會，而是在教會裡面，把「神的恩」變成「放縱情慾的機會」，並且不認「獨一的主宰」（1:4）。",
      en: "Jude wanted to write about “our common salvation” but was “constrained” to write a warning (v. 3). “Contend” has two sides: it is “for the faith,” not for the sake of argument. “Once for all delivered” says the faith has content already given, not reinvented by each generation; the danger is those who “crept in secretly,” not openly opposing the church but inside it, turning “the grace of our God” into “indecency” and denying “our only Master” (v. 4)."
    },
    quote: { ref: "1:3",
      zh: "要為從前一次交付聖徒的真道竭力地爭辯",
      en: "contend earnestly for the faith which was once for all delivered to the saints" },
    keyVerses: ["1:3", "1:4"],
    intro: {
      zh: "「親愛的弟兄啊，我想盡心寫信給你們，論我們同得救恩的時候，就不得不寫信勸你們，要為從前一次交付聖徒的真道竭力地爭辯。」（1:3）「真道」（faith）在這裡指信仰的內容，而不是個人的信心。1:4 「不認獨一的主宰─我們（或譯：和我們）主耶穌基督」可以讀為一位（主宰即耶穌）或兩位，各譯本略有不同。",
      en: "“Beloved, while I was very eager to write to you about our common salvation, I was constrained to write to you exhorting you to contend earnestly for the faith which was once for all delivered to the saints” (1:3). “The faith” here means the content of belief, not personal trust. 1:4 (“denying our only Master, God, and Lord, Jesus Christ”) can be read as one person (Jesus as Master) or two; translations differ slightly."
    },
    tip: {
      zh: "「真道」在這裡指信仰的內容，不是個人的信心；4 節「獨一的主宰─我們主耶穌基督」可讀為一位或兩位，各譯本略有不同。",
      en: "“The faith” here means the content of belief, not personal trust; “our only Master, God, and Lord, Jesus Christ” (v. 4) can be read as one person or two, and translations differ slightly."
    },
    related: ["jude_servant_of_jesus", "egypt_angels_and_sodom", "cain_balaam_and_korah", "keep_yourselves_in_gods_love"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "egypt_angels_and_sodom", book: "jude", no: 3, kind: "other", type: "beast", rarity: 4,
    zh: "出埃及、天使與所多瑪", en: "Egypt, the Angels and Sodom",
    tag: { zh: "雖然都知道，我卻仍要提醒你們", en: "Though You Already Know This, I Desire to Remind You" },
    role: { zh: "三個舊約的警戒（5-7 節）", en: "Three Old Testament warnings (vv. 5–7)" },
    ch: [1],
    passages: ["1:5-7"],
    moves: [
      { zh: "救了又滅絕不信的", en: "Saved, Then Destroyed the Unbelieving", ref: "1:5",
        dzh: "主救了他的百姓出埃及地，後來就把那些不信的滅絕了。",
        den: "the Lord, having saved a people out of the land of Egypt, afterward destroyed those who didn’t believe." },
      { zh: "永火的刑罰，作為鑑戒", en: "The Punishment of Eternal Fire, an Example", ref: "1:7",
        dzh: "所多瑪、蛾摩拉和周圍城邑，就受永火的刑罰，作為鑑戒。",
        den: "Sodom and Gomorrah… are shown as an example, suffering the punishment of eternal fire." }
    ],
    traits: [
      { k: "strength", zh: "三個例子：救恩之後也可能失落（1:5-7）", en: "Three examples: even after rescue one can be lost (1:5–7)" },
      { k: "weakness", zh: "這三個例子的細節，解釋不一", en: "The details of these three examples are read differently" }
    ],
    lesson: {
      zh: "猶大用三個舊約例子警告：被救出埃及的百姓，後來因不信而滅亡（民數記 14）；不守本位的天使被鎖鍊拘留，等候大日的審判（1:6）；所多瑪、蛾摩拉因放縱情慾，成為永火刑罰的鑑戒（創世記 19）。共同的重點是：蒙過神恩典的，也可能因不信與放縱而失落。這三個例子不是要讀者恐懼，而是要「提醒」：「這一切的事，你們雖然都知道，我卻仍要提醒你們」（1:5）。",
      en: "Jude warns with three Old Testament examples: the people rescued from Egypt who later perished in unbelief (Numbers 14); the angels who did not keep their domain, kept in bonds for the judgment of the great day (v. 6); Sodom and Gomorrah, given over to sexual immorality, an example of eternal fire (Genesis 19). The common point: those who have received God’s grace can also be lost through unbelief and indulgence. The three examples are meant not to frighten but to “remind”: “though you already know this, I desire to remind you” (v. 5)."
    },
    quote: { ref: "1:5",
      zh: "主救了他的百姓出埃及地，後來就把那些不信的滅絕了",
      en: "the Lord, having saved a people out of the land of Egypt, afterward destroyed those who didn’t believe" },
    keyVerses: ["1:5", "1:6", "1:7"],
    intro: {
      zh: "「從前主救了他的百姓出埃及地，後來就把那些不信的滅絕了。」（1:5）「主」在 1:5 有古抄本作「耶穌」，這是一個抄本的差異。1:6 的「不守本位的天使」，常被讀為創世記 6:1-4 的故事（也見於以諾一書），也有人讀為撒旦的墮落；1:7「逆性的情慾」（原文「別樣的肉體」）具體指甚麼，也有不同讀法。",
      en: "“Now I desire to remind you, though you already know this, that the Lord, having saved a people out of the land of Egypt, afterward destroyed those who didn’t believe” (1:5). Some manuscripts read “Jesus” rather than “the Lord” in 1:5, a manuscript difference. “Angels who didn’t keep their first domain” (1:6) are often read as the story of Genesis 6:1–4 (also in 1 Enoch), though some read the fall of Satan; what “strange flesh” (1:7) specifically means is also read differently."
    },
    tip: {
      zh: "1:5「主」有古抄本作「耶穌」；1:6 的「不守本位的天使」常被讀為創世記 6:1-4（也見於以諾一書），也有讀為撒旦的墮落；1:7「逆性的情慾」（原文「別樣的肉體」）具體指甚麼，有不同讀法。",
      en: "Some manuscripts read “Jesus” for “the Lord” (1:5); “angels who didn’t keep their domain” (1:6) are often read as Genesis 6:1–4 (also in 1 Enoch) though some read the fall of Satan; what “strange flesh” (1:7) specifically means is read differently."
    },
    related: ["contend_for_the_faith", "michael_and_the_devil", "cain_balaam_and_korah", "jude_servant_of_jesus"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "michael_and_the_devil", book: "jude", no: 4, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "米迦勒與魔鬼爭辯", en: "Michael and the Devil",
    tag: { zh: "主責備你吧！", en: "May the Lord Rebuke You!" },
    role: { zh: "天使長（8-10 節）", en: "The archangel (vv. 8–10)" },
    ch: [1],
    names: ["米迦勒"], enNames: ["Michael"],
    moves: [
      { zh: "尚且不敢用毀謗的話", en: "Dared Not Bring an Abusive Condemnation", ref: "1:9",
        dzh: "天使長米迦勒為摩西的屍首與魔鬼爭辯的時候，尚且不敢用毀謗的話罪責他",
        den: "But Michael, the archangel, when contending with the devil and arguing about the body of Moses, dared not bring against him an abusive condemnation" },
      { zh: "主責備你吧！", en: "May the Lord Rebuke You!", ref: "1:9",
        dzh: "只說：「主責備你吧！」",
        den: "but said, “May the Lord rebuke you!”" }
    ],
    traits: [
      { k: "strength", zh: "最強大的天使也不敢憑自己的權柄責罵（1:9）", en: "Even the greatest angel dared not rebuke on his own authority (1:9)" },
      { k: "weakness", zh: "這個故事不在舊約中，來源不確定", en: "The story is not in the Old Testament and its source is uncertain" }
    ],
    lesson: {
      zh: "猶大用米迦勒的故事對照那些「毀謗在尊位的」人（1:8）。天使長在與魔鬼爭辯時，「尚且不敢用毀謗的話罪責他，只說：『主責備你吧！』」（1:9）；而這些人卻「毀謗他們所不知道的」（1:10）。重點不在天使的故事，而在一個態度：即使面對真正的邪惡，我們也不憑自己的權柄，而是交給主。這也是一個警告：不要隨便對自己不了解的屬靈事物下斷語。",
      en: "Jude uses the story of Michael to contrast with those who “slander celestial beings” (v. 8). The archangel, contending with the devil, “dared not bring against him an abusive condemnation, but said, ‘May the Lord rebuke you!’” (v. 9); these men “speak evil of whatever things they don’t know” (v. 10). The point is not the angel story but an attitude: even before real evil we do not act on our own authority but hand it to the Lord. It also warns against casually pronouncing on spiritual matters we do not understand."
    },
    quote: { ref: "1:9",
      zh: "尚且不敢用毀謗的話罪責他，只說：「主責備你吧！」",
      en: "dared not bring against him an abusive condemnation, but said, “May the Lord rebuke you!”" },
    keyVerses: ["1:8", "1:9", "1:10"],
    intro: {
      zh: "「天使長米迦勒為摩西的屍首與魔鬼爭辯的時候，尚且不敢用毀謗的話罪責他，只說：『主責備你吧！』」（1:9）這個故事不在舊約中，教會傳統（如奧利金）說它來自《摩西升天記》，但這卷書的現存抄本沒有這一段，無法確定。「主責備你吧」的話與撒迦利亞書 3:2 類似。米迦勒也見於但以理書 10:13、21；12:1 和啟示錄 12:7。",
      en: "“But Michael, the archangel, when contending with the devil and arguing about the body of Moses, dared not bring against him an abusive condemnation, but said, ‘May the Lord rebuke you!’” (1:9). The story is not in the Old Testament; church tradition (such as Origen) said it comes from the Assumption of Moses, but the surviving copies of that work lack the passage, so it cannot be determined. “May the Lord rebuke you” is similar to Zechariah 3:2. Michael also appears in Daniel 10:13, 21; 12:1 and Revelation 12:7."
    },
    tip: {
      zh: "這個故事不在舊約中，教會傳統說它來自《摩西升天記》，但現存抄本沒有這一段，無法確定；「主責備你吧」與撒迦利亞書 3:2 類似。",
      en: "The story is not in the Old Testament; church tradition said it comes from the Assumption of Moses, but the surviving copies lack the passage, so it cannot be determined; “May the Lord rebuke you” is similar to Zechariah 3:2."
    },
    related: ["egypt_angels_and_sodom", "cain_balaam_and_korah", "enoch_prophesied", "contend_for_the_faith"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "cain_balaam_and_korah", book: "jude", no: 5, kind: "other", type: "scheme", rarity: 4,
    zh: "該隱、巴蘭與可拉", en: "Cain, Balaam and Korah",
    tag: { zh: "沒有雨的雲彩，沒有果子的樹", en: "Clouds Without Water, Trees Without Fruit" },
    role: { zh: "三個人與一串意象（11-13 節）", en: "Three men and a string of images (vv. 11–13)" },
    ch: [1],
    passages: ["1:11-13"],
    moves: [
      { zh: "該隱、巴蘭、可拉", en: "The Way of Cain, the Error of Balaam, Korah’s Rebellion", ref: "1:11",
        dzh: "走了該隱的道路，又為利往巴蘭的錯謬裡直奔，並在可拉的背叛中滅亡了。",
        den: "they went in the way of Cain, and ran riotously in the error of Balaam for hire, and perished in Korah’s rebellion." },
      { zh: "沒有雨的雲彩", en: "Clouds Without Water", ref: "1:12",
        dzh: "他們作牧人，只知餵養自己；是沒有雨的雲彩，被風飄蕩。",
        den: "shepherds who without fear feed themselves; clouds without water, carried along by winds;" }
    ],
    traits: [
      { k: "strength", zh: "每個意象都指向「許諾卻沒有給予」（1:12-13）", en: "Every image points to “promised but not given” (1:12–13)" },
      { k: "weakness", zh: "三個舊約人物，各代表一種錯誤（1:11）", en: "Three Old Testament figures, each standing for one error (1:11)" }
    ],
    lesson: {
      zh: "三個舊約人物各有一種錯誤：該隱，嫉妒與殺害（創世記 4）；巴蘭，為利而傳（民數記 22-24）；可拉，背叛神所立的領袖（民數記 16）。然後是一串自然的意象：「礁石」「沒有雨的雲彩」「沒有果子的樹」「海裡的狂浪」「流蕩的星」（1:12-13）。每一個都有外表，卻沒有內容：有雲沒有雨，有樹沒有果，有星卻沒有軌道。這是一幅「許諾而不給予」的畫像。",
      en: "Three Old Testament figures each stand for one error: Cain, envy and killing (Genesis 4); Balaam, preaching for profit (Numbers 22–24); Korah, rebelling against God’s appointed leaders (Numbers 16). Then a string of images from nature: “hidden rocky reefs,” “clouds without water,” “autumn trees without fruit,” “wild waves of the sea,” “wandering stars” (vv. 12–13). Each has an appearance but no substance: clouds without rain, trees without fruit, stars without an orbit. It is a portrait of promising without giving."
    },
    quote: { ref: "1:11",
      zh: "走了該隱的道路，又為利往巴蘭的錯謬裡直奔，並在可拉的背叛中滅亡了",
      en: "they went in the way of Cain, and ran riotously in the error of Balaam for hire, and perished in Korah’s rebellion" },
    keyVerses: ["1:11", "1:12", "1:13"],
    intro: {
      zh: "「他們有禍了！因為走了該隱的道路，又為利往巴蘭的錯謬裡直奔，並在可拉的背叛中滅亡了。」（1:11）1:12「愛席」指早期教會的共同聚餐（愛筵），與聖餐有關；「礁石」（或譯：玷污）是原文的兩種讀法。「流蕩的星」可能指以諾一書中的墮落的星，也可能指彗星或行星，有不同讀法。",
      en: "“Woe to them! For they went in the way of Cain, and ran riotously in the error of Balaam for hire, and perished in Korah’s rebellion” (1:11). The “love feasts” of 1:12 are the early church’s common meals, linked with the Lord’s Supper; “rocky reefs” (or “blemishes”) are two readings of the Greek. The “wandering stars” may refer to the fallen stars of 1 Enoch, or to comets or planets, read differently."
    },
    tip: {
      zh: "1:12「愛席」指早期教會的共同聚餐；「礁石」（或譯：玷污）是原文的兩種讀法；「流蕩的星」可能指以諾一書中墮落的星，也可能指彗星或行星。",
      en: "The “love feasts” (1:12) are the early church’s common meals; “rocky reefs” (or “blemishes”) are two readings of the Greek; the “wandering stars” may refer to the fallen stars of 1 Enoch or to comets or planets."
    },
    related: ["egypt_angels_and_sodom", "michael_and_the_devil", "enoch_prophesied", "contend_for_the_faith"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "enoch_prophesied", book: "jude", no: 6, kind: "person", type: "vision", rarity: 4,
    zh: "預言的以諾", en: "Enoch Prophesied",
    tag: { zh: "主帶著他的千萬聖者降臨", en: "The Lord Came with Ten Thousands of His Holy Ones" },
    role: { zh: "亞當的七世孫（14-16 節）", en: "The seventh from Adam (vv. 14–16)" },
    ch: [1],
    names: ["以諾"], enNames: ["Enoch"],
    moves: [
      { zh: "要在眾人身上行審判", en: "To Execute Judgment on All", ref: "1:14-15",
        dzh: "看哪，主帶著他的千萬聖者降臨，要在眾人身上行審判。",
        den: "Behold, the Lord came with ten thousands of his holy ones, to execute judgment on all" },
      { zh: "私下議論，常發怨言", en: "Murmurers and Complainers", ref: "1:16",
        dzh: "這些人是私下議論，常發怨言的，隨從自己的情慾而行。",
        den: "These are murmurers and complainers, walking after their lusts" }
    ],
    traits: [
      { k: "strength", zh: "舊約中與神同行、被接去的人（創世記 5:24）", en: "The man who walked with God and was taken (Genesis 5:24)" },
      { k: "weakness", zh: "猶大引用的話來自不在正典的《以諾一書》", en: "The words Jude quotes come from 1 Enoch, outside the canon" }
    ],
    lesson: {
      zh: "猶大引用「亞當的七世孫以諾」的預言：主要降臨，審判一切不敬虔的人（1:14-15）。以諾在創世記 5:24 是「與神同行」的人，後來成為猶太傳統中許多啟示文學的名字。猶大不是在說《以諾一書》整卷都是聖經，只是在引用其中一句合乎真理的話；使徒保羅（使徒行傳 17:28）也曾引用異教詩人。審判的重點不在「敵人被毀」，而在神自己的公義：主要「證實」他們一切不敬虔的事。",
      en: "Jude quotes the prophecy of “Enoch, the seventh from Adam”: the Lord is coming to judge all the ungodly (vv. 14–15). In Genesis 5:24 Enoch is the man who “walked with God,” and later his name attached to much Jewish apocalyptic writing. Jude is not saying all of 1 Enoch is Scripture, only quoting one saying that agrees with truth, as Paul quoted pagan poets (Acts 17:28). The judgment’s focus is not the enemies’ destruction but God’s own justice: the Lord will “convict” them of all their ungodly deeds."
    },
    quote: { ref: "1:14",
      zh: "亞當的七世孫以諾，曾預言這些人說",
      en: "Enoch, the seventh from Adam, prophesied" },
    keyVerses: ["1:14", "1:15", "1:16"],
    intro: {
      zh: "「亞當的七世孫以諾，曾預言這些人說：『看哪，主帶著他的千萬聖者降臨，要在眾人身上行審判。』」（1:14-15）這段話與《以諾一書》1:9 相近。《以諾一書》不在新教與天主教的正典中，但衣索比亞正教會把它列入。猶大的引用，是否表示他把它看為受感的經文，各傳統有不同看法。",
      en: "“About these also Enoch, the seventh from Adam, prophesied, saying, ‘Behold, the Lord came with ten thousands of his holy ones, to execute judgment on all’” (1:14–15). These words are close to 1 Enoch 1:9. 1 Enoch is not in the Protestant or Catholic canons, but the Ethiopian Orthodox church includes it. Whether Jude’s quotation means he regarded it as inspired Scripture traditions see differently."
    },
    tip: {
      zh: "這段話與《以諾一書》1:9 相近；《以諾一書》不在新教與天主教正典中，但衣索比亞正教會把它列入；猶大的引用是否表示他視為受感的經文，各傳統有不同看法。",
      en: "These words are close to 1 Enoch 1:9, which is not in Protestant or Catholic canons but is in the Ethiopian Orthodox canon; whether Jude’s quotation means he regarded it as inspired traditions see differently."
    },
    related: ["cain_balaam_and_korah", "michael_and_the_devil", "keep_yourselves_in_gods_love", "egypt_angels_and_sodom"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "keep_yourselves_in_gods_love", book: "jude", no: 7, kind: "other", type: "love", rarity: 4,
    zh: "保守自己常在神的愛中", en: "Keep Yourselves in God’s Love",
    tag: { zh: "在至聖的真道上造就自己", en: "Build Up Yourselves on Your Most Holy Faith" },
    role: { zh: "信徒該做的事（17-23 節）", en: "What believers are to do (vv. 17–23)" },
    ch: [1],
    passages: ["1:17-23"],
    moves: [
      { zh: "造就自己，聖靈裡禱告", en: "Build Up Yourselves, Pray in the Spirit", ref: "1:20",
        dzh: "你們卻要在至聖的真道上造就自己，在聖靈裡禱告，",
        den: "But you, beloved, keep building up yourselves on your most holy faith, praying in the Holy Spirit." },
      { zh: "憐憫與搭救", en: "Have Compassion; Snatch Them from the Fire", ref: "1:22-23",
        dzh: "有些人存疑心，你們要憐憫他們；有些人你們要從火中搶出來",
        den: "On some have compassion, making a distinction, and some save, snatching them out of the fire with fear" }
    ],
    traits: [
      { k: "strength", zh: "三重動作：造就、禱告、保守，仰望（1:20-21）", en: "A threefold action: build, pray, keep, and look (1:20–21)" },
      { k: "weakness", zh: "22-23 節的抄本差異很大，不知是兩種還是三種人", en: "Manuscripts differ widely in vv. 22–23, two or three groups" }
    ],
    lesson: {
      zh: "猶大用「但你們」轉向讀者（1:17、20）：他們要「記念使徒從前所說的話」（1:17），預先知道末世會有好譏誚的人。然後是四個動作：在至聖的真道上造就自己、在聖靈裡禱告、保守自己常在神的愛中、仰望主耶穌基督的憐憫直到永生（1:20-21）；三位一體的神都在這裡（聖靈、神、基督）。最後是對別人的責任：憐憫存疑心的，搭救從火中的，存懼怕的心憐憫其他人（1:22-23）。",
      en: "Jude turns to his readers with “But you” (vv. 17, 20): they are to “remember the words spoken before by the apostles,” knowing that mockers would come in the last time (v. 17). Then four actions: build up yourselves on your most holy faith, pray in the Holy Spirit, keep yourselves in God’s love, look for the mercy of our Lord Jesus Christ to eternal life (vv. 20–21); the triune God is present here (Spirit, God, Christ). Finally, responsibility for others: have compassion on those who doubt, snatch some from the fire, and have mercy on others with fear (vv. 22–23)."
    },
    quote: { ref: "1:21",
      zh: "保守自己常在神的愛中，仰望我們主耶穌基督的憐憫，直到永生",
      en: "Keep yourselves in God’s love, looking for the mercy of our Lord Jesus Christ to eternal life" },
    keyVerses: ["1:17", "1:18", "1:19", "1:20", "1:21", "1:22", "1:23"],
    intro: {
      zh: "「親愛的弟兄啊，你們卻要在至聖的真道上造就自己，在聖靈裡禱告，保守自己常在神的愛中，仰望我們主耶穌基督的憐憫，直到永生。」（1:20-21）22-23 節的抄本差異很大：有的抄本分為兩類人，有的分為三類人，所以和合本、WEB 與其他譯本的句式略有不同。「保守自己」與 24 節「那能保守你們」的神並不矛盾：信徒的責任與神的恩典同在。",
      en: "“But you, beloved, keep building up yourselves on your most holy faith, praying in the Holy Spirit. Keep yourselves in God’s love, looking for the mercy of our Lord Jesus Christ to eternal life” (1:20–21). Manuscripts differ widely at vv. 22–23: some divide people into two groups, some into three, so the 和合本, WEB and other translations read slightly differently. “Keep yourselves” does not contradict “him who is able to keep” in v. 24: the believer’s responsibility and God’s grace go together."
    },
    tip: {
      zh: "22-23 節的抄本差異很大：有的分為兩類人，有的分為三類人，各譯本略有不同；「保守自己」與 24 節「那能保守你們」的神並不矛盾。",
      en: "Manuscripts differ widely at vv. 22–23: some divide people into two groups, some into three, and translations differ slightly; “keep yourselves” does not contradict “him who is able to keep” in v. 24."
    },
    related: ["contend_for_the_faith", "able_to_keep_you_from_stumbling", "enoch_prophesied", "jude_servant_of_jesus"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "able_to_keep_you_from_stumbling", book: "jude", no: 8, kind: "other", type: "heaven", rarity: 5,
    zh: "那能保守你們不失腳的", en: "Him Who Is Able to Keep You from Stumbling",
    tag: { zh: "歡歡喜喜站在他榮耀之前", en: "To Present You Faultless Before His Glory in Great Joy" },
    role: { zh: "結尾的頌讚（24-25 節）", en: "The closing doxology (vv. 24–25)" },
    ch: [1],
    passages: ["1:24-25"],
    moves: [
      { zh: "能保守你們不失腳", en: "Able to Keep You from Stumbling", ref: "1:24",
        dzh: "那能保守你們不失腳、叫你們無瑕無疵、歡歡喜喜站在他榮耀之前的",
        den: "him who is able to keep them from stumbling, and to present you faultless before the presence of his glory in great joy" },
      { zh: "榮耀、威嚴、能力、權柄", en: "Glory, Majesty, Dominion and Power", ref: "1:25",
        dzh: "願榮耀、威嚴、能力、權柄，因我們的主耶穌基督歸與他",
        den: "to God our Savior, who alone is wise, be glory and majesty, dominion and power, both now and forever. Amen." }
    ],
    traits: [
      { k: "strength", zh: "從「不失腳」到「站在他榮耀之前」的整個路程（1:24）", en: "The whole path from “not stumbling” to “standing before his glory” (1:24)" },
      { k: "weakness", zh: "「萬古以前」一語有抄本差異（1:25）", en: "“Before all time” has a manuscript difference (1:25)" }
    ],
    lesson: {
      zh: "整封警告信以一個頌讚結束，這是新約中最被愛用的結尾之一。「那能保守你們不失腳」（1:24）：整卷書都在談危險、偷著進來的人、審判；到了最後，重點不是我們能守住，而是「他能保守」。從不失腳到「無瑕無疵」，再到「歡歡喜喜站在他榮耀之前」，是整條路程。「獨一的神」「我們的救主」，榮耀、威嚴、能力、權柄「因我們的主耶穌基督」歸與他，從萬古以前、現今，直到永遠（1:25）。",
      en: "This warning letter ends with a doxology, one of the most beloved endings in the New Testament. “Him who is able to keep you from stumbling” (v. 24): the whole letter speaks of danger, infiltrators and judgment; at the end the point is not that we can hold on but that “he is able to keep.” From not stumbling to “faultless” to “standing before his glory in great joy” is the whole journey. To “God our Savior, who alone is wise” through “our Lord Jesus Christ” be glory, majesty, dominion and power, now and forever (v. 25)."
    },
    quote: { ref: "1:24",
      zh: "那能保守你們不失腳、叫你們無瑕無疵、歡歡喜喜站在他榮耀之前",
      en: "him who is able to keep them from stumbling, and to present you faultless before the presence of his glory in great joy" },
    keyVerses: ["1:24", "1:25"],
    intro: {
      zh: "「那能保守你們不失腳、叫你們無瑕無疵、歡歡喜喜站在他榮耀之前的我們的救主─獨一的神，願榮耀、威嚴、能力、權柄，因我們的主耶穌基督歸與他，從萬古以前並現今，直到永永遠遠。阿們！」（1:24-25）WEB 沒有「從萬古以前」（before all time），和合本有，這是抄本的差異。「獨一的神」「我們的救主」，與提摩太前書 1:17 與提多書 3:4 的稱呼類似。",
      en: "“Now to him who is able to keep them from stumbling, and to present you faultless before the presence of his glory in great joy, to God our Savior, who alone is wise, be glory and majesty, dominion and power, both now and forever. Amen” (1:24–25). The WEB lacks “before all time” (found in the 和合本), a manuscript difference. “The only God” and “our Savior” resemble 1 Timothy 1:17 and Titus 3:4."
    },
    tip: {
      zh: "和合本有「從萬古以前」，WEB 沒有，是抄本的差異；「獨一的神」「我們的救主」與提摩太前書 1:17、提多書 3:4 的稱呼類似。",
      en: "The 和合本 has “before all time” while the WEB lacks it, a manuscript difference; “the only God” and “our Savior” resemble 1 Timothy 1:17 and Titus 3:4."
    },
    related: ["keep_yourselves_in_gods_love", "jude_servant_of_jesus", "contend_for_the_faith", "enoch_prophesied"]
  }

);
