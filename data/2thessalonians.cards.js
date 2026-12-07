// 聖經人物卡 · 帖撒羅尼迦後書 (2 Thessalonians) — book info + cards.
// Verse text comes from data/2thessalonians.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/2thessalonians.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Eph 1:4; Matt 6:13; Rom 12:19; 1 Thess 2, 4-5) appear in prose only.
// Flagged rather than decided: authorship and the order of the two letters, "eternal destruction" (1:9), the "man of lawlessness"
// and "the restrainer" (2:3-7) and the "temple of God" (2:4), "from the beginning" vs "as firstfruits" (2:13), "traditions"
// (2:15), "the evil one" (3:3), and why some had stopped working (3:6-12).

window.BOOKS.push({
  id: "2thessalonians",
  zh: "帖撒羅尼迦後書", en: "2 Thessalonians", abbr: { zh: "帖後", en: "2 Thess" },
  order: 53, section: { zh: "書信", en: "Epistles" },
  chapters: 3,
  fan: ["faith_in_persecution", "man_of_lawlessness", "idle_and_busybodies"],
  summary: {
    zh: "帖撒羅尼迦後書是保羅、西拉和提摩太寫給帖撒羅尼迦教會的第二封信，篇幅短，卻談了三件事：在逼迫中仍然增長的信心和主耶穌的顯現（第 1 章）；有人說主的日子已經到了，使教會驚慌，保羅說那日子以前必有「離道反教的事」和「不法的人」顯露，要他們不要輕易動心，要站立得穩（第 2 章）；以及有人因為不肯做工、專管閒事，保羅勸他們安靜做工，吃自己的飯（第 3 章）。信以保羅親筆的問安作結（3:17）。",
    en: "2 Thessalonians is the second letter from Paul, Silvanus and Timothy to the church at Thessalonica. It is short but deals with three matters: faith that grows under persecution and the revealing of the Lord Jesus (ch 1); some claimed the day of the Lord had already come and alarmed the church, and Paul says “the rebellion” and “the lawless one” come first, so do not be quickly shaken but stand firm (ch 2); and some would not work and were busybodies, so Paul urges them to work quietly and eat their own bread (ch 3). It ends with Paul’s greeting in his own hand (3:17)."
  },
  outline: [
    { zh: "感謝；在逼迫中的忍耐；主耶穌從天上顯現", en: "Thanks; perseverance in persecution; the Lord Jesus revealed from heaven" },
    { zh: "不要被「主的日子已到」動搖；不法的人；從起初揀選；要站立得穩", en: "Do not be shaken by “the day has come”; the lawless one; chosen from the beginning; stand firm" },
    { zh: "為我們禱告；主是信實的；不肯做工的人；親筆問安", en: "Pray for us; the Lord is faithful; those who will not work; the greeting in Paul’s hand" }
  ],
  notes: {
    zh: "小提示：兩封帖撒羅尼迦書的關係，以及後書的作者是否保羅，學者有不同看法：傳統認為兩封都是保羅所寫；有些學者因為兩信對主再來的描述和語氣不同，質疑後書的作者，或主張寫作的次序不同。這裡按經文自稱的作者呈現（1:1；3:17）。第 2 章是新約最難解的段落之一，卡片只說經文本身說的，不對號入座。",
    en: "Good to know: the relation of the two Thessalonian letters and whether Paul wrote the second are debated: tradition holds Paul wrote both; some scholars, because of differences in tone and in the picture of the Lord’s coming, question the authorship of the second or propose a different order. This follows the author the text names (1:1; 3:17). Chapter 2 is among the hardest New Testament passages; the cards say only what the text says and do not match it to particular persons."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "paul_again_to_thessalonica", book: "2thessalonians", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "再寫給帖撒羅尼迦人的保羅", en: "Paul Writing Again to Thessalonica",
    tag: { zh: "親筆的問安，是每封信的記號", en: "The Sign in Every Letter" },
    role: { zh: "帖撒羅尼迦教會的創立者", en: "Founder of the Thessalonian church" },
    ch: [1, 3],
    passages: ["1:1-3", "3:16-18"],
    moves: [
      { zh: "信心格外增長", en: "Your Faith Grows Exceedingly", ref: "1:3",
        dzh: "弟兄們，我們該為你們常常感謝神，這本是合宜的；因你們的信心格外增長，並且你們眾人彼此相愛的心也都充足。",
        den: "We always give thanks to God for you, brothers, because your faith grows exceedingly, and the love of every one of you toward one another abounds;" },
      { zh: "賜平安的主親自給你們平安", en: "The Lord of Peace Himself", ref: "3:16",
        dzh: "願賜平安的主隨時隨事親自給你們平安！願主常與你們眾人同在！",
        den: "Now may the Lord of peace himself give you peace at all times in all ways. The Lord be with you all." }
    ],
    traits: [
      { k: "strength", zh: "親筆問安，「凡我的信都以此為記」（3:17）", en: "A greeting in his own hand, “the sign in every letter” (3:17)" },
      { k: "weakness", zh: "有人「冒我名的書信」，使人驚慌（2:2）", en: "Some used “a letter as if from us” to alarm them (2:2)" }
    ],
    lesson: {
      zh: "這是第一封信之後不久的跟進。同樣三位作者，同樣的教會，但有新的處境：教會仍受逼迫（1:4），有人說主的日子已經到了而驚慌（2:2），有人不肯做工（3:6-12）。保羅的回應是感謝、安慰、糾正，並在最後親筆問安，作為辨別真信的記號（3:17），因為已經有人冒他的名寫信。",
      en: "This is a follow-up soon after the first letter. The same three authors and church, but new circumstances: the church is still persecuted (1:4), some are alarmed that the day of the Lord has come (2:2), and some will not work (3:6–12). Paul’s response is thanks, comfort and correction, and at the end a greeting in his own hand as a mark of a genuine letter (3:17), since someone had written in his name."
    },
    quote: { ref: "3:16",
      zh: "願賜平安的主隨時隨事親自給你們平安",
      en: "may the Lord of peace himself give you peace at all times in all ways" },
    keyVerses: ["1:1", "1:2", "1:3", "2:2", "3:16", "3:17", "3:18"],
    intro: {
      zh: "「保羅、西拉、提摩太寫信給帖撒羅尼迦、在神我們的父與主耶穌基督裡的教會。」（1:1）3:17：「我─保羅親筆問你們安。凡我的信都以此為記，我的筆跡就是這樣。」2:2 提到有人「冒我名的書信」。兩封信的次序和後書的作者，學者有不同看法：傳統認為是保羅所寫；有些學者因為對主再來的描述和語氣不同而質疑。",
      en: "“Paul, Silvanus, and Timothy, to the assembly of the Thessalonians in God our Father, and the Lord Jesus Christ” (1:1). 3:17: “The greeting of me, Paul, with my own hand, which is the sign in every letter: this is how I write.” 2:2 mentions “a letter as if from us.” The order of the two letters and the authorship of the second scholars see differently: tradition says Paul; some question it because of differences in tone and the picture of the Lord’s coming."
    },
    tip: {
      zh: "後書的作者是否保羅，以及兩封信的先後，學者有不同看法；傳統認為都是保羅所寫，這裡按經文自稱的作者呈現。",
      en: "Whether Paul wrote 2 Thessalonians and the order of the two letters scholars see differently; tradition holds both are Paul’s, and this follows the author the text names."
    },
    related: ["faith_in_persecution", "man_of_lawlessness", "chosen_for_salvation", "idle_and_busybodies"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "faith_in_persecution", book: "2thessalonians", no: 2, kind: "other", type: "faith", rarity: 4,
    zh: "在逼迫中仍存忍耐和信心", en: "Perseverance Under Persecution",
    tag: { zh: "主耶穌同他有能力的天使從天上顯現", en: "The Lord Jesus Revealed from Heaven" },
    role: { zh: "感謝與盼望（1:3-12）", en: "Thanks and hope (1:3–12)" },
    ch: [1],
    passages: ["1:3-12"],
    moves: [
      { zh: "忍耐和信心", en: "Perseverance and Faith", ref: "1:4",
        dzh: "甚至我們在神的各教會裡為你們誇口，都因你們在所受的一切逼迫患難中，仍舊存忍耐和信心。",
        den: "So that we ourselves boast about you in the assemblies of God for your perseverance and faith in all your persecutions and afflictions." },
      { zh: "使受患難的人得平安", en: "Relief for the Afflicted", ref: "1:7",
        dzh: "也必使你們這受患難的人與我們同得平安。那時，主耶穌同他有能力的天使從天上在火焰中顯現，",
        den: "And to give relief to you who are afflicted with us, when the Lord Jesus is revealed from heaven with his mighty angels in flaming fire," }
    ],
    traits: [
      { k: "strength", zh: "信心格外增長，彼此相愛的心也都充足（1:3）", en: "Faith grows exceedingly and love for one another abounds (1:3)" },
      { k: "weakness", zh: "他們所受的「逼迫患難」（1:4）", en: "The “persecutions and afflictions” they endure (1:4)" }
    ],
    lesson: {
      zh: "保羅為他們在逼迫中的忍耐在各教會裡誇口（1:4）。他說這是神公義判斷的明證，叫他們可算配得神的國（1:5）。接著說的是主顯現的日子：對受患難的人是平安，對加患難的人與不聽從福音的人是審判（1:6-9），對聖徒是榮耀（1:10）。這些話是對受壓迫者的安慰；他們自己不報復，神是公義的。",
      en: "Paul boasts of their perseverance under persecution in the churches (1:4). He says it is evidence of God’s righteous judgment that they may be counted worthy of his Kingdom (1:5). He then speaks of the day of the Lord’s revealing: relief for the afflicted, judgment for those who afflict and who do not obey the gospel (1:6–9), glory in his saints (1:10). These words are comfort for the oppressed; they themselves do not retaliate, for God is just."
    },
    quote: { ref: "1:4",
      zh: "你們在所受的一切逼迫患難中，仍舊存忍耐和信心",
      en: "your perseverance and faith in all your persecutions" },
    keyVerses: ["1:3", "1:4", "1:5", "1:6", "1:7", "1:8", "1:9", "1:10", "1:11", "1:12"],
    intro: {
      zh: "「弟兄們，我們該為你們常常感謝神，這本是合宜的；因你們的信心格外增長，並且你們眾人彼此相愛的心也都充足。」（1:3）1:7-8 說主耶穌「在火焰中顯現」，報應那不認識神、不聽從福音的人。1:9「永遠沉淪，離開主的面和他權能的榮光」。1:11-12 是保羅的禱告：願神看他們配得過所蒙的召。",
      en: "“We are bound to always give thanks to God for you, brothers, even as it is appropriate, because your faith grows exceedingly, and the love of each and every one of you towards one another abounds” (1:3). 1:7–8 says the Lord Jesus is revealed “in flaming fire,” punishing those who don’t know God and don’t obey the Good News. 1:9: “eternal destruction from the face of the Lord and from the glory of his might.” 1:11–12 is Paul’s prayer that God may count them worthy of their calling."
    },
    tip: {
      zh: "1:9「永遠沉淪」的意思，各傳統有不同解釋（永遠的刑罰，或最終的毀滅）；這段話是對受逼迫者的安慰，不是授權人間去報復（參羅馬書 12:19）。",
      en: "“Eternal destruction” (1:9) traditions explain differently (everlasting punishment, or final annihilation); this is comfort for the persecuted, not permission for human revenge (compare Romans 12:19)."
    },
    related: ["paul_again_to_thessalonica", "chosen_for_salvation", "man_of_lawlessness", "faithful_lord"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "man_of_lawlessness", book: "2thessalonians", no: 3, kind: "other", type: "beast", rarity: 5,
    zh: "不法的人", en: "The Man of Lawlessness",
    tag: { zh: "不要輕易動心，也不要驚慌", en: "Do Not Be Quickly Shaken or Alarmed" },
    role: { zh: "主的日子以前（2:1-12）", en: "Before the day of the Lord (2:1–12)" },
    ch: [2],
    passages: ["2:1-12"],
    moves: [
      { zh: "不要輕易動心", en: "Do Not Be Quickly Shaken", ref: "2:2",
        dzh: "不要輕易動心，也不要驚慌。",
        den: "Not to be quickly shaken in your mind, and not be troubled, either by spirit, or by word, or by letter as if from us, saying that the day of Christ has already come." },
      { zh: "用口中的氣滅絕他", en: "The Breath of His Mouth", ref: "2:8",
        dzh: "那時這不法的人必顯露出來。主耶穌要用口中的氣滅絕他，用降臨的榮光廢掉他。",
        den: "Then the lawless one will be revealed, whom the Lord will kill with the breath of his mouth, and destroy by the manifestation of his coming;" }
    ],
    traits: [
      { k: "strength", zh: "主耶穌要用「口中的氣」滅絕他（2:8）", en: "The Lord will destroy him with “the breath of his mouth” (2:8)" },
      { k: "weakness", zh: "他的來是「照撒但的運動，行各樣的異能、神蹟，和一切虛假的奇事」（2:9）", en: "His coming is “according to the working of Satan with all power and signs and lying wonders” (2:9)" }
    ],
    lesson: {
      zh: "這段的目的是安定人心，不是提供時間表。有人以靈、言語，甚至冒名的書信，說「主的日子現在到了」，使教會驚慌（2:2）。保羅說那日子以前，必有「離道反教的事」，並有「不法的人」顯露（2:3），就是抵擋主、高抬自己、坐在神的殿裡自稱是神的那位（2:4）。但他的結局是確定的：主耶穌要用口中的氣滅絕他（2:8）。人信從虛謊，是因為「不領受愛真理的心」（2:10）。",
      en: "The purpose of this passage is to steady hearts, not to give a timetable. Some, by spirit, word and even a forged letter, said “the day of the Lord has come,” alarming the church (2:2). Paul says that day will not come unless “the rebellion” comes first and “the man of sin” is revealed (2:3), who opposes the Lord, exalts himself and sits in God’s temple as God (2:4). But his end is sure: the Lord will destroy him with the breath of his mouth (2:8). People believe the lie because they “didn’t receive the love of the truth” (2:10)."
    },
    quote: { ref: "2:3",
      zh: "那日子以前，必有離道反教的事，並有那大罪人，就是沉淪之子，顯露出來",
      en: "unless the rebellion comes first, and the man of sin is revealed, the son of destruction" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:7", "2:8", "2:9", "2:10", "2:11", "2:12"],
    intro: {
      zh: "「弟兄們，論到我們主耶穌基督降臨和我們到他那裡聚集，我勸你們：無論有靈、有言語、有冒我名的書信，說主的日子現在到了，不要輕易動心。」（2:1-2）2:6-7 說到「攔阻的」：保羅說「現在你們也知道」，但我們並不知道。這一段是新約最難解的段落之一，歷來有許多解釋，這張卡只說經文本身說的，不對號入座。",
      en: "“Now, brothers, concerning the coming of our Lord Jesus Christ, and our gathering together to him, we ask you not to be quickly shaken in your mind… either by spirit, or by word, or by letter as if from us, saying that the day of Christ has already come” (2:1–2). 2:6–7 speak of “what is restraining”: Paul says “now you know,” but we do not. This is among the hardest New Testament passages with many explanations; this card says only what the text says and does not match it to particular persons."
    },
    tip: {
      zh: "「不法的人」是誰、「攔阻的」是誰或是甚麼（2:6-7），經文沒有說明（保羅說「你們知道」，我們並不知道）：歷來有羅馬皇帝、敵基督、末世的個人、羅馬帝國或人間政權、聖靈或福音的傳揚等多種解釋；「神的殿」指耶路撒冷聖殿、教會，或象徵，也有不同讀法。這張卡不選邊。",
      en: "Who “the man of lawlessness” is and who or what “restrains” (2:6–7) the text does not say (Paul says “you know,” and we do not): Roman emperors, an Antichrist, a future individual, Rome or human government, the Holy Spirit or gospel preaching have all been proposed; “the temple of God” as the Jerusalem temple, the church or a symbol is also read differently. This card does not pick."
    },
    related: ["paul_again_to_thessalonica", "chosen_for_salvation", "faith_in_persecution", "faithful_lord"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "chosen_for_salvation", book: "2thessalonians", no: 4, kind: "other", type: "faith", rarity: 4,
    zh: "從起初揀選了你們", en: "Chosen for Salvation",
    tag: { zh: "要站立得穩，凡所領受的教訓都要堅守", en: "Stand Firm and Hold the Teachings" },
    role: { zh: "感謝與堅固（2:13-17）", en: "Thanks and establishing (2:13–17)" },
    ch: [2],
    passages: ["2:13-17"],
    moves: [
      { zh: "從起初揀選了你們", en: "Chosen from the Beginning", ref: "2:13",
        dzh: "主所愛的弟兄們哪，我們本該常為你們感謝神；因為他從起初揀選了你們，叫你們因信真道，又被聖靈感動，成為聖潔，能以得救。",
        den: "God chose you from the beginning for salvation through sanctification of the Spirit and belief in the truth;" },
      { zh: "站立得穩，堅守教訓", en: "Stand Firm and Hold the Traditions", ref: "2:15",
        dzh: "所以，弟兄們，你們要站立得穩，凡所領受的教訓，不拘是我們口傳的，是信上寫的，都要堅守。",
        den: "So then, brothers, stand firm, and hold the traditions which you were taught by us, whether by word, or by letter." }
    ],
    traits: [
      { k: "strength", zh: "「永遠的安慰並美好的盼望」（2:16）", en: "“Eternal comfort and good hope through grace” (2:16)" },
      { k: "identity", zh: "「主所愛的弟兄們」（2:13）", en: "“Brothers loved by the Lord” (2:13)" }
    ],
    lesson: {
      zh: "在談了黑暗之後，保羅轉向感謝：「但我們本該常為你們感謝神」，因為神從起初揀選了他們，藉著聖靈的成聖和對真道的信，使他們得救（2:13）。他們被福音所召，是為了得著主的榮光（2:14）。所以，他們要站立得穩，把領受的教訓——無論口傳的或信上寫的——都堅守，並且主自己要安慰他們的心，在一切善行善言上堅固他們（2:15-17）。",
      en: "After speaking of darkness, Paul turns to thanks: “But we are bound to always give thanks to God for you,” because God chose them from the beginning for salvation through the Spirit’s sanctification and belief in the truth (2:13). They were called through the gospel to obtain the Lord’s glory (2:14). So they are to stand firm and hold the teaching they received, whether by word or by letter, and the Lord himself will comfort their hearts and establish them in every good work and word (2:15–17)."
    },
    quote: { ref: "2:15",
      zh: "你們要站立得穩，凡所領受的教訓，不拘是我們口傳的，是信上寫的，都要堅守",
      en: "stand firm, and hold the traditions which you were taught by us, whether by word, or by letter" },
    keyVerses: ["2:13", "2:14", "2:15", "2:16", "2:17"],
    intro: {
      zh: "「主所愛的弟兄們哪，我們本該常為你們感謝神；因為他從起初揀選了你們。」（2:13）「從起初」，有些抄本作「作為初熟的果子」，和合本採前者。2:15 的「教訓」（原文 paradoseis，傳統）指使徒傳給他們的教導，口傳的與寫下的一樣有分量。2:16-17 是一個祝禱：主耶穌和父神安慰你們的心。",
      en: "“But we are bound to always give thanks to God for you, brothers loved by the Lord, because God chose you from the beginning” (2:13). “From the beginning” some manuscripts read “as firstfruits,” and the 和合本 follows the former. “Traditions” in 2:15 (paradoseis) means the teaching the apostles handed on to them, spoken and written alike. 2:16–17 is a blessing: our Lord Jesus Christ himself and God our Father comfort your hearts."
    },
    tip: {
      zh: "「揀選」（2:13）各傳統有不同解釋（可參以弗所書 1:4）；「從起初」有些抄本作「作為初熟的果子」；2:15「教訓」（傳統）的分量與聖經的關係，各傳統有不同看法。",
      en: "“Chose” (2:13) traditions explain differently (compare Ephesians 1:4); “from the beginning” is “as firstfruits” in some manuscripts; the weight of “traditions” (2:15) in relation to Scripture traditions see differently."
    },
    related: ["man_of_lawlessness", "faith_in_persecution", "faithful_lord", "paul_again_to_thessalonica"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "faithful_lord", book: "2thessalonians", no: 5, kind: "other", type: "power", rarity: 3,
    zh: "主是信實的", en: "The Lord Is Faithful",
    tag: { zh: "要堅固你們，保護你們脫離那惡者", en: "He Will Establish You and Guard You" },
    role: { zh: "請求代禱（3:1-5）", en: "A request for prayer (3:1–5)" },
    ch: [3],
    passages: ["3:1-5"],
    moves: [
      { zh: "主的道理快快行開", en: "That the Word May Spread Rapidly", ref: "3:1",
        dzh: "請你們為我們禱告，好叫主的道理快快行開，得著榮耀，正如在你們中間一樣，",
        den: "Pray for us, that the word of the Lord may spread rapidly and be glorified, even as also with you;" },
      { zh: "主是信實的", en: "The Lord Is Faithful", ref: "3:3",
        dzh: "但主是信實的，要堅固你們，保護你們脫離那惡者",
        den: "But the Lord is faithful, who will establish you, and guard you from the evil one." }
    ],
    traits: [
      { k: "strength", zh: "「願主引導你們的心，叫你們愛神，並學基督的忍耐」（3:5）", en: "“May the Lord direct your hearts into God’s love, and into the perseverance of Christ” (3:5)" },
      { k: "weakness", zh: "「人不都是有信心」（3:2）", en: "“Not all have faith” (3:2)" }
    ],
    lesson: {
      zh: "保羅請求代禱，要的不是自己的安逸，而是「主的道理快快行開，得著榮耀」，和脫離「無理之惡人」（3:1-2）。然後他轉向他們：「但主是信實的」（3:3）。人不都有信心，但主是信實的；這是保羅的安慰。他的祈禱簡單：願主引導你們的心，愛神，並學基督的忍耐。",
      en: "Paul asks for prayer, not for his own comfort but that “the word of the Lord may spread rapidly and be glorified,” and for deliverance from “unreasonable and evil men” (3:1–2). Then he turns to them: “But the Lord is faithful” (3:3). Not all have faith, but the Lord is faithful; this is Paul’s comfort. His prayer is simple: may the Lord direct your hearts into God’s love and Christ’s perseverance."
    },
    quote: { ref: "3:3",
      zh: "但主是信實的，要堅固你們",
      en: "the Lord is faithful, who will establish you, and guard you from the evil one" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5"],
    intro: {
      zh: "「弟兄們，我還有話說：請你們為我們禱告，好叫主的道理快快行開，得著榮耀。」（3:1）3:3 的「那惡者」，和合本附注「或譯：脫離凶惡」，原文可指魔鬼或惡事，與主禱文「救我們脫離那惡者」同一個詞。3:4 說他「靠主深信」他們會遵行所吩咐的。",
      en: "“Finally, brothers, pray for us, that the word of the Lord may spread rapidly and be glorified” (3:1). “The evil one” in 3:3, with the 和合本 margin “or evil,” can mean the devil or evil itself, the same word as in the Lord’s Prayer, “deliver us from the evil one.” 3:4 says he has confidence “in the Lord” that they do and will do what he commands."
    },
    tip: {
      zh: "3:3「那惡者」原文可指魔鬼，也可指邪惡（與主禱文最後一句同一個詞），各譯本不同。",
      en: "“The evil one” (3:3) can mean the devil or evil itself (the same word as the last line of the Lord’s Prayer), as versions differ."
    },
    related: ["chosen_for_salvation", "idle_and_busybodies", "paul_again_to_thessalonica", "faith_in_persecution"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "idle_and_busybodies", book: "2thessalonians", no: 6, kind: "other", type: "harvest", rarity: 4,
    zh: "不肯做工的人", en: "Those Who Will Not Work",
    tag: { zh: "不要以他為仇人，要勸他如弟兄", en: "Admonish Him as a Brother, Not an Enemy" },
    role: { zh: "安靜做工（3:6-15）", en: "Working quietly (3:6–15)" },
    ch: [3],
    passages: ["3:6-15"],
    moves: [
      { zh: "晝夜做工，作榜樣", en: "Working Night and Day as an Example", ref: "3:8",
        dzh: "也未嘗白吃人的飯，倒是辛苦勞碌，晝夜做工，免得叫你們一人受累。",
        den: "Neither did we eat bread from anyone’s hand without paying for it, but in labor and travail worked night and day, that we might not burden any of you;" },
      { zh: "勸他如弟兄", en: "Admonish Him as a Brother", ref: "3:15",
        dzh: "但不要以他為仇人，要勸他如弟兄。",
        den: "Don’t count him as an enemy, but admonish him as a brother." }
    ],
    traits: [
      { k: "strength", zh: "保羅自己作榜樣（3:7-9）", en: "Paul sets the example himself (3:7–9)" },
      { k: "weakness", zh: "有人「甚麼工都不做，反倒專管閒事」（3:11）", en: "Some “don’t work at all, but are busybodies” (3:11)" }
    ],
    lesson: {
      zh: "這段說的是「不肯」做工的人，不是「不能」做工的人：「若有人不肯做工，就不可吃飯」（3:10）。保羅先用自己的例子：他有權柄，卻晝夜做工，免得叫人受累，為要給他們作榜樣（3:8-9）。對這樣的人要勸他「安靜做工，吃自己的飯」（3:12）。處理的方式不是敵視：「不要以他為仇人，要勸他如弟兄」（3:15），目的是叫他自覺羞愧，回轉。",
      en: "This passage is about those who “will not” work, not those who “cannot”: “If anyone will not work, don’t let him eat” (3:10). Paul first uses his own example: he had the right, yet worked night and day so as not to burden them, to give an example (3:8–9). Such people are to be exhorted to “work quietly and eat their own bread” (3:12). The method is not hostility: “Don’t count him as an enemy, but admonish him as a brother” (3:15), aiming that he be ashamed and return."
    },
    quote: { ref: "3:10",
      zh: "若有人不肯做工，就不可吃飯",
      en: "If anyone will not work, don’t let him eat" },
    keyVerses: ["3:6", "3:7", "3:8", "3:9", "3:10", "3:11", "3:12", "3:13", "3:14", "3:15"],
    intro: {
      zh: "「弟兄們，我們奉主耶穌基督的名吩咐你們，凡有弟兄不按規矩而行，不遵守從我們所受的教訓，就當遠離他。」（3:6）「不按規矩」原文有「無秩序」的意思。3:11 說他們「專管閒事」（原文是「瞎忙」的雙關）。3:13：「弟兄們，你們行善不可喪志。」3:14 說對不聽從的，要「記下他，不和他交往」。",
      en: "“Now we command you, brothers, in the name of our Lord Jesus Christ, that you withdraw yourselves from every brother who walks in rebellion, and not after the tradition which they received from us” (3:6). “Rebellion” (ataktos) means “disorderly.” 3:11 says they are “busybodies” (a pun on busy-doing-nothing). 3:13: “But you, brothers, don’t be weary in doing what is right.” 3:14 says for the disobedient, “note that man, that you have no company with him.”"
    },
    tip: {
      zh: "這些人為甚麼不工作，經文沒有說：常見的推測是他們以為主的日子已經近了（參 2:2），但這只是推測；「不肯做工」說的是「不肯」，不是「不能」，不能用來對待真有困難的人。",
      en: "Why these people had stopped working the text does not say: a common guess is that they thought the day of the Lord was near (compare 2:2), but it is only a guess; “will not work” is about unwillingness, not inability, and cannot be applied to those in real need."
    },
    related: ["chosen_for_salvation", "man_of_lawlessness", "faithful_lord", "paul_again_to_thessalonica"]
  }

);
