// 摩爾門經人物卡 · 雅龍書 (Jarom) — book info + cards.
// Verse text comes from data/bom-jarom.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage.
// Flagged rather than decided: the book's Nephite-side descriptions of the Lamanites (1:6), and how "the law of Moses" relates to
// "looking forward unto the Messiah" (1:11).

window.BOOKS.push({
  id: "bom-jarom",
  zh: "雅龍書", en: "Jarom", abbr: { zh: "雅龍", en: "Jarom" },
  order: 71, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Jarom",
  enOnly: true, official: "jarom",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 1,
  fan: ["jarom_son_of_enos", "stiffnecked_and_revelation", "law_of_moses_and_prosperity"],
  summary: {
    zh: "雅龍書只有 15 節，是以挪士的兒子雅龍的紀錄。他說，他奉父親的吩咐，寫幾句話，使家譜得以保存；因為頁片很小，他不寫自己的預言與啟示（1:1-2）。他看見人民「硬著頸項」，但也有許多人有啟示，與聖靈相通（1:3-4）。兩百年過去，尼腓人強盛了，遵守摩西的律法，也跟拉曼人多次交戰；他們的王與領袖是「在主裡有信心的大能者」（1:5-9）。先知、祭司與教師，勤勉地勸他們悔改，教他們「仰望彌賽亞」（1:10-12）。雅龍把頁片交給兒子奧姆乃，結束紀錄（1:14-15）。",
    en: "Jarom has only 15 verses and is the record of Enos’s son Jarom. He says that at his father’s command he writes a few words so the genealogy may be kept, and that because the plates are small he will not write his own prophecies and revelations (1:1–2). He sees a “stiffnecked” people, yet many have revelations and communion with the Holy Spirit (1:3–4). Two hundred years pass; the Nephites grow strong, keep the law of Moses, and fight the Lamanites many times; their kings and leaders are “mighty men in the faith of the Lord” (1:5–9). Prophets, priests and teachers labor diligently to bring them to repentance and teach them to “look forward unto the Messiah” (1:10–12). Jarom hands the plates to his son Omni and closes (1:14–15)."
  },
  outline: [
    { zh: "雅龍的簡短紀錄：家譜、啟示、律法與戰爭、先知的努力", en: "Jarom’s brief record: genealogy, revelations, the law and the wars, the prophets’ labor" }
  ],
  notes: {
    zh: "小提示：雅龍書是全書最短的幾卷之一，只有一章 15 節，很少被單獨講述；它提供的是尼腓人歷史從「雅各與以挪士的時代」過渡到「奧姆乃與亞瑪力依」的橋樑，說明從離開耶路撒冷以來已經過了兩百三十八年（1:13）。書中對拉曼人的描述（1:6）是尼腓人一方的敘述，帶有偏見的色彩。",
    en: "Good to know: Jarom is one of the shortest books, one chapter of 15 verses, and rarely told on its own; it bridges the Nephite history from the time of Jacob and Enos to the time of Omni and Amaleki, noting that two hundred and thirty-eight years have passed since leaving Jerusalem (1:13). The description of the Lamanites (1:6) is from the Nephite side and carries prejudice."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "jarom_son_of_enos", book: "bom-jarom", no: 1, kind: "person", type: "wisdom", rarity: 6,
    zh: "以挪士的兒子雅龍", en: "Jarom, Son of Enos",
    tag: { zh: "因為頁片很小，我不再多寫", en: "I Do Not Write More, for the Plates Are Small" },
    role: { zh: "簡短的記錄者（雅龍書）", en: "The brief record-keeper (the Book of Jarom)" },
    ch: [1],
    passages: ["1:1-2", "1:13-15"],
    moves: [
      { zh: "寫幾句話，保存家譜", en: "A Few Words to Keep the Genealogy", ref: "1:1",
        dzh: "我雅龍，照著我父親以挪士的吩咐，寫幾句話，使我們的家譜得以保存。",
        den: "I, Jarom, write a few words according to the commandment of my father, Enos, that our genealogy may be kept." },
      { zh: "把頁片交給奧姆乃", en: "I Deliver These Plates to My Son Omni", ref: "1:15",
        dzh: "我把這些頁片交到我兒子奧姆乃的手裡，使它們按照我祖先的吩咐被保存。",
        den: "I deliver these plates into the hands of my son Omni, that they may be kept according to the commandments of my fathers." }
    ],
    traits: [
      { k: "strength", zh: "他知道自己的角色：只負責把紀錄傳下去（1:14）", en: "He knows his role: to pass the record on (1:14)" },
      { k: "weakness", zh: "頁片「很小」，他說自己只能寫一點點（1:2；1:14）", en: "The plates are “small,” and he can write only a little (1:2; 1:14)" }
    ],
    lesson: {
      zh: "雅龍是這部書中最低調的記錄者之一。他說，他寫是為了遵守父親的吩咐，「使我們的家譜得以保存」（1:1）；因為頁片小，他說他不寫自己的預言與啟示，只寫一點點（1:2）。他在 14 節說：「我雅龍不再多寫，因為頁片小；但是，我的弟兄們，你們可以去看尼腓的其他頁片，因為上面刻有我們戰爭的紀錄」。他把頁片交給兒子奧姆乃（1:15）。他的故事不長，卻是一種提醒：有些人的角色，是把一個託付安靜地傳下去。",
      en: "Jarom is one of the book’s most low-key keepers. He says he writes to obey his father’s commandment “that our genealogy may be kept” (1:1); since the plates are small he will not write his own prophecies and revelations, only a little (1:2). In verse 14 he says, “I, Jarom, do not write more, for the plates are small. But behold, my brethren, ye can go to the other plates of Nephi; for behold, upon them the records of our wars are engraven.” He hands the plates to his son Omni (1:15). His story is short, but a reminder: some people’s role is to pass a trust quietly on."
    },
    quote: { ref: "1:14",
      zh: "我雅龍不再多寫，因為頁片很小",
      en: "I, Jarom, do not write more, for the plates are small" },
    keyVerses: ["1:1", "1:2", "1:13", "1:14", "1:15"],
    intro: {
      zh: "「我雅龍不再多寫，因為頁片很小。」（1:14）雅龍的名字與聖經中的「雅雷」（創世記 5:15）不同。「其他頁片」指尼腓大片，記載戰爭與國家歷史；雅龍所寫的小片，是側重屬靈事務的那一套（尼腓一書 9 章）。",
      en: "“I, Jarom, do not write more, for the plates are small” (1:14). His name differs from the Bible’s Jared (Genesis 5:15). The “other plates” are the large plates of Nephi, which record wars and national history; Jarom writes on the small plates, the set focused on spiritual matters (1 Nephi 9)."
    },
    tip: {
      zh: "「其他頁片」指尼腓大片，記載戰爭與國家歷史；雅龍寫的是側重屬靈事務的小片（尼腓一書 9 章）。",
      en: "The “other plates” are the large plates of Nephi, recording wars and national history; Jarom writes on the small plates, focused on spiritual matters (1 Nephi 9)."
    },
    related: ["stiffnecked_and_revelation", "law_of_moses_and_prosperity", "mighty_men_and_fine_workmanship", "prophets_pricking_hearts"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "stiffnecked_and_revelation", book: "bom-jarom", no: 2, kind: "other", type: "vision", rarity: 4,
    zh: "硬著頸項與啟示", en: "Stiffnecked People and Revelation",
    tag: { zh: "凡不硬著頸項、有信心的，都與聖靈相通", en: "As Many as Are Not Stiffnecked and Have Faith Have Communion with the Holy Spirit" },
    role: { zh: "雅龍的觀察（1:3-4）", en: "Jarom’s observation (1:3–4)" },
    ch: [1],
    passages: ["1:3-4"],
    moves: [
      { zh: "心硬、耳聾、眼瞎、頸項硬", en: "Hardness of Hearts and Stiffness of Necks", ref: "1:3",
        dzh: "有很多事需要在這民中做，因為他們心硬、耳聾、心思瞎眼、頸項僵硬；然而神對他們極其慈悲。",
        den: "because of the hardness of their hearts, and the deafness of their ears, and the blindness of their minds, and the stiffness of their necks" },
      { zh: "不是所有人都硬著頸項", en: "They Are Not All Stiffnecked", ref: "1:4",
        dzh: "我們中間有許多人有許多啟示，因為他們不是都硬著頸項。",
        den: "there are many among us who have many revelations, for they are not all stiffnecked." }
    ],
    traits: [
      { k: "strength", zh: "他看見兩種人：硬心的與有啟示的，不把所有人都歸成一類（1:4）", en: "He sees two kinds of people: the hard and the revelatory, not lumping everyone together (1:4)" },
      { k: "weakness", zh: "人民的「心硬、耳聾、眼瞎」，令祭司與先知很費力（1:3）", en: "The people’s “hardness, deafness, blindness” make the priests and prophets labor (1:3)" }
    ],
    lesson: {
      zh: "雅龍在簡短的紀錄裡，花了兩節描述人民的心：「心硬、耳聾、心思瞎眼、頸項僵硬」（1:3），這些詞很像聖經中對以色列人的描述（出埃及記 32:9；使徒行傳 7:51）。但接著他說了一句很重要的話：「我們中間有許多人有許多啟示，因為他們不是都硬著頸項。凡不硬著頸項、有信心的，都與聖靈相通」（1:4）。他並沒有把所有人說成一樣；他知道有一群人，是神與他們交通的地方。",
      en: "In his short record Jarom spends two verses on the people’s hearts: “the hardness of their hearts, and the deafness of their ears, and the blindness of their minds, and the stiffness of their necks” (1:3), words very like the Bible’s descriptions of Israel (Exodus 32:9; Acts 7:51). Then comes an important line: “there are many among us who have many revelations, for they are not all stiffnecked. And as many as are not stiffnecked and have faith, have communion with the Holy Spirit” (1:4). He does not make everyone the same; he knows of a group with whom God communes."
    },
    quote: { ref: "1:4",
      zh: "凡不硬著頸項、有信心的，都與聖靈相通",
      en: "as many as are not stiffnecked and have faith, have communion with the Holy Spirit" },
    keyVerses: ["1:3", "1:4"],
    intro: {
      zh: "「凡不硬著頸項、有信心的，都與聖靈相通。」（1:4）「硬著頸項」是聖經中常用來形容以色列人的詞（出埃及記 32:9；申命記 9:6、13；使徒行傳 7:51），在摩爾門經中也是一個反覆出現的詞。",
      en: "“As many as are not stiffnecked and have faith, have communion with the Holy Spirit” (1:4). “Stiffnecked” is a frequent Bible word for Israel (Exodus 32:9; Deuteronomy 9:6, 13; Acts 7:51) and recurs in the Book of Mormon."
    },
    tip: {
      zh: "「硬著頸項」是聖經中常用來形容以色列人的詞（出埃及記 32:9；申命記 9:6；使徒行傳 7:51），在摩爾門經中也反覆出現。",
      en: "“Stiffnecked” is a frequent Bible word for Israel (Exodus 32:9; Deuteronomy 9:6; Acts 7:51) and recurs in the Book of Mormon."
    },
    related: ["jarom_son_of_enos", "prophets_pricking_hearts", "law_of_moses_and_prosperity", "mighty_men_and_fine_workmanship"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "law_of_moses_and_prosperity", book: "bom-jarom", no: 3, kind: "other", type: "harvest", rarity: 3,
    zh: "摩西的律法與興旺", en: "The Law of Moses and Prosperity",
    tag: { zh: "你們若遵守我的誡命，就必在這地興旺", en: "Inasmuch as Ye Will Keep My Commandments Ye Shall Prosper" },
    role: { zh: "兩百年後的尼腓人（1:5、9-10）", en: "The Nephites after two hundred years (1:5, 9–10)" },
    ch: [1],
    passages: ["1:5", "1:9-10"],
    moves: [
      { zh: "他們遵守摩西的律法", en: "They Observed the Law of Moses", ref: "1:5",
        dzh: "過了兩百年，尼腓人在地上強盛起來，遵守摩西的律法，也守安息日為聖。",
        den: "two hundred years had passed away, and the people of Nephi had waxed strong in the land. They observed to keep the law of Moses" },
      { zh: "你們必興旺", en: "Ye Shall Prosper in the Land", ref: "1:9",
        dzh: "主對我們祖先說的話應驗了：你們若遵守我的誡命，就必在這地興旺。",
        den: "the word of the Lord was verified, which he spake unto our fathers, saying that: Inasmuch as ye will keep my commandments ye shall prosper in the land" }
    ],
    traits: [
      { k: "strength", zh: "他們尊重安息日，不褻瀆，也不說褻瀆的話（1:5）", en: "They keep the sabbath and neither profane nor blaspheme (1:5)" },
      { k: "weakness", zh: "「遵守就興旺」的公式，書中也要面對相反的例子（見後面各書）", en: "The “keep and prosper” formula faces counter-examples in later books" }
    ],
    lesson: {
      zh: "雅龍說，兩百年過去了，尼腓人「強盛起來」，遵守摩西的律法，守安息日，不褻瀆（1:5）。他們與拉曼人交戰時沒有失敗，因為他們有準備；「主的話應驗了」：「你們若遵守我的誡命，就必在這地興旺」（1:9）。先知也威脅：如果不遵守，他們就要被除滅（1:10）。這是一個很聖經式的圖景（申命記 28 章）：祝福與咒詛、順服與興旺。書中的作者看見這個公式在他們的日子裡成立；但接下來的各卷書，會讓讀者看到它的複雜。",
      en: "Jarom says two hundred years have passed and the Nephites “waxed strong,” keeping the law of Moses and the sabbath and not profaning (1:5). They did not fail against the Lamanites, being prepared; “the word of the Lord was verified”: “Inasmuch as ye will keep my commandments ye shall prosper in the land” (1:9). The prophets also warn that if they do not keep them they will be destroyed (1:10). It is a very biblical picture (Deuteronomy 28): blessing and curse, obedience and prosperity. The book’s writers see the formula hold in their days; the following books will show its complexity."
    },
    quote: { ref: "1:9",
      zh: "你們若遵守我的誡命，就必在這地興旺",
      en: "Inasmuch as ye will keep my commandments ye shall prosper in the land" },
    keyVerses: ["1:5", "1:9", "1:10"],
    intro: {
      zh: "「你們若遵守我的誡命，就必在這地興旺。」（1:9）這句話在摩爾門經中反覆出現（尼腓一書 2:20；2:21；雅龍書 1:9；摩賽亞書 1:7）。它與申命記 28–30 章的祝福與咒詛類似；「興旺」的意思，書中有時指物質，有時指屬靈，這是一個需要小心閱讀的詞。",
      en: "“Inasmuch as ye will keep my commandments ye shall prosper in the land” (1:9). The saying recurs in the book (1 Nephi 2:20–21; Jarom 1:9; Mosiah 1:7). It resembles the blessings and curses of Deuteronomy 28–30; “prosper” sometimes means material, sometimes spiritual in the book, a word to read carefully."
    },
    tip: {
      zh: "這句話在摩爾門經中反覆出現（尼腓一書 2:20；摩賽亞書 1:7），與申命記 28–30 章類似；「興旺」有時指物質，有時指屬靈，需小心閱讀。",
      en: "The saying recurs (1 Nephi 2:20; Mosiah 1:7) and resembles Deuteronomy 28–30; “prosper” sometimes means material, sometimes spiritual, and needs careful reading."
    },
    related: ["jarom_son_of_enos", "mighty_men_and_fine_workmanship", "prophets_pricking_hearts", "stiffnecked_and_revelation"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "mighty_men_and_fine_workmanship", book: "bom-jarom", no: 4, kind: "other", type: "power", rarity: 3,
    zh: "大能的王與精巧的工藝", en: "Mighty Men and Fine Workmanship",
    tag: { zh: "我們的王和領袖是在主裡有信心的大能者", en: "Our Kings and Leaders Were Mighty Men in the Faith of the Lord" },
    role: { zh: "戰爭與興盛（1:6-8）", en: "War and prosperity (1:6–8)" },
    ch: [1],
    passages: ["1:6-8"],
    moves: [
      { zh: "王與領袖都有信心", en: "Kings and Leaders Mighty in Faith", ref: "1:7",
        dzh: "但我們的王與領袖，是在主裡有信心的大能者；他們教導人民主的道路。",
        den: "our kings and our leaders were mighty men in the faith of the Lord; and they taught the people the ways of the Lord" },
      { zh: "精巧的工藝", en: "Fine Workmanship", ref: "1:8",
        dzh: "我們大大增多，遍布全地，在金銀、珍貴之物、木工、建築與機械上都極其富有。",
        den: "we multiplied exceedingly, and spread upon the face of the land, and became exceedingly rich in gold, and in silver, and in precious things" }
    ],
    traits: [
      { k: "strength", zh: "領袖不只是軍事上的強者，也教導人民（1:7）", en: "Leaders are not only strong in war but teach the people (1:7)" },
      { k: "weakness", zh: "對拉曼人「愛殺戮、喝野獸的血」的描寫帶偏見（1:6）", en: "The description of the Lamanites as loving murder and drinking blood of beasts is prejudiced (1:6)" }
    ],
    lesson: {
      zh: "這幾節是尼腓人興盛的一幅速寫：他們分散在地上，拉曼人更多，而且「愛殺戮，喝野獸的血」（1:6，是尼腓人一方的描述）。他們多次來攻打，但尼腓人的「王與領袖，是在主裡有信心的大能者；他們教導人民主的道路；所以我們抵擋了拉曼人」（1:7）。尼腓人增多、遍布各地，「在金銀、珍貴之物、精巧的木工、建築、機械，以及鐵、銅、黃銅與鋼上極其富有；製造各種工具與武器」（1:8）。這段話提醒我們：這個民族不只靠信仰也靠技藝；而它的軍事力量被描述為信仰的結果。",
      en: "These verses are a sketch of Nephite prosperity: they are scattered across the land, the Lamanites are more numerous and “loved murder and would drink the blood of beasts” (1:6, the Nephite side’s description). They came many times to battle, but the Nephites’ “kings and … leaders were mighty men in the faith of the Lord; and they taught the people the ways of the Lord; wherefore, we withstood the Lamanites” (1:7). The Nephites multiplied and spread, becoming rich “in gold, and in silver, and in precious things, and in fine workmanship of wood, in buildings, and in machinery, and also in iron and copper, and brass and steel, making all manner of tools … and weapons” (1:8). The passage reminds us this people relied on craft as well as faith; and its military strength is described as a result of faith."
    },
    quote: { ref: "1:7",
      zh: "我們的王與領袖，是在主裡有信心的大能者",
      en: "our kings and our leaders were mighty men in the faith of the Lord" },
    keyVerses: ["1:6", "1:7", "1:8"],
    intro: {
      zh: "「我們的王與領袖，是在主裡有信心的大能者。」（1:7）1:6 對拉曼人的描述是尼腓人一方的敘述，帶有偏見，需要與書中其他地方（如阿爾瑪書、希拉曼書中拉曼人的忠心與悔改）對照著讀。1:8 提到的「機械」「鋼」，常被信徒與學者拿來討論當時的技術。",
      en: "“Our kings and our leaders were mighty men in the faith of the Lord” (1:7). 1:6’s description of the Lamanites is from the Nephite side with prejudice and should be read against other places in the book (such as the Lamanites’ faithfulness and repentance in Alma and Helaman). The “machinery” and “steel” of 1:8 are often discussed by believers and scholars regarding the technology of the time."
    },
    tip: {
      zh: "1:6 對拉曼人的描述是尼腓人一方的敘述，帶有偏見，需要與書中其他地方（如阿爾瑪書、希拉曼書中拉曼人的忠心與悔改）對照著讀。",
      en: "1:6’s description of the Lamanites is from the Nephite side with prejudice and should be read against other places in the book (such as the Lamanites’ faithfulness and repentance in Alma and Helaman)."
    },
    related: ["law_of_moses_and_prosperity", "jarom_son_of_enos", "prophets_pricking_hearts", "stiffnecked_and_revelation"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "prophets_pricking_hearts", book: "bom-jarom", no: 5, kind: "other", type: "faith", rarity: 4,
    zh: "先知刺痛人心", en: "The Prophets Pricked Their Hearts",
    tag: { zh: "教導摩西的律法，也要他們仰望彌賽亞", en: "Teaching the Law of Moses and Looking Forward unto the Messiah" },
    role: { zh: "先知、祭司與教師（1:10-12）", en: "Prophets, priests and teachers (1:10–12)" },
    ch: [1],
    passages: ["1:10-12"],
    moves: [
      { zh: "仰望彌賽亞", en: "Look Forward unto the Messiah", ref: "1:11",
        dzh: "他們教導摩西的律法與它的用意，勸他們仰望彌賽亞，相信祂將來臨，好像祂已經來了一樣。",
        den: "teaching the law of Moses, and the intent for which it was given; persuading them to look forward unto the Messiah" },
      { zh: "用話語刺痛人心", en: "They Did Prick Their Hearts with the Word", ref: "1:12",
        dzh: "這樣做，就使他們不致被從地上毀滅，因為他們用話語刺痛人心，不斷地激勵他們悔改。",
        den: "they kept them from being destroyed upon the face of the land; for they did prick their hearts with the word" }
    ],
    traits: [
      { k: "strength", zh: "他們耐心勸導，「用一切的忍耐」（1:11）", en: "They exhort “with all long-suffering” (1:11)" },
      { k: "weakness", zh: "人民需要「不斷」被激勵，說明悔改很容易被忘記（1:12）", en: "That people need to be “continually” stirred shows how easily repentance is forgotten (1:12)" }
    ],
    lesson: {
      zh: "雅龍的重點，在最後這幾節：先知、祭司與教師「勤勉地工作，以一切的忍耐，勸勉人民殷勤；教導摩西的律法，與它的用意；勸他們仰望彌賽亞，相信祂將來臨，好像祂已經來了一樣」（1:11）。這句話說明了摩爾門經對舊約律法的看法：摩西的律法是指向基督的（也見雅各書 4:5；尼腓二書 25:24-27）。他們「用話語刺痛人心，不斷地激勵他們悔改」（1:12），結果是人民沒有被毀滅。這句話很簡單，卻是整個尼腓人社會的支撐：話語持續的、有耐心的提醒。",
      en: "Jarom’s point comes in the last verses: the prophets, priests and teachers “labor diligently, exhorting with all long-suffering the people to diligence; teaching the law of Moses, and the intent for which it was given; persuading them to look forward unto the Messiah, and believe in him to come as though he already was” (1:11). It states the Book of Mormon’s view of the Old Testament law: the law of Moses points to Christ (see also Jacob 4:5; 2 Nephi 25:24–27). They “did prick their hearts with the word, continually stirring them up unto repentance” (1:12), and the result is that the people were not destroyed. The line is simple but holds up the whole Nephite society: patient, continual reminder by the word."
    },
    quote: { ref: "1:12",
      zh: "他們用話語刺痛人心，不斷地激勵他們悔改",
      en: "they did prick their hearts with the word, continually stirring them up unto repentance" },
    keyVerses: ["1:10", "1:11", "1:12"],
    intro: {
      zh: "「他們用話語刺痛人心，不斷地激勵他們悔改。」（1:12）「刺痛人心」與使徒行傳 2:37（「他們聽見這話，覺得扎心」）相近。「仰望彌賽亞」說明，摩爾門經認為降生前的人也在期待基督（見以挪士書 1:8）。",
      en: "“They did prick their hearts with the word, continually stirring them up unto repentance” (1:12). “Prick their hearts” is close to Acts 2:37 (“they were pricked in their heart”). “Look forward unto the Messiah” shows the Book of Mormon holds that people before his birth were also looking for Christ (see Enos 1:8)."
    },
    tip: {
      zh: "「刺痛人心」與使徒行傳 2:37 相近；「仰望彌賽亞」說明摩爾門經認為降生前的人也在期待基督（見以挪士書 1:8）。",
      en: "“Prick their hearts” is close to Acts 2:37; “look forward unto the Messiah” shows the book holds that people before his birth were also looking for Christ (see Enos 1:8)."
    },
    related: ["stiffnecked_and_revelation", "law_of_moses_and_prosperity", "jarom_son_of_enos", "mighty_men_and_fine_workmanship"]
  }

);
