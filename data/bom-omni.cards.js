// 摩爾門經人物卡 · 奧姆乃書 (Omni) — book info + cards.
// Verse text comes from data/bom-omni.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// (奧姆乃, 艾曼龍, 凱密希, 阿賓納頓, 亞瑪力依, 摩賽亞, 柴雷罕拉, 柯林德茂, 便雅憫 …).
// Flagged rather than decided: the identity and origin of the people of Zarahemla ("Mulekites", 1:15–17) and of the "large stone"
// (1:20), and the book's description of Coriantumr as the last Jaredite (1:21).

window.BOOKS.push({
  id: "bom-omni",
  zh: "奧姆乃書", en: "Omni", abbr: { zh: "奧", en: "Omni" },
  order: 72, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Omni",
  enOnly: true, official: "omni",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 1,
  fan: ["amaleki_last_keeper", "mosiah_and_the_people_of_zarahemla", "come_unto_christ"],
  summary: {
    zh: "奧姆乃書是小片的最後一卷，由五位紀錄者接力寫成：奧姆乃、艾曼龍、凱密希、阿賓納頓與亞瑪力依。前四位只寫了寥寥幾句：奧姆乃說自己「是個惡人」，卻曾以劍保衛人民（1:2）；艾曼龍記下尼腓人中較邪惡的人被毀滅（1:5）；阿賓納頓說，他沒有別的啟示或預言要記（1:11）。最後的亞瑪力依寫得最多：摩賽亞奉主的警告，帶領忠信的人離開尼腓地，在柴雷罕拉發現另一群人，他們來自耶路撒冷，但已失去語言與紀錄（1:12-19）；一塊刻字的大石，記下最後一位雅列人柯林德茂的事（1:20-22）；便雅憫王繼位，亞瑪力依把頁片交給他，並勸人「到基督這裡來」（1:23-26）。",
    en: "Omni is the last book of the small plates, written by five keepers in relay: Omni, Amaron, Chemish, Abinadom and Amaleki. The first four write only a few lines: Omni says he “of myself am a wicked man” though he fought with the sword for his people (1:2); Amaron notes the destruction of the more wicked Nephites (1:5); Abinadom says he has no other revelation or prophecy to record (1:11). The last, Amaleki, writes most: Mosiah, warned by the Lord, leads the faithful out of the land of Nephi and at Zarahemla finds another people who came from Jerusalem but had lost their language and records (1:12–19); a large engraved stone tells of Coriantumr, the last of the Jaredites (1:20–22); king Benjamin takes the throne, Amaleki hands him the plates and urges all to “come unto Christ” (1:23–26)."
  },
  outline: [
    { zh: "五位紀錄者；摩賽亞與柴雷罕拉人；柯林德茂；便雅憫；到基督這裡來", en: "Five keepers; Mosiah and the people of Zarahemla; Coriantumr; Benjamin; come unto Christ" }
  ],
  notes: {
    zh: "小提示：奧姆乃書 30 節，卻跨越約三百年（從雅龍到便雅憫王），是這段歷史的一個「接力棒」。1:15-17 提到的柴雷罕拉人，後來在摩爾門經中被稱為「穆勒克人」（Mulekites，見希拉曼書 6:10）；他們的來歷，與這本書的歷史真實性一樣，是信徒與學者討論的重點。奧姆乃書中，亞瑪力依在結尾提到另一群回尼腓地的人（1:27-30），這些人的故事在摩賽亞書中延續。",
    en: "Good to know: Omni’s 30 verses span about three hundred years (from Jarom to king Benjamin), a relay baton for this stretch of history. The people of Zarahemla in 1:15–17 are later called Mulekites in the book (Helaman 6:10); their origin, like the book’s historicity, is a main point of discussion between believers and scholars. At the end Amaleki mentions another group who returned to the land of Nephi (1:27–30), whose story continues in Mosiah."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "amaleki_last_keeper", book: "bom-omni", no: 1, kind: "person", type: "wisdom", rarity: 6,
    zh: "亞瑪力依", en: "Amaleki",
    tag: { zh: "我把這些頁片交給便雅憫", en: "I Shall Deliver Up These Plates unto Him" },
    role: { zh: "小片的最後一位記錄者（1:12-30）", en: "The last keeper of the small plates (1:12–30)" },
    ch: [1],
    passages: ["1:12-30"],
    moves: [
      { zh: "活著看見摩賽亞去世", en: "I Have Lived to See His Death", ref: "1:23",
        dzh: "我亞瑪力依生在摩賽亞的日子；我活著看見他去世，他的兒子便雅憫繼位為王。",
        den: "I, Amaleki, was born in the days of Mosiah; and I have lived to see his death; and Benjamin, his son, reigneth in his stead." },
      { zh: "把頁片交給便雅憫王", en: "I Shall Deliver Up These Plates", ref: "1:25",
        dzh: "我年老了，沒有後裔，知道便雅憫王在主面前是公義的人，就要把這些頁片交給他。",
        den: "having no seed, and knowing king Benjamin to be a just man before the Lord, wherefore, I shall deliver up these plates unto him" }
    ],
    traits: [
      { k: "strength", zh: "親眼見證兩個朝代的更替，也有遠見把紀錄交給可信的人（1:23-25）", en: "Saw two reigns change and had the foresight to hand the record to someone trustworthy (1:23–25)" },
      { k: "weakness", zh: "他沒有後裔；他的哥哥跟著那一群人上去，從此失去音訊（1:30）", en: "He had no children; his brother went up with that company and was never heard of again (1:30)" }
    ],
    lesson: {
      zh: "亞瑪力依是小片最後一位記錄者，也是奧姆乃書中寫得最多的一位。他說他生在摩賽亞的日子，活著看見他去世，並且記下摩賽亞怎樣被主警告，帶人離開尼腓地，在柴雷罕拉發現另一群人（1:12-19）。他老了，沒有兒女，知道便雅憫王是「在主面前公義的人」，就把頁片交給他，並勸人要信「祈禱與啟示，天使的服事」，「到神這裡來」（1:25）。他最後的話很簡單：「我快要躺進墳墓，這些頁片也滿了；我結束我的話」（1:30）。這是一個人把一份託付，交到更能照顧它的人手上。",
      en: "Amaleki is the last keeper of the small plates and the one who writes most in Omni. He says he was born in the days of Mosiah, lived to see his death, and records how Mosiah was warned by the Lord, led people out of the land of Nephi and found another people at Zarahemla (1:12–19). Old and childless, knowing king Benjamin to be “a just man before the Lord,” he hands him the plates and exhorts all to believe in revelations and the ministering of angels and to “come unto God” (1:25). His last words are simple: “I am about to lie down in my grave; and these plates are full. And I make an end of my speaking” (1:30). He is a man who gives a trust into the hands of someone better able to care for it."
    },
    quote: { ref: "1:23",
      zh: "我亞瑪力依生在摩賽亞的日子；我活著看見他去世，他的兒子便雅憫繼位為王",
      en: "I, Amaleki, was born in the days of Mosiah; and I have lived to see his death; and Benjamin, his son, reigneth in his stead" },
    keyVerses: ["1:12", "1:23", "1:24", "1:25", "1:26", "1:30"],
    intro: {
      zh: "「我亞瑪力依生在摩賽亞的日子；我活著看見他去世。」（1:23）亞瑪力依是阿賓納頓的兒子。小片在他之後交給便雅憫王，與其他頁片放在一起（摩爾門語 1:10）。",
      en: "“I, Amaleki, was born in the days of Mosiah; and I have lived to see his death” (1:23). Amaleki is Abinadom’s son. After him the small plates pass to king Benjamin and are put with the other plates (Words of Mormon 1:10)."
    },
    tip: {
      zh: "亞瑪力依是阿賓納頓的兒子；小片在他之後交給便雅憫王，與其他頁片放在一起（摩爾門語 1:10）。",
      en: "Amaleki is Abinadom’s son; after him the small plates pass to king Benjamin and are put with the other plates (Words of Mormon 1:10)."
    },
    related: ["mosiah_and_the_people_of_zarahemla", "come_unto_christ", "stone_and_coriantumr", "keepers_of_the_record"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "omni_a_wicked_man", book: "bom-omni", no: 2, kind: "person", type: "scheme", rarity: 3,
    zh: "奧姆乃", en: "Omni",
    tag: { zh: "我自己是個惡人", en: "I of Myself Am a Wicked Man" },
    role: { zh: "第一位記錄者，戰士（1:1-3）", en: "The first keeper, a warrior (1:1–3)" },
    ch: [1],
    passages: ["1:1-3"],
    moves: [
      { zh: "照父親的吩咐寫", en: "Commanded by My Father to Write", ref: "1:1",
        dzh: "我奧姆乃，奉我父親雅龍的吩咐，在這些頁片上寫一點東西，保存我們的家譜。",
        den: "I, Omni, being commanded by my father, Jarom, that I should write somewhat upon these plates, to preserve our genealogy" },
      { zh: "我以劍保衛我的人民", en: "I Fought Much with the Sword", ref: "1:2",
        dzh: "我用劍多次作戰，保衛我的人民尼腓人，使他們不落在敵人拉曼人手中。",
        den: "I fought much with the sword to preserve my people, the Nephites, from falling into the hands of their enemies, the Lamanites." }
    ],
    traits: [
      { k: "strength", zh: "他誠實地說出自己的缺點，沒有為自己粉飾（1:2）", en: "He honestly names his own failing and does not whitewash it (1:2)" },
      { k: "weakness", zh: "「我自己是個惡人，沒有照我應當做的，遵守主的律例與誡命」（1:2）", en: "“I of myself am a wicked man, and I have not kept the statutes and the commandments of the Lord as I ought” (1:2)" }
    ],
    lesson: {
      zh: "奧姆乃是雅龍的兒子，他的紀錄只有三節，卻有一句非常誠實的話：「我用劍多次作戰，保衛我的人民尼腓人，使他們不落在敵人拉曼人手中。但是，我自己是個惡人，沒有照我應當做的，遵守主的律例與誡命」（1:2）。他沒有誇耀自己的戰功，而是承認自己的不足。接著他記下，過了兩百七十六年，人民有許多和平的季節，也有許多戰爭流血的季節（1:3）。他把頁片交給兒子艾曼龍。這是一個戰士的簡短自白：既有責任，也有愧疚。",
      en: "Omni is Jarom’s son, and his record is only three verses with one strikingly honest line: “I fought much with the sword to preserve my people, the Nephites, from falling into the hands of their enemies, the Lamanites. But behold, I of myself am a wicked man, and I have not kept the statutes and the commandments of the Lord as I ought to have done” (1:2). He does not boast of his battles but admits his shortcomings. Then he notes that two hundred and seventy-six years have passed, with many seasons of peace and many of war and bloodshed (1:3). He hands the plates to his son Amaron. It is a soldier’s brief confession: both duty and regret."
    },
    quote: { ref: "1:2",
      zh: "我自己是個惡人，沒有照我應當做的，遵守主的律例與誡命",
      en: "I of myself am a wicked man, and I have not kept the statutes and the commandments of the Lord as I ought to have done" },
    keyVerses: ["1:1", "1:2", "1:3"],
    intro: {
      zh: "「我自己是個惡人，沒有照我應當做的，遵守主的律例與誡命。」（1:2）奧姆乃書的名字就是以他命名。書中只有三節是他寫的；他說自己有「許多和平的季節，也有許多戰爭與流血的季節」（1:3）。",
      en: "“I of myself am a wicked man, and I have not kept the statutes and the commandments of the Lord as I ought to have done” (1:2). The book is named for him, though only three verses are his; he says there were “many seasons of peace; and … many seasons of serious war and bloodshed” (1:3)."
    },
    tip: {
      zh: "奧姆乃書以他命名，但只有三節是他寫的；他說自己「是個惡人」，是一種謙卑的自我評價，書中沒有說明他具體的過錯。",
      en: "The book is named for him though only three verses are his; “a wicked man” is a humble self-assessment and the book does not say what his specific failings were."
    },
    related: ["keepers_of_the_record", "amaleki_last_keeper", "come_unto_christ", "mosiah_and_the_people_of_zarahemla"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "keepers_of_the_record", book: "bom-omni", no: 3, kind: "other", type: "faith", rarity: 3,
    zh: "接力的記錄者", en: "The Keepers of the Record",
    tag: { zh: "足夠的都寫了", en: "That Which Is Sufficient Is Written" },
    role: { zh: "艾曼龍、凱密希與阿賓納頓（1:4-11）", en: "Amaron, Chemish and Abinadom (1:4–11)" },
    ch: [1],
    passages: ["1:4-11"],
    moves: [
      { zh: "艾曼龍：寫得很少", en: "Amaron: A Few Things", ref: "1:4",
        dzh: "我艾曼龍寫我所寫的，是很少的，寫在我父親的書上。",
        den: "I, Amaron, write the things whatsoever I write, which are few, in the book of my father." },
      { zh: "阿賓納頓：足夠的都寫了", en: "Abinadom: Sufficient Is Written", ref: "1:11",
        dzh: "我不知道有甚麼啟示或預言，除了已寫下的；所以，足夠的都寫了，我就結束了。",
        den: "I know of no revelation save that which has been written, neither prophecy; wherefore, that which is sufficient is written. And I make an end." }
    ],
    traits: [
      { k: "strength", zh: "各自守住一個小小的責任，不多不少（1:4、9、11）", en: "Each keeps one small duty, no more, no less (1:4, 9, 11)" },
      { k: "weakness", zh: "他們留下的很少，後人看不到太多（1:11）", en: "They leave little, and later readers see little (1:11)" }
    ],
    lesson: {
      zh: "奧姆乃之後，頁片依次由艾曼龍、凱密希與阿賓納頓接手，每人只寫了很短的幾節。艾曼龍記下，過了三百二十年，「尼腓人中較邪惡的一部分被毀滅了」（1:5）；主「向他們施行大審判，然而也饒了義人」（1:7）。凱密希說他只是「在同一本書」寫一點點，因為看見哥哥最後所寫的（1:9）。阿賓納頓說，他見過許多戰爭，「親手用劍殺了許多拉曼人」（1:10），也說他沒有別的啟示或預言；「足夠的都寫了」（1:11）。這幾位的共同點是：他們認為自己的責任，是把託付傳下去，而不是成為主角。",
      en: "After Omni, the plates pass in turn to Amaron, Chemish and Abinadom, each writing only a few verses. Amaron notes that after three hundred and twenty years “the more wicked part of the Nephites were destroyed” (1:5); the Lord “did visit them in great judgment; nevertheless, he did spare the righteous” (1:7). Chemish says he writes only a little “in the same book with my brother,” having seen what his brother wrote last (1:9). Abinadom says he saw much war and “with my own sword have taken the lives of many of the Lamanites” (1:10), and that he knows of no other revelation or prophecy; “that which is sufficient is written” (1:11). What these keepers share is that they see their duty as passing the trust on, not as being the main character."
    },
    quote: { ref: "1:11",
      zh: "我不知道有甚麼啟示或預言，除了已寫下的；所以，足夠的都寫了",
      en: "I know of no revelation save that which has been written, neither prophecy; wherefore, that which is sufficient is written" },
    keyVerses: ["1:4", "1:5", "1:7", "1:8", "1:9", "1:10", "1:11"],
    intro: {
      zh: "「我不知道有甚麼啟示或預言，除了已寫下的；所以，足夠的都寫了。」（1:11）這一段常被用來說明摩爾門經對「啟示」的看法：有時代啟示稀少。阿賓納頓提到的「王所保存的頁片」，是尼腓大片，與小片是不同的兩套。",
      en: "“I know of no revelation save that which has been written, neither prophecy; wherefore, that which is sufficient is written” (1:11). The passage is often used for the book’s view of revelation: there are times when it is scarce. The “plates … had by the kings” Abinadom mentions are the large plates of Nephi, a different set from the small plates."
    },
    tip: {
      zh: "阿賓納頓提到的「王所保存的頁片」是尼腓大片，與小片是不同的兩套；他說他不知道有別的啟示，常被用來說明有時代啟示稀少。",
      en: "The plates “had by the kings” are the large plates of Nephi, a different set from the small plates; his saying he knows of no other revelation is often used to show some times have little revelation."
    },
    related: ["omni_a_wicked_man", "amaleki_last_keeper", "mosiah_and_the_people_of_zarahemla", "come_unto_christ"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "mosiah_and_the_people_of_zarahemla", book: "bom-omni", no: 4, kind: "other", type: "harvest", rarity: 4,
    zh: "摩賽亞與柴雷罕拉人", en: "Mosiah and the People of Zarahemla",
    tag: { zh: "主把摩賽亞的人民送來，帶著銅頁片", en: "The Lord Had Sent the People of Mosiah with the Plates of Brass" },
    role: { zh: "兩個民族合而為一（1:12-19）", en: "Two peoples become one (1:12–19)" },
    ch: [1],
    passages: ["1:12-19"],
    moves: [
      { zh: "他們發現了一群人", en: "They Discovered a People", ref: "1:14",
        dzh: "他們發現一群人，稱為柴雷罕拉的人民；柴雷罕拉人大大歡喜，因為主把帶著銅頁片的摩賽亞的人民送來。",
        den: "the Lord had sent the people of Mosiah with the plates of brass which contained the record of the Jews" },
      { zh: "兩個民族合而為一", en: "They Did Unite Together", ref: "1:19",
        dzh: "柴雷罕拉的人民與摩賽亞的人民合而為一，摩賽亞被立為他們的王。",
        den: "the people of Zarahemla, and of Mosiah, did unite together; and Mosiah was appointed to be their king." }
    ],
    traits: [
      { k: "strength", zh: "兩群人合併，是因為一個人「照主的吩咐」帶領（1:12-13）", en: "Two groups unite because one man led them “as the Lord had commanded” (1:12–13)" },
      { k: "weakness", zh: "柴雷罕拉人已失去語言與紀錄，「否認他們創造主的存在」（1:17）", en: "The people of Zarahemla had lost language and records and “denied the being of their Creator” (1:17)" }
    ],
    lesson: {
      zh: "亞瑪力依記下摩賽亞的故事：他被主警告，要逃離尼腓地，「凡願聽從主聲音的人」跟著他，一路被許多的傳講與預言引導，進入「柴雷罕拉地」（1:12-13）。他們發現了一群人，「柴雷罕拉的人民」，也有大歡喜，因為摩賽亞帶來了銅頁片，上面記載猶太人的歷史（1:14）。原來這群人是在西底家被擄到巴比倫的時候離開耶路撒冷的（1:15），但他們的語言已經「敗壞」，沒有帶紀錄，「否認他們創造主的存在」（1:17）。摩賽亞教他們自己的語言，兩個民族合而為一，摩賽亞被立為王（1:18-19）。這是一個關於記憶與紀錄的故事：沒有紀錄的民族，失去了語言與信仰。",
      en: "Amaleki tells Mosiah’s story: warned by the Lord to flee the land of Nephi, he takes “as many as would hearken unto the voice of the Lord,” led by many preachings and prophesyings into “the land which is called the land of Zarahemla” (1:12–13). They discover a people, “the people of Zarahemla,” who rejoice because Mosiah brings the brass plates with the record of the Jews (1:14). This people had left Jerusalem when Zedekiah was carried captive to Babylon (1:15), but their language had become “corrupted,” they had brought no records and “denied the being of their Creator” (1:17). Mosiah has them taught his language, the two peoples unite and Mosiah is made king (1:18–19). It is a story about memory and records: a people without records loses language and faith."
    },
    quote: { ref: "1:14",
      zh: "主把摩賽亞的人民送來，帶著載有猶太人紀錄的銅頁片",
      en: "the Lord had sent the people of Mosiah with the plates of brass which contained the record of the Jews" },
    keyVerses: ["1:12", "1:13", "1:14", "1:15", "1:17", "1:18", "1:19"],
    intro: {
      zh: "「主把摩賽亞的人民送來，帶著載有猶太人紀錄的銅頁片。」（1:14）柴雷罕拉人在摩爾門經後文被稱為「穆勒克人」（希拉曼書 6:10），書中說他們的祖先穆勒克是西底家的兒子（莫賽亞書 25:2；希拉曼書 8:21）。他們是誰、從哪裡來，歷史上的證據，信徒與學者看法不同。",
      en: "“The Lord had sent the people of Mosiah with the plates of brass which contained the record of the Jews” (1:14). The people of Zarahemla are later called Mulekites in the book (Helaman 6:10), whose ancestor Mulek is said to be a son of Zedekiah (Mosiah 25:2; Helaman 8:21). Who they were and where they came from, believers and scholars see differently."
    },
    tip: {
      zh: "柴雷罕拉人在後文被稱為「穆勒克人」，書中說他們的祖先穆勒克是西底家的兒子；他們是誰、從哪裡來，信徒與學者看法不同。",
      en: "The people of Zarahemla are later called Mulekites, whose ancestor Mulek is said to be a son of Zedekiah; who they were and where they came from believers and scholars see differently."
    },
    related: ["amaleki_last_keeper", "stone_and_coriantumr", "keepers_of_the_record", "come_unto_christ"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "stone_and_coriantumr", book: "bom-omni", no: 5, kind: "other", type: "vision", rarity: 3,
    zh: "刻字的大石與柯林德茂", en: "The Large Stone and Coriantumr",
    tag: { zh: "他與他們同住了九個月", en: "He Dwelt with Them for the Space of Nine Moons" },
    role: { zh: "最後一位雅列人的故事（1:20-22）", en: "The story of the last Jaredite (1:20–22)" },
    ch: [1],
    passages: ["1:20-22"],
    moves: [
      { zh: "刻了字的大石", en: "A Large Stone with Engravings", ref: "1:20",
        dzh: "在摩賽亞的日子，有人把一塊刻了字的大石帶來給他；他藉著神的恩賜與能力，翻譯了上面的字。",
        den: "there was a large stone brought unto him with engravings on it; and he did interpret the engravings by the gift and power of God." },
      { zh: "柯林德茂與人民同住", en: "Coriantumr Dwelt with Them", ref: "1:21",
        dzh: "石頭上記下一位叫柯林德茂的人，和他被殺的人民；柴雷罕拉人發現了他，他與他們同住了九個月。",
        den: "they gave an account of one Coriantumr, and the slain of his people. And Coriantumr was discovered by the people of Zarahemla" }
    ],
    traits: [
      { k: "strength", zh: "摩賽亞「藉著神的恩賜與能力」翻譯了石上的字（1:20）", en: "Mosiah interpreted the engravings “by the gift and power of God” (1:20)" },
      { k: "weakness", zh: "石頭與柯林德茂的下落，書中沒有進一步說明（1:22）", en: "The book gives no further detail on the stone or Coriantumr’s fate (1:22)" }
    ],
    lesson: {
      zh: "亞瑪力依記下另一個小故事：摩賽亞的日子，有人帶來一塊刻了字的大石，摩賽亞「藉著神的恩賜與能力」翻譯了上面的字（1:20）。石頭上記下了一個叫柯林德茂的人，和他被殺的人民；柴雷罕拉人發現了他，他與他們同住了九個月（1:21）。石頭還說，這人的祖先「從塔那裡出來，就是主變亂人民言語的時候」（1:22）。這就是摩爾門經後來以帖書的伏筆：雅列人的歷史，要在以帖書中展開。這塊石頭與柯林德茂，是兩個古老民族相遇的短短一幕。",
      en: "Amaleki records another small story: in Mosiah’s days a large engraved stone is brought to him, and he interprets it “by the gift and power of God” (1:20). The stone tells of a man named Coriantumr and the slaying of his people; the people of Zarahemla discovered him and he dwelt with them nine moons (1:21). It also says his first parents “came out from the tower, at the time the Lord confounded the language of the people” (1:22). This is the seed of the later Book of Ether, which unfolds the Jaredites’ history. The stone and Coriantumr are a brief scene of two ancient peoples meeting."
    },
    quote: { ref: "1:21",
      zh: "柯林德茂被柴雷罕拉人發現，他與他們同住了九個月",
      en: "Coriantumr was discovered by the people of Zarahemla; and he dwelt with them for the space of nine moons" },
    keyVerses: ["1:20", "1:21", "1:22"],
    intro: {
      zh: "「柯林德茂被柴雷罕拉人發現，他與他們同住了九個月。」（1:21）「九個月」是書中說的「九個月亮」（nine moons）。這個故事連到以帖書 12-15 章，柯林德茂是以帖書中最後一位雅列人王。雅列人來自「那座塔」（創世記 11 章巴別塔），這是摩爾門經與聖經的另一個交叉點。",
      en: "“Coriantumr was discovered by the people of Zarahemla; and he dwelt with them for the space of nine moons” (1:21). The tie leads to Ether 12–15, where Coriantumr is the last Jaredite king. The Jaredites came from “the tower” (the Tower of Babel, Genesis 11), another crossing point between the Book of Mormon and the Bible."
    },
    tip: {
      zh: "這個故事連到以帖書 12–15 章，柯林德茂是最後一位雅列人王；雅列人來自「那座塔」（創世記 11 章巴別塔），這是摩爾門經與聖經的另一個交叉點。",
      en: "The story leads to Ether 12–15, where Coriantumr is the last Jaredite king; the Jaredites came from “the tower” (Genesis 11’s Babel), another crossing point with the Bible."
    },
    related: ["mosiah_and_the_people_of_zarahemla", "amaleki_last_keeper", "keepers_of_the_record", "come_unto_christ"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "come_unto_christ", book: "bom-omni", no: 6, kind: "other", type: "love", rarity: 5,
    zh: "到基督這裡來", en: "Come unto Christ",
    tag: { zh: "把你們整個靈魂獻給祂", en: "Offer Your Whole Souls as an Offering unto Him" },
    role: { zh: "亞瑪力依的邀請（1:25-26）", en: "Amaleki’s invitation (1:25–26)" },
    ch: [1],
    passages: ["1:25-26"],
    moves: [
      { zh: "勸人到神這裡來", en: "Exhorting All Men to Come unto God", ref: "1:25",
        dzh: "我把頁片交給便雅憫王，勸所有的人到神這裡來，相信預言、啟示與天使的服事。",
        den: "exhorting all men to come unto God, the Holy One of Israel, and believe in prophesying, and in revelations, and in the ministering of angels" },
      { zh: "整個靈魂獻給祂", en: "Offer Your Whole Souls", ref: "1:26",
        dzh: "到祂這裡來，把你們整個靈魂獻給祂，繼續禁食禱告，忍耐到底；主活著，你們必得救。",
        den: "come unto him, and offer your whole souls as an offering unto him, and continue in fasting and praying, and endure to the end" }
    ],
    traits: [
      { k: "strength", zh: "他的邀請簡單而直接：「到基督這裡來」（1:26）", en: "His invitation is simple and direct: “come unto Christ” (1:26)" },
      { k: "weakness", zh: "「忍耐到底」說明這不是一次性的決定（1:26）", en: "“Endure to the end” shows this is not a one-time decision (1:26)" }
    ],
    lesson: {
      zh: "亞瑪力依在結尾向讀者說：「我親愛的弟兄們，我願你們到基督這裡來，就是以色列的聖者，領受祂的救恩，和祂救贖的能力。是的，到祂這裡來，把你們整個靈魂當作獻祭獻給祂，繼續禁食禱告，忍耐到底；主活著，你們必得救」（1:26）。這是一段小小的邀請，出現在一份主要是歷史與家譜的紀錄的結尾。它是雅各、以挪士、雅龍等小片作者一貫的重心：把人帶到基督面前。這個邀請也是摩爾門經最後一章（摩羅乃書 10:32）的呼應。",
      en: "At the end Amaleki says to the reader: “my beloved brethren, I would that ye should come unto Christ, who is the Holy One of Israel, and partake of his salvation, and the power of his redemption. Yea, come unto him, and offer your whole souls as an offering unto him, and continue in fasting and praying, and endure to the end; and as the Lord liveth ye will be saved” (1:26). It is a small invitation at the end of a record that is mostly history and genealogy, and the constant concern of the small-plates authors (Jacob, Enos, Jarom and others): to bring people to Christ. The invitation also echoes the final chapter of the book (Moroni 10:32)."
    },
    quote: { ref: "1:26",
      zh: "到基督這裡來，就是以色列的聖者，領受祂的救恩，和祂救贖的能力",
      en: "come unto Christ, who is the Holy One of Israel, and partake of his salvation, and the power of his redemption" },
    keyVerses: ["1:25", "1:26"],
    intro: {
      zh: "「到基督這裡來，就是以色列的聖者，領受祂的救恩，和祂救贖的能力。」（1:26）「以色列的聖者」是以賽亞書常用的稱呼，也常出現在摩爾門經。「到基督這裡來」成為摩爾門經結尾的呼召（摩羅乃書 10:32）。禁食、禱告與忍耐到底，是這份邀請的具體內容。",
      en: "“Come unto Christ, who is the Holy One of Israel, and partake of his salvation, and the power of his redemption” (1:26). “The Holy One of Israel” is a favorite title in Isaiah and frequent in the Book of Mormon. “Come unto Christ” becomes the book’s closing call (Moroni 10:32). Fasting, prayer and enduring to the end are the concrete content of the invitation."
    },
    tip: {
      zh: "「以色列的聖者」是以賽亞書常用的稱呼，也常出現在摩爾門經；「到基督這裡來」成為摩爾門經結尾的呼召（摩羅乃書 10:32）。",
      en: "“The Holy One of Israel” is a favorite title in Isaiah and frequent in the Book of Mormon; “come unto Christ” becomes the book’s closing call (Moroni 10:32)."
    },
    related: ["amaleki_last_keeper", "omni_a_wicked_man", "mosiah_and_the_people_of_zarahemla", "stone_and_coriantumr"]
  }

);
