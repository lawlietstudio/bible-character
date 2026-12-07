// 聖經人物卡 · 帖撒羅尼迦前書 (1 Thessalonians) — book info + cards.
// Verse text comes from data/1thessalonians.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/1thessalonians.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Acts 17; Rom 9-11; 1 Cor 13:13; Eph 1:4, 6; Phil 3) appear in prose only.
// Flagged rather than decided: the date and the "we" of the letter, "chosen" (1:4), the variant at 2:7 (gentle / infants),
// 2:15-16 and its history of misuse (and the suggestion of a later insertion), the meaning of "his vessel" (4:4),
// the order of events at the Lord's coming (4:15-17) across millennial views, "peace and safety" (5:3), "wake or sleep" (5:10),
// "spirit, soul and body" (5:23).

window.BOOKS.push({
  id: "1thessalonians",
  zh: "帖撒羅尼迦前書", en: "1 Thessalonians", abbr: { zh: "帖前", en: "1 Thess" },
  order: 52, section: { zh: "書信", en: "Epistles" },
  chapters: 5,
  fan: ["those_who_sleep", "rejoice_always_pray", "sanctify_you_completely"],
  summary: {
    zh: "帖撒羅尼迦前書常被認為是新約中最早寫成的書信之一。保羅、西拉和提摩太在帖撒羅尼迦傳福音，因受逼迫而匆匆離開；保羅放心不下，差提摩太回去看他們（3:1-5），提摩太帶回好消息（3:6），這封信就是回應。信中滿是感謝與勸勉：他們「因信心所做的工夫，因愛心所受的勞苦，因盼望所存的忍耐」（1:3）；保羅像母親也像父親待他們（2:7、11）；也回答他們的兩個問題：已經睡了的人怎麼辦（4:13-18），主的日子何時來（5:1-11）。最後是一串簡短的勸勉：「要常常喜樂，不住地禱告，凡事謝恩」（5:16-18）。",
    en: "1 Thessalonians is often thought to be among the earliest New Testament letters written. Paul, Silvanus and Timothy preached in Thessalonica and left quickly under persecution; Paul could not rest, and sent Timothy back to check on them (3:1–5); Timothy returned with good news (3:6), and this letter is the response. It is full of thanks and encouragement: their “work of faith and labor of love and perseverance of hope” (1:3); Paul cared for them like a mother and a father (2:7, 11); and it answers two questions: what about those who have fallen asleep (4:13–18), and when comes the day of the Lord (5:1–11). It ends with a string of brief exhortations: “Rejoice always. Pray without ceasing. In everything give thanks” (5:16–18)."
  },
  outline: [
    { zh: "因信心所做的工夫；離棄偶像，歸向神；等候他兒子從天降臨", en: "The work of faith; turning from idols to God; waiting for his Son from heaven" },
    { zh: "如同母親，如同父親；領受神的道；盼望再見", en: "Like a mother, like a father; receiving the word of God; longing to see them again" },
    { zh: "提摩太帶來的好消息；為他們的祈求", en: "Timothy’s good news; Paul’s prayer for them" },
    { zh: "成為聖潔；弟兄相愛；睡了的人與主的降臨", en: "Holiness; love of the brothers; those who sleep and the Lord’s coming" },
    { zh: "主的日子；光明之子；常常喜樂；全然成聖；問安", en: "The day of the Lord; children of light; rejoice always; sanctified completely; greetings" }
  ],
  notes: {
    zh: "小提示：這封信的寫作年代（約主後 50-51 年，在哥林多）是根據行程推算，不是經文明說。信中的「我們」是三位作者（1:1）；但有幾處明顯是保羅單獨說的（2:18；3:5）。4:13-5:11 談到主的再來，各傳統對事件的次序有不同解釋，這裡只呈現經文本身的重點：安慰與警醒。",
    en: "Good to know: the date (about AD 50–51, from Corinth) is worked out from itineraries, not stated in the text. The “we” of the letter is its three authors (1:1), though some places are clearly Paul alone (2:18; 3:5). 4:13–5:11 speaks of the Lord’s coming, and traditions explain the order of events differently; this presents only the text’s emphasis: comfort and watchfulness."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "paul_to_thessalonica", book: "1thessalonians", no: 1, kind: "person", type: "love", rarity: 6,
    zh: "保羅、西拉、提摩太寫信給帖撒羅尼迦人", en: "Paul, Silvanus and Timothy Writing to Thessalonica",
    tag: { zh: "你們就是我們的榮耀，我們的喜樂", en: "You Are Our Glory and Our Joy" },
    role: { zh: "帖撒羅尼迦教會的創立者", en: "Founders of the Thessalonian church" },
    ch: [1, 2, 3],
    passages: ["1:1-2", "2:17-20", "3:6-8"],
    moves: [
      { zh: "面目離別，心裡不離別", en: "Apart in Presence, Not in Heart", ref: "2:17",
        dzh: "弟兄們，我們暫時與你們離別，是面目離別，心裡卻不離別；我們極力地想法子，很願意見你們的面。",
        den: "But we, brothers, being bereaved of you for a short season, in presence, not in heart, tried even harder to see your face with great desire," },
      { zh: "我們的盼望和喜樂", en: "Our Hope, Joy and Crown", ref: "2:19",
        dzh: "我們的盼望和喜樂，並所誇的冠冕是甚麼呢？豈不是我們主耶穌來的時候、你們在他面前站立得住嗎？",
        den: "For what is our hope, or joy, or crown of rejoicing? Isn’t it even you, before our Lord Jesus at his coming?" }
    ],
    traits: [
      { k: "strength", zh: "三位同署名（1:1）：保羅、西拉、提摩太", en: "Three co-authors named together (1:1): Paul, Silvanus, Timothy" },
      { k: "weakness", zh: "「撒但阻擋了我們」，不能回去見他們（2:18）", en: "“Satan hindered us” from coming back to them (2:18)" }
    ],
    lesson: {
      zh: "這封信的語氣是一位想念孩子的人的語氣。保羅在帖撒羅尼迦停留不久，就被迫離開；他「面目離別，心裡卻不離別」（2:17），不能回去，就差提摩太去；等到提摩太帶回好消息（3:6），他們「在一切困苦患難之中，因著你們的信心就得了安慰」（3:7）。這封信常被認為是新約中最早的書信之一。",
      en: "The tone of this letter is that of someone missing his children. Paul stayed only briefly in Thessalonica before being forced out; he was “in presence, not in heart” apart (2:17), and unable to return, sent Timothy; when Timothy brought good news (3:6), “we were comforted over you in all our distress and affliction through your faith” (3:7). This letter is often thought to be among the earliest in the New Testament."
    },
    quote: { ref: "2:20",
      zh: "你們就是我們的榮耀，我們的喜樂",
      en: "you are our glory and our joy" },
    keyVerses: ["1:1", "1:2", "2:17", "2:18", "2:19", "2:20", "3:6", "3:7", "3:8"],
    intro: {
      zh: "「保羅、西拉、提摩太寫信給帖撒羅尼迦在父神和主耶穌基督裡的教會。」（1:1）從信中可以看出：他們在腓立比被害受辱之後（2:2）來到帖撒羅尼迦，停留不久就被迫離開（2:17）。保羅在雅典「獨自等候」，差提摩太回去（3:1-2）。使徒行傳 17 章有這段經過的另一面。寫信的時間（約主後 50-51 年）是從行程推算的。",
      en: "“Paul, Silvanus, and Timothy, to the assembly of the Thessalonians in God the Father and the Lord Jesus Christ” (1:1). The letter shows that after being shamefully treated at Philippi (2:2) they came to Thessalonica and were forced out after a short time (2:17). Paul waited “alone” in Athens and sent Timothy back (3:1–2). Acts 17 has another side of this story. The date (about AD 50–51) is worked out from itineraries."
    },
    tip: {
      zh: "信中的「我們」是三位作者，但有些地方明顯是保羅單獨說的（2:18「我─保羅」；3:5）；寫作年代是根據行程推算，不是經文明說。",
      en: "The “we” is the three authors, though some places are clearly Paul alone (2:18 “I, Paul”; 3:5); the date is inferred from itineraries, not stated."
    },
    related: ["work_of_faith", "turned_from_idols", "timothy_sent", "those_who_sleep"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "work_of_faith", book: "1thessalonians", no: 2, kind: "other", type: "faith", rarity: 4,
    zh: "因信心所做的工夫", en: "Your Work of Faith",
    tag: { zh: "因愛心所受的勞苦，因盼望所存的忍耐", en: "Labor of Love, Perseverance of Hope" },
    role: { zh: "感謝與記念（1:2-5）", en: "Thanks and remembering (1:2–5)" },
    ch: [1],
    passages: ["1:2-5"],
    moves: [
      { zh: "信、愛、望", en: "Faith, Love, Hope", ref: "1:3",
        dzh: "不住地記念你們因信心所做的工夫，因愛心所受的勞苦，因盼望我們主耶穌基督所存的忍耐。",
        den: "Remembering without ceasing your work of faith and labor of love and perseverance of hope in our Lord Jesus Christ, before our God and Father." },
      { zh: "不獨在乎言語", en: "Not in Word Only", ref: "1:5",
        dzh: "因為我們的福音傳到你們那裡，不獨在乎言語，也在乎權能和聖靈，並充足的信心。",
        den: "Our Good News came to you not in word only, but also in power, and in the Holy Spirit, and with much assurance." }
    ],
    traits: [
      { k: "strength", zh: "「被神所愛的弟兄」，「蒙揀選的」（1:4）", en: "“Brothers loved by God,” “chosen” (1:4)" },
      { k: "identity", zh: "信、望、愛並列（也見林前 13:13；西 1:4-5）", en: "Faith, hope and love together (also 1 Cor 13:13; Col 1:4–5)" }
    ],
    lesson: {
      zh: "保羅的三個短語都是「某樣東西產生某種行動」：信心產生「工夫」，愛心產生「勞苦」，盼望產生「忍耐」。這不是抽象的美德，而是他們在困難中的生活。福音當初是帶著「權能和聖靈」來的，不只是言語；而傳福音的人怎樣為人，他們也看見了（1:5）。",
      en: "Paul’s three phrases each pair something with an action: faith produces “work,” love produces “labor,” hope produces “perseverance.” They are not abstract virtues but their life under hardship. The gospel came “in power, and in the Holy Spirit,” not words only; and they also saw what kind of people the messengers were (1:5)."
    },
    quote: { ref: "1:3",
      zh: "因信心所做的工夫，因愛心所受的勞苦，因盼望我們主耶穌基督所存的忍耐",
      en: "your work of faith and labor of love and perseverance of hope in our Lord Jesus Christ" },
    keyVerses: ["1:2", "1:3", "1:4", "1:5"],
    intro: {
      zh: "「我們為你們眾人常常感謝神，禱告的時候提到你們。」（1:2）1:4「被神所愛的弟兄啊，我知道你們是蒙揀選的」：保羅怎麼知道？因為福音在他們中間有大能的證據（1:5）。「權能和聖靈，並充足的信心」說明福音傳到他們那裡的方式。",
      en: "“We always give thanks to God for all of you, mentioning you in our prayers” (1:2). 1:4, “We know, brothers loved by God, that you are chosen”: how does Paul know? Because the gospel came among them with evidence of power (1:5). “Power… the Holy Spirit… much assurance” describes how the gospel came to them."
    },
    tip: {
      zh: "「蒙揀選」（1:4）的意思，各傳統有不同解釋（可參以弗所書 1:4）；「信、望、愛」並列也出現在哥林多前書 13:13。",
      en: "“Chosen” (1:4) traditions explain differently (compare Ephesians 1:4); “faith, hope and love” together also appears in 1 Corinthians 13:13."
    },
    related: ["turned_from_idols", "paul_to_thessalonica", "like_a_nursing_mother", "rejoice_always_pray"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "turned_from_idols", book: "1thessalonians", no: 3, kind: "other", type: "vision", rarity: 4,
    zh: "離棄偶像，歸向神", en: "Turned to God from Idols",
    tag: { zh: "等候他兒子從天降臨", en: "To Wait for His Son from Heaven" },
    role: { zh: "他們成了榜樣（1:6-10）", en: "They became an example (1:6–10)" },
    ch: [1],
    passages: ["1:6-10"],
    moves: [
      { zh: "離棄偶像，歸向神", en: "Turned from Idols", ref: "1:9",
        dzh: "你們是怎樣離棄偶像，歸向神，要服事那又真又活的神，",
        den: "How you turned to God from idols, to serve a living and true God," },
      { zh: "等候他兒子從天降臨", en: "Waiting for His Son", ref: "1:10",
        dzh: "等候他兒子從天降臨，就是他從死裡復活的─那位救我們脫離將來忿怒的耶穌。",
        den: "And to wait for his Son from heaven, whom he raised from the dead—Jesus, who delivers us from the wrath to come." }
    ],
    traits: [
      { k: "strength", zh: "成了馬其頓和亞該亞所有信主之人的榜樣（1:7）", en: "Became an example to all believers in Macedonia and Achaia (1:7)" },
      { k: "weakness", zh: "「在大難之中」領受真道（1:6）", en: "Received the word “in much affliction” (1:6)" }
    ],
    lesson: {
      zh: "這幾節是一個簡短的歸信樣式：離棄偶像，歸向神，服事那又真又活的神，等候他兒子從天降臨。他們是在大難之中、卻有聖靈的喜樂領受真道的（1:6）。結果是主的道「從你們那裡已經傳揚出來」（1:8），連保羅「不用說甚麼話」，因為別人已經在說了。",
      en: "These verses give a brief pattern of conversion: turn from idols to God, serve a living and true God, wait for his Son from heaven. They received the word “in much affliction, with joy of the Holy Spirit” (1:6). The result: “from you the word of the Lord has been declared” (1:8), so that Paul “need not say anything,” as others are already telling it."
    },
    quote: { ref: "1:9",
      zh: "你們是怎樣離棄偶像，歸向神，要服事那又真又活的神",
      en: "you turned to God from idols, to serve a living and true God" },
    keyVerses: ["1:6", "1:7", "1:8", "1:9", "1:10"],
    intro: {
      zh: "「並且你們在大難之中，蒙了聖靈所賜的喜樂，領受真道就效法我們，也效法了主。」（1:6）帖撒羅尼迦是馬其頓的大港，有許多神殿。1:10 說「他兒子從天降臨」，主的再來是全信一再出現的盼望（2:19；3:13；4:15；5:23）。「將來的忿怒」指末日的審判，各傳統有不同的理解。",
      en: "“You became imitators of us, and of the Lord, having received the word in much affliction, with joy of the Holy Spirit” (1:6). Thessalonica was a major port of Macedonia with many temples. 1:10, “his Son from heaven,” introduces the Lord’s coming, a hope that recurs through the letter (2:19; 3:13; 4:15; 5:23). “The wrath to come” is read as the final judgment, understood differently across traditions."
    },
    tip: {
      zh: "「將來的忿怒」（1:10）指末日的審判，或也包括歷史中的審判，各傳統有不同理解；主的再來是全信一再出現的盼望。",
      en: "“The wrath to come” (1:10) as final judgment or also judgment within history traditions understand differently; the Lord’s coming is a hope recurring through the letter."
    },
    related: ["work_of_faith", "paul_to_thessalonica", "those_who_sleep", "day_like_a_thief"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "like_a_nursing_mother", book: "1thessalonians", no: 4, kind: "other", type: "love", rarity: 4,
    zh: "如同母親，好像父親", en: "Like a Mother, Like a Father",
    tag: { zh: "連自己的性命也願意給你們", en: "Our Own Souls as Well" },
    role: { zh: "使徒的為人（2:1-12）", en: "The apostles’ conduct (2:1–12)" },
    ch: [2],
    passages: ["2:1-12"],
    moves: [
      { zh: "如同母親乳養自己的孩子", en: "Like a Nursing Mother", ref: "2:7",
        dzh: "只在你們中間存心溫柔，如同母親乳養自己的孩子。",
        den: "But we were gentle among you, like a nursing mother cherishes her own children." },
      { zh: "好像父親待自己的兒女", en: "As a Father with His Children", ref: "2:11",
        dzh: "你們也曉得，我們怎樣勸勉你們，安慰你們，囑咐你們各人，好像父親待自己的兒女一樣，",
        den: "As you know, we exhorted, comforted, and implored every one of you, as a father does his own children," }
    ],
    traits: [
      { k: "strength", zh: "「晝夜做工，免得叫你們一人受累」（2:9）", en: "“Working night and day, that we might not burden any of you” (2:9)" },
      { k: "weakness", zh: "「在腓立比被害受辱」之後仍放開膽量（2:2）", en: "After being “shamefully treated at Philippi,” still bold (2:2)" }
    ],
    lesson: {
      zh: "保羅用他們的生活回顧他的職事：不用詭詐，不用諂媚的話，沒有藏著貪心，也不向人求榮耀（2:3-6）。他的態度像母親（溫柔、乳養）也像父親（勸勉、安慰、囑咐，2:7、11），又像做工的人（晝夜做工，2:9）。目的是要他們「行事對得起那召你們進他國、得他榮耀的神」（2:12）。",
      en: "Paul recalls his ministry through their experience: no deception, no flattery, no cloak of greed, no seeking glory from men (2:3–6). His manner was like a mother (gentle, nursing) and a father (exhorting, comforting, imploring, 2:7, 11), and like a laborer (working night and day, 2:9). The aim: that they “walk worthily of God, who calls you into his own Kingdom and glory” (2:12)."
    },
    quote: { ref: "2:8",
      zh: "不但願意將神的福音給你們，連自己的性命也願意給你們",
      en: "not the Good News of God only, but also our own souls" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:7", "2:8", "2:9", "2:11", "2:12"],
    intro: {
      zh: "「弟兄們，你們自己原曉得我們進到你們那裡並不是徒然的。」（2:1）2:3-6 有明顯的自辯語氣：「我們的勸勉不是出於錯誤，不是出於污穢，也不是用詭詐。」這是因為有人攻擊他們的動機，還是只是回顧，學者有不同看法。2:7 在古抄本中有不同的寫法：一說「溫柔」，一說「嬰孩」。",
      en: "“For you yourselves know, brothers, our visit to you wasn’t in vain” (2:1). 2:3–6 has a clearly defensive tone: “our exhortation is not of error, nor of uncleanness, nor in deception.” Whether this is because their motives were attacked or just recollection scholars see differently. 2:7 has two readings in ancient manuscripts: “gentle” or “infants.”"
    },
    tip: {
      zh: "2:7 在古抄本中一說「溫柔」（ēpioi），一說「嬰孩」（nēpioi），和合本採前者；2:1-12 的自辯語氣是否說明有人攻擊他們，學者有不同看法。",
      en: "2:7 has “gentle” (ēpioi) in some manuscripts and “infants” (nēpioi) in others, the 和合本 following the former; whether the defensive tone of 2:1–12 shows they were attacked scholars see differently."
    },
    related: ["paul_to_thessalonica", "received_as_word_of_god", "timothy_sent", "work_of_faith"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "received_as_word_of_god", book: "1thessalonians", no: 5, kind: "other", type: "wisdom", rarity: 3,
    zh: "領受神的道", en: "Received as the Word of God",
    tag: { zh: "這道實在是神的，並且運行在你們信主的人心中", en: "Which Also Works in You Who Believe" },
    role: { zh: "神的道與苦難（2:13-16）", en: "The word of God and suffering (2:13–16)" },
    ch: [2],
    passages: ["2:13-16"],
    moves: [
      { zh: "以為是神的道", en: "As the Word of God", ref: "2:13",
        dzh: "你們聽見我們所傳神的道就領受了；不以為是人的道，乃以為是神的道。",
        den: "You accepted it not as the word of men, but, as it is in truth, the word of God, which also works in you who believe." },
      { zh: "效法猶太中的教會", en: "Imitators of the Judean Churches", ref: "2:14",
        dzh: "弟兄們，你們曾效法猶太中在基督耶穌裡神的各教會；因為你們也受了本地人的苦害，像他們受了猶太人的苦害一樣。",
        den: "You became imitators of the assemblies of God in Judea; for you also suffered the same things from your own countrymen, even as they did from the Jews;" }
    ],
    traits: [
      { k: "strength", zh: "神的道「運行在你們信主的人心中」（2:13）", en: "God’s word “works in you who believe” (2:13)" },
      { k: "weakness", zh: "受本地人的苦害（2:14）", en: "Suffered from their own countrymen (2:14)" }
    ],
    lesson: {
      zh: "保羅又一次為他們感謝：因為他們領受使徒所傳的，不當作人的話，而是神的話，並且這道「運行在你們信主的人心中」（2:13）。接著他說他們所受的苦，像猶太中的教會所受的一樣（2:14）。後面兩節（2:15-16）說到「猶太人」的話很嚴厲，是這封信中最難讀、也最需要小心讀的地方。",
      en: "Paul thanks God again: they received what the apostles preached not as the word of men but as the word of God, which “works in you who believe” (2:13). Then he says their sufferings are like those of the churches in Judea (2:14). The next two verses (2:15–16), about “the Jews,” are harsh and are the hardest and most carefully-read part of this letter."
    },
    quote: { ref: "2:13",
      zh: "不以為是人的道，乃以為是神的道。這道實在是神的，並且運行在你們信主的人心",
      en: "not as the word of men, but, as it is in truth, the word of God, which also works in you who believe" },
    keyVerses: ["2:13", "2:14", "2:15", "2:16"],
    intro: {
      zh: "「為此，我們也不住地感謝神，因你們聽見我們所傳神的道就領受了。」（2:13）2:14-16 說猶太中的教會受過同胞的迫害，現在帖撒羅尼迦人也受本地人的苦害。2:15-16 說到殺了主耶穌和先知、又把使徒趕出去的「猶太人」，並說神的忿怒「已經到了極處」。這些話在歷史上常被誤用來攻擊猶太人。",
      en: "“For this cause we also thank God without ceasing, that, when you received from us the word of the message of God, you accepted it…” (2:13). 2:14–16 says the Judean churches suffered from their own countrymen, and now the Thessalonians suffer from theirs. 2:15–16 speaks of “the Jews” who killed the Lord Jesus and the prophets and drove the apostles out, and says wrath “has come on them to the uttermost.” These words have often been misused against Jews in history."
    },
    tip: {
      zh: "2:15-16 論到「猶太人」的話，是新約最嚴厲、也最常被誤用來攻擊猶太人的經文之一。多數注釋書強調它說的是迫害教會的特定人（參 2:14 的猶太中教會），不是整個民族：保羅自己是猶太人，在羅馬書 9–11 章也為以色列流淚。也有學者認為 2:15-16 是後來加入的。",
      en: "2:15–16 on “the Jews” is among the harshest New Testament texts and the most often misused against Jews. Most commentaries stress it speaks of specific persecutors of the church (compare the Judean churches in 2:14), not the whole people: Paul himself was a Jew and weeps for Israel in Romans 9–11. Some scholars think 2:15–16 was a later insertion."
    },
    related: ["like_a_nursing_mother", "turned_from_idols", "timothy_sent", "paul_to_thessalonica"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "timothy_sent", book: "1thessalonians", no: 6, kind: "person", type: "faith", rarity: 4,
    zh: "提摩太帶來的好消息", en: "Timothy’s Good News",
    tag: { zh: "你們若靠主站立得穩，我們就活了", en: "Now We Live, If You Stand Fast in the Lord" },
    role: { zh: "保羅差去的同工（3:1-13）", en: "The co-worker Paul sent (3:1–13)" },
    ch: [1, 3],
    names: ["提摩太"], enNames: ["Timothy"],
    moves: [
      { zh: "打發提摩太前去，堅固你們", en: "Sent to Establish You", ref: "3:2",
        dzh: "打發我們的兄弟在基督福音上作神執事的提摩太前去，堅固你們，並在你們所信的道上勸慰你們，",
        den: "And sent Timothy, our brother and God’s servant in the Good News of Christ, to establish you, and to comfort you concerning your faith;" },
      { zh: "信心和愛心的好消息", en: "Glad News of Faith and Love", ref: "3:6",
        dzh: "但提摩太剛才從你們那裡回來，將你們信心和愛心的好消息報給我們",
        den: "But when Timothy came just now to us from you, and brought us glad news of your faith and love," }
    ],
    traits: [
      { k: "strength", zh: "「你們若靠主站立得穩，我們就活了」（3:8）", en: "“For now we live, if you stand fast in the Lord” (3:8)" },
      { k: "weakness", zh: "保羅「不能再忍」，怕「誘惑人的」使勞苦歸於徒然（3:5）", en: "Paul “couldn’t stand it any longer,” afraid “the tempter” made his labor in vain (3:5)" }
    ],
    lesson: {
      zh: "保羅在雅典放不下他們，寧可「獨自等在雅典」（3:1），把提摩太差去，要知道他們的信心如何（3:2、5）。提摩太回來帶來好消息：他們的信心和愛心都沒有動搖，也「常常記念我們」（3:6）。保羅因此得了安慰：「我們就活了」（3:8）。接著他為他們祈求：愛心增長，心裡堅固，在主降臨的時候無可責備（3:12-13）。",
      en: "In Athens Paul could not let them go, and was willing to be “left behind at Athens alone” (3:1), sending Timothy to learn how their faith was (3:2, 5). Timothy returned with good news: their faith and love had not wavered, and they “have good memories of us always” (3:6). Paul was comforted: “now we live” (3:8). Then he prays for them: increasing love, hearts established, blameless at the Lord’s coming (3:12–13)."
    },
    quote: { ref: "3:6",
      zh: "提摩太剛才從你們那裡回來，將你們信心和愛心的好消息報給我們",
      en: "Timothy came just now to us from you, and brought us glad news of your faith and love" },
    keyVerses: ["1:1", "3:1", "3:2", "3:3", "3:5", "3:6", "3:7", "3:8", "3:9", "3:12", "3:13"],
    intro: {
      zh: "「我們既不能再忍，就願意獨自等在雅典，打發我們的兄弟在基督福音上作神執事的提摩太前去。」（3:1-2）「作神執事的」，有古卷作「與神同工的」。3:3 說「我們受患難原是命定的」，他們在帖撒羅尼迦時已預先告訴過。3:10 說他們「晝夜切切地祈求，要見你們的面」。",
      en: "“Therefore when we couldn’t stand it any longer, we thought it good to be left behind at Athens alone, and sent Timothy, our brother and God’s servant in the Good News of Christ” (3:1–2). “God’s servant” some manuscripts read “God’s fellow worker.” 3:3 says “we are appointed to this task,” as they had told them beforehand. 3:10 says they prayed “night and day… exceedingly that we may see your face.”"
    },
    tip: {
      zh: "3:1「獨自等在雅典」與使徒行傳 17 章的行程如何對上（提摩太何時到哪裡），學者有不同的重建；3:2 的「作神執事的」，有古卷作「與神同工的」。",
      en: "How “left behind at Athens alone” (3:1) fits the itinerary of Acts 17 (where Timothy was when) scholars reconstruct differently; “God’s servant” (3:2) is “God’s fellow worker” in some manuscripts."
    },
    related: ["paul_to_thessalonica", "like_a_nursing_mother", "holiness_and_love", "sanctify_you_completely"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "holiness_and_love", book: "1thessalonians", no: 7, kind: "other", type: "harvest", rarity: 3,
    zh: "成為聖潔，彼此相愛", en: "Holiness and Brotherly Love",
    tag: { zh: "立志作安靜人，親手做工", en: "Make It Your Ambition to Lead a Quiet Life" },
    role: { zh: "行事為人要討神喜悅（4:1-12）", en: "Walking so as to please God (4:1–12)" },
    ch: [4],
    passages: ["4:1-12"],
    moves: [
      { zh: "要你們成為聖潔", en: "Your Sanctification", ref: "4:3",
        dzh: "神的旨意就是要你們成為聖潔，遠避淫行；",
        den: "For this is the will of God: your sanctification, that you abstain from sexual immorality," },
      { zh: "立志作安靜人", en: "A Quiet Life", ref: "4:11",
        dzh: "又要立志作安靜人，辦自己的事，親手做工，正如我們從前所吩咐你們的，",
        den: "And that you make it your ambition to lead a quiet life, and to do your own business, and to work with your own hands, even as we instructed you;" }
    ],
    traits: [
      { k: "strength", zh: "弟兄相愛是「蒙了神的教訓」（4:9）", en: "Brotherly love is “taught by God” (4:9)" },
      { k: "weakness", zh: "不要「在這事上越分，欺負他的弟兄」（4:6）", en: "No one should “take advantage of and wrong a brother” in this matter (4:6)" }
    ],
    lesson: {
      zh: "保羅提醒三件日常的事：性的潔淨（4:3-8）、弟兄相愛（4:9-10）、安靜工作（4:11-12）。神的旨意是聖潔：「神召我們，本不是要我們沾染污穢，乃是要我們成為聖潔」（4:7）。對相愛，他說不用寫信，因為他們已蒙神的教訓，只是要「更加勉勵」；最後，安靜、辦自己的事、親手做工，可以讓外人也看見端正的生活。",
      en: "Paul reminds them of three everyday matters: sexual purity (4:3–8), love of the brothers (4:9–10), and quiet work (4:11–12). God’s will is holiness: “God called us not for uncleanness, but in sanctification” (4:7). On love he says there is no need to write, for they are taught by God, only to “abound more and more”; finally, a quiet life, minding one’s own business, working with one’s hands, lets outsiders see an upright life."
    },
    quote: { ref: "4:7",
      zh: "神召我們，本不是要我們沾染污穢，乃是要我們成為聖潔",
      en: "God called us not for uncleanness, but in sanctification" },
    keyVerses: ["4:1", "4:3", "4:4", "4:6", "4:7", "4:8", "4:9", "4:10", "4:11", "4:12"],
    intro: {
      zh: "「弟兄們，我還有話說：我們靠著主耶穌求你們，勸你們……就要照你們現在所行的更加勉勵。」（4:1）4:4「要你們各人曉得怎樣用聖潔、尊貴守著自己的身體」。4:6「不要一個人在這事上越分，欺負他的弟兄」，這事是指性的事，還是也包括生意上的事，有不同讀法。4:8 說棄絕這話的，是棄絕那賜聖靈給你們的神。",
      en: "“Finally then, brothers, we beg and exhort you in the Lord Jesus… that you abound more and more” (4:1). 4:4, “that each one of you know how to control his own body in sanctification and honor.” 4:6, “no one should take advantage of and wrong a brother or sister in this matter”: whether “this matter” is sexual only or also business is read differently. 4:8 says one who rejects this rejects God, who gives his Holy Spirit."
    },
    tip: {
      zh: "4:4「守著自己的身體」，原文是「得著自己的器皿」（skeuos），是指自己的身體，還是指妻子，有不同讀法；4:6「在這事上越分，欺負他的弟兄」是指性的傷害，還是生意上的欺壓，也有不同看法。",
      en: "“Control his own body” (4:4) is literally “acquire his own vessel” (skeuos): his body or his wife, read differently; “take advantage of and wrong a brother in this matter” (4:6) as sexual harm or business exploitation is also debated."
    },
    related: ["work_of_faith", "sanctify_you_completely", "rejoice_always_pray", "timothy_sent"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "those_who_sleep", book: "1thessalonians", no: 8, kind: "other", type: "heaven", rarity: 5,
    zh: "論到睡了的人", en: "Those Who Have Fallen Asleep",
    tag: { zh: "我們就要和主永遠同在", en: "So We Will Be with the Lord Forever" },
    role: { zh: "對死亡的盼望（4:13-18）", en: "Hope in the face of death (4:13–18)" },
    ch: [4],
    passages: ["4:13-18"],
    moves: [
      { zh: "不要像沒有指望的人憂傷", en: "Do Not Grieve Without Hope", ref: "4:13",
        dzh: "論到睡了的人，我們不願意弟兄們不知道，恐怕你們憂傷，像那些沒有指望的人一樣。",
        den: "But we don’t want you to be ignorant, brothers, concerning those who have fallen asleep, so that you don’t grieve like the rest, who have no hope." },
      { zh: "主必親自從天降臨", en: "The Lord Himself Will Descend", ref: "4:16",
        dzh: "因為主必親自從天降臨，有呼叫的聲音和天使長的聲音，又有神的號吹響；那在基督裡死了的人必先復活。",
        den: "For the Lord himself will descend from heaven with a shout, with the voice of the archangel, and with God’s trumpet. The dead in Christ will rise first," }
    ],
    traits: [
      { k: "strength", zh: "「所以，你們當用這些話彼此勸慰」（4:18）", en: "“Therefore comfort one another with these words” (4:18)" },
      { k: "weakness", zh: "他們憂傷，像沒有指望的人（4:13）", en: "They grieve like those with no hope (4:13)" }
    ],
    lesson: {
      zh: "帖撒羅尼迦人似乎擔心：已經死了的信徒，在主再來的時候怎麼辦？保羅的回答是：死是「睡了」，他們不會被丟下，反而「必先復活」；活著的人以後與他們一同被提到雲裡，在空中與主相遇。「這樣，我們就要和主永遠同在」（4:17）。保羅沒有給時間表；他給的是安慰：「你們當用這些話彼此勸慰」（4:18）。",
      en: "The Thessalonians seem to have worried: what about believers who have died when the Lord comes? Paul’s answer: death is “sleep,” they will not be left behind but “will rise first”; the living will then be caught up together with them in the clouds to meet the Lord in the air. “So we will be with the Lord forever” (4:17). Paul gives no timetable; he gives comfort: “comfort one another with these words” (4:18)."
    },
    quote: { ref: "4:17",
      zh: "我們就要和主永遠同在",
      en: "So we will be with the Lord forever" },
    keyVerses: ["4:13", "4:14", "4:15", "4:16", "4:17", "4:18"],
    intro: {
      zh: "「我們若信耶穌死而復活了，那已經在耶穌裡睡了的人，神也必將他們與耶穌一同帶來。」（4:14）4:15 說這是「照主的話」說的。4:16-17 描寫主降臨的情景：呼叫的聲音、天使長的聲音、神的號。「被提」一詞（4:17）來自拉丁文譯本 rapiemur。對這些事件的次序，後來有許多不同的解釋。",
      en: "“For if we believe that Jesus died and rose again, even so God will bring with him those who have fallen asleep in Jesus” (4:14). 4:15 says this is “by the word of the Lord.” 4:16–17 describes the coming: a shout, the archangel’s voice, God’s trumpet. “Caught up” (4:17) gave rise to the word “rapture” from the Latin rapiemur. Many different explanations of the order of events developed later."
    },
    tip: {
      zh: "4:15-17 的「被提」與主再來的次序（如「教會被提」與「大災難」的先後），各傳統（前千禧年、後千禧年、無千禧年等）有不同詮釋；這裡只呈現經文本身的重點：死去的信徒不被遺棄，我們要與主永遠同在。",
      en: "How “caught up” (4:15–17) fits the order of the Lord’s coming (such as the rapture and the tribulation) traditions (premillennial, postmillennial, amillennial and others) interpret differently; this presents only the text’s emphasis: believers who died are not left behind, and we will be with the Lord forever."
    },
    related: ["day_like_a_thief", "turned_from_idols", "sanctify_you_completely", "rejoice_always_pray"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "day_like_a_thief", book: "1thessalonians", no: 9, kind: "other", type: "vision", rarity: 4,
    zh: "主的日子，好像夜間的賊", en: "The Day of the Lord Like a Thief",
    tag: { zh: "你們都是光明之子，都是白晝之子", en: "You Are All Children of Light" },
    role: { zh: "要警醒謹守（5:1-11）", en: "Watching and being sober (5:1–11)" },
    ch: [5],
    passages: ["5:1-11"],
    moves: [
      { zh: "好像夜間的賊", en: "Like a Thief in the Night", ref: "5:2",
        dzh: "因為你們自己明明曉得，主的日子來到，好像夜間的賊一樣。",
        den: "For you yourselves know well that the day of the Lord comes like a thief in the night." },
      { zh: "信和愛當作護心鏡", en: "The Breastplate of Faith and Love", ref: "5:8",
        dzh: "但我們既然屬乎白晝，就應當謹守，把信和愛當作護心鏡遮胸，把得救的盼望當作頭盔戴上。",
        den: "But let us, since we belong to the day, be sober, putting on the breastplate of faith and love, and, for a helmet, the hope of salvation." }
    ],
    traits: [
      { k: "strength", zh: "「神不是預定我們受刑，乃是預定我們藉著主耶穌基督得救」（5:9）", en: "“God didn’t appoint us to wrath, but to… salvation through our Lord Jesus Christ” (5:9)" },
      { k: "weakness", zh: "人正說「平安穩妥」的時候，災禍忽然臨到（5:3）", en: "When they say “Peace and safety,” sudden destruction comes (5:3)" }
    ],
    lesson: {
      zh: "保羅對「時候、日期」沒有再說甚麼，因為他們自己已知道：主的日子像賊一樣，沒有預告。對活在「平安穩妥」中的人，它帶來災禍；但對光明之子，它不是賊（5:4-5）。重點不是推算，而是姿態：不睡覺，要警醒謹守，把信、愛和盼望當作軍裝穿戴，並且「彼此勸慰，互相建立」（5:11）。",
      en: "Paul says no more about “times and seasons” because they already know: the day comes like a thief, without notice. For those living in “peace and safety” it brings disaster; for children of light it is no thief (5:4–5). The point is not calculation but posture: do not sleep, be watchful and sober, put on faith, love and hope as armor, and “exhort one another, and build each other up” (5:11)."
    },
    quote: { ref: "5:5",
      zh: "你們都是光明之子，都是白晝之子",
      en: "You are all children of light, and children of the day" },
    keyVerses: ["5:1", "5:2", "5:3", "5:4", "5:5", "5:6", "5:8", "5:9", "5:10", "5:11"],
    intro: {
      zh: "「弟兄們，論到時候、日期，不用寫信給你們。」（5:1）5:3 說「人正說『平安穩妥』的時候，災禍忽然臨到他們，如同產難臨到懷胎的婦人一樣」。「平安穩妥」可能呼應當時羅馬帝國的宣傳語，這是學者常見的看法。5:8 的軍裝（護心鏡、頭盔）也出現在以弗所書 6:14-17。5:10 的「醒著，睡著」指甚麼，有不同讀法。",
      en: "“But concerning the times and the seasons, brothers, you have no need that anything be written to you” (5:1). 5:3: “when they are saying, ‘Peace and safety,’ then sudden destruction will come on them, like birth pains on a pregnant woman.” “Peace and safety” may echo Roman imperial slogans, a common scholarly suggestion. The armor of 5:8 (breastplate, helmet) also appears in Ephesians 6:14–17. What “wake or sleep” in 5:10 means is read differently."
    },
    tip: {
      zh: "5:10 的「醒著，睡著」，是指活著或死去，還是指警醒與否（與 5:6-7 的「睡覺」同字），有不同讀法；「平安穩妥」是否呼應羅馬帝國的宣傳語，是常見的推測。",
      en: "“Whether we wake or sleep” (5:10) as living or dead, or as watchful or not (the same word as the “sleep” of 5:6–7), is read differently; whether “peace and safety” echoes Roman imperial slogans is a common suggestion."
    },
    related: ["those_who_sleep", "rejoice_always_pray", "turned_from_idols", "sanctify_you_completely"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "rejoice_always_pray", book: "1thessalonians", no: 10, kind: "other", type: "power", rarity: 5,
    zh: "常常喜樂，不住地禱告，凡事謝恩", en: "Rejoice Always, Pray Without Ceasing",
    tag: { zh: "這是神在基督耶穌裡向你們所定的旨意", en: "This Is the Will of God in Christ Jesus" },
    role: { zh: "教會生活的勸勉（5:12-22）", en: "Exhortations for church life (5:12–22)" },
    ch: [5],
    passages: ["5:12-22"],
    moves: [
      { zh: "警戒、勉勵、扶助", en: "Admonish, Encourage, Support", ref: "5:14",
        dzh: "我們又勸弟兄們，要警戒不守規矩的人，勉勵灰心的人，扶助軟弱的人，也要向眾人忍耐。",
        den: "We exhort you, brothers, admonish the disorderly, encourage the faint-hearted, support the weak, be patient toward all." },
      { zh: "常常喜樂，不住地禱告", en: "Rejoice, Pray, Give Thanks", ref: "5:16-18",
        dzh: "要常常喜樂，不住地禱告，凡事謝恩；因為這是神在基督耶穌裡向你們所定的旨意。",
        den: "Rejoice always. Pray without ceasing. In everything give thanks, for this is the will of God in Christ Jesus toward you." }
    ],
    traits: [
      { k: "strength", zh: "「但要凡事察驗；善美的要持守」（5:21）", en: "“Test all things, and hold firmly that which is good” (5:21)" },
      { k: "weakness", zh: "「不要消滅聖靈的感動」「不要藐視先知的講論」（5:19-20）", en: "“Don’t quench the Spirit… don’t despise prophecies” (5:19–20)" }
    ],
    lesson: {
      zh: "這一段像一連串簡短的口令，說的是教會的日常：尊重勞苦的領袖，彼此和睦（5:12-13）；按各人的需要對待——警戒、勉勵、扶助，並向眾人忍耐（5:14）；不以惡報惡（5:15）；喜樂、禱告、感謝，這是神的旨意（5:16-18）；不消滅聖靈，不藐視先知講論，但要察驗（5:19-21）；禁戒惡事（5:22）。",
      en: "This passage reads like a string of short commands about the church’s everyday: respect those who labor, be at peace (5:12–13); treat each according to need — admonish, encourage, support, be patient with all (5:14); no returning evil for evil (5:15); rejoice, pray, give thanks, which is God’s will (5:16–18); do not quench the Spirit or despise prophecies, but test them (5:19–21); abstain from evil (5:22)."
    },
    quote: { ref: "5:18",
      zh: "凡事謝恩；因為這是神在基督耶穌裡向你們所定的旨意",
      en: "In everything give thanks, for this is the will of God in Christ Jesus toward you" },
    keyVerses: ["5:12", "5:13", "5:14", "5:15", "5:16", "5:17", "5:18", "5:19", "5:20", "5:21", "5:22"],
    intro: {
      zh: "「弟兄們，我們勸你們敬重那在你們中間勞苦的人，就是在主裡面治理你們、勸戒你們的。」（5:12）5:16-18 三句只有七個字，是新約最常被引用的勸勉。「凡事謝恩」是說在凡事中感謝，不是為凡事（包括惡事）感謝。5:19-21 三句的關係：聖靈的感動、先知的講論，與「凡事察驗」。",
      en: "“But we beg you, brothers, to know those who labor among you, and are over you in the Lord, and admonish you” (5:12). The three short commands of 5:16–18 are among the most-quoted exhortations of the New Testament. “In everything give thanks” means thanks in all circumstances, not thanks for everything (including evil). 5:19–21 links the Spirit’s moving, prophecies and “test all things.”"
    },
    tip: {
      zh: "5:18「凡事謝恩」是說在凡事中感謝，不是為凡事（包括惡事）感謝；5:19-21 的「聖靈的感動」「先知的講論」與「察驗」的關係，各傳統有不同的實踐。",
      en: "“In everything give thanks” (5:18) means in all circumstances, not for everything (including evil); how 5:19–21 (the Spirit, prophecies and testing) is practiced traditions differ."
    },
    related: ["day_like_a_thief", "sanctify_you_completely", "holiness_and_love", "work_of_faith"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "sanctify_you_completely", book: "1thessalonians", no: 11, kind: "other", type: "love", rarity: 4,
    zh: "願神使你們全然成聖", en: "May God Sanctify You Completely",
    tag: { zh: "那召你們的本是信實的，他必成就這事", en: "He Who Calls You Is Faithful" },
    role: { zh: "最後的祝福（5:23-28）", en: "The closing prayer (5:23–28)" },
    ch: [5],
    passages: ["5:23-28"],
    moves: [
      { zh: "全然成聖", en: "Sanctified Completely", ref: "5:23",
        dzh: "願賜平安的神親自使你們全然成聖！又願你們的靈與魂與身子得蒙保守，在我們主耶穌基督降臨的時候，完全無可指摘！",
        den: "May the God of peace himself sanctify you completely. May your whole spirit, soul, and body be preserved blameless at the coming of our Lord Jesus Christ." },
      { zh: "召你們的本是信實的", en: "He Who Calls Is Faithful", ref: "5:24",
        dzh: "那召你們的本是信實的，他必成就這事。",
        den: "He who calls you is faithful, who will also do it." }
    ],
    traits: [
      { k: "strength", zh: "「請弟兄們為我們禱告」（5:25）", en: "“Brothers, pray for us” (5:25)" },
      { k: "identity", zh: "「我指著主囑咐你們，要把這信念給眾弟兄聽」（5:27）", en: "“I solemnly command you by the Lord that this letter be read to all the holy brothers” (5:27)" }
    ],
    lesson: {
      zh: "信的結尾是一個祈禱，而不是命令：「願賜平安的神親自使你們全然成聖。」成聖是神的作為（他「親自」），範圍是「全人」，時間是主降臨的時候。保證在 5:24：「那召你們的本是信實的，他必成就這事。」前面所有的勸勉，都在這個應許之下。最後保羅要他們把信念給所有的弟兄聽（5:27）。",
      en: "The letter ends with a prayer, not a command: “May the God of peace himself sanctify you completely.” Sanctification is God’s work (“himself”), covers the “whole” person, and reaches to the Lord’s coming. The guarantee is in 5:24: “He who calls you is faithful, who will also do it.” All the earlier exhortations stand under this promise. Finally Paul asks that the letter be read to all the brothers (5:27)."
    },
    quote: { ref: "5:24",
      zh: "那召你們的本是信實的，他必成就這事",
      en: "He who calls you is faithful, who will also do it" },
    keyVerses: ["5:23", "5:24", "5:25", "5:26", "5:27", "5:28"],
    intro: {
      zh: "「願賜平安的神親自使你們全然成聖！又願你們的靈與魂與身子得蒙保守，在我們主耶穌基督降臨的時候，完全無可指摘！」（5:23）這是全信第三次提到「降臨」時的無可指摘（參 2:19；3:13）。5:26 說「與眾弟兄親嘴問安，務要聖潔」。5:27 是一個罕有的強烈命令：「我指著主囑咐你們，要把這信念給眾弟兄聽。」",
      en: "“May the God of peace himself sanctify you completely. May your whole spirit, soul, and body be preserved blameless at the coming of our Lord Jesus Christ” (5:23). This is the third mention in the letter of being blameless at his coming (compare 2:19; 3:13). 5:26 says “Greet all the brothers with a holy kiss.” 5:27 is a rare strong command: “I solemnly command you by the Lord that this letter be read to all the holy brothers.”"
    },
    tip: {
      zh: "5:23「靈與魂與身子」是在說人有三個部分，還是用三個詞強調「全人」，各傳統（三元論、二元論）有不同看法。",
      en: "“Spirit, soul, and body” (5:23) as three parts of the person or three words stressing “the whole person” traditions (trichotomist, dichotomist) see differently."
    },
    related: ["holiness_and_love", "rejoice_always_pray", "paul_to_thessalonica", "timothy_sent"]
  }

);
