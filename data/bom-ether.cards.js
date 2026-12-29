// 摩爾門經人物卡 · 以帖書 (Ether) — book info + cards.
// Verse text comes from data/bom-ether.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// where the site knows it; less familiar names are rendered by sound with the English in parentheses.
// Flagged rather than decided: the brother of Jared's vision of the Lord's finger; the secret combinations; and the
// destruction of a whole people (kept brief and without gore).

window.BOOKS.push({
  id: "bom-ether",
  zh: "以帖書", en: "Ether", abbr: { zh: "帖", en: "Eth" },
  order: 80, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Ether",
  enOnly: true, official: "ether",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 15,
  fan: ["the_veil_taken_away", "weak_things_made_strong", "ether_in_the_cavity_of_a_rock"],
  summary: {
    zh: "以帖書是摩羅乃節錄的雅列人歷史，故事追溯到巴別塔時期。雅列的哥哥向主禱告，使語言不被混亂，建造舟船渡海；他帶十六顆石頭求主觸摸照亮船艙，看見主的手指，後來看見主。到了應許地，王國代代相傳，秘密結社與貪權使民族一再墮落。先知以帖在石洞中寫下記錄；最後柯林德茂與施斯決戰，全民滅亡。全書穿插摩羅乃關於信心與軟弱的反思。",
    en: "Ether is Moroni’s abridgment of the Jaredites, going back to the time of the tower of Babel. The brother of Jared prays that their language not be confounded; they build barges and cross the sea, he asks the Lord to touch sixteen stones to light them, sees the Lord’s finger and then the Lord himself. In the promised land kingdoms pass down; secret plots and hunger for power corrupt them again and again. The prophet Ether writes from a rock cavity, and in the end Coriantumr and Shiz destroy the people. Moroni’s reflections on faith and weakness run through it."
  },
  outline: [
    { zh: "雅列人世系與禱告", en: "Lineage and prayer" },
    { zh: "建舟渡海", en: "Building barges" },
    { zh: "發光的石頭與帷幔", en: "Shining stones and the veil" },
    { zh: "封印的話", en: "A sealed account" },
    { zh: "三位見證人", en: "The witnesses" },
    { zh: "渡海與建國", en: "Crossing and settling" },
    { zh: "俄利哈到舒勒", en: "Orihah to Shule" },
    { zh: "雅列之女的密謀", en: "The daughter’s plot" },
    { zh: "亞基士與饑荒", en: "Akish and famine" },
    { zh: "歷代諸王", en: "The line of kings" },
    { zh: "先知被拒", en: "Prophets rejected" },
    { zh: "信心的教導", en: "On faith" },
    { zh: "以帖的異象與勸告", en: "Ether’s visions and counsel" },
    { zh: "戰火不息", en: "War without end" },
    { zh: "最後一戰", en: "The last battle" }
  ],
  notes: {
    zh: "小提示：以帖書在全摩爾門經中時代最早，卻排得很後。第 12 章是摩羅乃關於信心、希望和軟弱的著名教導。第 14–15 章是戰爭末章，本站不渲染暴力。本站照書中敘述介紹，不評定其歷史性。",
    en: "Good to know: Ether is the oldest story in the Book of Mormon though placed late. Chapter 12 is Moroni’s well-known teaching on faith, hope and weakness. Chapters 14–15 end in war; this site does not dwell on violence. It tells the story as the book does and does not judge its history."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "brother_of_jared_prays", book: "bom-ether", no: 1, kind: "person", type: "love", rarity: 3,
    zh: "雅列與他哥哥", en: "Jared and His Brother",
    tag: { zh: "求主不混亂語言", en: "Cry unto the Lord" },
    role: { zh: "帶領一族離開巴別的兄弟（1 章）", en: "Brothers who lead their families away (ch. 1)" },
    ch: [1],
    passages: ["1:33-43"],
    moves: [
      { zh: "為家人代求", en: "Cry for Us", ref: "1:35",
        dzh: "雅列的哥哥向主呼求，主憐憫雅列，沒有混亂他的語言。",
        den: "the brother of Jared did cry unto the Lord, and the Lord had compassion upon Jared" },
      { zh: "也為朋友求", en: "For Friends Too", ref: "1:37",
        dzh: "他又為朋友和他們的家人呼求。",
        den: "the Lord had compassion upon their friends and their families also" }
    ],
    traits: [
      { k: "strength", zh: "身材高大又蒙主喜悅", en: "Mighty and favored of the Lord" },
      { k: "identity", zh: "巴別塔時代的故事", en: "A story from the time of Babel" }
    ],
    lesson: {
      zh: "雅列叫哥哥為語言呼求，哥哥再三禱告，不只為自己，也為朋友。求了一次還可以再求，且可以為別人求。",
      en: "Jared asks his brother to pray about their language, and he prays again and again, not only for his own but for friends. Ask more than once, and ask for others."
    },
    quote: { ref: "1:35",
      zh: "主憐憫雅列，沒有混亂他的語言",
      en: "the Lord had compassion upon Jared; therefore he did not confound the language of Jared" },
    keyVerses: ["1:34", "1:35", "1:36", "1:37"],
    intro: {
      zh: "從巴別走出的家庭（1:35）。",
      en: "A family walks away from Babel (1:35)."
    },
    tip: {
      zh: "對照創世記 11 章。",
      en: "Compare Genesis 11."
    },
    related: ["barges_on_the_sea", "sixteen_shining_stones"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "barges_on_the_sea", book: "bom-ether", no: 2, kind: "other", type: "harvest", rarity: 4,
    zh: "渡海的舟船", en: "Barges on the Deep",
    tag: { zh: "輕如水鳥", en: "Light as a Fowl" },
    role: { zh: "八艘船渡海（2、6 章）", en: "Eight vessels cross the sea (chs. 2, 6)" },
    ch: [2, 6],
    passages: ["2:16-25", "6:4-13"],
    moves: [
      { zh: "照樣建造", en: "Build as Before", ref: "2:16",
        dzh: "雅列的哥哥照主的指示造船，小而輕，像水鳥浮在水面。",
        den: "they were small, and they were light upon the water, even like unto the lightness of a fowl upon the water." },
      { zh: "順風而行", en: "Driven Before the Wind", ref: "6:8",
        dzh: "風不停向應許地吹，他們被風推著走。",
        den: "the wind did never cease to blow towards the promised land while they were upon the waters" }
    ],
    traits: [
      { k: "strength", zh: "風浪中仍歌唱讚美", en: "Sing praises through the storm" },
      { k: "identity", zh: "在海上三百四十四天", en: "344 days at sea" }
    ],
    lesson: {
      zh: "船會被浪蓋過，但風也一直向著目的地吹。人在大浪裡看不見方向，仍可以信任方向正確。今天的逆風，可能正帶你前行。",
      en: "The barges are buried by mountain waves, yet the wind keeps blowing toward the land. In the trough one cannot see, but can still trust the direction. Today’s wind may be carrying you."
    },
    quote: { ref: "6:8",
      zh: "風不停地吹向應許地",
      en: "the wind did never cease to blow towards the promised land" },
    keyVerses: ["2:16", "6:5", "6:6", "6:11", "6:12"],
    intro: {
      zh: "一段漫長的航海（6:11）。",
      en: "A very long voyage (6:11)."
    },
    tip: {
      zh: "對照挪亞方舟。",
      en: "Compare Noah’s ark."
    },
    related: ["brother_of_jared_prays", "sixteen_shining_stones"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "sixteen_shining_stones", book: "bom-ether", no: 3, kind: "other", type: "wisdom", rarity: 4,
    zh: "十六顆透明石", en: "Sixteen Clear Stones",
    tag: { zh: "黑暗中發光", en: "Light in Darkness" },
    role: { zh: "船艙照明的難題（2:23–3:5）", en: "The problem of light in the barges (2:23–3:5)" },
    ch: [2, 3, 6],
    passages: ["2:22-25", "3:1-5", "6:2"],
    moves: [
      { zh: "要你怎麼辦", en: "What Will Ye", ref: "2:23",
        dzh: "主問他：你要我做甚麼，使你們在船中有光呢？",
        den: "What will ye that I should do that ye may have light in your vessels?" },
      { zh: "自己想辦法", en: "Molten from a Rock", ref: "3:1",
        dzh: "他上山從岩石中熔出十六顆白淨透明的小石。",
        den: "did molten out of a rock sixteen small stones; and they were white and clear, even as transparent glass" }
    ],
    traits: [
      { k: "strength", zh: "主問而他出主意", en: "Invited to propose a solution" },
      { k: "identity", zh: "窗會破、火不能用", en: "No windows, no fire" }
    ],
    lesson: {
      zh: "主沒有立刻給現成的燈，反問「你要我怎樣做」。哥哥自己熔石，再請主觸摸。信心不是坐等；盡力後交給神。",
      en: "No ready lamp is given; instead a question. He makes the stones himself and then asks God to touch them. Faith is not waiting with folded hands: do your part, then ask."
    },
    quote: { ref: "3:4",
      zh: "求你用手指觸摸這些石頭，使它們在黑暗中發光",
      en: "touch these stones, O Lord, with thy finger, and prepare them that they may shine forth in darkness" },
    keyVerses: ["2:23", "3:1", "3:4", "6:2"],
    intro: {
      zh: "最奇特的照明方案（3:1-4）。",
      en: "The most unusual lighting plan (3:1–4)."
    },
    tip: {
      zh: "留意主「問」他的方式。",
      en: "Note how the Lord asks."
    },
    related: ["barges_on_the_sea", "the_veil_taken_away"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "the_veil_taken_away", book: "bom-ether", no: 4, kind: "heavenly", type: "vision", rarity: 6,
    zh: "帷幔揭開", en: "The Veil Is Taken Away",
    tag: { zh: "看見主", en: "Seeing the Lord" },
    role: { zh: "雅列哥哥的大異象（3 章）", en: "The brother of Jared’s great vision (ch. 3)" },
    ch: [3],
    passages: ["3:6-20"],
    moves: [
      { zh: "手指觸石", en: "The Finger", ref: "3:6",
        dzh: "主伸手一顆一顆觸摸石頭，帷幔從他眼前揭開，他看見主的手指。",
        den: "the veil was taken from off the eyes of the brother of Jared, and he saw the finger of the Lord" },
      { zh: "主向他顯現", en: "I Am Jesus Christ", ref: "3:14",
        dzh: "看哪，我就是創世以來預備好救贖百姓的那一位。",
        den: "Behold, I am he who was prepared from the foundation of the world to redeem my people." }
    ],
    traits: [
      { k: "identity", zh: "以靈的身體向他顯現", en: "Appears to him as in the spirit" },
      { k: "strength", zh: "信心超越帷幔", en: "Faith that passes the veil" }
    ],
    lesson: {
      zh: "他先是害怕地俯伏，主叫他起來，一步一步向他顯現。信心到了一個地步，人能看得更多。今天你能相信到什麼程度？",
      en: "He falls in fear; the Lord raises him and shows himself step by step. Faith at a certain depth sees more. How far will you trust today?"
    },
    quote: { ref: "3:14",
      zh: "信我名的人必作我的兒女",
      en: "they who shall believe on my name; and they shall become my sons and my daughters." },
    keyVerses: ["3:6", "3:9", "3:13", "3:14", "3:16"],
    intro: {
      zh: "全書最神聖的一段（3 章）。",
      en: "The holiest passage in the book (ch. 3)."
    },
    tip: {
      zh: "對照出埃及記 33 章摩西求見神。",
      en: "Compare Moses in Exodus 33."
    },
    related: ["sixteen_shining_stones", "faith_is_an_anchor"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "orihah_walks_humbly", book: "bom-ether", no: 5, kind: "person", type: "wisdom", rarity: 2,
    zh: "首任王俄利哈", en: "King Orihah",
    tag: { zh: "記念主的大恩", en: "Remembering Great Things" },
    role: { zh: "謙卑的首任君王（6 章）", en: "The humble first king (ch. 6)" },
    ch: [6],
    passages: ["6:27-30"],
    moves: [
      { zh: "謙卑行路", en: "Walk Humbly", ref: "6:30",
        dzh: "俄利哈（Orihah）在主面前謙卑而行，記念主為他父親所行的大事。",
        den: "Orihah did walk humbly before the Lord" },
      { zh: "教導百姓", en: "Teach the People", ref: "6:30",
        dzh: "他也教導百姓，主為他們列祖所行的是何等大事。",
        den: "taught his people how great things the Lord had done for their fathers." }
    ],
    traits: [
      { k: "strength", zh: "以記念代替自誇", en: "Remembers instead of boasting" },
      { k: "identity", zh: "起初百姓勉強才立王", en: "Kingship came at the people’s demand" }
    ],
    lesson: {
      zh: "百姓要王，雅列的哥哥擔心王權帶來俘擄。俄利哈靠著記念和謙卑治理。記得恩典的人較少自滿。",
      en: "The people ask for a king though the brother of Jared fears kingship brings captivity. Orihah rules by remembering and humility. Those who remember grace boast less."
    },
    quote: { ref: "6:30",
      zh: "記念主為他父親所行何等大事",
      en: "did remember how great things the Lord had done for his father" },
    keyVerses: ["6:27", "6:30"],
    intro: {
      zh: "王國的起頭（6:30）。",
      en: "The beginning of a kingdom (6:30)."
    },
    tip: {
      zh: "對照撒母耳記上 8 章要立王。",
      en: "Compare 1 Samuel 8."
    },
    related: ["shule_hears_the_prophets", "brother_of_jared_prays"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "shule_hears_the_prophets", book: "bom-ether", no: 6, kind: "person", type: "power", rarity: 2,
    zh: "舒勒王", en: "King Shule",
    tag: { zh: "為先知撐腰", en: "Protecting the Prophets" },
    role: { zh: "保護先知的王（7 章）", en: "A king who protects the prophets (ch. 7)" },
    ch: [7],
    passages: ["7:23-27"],
    moves: [
      { zh: "警告偶像", en: "Prophets Warn", ref: "7:23",
        dzh: "舒勒在位時有先知被主差來，預言偶像崇拜帶來咒詛。",
        den: "prophesying that the wickedness and idolatry of the people was bringing a curse upon the land" },
      { zh: "保護先知", en: "Guard Them", ref: "7:24",
        dzh: "百姓辱罵嘲笑先知，舒勒王就懲治那些人。",
        den: "king Shule did execute judgment against all those who did revile against the prophets." }
    ],
    traits: [
      { k: "strength", zh: "願意聽不中聽的話", en: "Gives unwelcome words a hearing" },
      { k: "identity", zh: "曾為父親基布（Kib）奪回王位", en: "Once restored his father to the throne" }
    ],
    lesson: {
      zh: "舒勒讓先知自由發言，百姓就悔改而興旺。領袖能保護講真話的人，是福氣。你的圈子容得下勸告嗎？",
      en: "Shule lets the prophets speak and the people repent and prosper. A leader who protects truth-tellers is a gift. Does your circle have room for correction?"
    },
    quote: { ref: "7:24",
      zh: "舒勒王向辱罵先知的人施行審判",
      en: "king Shule did execute judgment against all those who did revile against the prophets." },
    keyVerses: ["7:23", "7:24", "7:26"],
    intro: {
      zh: "王權的正面例子（7:24）。",
      en: "A king done well (7:24)."
    },
    tip: {
      zh: "對照耶利米書 26 章。",
      en: "Compare Jeremiah 26."
    },
    related: ["orihah_walks_humbly", "daughter_of_jared_plot"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "daughter_of_jared_plot", book: "bom-ether", no: 7, kind: "person", type: "scheme", rarity: 4,
    zh: "雅列之女的密謀", en: "The Daughter’s Plot",
    tag: { zh: "翻出舊日誓約", en: "Searching Old Oaths" },
    role: { zh: "密謀奪位的人（8 章）", en: "The one who revives secret oaths (ch. 8)" },
    ch: [8],
    passages: ["8:7-26"],
    moves: [
      { zh: "獻上計策", en: "A Plan Proposed", ref: "8:9",
        dzh: "她勸父親查考先祖的紀錄，看那些靠秘密計謀得國的事。",
        den: "Behold, is there not an account concerning them of old, that they by their secret plans did obtain kingdoms and great glory?" },
      { zh: "誓約傳開", en: "Oaths of Darkness", ref: "8:16",
        dzh: "這些誓約由魔鬼維持，使人在黑暗中幫助爭權的人。",
        den: "they were kept up by the power of the devil to administer these oaths unto the people, to keep them in darkness" }
    ],
    traits: [
      { k: "weakness", zh: "以美貌和手段換取王位", en: "Trades charm for a crown" },
      { k: "identity", zh: "摩羅乃特意警告後人", en: "Moroni warns later readers because of it" }
    ],
    lesson: {
      zh: "為救失位的父親，她重提秘密誓約，最後傷害了自己的家和全國。為達目的而用暗中手段，代價往往超出想像。摩羅乃說這些事記下，是叫後人悔改。",
      en: "To help her deposed father she revives secret oaths, and they ruin house and nation alike. Hidden means to a wanted end cost more than one imagines. Moroni records it that readers may repent."
    },
    quote: { ref: "8:23",
      zh: "使你們悔改，不容這些兇惡的結黨凌駕你們",
      en: "that thereby ye may repent of your sins, and suffer not that these murderous combinations shall get above you" },
    keyVerses: ["8:9", "8:16", "8:22", "8:23"],
    intro: {
      zh: "舊約中也有類似的宮廷陰謀（8 章）。",
      en: "A court intrigue (ch. 8)."
    },
    tip: {
      zh: "對照希拉曼書的甘大安敦。",
      en: "Compare Gadianton in Helaman."
    },
    related: ["akish_and_the_divided_house", "shule_hears_the_prophets"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "akish_and_the_divided_house", book: "bom-ether", no: 8, kind: "person", type: "scheme", rarity: 2,
    zh: "亞基士", en: "Akish",
    tag: { zh: "貪權毀家", en: "Greed Ruins a House" },
    role: { zh: "密謀中的得利者（8–9 章）", en: "The man who takes the throne (chs. 8–9)" },
    ch: [8, 9],
    passages: ["9:1-12"],
    moves: [
      { zh: "推翻王國", en: "Overthrow", ref: "9:1",
        dzh: "因亞基士（Akish）與同黨的秘密結社，俄梅珥的王國被推翻。",
        den: "because of the secret combinations of Akish and his friends, behold, they did overthrow the kingdom of Omer." },
      { zh: "腐化人心", en: "Hearts Corrupted", ref: "9:6",
        dzh: "這邪惡秘密的組織敗壞了全民的心。",
        den: "it had corrupted the hearts of all the people" }
    ],
    traits: [
      { k: "weakness", zh: "權力慾無止境", en: "Endless hunger for power" },
      { k: "weakness", zh: "兒子也用錢爭勢", en: "His sons buy followers too" }
    ],
    lesson: {
      zh: "亞基士靠結黨得勢，最後自己的兒子又用錢拉人，內戰幾乎滅國。用暗手段得來的權力，很難傳得安穩。",
      en: "Akish climbs by conspiracy, and his own sons then buy supporters until civil war nearly ends the nation. Power got by stealth does not pass on in peace."
    },
    quote: { ref: "9:6",
      zh: "敗壞了全民的心",
      en: "it had corrupted the hearts of all the people" },
    keyVerses: ["9:1", "9:6", "9:11"],
    intro: {
      zh: "一個家族的崩裂（9:1-12）。",
      en: "A family splits apart (9:1–12)."
    },
    tip: {
      zh: "對照撒母耳記下 15 章押沙龍。",
      en: "Compare Absalom, 2 Samuel 15."
    },
    related: ["daughter_of_jared_plot", "emer_the_righteous"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "emer_the_righteous", book: "bom-ether", no: 9, kind: "person", type: "harvest", rarity: 2,
    zh: "以麥王", en: "King Emer",
    tag: { zh: "公義的盛世", en: "A Blessed Reign" },
    role: { zh: "帶來富足的義王（9 章）", en: "A righteous king and a season of plenty (ch. 9)" },
    ch: [9],
    passages: ["9:14-25"],
    moves: [
      { zh: "秉公審判", en: "Judge in Righteousness", ref: "9:21",
        dzh: "以麥終生秉公判斷，立兒子接續他。",
        den: "Emer did execute judgment in righteousness all his days" },
      { zh: "家業大興", en: "Prospering", ref: "9:16",
        dzh: "主除去地上的咒詛，以麥家非常興盛。",
        den: "the house of Emer did prosper exceedingly under the reign of Emer" }
    ],
    traits: [
      { k: "strength", zh: "公義帶來富足", en: "Justice brings plenty" },
      { k: "identity", zh: "在雅列人歷史中少見的太平", en: "A rare calm in Jaredite history" }
    ],
    lesson: {
      zh: "亞基士之後，有一段太平：義王治理，地出產豐富。公義不只是私德，也影響整個社會。",
      en: "After Akish comes a calm: a just king and a fruitful land. Righteousness is not only private; it shapes a whole society."
    },
    quote: { ref: "9:21",
      zh: "以麥終生秉公行審判",
      en: "Emer did execute judgment in righteousness all his days" },
    keyVerses: ["9:16", "9:20", "9:21", "9:22"],
    intro: {
      zh: "短暫的黃金時代（9:16）。",
      en: "A brief golden age (9:16)."
    },
    tip: {
      zh: "對照列王紀上 4:25 所羅門時的太平。",
      en: "Compare peace under Solomon (1 Kgs 4:25)."
    },
    related: ["akish_and_the_divided_house", "serpents_in_the_land"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "serpents_in_the_land", book: "bom-ether", no: 10, kind: "other", type: "beast", rarity: 3,
    zh: "饑荒與毒蛇", en: "Famine and Serpents",
    tag: { zh: "咒詛之下呼求", en: "Crying in Distress" },
    role: { zh: "乾旱與蛇災（9:28-35）", en: "Drought and a plague of serpents (9:28–35)" },
    ch: [9],
    passages: ["9:28-35"],
    moves: [
      { zh: "毒蛇出沒", en: "Poisonous Serpents", ref: "9:31",
        dzh: "毒蛇遍地出現，毒害許多人，羊群向南逃竄。",
        den: "there came forth poisonous serpents also upon the face of the land, and did poison many people." },
      { zh: "終於悔改", en: "They Cried", ref: "9:34",
        dzh: "百姓見自己必滅，就開始悔改呼求主。",
        den: "when the people saw that they must perish they began to repent of their iniquities and cry unto the Lord." }
    ],
    traits: [
      { k: "weakness", zh: "到絕境才肯回頭", en: "Turn only at the edge" },
      { k: "identity", zh: "旱災之後雨水回來", en: "Rain returns when they turn" }
    ],
    lesson: {
      zh: "缺雨、毒蛇、飢餓，百姓走投無路才呼求。之後主使雨水回來。不必等到走投無路才轉向。",
      en: "No rain, snakes and hunger: they cry only when there is no way left, and rain returns. There is no need to wait that long to turn."
    },
    quote: { ref: "9:34",
      zh: "他們開始悔改，向主呼求",
      en: "they began to repent of their iniquities and cry unto the Lord." },
    keyVerses: ["9:30", "9:31", "9:34"],
    intro: {
      zh: "以毒蛇為記號的故事（9:31）。",
      en: "A plague of serpents (9:31)."
    },
    tip: {
      zh: "對照民數記 21 章火蛇。",
      en: "Compare the fiery serpents, Numbers 21."
    },
    related: ["emer_the_righteous", "riplakish_the_heavy_taxer"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "riplakish_the_heavy_taxer", book: "bom-ether", no: 11, kind: "person", type: "scheme", rarity: 2,
    zh: "利普拉基士", en: "Riplakish",
    tag: { zh: "重稅建高樓", en: "Heavy Taxes" },
    role: { zh: "壓榨百姓的王（10 章）", en: "A king who burdens his people (ch. 10)" },
    ch: [10],
    passages: ["10:4-8"],
    moves: [
      { zh: "重擔壓肩", en: "Grievous Burdens", ref: "10:5",
        dzh: "利普拉基士（Riplakish）把難擔的重擔放在百姓肩上。",
        den: "did lay that upon men’s shoulders which was grievous to be borne" },
      { zh: "用稅蓋屋", en: "Spacious Buildings", ref: "10:5",
        dzh: "他徵重稅，用稅款建造許多寬敞的房屋。",
        den: "he did tax them with heavy taxes; and with the taxes he did build many spacious buildings." }
    ],
    traits: [
      { k: "weakness", zh: "放縱私慾，苛待百姓", en: "Indulges himself and crushes others" },
      { k: "weakness", zh: "終被百姓推翻", en: "Overthrown in the end" }
    ],
    lesson: {
      zh: "用百姓血汗滿足自己的王，最後被起義推翻。權力是為服事人，不是為自己堆積。",
      en: "A king who gratifies himself on the people’s backs is finally overthrown. Power is for serving, not heaping up."
    },
    quote: { ref: "10:5",
      zh: "他向百姓徵重稅",
      en: "he did tax them with heavy taxes" },
    keyVerses: ["10:5", "10:8"],
    intro: {
      zh: "重稅之王（10:5）。",
      en: "The taxing king (10:5)."
    },
    tip: {
      zh: "對照列王紀上 12 章的重軛。",
      en: "Compare the heavy yoke of 1 Kings 12."
    },
    related: ["serpents_in_the_land", "prophets_rejected_in_coms_days"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "prophets_rejected_in_coms_days", book: "bom-ether", no: 12, kind: "other", type: "faith", rarity: 3,
    zh: "被拒的先知", en: "Prophets Turned Away",
    tag: { zh: "不肯聽從", en: "Hearts Hardened" },
    role: { zh: "科姆王時代及以後（11 章）", en: "In the days of Com and after (ch. 11)" },
    ch: [11],
    passages: ["11:1-23"],
    moves: [
      { zh: "警告滅亡", en: "Warning of Ruin", ref: "11:1",
        dzh: "科姆（Com）時代有許多先知，警告若不悔改，大族必滅。",
        den: "came also in the days of Com many prophets, and prophesied of the destruction of that great people except they should repent" },
      { zh: "先知哀痛退去", en: "Prophets Withdraw", ref: "11:13",
        dzh: "百姓硬心不聽，先知哀傷地退出民間。",
        den: "the people hardened their hearts, and would not hearken unto their words; and the prophets mourned and withdrew" }
    ],
    traits: [
      { k: "strength", zh: "警告中仍有憐憫", en: "Mercy when people do turn" },
      { k: "weakness", zh: "警告被當耳邊風", en: "Warnings brushed aside" }
    ],
    lesson: {
      zh: "有人悔改就得憐憫，但整體上拒絕越來越深。好話聽不下去時，先知也只能退去。趁還有人勸你時，請聽。",
      en: "When some repent mercy comes, but refusal deepens overall until the prophets can only withdraw in grief. Listen while someone is still warning you."
    },
    quote: { ref: "11:8",
      zh: "他們悔改到何程度，主就憐憫到何程度",
      en: "inasmuch as they did the Lord did have mercy on them." },
    keyVerses: ["11:1", "11:8", "11:13"],
    intro: {
      zh: "憐憫與拒絕（11:8）。",
      en: "Mercy and refusal (11:8)."
    },
    tip: {
      zh: "對照歷代志下 36:15-16。",
      en: "Compare 2 Chronicles 36:15–16."
    },
    related: ["riplakish_the_heavy_taxer", "ether_the_unrestrained_prophet"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "faith_is_an_anchor", book: "bom-ether", no: 13, kind: "other", type: "faith", rarity: 5,
    zh: "信心是靈魂的錨", en: "An Anchor to the Soul",
    tag: { zh: "先受考驗，後得見證", en: "Witness after Trial" },
    role: { zh: "摩羅乃論信心（12 章）", en: "Moroni on faith (ch. 12)" },
    ch: [12],
    passages: ["12:2-22"],
    moves: [
      { zh: "錨般穩固", en: "Sure and Steadfast", ref: "12:4",
        dzh: "信神的人可以確實盼望更美的世界，這盼望像靈魂的錨。",
        den: "which hope cometh of faith, maketh an anchor to the souls of men" },
      { zh: "未見而信", en: "Hoped, Not Seen", ref: "12:6",
        dzh: "信心是所望而未見之事；未經考驗，不會得見證。",
        den: "faith is things which are hoped for and not seen" }
    ],
    traits: [
      { k: "strength", zh: "使人常行善、榮耀神", en: "Leads to good works" },
      { k: "identity", zh: "呼應希伯來書 11:1", en: "Echoes Hebrews 11:1" }
    ],
    lesson: {
      zh: "摩羅乃勸人：不要因看不見就爭論。先經歷信心的考驗，才有見證。錨看不見，卻使船穩住。",
      en: "Do not dispute because you cannot see, says Moroni; the witness follows the trial of faith. An anchor is unseen yet holds the ship."
    },
    quote: { ref: "12:6",
      zh: "信心的考驗之後才有見證",
      en: "ye receive no witness until after the trial of your faith." },
    keyVerses: ["12:4", "12:6", "12:9", "12:12"],
    intro: {
      zh: "著名的信心篇（12 章）。",
      en: "The faith chapter (ch. 12)."
    },
    tip: {
      zh: "對照希伯來書 11 章。",
      en: "Read beside Hebrews 11."
    },
    related: ["weak_things_made_strong", "the_veil_taken_away"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "weak_things_made_strong", book: "bom-ether", no: 14, kind: "other", type: "power", rarity: 5,
    zh: "軟弱變剛強", en: "Weak Things Made Strong",
    tag: { zh: "我的恩典夠用", en: "My Grace Is Sufficient" },
    role: { zh: "主回應摩羅乃的自卑（12:23-28）", en: "The Lord answers Moroni’s fear (12:23–28)" },
    ch: [12],
    passages: ["12:23-41"],
    moves: [
      { zh: "顯明軟弱", en: "Shown Weakness", ref: "12:27",
        dzh: "人若到我這裡來，我必將他們的軟弱顯給他們；我賜人軟弱是要他們謙卑。",
        den: "if men come unto me I will show unto them their weakness. I give unto men weakness that they may be humble" },
      { zh: "恩典夠用", en: "Grace Enough", ref: "12:27",
        dzh: "凡謙卑的人，我的恩典夠用；我要使軟弱成為剛強。",
        den: "my grace is sufficient for all men that humble themselves before me" }
    ],
    traits: [
      { k: "strength", zh: "從自卑轉為安心", en: "Turns self-doubt to rest" },
      { k: "identity", zh: "呼應哥林多後書 12:9", en: "Echoes 2 Corinthians 12:9" }
    ],
    lesson: {
      zh: "摩羅乃怕自己寫得笨拙，怕外邦人嘲笑。主說軟弱使人謙卑，恩典足夠。不必先變完美才開始做事。",
      en: "Moroni fears his writing is weak and the Gentiles will mock. The answer: weakness is meant to make humble and grace is enough. You need not be flawless to begin."
    },
    quote: { ref: "12:27",
      zh: "我使軟弱的事物在他們身上變為剛強",
      en: "then will I make weak things become strong unto them." },
    keyVerses: ["12:23", "12:27", "12:28", "12:41"],
    intro: {
      zh: "最常被引用的安慰（12:27）。",
      en: "A much-quoted comfort (12:27)."
    },
    tip: {
      zh: "對照哥林多後書 12:9-10。",
      en: "Compare 2 Corinthians 12:9–10."
    },
    related: ["faith_is_an_anchor", "ether_the_unrestrained_prophet"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "ether_the_unrestrained_prophet", book: "bom-ether", no: 15, kind: "person", type: "faith", rarity: 4,
    zh: "先知以帖", en: "The Prophet Ether",
    tag: { zh: "不能被攔阻", en: "He Could Not Be Restrained" },
    role: { zh: "末代的呼喊者（12–13 章）", en: "The last crier (chs. 12–13)" },
    ch: [12, 13],
    passages: ["12:2-3", "13:1-22"],
    moves: [
      { zh: "從早到晚", en: "Morning till Night", ref: "12:3",
        dzh: "他從早到晚呼喊，勸百姓信神悔改，免得滅亡。",
        den: "he did cry from the morning, even until the going down of the sun" },
      { zh: "忠告君王", en: "Counsel to the King", ref: "13:20",
        dzh: "主差以帖告訴柯林德茂：若悔改，必把王國交給他。",
        den: "go and prophesy unto Coriantumr that, if he would repent, and all his household, the Lord would give unto him his kingdom" }
    ],
    traits: [
      { k: "strength", zh: "因主靈不能自已", en: "Compelled by the Spirit" },
      { k: "identity", zh: "看見未來的新耶路撒冷", en: "Foresees a New Jerusalem" }
    ],
    lesson: {
      zh: "以帖對民、對王不停勸告，卻被當作一文不值。忠心的人不用成功才算忠心。",
      en: "Ether pleads with people and king and is esteemed as nothing. Faithfulness does not need success to count."
    },
    quote: { ref: "12:3",
      zh: "他從早到晚呼喊",
      en: "he did cry from the morning, even until the going down of the sun" },
    keyVerses: ["12:2", "12:3", "13:4", "13:20"],
    intro: {
      zh: "全書命名的先知（12:2）。",
      en: "The prophet who names the book (12:2)."
    },
    tip: {
      zh: "對照耶利米。",
      en: "Compare Jeremiah."
    },
    related: ["ether_in_the_cavity_of_a_rock", "prophets_rejected_in_coms_days"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "ether_in_the_cavity_of_a_rock", book: "bom-ether", no: 16, kind: "person", type: "vision", rarity: 4,
    zh: "石洞中的記錄者", en: "In the Cavity of a Rock",
    tag: { zh: "夜裡觀看，寫下見證", en: "Watching by Night" },
    role: { zh: "逃亡中完成記錄（13、15 章）", en: "Writing in hiding (chs. 13, 15)" },
    ch: [13, 15],
    passages: ["13:13-14", "15:33-34"],
    moves: [
      { zh: "白天藏身", en: "Hidden by Day", ref: "13:13",
        dzh: "百姓趕他出去，他白天藏在石縫，夜裡出來看百姓的命運。",
        den: "he hid himself in the cavity of a rock by day, and by night he went forth viewing the things which should come upon the people." },
      { zh: "最後的話", en: "Last Words", ref: "15:34",
        dzh: "主叫我被提或在肉身中受祂旨意，只要得救在神國就無關緊要。",
        den: "it mattereth not, if it so be that I am saved in the kingdom of God." }
    ],
    traits: [
      { k: "strength", zh: "放下生死，只求得救", en: "Indifferent to fate if saved" },
      { k: "identity", zh: "記錄後來由林海民發現", en: "His record is later found by Limhi’s people" }
    ],
    lesson: {
      zh: "孤身寫下家族的結局，結尾卻很安然：只要在神的國裡得救，怎樣離世都不要緊。平安可以來自把結局交託出去。",
      en: "Alone, recording the end of his people, he closes at peace: whatever way he goes, what matters is being saved. Rest comes from handing the ending over."
    },
    quote: { ref: "15:34",
      zh: "只要能在神的國得救，就無關緊要",
      en: "it mattereth not, if it so be that I am saved in the kingdom of God." },
    keyVerses: ["13:13", "13:14", "15:33", "15:34"],
    intro: {
      zh: "石洞裡的結尾（15:34）。",
      en: "An ending written in a cave (15:34)."
    },
    tip: {
      zh: "留意摩賽亞書裡的二十四片。",
      en: "Recall the twenty-four plates in Mosiah."
    },
    related: ["ether_the_unrestrained_prophet", "coriantumr_and_shiz"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "coriantumr_and_shiz", book: "bom-ether", no: 17, kind: "person", type: "power", rarity: 3,
    zh: "柯林德茂與施斯", en: "Coriantumr and Shiz",
    tag: { zh: "不肯回頭的決戰", en: "A War They Would Not End" },
    role: { zh: "末代的君王與仇敵（14–15 章）", en: "The last king and his foe (chs. 14–15)" },
    ch: [14, 15],
    passages: ["14:1-31", "15:1-32"],
    moves: [
      { zh: "復仇之誓", en: "Sworn Vengeance", ref: "14:24",
        dzh: "施斯（Shiz）誓要為兄弟向柯林德茂復仇，追趕不停。",
        den: "Shiz did not cease to pursue Coriantumr; for he had sworn to avenge himself" },
      { zh: "悲傷太遲", en: "Grief Too Late", ref: "15:3",
        dzh: "他開始懊悔所作的惡，靈魂哀哭，不肯受安慰。",
        den: "He began to repent of the evil which he had done; he began to remember the words" }
    ],
    traits: [
      { k: "weakness", zh: "被仇恨牽著走", en: "Driven by vengeance" },
      { k: "weakness", zh: "聖靈不再勸戒", en: "The Spirit ceases to strive" }
    ],
    lesson: {
      zh: "柯林德茂也曾想停戰，寫信求和卻換來更深的仇。當雙方都不肯放下時，誰也贏不了。仇恨越早放下越好。",
      en: "Coriantumr wavers and sues for peace, yet the feud only deepens. When neither side will lay it down, nobody wins. Let grudges go early."
    },
    quote: { ref: "15:3",
      zh: "他的靈魂哀哭，不肯受安慰",
      en: "his soul mourned and refused to be comforted." },
    keyVerses: ["14:24", "15:2", "15:3", "15:19"],
    intro: {
      zh: "王國的終局（15 章）。",
      en: "The end of the kingdom (ch. 15)."
    },
    tip: {
      zh: "留意以帖向君王所說的話如何應驗。",
      en: "See how Ether’s word to the king is fulfilled."
    },
    related: ["ether_in_the_cavity_of_a_rock", "last_witness_of_a_nation"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "last_witness_of_a_nation", book: "bom-ether", no: 18, kind: "other", type: "harvest", rarity: 3,
    zh: "摩羅乃的提醒", en: "Moroni’s Reminder",
    tag: { zh: "尋求這位耶穌", en: "Seek This Jesus" },
    role: { zh: "摩羅乃插入的勸勉（12:41）", en: "Moroni’s personal plea (12:41)" },
    ch: [8, 12],
    passages: ["8:22-26", "12:38-41"],
    moves: [
      { zh: "尋求耶穌", en: "Seek Him", ref: "12:41",
        dzh: "我勸你們尋求眾先知和使徒所記的那位耶穌。",
        den: "seek this Jesus of whom the prophets and apostles have written" },
      { zh: "恩典同住", en: "Grace Abide", ref: "12:41",
        dzh: "願父神、主耶穌基督和聖靈的恩典常在你們心中。",
        den: "that the grace of God the Father, and also the Lord Jesus Christ, and the Holy Ghost" }
    ],
    traits: [
      { k: "identity", zh: "以帖書是他的節錄", en: "Ether is his abridgment" },
      { k: "strength", zh: "敘事中不忘讀者", en: "Keeps the reader in view" }
    ],
    lesson: {
      zh: "講完一個民族的滅亡，摩羅乃勸人去尋找耶穌。歷史的教訓不是為了驚嚇，而是為了指路。",
      en: "Having told a nation’s end Moroni bids the reader seek Jesus. History’s lessons are meant to point the way, not only to frighten."
    },
    quote: { ref: "12:41",
      zh: "尋求眾先知和使徒所記的耶穌",
      en: "seek this Jesus of whom the prophets and apostles have written" },
    keyVerses: ["8:23", "8:26", "12:41"],
    intro: {
      zh: "敘述者的邀請（12:41）。",
      en: "An invitation from the narrator (12:41)."
    },
    tip: {
      zh: "對照申命記 4:29。",
      en: "Compare Deuteronomy 4:29."
    },
    related: ["coriantumr_and_shiz", "weak_things_made_strong"]
  }
);
