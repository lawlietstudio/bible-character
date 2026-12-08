// 聖經人物卡 · 提摩太後書 (2 Timothy) — book info + cards.
// Verse text comes from data/2timothy.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/2timothy.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Acts 16:1; 1 Tim 4:14; Phil 2:17; Ps 22:21; Exod 7) appear in prose only.
// Flagged rather than decided: authorship of the Pastoral Letters, "what I have committed" (1:12), the prayer for Onesiphorus
// (1:16-18), "many witnesses" (2:2), the faithful saying (2:11-13), "the resurrection has already happened" (2:18), "vessels"
// (2:20-21), "last days" and Jannes and Jambres (3:1-9), "God-breathed" (3:16), "the lion's mouth" and the first defense (4:16-17).

window.BOOKS.push({
  id: "2timothy",
  zh: "提摩太後書", en: "2 Timothy", abbr: { zh: "提後", en: "2 Tim" },
  order: 55, section: { zh: "書信", en: "Epistles" },
  chapters: 4,
  fan: ["fought_the_good_fight", "god_breathed_scripture", "stir_up_the_gift"],
  summary: {
    zh: "提摩太後書常被視為保羅最後的一封信：他再次被囚（1:8、16-17；2:9），預料自己離世的時候到了（4:6），寫信給他「親愛的兒子」提摩太，要他趕緊來（4:9、21）。信的語氣是私人的，不是行政的：提醒提摩太把神所賜的恩賜「再如火挑旺起來」（1:6），不要以福音為恥（1:8）；在基督的恩典上剛強，把所聽見的交託忠心的人（2:1-2）；作無愧的工人（2:15）；住在所學習的聖經裡（3:14-17）；務要傳道（4:2）。最後是保羅自己的見證：「那美好的仗我已經打過了，當跑的路我已經跑盡了，所信的道我已經守住了」（4:7）。",
    en: "2 Timothy is often seen as Paul’s last letter: imprisoned again (1:8, 16–17; 2:9), expecting that the time of his departure has come (4:6), he writes to his “beloved child” Timothy and asks him to come quickly (4:9, 21). Its tone is personal, not administrative: remind Timothy to “stir up the gift of God” (1:6), not to be ashamed of the gospel (1:8); to be strong in Christ’s grace and entrust what he has heard to faithful men (2:1–2); to be an approved workman (2:15); to remain in the Scriptures he has learned (3:14–17); to preach the word (4:2). It ends with Paul’s own testimony: “I have fought the good fight. I have finished the course. I have kept the faith” (4:7)."
  },
  outline: [
    { zh: "感謝；提摩太的信心與恩賜；不要以福音為恥；阿尼色弗", en: "Thanks; Timothy’s faith and gift; not ashamed of the gospel; Onesiphorus" },
    { zh: "在恩典上剛強；精兵、運動員、農夫；神的道不被捆綁；作無愧的工人", en: "Strong in grace; soldier, athlete, farmer; God’s word not chained; an approved workman" },
    { zh: "末世的危險；聖經是神所默示的；從小明白聖經", en: "Dangerous last days; Scripture is God-breathed; known from infancy" },
    { zh: "務要傳道；那美好的仗我已經打過了；最後的囑咐與問安", en: "Preach the word; the good fight fought; last requests and greetings" }
  ],
  notes: {
    zh: "小提示：提摩太後書與提摩太前書、提多書合稱「教牧書信」。傳統認為是保羅所寫；許多學者因詞彙、文體而質疑，主張是保羅的門徒以他的名所寫，或由秘書執筆。這裡按經文自稱的作者呈現（1:1）。保羅在使徒行傳之後的處境（再次被囚、「初次申訴」）經文沒有詳細說明，教會傳統說他最後在羅馬殉道。",
    en: "Good to know: 2 Timothy belongs with 1 Timothy and Titus as the Pastoral Letters. Tradition holds Paul wrote them; many scholars question this because of vocabulary and style, proposing a disciple wrote in his name or a secretary composed them. This follows the author the text names (1:1). Paul’s situation after Acts (a new imprisonment, a “first defense”) is not detailed in the text, and church tradition says he was finally martyred in Rome."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "paul_last_letter", book: "2timothy", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "獄中最後寫信的保羅", en: "Paul’s Last Letter",
    tag: { zh: "你要趕緊在冬天以前到我這裡來", en: "Come Before Winter" },
    role: { zh: "被囚的老使徒", en: "The imprisoned old apostle" },
    ch: [1, 4],
    passages: ["1:1-5", "4:21-22"],
    moves: [
      { zh: "記念你的眼淚", en: "Remembering Your Tears", ref: "1:4",
        dzh: "記念你的眼淚，晝夜切切地想要見你，好叫我滿心快樂。",
        den: "Longing to see you, remembering your tears, that I may be filled with joy;" },
      { zh: "趕緊在冬天以前來", en: "Come Before Winter", ref: "4:21",
        dzh: "你要趕緊在冬天以前到我這裡來。有友布羅、布田、利奴、革老底亞，和眾弟兄都問你安。",
        den: "Be diligent to come before winter. Eubulus salutes you, as do Pudens, Linus, Claudia, and all the brothers." }
    ],
    traits: [
      { k: "strength", zh: "在獄中仍不住地為提摩太祈禱（1:3）", en: "Even in prison unceasingly remembers Timothy in prayer (1:3)" },
      { k: "weakness", zh: "「我離世的時候到了」（4:6）", en: "“The time of my departure has come” (4:6)" }
    ],
    lesson: {
      zh: "這封信的保羅是一位老人：被捆鎖「像犯人一樣」（2:9），預料離世的時候到了（4:6），許多人離棄了他（1:15；4:10、16），但仍有忠心的朋友（1:16；4:11）。他不寫教會的組織，而寫私人的話：我記念你的眼淚，我想見你，趕緊來，請把我的外衣和書卷帶來。信的核心是：要剛強、要忠心、要把所託付的守住。",
      en: "The Paul of this letter is an old man: chained “as a criminal” (2:9), expecting that the time of his departure has come (4:6), many have deserted him (1:15; 4:10, 16), yet faithful friends remain (1:16; 4:11). He does not write about church organization but personal words: I remember your tears, I long to see you, come quickly, bring my cloak and books. The core: be strong, be faithful, guard what is entrusted."
    },
    quote: { ref: "4:21",
      zh: "你要趕緊在冬天以前到我這裡來",
      en: "Be diligent to come before winter" },
    keyVerses: ["1:1", "1:2", "1:3", "1:4", "1:8", "2:9", "4:6", "4:9", "4:21", "4:22"],
    intro: {
      zh: "「奉神旨意，照著在基督耶穌裡生命的應許，作基督耶穌使徒的保羅，寫信給我親愛的兒子提摩太。」（1:1-2）1:17 說阿尼色弗在羅馬找到他；4:16 提到「初次申訴」。保羅在使徒行傳之後的處境，經文沒有詳細說明。這封信與提摩太前書、提多書合稱「教牧書信」，作者是否保羅，學者有不同看法。",
      en: "“Paul, an apostle of Jesus Christ through the will of God, according to the promise of the life which is in Christ Jesus, to Timothy, my beloved child” (1:1–2). 1:17 says Onesiphorus found him in Rome; 4:16 mentions a “first defense.” Paul’s situation after Acts is not detailed in the text. With 1 Timothy and Titus it forms the “Pastoral Letters,” whose authorship scholars see differently."
    },
    tip: {
      zh: "教牧書信的作者是否保羅，學者有不同看法；「初次申訴」（4:16）與保羅在使徒行傳之後的處境，經文沒有說明，教會傳統說他最後在羅馬殉道。",
      en: "Whether Paul wrote the Pastoral Letters scholars see differently; the “first defense” (4:16) and Paul’s situation after Acts the text does not explain, and church tradition says he was martyred in Rome."
    },
    related: ["lois_and_eunice", "stir_up_the_gift", "fought_the_good_fight", "lord_stood_by_me"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "lois_and_eunice", book: "2timothy", no: 2, kind: "person", type: "love", rarity: 3,
    zh: "羅以和友尼基", en: "Lois and Eunice",
    tag: { zh: "先在你外祖母和你母親心裡的無偽之信", en: "The Sincere Faith That Lived First in Your Grandmother and Mother" },
    role: { zh: "提摩太的外祖母與母親（1:5）", en: "Timothy’s grandmother and mother (1:5)" },
    ch: [1],
    names: ["羅以", "友尼基"], enNames: ["Lois", "Eunice"],
    moves: [
      { zh: "無偽之信", en: "Sincere Faith", ref: "1:5",
        dzh: "想到你心裡無偽之信，這信是先在你外祖母羅以和你母親友尼基心裡的，我深信也在你的心裡。",
        den: "Having been reminded of the sincere faith that is in you; which lived first in your grandmother Lois, and your mother Eunice, and, I am persuaded, in you also." },
      { zh: "從小明白聖經", en: "Scriptures from Infancy", ref: "3:15",
        dzh: "並且知道你是從小明白聖經，這聖經能使你因信基督耶穌，有得救的智慧。",
        den: "From infancy, you have known the holy Scriptures which are able to make you wise for salvation through faith, which is in Christ Jesus." }
    ],
    traits: [
      { k: "strength", zh: "三代的信：羅以、友尼基、提摩太（1:5）", en: "Three generations of faith: Lois, Eunice, Timothy (1:5)" },
      { k: "identity", zh: "使徒行傳 16:1 說提摩太的母親是信主的猶太婦人，父親是希臘人", en: "Acts 16:1 says Timothy’s mother was a believing Jewish woman and his father a Greek" }
    ],
    lesson: {
      zh: "保羅在監牢裡回想提摩太的信心，想到的是他的家：這信「先在你外祖母羅以和你母親友尼基心裡」。信心常常是一代傳一代，在日常的家中：提摩太「從小明白聖經」（3:15）。兩位婦女只在這裡被提到名字，卻在聖經裡留下了一句話。",
      en: "In prison Paul remembers Timothy’s faith and thinks of his family: this faith “lived first in your grandmother Lois and your mother Eunice.” Faith is often passed down generation to generation in ordinary homes: Timothy “from infancy” knew the holy Scriptures (3:15). The two women are named only here, yet left a line in the Bible."
    },
    quote: { ref: "1:5",
      zh: "這信是先在你外祖母羅以和你母親友尼基心裡的",
      en: "which lived first in your grandmother Lois, and your mother Eunice" },
    keyVerses: ["1:3", "1:4", "1:5", "3:14", "3:15"],
    intro: {
      zh: "「想到你心裡無偽之信，這信是先在你外祖母羅以和你母親友尼基心裡的，我深信也在你的心裡。」（1:5）「羅以」「友尼基」只在這裡出現。使徒行傳 16:1 說提摩太的母親是信主的猶太婦人，父親是希臘人，一般認為就是友尼基，但使徒行傳沒有說出她的名字。3:15 的「聖經」指舊約。",
      en: "“Having been reminded of the sincere faith that is in you; which lived first in your grandmother Lois, and your mother Eunice, and, I am persuaded, in you also” (1:5). “Lois” and “Eunice” appear only here. Acts 16:1 says Timothy’s mother was a believing Jewish woman and his father a Greek, generally taken to be Eunice, though Acts does not give her name. “Scriptures” in 3:15 means the Old Testament."
    },
    tip: {
      zh: "「羅以」「友尼基」只在這裡出現；友尼基與使徒行傳 16:1 提摩太的母親，一般認為是同一人，但使徒行傳沒有說出她的名字。",
      en: "“Lois” and “Eunice” appear only here; Eunice is generally taken to be the mother of Acts 16:1, though Acts does not name her."
    },
    related: ["paul_last_letter", "stir_up_the_gift", "god_breathed_scripture", "onesiphorus"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "stir_up_the_gift", book: "2timothy", no: 3, kind: "other", type: "power", rarity: 5,
    zh: "將恩賜再如火挑旺起來", en: "Stir Up the Gift",
    tag: { zh: "神賜給我們，不是膽怯的心，乃是剛強、仁愛、謹守的心", en: "A Spirit of Power, Love and Self-Control" },
    role: { zh: "不要以福音為恥（1:6-14）", en: "Not ashamed of the gospel (1:6–14)" },
    ch: [1],
    passages: ["1:6-14"],
    moves: [
      { zh: "如火挑旺起來", en: "Stir Up the Gift", ref: "1:6",
        dzh: "為此我提醒你，使你將神藉我按手所給你的恩賜再如火挑旺起來。",
        den: "For this cause, I remind you that you should stir up the gift of God which is in you through the laying on of my hands." },
      { zh: "不是膽怯的心", en: "Not a Spirit of Fear", ref: "1:7",
        dzh: "因為神賜給我們，不是膽怯的心，乃是剛強、仁愛、謹守的心。",
        den: "For God didn’t give us a spirit of fear, but of power, love, and self-control." }
    ],
    traits: [
      { k: "strength", zh: "「神救了我們，……不是按我們的行為，乃是按他的旨意和恩典」（1:9）", en: "“God saved us… not according to our works, but according to his own purpose and grace” (1:9)" },
      { k: "weakness", zh: "「不要以給我們的主作見證為恥，也不要以我這為主被囚的為恥」（1:8）", en: "“Don’t be ashamed of the testimony of our Lord, nor of me his prisoner” (1:8)" }
    ],
    lesson: {
      zh: "提摩太看來有些膽怯（參 1:7-8），保羅的回應不是責備，而是提醒。恩賜像火，要挑旺；神所賜的不是膽怯的靈，是剛強、仁愛、謹守的靈（1:7）。不要以福音和被囚的保羅為恥，要「與我為福音同受苦難」。力量的根據是福音本身：神救了我們，是出於他的恩典，基督「已經把死廢去，……將不能壞的生命彰顯出來」（1:9-10）；而保羅說：「我知道我所信的是誰。」（1:12）",
      en: "Timothy seems somewhat timid (compare 1:7–8), and Paul’s response is not rebuke but reminder. A gift is like a fire to be fanned; what God gave is not a spirit of fear but of power, love and self-control (1:7). Do not be ashamed of the gospel or of Paul the prisoner, but “endure hardship for the Good News.” The basis of strength is the gospel itself: God saved us by his grace, and Christ “abolished death, and brought life and immortality to light” (1:9–10); and Paul says: “I know him whom I have believed” (1:12)."
    },
    quote: { ref: "1:12",
      zh: "因為知道我所信的是誰，也深信他能保全我所交付他的",
      en: "I know him whom I have believed, and I am persuaded that he is able to guard that which I have committed to him" },
    keyVerses: ["1:6", "1:7", "1:8", "1:9", "1:10", "1:12", "1:13", "1:14"],
    intro: {
      zh: "「為此我提醒你，使你將神藉我按手所給你的恩賜再如火挑旺起來。」（1:6）1:12「他能保全我所交付他的」，和合本附注「或譯：他所交託我的」，原文可指保羅交給神的（自己的生命與事奉），或神交給保羅的（福音），有不同讀法。1:13-14 說：「你從我聽的那純正話語的規模……常常守著」，「靠著那住在我們裡面的聖靈牢牢地守著」。",
      en: "“For this cause, I remind you that you should stir up the gift of God which is in you through the laying on of my hands” (1:6). In 1:12, “that which I have committed to him,” the 和合本 margin gives “that which he has committed to me”: the Greek can mean what Paul entrusted to God (his life and ministry) or what God entrusted to Paul (the gospel). 1:13–14: “Hold the pattern of sound words… guard through the Holy Spirit who dwells in us.”"
    },
    tip: {
      zh: "1:12「我所交付他的」可指保羅交給神的，或神交給保羅的（和合本附注），學者有不同讀法；1:6「藉我按手」與提摩太前書 4:14「眾長老按手」如何對上，也有不同看法。",
      en: "“That which I have committed to him” (1:12) as what Paul entrusted to God or what God entrusted to Paul (the 和合本 margin) is read differently; how 1:6, “through my hands,” fits 1 Timothy 4:14, “the elders’ hands,” is also debated."
    },
    related: ["paul_last_letter", "lois_and_eunice", "soldier_athlete_farmer", "word_not_chained"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "onesiphorus", book: "2timothy", no: 4, kind: "person", type: "love", rarity: 3,
    zh: "阿尼色弗", en: "Onesiphorus",
    tag: { zh: "他屢次使我暢快，不以我的鎖鍊為恥", en: "He Often Refreshed Me and Was Not Ashamed of My Chain" },
    role: { zh: "在羅馬找到保羅的朋友（1:15-18）", en: "The friend who found Paul in Rome (1:15–18)" },
    ch: [1, 4],
    names: ["阿尼色弗"], enNames: ["Onesiphorus"],
    moves: [
      { zh: "不以我的鎖鍊為恥", en: "Not Ashamed of My Chain", ref: "1:16",
        dzh: "願主憐憫阿尼色弗一家的人；因他屢次使我暢快，不以我的鎖鍊為恥，",
        den: "May the Lord grant mercy to the house of Onesiphorus, for he often refreshed me, and was not ashamed of my chain," },
      { zh: "殷勤地找我", en: "Sought Me Diligently", ref: "1:17",
        dzh: "反倒在羅馬的時候，殷勤地找我，並且找著了。",
        den: "But when he was in Rome, he sought me diligently, and found me" }
    ],
    traits: [
      { k: "strength", zh: "在以弗所也「多多地服事」保羅（1:18）", en: "At Ephesus too “in how many things he served” (1:18)" },
      { k: "identity", zh: "與「凡在亞細亞的人都離棄我」形成對比（1:15）", en: "A contrast to “all who are in Asia turned away from me” (1:15)" }
    ],
    lesson: {
      zh: "保羅在這封信裡寫了一些「離棄」他的人（腓吉路、黑摩其尼，1:15），也寫了一位沒有離棄他的：阿尼色弗。他不以保羅的鎖鍊為恥（這是 1:8 要提摩太做的事），在羅馬「殷勤地找我，並且找著了」；在被囚的人很容易被遺忘的城市裡，找到一個囚犯是要花力氣的。保羅為他和他一家求主的憐憫。",
      en: "Paul writes of some who deserted him (Phygelus and Hermogenes, 1:15), and of one who did not: Onesiphorus. He was not ashamed of Paul’s chain (what 1:8 asks of Timothy), and in Rome “sought me diligently, and found me”; in a city where prisoners are easily forgotten, finding one takes effort. Paul asks the Lord’s mercy on him and his household."
    },
    quote: { ref: "1:16",
      zh: "他屢次使我暢快，不以我的鎖鍊為恥",
      en: "he often refreshed me, and was not ashamed of my chain" },
    keyVerses: ["1:15", "1:16", "1:17", "1:18", "4:19"],
    intro: {
      zh: "「願主憐憫阿尼色弗一家的人；因他屢次使我暢快，不以我的鎖鍊為恥。」（1:16）4:19 又問「阿尼色弗一家的人」安。1:18 則單獨為阿尼色弗求「他在那日得主的憐憫」。有人因此推測他已去世，經文沒有說明，後世也有人以此為據討論為死者祈禱，各傳統看法不同。",
      en: "“May the Lord grant mercy to the house of Onesiphorus, for he often refreshed me, and was not ashamed of my chain” (1:16). 4:19 greets “the house of Onesiphorus.” 1:18 asks mercy for him alone “in that day.” Some infer he had died; the text does not say, and later traditions differ on using this for prayer for the dead."
    },
    tip: {
      zh: "保羅為「阿尼色弗一家的人」求憐憫（1:16；4:19），而 1:18 單獨為他求「在那日」得憐憫，有人推測他已去世；經文沒有說明，後世對為死者祈禱的看法各傳統不同。",
      en: "Paul asks mercy for “the house of Onesiphorus” (1:16; 4:19) and in 1:18 for him alone “in that day,” and some infer he had died; the text does not say, and traditions differ on prayer for the dead."
    },
    related: ["paul_last_letter", "lois_and_eunice", "lord_stood_by_me", "stir_up_the_gift"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "soldier_athlete_farmer", book: "2timothy", no: 5, kind: "other", type: "power", rarity: 3,
    zh: "精兵、運動員、農夫", en: "Soldier, Athlete, Farmer",
    tag: { zh: "要交託那忠心能教導別人的人", en: "Commit It to Faithful Men Who Will Teach Others" },
    role: { zh: "剛強與傳承（2:1-7）", en: "Strength and handing on (2:1–7)" },
    ch: [2],
    passages: ["2:1-7"],
    moves: [
      { zh: "交託忠心的人", en: "Commit to Faithful Men", ref: "2:2",
        dzh: "你在許多見證人面前聽見我所教訓的，也要交託那忠心能教導別人的人。",
        den: "The things which you have heard from me among many witnesses, commit the same to faithful men, who will be able to teach others also." },
      { zh: "基督耶穌的精兵", en: "A Good Soldier of Christ Jesus", ref: "2:3-4",
        dzh: "你要和我同受苦難，好像基督耶穌的精兵。凡在軍中當兵的，不將世務纏身，好叫那招他當兵的人喜悅。",
        den: "Endure hardship as a good soldier of Christ Jesus. No soldier on duty entangles himself in the affairs of life, that he may please the one who enrolled him." }
    ],
    traits: [
      { k: "strength", zh: "要「在基督耶穌的恩典上剛強起來」（2:1）", en: "“Be strengthened in the grace that is in Christ Jesus” (2:1)" },
      { k: "weakness", zh: "要「和我同受苦難」（2:3）", en: "To “endure hardship” with Paul (2:3)" }
    ],
    lesson: {
      zh: "剛強的來源不在自己，而在「基督耶穌的恩典」（2:1）。然後是傳承的四代：保羅→提摩太→忠心的人→別人（2:2）。三個比喻各有一個重點：士兵專一，不被世務纏身；運動員守規矩；農夫勞苦，先得糧食（2:4-6）。保羅說：「我所說的話，你要思想，因為凡事主必給你聰明。」（2:7）",
      en: "The source of strength is not oneself but “the grace that is in Christ Jesus” (2:1). Then a chain of four generations: Paul → Timothy → faithful men → others (2:2). Each of three images has a point: the soldier’s focus, unentangled; the athlete’s keeping the rules; the farmer’s labor and first share (2:4–6). Paul says: “Consider what I say, and may the Lord give you understanding in all things” (2:7)."
    },
    quote: { ref: "2:2",
      zh: "你在許多見證人面前聽見我所教訓的，也要交託那忠心能教導別人的人",
      en: "commit the same to faithful men, who will be able to teach others also" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:7"],
    intro: {
      zh: "「我兒啊，你要在基督耶穌的恩典上剛強起來。」（2:1）「許多見證人」是提摩太受教或按立的場合，還是許多人聽過保羅的教導，經文沒有說明。三個比喻（2:4-6）分別強調專一、守規矩、勞苦，不需要硬把它們拼成一個教義。",
      en: "“You therefore, my child, be strengthened in the grace that is in Christ Jesus” (2:1). Whether “many witnesses” means the occasion of Timothy’s instruction or ordination, or many who heard Paul’s teaching, the text does not say. The three images (2:4–6) stress focus, rules and labor, and need not be forced into one doctrine."
    },
    tip: {
      zh: "「許多見證人」（2:2）是提摩太受教或按立的場合，還是許多人聽過保羅的教導，經文沒有說明；三個比喻各自強調專一、守規矩、勞苦。",
      en: "“Many witnesses” (2:2) as the occasion of Timothy’s teaching or ordination or many who heard Paul the text does not say; each of the three images stresses focus, rules or labor."
    },
    related: ["stir_up_the_gift", "word_not_chained", "approved_workman", "paul_last_letter"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "word_not_chained", book: "2timothy", no: 6, kind: "other", type: "faith", rarity: 5,
    zh: "神的道卻不被捆綁", en: "God’s Word Is Not Chained",
    tag: { zh: "我們縱然失信，他仍是可信的", en: "If We Are Faithless, He Remains Faithful" },
    role: { zh: "記念耶穌基督（2:8-13）", en: "Remember Jesus Christ (2:8–13)" },
    ch: [2],
    passages: ["2:8-13"],
    moves: [
      { zh: "神的道不被捆綁", en: "The Word Isn’t Chained", ref: "2:9",
        dzh: "我為這福音受苦難，甚至被捆綁，像犯人一樣。然而神的道卻不被捆綁。",
        den: "In which I suffer hardship to the point of chains as a criminal. But God’s word isn’t chained." },
      { zh: "他仍是可信的", en: "He Remains Faithful", ref: "2:13",
        dzh: "我們縱然失信，他仍是可信的，因為他不能背乎自己。",
        den: "If we are faithless, he remains faithful. For he can’t deny himself." }
    ],
    traits: [
      { k: "strength", zh: "「我為選民凡事忍耐」（2:10）", en: "“I endure all things for the chosen ones’ sake” (2:10)" },
      { k: "weakness", zh: "「像犯人一樣」被捆綁（2:9）", en: "In chains “as a criminal” (2:9)" }
    ],
    lesson: {
      zh: "保羅先叫提摩太「記念耶穌基督乃是大衛的後裔，他從死裡復活」（2:8）：福音在兩句話裡。然後是反差：保羅被捆綁，像犯人，「然而神的道卻不被捆綁」（2:9）。為了這個，他凡事忍耐。接著是一首「可信的話」：同死同活，忍耐同作王，不認他、他也不認我們，而最後一句是：「我們縱然失信，他仍是可信的。」",
      en: "Paul first has Timothy “remember Jesus Christ, risen from the dead, of the offspring of David” (2:8): the gospel in two clauses. Then the contrast: Paul is chained like a criminal, “But God’s word isn’t chained” (2:9). For this he endures all things. Then a “trustworthy saying”: die with him, live with him; endure, reign with him; deny him, he denies us; and the last line: “If we are faithless, he remains faithful.”"
    },
    quote: { ref: "2:9",
      zh: "然而神的道卻不被捆綁",
      en: "God’s word isn’t chained" },
    keyVerses: ["2:8", "2:9", "2:10", "2:11", "2:12", "2:13"],
    intro: {
      zh: "「你要記念耶穌基督乃是大衛的後裔，他從死裡復活，正合乎我所傳的福音。」（2:8）2:11-13 的「有可信的話說」常被視為一首早期教會的詩歌，共四組對句。「我們若不認他，他也必不認我們」與「我們縱然失信，他仍是可信的」兩句如何相連，各傳統有不同讀法：前者是警告，後者是恩典。",
      en: "“Remember Jesus Christ, risen from the dead, of the offspring of David, according to my Good News” (2:8). “This saying is trustworthy” (2:11–13) is often seen as an early church hymn with four couplets. How “if we deny him, he also will deny us” and “if we are faithless, he remains faithful” fit together traditions read differently: the one a warning, the other grace."
    },
    tip: {
      zh: "2:11-13 常被視為早期教會的詩歌；「若不認他，他也必不認我們」與「縱然失信，他仍是可信的」如何相連（警告與恩典），各傳統有不同讀法；2:10「選民」的意思也有不同解釋。",
      en: "2:11–13 is often seen as an early church hymn; how “if we deny him, he will deny us” and “if we are faithless, he remains faithful” fit (warning and grace) traditions read differently; “the chosen ones” (2:10) is also explained differently."
    },
    related: ["stir_up_the_gift", "soldier_athlete_farmer", "approved_workman", "fought_the_good_fight"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "approved_workman", book: "2timothy", no: 7, kind: "other", type: "wisdom", rarity: 4,
    zh: "作無愧的工人", en: "An Approved Workman",
    tag: { zh: "按著正意分解真理的道", en: "Properly Handling the Word of Truth" },
    role: { zh: "不要為言語爭辯（2:14-26）", en: "Don’t quarrel over words (2:14–26)" },
    ch: [2],
    passages: ["2:14-26"],
    moves: [
      { zh: "作無愧的工人", en: "A Workman Not Ashamed", ref: "2:15",
        dzh: "你當竭力在神面前得蒙喜悅，作無愧的工人，按著正意分解真理的道。",
        den: "Give diligence to present yourself approved by God, a workman who doesn’t need to be ashamed, properly handling the Word of Truth." },
      { zh: "主的僕人不可爭競", en: "The Lord’s Servant Must Not Quarrel", ref: "2:24-25",
        dzh: "然而主的僕人不可爭競，只要溫溫和和地待眾人，善於教導，存心忍耐，用溫柔勸戒那抵擋的人；",
        den: "The Lord’s servant must not quarrel, but be gentle towards all, able to teach, patient, in gentleness correcting those who oppose him:" }
    ],
    traits: [
      { k: "strength", zh: "「神堅固的根基立住了」（2:19）", en: "“God’s firm foundation stands” (2:19)" },
      { k: "weakness", zh: "許米乃和腓理徒說「復活的事已過」，敗壞好些人的信心（2:17-18）", en: "Hymenaeus and Philetus say “the resurrection is already past,” overthrowing some’s faith (2:17–18)" }
    ],
    lesson: {
      zh: "「不可為言語爭辯」（2:14、23），因為這只敗壞聽的人，像毒瘡越爛越大（2:16-17）。真正的標準是「神堅固的根基」，上面有兩句印記：「主認識誰是他的人」和「凡稱呼主名的人總要離開不義」（2:19）。主的僕人要自潔、逃避少年的私慾、追求公義、信德、仁愛、和平，並且溫柔地勸戒抵擋的人，盼望他們悔改（2:21-25）。",
      en: "“Don’t argue about words” (2:14, 23), since it only subverts hearers, spreading like gangrene (2:16–17). The real standard is “God’s firm foundation,” with two seals: “The Lord knows those who are his” and “Let every one who names the name of the Lord depart from unrighteousness” (2:19). The Lord’s servant purges himself, flees youthful lusts, pursues righteousness, faith, love and peace, and gently corrects opponents hoping for repentance (2:21–25)."
    },
    quote: { ref: "2:15",
      zh: "作無愧的工人，按著正意分解真理的道",
      en: "a workman who doesn’t need to be ashamed, properly handling the Word of Truth" },
    keyVerses: ["2:14", "2:15", "2:16", "2:17", "2:18", "2:19", "2:20", "2:21", "2:22", "2:23", "2:24", "2:25"],
    intro: {
      zh: "「你當竭力在神面前得蒙喜悅，作無愧的工人，按著正意分解真理的道。」（2:15）「分解」（orthotomeo）原意是「筆直地切開」。2:18 說許米乃和腓理徒「說復活的事已過」：具體指甚麼，經文沒有說明，可能是把復活理解為屬靈的重生。2:20-21 的大戶人家有金器銀器，也有木器瓦器。",
      en: "“Give diligence to present yourself approved by God, a workman who doesn’t need to be ashamed, properly handling the Word of Truth” (2:15). “Properly handling” (orthotomeo) is literally “cutting straight.” 2:18 says Hymenaeus and Philetus say “the resurrection is already past”: what exactly the text does not say, perhaps understanding resurrection as spiritual rebirth. The large house of 2:20–21 has vessels of gold and silver, wood and clay."
    },
    tip: {
      zh: "「復活的事已過」（2:18）具體指甚麼，經文沒有說明；2:20-21「器皿」指教會中不同的人，還是個人生命的品質，各傳統有不同讀法。",
      en: "What “the resurrection is already past” (2:18) means the text does not say; “vessels” (2:20–21) as different people in the church or the quality of one’s life traditions read differently."
    },
    related: ["soldier_athlete_farmer", "word_not_chained", "form_of_godliness", "preach_the_word"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "form_of_godliness", book: "2timothy", no: 8, kind: "other", type: "scheme", rarity: 3,
    zh: "有敬虔的外貌，卻背了敬虔的實意", en: "A Form of Godliness",
    tag: { zh: "末世必有危險的日子來到", en: "In the Last Days, Grievous Times Will Come" },
    role: { zh: "末世的人（3:1-9）", en: "People of the last days (3:1–9)" },
    ch: [3],
    passages: ["3:1-9"],
    moves: [
      { zh: "危險的日子", en: "Grievous Times", ref: "3:1-2",
        dzh: "你該知道，末世必有危險的日子來到。因為那時，人要專顧自己，貪愛錢財，自誇，狂傲",
        den: "But know this, that in the last days, grievous times will come. For men will be lovers of self, lovers of money, boastful, arrogant," },
      { zh: "敬虔的外貌", en: "A Form of Godliness", ref: "3:5",
        dzh: "有敬虔的外貌，卻背了敬虔的實意；這等人你要躲開。",
        den: "Holding a form of godliness, but having denied its power. Turn away from these, also." }
    ],
    traits: [
      { k: "strength", zh: "「他們的愚昧必在眾人面前顯露出來」（3:9）", en: "“Their folly will be evident to all men” (3:9)" },
      { k: "weakness", zh: "「常常學習，終久不能明白真道」（3:7）", en: "“Always learning, and never able to come to the knowledge of the truth” (3:7)" }
    ],
    lesson: {
      zh: "這一串十八個詞的名單，核心是顛倒的愛：愛己、愛錢財、愛宴樂，卻「不愛神」（3:2-4）。最可怕的是：「有敬虔的外貌，卻背了敬虔的實意」（3:5）。保羅說「末世」，在新約裡常指基督來了以後的整個時代，所以這不是遙遠的未來，而是他們當時已經面對的人。",
      en: "This list of eighteen terms has a core of inverted love: love of self, money and pleasure, but “not lovers of God” (3:2–4). Most frightening: “holding a form of godliness, but having denied its power” (3:5). “Last days” in the New Testament often means the whole era since Christ came, so this is not a distant future but people they were already facing."
    },
    quote: { ref: "3:5",
      zh: "有敬虔的外貌，卻背了敬虔的實意",
      en: "holding a form of godliness, but having denied its power" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6", "3:7", "3:8", "3:9"],
    intro: {
      zh: "「你該知道，末世必有危險的日子來到。」（3:1）3:6 說「那偷進人家、牢籠無知婦女的」，這句的處境，各讀法不同，不能用來概括所有女性。3:8 提到雅尼和佯庇，名字不見於舊約，出自猶太傳統，是對埃及術士（參出埃及記 7 章）的稱呼。",
      en: "“But know this, that in the last days, grievous times will come” (3:1). 3:6, “creep into houses, and take captive gullible women,” has a setting read differently, and cannot be applied to all women. 3:8 mentions Jannes and Jambres, names not in the Old Testament but from Jewish tradition for the Egyptian magicians (compare Exodus 7)."
    },
    tip: {
      zh: "「雅尼和佯庇」（3:8）的名字不見於舊約，出自猶太傳統；3:6「無知婦女」的處境與用意，各讀法不同；「末世」指保羅當時已進入的時期，還是專指將來，也有不同讀法。",
      en: "“Jannes and Jambres” (3:8) are not named in the Old Testament but come from Jewish tradition; the setting and intent of “gullible women” (3:6) is read differently; “last days” as the period already begun or only the future is also read differently."
    },
    related: ["approved_workman", "preach_the_word", "god_breathed_scripture", "paul_last_letter"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "god_breathed_scripture", book: "2timothy", no: 9, kind: "other", type: "wisdom", rarity: 5,
    zh: "聖經都是神所默示的", en: "All Scripture Is God-Breathed",
    tag: { zh: "叫屬神的人得以完全，預備行各樣的善事", en: "That the Man of God May Be Complete" },
    role: { zh: "聖經與持守（3:10-17）", en: "Scripture and perseverance (3:10–17)" },
    ch: [3],
    passages: ["3:10-17"],
    moves: [
      { zh: "凡要敬虔度日的也要受逼迫", en: "All Who Desire to Live Godly", ref: "3:12",
        dzh: "不但如此，凡立志在基督耶穌裡敬虔度日的也都要受逼迫。",
        den: "Yes, and all who desire to live godly in Christ Jesus will suffer persecution." },
      { zh: "聖經都是神所默示的", en: "All Scripture Is God-Breathed", ref: "3:16",
        dzh: "聖經都是神所默示的，於教訓、督責、使人歸正、教導人學義都是有益的，",
        den: "Every Scripture is God-breathed and profitable for teaching, for reproof, for correction, and for instruction in righteousness," }
    ],
    traits: [
      { k: "strength", zh: "「你是從小明白聖經」（3:15）", en: "“From infancy, you have known the holy Scriptures” (3:15)" },
      { k: "weakness", zh: "「作惡的和迷惑人的，必越久越惡」（3:13）", en: "“Evil men and impostors will grow worse and worse” (3:13)" }
    ],
    lesson: {
      zh: "保羅先說自己的榜樣：服從我的教訓、品行、忍耐，以及在安提阿、以哥念、路司得的逼迫（3:10-11）；又說「凡立志在基督耶穌裡敬虔度日的也都要受逼迫」（3:12）。對提摩太的勸勉是持守：「但你所學習的，所確信的，要存在心裡；因為你知道是跟誰學的」（3:14）。他從小明白的聖經，能使他有得救的智慧；聖經都是神所默示的，使屬神的人得以完全（3:15-17）。",
      en: "Paul first gives his own example: follow my teaching, conduct and endurance, and the persecutions at Antioch, Iconium and Lystra (3:10–11); and “all who desire to live godly in Christ Jesus will suffer persecution” (3:12). His exhortation to Timothy is to remain: “remain in the things which you have learned and have been assured of, knowing from whom you have learned them” (3:14). The Scriptures he knew from infancy can make him wise for salvation; all Scripture is God-breathed so that the man of God may be complete (3:15–17)."
    },
    quote: { ref: "3:16",
      zh: "聖經都是神所默示的，於教訓、督責、使人歸正",
      en: "Every Scripture is God-breathed and profitable for teaching, for reproof, for correction" },
    keyVerses: ["3:10", "3:11", "3:12", "3:13", "3:14", "3:15", "3:16", "3:17"],
    intro: {
      zh: "「但你已經服從了我的教訓、品行、志向、信心、寬容、愛心、忍耐。」（3:10）3:16「神所默示」的原文是 theopneustos，字面是「神所吹出的」。和合本附注：「或譯：凡神所默示的聖經」。這裡的「聖經」主要指舊約；是否已包括新約的文書，有不同看法。",
      en: "“But you did follow my teaching, conduct, purpose, faith, patience, love, steadfastness” (3:10). “God-breathed” in 3:16 is theopneustos, literally “breathed out by God.” The 和合本 margin reads “every Scripture inspired by God.” “Scripture” here mainly means the Old Testament; whether it already included New Testament writings is read differently."
    },
    tip: {
      zh: "3:16 可譯為「聖經都是神所默示的」或「凡神所默示的聖經」（和合本附注）；「默示」說的是聖經的來源，各傳統對它的涵義（無誤、無謬、權威）有不同說明；這裡的「聖經」主要指舊約，是否已包括新約文書，也有不同看法。",
      en: "3:16 can be rendered “All Scripture is God-breathed” or “Every God-breathed Scripture” (the 和合本 margin); “inspired” speaks of the source, and traditions explain its implications (inerrancy, infallibility, authority) differently; “Scripture” here mainly means the Old Testament, with whether it already included the New Testament writings debated."
    },
    related: ["lois_and_eunice", "approved_workman", "preach_the_word", "fought_the_good_fight"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "preach_the_word", book: "2timothy", no: 10, kind: "other", type: "power", rarity: 4,
    zh: "務要傳道", en: "Preach the Word",
    tag: { zh: "無論得時不得時", en: "In Season and Out of Season" },
    role: { zh: "莊嚴的囑咐（4:1-5）", en: "The solemn charge (4:1–5)" },
    ch: [4],
    passages: ["4:1-5"],
    moves: [
      { zh: "務要傳道", en: "Preach the Word", ref: "4:2",
        dzh: "務要傳道，無論得時不得時，總要專心，並用百般的忍耐、各樣的教訓責備人，警戒人，勸勉人。",
        den: "Preach the word; be urgent in season and out of season; reprove, rebuke, and exhort, with all patience and teaching." },
      { zh: "耳朵發癢", en: "Itching Ears", ref: "4:3",
        dzh: "因為時候要到，人必厭煩純正的道理，耳朵發癢，就隨從自己的情慾增添好些師傅，",
        den: "For the time will come when they will not listen to the sound doctrine, but, having itching ears, will heap up for themselves teachers after their own lusts;" }
    ],
    traits: [
      { k: "strength", zh: "「做傳道的工夫，盡你的職分」（4:5）", en: "“Do the work of an evangelist, and fulfill your ministry” (4:5)" },
      { k: "weakness", zh: "人必「掩耳不聽真道，偏向荒渺的言語」（4:4）", en: "People will “turn away their ears from the truth, and turn away to fables” (4:4)" }
    ],
    lesson: {
      zh: "囑咐是在最鄭重的場合下給的：「我在神面前，並在將來審判活人死人的基督耶穌面前」（4:1）。內容是：傳道，無論得時不得時，要專心，並用忍耐和教訓責備、警戒、勸勉。保羅預見一個人們不聽純正道理的時候：因為「耳朵發癢」，隨從自己的情慾增添師傅（4:3-4）。提摩太要「凡事謹慎，忍受苦難，做傳道的工夫」（4:5）。",
      en: "The charge is given in the most solemn setting: “before God and the Lord Jesus Christ, who will judge the living and the dead” (4:1). The content: preach the word, in season and out of season, be urgent, reprove, rebuke and exhort with patience and teaching. Paul foresees a time when people will not listen to sound doctrine: “having itching ears,” they heap up teachers after their lusts (4:3–4). Timothy is to “be sober in all things, suffer hardship, do the work of an evangelist” (4:5)."
    },
    quote: { ref: "4:2",
      zh: "務要傳道，無論得時不得時，總要專心",
      en: "preach the word; be urgent in season and out of season" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:5"],
    intro: {
      zh: "「我在神面前，並在將來審判活人死人的基督耶穌面前，憑著他的顯現和他的國度囑咐你：務要傳道。」（4:1-2）「耳朵發癢」是只愛聽合自己意思的教導，這是對任何時代都適用的警告，不是只針對某一種教導。4:5「做傳道的工夫」，原文是「做福音傳揚者的工作」。",
      en: "“I command you therefore before God and the Lord Jesus Christ, who will judge the living and the dead at his appearing and his Kingdom: preach the word” (4:1–2). “Itching ears” means wanting only teaching that agrees with one’s own desires, a warning for every age, not only one kind of teaching. “Do the work of an evangelist” (4:5) is “do the work of a gospel-proclaimer.”"
    },
    tip: {
      zh: "「耳朵發癢」（4:3）說的是只愛聽合己意的教導，是對任何時代的警告，不是專指某一種教導；4:1 的誓言語氣（神、基督、他的顯現與國度）也見於提摩太前書 6:13-14。",
      en: "“Itching ears” (4:3) is about wanting only agreeable teaching, a warning for any age, not one type of teaching; the oath-like tone of 4:1 (God, Christ, his appearing and Kingdom) also appears in 1 Timothy 6:13–14."
    },
    related: ["approved_workman", "god_breathed_scripture", "form_of_godliness", "fought_the_good_fight"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "fought_the_good_fight", book: "2timothy", no: 11, kind: "other", type: "heaven", rarity: 5,
    zh: "那美好的仗我已經打過了", en: "I Have Fought the Good Fight",
    tag: { zh: "有公義的冠冕為我存留", en: "There Is Stored Up for Me the Crown of Righteousness" },
    role: { zh: "保羅的告別（4:6-8）", en: "Paul’s farewell (4:6–8)" },
    ch: [4],
    passages: ["4:6-8"],
    moves: [
      { zh: "我離世的時候到了", en: "The Time of My Departure", ref: "4:6",
        dzh: "我現在被澆奠，我離世的時候到了。",
        den: "For I am already being offered, and the time of my departure has come." },
      { zh: "打過、跑盡、守住", en: "Fought, Finished, Kept", ref: "4:7",
        dzh: "那美好的仗我已經打過了，當跑的路我已經跑盡了，所信的道我已經守住了。",
        den: "I have fought the good fight. I have finished the course. I have kept the faith." }
    ],
    traits: [
      { k: "strength", zh: "「有公義的冠冕為我存留」（4:8）", en: "“There is stored up for me the crown of righteousness” (4:8)" },
      { k: "weakness", zh: "「我現在被澆奠」（4:6）", en: "“I am already being offered” (4:6)" }
    ],
    lesson: {
      zh: "這是保羅書信裡最安靜的一段。他不是在誇耀，而是在交帳：仗打過了，路跑盡了，道守住了（4:7）。他說自己「被澆奠」，像酒澆在祭物上；他的「離世」（原文有拆帳棚、解船纜的意思）到了。他望向前面：有公義的冠冕存留，由「按著公義審判的主」在那日賜給他；「不但賜給我，也賜給凡愛慕他顯現的人」（4:8）。",
      en: "This is the quietest passage in Paul’s letters. He is not boasting but giving account: the fight fought, the course finished, the faith kept (4:7). He says he is “being offered,” like wine poured on a sacrifice; his “departure” (a word for striking a tent or loosing a ship’s mooring) has come. He looks ahead: a crown of righteousness is stored up, to be given by “the Lord, the righteous judge” on that day; “not to me only, but also to all those who have loved his appearing” (4:8)."
    },
    quote: { ref: "4:7",
      zh: "那美好的仗我已經打過了，當跑的路我已經跑盡了，所信的道我已經守住了",
      en: "I have fought the good fight. I have finished the course. I have kept the faith" },
    keyVerses: ["4:6", "4:7", "4:8"],
    intro: {
      zh: "「我現在被澆奠，我離世的時候到了。」（4:6）「被澆奠」是舊約祭祀把酒澆在祭物上的圖像（參腓立比書 2:17）；「離世」（analusis）原文有「解開」的意思，可指拆帳棚或解開船纜。保羅最後的結局，聖經沒有記載，教會傳統說他在羅馬殉道。",
      en: "“For I am already being offered, and the time of my departure has come” (4:6). “Being offered” is the image of wine poured on a sacrifice in Old Testament offerings (compare Philippians 2:17); “departure” (analusis) means “loosing,” of a tent or a ship’s mooring. Paul’s final end is not recorded in Scripture, and church tradition says he was martyred in Rome."
    },
    tip: {
      zh: "「被澆奠」是舊約祭祀把酒澆在祭物上的圖像（參腓立比書 2:17）；「離世」原文有「解開（帳棚、船纜）」的意思；保羅最後的結局，聖經沒有記載。",
      en: "“Being offered” is the image of a drink offering poured out (compare Philippians 2:17); “departure” means “loosing” (a tent or ship’s moorings); Paul’s final end is not recorded in Scripture."
    },
    related: ["paul_last_letter", "lord_stood_by_me", "preach_the_word", "word_not_chained"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "lord_stood_by_me", book: "2timothy", no: 12, kind: "other", type: "faith", rarity: 4,
    zh: "惟有主站在我旁邊", en: "The Lord Stood by Me",
    tag: { zh: "獨有路加在我這裡", en: "Only Luke Is with Me" },
    role: { zh: "最後的請求與見證（4:9-22）", en: "Final requests and testimony (4:9–22)" },
    ch: [4],
    passages: ["4:9-22"],
    moves: [
      { zh: "獨有路加在我這裡", en: "Only Luke Is with Me", ref: "4:11",
        dzh: "獨有路加在我這裡。你來的時候，要把馬可帶來，因為他在傳道的事上於我有益處。",
        den: "Only Luke is with me. Take Mark, and bring him with you, for he is useful to me for service." },
      { zh: "惟有主站在我旁邊", en: "The Lord Stood by Me", ref: "4:17",
        dzh: "惟有主站在我旁邊，加給我力量，使福音被我盡都傳明，叫外邦人都聽見；我也從獅子口裡被救出來。",
        den: "The Lord stood by me and strengthened me, that the message might be fully proclaimed to all the Gentiles; and I was delivered out of the mouth of the lion." }
    ],
    traits: [
      { k: "strength", zh: "要把「那些書，更要緊的是那些皮卷」帶來（4:13）", en: "Asks for “the books, especially the parchments” (4:13)" },
      { k: "weakness", zh: "「我初次申訴，沒有人前來幫助，竟都離棄我」（4:16）", en: "“At my first defense, no one came to help me, but all left me” (4:16)" }
    ],
    lesson: {
      zh: "信的最後一段，很有人味：底馬「貪愛現今的世界」離開了，革勒士、提多各往別處去，「獨有路加在我這裡」；請把馬可帶來，因為他「於我有益處」（曾有過的不和，已經過去）；請把留在特羅亞的外衣和書卷帶來。初次申訴時，沒有人幫助，「但惟有主站在我旁邊，加給我力量」，使福音被傳明。他確信：「主必救我脫離諸般的凶惡，也必救我進他的天國。」",
      en: "The last section of the letter is very human: Demas, “having loved this present world,” left, Crescens and Titus went elsewhere, “only Luke is with me”; bring Mark, who is “useful to me” (an old rift now past); bring the cloak and books left at Troas. At the first defense no one helped, “but the Lord stood by me, and strengthened me,” so the message was fully proclaimed. He is confident: “the Lord will deliver me from every evil work, and will preserve me for his heavenly Kingdom.”"
    },
    quote: { ref: "4:17",
      zh: "惟有主站在我旁邊，加給我力量",
      en: "the Lord stood by me, and strengthened me" },
    keyVerses: ["4:9", "4:10", "4:11", "4:13", "4:14", "4:16", "4:17", "4:18", "4:19", "4:21"],
    intro: {
      zh: "「你要趕緊地到我這裡來。因為底馬貪愛現今的世界，就離棄我往帖撒羅尼迦去了。」（4:9-10）4:11 的馬可，一般認為就是使徒行傳裡曾被保羅拒絕同行的約翰馬可，如今「於我有益處」。4:17 的「獅子口」是比喻，指極大的危險（參詩篇 22:21）。「初次申訴」是否羅馬的審判，以及之後的結局，經文沒有交代。",
      en: "“Be diligent to come to me soon, for Demas left me, having loved this present world, and went to Thessalonica” (4:9–10). The Mark of 4:11 is generally taken to be John Mark, whom Paul once refused to take along in Acts, now “useful to me.” “The mouth of the lion” (4:17) is a figure for great danger (compare Psalm 22:21). Whether the “first defense” was a Roman trial and what followed the text does not say."
    },
    tip: {
      zh: "「獅子口」（4:17）是比喻，指極大的危險（參詩篇 22:21），不一定是真的獅子；「初次申訴」是否羅馬的審判，以及保羅之後的結局，經文沒有交代；「皮卷」可能是羊皮紙卷，內容不詳。",
      en: "“The mouth of the lion” (4:17) is a figure for great danger (compare Psalm 22:21), not necessarily literal lions; whether the “first defense” was a Roman trial and Paul’s later end the text does not say; the “parchments” may be parchment scrolls, their content unknown."
    },
    related: ["fought_the_good_fight", "paul_last_letter", "onesiphorus", "preach_the_word"]
  }

);
