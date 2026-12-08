// 聖經人物卡 · 希伯來書 (Hebrews) — book info + cards.
// Verse text comes from data/hebrews.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/hebrews.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Pss 2, 8, 40, 45, 95, 102, 104, 110, 118; Gen 14, 18, 23; Jer 31; Hab 2; Prov 3; Deut 31, 32; Num 14; John 9; Heb 13)
// appear in prose only.
// Flagged rather than decided: authorship, recipients and date, the Septuagint-based quotations, "Joshua/Jesus" in 4:8,
// the severe warnings (6:4-8; 10:26-31; 12:17) across traditions, the "heavenly sanctuary" (9:11-12), "perfected" (2:10; 10:14),
// the "sacrifice of praise" and the "altar" of 13:10, and "outside the camp" (13:13).

window.BOOKS.push({
  id: "hebrews",
  zh: "希伯來書", en: "Hebrews", abbr: { zh: "來", en: "Heb" },
  order: 58, section: { zh: "書信", en: "Epistles" },
  chapters: 13,
  fan: ["throne_of_grace", "faith_defined", "cloud_of_witnesses"],
  summary: {
    zh: "希伯來書沒有署名，也沒有一般的問安，它更像一篇講道（作者稱它為「勸勉的話」，13:22）。收信的是一群在壓力下疲乏、有人想退後的信徒（5:11；10:32-39）。作者的回答是一個主題：耶穌是更美的。他比天使更尊貴（1-2 章），比摩西更配得榮耀（3 章），是比利未祭司更美的大祭司，照麥基洗德的等次，一次獻上自己，使人永遠成聖（4–10 章）。其間穿插嚴厲的警告和溫暖的勸勉：「所以，我們只管坦然無懼地來到施恩的寶座前」（4:16）。第 11 章是信心的名人堂，第 12 章是「仰望耶穌」，結尾是實際的愛與「出到營外」（13 章）。",
    en: "Hebrews has no author’s name and no usual greeting; it reads more like a sermon (the author calls it “the word of exhortation,” 13:22). It is addressed to believers weary under pressure, some tempted to turn back (5:11; 10:32–39). The author’s answer is one theme: Jesus is better. He is greater than the angels (chs 1–2), more worthy of glory than Moses (ch 3), a better high priest than the Levitical priests, after the order of Melchizedek, offering himself once to sanctify forever (chs 4–10). Interwoven are stern warnings and warm encouragement: “Let us therefore draw near with boldness to the throne of grace” (4:16). Chapter 11 is faith’s roll of honor, chapter 12 is “looking to Jesus,” and the end is practical love and “going out to him outside the camp” (ch 13)."
  },
  outline: [
    { zh: "神藉著兒子曉諭我們；子比天使更尊貴", en: "God has spoken by his Son; the Son is greater than the angels" },
    { zh: "不要隨流失去；耶穌與弟兄相同，成為慈悲忠信的大祭司", en: "Do not drift away; Jesus made like his brothers, a merciful and faithful high priest" },
    { zh: "耶穌比摩西更尊榮；今日若聽他的話", en: "Jesus greater than Moses; today if you will hear his voice" },
    { zh: "進入他的安息；神的道是活潑的；坦然來到施恩的寶座前", en: "Entering his rest; the living word; the throne of grace" },
    { zh: "耶穌學了順從；成為永遠得救的根源；吃奶與吃乾糧", en: "Jesus learned obedience; the source of eternal salvation; milk and solid food" },
    { zh: "往完全的地步進；神的應許與靈魂的錨", en: "Press on to maturity; God’s promise and the anchor of the soul" },
    { zh: "麥基洗德的等次；永遠的大祭司", en: "The order of Melchizedek; the permanent high priest" },
    { zh: "更美之約；耶利米書 31 章的新約", en: "A better covenant; the new covenant of Jeremiah 31" },
    { zh: "地上的帳幕與天上的聖所；基督自己的血", en: "The earthly tent and the heavenly sanctuary; Christ’s own blood" },
    { zh: "只一次的獻祭；進入至聖所；不可丟棄勇敢的心", en: "The one sacrifice; entering the holy place; do not throw away your boldness" },
    { zh: "信就是所望之事的實底；信心的名單", en: "Faith is the assurance of things hoped for; the roll of faith" },
    { zh: "仰望耶穌；主的管教；不能震動的國", en: "Looking to Jesus; the Lord’s discipline; the kingdom that cannot be shaken" },
    { zh: "弟兄相愛；出到營外；群羊的大牧人；問安", en: "Brotherly love; outside the camp; the great shepherd; greetings" }
  ],
  notes: {
    zh: "小提示：希伯來書的作者是誰，沒有答案。古代教會有人說是保羅（東方教會較早採納），也有人提巴拿巴、亞波羅、路加、百基拉等；奧利金說：「誰寫了這封信，只有神知道。」寫作的時間（多數認為在主後 70 年聖殿被毀之前）和收信人是誰，也有不同看法。書中大量引用舊約（多半取自希臘文七十士譯本），並有三處極嚴厲的警告（6:4-8；10:26-31；12:16-17），各傳統解釋不同。",
    en: "Good to know: who wrote Hebrews has no answer. In the ancient church some said Paul (accepted earlier in the East), others proposed Barnabas, Apollos, Luke, Priscilla and more; Origen said, “Who wrote the epistle, God only knows.” The date (most think before AD 70, when the temple fell) and the recipients are also debated. It quotes the Old Testament heavily (mostly from the Greek Septuagint), and has three severe warnings (6:4–8; 10:26–31; 12:16–17) that traditions explain differently."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "the_preacher_to_the_hebrews", book: "hebrews", no: 1, kind: "person", type: "wisdom", rarity: 6,
    zh: "匿名的講道者", en: "The Anonymous Preacher",
    tag: { zh: "我略略寫信給你們，望你們聽我勸勉的話", en: "Endure the Word of Exhortation" },
    role: { zh: "希伯來書的作者（不詳）", en: "The author of Hebrews (unknown)" },
    ch: [13],
    passages: ["13:22-25"],
    moves: [
      { zh: "聽我勸勉的話", en: "The Word of Exhortation", ref: "13:22",
        dzh: "弟兄們，我略略寫信給你們，望你們聽我勸勉的話。",
        den: "But I exhort you, brothers, endure the word of exhortation; for I have written to you in few words." },
      { zh: "提摩太已經釋放了", en: "Timothy Has Been Freed", ref: "13:23",
        dzh: "你們該知道，我們的兄弟提摩太已經釋放了；他若快來，我必同他去見你們。",
        den: "Know that our brother Timothy has been freed, with whom, if he comes shortly, I will see you." }
    ],
    traits: [
      { k: "strength", zh: "把這封信稱為「勸勉的話」（13:22）：它是一篇講道", en: "Calls the letter “the word of exhortation” (13:22): a sermon" },
      { k: "weakness", zh: "作者的名字沒有留下來", en: "The author’s name was not preserved" }
    ],
    lesson: {
      zh: "作者沒有名字，卻很熟悉他的聽眾：知道他們早期的受苦（10:32-34）、現在的疲乏（12:3、12），也知道有人在退後（10:25、39）。他的方法是講解舊約：把詩篇 110、8、95、40 和耶利米書 31 章，一一指向耶穌。結尾說：「我略略寫信給你們」，他認為已經說得很簡短了。",
      en: "The author has no name but knows his hearers well: their early sufferings (10:32–34), their present weariness (12:3, 12), and that some are drawing back (10:25, 39). His method is expounding the Old Testament: Psalms 110, 8, 95, 40 and Jeremiah 31, each pointing to Jesus. He ends, “I have written to you in few words,” thinking he has been brief."
    },
    quote: { ref: "13:22",
      zh: "我略略寫信給你們，望你們聽我勸勉的話",
      en: "endure the word of exhortation; for I have written to you in few words" },
    keyVerses: ["13:22", "13:23", "13:24", "13:25"],
    intro: {
      zh: "「弟兄們，我略略寫信給你們，望你們聽我勸勉的話。」（13:22）13:23 說「提摩太已經釋放了」，13:24 說「從意大利來的人也問你們安」，可能是在意大利寫的，也可能是意大利人在外地問安。作者是誰，沒有答案；奧利金說：「誰寫了這封信，只有神知道。」",
      en: "“But I exhort you, brothers, endure the word of exhortation; for I have written to you in few words” (13:22). 13:23 says “our brother Timothy has been freed,” and 13:24 “The Italians greet you,” which may mean written from Italy or Italians abroad sending greetings. Who wrote it has no answer; Origen said, “Who wrote the epistle, God only knows.”"
    },
    tip: {
      zh: "希伯來書沒有署名。古代教會的猜測有保羅（東方教會較早採納）、巴拿巴、亞波羅、路加、百基拉等；收信人、寫作地點（13:24 的「意大利」）與時間（多數認為在主後 70 年之前），也有不同看法。",
      en: "Hebrews is anonymous. Ancient guesses include Paul (accepted earlier in the East), Barnabas, Apollos, Luke, Priscilla; the recipients, place (the “Italians” of 13:24) and date (most think before AD 70) are also debated."
    },
    related: ["god_has_spoken", "throne_of_grace", "cloud_of_witnesses", "outside_the_camp"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "god_has_spoken", book: "hebrews", no: 2, kind: "other", type: "vision", rarity: 5,
    zh: "神藉著他兒子曉諭我們", en: "God Has Spoken by His Son",
    tag: { zh: "他是神榮耀所發的光輝", en: "The Radiance of God’s Glory" },
    role: { zh: "全書的開場（1:1-4）", en: "The opening of the whole (1:1–4)" },
    ch: [1],
    passages: ["1:1-4"],
    moves: [
      { zh: "在這末世藉著兒子曉諭", en: "Spoken by His Son", ref: "1:1-2",
        dzh: "神既在古時藉著眾先知多次多方地曉諭列祖，就在這末世藉著他兒子曉諭我們",
        den: "God, having in the past spoken to the fathers through the prophets at many times and in various ways, has at the end of these days spoken to us by his Son," },
      { zh: "神榮耀所發的光輝", en: "The Radiance of His Glory", ref: "1:3",
        dzh: "他是神榮耀所發的光輝，是神本體的真像，常用他權能的命令托住萬有。",
        den: "His Son is the radiance of his glory, the very image of his substance, and upholding all things by the word of his power," }
    ],
    traits: [
      { k: "strength", zh: "「常用他權能的命令托住萬有」（1:3）", en: "“Upholding all things by the word of his power” (1:3)" },
      { k: "identity", zh: "沒有問安，一開頭就是宣告（1:1）", en: "No greeting; it opens with a declaration (1:1)" }
    ],
    lesson: {
      zh: "全書的第一句，把歷史分成兩段：神從前藉著眾先知，「多次多方」地說話（片段的、各種的方式）；現在在這末世，藉著一位兒子說話，這是最後的話。這位兒子是承受萬有的、創造諸世界的、神榮耀的光輝、神本體的真像、托住萬有的；他洗淨了人的罪，就坐在至大者的右邊（1:2-3）。以下全書都是這幾行字的展開。",
      en: "The first sentence divides history in two: God formerly spoke through the prophets “at many times and in various ways” (in pieces, in many forms); now, at the end of these days, he has spoken by a Son, the final word. This Son is heir of all things, agent of creation, the radiance of God’s glory, the exact image of his being, upholder of all; having purified sins, he sat down at the right hand of the Majesty (1:2–3). The whole book unfolds these lines."
    },
    quote: { ref: "1:3",
      zh: "他是神榮耀所發的光輝，是神本體的真像",
      en: "the radiance of his glory, the very image of his substance" },
    keyVerses: ["1:1", "1:2", "1:3", "1:4"],
    intro: {
      zh: "「神既在古時藉著眾先知多次多方地曉諭列祖，就在這末世藉著他兒子曉諭我們。」（1:1-2）在希臘文裡，1:1-4 是一個長句。「末世」在新約中指彌賽亞時代的開始。1:3「神本體的真像」（charakter tes hypostaseos）這組詞，後來在四世紀關於基督與父神關係的爭論中很重要（尼西亞信經）。",
      en: "“God, having in the past spoken to the fathers through the prophets at many times and in various ways, has at the end of these days spoken to us by his Son” (1:1–2). In Greek 1:1–4 is one long sentence. “The end of these days” in the New Testament means the beginning of the messianic age. “The very image of his substance” (charakter tes hypostaseos) later became important in the fourth-century debates on the Son’s relation to the Father (the Nicene Creed)."
    },
    tip: {
      zh: "「末世」指彌賽亞時代的開始；1:3「神本體的真像」一語，後來在四世紀關於基督與父神關係的爭論（如尼西亞信經）中很重要。",
      en: "“The end of these days” means the beginning of the messianic age; “the very image of his substance” (1:3) later became important in fourth-century debates (such as the Nicene Creed)."
    },
    related: ["the_preacher_to_the_hebrews", "better_than_angels", "made_like_his_brothers", "throne_of_grace"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "better_than_angels", book: "hebrews", no: 3, kind: "other", type: "heaven", rarity: 3,
    zh: "比天使更尊貴", en: "Better Than the Angels",
    tag: { zh: "我們若忽略這麼大的救恩，怎能逃罪呢", en: "How Shall We Escape If We Neglect So Great a Salvation?" },
    role: { zh: "子與天使（1:5–2:4）", en: "The Son and the angels (1:5–2:4)" },
    ch: [1, 2],
    passages: ["1:5-14", "2:1-4"],
    moves: [
      { zh: "神的使者都要拜他", en: "Let All the Angels Worship Him", ref: "1:6",
        dzh: "再者，神使長子到世上來的時候，就說：神的使者都要拜他。",
        den: "When he again brings in the firstborn into the world he says, “Let all the angels of God worship him.”" },
      { zh: "這麼大的救恩", en: "So Great a Salvation", ref: "2:3",
        dzh: "我們若忽略這麼大的救恩，怎能逃罪呢？這救恩起先是主親自講的，後來是聽見的人給我們證實了。",
        den: "How will we escape if we neglect so great a salvation—which at the first having been spoken through the Lord, was confirmed to us by those who heard;" }
    ],
    traits: [
      { k: "strength", zh: "天使是「服役的靈、奉差遣為那將要承受救恩的人效力」（1:14）", en: "Angels are “serving spirits, sent out to do service for the sake of those who will inherit salvation” (1:14)" },
      { k: "weakness", zh: "「恐怕我們隨流失去」（2:1）", en: "“Lest perhaps we drift away” (2:1)" }
    ],
    lesson: {
      zh: "作者連續引用七處舊約（詩篇 2、撒下 7、詩篇 97 等），把子放在天使之上：天使是服役的靈，子的寶座卻是永永遠遠的（1:7-8）。然後是第一個「所以」：「我們當越發鄭重所聽見的道理，恐怕我們隨流失去」（2:1）。危險不是突然的背叛，而是像船一樣漂走。若藉天使所傳的話尚且是確定的，這麼大的救恩更不可忽略。",
      en: "The author quotes seven Old Testament passages in a row (Psalm 2, 2 Samuel 7, Psalm 97 and others) to place the Son above the angels: angels are serving spirits, while the Son’s throne is forever (1:7–8). Then the first “therefore”: “we ought to pay greater attention to the things that were heard, lest perhaps we drift away” (2:1). The danger is not sudden betrayal but drifting like a boat. If the word spoken through angels was steadfast, so great a salvation must not be neglected."
    },
    quote: { ref: "1:8",
      zh: "神啊，你的寶座是永永遠遠的",
      en: "Your throne, O God, is forever and ever" },
    keyVerses: ["1:5", "1:6", "1:8", "1:13", "1:14", "2:1", "2:2", "2:3", "2:4"],
    intro: {
      zh: "「所有的天使，神從來對哪一個說：你是我的兒子，我今日生你？」（1:5）這一段引用詩篇 2:7、撒母耳記下 7:14、詩篇 97:7（或申命記 32:43 的七十士譯本）、詩篇 104:4、45:6-7、102:25-27 和 110:1。2:1 的「隨流失去」是漂走的圖像。",
      en: "“For to which of the angels did he say at any time, ‘You are my Son. Today I have become your father?’” (1:5). This passage quotes Psalm 2:7, 2 Samuel 7:14, Psalm 97:7 (or the Septuagint of Deuteronomy 32:43), Psalms 104:4, 45:6–7, 102:25–27 and 110:1. “Drift away” (2:1) is the image of a boat slipping from its mooring."
    },
    tip: {
      zh: "1:6 的引文出自詩篇 97:7 或申命記 32:43 的七十士譯本；1:8-9 引用詩篇 45:6-7，「神啊」是稱呼子為神，也有學者讀為「神是你的寶座」，各譯本不同；2:1 的「隨流失去」是漂走的圖像，不是突然叛教。",
      en: "The quote of 1:6 is from Psalm 97:7 or the Septuagint of Deuteronomy 32:43; 1:8–9 quotes Psalm 45:6–7, with “O God” addressed to the Son, though some read “God is your throne,” as versions differ; “drift away” (2:1) is slow drifting, not sudden apostasy."
    },
    related: ["god_has_spoken", "made_like_his_brothers", "greater_than_moses", "the_preacher_to_the_hebrews"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "made_like_his_brothers", book: "hebrews", no: 4, kind: "other", type: "love", rarity: 5,
    zh: "凡事與他的弟兄相同", en: "Made Like His Brothers in All Things",
    tag: { zh: "他自己既然被試探而受苦，就能搭救被試探的人", en: "Able to Help Those Who Are Tempted" },
    role: { zh: "耶穌的人性與大祭司職分（2:5-18）", en: "Jesus’s humanity and priesthood (2:5–18)" },
    ch: [2],
    passages: ["2:5-18"],
    moves: [
      { zh: "為人人嘗了死味", en: "Tasted Death for Everyone", ref: "2:9",
        dzh: "惟獨見那成為比天使小一點的耶穌；因為受死的苦，就得了尊貴榮耀為冠冕，叫他因著神的恩，為人人嘗了死味。",
        den: "We see Jesus, made a little lower than the angels, crowned with glory and honor because of death’s suffering, that by God’s grace he should taste death for everyone." },
      { zh: "釋放因怕死而為奴僕的人", en: "Freeing Those Enslaved by the Fear of Death", ref: "2:14-15",
        dzh: "特要藉著死敗壞那掌死權的，就是魔鬼，並要釋放那些一生因怕死而為奴僕的人。",
        den: "That through death he might bring to nothing the devil, who had the power of death, and deliver those who through fear of death were all their lifetime in bondage." }
    ],
    traits: [
      { k: "strength", zh: "「他稱他們為弟兄也不以為恥」（2:11）", en: "“He is not ashamed to call them brothers” (2:11)" },
      { k: "identity", zh: "「使救他們的元帥，因受苦難得以完全」（2:10）", en: "“The author of their salvation perfected through sufferings” (2:10)" }
    ],
    lesson: {
      zh: "這段有幾個動詞：他「為人人嘗了死味」（2:9）、「領許多的兒子進榮耀裡去」（2:10）、「親自成了血肉之體」（2:14）、「釋放」那些因怕死而為奴僕的人（2:15）、「成為慈悲忠信的大祭司」（2:17）。所有這一切的基礎是：「他凡事該與他的弟兄相同」；他自己被試探而受苦，就能搭救被試探的人（2:18）。",
      en: "Several verbs mark this passage: he “taste[d] death for everyone” (2:9), “bring[s] many children to glory” (2:10), “partook of” flesh and blood (2:14), “deliver[s]” those enslaved by fear of death (2:15), becomes “a merciful and faithful high priest” (2:17). The basis for all: “he was obligated in all things to be made like his brothers”; having suffered being tempted, he is able to help those who are tempted (2:18)."
    },
    quote: { ref: "2:17",
      zh: "他凡事該與他的弟兄相同，為要在神的事上成為慈悲忠信的大祭司",
      en: "he was obligated in all things to be made like his brothers, that he might become a merciful and faithful high priest" },
    keyVerses: ["2:9", "2:10", "2:11", "2:14", "2:15", "2:16", "2:17", "2:18"],
    intro: {
      zh: "「但有人在經上某處證明說：人算甚麼，你竟顧念他？」（2:6）2:6-8 引用詩篇 8:4-6：詩裡說的是人，在這裡用在耶穌身上。2:10 的「元帥」（archegos）也可譯為「創始者」「先鋒」；「得以完全」不是說耶穌有缺陷，而是被帶到完成使命的終點。",
      en: "“But one has somewhere testified, saying, ‘What is man, that you think of him?’” (2:6). 2:6–8 quotes Psalm 8:4–6, a psalm about humanity, applied here to Jesus. “Author” (archegos, 2:10) can also be “pioneer” or “founder”; “perfect” does not say Jesus was defective but that he was brought to the completion of his mission."
    },
    tip: {
      zh: "2:6-8 引用詩篇 8:4-6，在詩中說的是人，在這裡用在耶穌身上；2:10「得以完全」不是說耶穌有缺陷，而是被帶到他完成使命的終點；2:9「為人人」的範圍，各傳統有不同解釋。",
      en: "2:6–8 quotes Psalm 8:4–6, about humanity, applied to Jesus; “perfect” (2:10) does not mean he was defective but brought to the end of his mission; the extent of “for everyone” (2:9) traditions explain differently."
    },
    related: ["throne_of_grace", "god_has_spoken", "better_than_angels", "greater_than_moses"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "greater_than_moses", book: "hebrews", no: 5, kind: "other", type: "faith", rarity: 3,
    zh: "比摩西更配多得榮耀", en: "Greater Than Moses",
    tag: { zh: "我們若堅持到底，便是他的家了", en: "We Are His House If We Hold Fast" },
    role: { zh: "僕人與兒子（3:1-6）", en: "The servant and the Son (3:1–6)" },
    ch: [3],
    passages: ["3:1-6"],
    moves: [
      { zh: "應當思想耶穌", en: "Consider Jesus", ref: "3:1",
        dzh: "同蒙天召的聖潔弟兄啊，你們應當思想我們所認為使者、為大祭司的耶穌。",
        den: "Therefore, holy brothers, partakers of a heavenly calling, consider the Apostle and High Priest of our confession, Jesus;" },
      { zh: "建造房屋的比房屋更尊榮", en: "The Builder Has More Honor Than the House", ref: "3:3",
        dzh: "他比摩西算是更配多得榮耀，好像建造房屋的比房屋更尊榮；",
        den: "For he has been counted worthy of more glory than Moses, because he who built the house has more honor than the house." }
    ],
    traits: [
      { k: "strength", zh: "耶穌與摩西都「盡忠」（3:2）", en: "Both Jesus and Moses were “faithful” (3:2)" },
      { k: "identity", zh: "「使者」與「大祭司」兩個稱號（3:1）", en: "Two titles: “Apostle” and “High Priest” (3:1)" }
    ],
    lesson: {
      zh: "作者沒有貶低摩西：摩西「在神的全家盡忠」，為將來必傳說的事作見證（3:5）。但基督是「兒子，治理神的家」，摩西是僕人。房屋的建造者比房屋更尊榮（3:3）。然後是一句帶條件的話：「我們若將可誇的盼望和膽量堅持到底，便是他的家了」（3:6），為下面的警告作預備。",
      en: "The author does not belittle Moses: he was “faithful in all his house,” a testimony to what was to be spoken later (3:5). But Christ is “a Son over his house,” while Moses is a servant. The builder has more honor than the house (3:3). Then a conditional line: “whose house we are, if we hold fast our confidence and the glorying of our hope firm to the end” (3:6), preparing the warnings that follow."
    },
    quote: { ref: "3:6",
      zh: "我們若將可誇的盼望和膽量堅持到底，便是他的家了",
      en: "whose house we are, if we hold fast our confidence and the glorying of our hope firm to the end" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6"],
    intro: {
      zh: "「同蒙天召的聖潔弟兄啊，你們應當思想我們所認為使者、為大祭司的耶穌。」（3:1）「使者」（apostolos）在新約中只在這裡用於耶穌。3:2-6 引自民數記 12:7：摩西在神的全家盡忠。3:6 的「若」如何與信徒的穩固相配，也見 3:14、6:4-8、10:26-39。",
      en: "“Therefore, holy brothers, partakers of a heavenly calling, consider the Apostle and High Priest of our confession, Jesus” (3:1). “Apostle” (apostolos) is used of Jesus only here in the New Testament. 3:2–6 echoes Numbers 12:7: Moses faithful in all God’s house. How the “if” of 3:6 fits the security of believers is also seen in 3:14, 6:4–8 and 10:26–39."
    },
    tip: {
      zh: "3:6「我們若……堅持到底，便是他的家了」的「若」，是說持守是結果還是條件，各傳統有不同讀法，也見 3:14、6:4-8、10:26-39。",
      en: "Whether the “if” of 3:6 (“if we hold fast… firm to the end”) makes holding fast a result or a condition traditions read differently, see also 3:14, 6:4–8, 10:26–39."
    },
    related: ["made_like_his_brothers", "enter_his_rest", "better_than_angels", "the_preacher_to_the_hebrews"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "enter_his_rest", book: "hebrews", no: 6, kind: "other", type: "heaven", rarity: 4,
    zh: "進入他的安息", en: "Entering His Rest",
    tag: { zh: "你們今日若聽他的話，就不可硬著心", en: "Today, If You Will Hear His Voice, Do Not Harden Your Hearts" },
    role: { zh: "曠野的警戒（3:7–4:13）", en: "The wilderness warning (3:7–4:13)" },
    ch: [3, 4],
    passages: ["3:7-19", "4:1-13"],
    moves: [
      { zh: "今日若聽他的話", en: "Today, If You Hear His Voice", ref: "3:7-8",
        dzh: "聖靈有話說：你們今日若聽他的話，就不可硬著心，像在曠野惹他發怒、試探他的時候一樣。",
        den: "Today if you will hear his voice, don’t harden your hearts, as in the rebellion, like as in the day of the trial in the wilderness," },
      { zh: "安息日的安息為神的子民存留", en: "A Sabbath Rest Remains", ref: "4:9",
        dzh: "這樣看來，必另有一安息日的安息為神的子民存留。",
        den: "There remains therefore a Sabbath rest for the people of God." }
    ],
    traits: [
      { k: "strength", zh: "「天天彼此相勸」（3:13）", en: "“Exhort one another day by day” (3:13)" },
      { k: "weakness", zh: "他們「不能進入安息是因為不信的緣故」（3:19）", en: "“They were not able to enter in because of unbelief” (3:19)" }
    ],
    lesson: {
      zh: "作者把詩篇 95 當作講道的經文：曠野的那一代「心裡常常迷糊」，聽見卻不信，倒在曠野（3:10、17-19）。「今日」這個字很關鍵：只要還叫「今日」，就還有機會（3:13；4:7）。「安息」有幾層：迦南地、創造之後的安息日，以及神的子民還要進入的安息（4:9）。福音傳給他們，「所聽見的道與他們無益，因為他們沒有信心與所聽見的道調和」（4:2）。",
      en: "The author takes Psalm 95 as his sermon text: the wilderness generation “always err in their heart,” heard but did not believe, and fell in the desert (3:10, 17–19). The word “today” is key: as long as it is called “today” there is opportunity (3:13; 4:7). “Rest” has layers: the land of Canaan, the Sabbath rest after creation, and a rest still to enter (4:9). The good news was preached to them, “but the word they heard didn’t profit them, because it wasn’t mixed with faith” (4:2)."
    },
    quote: { ref: "4:9",
      zh: "必另有一安息日的安息為神的子民存留",
      en: "There remains therefore a Sabbath rest for the people of God" },
    keyVerses: ["3:7", "3:8", "3:12", "3:13", "3:19", "4:1", "4:2", "4:9", "4:11", "4:12", "4:13"],
    intro: {
      zh: "「聖靈有話說：你們今日若聽他的話，就不可硬著心。」（3:7-8）引自詩篇 95:7-11。4:8 的「約書亞」，希臘文與「耶穌」同字，一般讀為約書亞，也有人讀為耶穌。4:12-13 說「神的道是活潑的，是有功效的，比一切兩刃的劍更快」，作為這段警告的結尾：道也要審察人心中的思念。",
      en: "“Therefore, even as the Holy Spirit says, ‘Today if you will hear his voice, don’t harden your hearts’” (3:7–8), from Psalm 95:7–11. “Joshua” in 4:8 is the same word as “Jesus” in Greek, generally read as Joshua, though some read Jesus. 4:12–13 says “the word of God is living and active, and sharper than any two-edged sword,” closing the warning: the word also discerns the thoughts and intentions of the heart."
    },
    tip: {
      zh: "「安息」在這段有幾層意思：迦南地、創造後的安息日、將來的安息；4:8「約書亞」與「耶穌」在希臘文是同一個字；4:12「神的道」指聖經的話，或指基督（logos），有不同讀法。",
      en: "“Rest” has several layers here: the land of Canaan, the Sabbath after creation, a future rest; “Joshua” (4:8) and “Jesus” are the same Greek word; “the word of God” (4:12) as Scripture’s word or Christ (logos) is read differently."
    },
    related: ["greater_than_moses", "throne_of_grace", "dull_of_hearing", "draw_near_hold_fast"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "throne_of_grace", book: "hebrews", no: 7, kind: "other", type: "faith", rarity: 5,
    zh: "坦然來到施恩的寶座前", en: "The Throne of Grace",
    tag: { zh: "他也曾凡事受過試探，與我們一樣，只是他沒有犯罪", en: "Tempted in All Points as We Are, Yet Without Sin" },
    role: { zh: "大祭司耶穌（4:14–5:10）", en: "Jesus the great high priest (4:14–5:10)" },
    ch: [4, 5],
    passages: ["4:14-16", "5:1-10"],
    moves: [
      { zh: "能體恤我們的軟弱", en: "Touched with Our Weakness", ref: "4:15",
        dzh: "因我們的大祭司並非不能體恤我們的軟弱。他也曾凡事受過試探，與我們一樣，只是他沒有犯罪。",
        den: "For we don’t have a high priest who can’t be touched with the feeling of our infirmities, but one who has been in all points tempted like we are, yet without sin." },
      { zh: "坦然來到施恩的寶座前", en: "Draw Near with Boldness", ref: "4:16",
        dzh: "所以，我們只管坦然無懼地來到施恩的寶座前，為要得憐恤，蒙恩惠，作隨時的幫助。",
        den: "Let us therefore draw near with boldness to the throne of grace, that we may receive mercy, and may find grace for help in time of need." }
    ],
    traits: [
      { k: "strength", zh: "「他雖然為兒子，還是因所受的苦難學了順從」（5:8）", en: "“Though he was a Son, yet learned obedience by the things which he suffered” (5:8)" },
      { k: "identity", zh: "「大聲哀哭，流淚禱告」（5:7）", en: "“Strong crying and tears” (5:7)" }
    ],
    lesson: {
      zh: "「所以」是這段的轉折：因為我們有這樣的大祭司，所以可以「坦然無懼」地來到施恩的寶座前（4:16）。他不是遙遠、不能體恤的，而是「凡事受過試探，與我們一樣，只是他沒有犯罪」（4:15）。第 5 章再說大祭司的條件：從人中挑選，能體諒愚蒙的人，蒙神所召；基督「在肉體的時候，既大聲哀哭，流淚禱告」，並「因所受的苦難學了順從」（5:7-8）。",
      en: "“Therefore” turns the passage: because we have such a high priest, we may draw near with boldness to the throne of grace (4:16). He is not distant and unfeeling but “tempted like we are, yet without sin” (4:15). Chapter 5 gives a high priest’s conditions: taken from among men, able to deal gently with the ignorant, called by God; Christ, “in the days of his flesh,” offered “prayers and petitions with strong crying and tears” and “learned obedience by the things which he suffered” (5:7–8)."
    },
    quote: { ref: "4:16",
      zh: "我們只管坦然無懼地來到施恩的寶座前，為要得憐恤，蒙恩惠，作隨時的幫助",
      en: "draw near with boldness to the throne of grace, that we may receive mercy, and may find grace for help in time of need" },
    keyVerses: ["4:14", "4:15", "4:16", "5:1", "5:2", "5:5", "5:6", "5:7", "5:8", "5:9", "5:10"],
    intro: {
      zh: "「我們既然有一位已經升入高天尊榮的大祭司，就是神的兒子耶穌，便當持定所承認的道。」（4:14）5:7 說基督「大聲哀哭，流淚禱告，懇求那能救他免死的主」，常被聯想到客西馬尼園，但經文沒有指明。5:6、10 引用詩篇 110:4：「你是照著麥基洗德的等次永遠為祭司。」",
      en: "“Having then a great high priest, who has passed through the heavens, Jesus, the Son of God, let us hold tightly to our confession” (4:14). 5:7 says Christ offered prayers “with strong crying and tears to him who was able to save him from death,” often linked to Gethsemane though the text does not say. 5:6, 10 quote Psalm 110:4: “You are a priest forever, after the order of Melchizedek.”"
    },
    tip: {
      zh: "5:7「大聲哀哭，流淚禱告」常被聯想到客西馬尼園，但經文沒有指明；「得以完全」（5:9）見 2:10 的說明。",
      en: "“Strong crying and tears” (5:7) is often linked to Gethsemane though the text does not say; “perfect” (5:9) see the note at 2:10."
    },
    related: ["made_like_his_brothers", "melchizedek", "enter_his_rest", "draw_near_hold_fast"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "dull_of_hearing", book: "hebrews", no: 8, kind: "other", type: "wisdom", rarity: 4,
    zh: "吃奶與吃乾糧", en: "Milk and Solid Food",
    tag: { zh: "親愛的弟兄們，我們深信你們的行為強過這些", en: "Beloved, We Are Persuaded of Better Things for You" },
    role: { zh: "警戒與勉勵（5:11–6:12）", en: "Warning and encouragement (5:11–6:12)" },
    ch: [5, 6],
    passages: ["5:11-14", "6:1-12"],
    moves: [
      { zh: "長大成人才能吃乾糧", en: "Solid Food for the Mature", ref: "5:14",
        dzh: "惟獨長大成人的才能吃乾糧；他們的心竅習練得通達，就能分辨好歹了。",
        den: "But solid food is for those who are full grown, who by reason of use have their senses exercised to discern good and evil." },
      { zh: "近乎得救", en: "Things That Accompany Salvation", ref: "6:9",
        dzh: "親愛的弟兄們，我們雖是這樣說，卻深信你們的行為強過這些，而且近乎得救。",
        den: "But, beloved, we are persuaded of better things for you, and things that accompany salvation, even though we speak like this." }
    ],
    traits: [
      { k: "strength", zh: "「神並非不公義，竟忘記你們所做的工」（6:10）", en: "“God is not unrighteous, so as to forget your work” (6:10)" },
      { k: "weakness", zh: "「成了那必須吃奶、不能吃乾糧的人」（5:12）", en: "“You have come to need milk, and not solid food” (5:12)" }
    ],
    lesson: {
      zh: "作者責備他們：「本該作師傅」，卻還得有人從頭教導（5:12）。他要他們離開開端的道理，「竭力進到完全的地步」（6:1）。中間有一段全書最難的警告（6:4-8）：那些蒙了光照、嘗過天恩、又於聖靈有分的人，若是離棄，就不能叫他們重新懊悔。但作者馬上轉身：「我們深信你們的行為強過這些」（6:9），神不忘記你們的工和愛心（6:10），並勉勵他們效法那些憑信心和忍耐承受應許的人（6:12）。",
      en: "The author rebukes them: they “should be teachers” but need someone to teach the basics again (5:12). He urges them to leave the elementary teaching and “press on to perfection” (6:1). In the middle is the book’s hardest warning (6:4–8): those once enlightened, who tasted the heavenly gift and shared the Holy Spirit, if they fall away, cannot be renewed to repentance. But he turns at once: “we are persuaded of better things for you” (6:9), God will not forget their work and love (6:10), and he urges them to imitate those who through faith and perseverance inherit the promises (6:12)."
    },
    quote: { ref: "5:14",
      zh: "惟獨長大成人的才能吃乾糧",
      en: "solid food is for those who are full grown" },
    keyVerses: ["5:11", "5:12", "5:13", "5:14", "6:1", "6:4", "6:6", "6:9", "6:10", "6:11", "6:12"],
    intro: {
      zh: "「論到麥基洗德，我們有好些話，並且難以解明，因為你們聽不進去。」（5:11）6:1-2 列出「開端的道理」：懊悔死行、信靠神、各樣洗禮、按手之禮、死人復活、永遠審判。6:4-6「不能叫他們重新懊悔了」是新約最受討論的警告之一，各傳統有不同解釋。",
      en: "“About him we have many words to say, and hard to interpret, seeing you have become dull of hearing” (5:11). 6:1–2 lists the “first principles”: repentance from dead works, faith toward God, baptisms, laying on of hands, resurrection of the dead, eternal judgment. “It is impossible to renew them again to repentance” (6:4–6) is among the New Testament’s most debated warnings, explained differently across traditions."
    },
    tip: {
      zh: "6:4-8 是新約最受討論的警告之一：這些人是真信徒（會失去救恩，阿民念宗）、只是表面信的人（加爾文宗），還是警告本身就是持守的方法？各傳統有不同解釋；「不能叫他們重新懊悔」說的是不可能還是困難，也有不同讀法；6:9 緊接著說「深信你們的行為強過這些」。",
      en: "6:4–8 is among the New Testament’s most debated warnings: are these true believers who can lose salvation (Arminian), merely outward professors (Calvinist), or is the warning itself the means of perseverance? Traditions explain differently; whether “impossible to renew” means impossible or hard is also read differently; 6:9 follows at once with “persuaded of better things.”"
    },
    related: ["enter_his_rest", "anchor_of_the_soul", "draw_near_hold_fast", "shaking_kingdom"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "anchor_of_the_soul", book: "hebrews", no: 9, kind: "other", type: "heaven", rarity: 5,
    zh: "如同靈魂的錨", en: "An Anchor of the Soul",
    tag: { zh: "又堅固又牢靠，且通入幔內", en: "Sure and Steadfast, Entering Within the Veil" },
    role: { zh: "神的應許與誓言（6:13-20）", en: "God’s promise and oath (6:13–20)" },
    ch: [6],
    passages: ["6:13-20"],
    moves: [
      { zh: "指著自己起誓", en: "He Swore by Himself", ref: "6:13",
        dzh: "當初神應許亞伯拉罕的時候，因為沒有比自己更大可以指著起誓的，就指著自己起誓，",
        den: "For when God made a promise to Abraham, since he could swear by no one greater, he swore by himself," },
      { zh: "如同靈魂的錨", en: "An Anchor of the Soul", ref: "6:19",
        dzh: "我們有這指望，如同靈魂的錨，又堅固又牢靠，且通入幔內。",
        den: "This hope we have as an anchor of the soul, a hope both sure and steadfast and entering into that which is within the veil;" }
    ],
    traits: [
      { k: "strength", zh: "「神決不能說謊」，藉兩件不更改的事（6:18）", en: "“It is impossible for God to lie,” by two unchangeable things (6:18)" },
      { k: "weakness", zh: "亞伯拉罕「恆久忍耐」才得了所應許的（6:15）", en: "Abraham obtained the promise only “having patiently endured” (6:15)" }
    ],
    lesson: {
      zh: "神的應許不只是話，還加上誓言。他因為沒有比自己更大的，就指著自己起誓（6:13）。「藉這兩件不更改的事」（應許與誓言），那些逃往避難所的人可以大得勉勵（6:18）。作者用了一個航海的圖像：指望如同靈魂的錨。這個錨不是拋進海裡，而是通入「幔內」，那裡有「作先鋒的耶穌」已經為我們進去（6:19-20）。",
      en: "God’s promise is not only a word but is joined by an oath. Since he had no one greater, he swore by himself (6:13). “By two unchangeable things” (promise and oath) those who fled for refuge may have strong encouragement (6:18). The author uses a nautical image: hope is an anchor of the soul. This anchor is cast not into the sea but into “the veil,” where Jesus has entered as forerunner for us (6:19–20)."
    },
    quote: { ref: "6:19",
      zh: "我們有這指望，如同靈魂的錨，又堅固又牢靠",
      en: "This hope we have as an anchor of the soul, a hope both sure and steadfast" },
    keyVerses: ["6:13", "6:14", "6:15", "6:16", "6:17", "6:18", "6:19", "6:20"],
    intro: {
      zh: "「當初神應許亞伯拉罕的時候，因為沒有比自己更大可以指著起誓的，就指著自己起誓。」（6:13）6:14 引用創世記 22:16-17。6:19-20 是全書從勸勉轉向祭司職分的橋樑：「幔內」就是至聖所（參 9:3、10:20）。「錨」是新約中唯一把希望比作錨的地方。",
      en: "“For when God made a promise to Abraham, since he could swear by no one greater, he swore by himself” (6:13). 6:14 quotes Genesis 22:16–17. 6:19–20 is the book’s bridge from exhortation to priesthood: “within the veil” is the Holy of Holies (compare 9:3, 10:20). The anchor is the only place in the New Testament where hope is likened to an anchor."
    },
    tip: {
      zh: "「錨」是新約中唯一把希望比作錨的地方；「幔內」指至聖所（參 9:3、10:20），把耶穌稱為「先鋒」進入，是下一章論祭司職分的橋樑。",
      en: "The anchor is the New Testament’s only image of hope as an anchor; “within the veil” is the Holy of Holies (compare 9:3, 10:20), with Jesus entering as “forerunner,” the bridge to the next chapter on priesthood."
    },
    related: ["dull_of_hearing", "melchizedek", "throne_of_grace", "draw_near_hold_fast"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "melchizedek", book: "hebrews", no: 10, kind: "person", type: "vision", rarity: 4,
    zh: "麥基洗德", en: "Melchizedek",
    tag: { zh: "他是長遠活著，替他們祈求", en: "He Lives Forever to Make Intercession for Them" },
    role: { zh: "撒冷王，至高神的祭司（7:1-28）", en: "King of Salem, priest of God Most High (7:1–28)" },
    ch: [5, 6, 7],
    names: ["麥基洗德"], enNames: ["Melchizedek"],
    moves: [
      { zh: "撒冷王，至高神的祭司", en: "King of Salem, Priest of God Most High", ref: "7:1",
        dzh: "這麥基洗德就是撒冷王，又是至高神的祭司，本是長遠為祭司的。他當亞伯拉罕殺敗諸王回來的時候，就迎接他，給他祝福。",
        den: "For this Melchizedek, king of Salem, priest of God Most High, who met Abraham returning from the slaughter of the kings and blessed him," },
      { zh: "長遠活著，替他們祈求", en: "He Lives Forever to Intercede", ref: "7:25",
        dzh: "凡靠著他進到神面前的人，他都能拯救到底；因為他是長遠活著，替他們祈求。",
        den: "Therefore he is also able to save to the uttermost those who draw near to God through him, seeing that he lives forever to make intercession for them." }
    ],
    traits: [
      { k: "strength", zh: "他的名字是「仁義王」，他是「撒冷王」，就是「平安王」（7:2）", en: "His name means “king of righteousness,” and “king of Salem” means “king of peace” (7:2)" },
      { k: "identity", zh: "只在創世記 14:18-20 和詩篇 110:4 出現", en: "Appears only in Genesis 14:18–20 and Psalm 110:4" }
    ],
    lesson: {
      zh: "為甚麼是麥基洗德？因為耶穌出自猶大支派，不是利未人，不能照亞倫的等次作祭司（7:13-14）。作者在舊約裡找到另一種祭司：麥基洗德，既是王又是祭司，亞伯拉罕向他納十分之一，他給亞伯拉罕祝福，所以他比亞伯拉罕（以及他腰中的利未）更大（7:4-10）。耶穌是照著「無窮之生命的大能」成為祭司（7:16），而且是起誓立的（7:20-21），永遠長存，不需要接替（7:23-25）。",
      en: "Why Melchizedek? Because Jesus came from Judah, not Levi, and could not be a priest after Aaron’s order (7:13–14). The author finds another kind of priest in the Old Testament: Melchizedek, both king and priest, to whom Abraham gave a tenth and who blessed Abraham, so greater than Abraham (and Levi in his loins) (7:4–10). Jesus is priest “after the power of an endless life” (7:16), made with an oath (7:20–21), who lives forever and needs no successor (7:23–25)."
    },
    quote: { ref: "7:3",
      zh: "他無父，無母，無族譜，無生之始，無命之終",
      en: "without father, without mother, without genealogy, having neither beginning of days nor end of life" },
    keyVerses: ["7:1", "7:2", "7:3", "7:4", "7:11", "7:16", "7:17", "7:21", "7:24", "7:25", "7:26", "7:27"],
    intro: {
      zh: "「這麥基洗德就是撒冷王，又是至高神的祭司，本是長遠為祭司的。」（7:1）創世記 14:18-20 記載他給亞伯拉罕餅和酒，並為他祝福；詩篇 110:4 說彌賽亞「是照著麥基洗德的等次永遠為祭司」。7:3「無父，無母，無族譜」，說的是經文沒有記載他的家譜，不一定是說他是天使或基督的顯現（有人這樣讀）。",
      en: "“For this Melchizedek, king of Salem, priest of God Most High” (7:1). Genesis 14:18–20 records him giving Abraham bread and wine and blessing him; Psalm 110:4 says the Messiah is “a priest forever, after the order of Melchizedek.” “Without father, without mother, without genealogy” (7:3) says that Scripture records no genealogy, not necessarily that he was an angel or an appearance of Christ (as some read)."
    },
    tip: {
      zh: "麥基洗德只在創世記 14 章和詩篇 110:4 出現；7:3「無父無母」是說經文沒有記載他的家譜；第 7 章的論證（利未在亞伯拉罕腰中納十分之一）是當時猶太釋經的方式，需要在這個脈絡中理解。",
      en: "Melchizedek appears only in Genesis 14 and Psalm 110:4; “without father or mother” (7:3) says no genealogy is recorded; the argument of chapter 7 (Levi tithing in Abraham’s loins) is in the style of Jewish interpretation of that time and must be understood in that context."
    },
    related: ["throne_of_grace", "anchor_of_the_soul", "better_covenant", "one_sacrifice"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "better_covenant", book: "hebrews", no: 11, kind: "other", type: "faith", rarity: 4,
    zh: "更美之約", en: "A Better Covenant",
    tag: { zh: "我要將我的律法寫在他們心上", en: "I Will Write My Laws on Their Hearts" },
    role: { zh: "耶利米書 31 章的新約（第 8 章）", en: "The new covenant of Jeremiah 31 (ch 8)" },
    ch: [8],
    passages: ["8:1-13"],
    moves: [
      { zh: "更美之約的中保", en: "Mediator of a Better Covenant", ref: "8:6",
        dzh: "如今耶穌所得的職任是更美的，正如他作更美之約的中保；這約原是憑更美之應許立的。",
        den: "But now he has obtained a more excellent ministry, by so much as he is also the mediator of a better covenant, which on better promises has been given as law." },
      { zh: "寫在他們心上", en: "Written on Their Hearts", ref: "8:10",
        dzh: "我要將我的律法放在他們裡面，寫在他們心上；我要作他們的神；他們要作我的子民。",
        den: "I will put my laws into their mind, I will also write them on their hearts. I will be their God, and they will be my people." }
    ],
    traits: [
      { k: "strength", zh: "「他們從最小的到至大的，都必認識我」（8:11）", en: "“All will know me, from their least to their greatest” (8:11)" },
      { k: "identity", zh: "全段引用耶利米書 31:31-34", en: "The passage quotes Jeremiah 31:31–34 in full" }
    ],
    lesson: {
      zh: "「第一要緊的」是：我們有一位坐在天上至大者寶座右邊的大祭司，在「真帳幕」裡作執事（8:1-2）。地上的祭司所供奉的是「天上事的形狀和影像」（8:5）。這位大祭司是更美之約的中保。作者引用耶利米書 31 章，說明這約的內容：律法放在裡面、寫在心上；從最小到至大的都認識主；罪被寬恕，不再被記念（8:10-12）。",
      en: "“The main point” is: we have a high priest seated at the right hand of the throne of the Majesty in heaven, serving in “the true tabernacle” (8:1–2). Earthly priests serve “a copy and shadow of the heavenly things” (8:5). This high priest is mediator of a better covenant. The author quotes Jeremiah 31 for its content: the law put within and written on hearts; all know the Lord from least to greatest; sins forgiven and remembered no more (8:10–12)."
    },
    quote: { ref: "8:12",
      zh: "我要寬恕他們的不義，不再記念他們的罪愆",
      en: "I will be merciful to their unrighteousness. I will remember their sins and lawless deeds no more" },
    keyVerses: ["8:1", "8:2", "8:5", "8:6", "8:7", "8:8", "8:10", "8:11", "8:12", "8:13"],
    intro: {
      zh: "「我們所講的事，其中第一要緊的，就是我們有這樣的大祭司。」（8:1）8:8-12 是新約最長的舊約引文（耶利米書 31:31-34）。8:13 說「既說新約，就以前約為舊了；但那漸舊漸衰的，就必快歸無有了」。「新約」與「舊約」的關係（取代、成全，還是更新），各傳統有不同的說法。",
      en: "“Now in the things which we are saying, the main point is this. We have such a high priest” (8:1). 8:8–12 is the longest Old Testament quotation in the New Testament (Jeremiah 31:31–34). 8:13 says “In that he says, ‘A new covenant,’ he has made the first old… near to vanishing away.” The relation of new and old covenants (replacement, fulfillment or renewal) traditions describe differently."
    },
    tip: {
      zh: "「新約」與「舊約」的關係（取代、成全，或更新），各傳統有不同看法；8:13「就快歸無有了」，常被讀為寫作時聖殿尚存（約主後 70 年以前），但也有不同讀法。",
      en: "The relation of new and old covenants (replacement, fulfillment or renewal) traditions see differently; “near to vanishing away” (8:13) is often read as the temple still standing (before about AD 70), though read differently by others."
    },
    related: ["melchizedek", "blood_of_christ", "one_sacrifice", "draw_near_hold_fast"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "blood_of_christ", book: "hebrews", no: 12, kind: "other", type: "power", rarity: 5,
    zh: "他自己的血，只一次進入聖所", en: "Through His Own Blood, Once for All",
    tag: { zh: "若不流血，罪就不得赦免", en: "Without the Shedding of Blood There Is No Remission" },
    role: { zh: "帳幕與聖所（第 9 章）", en: "The tabernacle and the sanctuary (ch 9)" },
    ch: [9],
    passages: ["9:1-28"],
    moves: [
      { zh: "用自己的血，只一次進入聖所", en: "Entered Once Through His Own Blood", ref: "9:12",
        dzh: "並且不用山羊和牛犢的血，乃用自己的血，只一次進入聖所，成了永遠贖罪的事。",
        den: "Nor yet through the blood of goats and calves, but through his own blood, entered in once for all into the Holy Place, having obtained eternal redemption." },
      { zh: "若不流血，罪就不得赦免", en: "No Remission Without Blood", ref: "9:22",
        dzh: "按著律法，凡物差不多都是用血潔淨的；若不流血，罪就不得赦免了。",
        den: "According to the law, nearly everything is cleansed with blood, and apart from shedding of blood there is no remission." }
    ],
    traits: [
      { k: "strength", zh: "他的血「更能洗淨你們的心」，使人事奉永生神（9:14）", en: "His blood “cleanse[s] your conscience… to serve the living God” (9:14)" },
      { k: "identity", zh: "「按著定命，人人都有一死，死後且有審判」（9:27）", en: "“It is appointed for men to die once, and after this, judgment” (9:27)" }
    ],
    lesson: {
      zh: "作者先描繪舊的帳幕：聖所、至聖所、約櫃、一年一次大祭司帶著血進入（9:1-7）。聖靈用此指明：進入至聖所的路還未顯明（9:8）。然後是基督：「經過那更大更全備的帳幕」，不用山羊和牛犢的血，乃用自己的血，只一次進入，成了永遠贖罪的事（9:11-12）。他的血能洗淨良心，使人事奉永生神（9:14）。他在末世顯現一次，把自己獻為祭，除掉罪；將來要第二次顯現，與罪無關，乃是為拯救等候他的人（9:26-28）。",
      en: "The author first describes the old tabernacle: the Holy Place, the Holy of Holies, the ark, the high priest entering once a year with blood (9:1–7). By this the Holy Spirit shows that the way into the Holy of Holies was not yet revealed (9:8). Then Christ: “through the greater and more perfect tabernacle,” not with the blood of goats and calves but with his own blood, once for all, obtaining eternal redemption (9:11–12). His blood cleanses the conscience to serve the living God (9:14). Once at the end of the ages he appeared to put away sin by the sacrifice of himself; he will appear a second time, without sin, for those who wait for him (9:26–28)."
    },
    quote: { ref: "9:14",
      zh: "基督藉著永遠的靈，將自己無瑕無疵獻給神，他的血豈不更能洗淨你們的心",
      en: "the blood of Christ, who through the eternal Spirit offered himself without defect to God, cleanse your conscience" },
    keyVerses: ["9:1", "9:7", "9:8", "9:11", "9:12", "9:14", "9:15", "9:22", "9:24", "9:26", "9:27", "9:28"],
    intro: {
      zh: "「原來前約有禮拜的條例和屬世界的聖幕。」（9:1）9:4 提到約櫃裡的嗎哪金罐、亞倫發過芽的杖和兩塊約版。9:16-17 的「遺命」與「約」在希臘文是同一個字（diatheke），作者似乎利用了雙關。9:28 說基督「將來要向那等候他的人第二次顯現」。",
      en: "“Now indeed even the first covenant had ordinances of divine service, and an earthly sanctuary” (9:1). 9:4 mentions the golden pot of manna, Aaron’s rod that budded and the tablets in the ark. “Will and testament” and “covenant” in 9:16–17 are the same Greek word (diatheke), and the author seems to use the double meaning. 9:28 says Christ “will appear a second time… to those who are eagerly waiting for him.”"
    },
    tip: {
      zh: "9:16-17 的「遺命」與「約」在希臘文是同一個字（diatheke），作者似乎利用了雙關；9:11-12 的「更大更全備的帳幕」「聖所」指天上的聖所，各傳統對其意義有不同解釋。",
      en: "“Will” and “covenant” in 9:16–17 are the same Greek word (diatheke), and the author seems to use the double meaning; “the greater and more perfect tabernacle” and “the Holy Place” (9:11–12) point to the heavenly sanctuary, whose meaning traditions explain differently."
    },
    related: ["better_covenant", "one_sacrifice", "melchizedek", "draw_near_hold_fast"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "one_sacrifice", book: "hebrews", no: 13, kind: "other", type: "faith", rarity: 4,
    zh: "只一次獻上他的身體", en: "The One Sacrifice",
    tag: { zh: "你曾給我預備了身體", en: "A Body You Prepared for Me" },
    role: { zh: "律法的影兒與基督的獻祭（10:1-18）", en: "The law’s shadow and Christ’s offering (10:1–18)" },
    ch: [10],
    passages: ["10:1-18"],
    moves: [
      { zh: "你曾給我預備了身體", en: "A Body You Prepared", ref: "10:5",
        dzh: "所以基督到世上來的時候，就說：神啊，祭物和禮物是你不願意的；你曾給我預備了身體。",
        den: "Therefore when he comes into the world, he says, “Sacrifice and offering you didn’t desire, but you prepared a body for me." },
      { zh: "只一次獻上，就得以成聖", en: "Sanctified Once for All", ref: "10:10",
        dzh: "我們憑這旨意，靠耶穌基督，只一次獻上他的身體，就得以成聖。",
        den: "By which will we have been sanctified through the offering of the body of Jesus Christ once for all." }
    ],
    traits: [
      { k: "strength", zh: "「因為他一次獻祭，便叫那得以成聖的人永遠完全」（10:14）", en: "“By one offering he has perfected forever those who are being sanctified” (10:14)" },
      { k: "weakness", zh: "公牛和山羊的血「斷不能除罪」（10:4）", en: "The blood of bulls and goats “can[not] take away sins” (10:4)" }
    ],
    lesson: {
      zh: "律法是「將來美事的影兒，不是本物的真像」（10:1）：祭物每年重複，反成為「每年想起罪來」（10:3）。作者把詩篇 40 的話放在基督的口中：「祭物和禮物是你不願意的；你曾給我預備了身體……我來了，為要照你的旨意行」（10:5-7）。他的順服就是獻祭：「只一次獻上他的身體，就得以成聖」（10:10）。祭司天天站著，基督卻獻了一次永遠的祭，就坐下了（10:11-12）。「罪過既已赦免，就不用再為罪獻祭了」（10:18）。",
      en: "The law is “a shadow of the good to come, not the very image of the things” (10:1): sacrifices repeated yearly are “a yearly reminder of sins” (10:3). The author puts words of Psalm 40 in Christ’s mouth: “Sacrifice and offering you didn’t desire, but you prepared a body for me… I have come to do your will” (10:5–7). His obedience is the sacrifice: “sanctified through the offering of the body of Jesus Christ once for all” (10:10). Priests stand daily, but Christ offered one sacrifice forever and sat down (10:11–12). “Where remission of these is, there is no more offering for sin” (10:18)."
    },
    quote: { ref: "10:10",
      zh: "我們憑這旨意，靠耶穌基督，只一次獻上他的身體，就得以成聖",
      en: "we have been sanctified through the offering of the body of Jesus Christ once for all" },
    keyVerses: ["10:1", "10:3", "10:4", "10:5", "10:7", "10:9", "10:10", "10:11", "10:12", "10:14", "10:17", "10:18"],
    intro: {
      zh: "「律法既是將來美事的影兒，不是本物的真像，總不能藉著每年常獻一樣的祭物叫那近前來的人得以完全。」（10:1）10:5-7 引用詩篇 40:6-8 的七十士譯本，「你曾給我預備了身體」，與希伯來文的「你開通了我的耳朵」措辭不同。10:14「得以成聖」是現在進行的過程，又是已經完成的狀態，各傳統強調不同。",
      en: "“For the law, having a shadow of the good to come, not the very image of the things, can never with the same sacrifices year by year… make perfect those who draw near” (10:1). 10:5–7 quotes the Septuagint of Psalm 40:6–8, “you prepared a body for me,” which differs in wording from the Hebrew, “you have opened my ears.” “Are being sanctified” (10:14) is both an ongoing process and a completed state, emphasized differently by traditions."
    },
    tip: {
      zh: "10:5-7 引用詩篇 40:6-8 的七十士譯本（「你曾給我預備了身體」），與希伯來文的「你開通了我的耳朵」措辭不同；「成聖」與「完全」（10:10、14）既是已完成的，也是進行中的，各傳統強調不同。",
      en: "10:5–7 quotes the Septuagint of Psalm 40:6–8 (“a body you prepared”), differing from the Hebrew (“you have opened my ears”); “sanctified” and “perfected” (10:10, 14) are both completed and ongoing, emphasized differently across traditions."
    },
    related: ["blood_of_christ", "better_covenant", "draw_near_hold_fast", "melchizedek"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "draw_near_hold_fast", book: "hebrews", no: 14, kind: "other", type: "faith", rarity: 5,
    zh: "坦然進入至聖所", en: "Draw Near, Hold Fast, Provoke to Love",
    tag: { zh: "也要堅守我們所承認的指望，不至搖動", en: "Hold Fast the Confession of Our Hope Without Wavering" },
    role: { zh: "三個「讓我們」與持守（10:19-39）", en: "Three “let us” and perseverance (10:19–39)" },
    ch: [10],
    passages: ["10:19-39"],
    moves: [
      { zh: "存著誠心來到神面前", en: "Draw Near with a True Heart", ref: "10:22",
        dzh: "就當存著誠心和充足的信心來到神面前；",
        den: "Let’s draw near with a true heart in fullness of faith," },
      { zh: "不可停止聚會", en: "Not Forsaking Assembling Together", ref: "10:24-25",
        dzh: "又要彼此相顧，激發愛心，勉勵行善。你們不可停止聚會，好像那些停止慣了的人，倒要彼此勸勉",
        den: "Let us consider how to provoke one another to love and good works, not forsaking our own assembling together, as the custom of some is, but exhorting one another;" }
    ],
    traits: [
      { k: "strength", zh: "「又有一位大祭司治理神的家」（10:21）", en: "“A great priest over God’s house” (10:21)" },
      { k: "weakness", zh: "「你們不可丟棄勇敢的心」（10:35）", en: "“Don’t throw away your boldness” (10:35)" }
    ],
    lesson: {
      zh: "「所以」帶出三個「讓我們」：來到神面前（10:22）、堅守所承認的指望（10:23）、彼此相顧，激發愛心，勉勵行善，不停止聚會（10:24-25）。理由是：我們既因耶穌的血得以坦然進入至聖所（10:19-20），那應許我們的是信實的（10:23）。作者又提醒他們早期的日子：被毀謗、家業被搶，卻甘心忍受，因為知道自己有更美長存的家業（10:32-34）。「你們不可丟棄勇敢的心」（10:35）；「我們卻不是退後入沉淪的那等人，乃是有信心以致靈魂得救的人」（10:39）。",
      en: "“Therefore” brings three “let us”: draw near (10:22), hold fast the confession of hope (10:23), consider one another to provoke love and good works, not forsaking assembling together (10:24–25). The ground: we have boldness to enter the holy place by the blood of Jesus (10:19–20), and he who promised is faithful (10:23). The author recalls their early days: reproach, plundered possessions joyfully accepted, knowing they have a better and lasting possession (10:32–34). “Don’t throw away your boldness” (10:35); “we are not of those who shrink back to destruction, but of those who have faith to the saving of the soul” (10:39)."
    },
    quote: { ref: "10:23",
      zh: "也要堅守我們所承認的指望，不至搖動，因為那應許我們的是信實的",
      en: "let us hold fast the confession of our hope without wavering; for he who promised is faithful" },
    keyVerses: ["10:19", "10:20", "10:22", "10:23", "10:24", "10:25", "10:32", "10:34", "10:35", "10:36", "10:38", "10:39"],
    intro: {
      zh: "「弟兄們，我們既因耶穌的血得以坦然進入至聖所。」（10:19）10:26-31 是一個極嚴厲的警告：「我們既然知道真道以後，若故意犯罪，就再沒有贖罪的祭了」，各傳統對它的對象有不同解釋（參 6:4-8）。10:37-38 引用哈巴谷書 2:3-4：「義人必因信得生。他若退後，我心裡就不喜歡他。」",
      en: "“Having therefore, brothers, boldness to enter into the holy place by the blood of Jesus” (10:19). 10:26–31 is a very severe warning: if we sin willfully after receiving the knowledge of the truth, there remains no more sacrifice for sins, whose target traditions explain differently (compare 6:4–8). 10:37–38 quotes Habakkuk 2:3–4: “the righteous will live by faith. If he shrinks back, my soul has no pleasure in him.”"
    },
    tip: {
      zh: "10:26-31「故意犯罪，就再沒有贖罪的祭了」是新約最嚴厲的警告之一，各傳統對它的對象有不同解釋（參 6:4-8）；10:25 說明早期信徒中有「停止聚會」的人；10:37-38 引用哈巴谷書 2:3-4。",
      en: "10:26–31 (“if we sin willfully… no more sacrifice”) is among the New Testament’s most severe warnings, its target explained differently (compare 6:4–8); 10:25 shows some had stopped assembling; 10:37–38 quotes Habakkuk 2:3–4."
    },
    related: ["one_sacrifice", "throne_of_grace", "faith_defined", "cloud_of_witnesses"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "faith_defined", book: "hebrews", no: 15, kind: "other", type: "faith", rarity: 5,
    zh: "信就是所望之事的實底", en: "Faith Is the Assurance of Things Hoped For",
    tag: { zh: "人非有信，就不能得神的喜悅", en: "Without Faith It Is Impossible to Please God" },
    role: { zh: "信心的開端（11:1-7）", en: "The beginning of the roll of faith (11:1–7)" },
    ch: [11],
    passages: ["11:1-7"],
    moves: [
      { zh: "所望之事的實底", en: "Assurance of Things Hoped For", ref: "11:1",
        dzh: "信就是所望之事的實底，是未見之事的確據。",
        den: "Now faith is assurance of things hoped for, proof of things not seen." },
      { zh: "非有信就不能得神的喜悅", en: "Without Faith It Is Impossible to Please Him", ref: "11:6",
        dzh: "人非有信，就不能得神的喜悅；因為到神面前來的人必須信有神，且信他賞賜那尋求他的人。",
        den: "Without faith it is impossible to be well pleasing to him, for he who comes to God must believe that he exists, and that he is a rewarder of those who seek him." }
    ],
    traits: [
      { k: "strength", zh: "亞伯、以諾、挪亞：三個「因著信」（11:4-7）", en: "Abel, Enoch, Noah: three “by faith” (11:4–7)" },
      { k: "weakness", zh: "挪亞「預備了一隻方舟」，世人不信，被他定罪（11:7）", en: "Noah “prepared a ship” and, by it, condemned an unbelieving world (11:7)" }
    ],
    lesson: {
      zh: "這一章不是給「信」下抽象的定義，而是用一連串的人來說明。第一句是描述：信是所望之事的實底，是未見之事的確據（11:1）。然後是創造：我們因著信，知道諸世界是藉神的話造成的（11:3）。亞伯的祭、以諾被接去、挪亞聽見未見之事的警告，就預備了方舟（11:4-7）。每一個「因著信」，都有一個行動。",
      en: "This chapter does not give an abstract definition of “faith” but explains it through a series of people. The first sentence describes: faith is assurance of things hoped for, proof of things not seen (11:1). Then creation: by faith we understand the universe was framed by God’s word (11:3). Abel’s sacrifice, Enoch’s being taken up, Noah warned of things unseen and building an ark (11:4–7). Each “by faith” comes with an action."
    },
    quote: { ref: "11:1",
      zh: "信就是所望之事的實底，是未見之事的確據",
      en: "faith is assurance of things hoped for, proof of things not seen" },
    keyVerses: ["11:1", "11:2", "11:3", "11:4", "11:5", "11:6", "11:7"],
    intro: {
      zh: "「信就是所望之事的實底，是未見之事的確據。古人在這信上得了美好的證據。」（11:1-2）「實底」（hypostasis）與「確據」（elenchos）各有不同譯法：實底、保證、實質；確據、證明、確信。11:6 說「到神面前來的人必須信有神，且信他賞賜那尋求他的人」。這一章的「因著信」重複了約十八次。",
      en: "“Now faith is assurance of things hoped for, proof of things not seen. For by this, the elders obtained testimony” (11:1–2). “Assurance” (hypostasis) and “proof” (elenchos) have different renderings: substance, guarantee, reality; evidence, conviction. 11:6 says “he who comes to God must believe that he exists, and that he is a rewarder of those who seek him.” “By faith” is repeated about eighteen times in this chapter."
    },
    tip: {
      zh: "11:1 的「實底」（hypostasis）與「確據」（elenchos）各有不同譯法；這個「定義」在這一章的用法是行動導向的，不是抽象的定義。",
      en: "“Assurance” (hypostasis) and “proof” (elenchos) in 11:1 have different renderings; this “definition” is used in this chapter in an action-oriented way, not as an abstract definition."
    },
    related: ["abraham_pilgrims", "moses_and_beyond", "cloud_of_witnesses", "draw_near_hold_fast"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "abraham_pilgrims", book: "hebrews", no: 16, kind: "person", type: "faith", rarity: 4,
    zh: "亞伯拉罕與寄居的人", en: "Abraham and the Pilgrims",
    tag: { zh: "承認自己在世上是客旅，是寄居的", en: "Strangers and Pilgrims on the Earth" },
    role: { zh: "族長的信心（11:8-22）", en: "The patriarchs’ faith (11:8–22)" },
    ch: [11],
    passages: ["11:8-22"],
    moves: [
      { zh: "還不知往哪裡去", en: "Not Knowing Where He Went", ref: "11:8",
        dzh: "亞伯拉罕因著信，蒙召的時候就遵命出去，往將來要得為業的地方去；出去的時候，還不知往哪裡去。",
        den: "By faith, Abraham, when he was called, obeyed to go out to the place which he was to receive for an inheritance. He went out, not knowing where he went." },
      { zh: "客旅，是寄居的", en: "Strangers and Pilgrims", ref: "11:13",
        dzh: "這些人都是存著信心死的，並沒有得著所應許的；卻從遠處望見，且歡喜迎接，又承認自己在世上是客旅，是寄居的。",
        den: "They died in faith, not having received the promises, but seeing them from afar and confessing they were strangers and pilgrims on the earth." }
    ],
    traits: [
      { k: "strength", zh: "撒拉「以為那應許她的是可信的」（11:11）", en: "Sarah “counted him faithful who had promised” (11:11)" },
      { k: "weakness", zh: "「並沒有得著所應許的」（11:13）", en: "“Not having received the promises” (11:13)" }
    ],
    lesson: {
      zh: "亞伯拉罕出去的時候不知往哪裡去（11:8），在應許之地像外國人一樣住帳棚，因為他等候的是「有根基的城」（11:9-10）。撒拉也因為相信那應許的是可信的，過了生育的歲數還能懷孕（11:11）。他們都存著信心死去，沒有得著所應許的，卻從遠處望見，承認自己是客旅、寄居的（11:13）。他們要的是一個更美的家鄉，就是天上的（11:16）。",
      en: "Abraham went out not knowing where (11:8), lived in tents in the promised land like a foreigner because he looked for “the city which has the foundations” (11:9–10). Sarah, counting him faithful who promised, conceived past age (11:11). They all died in faith, not having received the promises, but seeing them from afar and confessing they were strangers and pilgrims (11:13). They desired a better country, a heavenly one (11:16)."
    },
    quote: { ref: "11:13",
      zh: "承認自己在世上是客旅，是寄居的",
      en: "having confessed that they were strangers and pilgrims on the earth" },
    keyVerses: ["11:8", "11:9", "11:10", "11:11", "11:13", "11:14", "11:16", "11:17", "11:19", "11:21", "11:22"],
    intro: {
      zh: "「亞伯拉罕因著信，蒙召的時候就遵命出去，往將來要得為業的地方去。」（11:8）11:17-19 說亞伯拉罕被試驗時把以撒獻上，因為「他以為神還能叫人從死裡復活」。11:20-22 簡述以撒、雅各、約瑟。「客旅，是寄居的」（11:13）與 13:14「我們在這裡本沒有常存的城」相呼應。",
      en: "“By faith, Abraham, when he was called, obeyed to go out to the place which he was to receive for an inheritance” (11:8). 11:17–19 says Abraham, tested, offered up Isaac, “concluding that God is able to raise up even from the dead.” 11:20–22 briefly mentions Isaac, Jacob and Joseph. “Strangers and pilgrims” (11:13) echoes 13:14, “we don’t have here an enduring city.”"
    },
    tip: {
      zh: "「客旅，是寄居的」（11:13）呼應創世記 23:4 與 13:14「我們在這裡本沒有常存的城」；「所應許的」指甚麼（迦南地，還是更好的家鄉，11:14-16），作者的讀法超過創世記字面。",
      en: "“Strangers and pilgrims” (11:13) echoes Genesis 23:4 and Hebrews 13:14; what “the promised” is (Canaan or a better homeland, 11:14–16) the author reads beyond the literal sense of Genesis."
    },
    related: ["faith_defined", "moses_and_beyond", "cloud_of_witnesses", "outside_the_camp"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "moses_and_beyond", book: "hebrews", no: 17, kind: "person", type: "power", rarity: 4,
    zh: "摩西，與世界不配有的人", en: "Moses, and Those of Whom the World Was Not Worthy",
    tag: { zh: "如同看見那不能看見的主", en: "As Seeing Him Who Is Invisible" },
    role: { zh: "信心的後半（11:23-40）", en: "The second half of the roll of faith (11:23–40)" },
    ch: [11],
    passages: ["11:23-40"],
    moves: [
      { zh: "寧可和神的百姓同受苦害", en: "Rather to Share Ill Treatment", ref: "11:25",
        dzh: "他寧可和神的百姓同受苦害，也不願暫時享受罪中之樂。",
        den: "Choosing rather to share ill treatment with God’s people, than to enjoy the pleasures of sin for a time;" },
      { zh: "世界不配有的人", en: "Of Whom the World Was Not Worthy", ref: "11:38",
        dzh: "在曠野、山嶺、山洞、地穴，飄流無定，本是世界不配有的人。",
        den: "(of whom the world was not worthy), wandering in deserts, mountains, caves, and the holes of the earth." }
    ],
    traits: [
      { k: "strength", zh: "「看為基督受的凌辱比埃及的財物更寶貴」（11:26）", en: "“Accounting the reproach of Christ greater riches than the treasures of Egypt” (11:26)" },
      { k: "weakness", zh: "「都因信得了美好的證據，卻仍未得著所應許的」（11:39）", en: "“Having had testimony given to them through their faith, didn’t receive the promise” (11:39)" }
    ],
    lesson: {
      zh: "這一段從摩西開始：他不肯稱為法老女兒之子，寧可與神的百姓同受苦害，離開埃及，不怕王怒，「如同看見那不能看見的主」（11:24-27）。接著是勝利的名單（制伏敵國、堵了獅子的口，11:33-35），然後突然轉向另一些人：被鞭打、捆鎖、石頭打死、鋸鋸死，飄流在曠野山洞，「本是世界不配有的人」（11:35-38）。信心有兩種結局，兩種都被稱為信。最後的話是：他們還沒有得著所應許的，因為神為我們預備了更美的事（11:39-40）。",
      en: "This part starts with Moses: refusing to be called the son of Pharaoh’s daughter, choosing ill-treatment with God’s people, leaving Egypt not fearing the king, “as seeing him who is invisible” (11:24–27). Then a list of victories (subduing kingdoms, stopping lions’ mouths, 11:33–35), then a sudden turn to others: scourged, bound, stoned, sawn apart, wandering in deserts and caves, “of whom the world was not worthy” (11:35–38). Faith has two kinds of ending, both called faith. The last word: they have not yet received the promise, since God has provided something better for us (11:39–40)."
    },
    quote: { ref: "11:27",
      zh: "如同看見那不能看見的主",
      en: "as seeing him who is invisible" },
    keyVerses: ["11:24", "11:25", "11:26", "11:27", "11:32", "11:33", "11:35", "11:36", "11:37", "11:38", "11:39", "11:40"],
    intro: {
      zh: "「摩西因著信，長大了就不肯稱為法老女兒之子。」（11:24）11:31 提到喇合；11:32 列出基甸、巴拉、參孫、耶弗他、大衛、撒母耳和眾先知。11:35 後半起的受苦者，有的被認為是指馬加比時期的殉道者（參馬加比二書），這是常見的推測，經文沒有點名。11:26「為基督受的凌辱」，是說摩西是否已經認識基督，有不同讀法。",
      en: "“By faith, Moses, when he had grown up, refused to be called the son of Pharaoh’s daughter” (11:24). 11:31 mentions Rahab; 11:32 lists Gideon, Barak, Samson, Jephthah, David, Samuel and the prophets. The sufferers from 11:35b are commonly thought to include Maccabean martyrs (compare 2 Maccabees), a suggestion the text does not state. “The reproach of Christ” (11:26) as whether Moses already knew Christ is read differently."
    },
    tip: {
      zh: "11:26「為基督受的凌辱」，指摩西已經認識基督（預表），或是為彌賽亞的子民受辱，有不同讀法；11:35 後半起的受苦者，常被推測包括馬加比時期的殉道者，經文沒有點名。",
      en: "“The reproach of Christ” (11:26) as Moses already knowing Christ (typology) or suffering for the Messiah’s people is read differently; the sufferers from 11:35b are commonly guessed to include Maccabean martyrs, which the text does not name."
    },
    related: ["faith_defined", "abraham_pilgrims", "cloud_of_witnesses", "discipline_of_sons"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "cloud_of_witnesses", book: "hebrews", no: 18, kind: "other", type: "power", rarity: 5,
    zh: "仰望為我們信心創始成終的耶穌", en: "Looking to Jesus",
    tag: { zh: "放下各樣的重擔，存心忍耐，奔那擺在我們前頭的路程", en: "Lay Aside Every Weight, and Run with Perseverance" },
    role: { zh: "賽跑與榜樣（12:1-3）", en: "The race and the example (12:1–3)" },
    ch: [12],
    passages: ["12:1-3"],
    moves: [
      { zh: "放下重擔，存心忍耐", en: "Lay Aside Every Weight", ref: "12:1",
        dzh: "我們既有這許多的見證人，如同雲彩圍著我們，就當放下各樣的重擔，脫去容易纏累我們的罪，存心忍耐，奔那擺在我們前頭的路程。",
        den: "Surrounded by so great a cloud of witnesses, let us lay aside every weight and the sin that entangles us, and run with perseverance the race set before us," },
      { zh: "仰望耶穌", en: "Looking to Jesus", ref: "12:2",
        dzh: "仰望為我們信心創始成終的耶穌。他因那擺在前面的喜樂，就輕看羞辱，忍受了十字架的苦難",
        den: "Looking to Jesus, the author and perfecter of faith, who for the joy set before him endured the cross, despising its shame, and sat down at God’s right hand." }
    ],
    traits: [
      { k: "strength", zh: "「他因那擺在前面的喜樂，就輕看羞辱」（12:2）", en: "“For the joy that was set before him endured the cross, despising its shame” (12:2)" },
      { k: "weakness", zh: "「容易纏累我們的罪」（12:1）", en: "“The sin which so easily entangles us” (12:1)" }
    ],
    lesson: {
      zh: "第 11 章的名單之後，是一個很自然的「所以」：既有這許多的見證人圍著我們，就跑吧。賽跑的人要放下重擔和纏累的罪（12:1）。但真正的焦點不是看台上的見證人，而是看「為我們信心創始成終的耶穌」（12:2）：他走在我們前頭，忍受了十字架，輕看羞辱，就坐在寶座的右邊。「那忍受罪人這樣頂撞的，你們要思想，免得疲倦灰心」（12:3）。",
      en: "After chapter 11’s roll comes a natural “therefore”: with so great a cloud of witnesses around us, run. The runner lays aside weights and the entangling sin (12:1). But the real focus is not the witnesses in the stands but “Jesus, the author and perfecter of faith” (12:2): he ran ahead of us, endured the cross, despised shame, and sat down at the right hand of the throne. “Consider him who has endured such contradiction of sinners against himself, that you don’t grow weary” (12:3)."
    },
    quote: { ref: "12:2",
      zh: "仰望為我們信心創始成終的耶穌",
      en: "looking to Jesus, the author and perfecter of faith" },
    keyVerses: ["12:1", "12:2", "12:3"],
    intro: {
      zh: "「我們既有這許多的見證人，如同雲彩圍著我們，就當放下各樣的重擔，脫去容易纏累我們的罪。」（12:1）「創始成終」（archegon kai teleioten）可譯為「創始者與完成者」「領頭的與使完全的」，和合本附注另有一種譯法。「雲彩般的見證人」是坐在看台上觀看的，還是以他們的見證鼓勵我們，各有不同強調。",
      en: "“Therefore let us also, seeing we are surrounded by so great a cloud of witnesses, lay aside every weight and the sin which so easily entangles us” (12:1). “Author and perfecter” (archegon kai teleioten) can be “founder and finisher” or “pioneer and perfecter,” with the 和合本 margin giving another reading. The “cloud of witnesses” as spectators in the stands or as those whose testimony encourages us is emphasized differently."
    },
    tip: {
      zh: "「雲彩般的見證人」是坐在看台上觀看的，還是以他們的見證鼓勵我們，各有不同強調；「創始成終」可譯為「創始者與完成者」「領頭的與使完全的」，和合本附注另有譯法。",
      en: "Whether the “cloud of witnesses” are spectators or those whose testimony encourages us is emphasized differently; “author and perfecter” can be “founder and finisher” or “pioneer and perfecter,” the 和合本 margin giving another reading."
    },
    related: ["faith_defined", "moses_and_beyond", "discipline_of_sons", "throne_of_grace"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "discipline_of_sons", book: "hebrews", no: 19, kind: "other", type: "love", rarity: 3,
    zh: "主所愛的，他必管教", en: "The Discipline of Sons",
    tag: { zh: "後來卻結出平安的果子，就是義", en: "Afterward It Yields the Peaceful Fruit of Righteousness" },
    role: { zh: "苦難是父的管教（12:4-13）", en: "Hardship as a father’s discipline (12:4–13)" },
    ch: [12],
    passages: ["12:4-13"],
    moves: [
      { zh: "主所愛的，他必管教", en: "Whom the Lord Loves, He Chastens", ref: "12:6",
        dzh: "因為主所愛的，他必管教，又鞭打凡所收納的兒子。",
        den: "For whom the Lord loves, he chastens, and scourges every son whom he receives." },
      { zh: "平安的果子，就是義", en: "The Peaceful Fruit of Righteousness", ref: "12:11",
        dzh: "凡管教的事，當時不覺得快樂，反覺得愁苦；後來卻為那經練過的人結出平安的果子，就是義。",
        den: "All chastening seems for the present to be not joyous but grievous; yet afterward it yields the peaceful fruit of righteousness." }
    ],
    traits: [
      { k: "strength", zh: "要使我們「得益處，使我們在他的聖潔上有分」（12:10）", en: "For our profit, “that we may be partakers of his holiness” (12:10)" },
      { k: "weakness", zh: "「當時不覺得快樂，反覺得愁苦」（12:11）", en: "“Not joyous but grievous” for the present (12:11)" }
    ],
    lesson: {
      zh: "作者把他們的苦難重新放進一個框架：這是父的管教（paideia，教養與訓練）。引用箴言 3:11-12：「主所愛的，他必管教。」父管教兒子，是愛，不是恨（12:7）；生身的父暫隨己意管教，萬靈的父卻是為我們的益處，要我們在他的聖潔上有分（12:10）。管教當時愁苦，後來結出平安的果子，就是義（12:11）。所以要使軟弱的手、無力的膝，重新挺起來（12:12）。",
      en: "The author places their sufferings in a frame: a father’s discipline (paideia, upbringing and training). Quoting Proverbs 3:11–12, “whom the Lord loves, he chastens.” A father disciplines a son out of love, not hatred (12:7); earthly fathers punished for a few days as seemed good to them, but God for our profit, that we may share his holiness (12:10). Discipline is grievous at the time but afterward yields the peaceful fruit of righteousness (12:11). So lift up the drooping hands and weak knees (12:12)."
    },
    quote: { ref: "12:6",
      zh: "主所愛的，他必管教",
      en: "whom the Lord loves, he chastens" },
    keyVerses: ["12:4", "12:5", "12:6", "12:7", "12:8", "12:9", "12:10", "12:11", "12:12", "12:13"],
    intro: {
      zh: "「你們又忘了那勸你們如同勸兒子的話，說：我兒，你不可輕看主的管教，被他責備的時候也不可灰心。」（12:5）引自箴言 3:11-12。「管教」（paideia）是訓練、教養，不只是懲罰。12:12-13 引用以賽亞書 35:3 的「軟弱的手、無力的膝」。",
      en: "“And you have forgotten the exhortation which reasons with you as with children, ‘My son, don’t take lightly the chastening of the Lord, nor faint when you are reproved by him’” (12:5), from Proverbs 3:11–12. “Discipline” (paideia) is training and upbringing, not only punishment. 12:12–13 echoes Isaiah 35:3, “the weak hands… feeble knees.”"
    },
    tip: {
      zh: "12:4-11 的「管教」（paideia）是訓練與教養，不只是懲罰；這段不是說所有苦難都是神對某人罪的處罰（參約伯記與約翰福音 9:1-3）。",
      en: "“Discipline” (paideia) in 12:4–11 is training and upbringing, not only punishment; the passage does not say all suffering is God’s punishment for someone’s sin (compare Job and John 9:1–3)."
    },
    related: ["cloud_of_witnesses", "shaking_kingdom", "moses_and_beyond", "draw_near_hold_fast"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "shaking_kingdom", book: "hebrews", no: 20, kind: "other", type: "heaven", rarity: 4,
    zh: "不能震動的國", en: "The Kingdom That Cannot Be Shaken",
    tag: { zh: "因為我們的神乃是烈火", en: "For Our God Is a Consuming Fire" },
    role: { zh: "西乃山與錫安山（12:14-29）", en: "Mount Sinai and Mount Zion (12:14–29)" },
    ch: [12],
    passages: ["12:14-29"],
    moves: [
      { zh: "追求和睦與聖潔", en: "Pursue Peace and Holiness", ref: "12:14",
        dzh: "你們要追求與眾人和睦，並要追求聖潔；非聖潔沒有人能見主。",
        den: "Follow after peace with all men, and the sanctification without which no man will see the Lord," },
      { zh: "不能震動的國", en: "A Kingdom That Can’t Be Shaken", ref: "12:28",
        dzh: "所以我們既得了不能震動的國，就當感恩，照神所喜悅的，用虔誠、敬畏的心事奉神。",
        den: "Therefore, receiving a Kingdom that can’t be shaken, let us have grace, through which we serve God acceptably, with reverence and awe," }
    ],
    traits: [
      { k: "strength", zh: "你們乃是來到錫安山，天上的耶路撒冷（12:22）", en: "You have come to Mount Zion, the heavenly Jerusalem (12:22)" },
      { k: "weakness", zh: "以掃為一點食物賣了長子的名分（12:16）", en: "Esau sold his birthright for one meal (12:16)" }
    ],
    lesson: {
      zh: "作者用兩座山作對比：西乃山有火焰、密雲、黑暗、暴風、角聲，聽見的人都求不要再向他們說話（12:18-21）；錫安山是永生神的城，有千萬的天使、長子之會、審判眾人的神、新約的中保耶穌，和比亞伯的血更美的血（12:22-24）。所以不可棄絕那向我們說話的（12:25）。神要再一次震動天和地，使那不被震動的常存；我們得了不能震動的國，就當感恩，用敬畏的心事奉，因為「我們的神乃是烈火」（12:26-29）。",
      en: "The author contrasts two mountains: Sinai with fire, blackness, darkness, storm and trumpet, where hearers begged that no more words be spoken (12:18–21); Zion, the city of the living God, with innumerable angels, the assembly of the firstborn, God the Judge, Jesus the mediator of a new covenant, and blood that speaks better than Abel’s (12:22–24). So do not refuse him who speaks (12:25). God will once more shake heaven and earth so that what cannot be shaken remains; receiving an unshakable kingdom, let us give thanks and serve with reverence and awe, “for our God is a consuming fire” (12:26–29)."
    },
    quote: { ref: "12:28",
      zh: "我們既得了不能震動的國，就當感恩",
      en: "receiving a Kingdom that can’t be shaken" },
    keyVerses: ["12:14", "12:15", "12:16", "12:17", "12:18", "12:22", "12:24", "12:25", "12:27", "12:28", "12:29"],
    intro: {
      zh: "「你們要追求與眾人和睦，並要追求聖潔；非聖潔沒有人能見主。」（12:14）12:16-17 說以掃雖然號哭切求，卻得不著門路使他父親的心意回轉；這是第三處嚴厲的警告。12:26 引用哈該書 2:6：「再一次我不單要震動地，還要震動天。」12:29 引用申命記 4:24。",
      en: "“Follow after peace with all men, and the sanctification without which no man will see the Lord” (12:14). 12:16–17 says Esau, though he sought it with tears, found no place for a change of mind; this is the third severe warning. 12:26 quotes Haggai 2:6: “Yet once more I will shake not only the earth, but also the heavens.” 12:29 quotes Deuteronomy 4:24."
    },
    tip: {
      zh: "12:17 說以掃「雖然號哭切求，卻得不著門路使他父親的心意回轉」，是以掃想使以撒改變，還是以掃自己無法悔改，有不同讀法；「長子之會」（12:23）指教會，或天上的聖徒，也有不同看法。",
      en: "12:17 (“no place for a change of mind”) as Esau failing to change Isaac’s mind or being unable to repent himself is read differently; “the assembly of the firstborn” (12:23) as the church or the saints in heaven is also read differently."
    },
    related: ["discipline_of_sons", "dull_of_hearing", "draw_near_hold_fast", "outside_the_camp"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "practical_love", book: "hebrews", no: 21, kind: "other", type: "love", rarity: 3,
    zh: "常存弟兄相愛的心", en: "Let Brotherly Love Continue",
    tag: { zh: "不可忘記用愛心接待客旅", en: "Don’t Forget to Show Hospitality to Strangers" },
    role: { zh: "日常的愛（13:1-6）", en: "Everyday love (13:1–6)" },
    ch: [13],
    passages: ["13:1-6"],
    moves: [
      { zh: "接待客旅", en: "Hospitality to Strangers", ref: "13:2",
        dzh: "不可忘記用愛心接待客旅；因為曾有接待客旅的，不知不覺就接待了天使。",
        den: "Don’t forget to show hospitality to strangers, for in doing so, some have entertained angels without knowing it." },
      { zh: "我總不撇下你", en: "I Will Never Leave You", ref: "13:5",
        dzh: "你們存心不可貪愛錢財，要以自己所有的為足；因為主曾說：「我總不撇下你，也不丟棄你。」",
        den: "Be free from the love of money, content with such things as you have, for he has said, “I will in no way leave you, neither will I in any way forsake you.”" }
    ],
    traits: [
      { k: "strength", zh: "「主是幫助我的，我必不懼怕」（13:6）", en: "“The Lord is my helper. I will not fear” (13:6)" },
      { k: "identity", zh: "「婚姻，人人都當尊重」（13:4）", en: "“Let marriage be held in honor among all” (13:4)" }
    ],
    lesson: {
      zh: "全書的最後一章，由高處回到日常：弟兄相愛（13:1）；接待客旅，因為有人不知不覺接待了天使（13:2，呼應創世記 18 章）；記念被捆綁的人，好像與他們同受捆綁（13:3，呼應 10:34）；婚姻要尊重（13:4）；不貪愛錢財，因為主說「我總不撇下你」（13:5，引用申命記 31:6）；所以可以說：「主是幫助我的，我必不懼怕」（13:6，引用詩篇 118:6）。",
      en: "The last chapter brings the book from the heights to daily life: brotherly love (13:1); hospitality to strangers, since some entertained angels unaware (13:2, echoing Genesis 18); remember prisoners as if bound with them (13:3, echoing 10:34); honor marriage (13:4); free from the love of money because the Lord says “I will in no way leave you” (13:5, quoting Deuteronomy 31:6); so we can say, “The Lord is my helper. I will not fear” (13:6, quoting Psalm 118:6)."
    },
    quote: { ref: "13:2",
      zh: "不可忘記用愛心接待客旅",
      en: "Don’t forget to show hospitality to strangers" },
    keyVerses: ["13:1", "13:2", "13:3", "13:4", "13:5", "13:6"],
    intro: {
      zh: "「你們務要常存弟兄相愛的心。」（13:1）13:2 呼應創世記 18 章亞伯拉罕接待三位客人。13:3「記念被捆綁的人」可能與 10:34 他們曾同情被囚者呼應。13:5 引用申命記 31:6，13:6 引用詩篇 118:6。",
      en: "“Let brotherly love continue” (13:1). 13:2 echoes Abraham’s hospitality to three guests in Genesis 18. “Remember those who are in bonds” (13:3) may echo 10:34, where they had compassion on prisoners. 13:5 quotes Deuteronomy 31:6, and 13:6 quotes Psalm 118:6."
    },
    tip: {
      zh: "13:2 呼應創世記 18 章；13:3 的「記念被捆綁的人」與 10:34 他們曾同情被囚者呼應；13:5 引用申命記 31:6，13:6 引用詩篇 118:6。",
      en: "13:2 echoes Genesis 18; “remember those in bonds” (13:3) echoes 10:34; 13:5 quotes Deuteronomy 31:6 and 13:6 quotes Psalm 118:6."
    },
    related: ["outside_the_camp", "the_preacher_to_the_hebrews", "draw_near_hold_fast", "abraham_pilgrims"]
  },

  // ── 022 ──────────────────────────────────────────────────────────────────
  {
    id: "outside_the_camp", book: "hebrews", no: 22, kind: "other", type: "power", rarity: 4,
    zh: "出到營外，就了他去", en: "Outside the Camp",
    tag: { zh: "耶穌基督昨日、今日、一直到永遠，是一樣的", en: "Jesus Christ Is the Same Yesterday, Today, and Forever" },
    role: { zh: "結尾的勸勉與祝福（13:7-21）", en: "Closing exhortation and blessing (13:7–21)" },
    ch: [13],
    passages: ["13:7-21"],
    moves: [
      { zh: "昨日、今日、永遠不變", en: "The Same Yesterday, Today, Forever", ref: "13:8",
        dzh: "耶穌基督昨日、今日、一直到永遠，是一樣的。",
        den: "Jesus Christ is the same yesterday, today, and forever." },
      { zh: "出到營外", en: "Go Out Outside the Camp", ref: "13:13",
        dzh: "這樣，我們也當出到營外，就了他去，忍受他所受的凌辱。",
        den: "Let us therefore go out to him outside of the camp, bearing his reproach." }
    ],
    traits: [
      { k: "strength", zh: "「常常以頌讚為祭獻給神」（13:15）", en: "“Offer up a sacrifice of praise to God continually” (13:15)" },
      { k: "identity", zh: "「從前引導你們的人」，要效法他們的信心（13:7）", en: "“Your leaders,” whose faith to imitate (13:7)" }
    ],
    lesson: {
      zh: "最後的勸勉很具體：想念從前引導你們的人，效法他們的信心（13:7）；耶穌基督昨日、今日、永遠不變（13:8），所以不要被怪異的教訓帶走（13:9）。耶穌在城門外受苦，所以「我們也當出到營外，就了他去，忍受他所受的凌辱」（13:12-13），因為「我們在這裡本沒有常存的城，乃是尋求那將來的城」（13:14）。我們今天的祭是頌讚與行善（13:15-16）。信以一個祝福作結：「賜平安的神，就是那……使群羊的大牧人我主耶穌從死裡復活的神」，在各樣善事上成全你們（13:20-21）。",
      en: "The last exhortations are concrete: remember your leaders and imitate their faith (13:7); Jesus Christ is the same yesterday, today and forever (13:8), so don’t be carried away by strange teachings (13:9). Jesus suffered outside the gate, so “let us therefore go out to him outside of the camp, bearing his reproach” (13:12–13), “for we don’t have here an enduring city, but we seek that which is to come” (13:14). Our sacrifices now are praise and doing good (13:15–16). The letter ends with a blessing: “the God of peace, who brought again from the dead the great shepherd of the sheep… our Lord Jesus,” make you complete in every good work (13:20–21)."
    },
    quote: { ref: "13:14",
      zh: "我們在這裡本沒有常存的城，乃是尋求那將來的城",
      en: "we don’t have here an enduring city, but we seek that which is to come" },
    keyVerses: ["13:7", "13:8", "13:9", "13:12", "13:13", "13:14", "13:15", "13:16", "13:17", "13:20", "13:21"],
    intro: {
      zh: "「從前引導你們、傳神之道給你們的人，你們要想念他們，效法他們的信心。」（13:7）13:10「我們有一祭壇」指甚麼（十字架、聖餐，或基督自己），各傳統有不同看法。「營外」（13:13）的意思：離開舊的祭祀系統（或猶太教群體）、離開世界的安穩，或單純指與基督一同受辱，學者有不同讀法。13:17 說「要依從那些引導你們的」。",
      en: "“Remember your leaders, men who spoke to you the word of God, and considering the results of their conduct, imitate their faith” (13:7). What “we have an altar” (13:10) refers to (the cross, the Lord’s Supper or Christ himself) traditions see differently. “Outside the camp” (13:13) as leaving the old sacrificial system (or Jewish community), leaving the world’s security, or simply sharing Christ’s reproach is read differently. 13:17 says “Obey your leaders.”"
    },
    tip: {
      zh: "「營外」（13:13）指離開舊的祭祀系統（或猶太教群體）、離開世界的安穩，或單純指與基督一同受辱，學者有不同讀法；13:10「我們有一祭壇」指甚麼（十字架、聖餐，或基督自己），也有不同看法。",
      en: "“Outside the camp” (13:13) as leaving the old sacrificial system (or the Jewish community), leaving worldly security, or simply sharing Christ’s reproach scholars read differently; what “we have an altar” (13:10) means (the cross, the Lord’s Supper, or Christ himself) is also read differently."
    },
    related: ["practical_love", "the_preacher_to_the_hebrews", "abraham_pilgrims", "shaking_kingdom"]
  }

);
