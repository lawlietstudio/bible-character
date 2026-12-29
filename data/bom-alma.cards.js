// 摩爾門經人物卡 · 阿爾瑪書 (Alma) — book info + cards.
// Verse text comes from data/bom-alma.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// (阿爾瑪, 尼賀, 艾繆萊克, 齊愛治樂, 艾蒙, 拉摩那, 安太尼腓李海人, 柯力何, 卓倫人, 柯林安頓, 摩羅乃, 希拉曼, 派賀藍 …).
// Flagged rather than decided: "priestcraft" (ch. 1), the book's accounts of war and of pacifism side by side (chs. 24, 43–62),
// Korihor's fate (30:59), the Zoramites' doctrine of election (31:16–17), the language of marks and curses (ch. 3), the place of
// young men in war (56), and "restoration" and the plan of mercy (chs. 40–42).

window.BOOKS.push({
  id: "bom-alma",
  zh: "阿爾瑪書", en: "Alma", abbr: { zh: "阿", en: "Alma" },
  order: 75, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Alma",
  enOnly: true, official: "alma",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 63,
  fan: ["alma_the_younger_chief_judge", "ammon_the_missionary", "captain_moroni"],
  summary: {
    zh: "阿爾瑪書是摩爾門經最長的一卷（63 章），涵蓋士師時代約 40 年（約主前 91 年至 52 年）。小阿爾瑪在悔改之後，成為教會的大祭司與首席審判官；他先在國內對抗尼賀與愛姆立沙的叛亂，然後放下審判官的職位，到各城傳道（第 1–16 章）：在艾蒙乃哈，他與艾繆萊克一同傳道，被囚禁，監牢在神蹟中倒塌。摩賽亞的兒子們在拉曼人中傳道（第 17–27 章）：艾蒙成為拉摩那王的僕人，使國王歸信；許多拉曼人成為「安太尼腓李海人」，埋藏他們的武器。阿爾瑪遇見反基督者柯力何，也到卓倫人中傳道，講了「信心像種子」的比喻（第 30–35 章）；他對三個兒子留下臨終的教導（第 36–42 章）。後半是戰爭：摩羅乃隊長舉起自由旗幟，兩千名年輕人在希拉曼的帶領下作戰，派賀藍原諒了摩羅乃的嚴厲信（第 43–62 章）。",
    en: "Alma is the longest book in the Book of Mormon (63 chapters), covering about forty years of the era of the judges (about 91–52 BC). After his repentance the younger Alma becomes high priest and chief judge; he first faces Nehor and Amlici’s rebellions at home, then lays down the judgment seat to preach in the cities (chs. 1–16): at Ammonihah he preaches with Amulek, is imprisoned, and the prison collapses in a miracle. The sons of Mosiah preach among the Lamanites (chs. 17–27): Ammon becomes king Lamoni’s servant and brings the king to believe; many Lamanites become the “Anti-Nephi-Lehies” and bury their weapons. Alma meets the anti-Christ Korihor and goes among the Zoramites with the parable of faith as a seed (chs. 30–35); he gives deathbed counsel to three sons (chs. 36–42). The second half is war: Captain Moroni raises the title of liberty, two thousand young men fight under Helaman, and Pahoran forgives Moroni’s sharp letter (chs. 43–62)."
  },
  outline: [
    { zh: "尼賀與祭司權術", en: "Nehor and priestcraft" },
    { zh: "愛姆立沙的叛亂", en: "Amlici’s rebellion" },
    { zh: "尼腓人與愛姆立沙人的戰爭", en: "The war with the Amlicites" },
    { zh: "教會的興盛與驕傲；阿爾瑪辭去審判官", en: "The church’s pride; Alma gives up the judgment seat" },
    { zh: "阿爾瑪的勸勉：你們心裡有大大的改變嗎", en: "Alma’s sermon: have you experienced a mighty change of heart" },
    { zh: "阿爾瑪往基甸", en: "Alma goes to Gideon" },
    { zh: "阿爾瑪在基甸的教導", en: "Alma’s teaching at Gideon" },
    { zh: "阿爾瑪在艾蒙乃哈被拒；遇見艾繆萊克", en: "Alma rejected at Ammonihah; meets Amulek" },
    { zh: "阿爾瑪對艾蒙乃哈人的警告", en: "Alma’s warning to Ammonihah" },
    { zh: "艾繆萊克的見證", en: "Amulek’s testimony" },
    { zh: "齊愛治樂與艾繆萊克；復活", en: "Zeezrom and Amulek; the resurrection" },
    { zh: "阿爾瑪與齊愛治樂", en: "Alma and Zeezrom" },
    { zh: "聖職與麥基洗德", en: "The priesthood and Melchizedek" },
    { zh: "阿爾瑪與艾繆萊克下監；監牢倒塌", en: "Alma and Amulek in prison; the prison falls" },
    { zh: "齊愛治樂得醫治；教會建立", en: "Zeezrom healed; the church built up" },
    { zh: "艾蒙乃哈的毀滅", en: "The destruction of Ammonihah" },
    { zh: "摩賽亞的兒子們；艾蒙成為拉摩那的僕人", en: "The sons of Mosiah; Ammon serves Lamoni" },
    { zh: "艾蒙教導拉摩那王", en: "Ammon teaches king Lamoni" },
    { zh: "拉摩那王歸信", en: "King Lamoni’s conversion" },
    { zh: "艾蒙遇見拉摩那的父親", en: "Ammon meets Lamoni’s father" },
    { zh: "亞倫在拉曼人的城中", en: "Aaron among the Lamanite cities" },
    { zh: "亞倫與拉摩那的父親", en: "Aaron and Lamoni’s father" },
    { zh: "宗教自由；安太尼腓李海人", en: "Religious freedom; the Anti-Nephi-Lehies" },
    { zh: "拉曼人的攻擊；埋藏武器", en: "The Lamanite attack; weapons buried" },
    { zh: "艾繆倫人與預言的應驗", en: "The Amulonites and fulfilled prophecies" },
    { zh: "艾蒙在主裡誇耀", en: "Ammon boasts in the Lord" },
    { zh: "安太尼腓李海人遷往柴雷罕拉", en: "The Anti-Nephi-Lehies go to Zarahemla" },
    { zh: "大戰與哀痛", en: "The great battle and mourning" },
    { zh: "阿爾瑪願作天使，宣講悔改", en: "Alma wishes to be an angel to cry repentance" },
    { zh: "反基督者柯力何", en: "The anti-Christ Korihor" },
    { zh: "阿爾瑪往卓倫人那裡", en: "Alma among the Zoramites" },
    { zh: "信心像一粒種子", en: "Faith like a seed" },
    { zh: "怎樣祈禱與崇拜", en: "How to pray and worship" },
    { zh: "艾繆萊克論贖罪", en: "Amulek on the atonement" },
    { zh: "卓倫人驅逐信徒", en: "The Zoramites cast out the believers" },
    { zh: "阿爾瑪對希拉曼的教導：我的重生", en: "Alma to Helaman: my new birth" },
    { zh: "小片、利阿賀拿與希拉曼的託付", en: "The plates, the Liahona and Helaman’s charge" },
    { zh: "阿爾瑪對次子的教導", en: "Alma counsels his son Shiblon" },
    { zh: "阿爾瑪對柯林安頓的教導", en: "Alma counsels his son Corianton" },
    { zh: "復活", en: "The resurrection" },
    { zh: "回復", en: "Restoration" },
    { zh: "憐憫的計畫", en: "The plan of mercy" },
    { zh: "摩羅乃與拉曼人的戰爭", en: "Moroni and the Lamanite war" },
    { zh: "摩羅乃與柴雷罕納", en: "Moroni and Zerahemnah" },
    { zh: "阿爾瑪對希拉曼的預言；阿爾瑪離去", en: "Alma’s prophecy to Helaman; Alma departs" },
    { zh: "亞瑪利凱與自由旗幟", en: "Amalickiah and the title of liberty" },
    { zh: "亞瑪利凱的陰謀", en: "Amalickiah’s scheming" },
    { zh: "摩羅乃的準備", en: "Moroni’s preparations" },
    { zh: "拉曼人攻城失敗", en: "The Lamanite attack on the cities fails" },
    { zh: "築防與和平", en: "Fortifications and peace" },
    { zh: "王黨的叛亂", en: "The king-men’s rebellion" },
    { zh: "亞瑪利凱之死", en: "Amalickiah’s death" },
    { zh: "艾蒙人的兒子們", en: "The sons of the people of Ammon" },
    { zh: "摩羅乃與艾摩龍的書信", en: "Moroni and Ammoron’s letters" },
    { zh: "摩羅乃解救戰俘", en: "Moroni frees the prisoners" },
    { zh: "希拉曼的書信：兩千青年", en: "Helaman’s epistle: the two thousand" },
    { zh: "希拉曼敘述戰況", en: "Helaman recounts the war" },
    { zh: "希拉曼的戰況（續）", en: "Helaman’s campaign continues" },
    { zh: "摩羅乃請求援助", en: "Moroni asks for help" },
    { zh: "摩羅乃寫給派賀藍", en: "Moroni’s letter to Pahoran" },
    { zh: "派賀藍的回信", en: "Pahoran’s reply" },
    { zh: "平定叛亂；和平", en: "The rebellion put down; peace" },
    { zh: "希伯隆與希拉曼；人民遷徙", en: "Shiblon and Helaman; migrations" }
  ],
  notes: {
    zh: "小提示：阿爾瑪書很長，可以分成幾個「單元」來讀：1–16 章（教會內外的衝突與傳道），17–29 章（摩賽亞諸子在拉曼人中），30–35 章（柯力何與卓倫人），36–42 章（對三個兒子的教導），43–62 章（戰爭），63 章（結語）。書中有許多著名的段落：5 章（大大的改變）、32 章（信心像種子）、36 章（阿爾瑪的悔改），也有難讀的：戰爭的描寫、柯力何的下場（30:59）、卓倫人的選民教義（31:16-17）。本站只如實介紹，並在難讀處加上說明。",
    en: "Good to know: Alma is long and can be read in units: chs. 1–16 (conflict and preaching in and beyond the church), 17–29 (the sons of Mosiah among the Lamanites), 30–35 (Korihor and the Zoramites), 36–42 (counsel to three sons), 43–62 (war), 63 (conclusion). It contains many famous passages: ch. 5 (the mighty change), ch. 32 (faith as a seed), ch. 36 (Alma’s repentance), and hard ones: the war narratives, Korihor’s fate (30:59), the Zoramites’ doctrine of election (31:16–17). This site presents them as they are, with notes at hard places."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "alma_the_younger_chief_judge", book: "bom-alma", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "小阿爾瑪", en: "Alma the Younger",
    tag: { zh: "首席審判官，大祭司，傳道者", en: "Chief Judge, High Priest and Preacher" },
    role: { zh: "全書的中心人物（1–44 章）", en: "The book’s central figure (chs. 1–44)" },
    ch: [1, 5, 7, 8, 36, 37, 45],
    passages: ["1:1-16", "5:1-14", "7:1-13", "8:1-18", "36:1-30", "45:15-24"],
    moves: [
      { zh: "這是第一次祭司權術", en: "The First Time That Priestcraft Has Been Introduced", ref: "1:12",
        dzh: "阿爾瑪對尼賀說：這是第一次在這民中引進祭司權術；你不但有祭司權術的罪，還想用劍來強迫人。",
        den: "this is the first time that priestcraft has been introduced among this people. … thou art not only guilty of priestcraft" },
      { zh: "祂要擔當百姓的痛苦", en: "He Will Take upon Him the Pains of His People", ref: "7:11",
        dzh: "祂要出去，受各樣的痛苦、折磨與試探；為了應驗經上所說，祂要擔當祂百姓的痛苦與疾病。",
        den: "he will take upon him the pains and the sicknesses of his people" }
    ],
    traits: [
      { k: "strength", zh: "他放下首席審判官的職位，只作傳道的大祭司（4:15-19）", en: "He lays down the judgment seat to serve only as a preaching high priest (4:15–19)" },
      { k: "weakness", zh: "他曾是教會的迫害者，必須一生背著那段過去（36:12-17）", en: "He had been the church’s persecutor and carries that past all his life (36:12–17)" }
    ],
    lesson: {
      zh: "小阿爾瑪是老阿爾瑪的兒子，曾經反對教會，被天使攔阻而悔改（摩賽亞書 27 章）。阿爾瑪書的前半，他是首席審判官與教會的大祭司：他處理尼賀的祭司權術（1 章），平定愛姆立沙的叛亂（2–3 章），然後發現官位使他無法專心傳道，就辭去審判官，只作大祭司（4:15-19）。他在各城傳道，最著名的是第 5 章的勸勉：「你們有沒有屬靈地由神而生？」；7 章中，他講到基督要來，「要擔當祂百姓的痛苦與疾病」；到第 36–42 章，他對三個兒子留下教導，然後離開（45 章）。他的生命，是一個從迫害者到牧者的轉變。",
      en: "The younger Alma, son of the elder Alma, once opposed the church and was stopped by an angel and repented (Mosiah 27). In the first half of Alma he is chief judge and high priest: he deals with Nehor’s priestcraft (ch. 1) and puts down Amlici’s rebellion (chs. 2–3), then finds the office keeps him from preaching, gives up the judgment seat and serves only as high priest (4:15–19). He preaches in the cities, most famously in ch. 5: “have ye spiritually been born of God?”; in ch. 7 he says Christ will come and “take upon him the pains and the sicknesses of his people”; in chs. 36–42 he leaves counsel to three sons, then departs (ch. 45). His life is a change from persecutor to shepherd."
    },
    quote: { ref: "7:11",
      zh: "祂要擔當祂百姓的痛苦與疾病",
      en: "he will take upon him the pains and the sicknesses of his people" },
    keyVerses: ["1:12", "4:19", "5:14", "7:11", "7:12", "8:10", "36:3", "36:18", "45:19"],
    intro: {
      zh: "「祂要擔當祂百姓的痛苦與疾病。」（7:11）阿爾瑪書以他命名，也是他的紀錄為主。7:10 說基督要「由馬利亞所生，在耶路撒冷」，是書中少數指出降生地點與母親名字的經文。「大祭司」與「首席審判官」，是同一個人兼任兩個職務，直到他辭去審判官。",
      en: "“He will take upon him the pains and the sicknesses of his people” (7:11). The book is named for him and is mainly his record. 7:10 says Christ will be born “at Jerusalem” of “Mary,” one of the few verses in the book naming a birthplace and mother. “High priest” and “chief judge” were two offices held by one man until he resigned as judge."
    },
    tip: {
      zh: "阿爾瑪書以他命名；7:10 說基督要「由馬利亞所生，在耶路撒冷」；他曾兼任大祭司與首席審判官，後來辭去審判官。",
      en: "The book is named for him; 7:10 says Christ will be born at Jerusalem of Mary; he held both high priest and chief judge offices until he resigned as judge."
    },
    related: ["nehor_and_priestcraft", "alma_5_mighty_change", "alma_testimony_to_helaman", "faith_is_a_seed"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "nehor_and_priestcraft", book: "bom-alma", no: 2, kind: "person", type: "scheme", rarity: 3,
    zh: "尼賀與祭司權術", en: "Nehor and Priestcraft",
    tag: { zh: "每個祭司與教師都該受人歡迎", en: "Every Priest and Teacher Ought to Become Popular" },
    role: { zh: "第一個在人民中引進祭司權術的人（1 章）", en: "The first to introduce priestcraft among the people (ch. 1)" },
    ch: [1],
    passages: ["1:2-16"],
    moves: [
      { zh: "祭司與教師該受人歡迎", en: "Priests and Teachers Ought to Be Popular", ref: "1:3",
        dzh: "他四處傳講他稱為神的話，攻擊教會，說每個祭司與教師都該受人歡迎，不必親手勞作。",
        den: "declaring unto the people that every priest and teacher ought to become popular" },
      { zh: "祭司權術", en: "Priestcraft", ref: "1:12",
        dzh: "這是第一次在這民中引進祭司權術；你不但有這個罪，還想用劍來強迫人。",
        den: "thou art not only guilty of priestcraft, but hast endeavored to enforce it by the sword" }
    ],
    traits: [
      { k: "strength", zh: "他口才很好，也有人跟隨（1:3-6）", en: "He is a good speaker and has followers (1:3–6)" },
      { k: "weakness", zh: "他為了自己的名聲與利益傳道，並殺了基甸（1:7-9）", en: "He preaches for his own fame and profit and kills Gideon (1:7–9)" }
    ],
    lesson: {
      zh: "尼賀是士師時代開始時出現的一個人，他「高大強壯」，到各處傳講他稱為「神的話」，說祭司與教師應該受人歡迎，不必親手勞作，而是由人民供養；他還說全人類都將得救（1:3-4）。許多人相信他，捐給他金錢，他就穿起華麗的衣服（1:5-6）。後來他與老基甸爭辯，殺了基甸，被帶到阿爾瑪面前。阿爾瑪說：「這是第一次在這民中引進祭司權術；你不但有這個罪，還想用劍來強迫人」（1:12）。尼賀被判死刑。書中接著說，教會的祭司們「自食其力」，人民也照顧貧困的人（1:26-30）。這是書中對「為利益而傳道」的一個鮮明警告。",
      en: "Nehor appears at the start of the era of the judges, a “large and strong” man who goes about preaching what he called the word of God, saying priests and teachers ought to be popular and supported by the people rather than labor with their hands, and that all mankind would be saved (1:3–4). Many believe him, give him money and he dresses in costly clothes (1:5–6). Later he argues with old Gideon, kills him and is brought before Alma. Alma says: “this is the first time that priestcraft has been introduced among this people. And behold, thou art not only guilty of priestcraft, but hast endeavored to enforce it by the sword” (1:12). Nehor is sentenced to death. The book goes on to say the church’s priests “labored with their own hands,” and the people cared for the poor (1:26–30). It is the book’s vivid warning about preaching for profit."
    },
    quote: { ref: "1:12",
      zh: "這是第一次在這民中引進祭司權術",
      en: "this is the first time that priestcraft has been introduced among this people" },
    keyVerses: ["1:3", "1:5", "1:7", "1:12", "1:16", "1:26"],
    intro: {
      zh: "「這是第一次在這民中引進祭司權術。」（1:12）「祭司權術」（priestcraft）在尼腓二書 26:29 中定義為：「人為了得財富與人的稱讚，自己作為光，立在世人面前」。尼賀的故事與聖經中對假先知與為利傳道的警告（彼得後書 2:3；提摩太前書 6:5）相近。尼賀被處死，是書中有關死刑與宗教自由的一個討論起點（見 30 章柯力何）。",
      en: "“This is the first time that priestcraft has been introduced among this people” (1:12). “Priestcraft” is defined in 2 Nephi 26:29 as men setting themselves up “for a light unto the world, that they may get gain and praise of the world.” Nehor’s story is close to the Bible’s warnings about false prophets and preaching for gain (2 Peter 2:3; 1 Timothy 6:5). His execution is a starting point in the book for discussion of capital punishment and religious freedom (see Korihor, ch. 30)."
    },
    tip: {
      zh: "「祭司權術」在尼腓二書 26:29 中有定義；與彼得後書 2:3、提摩太前書 6:5 相近；尼賀被處死是書中關於死刑與宗教自由討論的起點（見 30 章柯力何）。",
      en: "“Priestcraft” is defined in 2 Nephi 26:29; close to 2 Peter 2:3 and 1 Timothy 6:5; Nehor’s execution is a starting point for discussion of capital punishment and religious freedom (see Korihor, ch. 30)."
    },
    related: ["alma_the_younger_chief_judge", "korihor_the_anti_christ", "alma_5_mighty_change", "amulek_and_the_lawyers"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "alma_5_mighty_change", book: "bom-alma", no: 3, kind: "other", type: "love", rarity: 4,
    zh: "你們有沒有屬靈地由神而生？", en: "Have Ye Spiritually Been Born of God?",
    tag: { zh: "你們心裡經歷了這大大的改變嗎", en: "Have Ye Experienced This Mighty Change in Your Hearts?" },
    role: { zh: "阿爾瑪對教會的勸勉（5 章）", en: "Alma’s sermon to the church (ch. 5)" },
    ch: [5],
    passages: ["5:1-14", "5:26-31"],
    moves: [
      { zh: "心裡大大的改變", en: "This Mighty Change in Your Hearts", ref: "5:14",
        dzh: "你們有沒有屬靈地由神而生？有沒有在臉上得著祂的形像？有沒有經歷心裡這大大的改變？",
        den: "have ye spiritually been born of God? Have ye received his image in your countenances? Have ye experienced this mighty change in your hearts?" },
      { zh: "唱救贖之愛的歌", en: "Sing the Song of Redeeming Love", ref: "5:26",
        dzh: "你們若經歷了心裡的改變，若曾想要唱救贖之愛的歌，我要問：你們現在還能這樣感受嗎？",
        den: "if ye have experienced a change of heart, and if ye have felt to sing the song of redeeming love, I would ask, can ye feel so now?" }
    ],
    traits: [
      { k: "strength", zh: "用一連串問題，把聽眾帶回自己的內心（5:14-31）", en: "A string of questions turns listeners back to their own hearts (5:14–31)" },
      { k: "weakness", zh: "整篇講章語氣嚴厲，對教會成員的驕傲與不誠實毫不留情（5:28-31）", en: "The whole sermon is stern, sparing no pride or dishonesty among church members (5:28–31)" }
    ],
    lesson: {
      zh: "阿爾瑪對教會的成員說話，不是對外人。他用一連串問題，帶人回到自己的內心：「你們有沒有屬靈地由神而生？有沒有在臉上得著祂的形像？有沒有經歷心裡這大大的改變？」（5:14）。他又問：若曾唱過「救贖之愛的歌」，「現在還能這樣感受嗎？」（5:26）。他提到自己的父親、先祖如何被神從死亡與束縛中拯救（5:5-12），並問：你們有沒有「準備好」見神？（5:15-19）接著，他列出一串很具體的測驗：驕傲、嫉妒、欺壓貧窮（5:28-31）。這一章是摩爾門經對「真正的改變是甚麼」的一個核心問答。",
      en: "Alma speaks to church members, not outsiders. With a run of questions he turns them to their own hearts: “have ye spiritually been born of God? Have ye received his image in your countenances? Have ye experienced this mighty change in your hearts?” (5:14). He asks, if they once sang “the song of redeeming love,” “can ye feel so now?” (5:26). He recalls how his father and ancestors were delivered from death and bondage (5:5–12) and asks whether they are “prepared” to meet God (5:15–19). Then he lists concrete tests: pride, envy, oppression of the poor (5:28–31). The chapter is the Book of Mormon’s central answer to what real change is."
    },
    quote: { ref: "5:14",
      zh: "你們有沒有屬靈地由神而生？有沒有在臉上得著祂的形像？",
      en: "have ye spiritually been born of God? Have ye received his image in your countenances?" },
    keyVerses: ["5:5", "5:6", "5:12", "5:14", "5:15", "5:26", "5:27", "5:28", "5:29"],
    intro: {
      zh: "「你們有沒有屬靈地由神而生？有沒有在臉上得著祂的形像？」（5:14）「大大的改變」與摩賽亞書 5:2 同詞。「由神而生」與約翰福音 3:3-7 相近。5:46 阿爾瑪說他得知這些事，是「藉著禁食禱告」，並說這是「聖靈」所啟示的。",
      en: "“Have ye spiritually been born of God? Have ye received his image in your countenances?” (5:14). “Mighty change” is the same phrase as Mosiah 5:2. “Born of God” is close to John 3:3–7. In 5:46 Alma says he knows these things by “much fasting and prayer” and that the Holy Spirit made them known."
    },
    tip: {
      zh: "「大大的改變」與摩賽亞書 5:2 同詞；「由神而生」與約翰福音 3:3-7 相近；5:46 阿爾瑪說他得知這些事是藉著禁食禱告。",
      en: "“Mighty change” is the same phrase as Mosiah 5:2; “born of God” is close to John 3:3–7; in 5:46 Alma says he knows these by fasting and prayer."
    },
    related: ["alma_the_younger_chief_judge", "alma_testimony_to_helaman", "faith_is_a_seed", "nehor_and_priestcraft"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "amulek_and_the_lawyers", book: "bom-alma", no: 4, kind: "person", type: "wisdom", rarity: 4,
    zh: "艾繆萊克", en: "Amulek",
    tag: { zh: "我被叫了很多次，卻不肯聽", en: "I Was Called Many Times and I Would Not Hear" },
    role: { zh: "接待阿爾瑪的人，同工（8–16 章）", en: "The man who received Alma, and his companion (chs. 8–16)" },
    ch: [8, 10, 11, 14],
    passages: ["8:18-32", "10:1-12", "11:21-46", "14:1-29"],
    moves: [
      { zh: "他接待了阿爾瑪", en: "The Man Received Him into His House", ref: "8:21",
        dzh: "那人把他接進家中，他名叫艾繆萊克；他拿出餅和肉，擺在阿爾瑪面前。",
        den: "the man received him into his house; and the man was called Amulek; and he brought forth bread and meat and set before Alma." },
      { zh: "我硬著心", en: "I Did Harden My Heart", ref: "10:6",
        dzh: "然而，我硬著心，因為我被叫了很多次，卻不肯聽；所以我知道這些事，卻不願意知道。",
        den: "I did harden my heart, for I was called many times and I would not hear; therefore I knew concerning these things, yet I would not know" }
    ],
    traits: [
      { k: "strength", zh: "他是個有名望、有財富的人，卻選擇與被排斥的先知站在一起（10:4；14:6）", en: "A man of reputation and wealth who chooses to stand with a rejected prophet (10:4; 14:6)" },
      { k: "weakness", zh: "他承認自己曾經「硬著心」，多次被呼召卻不聽（10:6）", en: "He admits he once “hardened my heart,” called many times yet not hearing (10:6)" }
    ],
    lesson: {
      zh: "阿爾瑪被艾蒙乃哈人趕出城，一位天使叫他回去（8:14-18）；他進城時又餓又累，就向一個人求食物，那人說：「你是阿爾瑪嗎？」並接待他。這人名叫艾繆萊克（8:21）。艾繆萊克有名聲，有朋友，有財富（10:4），他後來說，自己曾經多次被神呼召，卻硬著心不聽（10:6）。天使來訪後，他變了，與阿爾瑪一起傳道（8:26-32）。他們面對的，是艾蒙乃哈人的律師們，包括齊愛治樂。艾繆萊克在審問中說話毫不懼怕（11 章）；兩人一起被囚、被打，卻在神蹟中被救（14 章）。艾繆萊克的故事，是一個關於「過去曾經說不」的人，後來說「是」的故事。",
      en: "Alma is driven out of Ammonihah and an angel tells him to return (8:14–18); entering the city hungry and tired he asks a man for food, who says, “Art thou not Alma?” and receives him. The man is Amulek (8:21). Amulek had reputation, friends and wealth (10:4); he later says he had been called many times by God but hardened his heart and would not hear (10:6). After an angel visited him he changed and preached with Alma (8:26–32). They faced the lawyers of Ammonihah, including Zeezrom. Amulek spoke fearlessly in the questioning (ch. 11); the two were imprisoned and beaten, then delivered by a miracle (ch. 14). Amulek’s story is of someone who once said no and then said yes."
    },
    quote: { ref: "10:6",
      zh: "我硬著心，因為我被叫了很多次，卻不肯聽",
      en: "I did harden my heart, for I was called many times and I would not hear" },
    keyVerses: ["8:21", "8:22", "10:4", "10:5", "10:6", "11:21", "14:6", "14:26"],
    intro: {
      zh: "「我硬著心，因為我被叫了很多次，卻不肯聽。」（10:6）艾繆萊克是約瑟的後裔，他的先祖是李海、以及瑪拿西（10:3）。他後來在阿爾瑪書 34 章講述贖罪，是全書重要的講章之一。艾繆萊克的名字，也出現在聖經外的書名，如此處的艾繆萊克（Amulek），與以斯拉書中的名字無關。",
      en: "“I did harden my heart, for I was called many times and I would not hear” (10:6). Amulek is a descendant of Joseph via Lehi and Manasseh (10:3). His later sermon on the atonement in Alma 34 is one of the book’s important sermons."
    },
    tip: {
      zh: "艾繆萊克是約瑟的後裔，李海與瑪拿西的後代（10:3）；他在阿爾瑪書 34 章講述贖罪，是全書重要的講章之一。",
      en: "Amulek is a descendant of Joseph via Lehi and Manasseh (10:3); his sermon on the atonement in Alma 34 is one of the book’s important sermons."
    },
    related: ["zeezrom_the_lawyer", "alma_and_amulek_in_prison", "alma_the_younger_chief_judge", "nehor_and_priestcraft"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "zeezrom_the_lawyer", book: "bom-alma", no: 5, kind: "person", type: "scheme", rarity: 4,
    zh: "齊愛治樂", en: "Zeezrom",
    tag: { zh: "從說謊的律師到傳道人", en: "From a Lying Lawyer to a Preacher" },
    role: { zh: "艾蒙乃哈的律師（10–15 章）", en: "A lawyer of Ammonihah (chs. 10–15)" },
    ch: [10, 11, 12, 14, 15],
    passages: ["11:21-46", "12:1-8", "14:1-7", "15:1-12"],
    moves: [
      { zh: "精通魔鬼的詭計", en: "Expert in the Devices of the Devil", ref: "11:21",
        dzh: "齊愛治樂是個精通魔鬼詭計的人，為了要毀滅善的事。",
        den: "Zeezrom was a man who was expert in the devices of the devil, that he might destroy that which was good" },
      { zh: "他被施洗，開始傳道", en: "He Began to Preach", ref: "15:12",
        dzh: "阿爾瑪為齊愛治樂向主施洗；從那時起，他開始向人民傳道。",
        den: "Alma baptized Zeezrom unto the Lord; and he began from that time forth to preach unto the people." }
    ],
    traits: [
      { k: "strength", zh: "他被艾繆萊克的話驚動，願意承認自己的錯（12:1；14:6-7）", en: "Stirred by Amulek’s words, he is willing to admit his error (12:1; 14:6–7)" },
      { k: "weakness", zh: "他用說謊與賄賂，使人民心思矇蔽（11:21-25；14:6）", en: "He used lies and bribery and blinded the people’s minds (11:21–25; 14:6)" }
    ],
    lesson: {
      zh: "齊愛治樂是艾蒙乃哈的律師，「精通魔鬼的詭計」，他提出許多問題，甚至以重金收買艾繆萊克，想使他否認神（11:21-25）。當阿爾瑪與艾繆萊克回答他，他「很驚訝」，也知道自己用謊言「蒙蔽了人民的心思」，他的靈魂開始「被撕裂」（14:6）。他為阿爾瑪與艾繆萊克求情，卻被人民趕走。後來他得了重病，「發著高燒」，心靈被罪惡感折磨，派人請阿爾瑪與艾繆萊克來（15:3-5）。阿爾瑪對他說：「你是否相信基督的能力得救？」他說他相信，就得了醫治，受洗，開始傳道（15:6-12）。這是一個從「用知識傷害人」到「用生命服事人」的轉變。",
      en: "Zeezrom is a lawyer of Ammonihah, “expert in the devices of the devil,” who asks many questions and even tries to bribe Amulek with a large sum to deny God (11:21–25). When Alma and Amulek answer him he is “astonished,” and knows that by his lies he had “caused blindness of the minds among the people,” and his soul begins to be “harrowed up” (14:6). He pleads for Alma and Amulek but is cast out by the people. Later he is gravely ill with a burning fever and tormented by guilt and sends for Alma and Amulek (15:3–5). Alma asks if he believes in Christ’s power to save; he says he does, is healed, baptized and begins to preach (15:6–12). It is a change from using knowledge to hurt people to serving them with his life."
    },
    quote: { ref: "11:21",
      zh: "齊愛治樂是個精通魔鬼詭計的人，為了要毀滅善的事",
      en: "Zeezrom was a man who was expert in the devices of the devil, that he might destroy that which was good" },
    keyVerses: ["11:21", "11:22", "12:1", "14:6", "14:7", "15:5", "15:6", "15:12"],
    intro: {
      zh: "「齊愛治樂是個精通魔鬼詭計的人，為了要毀滅善的事。」（11:21）11:22 提到的錢是「七歐南」（onti），是書中說明尼腓人貨幣的一個例子（11:4-19）。齊愛治樂的悔改，是書中少數描述律師的轉變的故事；他不是唯一的，在書中他並不是最後一次出現。",
      en: "“Zeezrom was a man who was expert in the devices of the devil, that he might destroy that which was good” (11:21). The money in 11:22 is “six onties,” an example of the book’s explanation of Nephite money (11:4–19). Zeezrom’s repentance is one of the few stories of a lawyer’s change in the book."
    },
    tip: {
      zh: "11:22 提到的錢是「六歐南」，是書中說明尼腓人貨幣的一個例子（11:4-19）；齊愛治樂的悔改是書中少數描述律師的轉變的故事。",
      en: "The money in 11:22 is “six onties,” an example of the book’s explanation of Nephite money (11:4–19); Zeezrom’s repentance is one of the few stories of a lawyer’s change."
    },
    related: ["amulek_and_the_lawyers", "alma_and_amulek_in_prison", "alma_the_younger_chief_judge", "korihor_the_anti_christ"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "alma_and_amulek_in_prison", book: "bom-alma", no: 6, kind: "other", type: "power", rarity: 4,
    zh: "監牢倒塌", en: "The Prison Falls",
    tag: { zh: "主啊，照著我們對基督的信心，賜給我們力量", en: "O Lord, Give Us Strength According to Our Faith Which Is in Christ" },
    role: { zh: "被囚、被打與被救（14:14-29）", en: "Imprisoned, beaten and delivered (14:14–29)" },
    ch: [14],
    passages: ["14:14-29"],
    moves: [
      { zh: "這些苦難要多久？", en: "How Long Shall We Suffer?", ref: "14:26",
        dzh: "阿爾瑪呼求說：主啊，我們還要受這大苦多久？主啊，照著我們對基督的信心，賜給我們力量，直到得釋放。",
        den: "Alma cried, saying: How long shall we suffer these great afflictions, O Lord? O Lord, give us strength according to our faith" },
      { zh: "他們掙斷了繩索", en: "They Broke the Cords", ref: "14:26",
        dzh: "他們掙斷了綁住他們的繩索；人民看見了，就開始逃跑，因為毀滅的懼怕臨到了他們。",
        den: "they broke the cords with which they were bound; and when the people saw this they began to flee" }
    ],
    traits: [
      { k: "strength", zh: "他們在被打、飢餓的時候，仍然禱告，沒有求報復（14:22-26）", en: "Beaten and hungry, they still pray and do not ask for revenge (14:22–26)" },
      { k: "weakness", zh: "他們被迫看著信徒與經文被火燒（14:8-11）", en: "They are made to watch believers and scriptures burned (14:8–11)" }
    ],
    lesson: {
      zh: "艾蒙乃哈的官員抓了阿爾瑪與艾繆萊克，把他們的信徒與經文丟進火裡燒，阿爾瑪想用神的能力救他們，聖靈卻阻止他，說主要「接納他們到榮耀裡」（14:8-11）。他們被囚多日，受辱、被打、被捆，不給食物（14:18-22）。阿爾瑪呼求：「主啊，照著我們對基督的信心，賜給我們力量，直到得釋放」（14:26）。他們掙斷了繩索，地大震動，監牢牆壁裂開、倒塌，壓死了迫害者，他們走出來，毫髮無傷（14:27-29）。故事本身很戲劇，但它也留下一個難題：為甚麼有的人被救，有的人被火燒？書中沒有迴避，也不說這個問題有簡單的答案。",
      en: "The officials of Ammonihah seize Alma and Amulek, cast their converts and scriptures into the fire, and when Alma wants to rescue them by God’s power the Spirit stops him, saying the Lord is receiving them “up unto himself, in glory” (14:8–11). The two are imprisoned for days, mocked, beaten, bound and given no food (14:18–22). Alma cries, “O Lord, give us strength according to our faith which is in Christ, even unto deliverance” (14:26). They break their cords, the earth shakes, the prison walls rend and fall, killing their persecutors, and they walk out unharmed (14:27–29). The story is dramatic, but also leaves a hard question: why are some delivered and others burned? The book does not evade it, and does not say there is a simple answer."
    },
    quote: { ref: "14:26",
      zh: "主啊，照著我們對基督的信心，賜給我們力量，直到得釋放",
      en: "O Lord, give us strength according to our faith which is in Christ, even unto deliverance" },
    keyVerses: ["14:8", "14:10", "14:11", "14:22", "14:26", "14:27", "14:28", "14:29"],
    intro: {
      zh: "「主啊，照著我們對基督的信心，賜給我們力量，直到得釋放。」（14:26）這個故事與使徒行傳 16:25-26（保羅與西拉在腓立比的監牢，地大震動）相近。14:10-11 說，為甚麼阿爾瑪不救那些被燒的人，是一個需要慢慢讀的段落，書中說這是為了使「審判」更公義，而這個解釋對許多讀者來說並不容易接受。",
      en: "“O Lord, give us strength according to our faith which is in Christ, even unto deliverance” (14:26). The story is close to Acts 16:25–26 (Paul and Silas in the Philippian prison, the earthquake). Why Alma did not save those burned (14:10–11) is a passage to read slowly; the book says it was so that judgment would be just, an explanation many readers find hard to accept."
    },
    tip: {
      zh: "這個故事與使徒行傳 16:25-26 相近；14:10-11 說為甚麼阿爾瑪不救那些被燒的人，書中的解釋對許多讀者來說並不容易接受。",
      en: "The story is close to Acts 16:25–26; why Alma did not save those burned (14:10–11) has an explanation many readers find hard to accept."
    },
    related: ["amulek_and_the_lawyers", "zeezrom_the_lawyer", "alma_the_younger_chief_judge", "ammon_the_missionary"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "faith_is_a_seed", book: "bom-alma", no: 7, kind: "other", type: "harvest", rarity: 5,
    zh: "信心像一粒種子", en: "Faith Is Like a Seed",
    tag: { zh: "不過是想要相信，也讓這願望在你裡面運作", en: "If Ye Can No More Than Desire to Believe, Let This Desire Work in You" },
    role: { zh: "阿爾瑪對卓倫窮人的教導（32 章）", en: "Alma’s teaching to the poor Zoramites (ch. 32)" },
    ch: [32],
    passages: ["32:17-43"],
    moves: [
      { zh: "做一個實驗", en: "An Experiment upon My Words", ref: "32:27",
        dzh: "只要你們肯醒來，用你們的能力做一個實驗，運用一粒信心，即使只是想要相信，讓這個願望在你們裡面運作。",
        den: "if ye will awake and arouse your faculties, even to an experiment upon my words, and exercise a particle of faith" },
      { zh: "好好栽培這棵樹", en: "Nourish the Word, Nourish the Tree", ref: "32:41",
        dzh: "你們若用信心、殷勤與耐心栽培這話，栽培這棵正在生長的樹，它就要扎根，長成通往永生的樹。",
        den: "if ye will nourish the word, yea, nourish the tree as it beginneth to grow, by your faith with great diligence, and with patience" }
    ],
    traits: [
      { k: "strength", zh: "把信心描述成一個可以開始的小實驗，而不是已經完成的確信（32:21、27）", en: "Describes faith as a small experiment one can begin, not a finished certainty (32:21, 27)" },
      { k: "weakness", zh: "只要停止栽培，樹就會枯死（32:38-39）", en: "If one stops nourishing it, the tree withers (32:38–39)" }
    ],
    lesson: {
      zh: "阿爾瑪在卓倫人中，遇到一群被趕出會堂、被視為貧窮的人。他們問：我們不能進會堂，怎麼敬拜？阿爾瑪用種子的比喻回答。他先說：「信心不是有完全的知識；所以你們若有信心，就是盼望看不見、卻是真實的事」（32:21）。然後說：不必先完全相信；「即使你們只是想要相信，讓這個願望在你們裡面運作」（32:27）。把這道的種子種在心裡，如果它開始膨脹，就是好的；若用信心、殷勤與耐心去栽培，它會成長為「通往永生的樹」，結出最寶貴的果子（32:41-42）。這是書中最有名的一段，也是最實際的：信心是一個可以開始、可以嘗試、需要持續栽培的過程。",
      en: "Among the Zoramites Alma meets a group cast out of the synagogues and treated as poor. They ask: if we cannot enter the synagogue, how can we worship? Alma answers with the parable of the seed. He begins, “faith is not to have a perfect knowledge of things; therefore if ye have faith ye hope for things which are not seen, which are true” (32:21). Then: one need not believe completely first; “even if ye can no more than desire to believe, let this desire work in you” (32:27). Plant the word in the heart; if it begins to swell, that is good; nourished “by your faith with great diligence, and with patience,” it will become “a tree springing up unto everlasting life” bearing the most precious fruit (32:41–42). It is the book’s most famous passage and its most practical: faith is a process one can begin, try and keep nourishing."
    },
    quote: { ref: "32:21",
      zh: "信心不是有完全的知識；所以你們若有信心，就是盼望看不見、卻是真實的事",
      en: "faith is not to have a perfect knowledge of things; therefore if ye have faith ye hope for things which are not seen" },
    keyVerses: ["32:21", "32:26", "32:27", "32:28", "32:37", "32:41", "32:42", "32:43"],
    intro: {
      zh: "「信心不是有完全的知識；所以你們若有信心，就是盼望看不見、卻是真實的事。」（32:21）這與希伯來書 11:1（「信就是所望之事的實底，是未見之事的確據」）相近。「做實驗」的比喻，是書中對信心與知識關係的一個獨特說法。32:21 的對象是被趕出會堂的卓倫人窮人，而不是一般的聽眾。",
      en: "“Faith is not to have a perfect knowledge of things; therefore if ye have faith ye hope for things which are not seen” (32:21). It is close to Hebrews 11:1 (“faith is the assurance of things hoped for, the conviction of things not seen”). The “experiment” image is the book’s distinctive way of relating faith and knowledge. Its audience in 32:21 is the poor Zoramites cast out of the synagogues, not a general audience."
    },
    tip: {
      zh: "這段與希伯來書 11:1 相近；「做實驗」的比喻是書中對信心與知識關係的獨特說法；對象是被趕出會堂的卓倫人窮人。",
      en: "The passage is close to Hebrews 11:1; the “experiment” image is the book’s distinctive way of relating faith and knowledge; its audience is the poor Zoramites cast out of the synagogues."
    },
    related: ["zoramites_and_rameumptom", "alma_5_mighty_change", "alma_testimony_to_helaman", "small_and_simple_things"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "ammon_the_missionary", book: "bom-alma", no: 8, kind: "person", type: "power", rarity: 5,
    zh: "艾蒙，傳道的僕人", en: "Ammon, the Servant Missionary",
    tag: { zh: "他們不知道主曾應許要救他", en: "They Knew Not That the Lord Had Promised to Deliver Him" },
    role: { zh: "摩賽亞的兒子，拉摩那王的僕人（17–20 章）", en: "A son of Mosiah, king Lamoni’s servant (chs. 17–20)" },
    ch: [17, 18, 19],
    passages: ["17:18-39", "18:1-43", "19:1-36"],
    moves: [
      { zh: "主已應許要救他", en: "The Lord Had Promised Mosiah", ref: "17:35",
        dzh: "他們不知道，主曾應許摩賽亞，要從他們手中救出他的兒子。",
        den: "they knew not that the Lord had promised Mosiah that he would deliver his sons out of their hands" },
      { zh: "他忠心保護羊群", en: "The Faithfulness of Ammon in Preserving His Flocks", ref: "18:2",
        dzh: "他們都作見證，說了所見的一切，國王聽說艾蒙忠心保護羊群，又以大能力抵擋想殺他們的人，就大為驚訝。",
        den: "he had learned of the faithfulness of Ammon in preserving his flocks" }
    ],
    traits: [
      { k: "strength", zh: "他不是用傳道，而是用服事與忠心，贏得國王的信任（17:25；18:2）", en: "He wins the king’s trust by service and faithfulness, not preaching (17:25; 18:2)" },
      { k: "weakness", zh: "他的處境危險：被抓、被當作戰俘，隨時可能被殺（17:20-21）", en: "His position is dangerous: seized, a prisoner, and could be killed at any time (17:20–21)" }
    ],
    lesson: {
      zh: "艾蒙是摩賽亞的四個兒子之一，他向拉曼人傳道，不是一開始就講道，而是先「當僕人」：他被帶到拉摩那王面前，說他只想作王的僕人（17:21-25）。在西巴士水流邊，王的羊群被敵人驅散，其他僕人都怕被王殺死而哭泣，艾蒙卻說，他要去救羊（17:27-34），他以神的能力擊退一群搶羊的人，砍下他們的手臂（17:35-39）。王聽說這件事，驚訝於他的忠心與力量，認為他是「偉大的靈」（18:2-4）。艾蒙就趁著這個機會，教導王關於創造、神與救贖，王就相信了（18–19 章）。這個故事的重點是：服事先於傳道，品格先於話語。",
      en: "Ammon is one of Mosiah’s four sons, and he preaches to the Lamanites not by preaching at first but by “being a servant”: brought before king Lamoni he says he only wants to be the king’s servant (17:21–25). At the waters of Sebus the king’s flocks are scattered by enemies and the other servants weep for fear of being killed by the king, but Ammon says he will go and save them (17:27–34); with God’s power he drives off a band of flock-scatterers, cutting off the arms of those who lift their weapons (17:35–39). The king, astonished at his faithfulness and power, thinks he must be “the Great Spirit” (18:2–4). Ammon seizes the opening to teach the king about creation, God and redemption, and the king believes (chs. 18–19). The story’s point: service before preaching, character before words."
    },
    quote: { ref: "18:2",
      zh: "他聽說艾蒙忠心保護羊群",
      en: "he had learned of the faithfulness of Ammon in preserving his flocks" },
    keyVerses: ["17:25", "17:29", "17:35", "18:2", "18:10", "18:15", "18:24", "19:6"],
    intro: {
      zh: "「他們不知道，主曾應許摩賽亞，要從他們手中救出他的兒子。」（17:35）艾蒙在 17:39 斬斷那些來攻擊他的人的手臂，是書中一個很具體的場景；書中這個艾蒙，是摩賽亞的兒子，與摩賽亞書 7 章中尋找林海的艾蒙同名但不同人。他的傳道成功，使拉摩那王與他的家人歸信（18–19 章）。",
      en: "“They knew not that the Lord had promised Mosiah that he would deliver his sons out of their hands” (17:35). In 17:39 Ammon cuts off the arms of attackers, a very concrete scene in the book; this Ammon, a son of Mosiah, shares a name with the Ammon who sought Limhi in Mosiah 7 but is a different man. His mission’s success brings king Lamoni and his household to believe (chs. 18–19)."
    },
    tip: {
      zh: "這個艾蒙是摩賽亞的兒子，與摩賽亞書 7 章中尋找林海的艾蒙同名但不同人；17:39 的斬手場景是書中很具體的暴力描寫。",
      en: "This Ammon is a son of Mosiah, a different man from the one in Mosiah 7; 17:39’s cutting off of arms is a very concrete scene of violence in the book."
    },
    related: ["king_lamoni_and_the_sleep", "lamonis_father_prays", "anti_nephi_lehies", "alma_the_younger_chief_judge"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "king_lamoni_and_the_sleep", book: "bom-alma", no: 9, kind: "person", type: "vision", rarity: 4,
    zh: "拉摩那王", en: "King Lamoni",
    tag: { zh: "我看見了我的救贖主", en: "I Have Seen My Redeemer" },
    role: { zh: "歸信的拉曼王（18–19 章）", en: "The Lamanite king who believed (chs. 18–19)" },
    ch: [18, 19],
    passages: ["18:2-43", "19:1-36"],
    moves: [
      { zh: "你要我做甚麼？", en: "What Desirest Thou of Me?", ref: "18:15",
        dzh: "艾蒙又對他說：你要我做甚麼？但是王沒有回答他。",
        den: "Ammon said unto him again: What desirest thou of me? But the king answered him not." },
      { zh: "我看見了我的救贖主", en: "I Have Seen My Redeemer", ref: "19:13",
        dzh: "拉摩那對妻子說：你活著是真的，我已經看見我的救贖主；祂要由婦人所生，救贖凡信祂名的所有人。",
        den: "I have seen my Redeemer; and he shall come forth, and be born of a woman, and he shall redeem all mankind who believe on his name." }
    ],
    traits: [
      { k: "strength", zh: "他願意放下王的威嚴，聽一個僕人說話（18:10-15）", en: "He is willing to set aside royal dignity to listen to a servant (18:10–15)" },
      { k: "weakness", zh: "他起初相信艾蒙是「偉大的靈」，在悔改前，他殺過人，也有許多罪（18:2；18:... ）", en: "At first he thinks Ammon is “the Great Spirit,” and before repenting he has sins and bloodshed behind him (18:2)" }
    ],
    lesson: {
      zh: "拉摩那王聽說艾蒙的事蹟，認為他是「偉大的靈」，要他的僕人們為他備馬與車（18:2-10）。他後來問艾蒙：你要什麼？艾蒙沒有求賞賜，只說他想教導國王（18:15-22）。拉摩那被艾蒙所說的創造、神與救贖感動，叫著說：「主啊，求你憐憫我」，然後倒在地上，像死了一樣（18:41-42）。他昏睡兩天兩夜（19:1-5），醒來時，他看見了他的救贖主，說：「祂要由婦人所生，救贖凡信祂名的所有人」（19:13）。他的家人與僕人一個個倒下，又一個個醒來，說出自己的經歷（19:14-36）。這是摩爾門經對「歸信」最戲劇化的一個描寫，也是拉曼人歸信的開始。",
      en: "King Lamoni, hearing of Ammon’s deeds, thinks he is “the Great Spirit” and has his servants prepare horses and chariots for him (18:2–10). He later asks Ammon what he desires; Ammon asks for no reward, only to teach the king (18:15–22). Lamoni, moved by Ammon’s words on creation, God and redemption, cries, “O Lord, have mercy,” and falls to the earth as if dead (18:41–42). He lies two days and nights (19:1–5) and wakes saying he has seen his Redeemer, who “shall come forth, and be born of a woman, and he shall redeem all mankind who believe on his name” (19:13). His household falls and wakes one by one and tells their experiences (19:14–36). It is the Book of Mormon’s most dramatic picture of conversion and the beginning of the Lamanites’ believing."
    },
    quote: { ref: "19:12",
      zh: "主的名是應當稱頌的；你也是蒙福的",
      en: "Blessed be the name of God, and blessed art thou" },
    keyVerses: ["18:2", "18:10", "18:15", "18:41", "19:6", "19:12", "19:13", "19:36"],
    intro: {
      zh: "「主的名是應當稱頌的；你也是蒙福的。」（19:12）拉摩那王與妻子的故事，是書中少數出現拉曼人家庭的歸信故事，也記載了王后的信心（19:2-5）。他們居住在以實瑪利地（17:19）。「像死了一樣」的昏睡經驗，在書中也出現在小阿爾瑪（摩賽亞書 27）與其他人身上。",
      en: "“Blessed be the name of God, and blessed art thou” (19:12). Lamoni and his wife’s story is one of the few conversions of a Lamanite household, recording the queen’s faith (19:2–5). They live in the land of Ishmael (17:19). The “as if dead” sleep recurs in the book (the younger Alma, Mosiah 27)."
    },
    tip: {
      zh: "他們居住在以實瑪利地（17:19）；書中記載了王后的信心（19:2-5）；「像死了一樣」的昏睡經驗在書中也出現在小阿爾瑪身上（摩賽亞書 27）。",
      en: "They live in the land of Ishmael (17:19); the queen’s faith is recorded (19:2–5); the “as if dead” sleep recurs with the younger Alma (Mosiah 27)."
    },
    related: ["ammon_the_missionary", "lamonis_father_prays", "anti_nephi_lehies", "alma_5_mighty_change"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "lamonis_father_prays", book: "bom-alma", no: 10, kind: "person", type: "love", rarity: 4,
    zh: "拉曼人的王的禱告", en: "The Lamanite King’s Prayer",
    tag: { zh: "我願放棄我所有的罪，只為認識祢", en: "I Will Give Away All My Sins to Know Thee" },
    role: { zh: "拉摩那的父親，歸信（22 章）", en: "Lamoni’s father, who believed (ch. 22)" },
    ch: [22],
    passages: ["22:1-26"],
    moves: [
      { zh: "我要放棄我的一切罪", en: "I Will Give Away All My Sins", ref: "22:18",
        dzh: "神啊，亞倫告訴我有一位神；若有神，若祢就是神，求祢讓我認識祢；我願放棄我所有的罪，只為認識祢。",
        den: "if there is a God, and if thou art God, wilt thou make thyself known unto me, and I will give away all my sins to know thee" }
    ],
    traits: [
      { k: "strength", zh: "他願意放下王位以外的一切，換取認識神（22:15-18）", en: "He is willing to give up all but the kingdom to know God (22:15–18)" },
      { k: "weakness", zh: "他先問亞倫：我要放下什麼才能得著這永生？（22:15）", en: "He first asks Aaron: what shall I do that I may have this eternal life? (22:15)" }
    ],
    lesson: {
      zh: "當艾蒙在拉摩那王那邊傳道時，他的兄弟亞倫去見拉摩那的父親，就是整個拉曼人的王。亞倫向他講述創造、亞當的墜落與基督的救贖（22:12-14）。王問：「我要做甚麼，才能得著這永生？」（22:15）亞倫說，你若悔改，向神禱告，就能得著。王就跪下，說了那個短短的禱告：「神啊，亞倫告訴我有一位神；若有神，若祢就是神，求祢讓我認識祢；我願放棄我所有的罪，只為認識祢，使我能從死裡復活，在末日得救」（22:18）。他倒在地上，像死了一樣，醒來後，他和家人都歸信，他宣布了宗教自由，使他的國內，宣教得以進行（23:1-3）。這是整本書中最簡短、也最徹底的禱告之一。",
      en: "While Ammon is with king Lamoni, his brother Aaron goes to Lamoni’s father, the king over all the Lamanites. Aaron tells him of creation, Adam’s fall and Christ’s redemption (22:12–14). The king asks, “What shall I do that I may have this eternal life?” (22:15). Aaron says: repent and pray to God. The king kneels and prays a short prayer: “O God, Aaron hath told me that there is a God; and if there is a God, and if thou art God, wilt thou make thyself known unto me, and I will give away all my sins to know thee, and that I may be raised from the dead, and be saved at the last day” (22:18). He falls as if dead, wakes, and he and his household believe; he proclaims religious freedom so the mission can go on in his realm (23:1–3). It is one of the shortest and most thorough prayers in the whole book."
    },
    quote: { ref: "22:18",
      zh: "求祢讓我認識祢，我願放棄我所有的罪，只為認識祢",
      en: "wilt thou make thyself known unto me, and I will give away all my sins to know thee" },
    keyVerses: ["22:7", "22:12", "22:15", "22:16", "22:17", "22:18", "22:23", "23:1"],
    intro: {
      zh: "「求祢讓我認識祢，我願放棄我所有的罪，只為認識祢。」（22:18）這個禱告與福音書中少年官的問題（馬可福音 10:17）、保羅的「我看萬事都是損失」（腓立比書 3:8）相近。書中沒有說出這位王的名字；後來他的兒子（也叫拉摩那）繼續在書中出現。",
      en: "“Wilt thou make thyself known unto me, and I will give away all my sins to know thee” (22:18). The prayer resembles the rich young ruler’s question (Mark 10:17) and Paul’s “I count all things but loss” (Philippians 3:8). The book does not name this king."
    },
    tip: {
      zh: "這個禱告與馬可福音 10:17 少年官的問題、腓立比書 3:8 相近；書中沒有說出這位王的名字。",
      en: "The prayer resembles the rich young ruler’s question (Mark 10:17) and Philippians 3:8; the book does not name this king."
    },
    related: ["king_lamoni_and_the_sleep", "ammon_the_missionary", "anti_nephi_lehies", "alma_5_mighty_change"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "anti_nephi_lehies", book: "bom-alma", no: 11, kind: "other", type: "faith", rarity: 5,
    zh: "安太尼腓李海人", en: "The Anti-Nephi-Lehies",
    tag: { zh: "我們要把劍埋在地裡，保持光亮", en: "We Will Bury Them Deep in the Earth, That They May Be Kept Bright" },
    role: { zh: "埋藏武器的拉曼人（23–27 章）", en: "The Lamanites who buried their weapons (chs. 23–27)" },
    ch: [23, 24, 25, 26, 27],
    passages: ["23:1-7", "24:6-30", "27:20-30"],
    moves: [
      { zh: "劍被埋在地裡", en: "Weapons Buried Deep in the Earth", ref: "24:16",
        dzh: "如果我們的弟兄想毀滅我們，我們就把劍藏起來，埋在地裡，使它們保持光亮，證明我們從未使用過。",
        den: "we will bury them deep in the earth, that they may be kept bright, as a testimony that we have never used them" },
      { zh: "他們寧願死也不犯罪", en: "They Would Suffer Even unto Death", ref: "24:19",
        dzh: "我們看見，當拉曼人被帶到相信並認識真理的時候，他們是堅定的，寧可受死，也不犯罪。",
        den: "when these Lamanites were brought to believe and to know the truth, they were firm, and would suffer even unto death rather than commit sin" }
    ],
    traits: [
      { k: "strength", zh: "他們過去是殺人者，現在願意用非暴力承擔後果（24:6-19）", en: "Once killers, they now accept the consequences by nonviolence (24:6–19)" },
      { k: "weakness", zh: "代價極高：攻擊者殺死了許多放下武器的人，也有人因此悔改（24:21-25）", en: "The cost is high: many who laid down weapons are killed, though attackers are also moved to repent (24:21–25)" }
    ],
    lesson: {
      zh: "艾蒙與同伴們的傳道成功，許多拉曼人歸信，改稱「安太尼腓李海人」，並放棄暴力（23:5-7）。當其他拉曼人與亞瑪力人、艾繆倫人來攻擊他們，他們的王與人民的反應，是書中最特別的一幕：他們「把所有用來流人血的武器」埋在地裡（24:17），並對神立誓，永遠不再使用。他們說：「我們的劍被磨得光亮，讓我們把它們藏起來，使它們保持光亮，作為我們從未使用過它們的見證」（24:15-16）。攻擊者殺了一千多個伏地不反抗的人，其中有許多人，看見這一幕，就放下武器，加入了他們（24:21-25）。這個故事與後面摩羅乃隊長的戰爭並存於同一本書，兩者代表了書中對暴力的兩種回應；書中沒有說哪一個是唯一的對。",
      en: "Ammon’s mission succeeds; many Lamanites believe, taking the name “Anti-Nephi-Lehies” and giving up violence (23:5–7). When other Lamanites, Amalekites and Amulonites come to attack them, their king and people respond with one of the book’s most unusual scenes: they bury “all the weapons which they used for the shedding of man’s blood” (24:17) and covenant never to use them. They say, “let us hide them away that they may be kept bright, as a testimony to our God at the last day … that we have never used them” (24:15–16). The attackers kill over a thousand who lay prostrate and do not resist, and many of the attackers, seeing it, lay down their weapons and join them (24:21–25). This story sits in the same book as Captain Moroni’s wars, and the two represent two responses to violence; the book does not say which is the only right one."
    },
    quote: { ref: "24:16",
      zh: "我們把劍埋在地裡，使它們保持光亮，作為我們從未使用過的見證",
      en: "we will bury them deep in the earth, that they may be kept bright, as a testimony that we have never used them" },
    keyVerses: ["23:5", "23:7", "24:6", "24:11", "24:15", "24:16", "24:17", "24:19", "24:25"],
    intro: {
      zh: "「我們把劍埋在地裡，使它們保持光亮，作為我們從未使用過的見證。」（24:16）這群人後來遷到尼腓人的地，被稱為「艾蒙人」（27 章），他們的兒子成為著名的兩千青年（53 章）。他們的非暴力，與基督教和平教會的傳統（門諾會、貴格會）相近，也與書中摩羅乃隊長的防衛戰爭並存。",
      en: "“We will bury them deep in the earth, that they may be kept bright, as a testimony that we have never used them” (24:16). They later move to Nephite land and are called the people of Ammon (ch. 27); their sons become the famous two thousand young men (ch. 53). Their nonviolence is close to the peace-church traditions of Christianity (Mennonites, Quakers) and sits alongside Captain Moroni’s defensive wars in the book."
    },
    tip: {
      zh: "他們後來被稱為「艾蒙人」（27 章），他們的兒子成為兩千青年（53 章）；他們的非暴力與基督教和平教會的傳統相近，也與書中摩羅乃隊長的防衛戰爭並存。",
      en: "They are later called the people of Ammon (ch. 27) and their sons the two thousand (ch. 53); their nonviolence is close to Christian peace-church traditions and sits alongside Moroni’s defensive wars in the book."
    },
    related: ["ammon_the_missionary", "lamonis_father_prays", "stripling_warriors", "captain_moroni"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "korihor_the_anti_christ", book: "bom-alma", no: 12, kind: "person", type: "beast", rarity: 4,
    zh: "反基督者柯力何", en: "Korihor, the Anti-Christ",
    tag: { zh: "我知道我啞了，我一直知道有神", en: "I Know That I Am Dumb … I Always Knew That There Was a God" },
    role: { zh: "否認基督的人（30 章）", en: "The man who denied Christ (ch. 30)" },
    ch: [30],
    passages: ["30:6-60"],
    moves: [
      { zh: "他要求一個神蹟", en: "He Demands a Sign", ref: "30:52",
        dzh: "柯力何伸出手寫下：我知道我啞了，因為我說不出話；我知道只有神的能力能叫我這樣。",
        den: "I know that I am dumb, for I cannot speak; and I know that nothing save it were the power of God could bring this upon me" }
    ],
    traits: [
      { k: "strength", zh: "他有口才，能「使許多人相信」他所說的（30:6、18）", en: "He is eloquent and persuades many (30:6, 18)" },
      { k: "weakness", zh: "他自己承認：「我一直知道有神」，卻被魔鬼欺騙（30:52-53）", en: "He admits “I always knew that there was a God,” and that he had been deceived (30:52–53)" }
    ],
    lesson: {
      zh: "柯力何來到尼腓人中，說沒有基督，沒有墮落，沒有罪，也不需要救贖，「人死了就結束了」（30:12-18）。他被帶到阿爾瑪面前，被問為甚麼這樣教導。阿爾瑪回答他：萬物都證明有神；他要的「神蹟」，是用他的口與耳，他卻已經有了。柯力何仍要求一個徵兆，結果就啞了（30:49-50）。他在石板上寫下：「我知道我啞了……我一直知道有神」（30:52）；說他被魔鬼欺騙，並哀求阿爾瑪為他禱告，使他恢復說話（30:52-55）。阿爾瑪說，若他恢復了，他又會再來害人（30:55）。柯力何後來流浪乞討，被人踩踏而死（30:56-59）。這是書中最難讀的一個結尾：把無神論者的下場，寫成神的審判。",
      en: "Korihor comes among the Nephites saying there is no Christ, no fall, no sin, no need of atonement, and that “when a man was dead, that was the end thereof” (30:12–18). He is brought before Alma and asked why he teaches so. Alma answers that all things attest a God; the “sign” Korihor wants is in his own mouth and ears. Korihor still demands a sign and is struck dumb (30:49–50). He writes: “I know that I am dumb … I always knew that there was a God” (30:52), saying the devil had deceived him, and begs Alma to pray that he may speak again (30:52–55). Alma says that if restored he would again lead people astray (30:55). Korihor then wanders begging and is trampled to death (30:56–59). It is the book’s hardest ending: writing the fate of an unbeliever as God’s judgment."
    },
    quote: { ref: "30:52",
      zh: "我知道我啞了，因為我說不出話；我知道只有神的能力能叫我這樣",
      en: "I know that I am dumb, for I cannot speak; and I know that nothing save it were the power of God could bring this upon me" },
    keyVerses: ["30:6", "30:12", "30:15", "30:44", "30:48", "30:52", "30:53", "30:59"],
    intro: {
      zh: "「我知道我啞了，因為我說不出話。」（30:52）柯力何的故事，常被與尼賀（1 章）並讀：兩人都為了教導而被帶到阿爾瑪面前，但這次，30:7-11 說明，在尼腓人的法律中，「不相信」本身不是罪，不能因為信仰被處罰；柯力何不是因為不信被審判，而是因為他到處說服人去犯罪。他的下場（30:59）是否是對不信者的審判，教內外的讀者有不同看法。",
      en: "“I know that I am dumb, for I cannot speak” (30:52). Korihor’s story is often read alongside Nehor’s (ch. 1): both are brought before Alma for their teaching, but this time 30:7–11 explains that under Nephite law unbelief itself was not a crime and one could not be punished for belief; Korihor is not tried for unbelief but for going about persuading people into sin. Whether his end (30:59) is a judgment on unbelievers readers inside and outside the tradition see differently."
    },
    tip: {
      zh: "30:7-11 說明，在尼腓人的法律中，不相信本身不是罪；他的下場（30:59）是否是對不信者的審判，教內外的讀者有不同看法。",
      en: "30:7–11 explains that under Nephite law unbelief itself was not a crime; whether his end (30:59) is a judgment on unbelievers readers inside and outside the tradition see differently."
    },
    related: ["nehor_and_priestcraft", "alma_the_younger_chief_judge", "zeezrom_the_lawyer", "faith_is_a_seed"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "zoramites_and_rameumptom", book: "bom-alma", no: 13, kind: "other", type: "scheme", rarity: 3,
    zh: "卓倫人與「聖臺」", en: "The Zoramites and the Rameumptom",
    tag: { zh: "聖哉，聖神，我們相信祢就是神", en: "Holy, Holy God; We Believe That Thou Art God" },
    role: { zh: "高臺上的禱告（31 章）", en: "Prayer from a high stand (ch. 31)" },
    ch: [31],
    passages: ["31:12-23"],
    moves: [
      { zh: "我們相信祢是神", en: "We Believe That Thou Art God", ref: "31:15",
        dzh: "聖哉，聖神，我們相信祢就是神，我們相信祢是聖的。",
        den: "Holy, holy God; we believe that thou art God, and we believe that thou art holy" },
      { zh: "我們與弟兄分別了", en: "Thou Hast Separated Us from Our Brethren", ref: "31:16",
        dzh: "聖神啊，我們相信祢使我們與弟兄分別；我們不相信他們的傳統；我們相信祢揀選了我們作祢的聖兒女。",
        den: "we believe that thou hast separated us from our brethren; and we do not believe in the tradition of our brethren" }
    ],
    traits: [
      { k: "strength", zh: "他們有統一的儀式，每個人在聖臺上重複同樣的禱告（31:21-23）", en: "They have a unified rite, each repeating the same prayer on the stand (31:21–23)" },
      { k: "weakness", zh: "禱告成為表演，並以窮人為外人（31:17-18、23）", en: "The prayer becomes performance and treats the poor as outsiders (31:17–18, 23)" }
    ],
    lesson: {
      zh: "阿爾瑪帶著傳教士到卓倫人中，發現這些離開尼腓人的人，建了一座高臺，叫作「雷米遏敦」（意思是聖臺）。每個人輪流站上去，說同一個禱告：「聖哉，聖神，我們相信祢就是神……我們相信祢使我們與弟兄分別……祢揀選了我們，我們得救，而周圍的人被揀選，要被祢的忿怒丟進地獄」（31:15-17）。然後，他們各自回家，直到下次再來，「從不再提到他們的神」（31:23）。阿爾瑪看見這一切，心裡憂愁，向神禱告（31:24-35）。這一幕，描繪了一種儀式如何失去內容，禱告如何變成自我誇耀。與路加福音 18:9-14 法利賽人與稅吏的故事，頗為相近。",
      en: "Alma takes missionaries among the Zoramites and finds these people who had left the Nephites have built a high platform called the Rameumptom. Each in turn steps up and says the same prayer: “Holy, holy God; we believe that thou art God … we believe that thou hast separated us from our brethren … thou hast elected us that we shall be saved, whilst all around us are elected to be cast by thy wrath down to hell” (31:15–17). Then they go home “never speaking of their God again” until they gather again (31:23). Alma sees it, is grieved, and prays to God (31:24–35). The scene pictures how ritual can lose its content and prayer turn to self-congratulation. It is close to the story of the Pharisee and the tax collector in Luke 18:9–14."
    },
    quote: { ref: "31:15",
      zh: "聖哉，聖神，我們相信祢就是神，我們相信祢是聖的",
      en: "Holy, holy God; we believe that thou art God, and we believe that thou art holy" },
    keyVerses: ["31:12", "31:13", "31:15", "31:16", "31:17", "31:21", "31:23"],
    intro: {
      zh: "「聖哉，聖神，我們相信祢就是神，我們相信祢是聖的。」（31:15）這段禱告與路加福音 18:11（「神啊，我感謝祢，我不像別人」）相近。卓倫人的「揀選論」（31:16-17）與書中其他地方對揀選的說法不同，也引起了與其他基督教傳統（如預定論）的對話。阿爾瑪接著到窮人那裡傳道（32 章）。",
      en: "“Holy, holy God; we believe that thou art God, and we believe that thou art holy” (31:15). The prayer is close to Luke 18:11 (“God, I thank you that I am not like other men”). The Zoramites’ “election” (31:16–17) differs from how the book speaks of election elsewhere and prompts dialogue with other Christian traditions (such as predestination). Alma then goes to the poor (ch. 32)."
    },
    tip: {
      zh: "這段禱告與路加福音 18:11 相近；卓倫人的「揀選論」與書中其他地方不同，也引起與其他基督教傳統（如預定論）的對話；阿爾瑪接著到窮人那裡傳道（32 章）。",
      en: "The prayer is close to Luke 18:11; the Zoramites’ “election” differs from the book’s own use elsewhere and prompts dialogue with other Christian traditions; Alma then goes to the poor (ch. 32)."
    },
    related: ["faith_is_a_seed", "alma_the_younger_chief_judge", "korihor_the_anti_christ", "alma_5_mighty_change"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "alma_testimony_to_helaman", book: "bom-alma", no: 14, kind: "other", type: "heaven", rarity: 5,
    zh: "阿爾瑪對兒子的見證", en: "Alma’s Testimony to His Son Helaman",
    tag: { zh: "耶穌，神的兒子，求祢憐憫我", en: "O Jesus, Thou Son of God, Have Mercy on Me" },
    role: { zh: "從最深的苦中得釋放（36 章）", en: "Deliverance from the deepest pain (ch. 36)" },
    ch: [36],
    passages: ["36:1-30"],
    moves: [
      { zh: "我被永遠的折磨煎熬", en: "Racked with Eternal Torment", ref: "36:12",
        dzh: "但是我被永遠的折磨折磨著，因為我的靈魂被撕裂到最大的程度，被我的一切罪折磨。",
        den: "I was racked with eternal torment, for my soul was harrowed up to the greatest degree and racked with all my sins." },
      { zh: "好大的喜樂與光", en: "What Joy, and What Marvelous Light", ref: "36:20",
        dzh: "啊，何等的喜樂，何等奇妙的光！我的靈魂充滿了喜樂，與先前的痛苦一樣大。",
        den: "what joy, and what marvelous light I did behold; yea, my soul was filled with joy as exceeding as was my pain!" }
    ],
    traits: [
      { k: "strength", zh: "他把自己最黑暗的時刻說給兒子聽，沒有掩飾（36:12-17）", en: "He tells his son of his darkest hour without hiding it (36:12–17)" },
      { k: "weakness", zh: "他說自己「被撕裂」「三天三夜」，痛苦非常（36:10-16）", en: "He speaks of being “racked,” three days and nights of torment (36:10–16)" }
    ],
    lesson: {
      zh: "阿爾瑪對長子希拉曼說：你還年輕，所以我要你聽我說，因為「凡信靠神的人，必在他們的試煉、困難與苦難中蒙扶持」（36:3）。他向兒子敘述自己：他曾是教會的迫害者，被天使攔住，三天三夜不能說話，靈魂被「撕裂」，被自己的罪折磨（36:10-16）。他想起父親說過耶穌基督要來，就在心裡呼求：「耶穌，神的兒子，求祢憐憫我，我在苦膽中，被永遠的死亡鎖鍊環繞」（36:18）。他一想到這句話，就不再記得他的痛苦，「何等的喜樂，何等奇妙的光！我的靈魂充滿了喜樂，與先前的痛苦一樣大」（36:19-20）。這一章的結構，是一個精心安排的交錯對稱：痛苦與喜樂、黑暗與光，彼此映照。",
      en: "Alma says to his eldest son Helaman: you are young, so listen, because “whosoever shall put their trust in God shall be supported in their trials, and their troubles, and their afflictions” (36:3). He tells his own story: once the church’s persecutor, stopped by an angel, three days and nights unable to speak, his soul “harrowed up,” tormented by his sins (36:10–16). Remembering his father’s word that Jesus Christ would come, he cries in his heart: “O Jesus, thou Son of God, have mercy on me, who am in the gall of bitterness, and am encircled about by the everlasting chains of death” (36:18). At the thought he can remember his pains no more: “what joy, and what marvelous light I did behold; yea, my soul was filled with joy as exceeding as was my pain!” (36:19–20). The chapter is a carefully arranged chiasm: pain and joy, darkness and light mirror each other."
    },
    quote: { ref: "36:18",
      zh: "耶穌，神的兒子，求祢憐憫我，我在苦膽中",
      en: "O Jesus, thou Son of God, have mercy on me, who am in the gall of bitterness" },
    keyVerses: ["36:3", "36:12", "36:13", "36:17", "36:18", "36:19", "36:20", "36:24"],
    intro: {
      zh: "「耶穌，神的兒子，求祢憐憫我，我在苦膽中。」（36:18）這是阿爾瑪對兒子希拉曼說的，也是他對自己悔改的重述（摩賽亞書 27 章是第三人稱）。學者指出這一章是一個「交錯對稱」（chiasmus）結構（約翰·威爾治 John W. Welch 等人的研究），教內外的學者對這種結構是否為刻意的設計，看法不同。",
      en: "“O Jesus, thou Son of God, have mercy on me, who am in the gall of bitterness” (36:18). This is Alma’s retelling of his own conversion to his son (Mosiah 27 is third person). Scholars (such as John W. Welch) point out the chapter has a chiastic structure; whether it is deliberate design scholars inside and outside the tradition see differently."
    },
    tip: {
      zh: "這是阿爾瑪對自己悔改的第一人稱重述（摩賽亞書 27 章是第三人稱）；學者指出這一章是交錯對稱結構，教內外學者對它是否為刻意設計，看法不同。",
      en: "This is Alma’s first-person retelling of his conversion (Mosiah 27 is third person); scholars point out the chapter is chiastic, and whether deliberate they see differently."
    },
    related: ["alma_the_younger_chief_judge", "small_and_simple_things", "alma_5_mighty_change", "corianton_and_the_plan_of_mercy"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "small_and_simple_things", book: "bom-alma", no: 15, kind: "other", type: "wisdom", rarity: 4,
    zh: "藉著微小簡單的事", en: "By Small and Simple Things",
    tag: { zh: "在你一切所做的事上求問主", en: "Counsel with the Lord in All Thy Doings" },
    role: { zh: "阿爾瑪對希拉曼的託付（37 章）", en: "Alma’s charge to Helaman (ch. 37)" },
    ch: [37],
    passages: ["37:1-47"],
    moves: [
      { zh: "藉著微小簡單的事", en: "By Small and Simple Things", ref: "37:6",
        dzh: "你們或許以為這是愚昧；但我告訴你們，藉著微小簡單的事，大事得以成就；小方法常常使智慧人困惑。",
        den: "by small and simple things are great things brought to pass; and small means in many instances doth confound the wise." },
      { zh: "凡事求問主", en: "Counsel with the Lord in All Thy Doings", ref: "37:37",
        dzh: "你一切所做的事，要求問主，祂必為你的益處指引你；你晚上躺下時，也要朝向主躺下。",
        den: "Counsel with the Lord in all thy doings, and he will direct thee for good; yea, when thou liest down at night lie down unto the Lord" }
    ],
    traits: [
      { k: "strength", zh: "把「保管紀錄」這種看似平凡的工作，說成會影響千萬人的事（37:6-8）", en: "Describes the plain work of keeping records as shaping thousands (37:6–8)" },
      { k: "weakness", zh: "「小方法」常被輕看，連智慧人也「困惑」（37:6）", en: "“Small means” are easily despised, confounding even the wise (37:6)" }
    ],
    lesson: {
      zh: "阿爾瑪把頁片與紀錄交給希拉曼，吩咐他好好保存。他說：「你們或許以為這是愚昧；但我告訴你們，藉著微小簡單的事，大事得以成就；小方法常常使智慧人困惑」（37:6）。這些「小事」，是一本本頁片、一個保管的人，它們卻「擴大了神的記憶」，使成千上萬人得到悔改的機會（37:8-10）。他也提到利阿賀拿：它「因著他們的信心與勤勉」而運作（37:40）；人若不專心，它就停止。他最後的勸勉是：「你一切所做的事，要求問主，祂必為你的益處指引你」（37:37）。這是一個關於日常、細微、持續的事如何累積成大事的教導。",
      en: "Alma hands Helaman the plates and records and tells him to keep them. He says: “Now ye may suppose that this is foolishness in me; but behold I say unto you, that by small and simple things are great things brought to pass; and small means in many instances doth confound the wise” (37:6). These “small things” are plates and a keeper, yet they “enlarge the memory of this people” and give thousands a chance to repent (37:8–10). He also speaks of the Liahona, which worked “according to the faith and diligence” and stopped when they were careless (37:40). His last counsel: “Counsel with the Lord in all thy doings, and he will direct thee for good” (37:37). It is teaching on how everyday, small, steady things accumulate into great ones."
    },
    quote: { ref: "37:6",
      zh: "藉著微小簡單的事，大事得以成就；小方法常常使智慧人困惑",
      en: "by small and simple things are great things brought to pass; and small means in many instances doth confound the wise" },
    keyVerses: ["37:1", "37:6", "37:7", "37:8", "37:35", "37:37", "37:38", "37:40", "37:41"],
    intro: {
      zh: "「藉著微小簡單的事，大事得以成就。」（37:6）這句話與尼腓一書 16:29（「藉著小事，主能成就大事」）相近。37:21-31 提到雅列人的二十四片與「秘密的事」，要保存但暫時不公開；37:38 提到利阿賀拿。37:37 的「晚上躺下時，也要朝向主躺下」是書中最著名的日常靈修的勸勉之一。",
      en: "“By small and simple things are great things brought to pass” (37:6). The line is close to 1 Nephi 16:29 (“by small means the Lord can bring about great things”). 37:21–31 mentions the Jaredite twenty-four plates and “secret things” to be kept but not yet revealed; 37:38 mentions the Liahona. “When thou liest down at night lie down unto the Lord” (37:37) is one of the book’s best-known counsels for daily devotion."
    },
    tip: {
      zh: "這句話與尼腓一書 16:29 相近；37:21-31 提到雅列人的二十四片；37:37 的「晚上躺下時，也要朝向主躺下」是書中最著名的日常靈修的勸勉之一。",
      en: "The line is close to 1 Nephi 16:29; 37:21–31 mentions the Jaredite plates; “lie down unto the Lord” (37:37) is among the book’s best-known counsels for daily devotion."
    },
    related: ["alma_testimony_to_helaman", "faith_is_a_seed", "alma_the_younger_chief_judge", "alma_departs_and_blesses_helaman"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "corianton_and_the_plan_of_mercy", book: "bom-alma", no: 16, kind: "person", type: "love", rarity: 3,
    zh: "柯林安頓與憐憫的計畫", en: "Corianton and the Plan of Mercy",
    tag: { zh: "邪惡從來不是快樂", en: "Wickedness Never Was Happiness" },
    role: { zh: "阿爾瑪對兒子的最後教導（39–42 章）", en: "Alma’s last counsel to a son (chs. 39–42)" },
    ch: [39, 40, 41, 42],
    passages: ["39:1-19", "40:1-26", "41:1-15", "42:1-31"],
    moves: [
      { zh: "你離開了傳道工作", en: "Thou Didst Forsake the Ministry", ref: "39:3",
        dzh: "你做了使我痛心的事：你離開了傳道的工作，往拉曼人邊界的沙龍地去，追隨妓女伊賽貝兒。",
        den: "thou didst forsake the ministry, and did go over into the land of Siron, among the borders of the Lamanites, after the harlot Isabel" },
      { zh: "只讓你的罪困擾你", en: "Let Your Sins Trouble You", ref: "42:29",
        dzh: "我的兒子，我願你不再為這些事困擾；只讓你的罪困擾你，使你因悔改而謙卑。",
        den: "let these things trouble you no more, and only let your sins trouble you, with that trouble which shall bring you down unto repentance" }
    ],
    traits: [
      { k: "strength", zh: "他的父親沒有放棄他，用三章的篇幅回答他的疑問（40–42 章）", en: "His father does not give up and spends three chapters answering his questions (chs. 40–42)" },
      { k: "weakness", zh: "他放下傳道的使命，與妓女同行，使卓倫人拒絕了神的話（39:3-4）", en: "He left his mission and went after a harlot, causing the Zoramites to reject God’s word (39:3–4)" }
    ],
    lesson: {
      zh: "柯林安頓是阿爾瑪的小兒子，在卓倫人中傳道時，他離開了崗位，與妓女伊賽貝兒在一起，使卓倫人藉口輕看神的話（39:3-4）。阿爾瑪對他說話毫不留情：這是一個「可憎的」事，僅次於殺人與否認聖靈（39:5）；但接著，阿爾瑪沒有把他一筆勾消，而是用三章，回答他心裡的疑問：復活是甚麼（40 章）？「回復」是不是說惡人最後也會快樂？「不要以為，因為說到回復，你就會從罪被回復到快樂。我告訴你們，邪惡從來不是快樂」（41:10）。第 42 章解釋「憐憫的計畫」：因為有贖罪，公義與憐憫能夠同時成立（42:15）。最後他說：「我的兒子，願你不再為這些事困擾；只讓你的罪困擾你，使你因悔改而謙卑」（42:29）。",
      en: "Corianton is Alma’s youngest son who, while preaching among the Zoramites, left his post and went with a harlot, Isabel, giving the Zoramites an excuse to despise God’s word (39:3–4). Alma speaks to him without sparing: it is an “abomination,” next to murder and denying the Holy Ghost (39:5); but then he does not write his son off, spending three chapters answering his questions: what is the resurrection (ch. 40)? Does “restoration” mean the wicked will be happy at last? “Do not suppose, because it has been spoken concerning restoration, that ye shall be restored from sin to happiness. Behold, I say unto you, wickedness never was happiness” (41:10). Ch. 42 explains “the plan of mercy”: because of the atonement, justice and mercy can both be satisfied (42:15). He ends: “let these things trouble you no more, and only let your sins trouble you, with that trouble which shall bring you down unto repentance” (42:29)."
    },
    quote: { ref: "41:10",
      zh: "邪惡從來不是快樂",
      en: "wickedness never was happiness" },
    keyVerses: ["39:3", "39:9", "40:11", "40:23", "41:10", "42:15", "42:29", "42:30"],
    intro: {
      zh: "「邪惡從來不是快樂。」（41:10）阿爾瑪書 39–42 章是一個父親對兒子的長信，結構有條理，常被當作書中教義最集中的一段。第 40 章對「復活」與「靈魂在世間與復活之間的狀態」的說明，是末世聖徒教會「靈魂的世界」教義的基礎之一，與其他基督教傳統有部分相同、部分不同。",
      en: "“Wickedness never was happiness” (41:10). Alma 39–42 is a father’s long letter to his son, orderly in structure and often treated as the book’s most concentrated doctrinal section. Ch. 40’s account of the resurrection and the state of souls between death and resurrection is one foundation of Latter-day Saint teaching on the spirit world, partly the same as and partly different from other Christian traditions."
    },
    tip: {
      zh: "第 40 章對「復活」與「靈魂在死亡與復活之間的狀態」的說明，是末世聖徒教會教義的基礎之一，與其他基督教傳統有部分相同、部分不同。",
      en: "Ch. 40’s account of the resurrection and the state of souls between death and resurrection is one foundation of Latter-day Saint teaching, partly the same as and partly different from other Christian traditions."
    },
    related: ["alma_testimony_to_helaman", "small_and_simple_things", "alma_the_younger_chief_judge", "zoramites_and_rameumptom"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "title_of_liberty", book: "bom-alma", no: 17, kind: "other", type: "power", rarity: 5,
    zh: "自由旗幟", en: "The Title of Liberty",
    tag: { zh: "為了紀念我們的神、我們的宗教、自由與和平", en: "In Memory of Our God, Our Religion, and Freedom, and Our Peace" },
    role: { zh: "摩羅乃撕下他的外衣（46 章）", en: "Moroni tears his coat (ch. 46)" },
    ch: [46],
    passages: ["46:11-28"],
    moves: [
      { zh: "寫在外衣上的字", en: "He Wrote upon It", ref: "46:12",
        dzh: "他撕下外衣，取一塊寫上：為了紀念我們的神、我們的宗教、自由與和平、我們的妻子與兒女，把它綁在竿子的一端。",
        den: "In memory of our God, our religion, and freedom, and our peace, our wives, and our children" },
      { zh: "他稱它為自由旗幟", en: "He Called It the Title of Liberty", ref: "46:13",
        dzh: "他穿上頭盔、護胸甲和盾牌，拿起竿子，竿頭是他撕破的外衣，他稱它為自由旗幟，就向地上俯伏，懇切禱告。",
        den: "he took the pole, which had on the end thereof his rent coat, (and he called it the title of liberty) and he bowed himself to the earth" }
    ],
    traits: [
      { k: "strength", zh: "他用一件破衣服與一句話，使人民團結起來（46:19-21）", en: "With a torn coat and a few words he gathers the people (46:19–21)" },
      { k: "weakness", zh: "「自由」的理念與戰爭的暴力緊緊相連（46:22-35）", en: "The idea of “liberty” is bound closely with the violence of war (46:22–35)" }
    ],
    lesson: {
      zh: "亞瑪利凱想當王，許多人跟隨他。摩羅乃隊長憤怒，撕下外衣，在上面寫「為了紀念我們的神、我們的宗教、自由與和平、我們的妻子與兒女」，把它綁在竿子上，稱為「自由旗幟」（46:12-13）。他穿上盔甲，伏在地上禱告，求神賜福給尼腓人，然後走進人群，高舉那塊破布，大聲呼喊，召集人民（46:13-19）。人民紛紛跑來，撕下自己的外衣，立約要保衛自己的權利與宗教（46:21-22）。這一幕有很強的畫面感，成為摩爾門經中最有名的旗幟。需要提醒：這是書中的一個防衛的故事，常被引用為愛國或公民責任的象徵，但不能當作對任何現實國家的背書；摩羅乃自己的故事，也包括書中對戰爭代價的討論。",
      en: "Amalickiah wants to be king and many follow him. Captain Moroni, angry, tears his coat and writes on it “In memory of our God, our religion, and freedom, and our peace, our wives, and our children,” and fastens it to a pole, calling it “the title of liberty” (46:12–13). He puts on his armor, bows to the earth in prayer asking God to bless the Nephites, then goes among the people waving the torn cloth and crying out to rally them (46:13–19). The people run to him, tear their own garments and covenant to defend their rights and religion (46:21–22). The scene is highly visual and is the book’s best-known banner. A caution: it is a story of defense in the book, often cited as a symbol of patriotism or civic duty, but it cannot be taken as endorsing any real-world nation; Moroni’s own story also includes the book’s discussion of the cost of war."
    },
    quote: { ref: "46:12",
      zh: "為了紀念我們的神、我們的宗教、自由與和平、我們的妻子與兒女",
      en: "In memory of our God, our religion, and freedom, and our peace, our wives, and our children" },
    keyVerses: ["46:12", "46:13", "46:19", "46:20", "46:21", "46:22"],
    intro: {
      zh: "「為了紀念我們的神、我們的宗教、自由與和平、我們的妻子與兒女。」（46:12）撕破外衣的象徵，與聖經中的撕衣（創世記 37:34；約書亞記 7:6）有關，也與約瑟的衣服（46:23-27 提到約瑟衣服的一片）相連。這面旗幟後來被用於末世聖徒教會的許多藝術與教育場合。",
      en: "“In memory of our God, our religion, and freedom, and our peace, our wives, and our children” (46:12). The torn-coat image relates to the Bible’s rending of garments (Genesis 37:34; Joshua 7:6) and to Joseph’s coat (46:23–27 mentions a piece of Joseph’s garment). The banner has been used in much Latter-day Saint art and education."
    },
    tip: {
      zh: "撕破外衣的象徵與聖經中的撕衣有關，也與約瑟的衣服相連（46:23-27）；這面旗幟常被引用為愛國或公民責任的象徵，但不能當作對任何現實國家的背書。",
      en: "The torn-coat image relates to the Bible’s rending of garments and to Joseph’s coat (46:23–27); the banner is often cited as a symbol of patriotism or civic duty but cannot be taken as endorsing any real-world nation."
    },
    related: ["captain_moroni", "stripling_warriors", "pahoran_forgives_moroni", "anti_nephi_lehies"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "captain_moroni", book: "bom-alma", no: 18, kind: "person", type: "power", rarity: 5,
    zh: "摩羅乃隊長", en: "Captain Moroni",
    tag: { zh: "若人人都像摩羅乃", en: "If All Men Had Been Like unto Moroni" },
    role: { zh: "尼腓人的軍隊統帥（43–62 章）", en: "The Nephite commander-in-chief (chs. 43–62)" },
    ch: [43, 46, 48, 51, 60],
    passages: ["46:11-28", "48:11-19", "60:1-36"],
    moves: [
      { zh: "強大、完全明理的人", en: "A Strong and Mighty Man", ref: "48:11",
        dzh: "摩羅乃是個強大的人，有完全的明理；不喜歡流血，他的靈魂以國家與弟兄的自由而喜樂。",
        den: "Moroni was a strong and a mighty man; he was a man of a perfect understanding; yea, a man that did not delight in bloodshed" },
      { zh: "心因感恩而漲滿", en: "A Heart That Did Swell with Thanksgiving", ref: "48:12",
        dzh: "他的心因著對神的感恩而漲滿，為神賜給他人民的許多恩典與福氣；他為人民的福祉與安全極其勞苦。",
        den: "a man whose heart did swell with thanksgiving to his God, for the many privileges and blessings which he bestowed upon his people" }
    ],
    traits: [
      { k: "strength", zh: "領導力、組織力、信仰，三者兼備（48:11-13）", en: "Leadership, organization and faith together (48:11–13)" },
      { k: "weakness", zh: "他的嚴厲信對派賀藍的誤解，顯示他的急躁（60 章）", en: "His harsh letter to Pahoran shows his impatience and a misjudgment (ch. 60)" }
    ],
    lesson: {
      zh: "摩羅乃隊長在 25 歲被任命為尼腓人的統帥（43:17），他是個戰略家，也是個信仰深厚的人。書中對他的描寫很罕見地長：「他是個強大、有完全明理的人；他不喜歡流血；他的靈魂以國家與弟兄脫離奴役為樂；他的心因感恩而漲滿；他是堅信基督的人，並曾立誓要保衛他的人民、他的權利、他的國家與他的宗教，甚至流血」（48:11-13）。作者甚至說：「若人人都像摩羅乃，地獄的權勢將永遠動搖」（48:17）。但書中也寫了他的瑕疵：他給派賀藍寫過一封很嚴厲的信，指責他怠忽職守（60 章），後來才知道誤會了他（61 章）。這是一位被當作榜樣、也被誠實寫出缺點的人。",
      en: "Captain Moroni was appointed commander-in-chief of the Nephite armies at twenty-five (43:17), a strategist and a man of deep faith. The book describes him at unusual length: “a strong and a mighty man; … a man of a perfect understanding; yea, a man that did not delight in bloodshed; … whose soul did joy in the liberty and the freedom of his country, and his brethren from bondage and slavery; … whose heart did swell with thanksgiving to his God; … a man who was firm in the faith of Christ, and he had sworn with an oath to defend his people, his rights, and his country, and his religion, even to the loss of his blood” (48:11–13). The author even says, “if all men had been, and were, and ever would be, like unto Moroni, … the very powers of hell would have been shaken forever” (48:17). But the book also records his flaw: a very harsh letter to Pahoran accusing him of neglect (ch. 60), later found to be a misjudgment (ch. 61). He is held up as an example and also honestly shown with his faults."
    },
    quote: { ref: "48:17",
      zh: "若人人都像摩羅乃，地獄的權勢將永遠動搖",
      en: "if all men had been, and were, and ever would be, like unto Moroni, behold, the very powers of hell would have been shaken" },
    keyVerses: ["43:17", "46:12", "48:11", "48:12", "48:13", "48:17", "60:23", "61:9"],
    intro: {
      zh: "「若人人都像摩羅乃，地獄的權勢將永遠動搖。」（48:17）這個摩羅乃隊長，與書的最後一位記錄者、摩爾門的兒子摩羅乃，是兩個不同的人（同名）。書中對戰爭的敘述，需要放在整本書對暴力的多種看法中讀（見安太尼腓李海人）。",
      en: "“If all men had been, and were, and ever would be, like unto Moroni, behold, the very powers of hell would have been shaken” (48:17). This Captain Moroni is a different man from the book’s last record-keeper, Mormon’s son Moroni (same name). The book’s war narratives need to be read within its several views of violence (see the Anti-Nephi-Lehies)."
    },
    tip: {
      zh: "這個摩羅乃隊長與書的最後一位記錄者摩羅乃是兩個不同的人；書中對戰爭的敘述，需要放在整本書對暴力的多種看法中讀。",
      en: "This Captain Moroni is a different man from the book’s last record-keeper Moroni; the war narratives need to be read within the book’s several views of violence."
    },
    related: ["title_of_liberty", "stripling_warriors", "pahoran_forgives_moroni", "anti_nephi_lehies"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "stripling_warriors", book: "bom-alma", no: 19, kind: "other", type: "faith", rarity: 5,
    zh: "兩千青年", en: "The Two Thousand Stripling Warriors",
    tag: { zh: "他們的母親教導他們：不疑惑，神就會拯救", en: "Taught by Their Mothers That If They Did Not Doubt, God Would Deliver Them" },
    role: { zh: "艾蒙人的兒子們（53；56–58 章）", en: "The sons of the people of Ammon (chs. 53; 56–58)" },
    ch: [53, 56, 57, 58],
    passages: ["53:16-22", "56:41-56", "57:19-27", "58:39-41"],
    moves: [
      { zh: "母親教他們不要疑惑", en: "Taught by Their Mothers", ref: "56:47",
        dzh: "他們從未打過仗，卻不怕死；他們想著祖先的自由，比想自己的性命還多；他們的母親教過他們：只要不疑惑，神就會拯救。",
        den: "they had been taught by their mothers, that if they did not doubt, God would deliver them" },
      { zh: "我們不疑惑我們的母親知道", en: "We Do Not Doubt Our Mothers Knew It", ref: "56:48",
        dzh: "他們向我複述母親的話，說：我們不疑惑我們的母親知道這事。",
        den: "they rehearsed unto me the words of their mothers, saying: We do not doubt our mothers knew it." }
    ],
    traits: [
      { k: "strength", zh: "「在凡事上都是忠實的人」，也有力氣與勇氣（53:20-21）", en: "“True at all times in whatsoever thing they were entrusted,” with strength and courage (53:20–21)" },
      { k: "weakness", zh: "他們是未經戰事的青年，被送到前線（56:46-47）", en: "They are young men who never fought, sent to the front (56:46–47)" }
    ],
    lesson: {
      zh: "艾蒙人（安太尼腓李海人）曾發誓不再拿武器；但他們的兒子們還沒有立過這個誓，就自願上前線，在希拉曼的帶領下，共兩千人（53:16-19）。書中說：「他們都是年輕人，非常勇敢，有力氣，有活力；但不僅如此，他們是在凡事上都忠實的人」（53:20）。「他們從未打過仗，卻不怕死……他們的母親教導過他們，只要不疑惑，神就會拯救他們」（56:47）。他們向希拉曼說：「我們不疑惑我們的母親知道」（56:48）。戰後，兩千人沒有一個死去（56:56），雖然很多人受了傷（57:25）。這個故事讚揚了母親的教導，也留給讀者一個難題：送年輕人上戰場是否正當？書中的論調是正面的，但本站提醒讀者可以自己思考。",
      en: "The people of Ammon (Anti-Nephi-Lehies) had sworn never to take up arms again; their sons, who had not sworn the oath, volunteered for the front under Helaman, two thousand in all (53:16–19). The book says: “they were all young men, and they were exceedingly valiant for courage, and also for strength and activity; but behold, this was not all—they were men who were true at all times in whatsoever thing they were entrusted” (53:20). “They never had fought, yet they did not fear death; … they had been taught by their mothers, that if they did not doubt, God would deliver them” (56:47). They tell Helaman, “We do not doubt our mothers knew it” (56:48). After the battle not one of the two thousand had died (56:56), though many were wounded (57:25). The story honors mothers’ teaching and also leaves a hard question: is sending young men to war justified? The book’s tone is favorable, but this site reminds readers they can think for themselves."
    },
    quote: { ref: "56:47",
      zh: "他們的母親教導過他們，只要不疑惑，神就會拯救他們",
      en: "they had been taught by their mothers, that if they did not doubt, God would deliver them" },
    keyVerses: ["53:16", "53:20", "53:21", "56:47", "56:48", "56:56", "57:21", "57:25"],
    intro: {
      zh: "「他們的母親教導過他們，只要不疑惑，神就會拯救他們。」（56:47）兩千青年的故事，是摩爾門經中最著名的故事之一，常被信徒用來說明母親與信仰的傳承。希拉曼說，他們「在凡事上都忠實」（53:21）；他們戰後又增加了六十人（57:6）。書中這一段的敘述，是希拉曼寫給摩羅乃的信（56–58 章）。",
      en: "“They had been taught by their mothers, that if they did not doubt, God would deliver them” (56:47). The two thousand’s story is one of the best-known in the Book of Mormon, often used by believers for mothers and the handing on of faith. Helaman says they were “true at all times” (53:21); sixty more joined them (57:6). The passage is from Helaman’s letter to Moroni (chs. 56–58)."
    },
    tip: {
      zh: "兩千青年的故事常被信徒用來說明母親與信仰的傳承；書中這一段的敘述，是希拉曼寫給摩羅乃的信（56–58 章）。",
      en: "The two thousand’s story is often used for mothers and the handing on of faith; the passage is from Helaman’s letter to Moroni (chs. 56–58)."
    },
    related: ["anti_nephi_lehies", "captain_moroni", "title_of_liberty", "pahoran_forgives_moroni"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "pahoran_forgives_moroni", book: "bom-alma", no: 20, kind: "person", type: "love", rarity: 3,
    zh: "派賀藍", en: "Pahoran",
    tag: { zh: "我並不生氣，反而為你的偉大胸懷歡喜", en: "I Am Not Angry, but Do Rejoice in the Greatness of Your Heart" },
    role: { zh: "首席審判官，收到嚴厲的信（60–61 章）", en: "The chief judge who received a harsh letter (chs. 60–61)" },
    ch: [60, 61],
    passages: ["60:1-36", "61:1-21"],
    moves: [
      { zh: "你以為神會看你無罪嗎？", en: "Do Ye Suppose That God Will Look upon You as Guiltless?", ref: "60:23",
        dzh: "你們以為，你們坐著不動、看著這些事發生，神還會看你們為無罪嗎？",
        den: "Do ye suppose that God will look upon you as guiltless while ye sit still and behold these things?" },
      { zh: "我並不生氣", en: "I Am Not Angry", ref: "61:9",
        dzh: "你在信裡責備了我，但那沒有關係；我不生氣，反而為你的偉大胸懷歡喜。",
        den: "in your epistle you have censured me, but it mattereth not; I am not angry, but do rejoice in the greatness of your heart." }
    ],
    traits: [
      { k: "strength", zh: "被誤會、被指責，卻回應以寬容與清楚的事實（61:9-21）", en: "Misjudged and accused, he answers with generosity and plain facts (61:9–21)" },
      { k: "weakness", zh: "他自己也被叛軍趕出首都，無法支援前線（61:3-5）", en: "He too was driven out of the capital by rebels and could not support the front (61:3–5)" }
    ],
    lesson: {
      zh: "摩羅乃在前線缺糧缺兵，多次向首席審判官派賀藍求援，都得不到回應，就寫了一封非常嚴厲的信：「你們以為，你們坐著不動、看著這些事發生，神還會看你們為無罪嗎？」（60:23），甚至威脅要帶兵回去對付政府（60:30-31）。派賀藍的回信，卻出乎意料：他說，他沒有怠忽職守，而是叛亂者已把他趕出首都，他自己也在困境中。對於信中的指責，他說：「那沒有關係；我不生氣，反而為你的偉大胸懷歡喜」（61:9）。他說他也不是為了權力，只想保住審判官的位子，以保衛人民的權利與自由（61:9）。這是一段很少見的、關於「被錯誤指責時如何回應」的記載。",
      en: "At the front, short of food and men, Moroni has appealed repeatedly to chief judge Pahoran without response and writes a very harsh letter: “Do ye suppose that God will look upon you as guiltless while ye sit still and behold these things?” (60:23), even threatening to bring his army against the government (60:30–31). Pahoran’s reply is unexpected: he says he has not been negligent but rebels have driven him from the capital and he is himself in distress. About the accusations he says, “it mattereth not; I am not angry, but do rejoice in the greatness of your heart” (61:9). He says he does not seek power but only to keep his judgment-seat so as to preserve his people’s rights and liberty (61:9). It is a rare record of how to respond when wrongly accused."
    },
    quote: { ref: "61:9",
      zh: "你在信裡責備了我，但那沒有關係；我不生氣，反而為你的偉大胸懷歡喜",
      en: "in your epistle you have censured me, but it mattereth not; I am not angry, but do rejoice in the greatness of your heart" },
    keyVerses: ["60:23", "60:24", "61:3", "61:9", "61:15", "61:21"],
    intro: {
      zh: "「我並不生氣，反而為你的偉大胸懷歡喜。」（61:9）派賀藍的名字在書中也出現在 50:40，他是老派賀藍（希拉曼書的首席審判官）的父親。這一段敘述，是整場戰爭故事中少見的、兩位領袖之間關於誤會與和解的對話。",
      en: "“I am not angry, but do rejoice in the greatness of your heart” (61:9). Pahoran is also named in 50:40 and is the father of the later Pahoran, chief judge in Helaman. The passage is a rare conversation about misunderstanding and reconciliation between two leaders in the war narrative."
    },
    tip: {
      zh: "派賀藍是後來希拉曼書首席審判官（老派賀藍）的父親；這一段是戰爭故事中少見的、兩位領袖之間關於誤會與和解的對話。",
      en: "Pahoran is the father of the later chief judge Pahoran in Helaman; the passage is a rare conversation about misunderstanding and reconciliation between two leaders."
    },
    related: ["captain_moroni", "title_of_liberty", "stripling_warriors", "alma_departs_and_blesses_helaman"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "alma_departs_and_blesses_helaman", book: "bom-alma", no: 21, kind: "other", type: "heaven", rarity: 3,
    zh: "阿爾瑪離去", en: "Alma Departs",
    tag: { zh: "他被聖靈接走，如同摩西", en: "Taken Up by the Spirit, Even as Moses" },
    role: { zh: "阿爾瑪對希拉曼的祝福與離開（45 章）", en: "Alma blesses Helaman and departs (ch. 45)" },
    ch: [45],
    passages: ["45:15-24"],
    moves: [
      { zh: "他祝福希拉曼", en: "He Blessed Him", ref: "45:15",
        dzh: "阿爾瑪對希拉曼說完這些話之後，就祝福他，也祝福他其他的兒子；他又為義人的緣故，祝福這片地。",
        den: "after Alma had said these things to Helaman, he blessed him, and also his other sons; and he also blessed the earth for the righteous’ sake." },
      { zh: "如同摩西", en: "Even as Moses", ref: "45:19",
        dzh: "我們知道他是義人；教會中傳開了這個說法：他被聖靈接走，或被主親手埋葬，就像摩西一樣。",
        den: "he was taken up by the Spirit, or buried by the hand of the Lord, even as Moses" }
    ],
    traits: [
      { k: "strength", zh: "他為人民與土地祝福，然後安靜離去（45:15-18）", en: "He blesses the people and the land, then departs quietly (45:15–18)" },
      { k: "weakness", zh: "他的去向，書中說是「我們所不知道的」，只有傳說（45:19）", en: "His destination the book says “we know not”; there is only a saying (45:19)" }
    ],
    lesson: {
      zh: "阿爾瑪老了，把一切交給兒子希拉曼，為他和其他兒子們祝福，也為這片地、為義人的緣故祝福（45:15）。他預言了尼腓人在四百年後的結局（45:10-14）。然後，他「離開了尼腓人，往米勒克地去，沒有人再聽到他的消息」（45:18）。經文說：「我們知道他是義人；教會中傳開了這個說法：他被聖靈接走，或被主親手埋葬，就像摩西一樣」（45:19）。書中的作者坦白說：這只是「傳說」，經上說主接走了摩西，我們「猜想」他也這樣（45:19）。這是一個謙卑的結局：一位偉大的人物，最後沒有定論，只留下一個謎，與一個名字。",
      en: "Aged Alma entrusts everything to his son Helaman, blesses him and his other sons and also the land “for the righteous’ sake” (45:15). He prophesies the Nephites’ end four hundred years on (45:10–14). Then “he departed out of the land of Zarahemla, as if to go into the land of Melek; and he was never heard of more” (45:18). The text says: “this we know, that he was a righteous man; and the saying went abroad in the church that he was taken up by the Spirit, or buried by the hand of the Lord, even as Moses” (45:19). The writer frankly says it is only “a saying”: the scriptures say the Lord took Moses unto himself and “we suppose” he did so for Alma (45:19). It is a humble ending: a great figure ends without certainty, leaving only a mystery and a name."
    },
    quote: { ref: "45:19",
      zh: "他被聖靈接走，或被主親手埋葬，就像摩西一樣",
      en: "he was taken up by the Spirit, or buried by the hand of the Lord, even as Moses" },
    keyVerses: ["45:10", "45:14", "45:15", "45:18", "45:19"],
    intro: {
      zh: "「他被聖靈接走，或被主親手埋葬，就像摩西一樣。」（45:19）申命記 34:5-6 記載摩西死在摩押地，「耶和華將他埋葬在摩押地」；耶和華親手埋葬，是聖經中的說法。以諾（創世記 5:24）與以利亞（列王紀下 2 章）也是被接走的人。45:10-14 阿爾瑪的預言，是書中對尼腓人最終結局的一個重要預告（後來見摩爾門書）。",
      en: "“He was taken up by the Spirit, or buried by the hand of the Lord, even as Moses” (45:19). Deuteronomy 34:5–6 records that Moses died in Moab and the LORD buried him; Enoch (Genesis 5:24) and Elijah (2 Kings 2) were also taken. Alma’s prophecy in 45:10–14 is an important foretelling of the Nephites’ final end (seen later in Mormon)."
    },
    tip: {
      zh: "申命記 34:5-6 記載耶和華親手埋葬摩西；以諾與以利亞也是被接走的人；45:10-14 的預言是書中對尼腓人最終結局的重要預告。",
      en: "Deuteronomy 34:5–6 records the LORD burying Moses; Enoch and Elijah were also taken; the prophecy of 45:10–14 foretells the Nephites’ final end."
    },
    related: ["small_and_simple_things", "alma_the_younger_chief_judge", "pahoran_forgives_moroni", "alma_testimony_to_helaman"]
  }

);
