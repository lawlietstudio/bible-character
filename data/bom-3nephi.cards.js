// 摩爾門經人物卡 · 尼腓三書 (3 Nephi) — book info + cards.
// Verse text comes from data/bom-3nephi.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// where the site knows it; less familiar names are rendered by sound with the English in parentheses.
// Flagged rather than decided: the Bountiful appearance of Christ; the parallels with Matthew 5–7, Isaiah and Malachi, which
// the book quotes; and the three disciples who tarry.

window.BOOKS.push({
  id: "bom-3nephi",
  zh: "尼腓三書", en: "3 Nephi", abbr: { zh: "尼三", en: "3 Ne" },
  order: 77, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Third Book of Nephi",
  enOnly: true, official: "3-ne",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 30,
  fan: ["jesus_at_bountiful", "little_ones_at_bountiful", "sermon_at_bountiful"],
  summary: {
    zh: "尼腓三書記載約主前 1 年至主後 35 年。撒母耳預言的兆頭應驗，一夜無黑；尼腓人抵抗甘大安敦匪徒；政府瓦解後大地震與三日黑暗降臨。書中敘述復活的耶穌基督在豐足地向人民顯現，讓他們摸他手足的傷痕，宣講近似登山寶訓的道理，醫治病人、祝福小孩、設立聖餐、揀選十二人，並引用以賽亞和瑪拉基。最後提到三位門徒的特別祈求與對外邦人的警告。這是摩爾門經的高峰部分。",
    en: "3 Nephi covers about 1 BC to AD 35. The signs foretold by Samuel come; the Nephites withstand Gadianton’s robbers; the government collapses and great destruction and three days of darkness follow. The book tells of the risen Jesus Christ appearing at Bountiful: the people touch the marks in his hands and feet, he teaches a sermon like the one on the mount, heals the sick, blesses children, gives the sacrament, chooses twelve, and quotes Isaiah and Malachi. It ends with three disciples and a warning to the Gentiles. It is the high point of the Book of Mormon."
  },
  outline: [
    { zh: "兆頭應驗：無夜之夜", en: "The night without darkness" },
    { zh: "罪惡與匪徒增長", en: "Wickedness and robbers grow" },
    { zh: "總督拒絕勒索", en: "Lachoneus stands firm" },
    { zh: "打敗匪徒", en: "The robbers defeated" },
    { zh: "摩爾門的插話與歸回", en: "Mormon’s note; restoration" },
    { zh: "驕傲與分裂", en: "Pride and division" },
    { zh: "政府瓦解與尼腓傳道", en: "Government falls; Nephi preaches" },
    { zh: "大毀滅與三日黑暗", en: "Destruction and darkness" },
    { zh: "黑暗中的聲音", en: "The voice in the darkness" },
    { zh: "光明復現", en: "Light returns" },
    { zh: "耶穌在豐足地顯現", en: "Jesus appears at Bountiful" },
    { zh: "山上寶訓般的教導", en: "The sermon begins" },
    { zh: "禱告與財寶", en: "Prayer and treasure" },
    { zh: "祈求、尋找、叩門", en: "Ask, seek, knock" },
    { zh: "另外的羊", en: "Other sheep" },
    { zh: "應許與警告", en: "Promises and warnings" },
    { zh: "醫治與祝福小孩", en: "Healing and children" },
    { zh: "聖餐", en: "The sacrament" },
    { zh: "十二門徒禱告", en: "The twelve pray" },
    { zh: "以色列的聚集", en: "Gathering Israel" },
    { zh: "大而奇妙的工作", en: "A marvelous work" },
    { zh: "永遠的慈愛", en: "Everlasting kindness" },
    { zh: "要查考經文", en: "Search the scriptures" },
    { zh: "瑪拉基的話", en: "Malachi’s words" },
    { zh: "以利亞要來", en: "Elijah will come" },
    { zh: "孩童開口", en: "Children speak" },
    { zh: "以基督之名立教會", en: "The church’s name" },
    { zh: "三位門徒", en: "Three disciples" },
    { zh: "對外邦人的提醒", en: "Word to the Gentiles" },
    { zh: "悔改的呼召", en: "A call to repent" }
  ],
  notes: {
    zh: "小提示：尼腓三書的中段（11–28 章）是全書高潮。12–14 章與馬太福音 5–7 章非常相似，22 章引以賽亞書 54 章，24–25 章引瑪拉基書 3–4 章。本站只如實介紹故事，不評定其歷史性或神學立場。",
    en: "Good to know: the middle of 3 Nephi (chs. 11–28) is the climax. Chapters 12–14 closely resemble Matthew 5–7, chapter 22 quotes Isaiah 54, and chapters 24–25 quote Malachi 3–4. This site tells the story and does not judge its history or theology."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "night_without_darkness", book: "bom-3nephi", no: 1, kind: "other", type: "heaven", rarity: 4,
    zh: "無夜之夜", en: "The Night without Darkness",
    tag: { zh: "兆頭應驗", en: "The Sign Fulfilled" },
    role: { zh: "撒母耳的預言成真（1 章）", en: "Samuel’s prophecy comes true (ch. 1)" },
    ch: [1],
    passages: ["1:4-23"],
    moves: [
      { zh: "日落不黑", en: "Sunset without Dark", ref: "1:15",
        dzh: "太陽下山後仍沒有黑暗，人們大為驚奇。",
        den: "at the going down of the sun there was no darkness" },
      { zh: "一夜如午", en: "Light as Noon", ref: "1:19",
        dzh: "整夜沒有黑暗，亮得像正午。",
        den: "there was no darkness in all that night, but it was as light as though it was mid-day." }
    ],
    traits: [
      { k: "identity", zh: "另有一顆新星出現", en: "A new star appears too" },
      { k: "weakness", zh: "有人曾嘲笑預言落空", en: "Some had mocked that the time had passed" }
    ],
    lesson: {
      zh: "有人揚言預言期限已過，信者面臨威脅；尼腓為民禱告，聲音回答說兆頭當夜就到。忍耐等候有時正是考驗最重的時刻。信徒與不信者看同一個天空，反應卻不同。",
      en: "Some declare the time past and threaten the believers; Nephi prays and is told the sign comes that very night. Waiting is often hardest just before the end. Believers and doubters see the same sky and answer differently."
    },
    quote: { ref: "1:13",
      zh: "今夜必賜下兆頭，明天我就降生",
      en: "on this night shall the sign be given, and on the morrow come I into the world" },
    keyVerses: ["1:7", "1:13", "1:15", "1:21"],
    intro: {
      zh: "全書以預言的應驗開場（1:15）。",
      en: "The book opens with a prophecy fulfilled (1:15)."
    },
    tip: {
      zh: "對照路加福音 2 章的伯利恆之夜。",
      en: "Compare the night of Luke 2."
    },
    related: ["jesus_at_bountiful", "lachoneus_the_governor"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "lachoneus_the_governor", book: "bom-3nephi", no: 2, kind: "person", type: "wisdom", rarity: 3,
    zh: "總督拉科尼厄斯", en: "Lachoneus the Governor",
    tag: { zh: "不怕勒索的義人", en: "Not Frightened by Threats" },
    role: { zh: "面對匪首來信的總督（3 章）", en: "The governor who answered the robbers (ch. 3)" },
    ch: [3],
    passages: ["3:1-26"],
    moves: [
      { zh: "不受恐嚇", en: "Unafraid", ref: "3:12",
        dzh: "總督拉科尼厄斯是公義人，不被強盜的要求和威脅嚇倒。",
        den: "this Lachoneus, the governor, was a just man, and could not be frightened by the demands and the threatenings of a robber" },
      { zh: "團結防守", en: "One Body", ref: "3:14",
        dzh: "他命人建造防禦工事，派軍隊日夜守衛百姓。",
        den: "he caused that fortifications should be built round about them, and the strength thereof should be exceedingly great." }
    ],
    traits: [
      { k: "strength", zh: "沉著、肯聽軍事忠告", en: "Calm and heeds sound counsel" },
      { k: "strength", zh: "叫民先向主求力量", en: "Has the people pray for strength" }
    ],
    lesson: {
      zh: "匪首來信先吹捧，再威脅。拉科尼厄斯不回應勒索，而是呼召百姓聚集、悔改、預備。面對恐嚇，先安定心、再聯合行動。吹捧與威脅常常是同一套手法。",
      en: "The robber chief’s letter flatters first and threatens next. Lachoneus does not answer the demand; he gathers the people, calls them to pray and prepare. Faced with menace, steady the heart and act together. Flattery and threat are often one trick."
    },
    quote: { ref: "3:12",
      zh: "強盜的威脅嚇不倒他",
      en: "could not be frightened by the demands and the threatenings of a robber" },
    keyVerses: ["3:2", "3:12", "3:14", "3:21"],
    intro: {
      zh: "以公義應對勒索（3:12）。",
      en: "Justice against extortion (3:12)."
    },
    tip: {
      zh: "對照列王紀下 19 章希西家收恐嚇信。",
      en: "Compare Hezekiah with the threatening letter (2 Kgs 19)."
    },
    related: ["gidgiddoni_the_commander", "robbers_song_of_deliverance"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "gidgiddoni_the_commander", book: "bom-3nephi", no: 3, kind: "person", type: "power", rarity: 3,
    zh: "將軍基吉多尼", en: "Gidgiddoni the Commander",
    tag: { zh: "守不攻", en: "Wait, Do Not Attack" },
    role: { zh: "尼腓軍的大統帥（3–4 章）", en: "Chief captain of the Nephite armies (chs. 3–4)" },
    ch: [3, 4],
    passages: ["3:18-21", "4:1-33"],
    moves: [
      { zh: "按兵不出", en: "Stand and Wait", ref: "3:21",
        dzh: "我們不去進攻，只等他們來；永生的主必把他們交在我們手中。",
        den: "as the Lord liveth, if we do this he will deliver them into our hands." },
      { zh: "擊退匪徒", en: "Robbers Beaten Back", ref: "4:12",
        dzh: "尼腓人打敗了他們，他們從尼腓人面前後退。",
        den: "the Nephites did beat them, insomuch that they did fall back from before them." }
    ],
    traits: [
      { k: "strength", zh: "以防守和供應困敵", en: "Wins by supply and patience" },
      { k: "identity", zh: "兼有先知的恩賜", en: "Also has the spirit of prophecy" }
    ],
    lesson: {
      zh: "基吉多尼拒絕冒進，把全民和牲畜聚到一處，使匪徒因缺糧自敗。智慧的領袖知道何時不出手。信心和預備可以並行。",
      en: "Gidgiddoni refuses to march out; he gathers people and herds so the robbers starve for lack of plunder. A wise leader knows when not to strike. Faith and preparation go together."
    },
    quote: { ref: "3:21",
      zh: "我們不出去迎戰，等他們來",
      en: "we will not go against them, but we will wait till they shall come against us" },
    keyVerses: ["3:19", "3:21", "4:4", "4:12"],
    intro: {
      zh: "忍耐的兵法（3:21）。",
      en: "A patient strategy (3:21)."
    },
    tip: {
      zh: "對照出埃及記 14:14「耶和華必為你們爭戰」。",
      en: "Compare Exodus 14:14."
    },
    related: ["lachoneus_the_governor", "robbers_song_of_deliverance"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "robbers_song_of_deliverance", book: "bom-3nephi", no: 4, kind: "other", type: "harvest", rarity: 2,
    zh: "得救的歌聲", en: "A Song of Deliverance",
    tag: { zh: "同聲讚美", en: "All as One" },
    role: { zh: "勝利後全民謝恩（4 章）", en: "The people give thanks after victory (ch. 4)" },
    ch: [4],
    passages: ["4:27-33"],
    moves: [
      { zh: "同聲歌唱", en: "Singing as One", ref: "4:31",
        dzh: "他們一齊歡唱讚美神，感謝祂保守他們不落敵手。",
        den: "they did break forth, all as one, in singing, and praising their God" },
      { zh: "因悔改得保全", en: "Preserved through Repentance", ref: "4:31",
        dzh: "他們感謝神為他們行的大事。",
        den: "for the great thing which he had done for them, in preserving them" }
    ],
    traits: [
      { k: "strength", zh: "把勝利歸給神", en: "Credit the victory to God" },
      { k: "identity", zh: "和平之後的歸正", en: "A turning after peace" }
    ],
    lesson: {
      zh: "戰爭結束後他們沒有誇功，而是同聲歌唱謝恩。勝利的第一反應決定了往後的方向。可惜下幾章顯示，感恩會被富足消磨。",
      en: "After the war they boast of no one but sing together in thanks. The first response to victory sets the course. Sadly the following chapters show gratitude wearing away in plenty."
    },
    quote: { ref: "4:31",
      zh: "他們同聲歌唱，讚美神",
      en: "all as one, in singing, and praising their God" },
    keyVerses: ["4:30", "4:31", "4:33"],
    intro: {
      zh: "戰後的歌（4:31）。",
      en: "A song after battle (4:31)."
    },
    tip: {
      zh: "對照出埃及記 15 章摩西之歌。",
      en: "Compare the Song of Moses, Exodus 15."
    },
    related: ["gidgiddoni_the_commander", "pride_breaks_the_church"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "pride_breaks_the_church", book: "bom-3nephi", no: 5, kind: "other", type: "scheme", rarity: 2,
    zh: "貧富懸殊與分裂", en: "Inequality and Division",
    tag: { zh: "教會崩解", en: "The Church Broken Up" },
    role: { zh: "驕傲使社會瓦解（6–7 章）", en: "Pride pulls society apart (chs. 6–7)" },
    ch: [6, 7],
    passages: ["6:10-18", "6:27-30", "7:1-6"],
    moves: [
      { zh: "不平等擴大", en: "A Great Inequality", ref: "6:14",
        dzh: "全地貧富懸殊，教會開始崩散。",
        den: "there became a great inequality in all the land, insomuch that the church began to be broken up" },
      { zh: "密謀立王", en: "A Plot for a King", ref: "6:30",
        dzh: "他們立約要殺總督、立王。",
        den: "they did covenant one with another to destroy the governor, and to establish a king over the land" }
    ],
    traits: [
      { k: "weakness", zh: "按財富和學問分階層", en: "Ranked by riches and learning" },
      { k: "identity", zh: "政府最終分裂為支派", en: "Government splinters into tribes" }
    ],
    lesson: {
      zh: "富足又生驕傲，人按財富、教育分高低，逼迫窮人，法官濫權，最後政府瓦解成支派。社會的裂縫常從輕視開始。留意你怎樣看比你少的人。",
      en: "Plenty breeds pride; people rank one another by wealth and learning, judges abuse power and the state splits into tribes. Fractures begin with contempt. Notice how you regard those who have less."
    },
    quote: { ref: "6:14",
      zh: "全地出現極大的不平等",
      en: "there became a great inequality in all the land" },
    keyVerses: ["6:10", "6:14", "6:30", "7:2"],
    intro: {
      zh: "繁榮後的分裂（6:14）。",
      en: "Division after plenty (6:14)."
    },
    tip: {
      zh: "對照雅各書 2 章偏待人。",
      en: "Compare James 2 on favoritism."
    },
    related: ["nephi_the_bold_disciple", "robbers_song_of_deliverance"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "nephi_the_bold_disciple", book: "bom-3nephi", no: 6, kind: "person", type: "faith", rarity: 3,
    zh: "尼腓（門徒）", en: "Nephi the Disciple",
    tag: { zh: "放膽傳悔改", en: "Preaching Boldly" },
    role: { zh: "在混亂中傳道的先知（7 章）", en: "A prophet preaching in chaos (ch. 7)" },
    ch: [7],
    passages: ["7:15-26"],
    moves: [
      { zh: "放膽作證", en: "Testify Boldly", ref: "7:16",
        dzh: "他因人心剛硬而憂傷，走到他們中間大膽見證悔改與赦罪。",
        den: "began to testify, boldly, repentance and remission of sins through faith on the Lord Jesus Christ." },
      { zh: "大能服事", en: "Ministering with Power", ref: "7:17",
        dzh: "尼腓帶著能力和大權柄服事。",
        den: "Nephi did minister with power and with great authority." }
    ],
    traits: [
      { k: "strength", zh: "受威脅仍傳道", en: "Preaches despite threats" },
      { k: "identity", zh: "相傳弟弟被石打死後復活", en: "Raises his brother, stoned by the people" }
    ],
    lesson: {
      zh: "制度崩壞時，尼腓沒有退隱，而是宣講。人們因他的神蹟而惱怒，但仍有人受洗。時代越暗，越需要清楚又有愛的見證。",
      en: "When order collapses Nephi does not withdraw but preaches. Miracles anger many, yet some are baptized. The darker the time, the more a clear and loving witness is needed."
    },
    quote: { ref: "7:17",
      zh: "尼腓帶著能力和大權柄服事",
      en: "Nephi did minister with power and with great authority." },
    keyVerses: ["7:16", "7:17", "7:19", "7:26"],
    intro: {
      zh: "亂世中的見證（7:16）。",
      en: "Witness in disorder (7:16)."
    },
    tip: {
      zh: "對照使徒行傳 4:29 求放膽。",
      en: "Compare Acts 4:29."
    },
    related: ["pride_breaks_the_church", "great_destruction_and_darkness"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "great_destruction_and_darkness", book: "bom-3nephi", no: 7, kind: "other", type: "heaven", rarity: 4,
    zh: "大毀滅與三日黑暗", en: "Destruction and Darkness",
    tag: { zh: "死亡兆頭應驗", en: "The Sign of His Death" },
    role: { zh: "地震與黑霧（8 章）", en: "Earthquake and thick mists (ch. 8)" },
    ch: [8],
    passages: ["8:5-25"],
    moves: [
      { zh: "空前風暴", en: "A Storm Never Known", ref: "8:5",
        dzh: "在第三十四年一月四日，起了全地未見過的大風暴。",
        den: "there arose a great storm, such an one as never had been known in all the land." },
      { zh: "三天無光", en: "Three Days without Light", ref: "8:23",
        dzh: "整整三天看不見任何光，眾人不斷哀哭。",
        den: "for the space of three days that there was no light seen" }
    ],
    traits: [
      { k: "identity", zh: "呼應撒母耳的預言", en: "Answers Samuel’s prophecy" },
      { k: "weakness", zh: "人們悔恨為時已晚", en: "Grief that they had not repented" }
    ],
    lesson: {
      zh: "風暴、地震、火和三天黑暗。倖存者哭著說：但願我們早些悔改。這段非常沉重；書把它看作審判。今天讀時不必把每場災難都解釋為刑罰，可看作提醒：趁有光時走光中路。",
      en: "Storm, quake, fire and three days of dark. Survivors weep that they did not repent sooner. It is grim, and the book calls it judgment. A reader need not read every disaster as punishment, but may hear: walk in the light while you have it."
    },
    quote: { ref: "8:22",
      zh: "黑霧濃重，沒有任何光可見",
      en: "so great were the mists of darkness which were upon the face of the land." },
    keyVerses: ["8:5", "8:19", "8:22", "8:23"],
    intro: {
      zh: "全地的黑暗（8:23）。",
      en: "Darkness over all the land (8:23)."
    },
    tip: {
      zh: "對照馬太福音 27:45 遍地黑暗。",
      en: "Compare Matthew 27:45."
    },
    related: ["voice_in_the_darkness", "night_without_darkness"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "voice_in_the_darkness", book: "bom-3nephi", no: 8, kind: "other", type: "love", rarity: 5,
    zh: "黑暗中的聲音", en: "A Voice in the Darkness",
    tag: { zh: "到我這裡來", en: "Come unto Me" },
    role: { zh: "基督的聲音安慰與呼召（9–10 章）", en: "Christ’s voice calls them home (chs. 9–10)" },
    ch: [9, 10],
    passages: ["9:1-22", "10:1-10"],
    moves: [
      { zh: "伸出憐憫的手", en: "Arm of Mercy", ref: "9:14",
        dzh: "你們若到我這裡來，就必得永生；我憐憫的手臂向你們伸出。",
        den: "if ye will come unto me ye shall have eternal life. Behold, mine arm of mercy is extended towards you" },
      { zh: "如母雞護雛", en: "As a Hen Gathers", ref: "10:4",
        dzh: "我多次要招聚你們，像母雞把小雞招聚在翅膀下。",
        den: "how oft have I gathered you as a hen gathereth her chickens under her wings" }
    ],
    traits: [
      { k: "identity", zh: "在黑暗中先聞聲後見人", en: "Heard before he is seen" },
      { k: "strength", zh: "以破碎心代替祭物", en: "Asks a broken heart, not burnt offerings" }
    ],
    lesson: {
      zh: "黑暗裡傳來聲音，先數算毀滅，接著發出邀請：回到我這裡。所要的祭是破碎的心和痛悔的靈。最暗的時刻，邀請仍在。",
      en: "A voice speaks in the dark, first of the ruin and then in invitation: come back. The sacrifice asked is a broken heart and a contrite spirit. In the darkest hour the invitation still stands."
    },
    quote: { ref: "9:20",
      zh: "你們要以破碎的心和痛悔的靈為祭",
      en: "ye shall offer for a sacrifice unto me a broken heart and a contrite spirit." },
    keyVerses: ["9:14", "9:15", "9:20", "10:4"],
    intro: {
      zh: "黑暗中的邀請（9:14）。",
      en: "An invitation in the dark (9:14)."
    },
    tip: {
      zh: "對照詩篇 51:17 與馬太福音 23:37。",
      en: "Compare Psalm 51:17 and Matthew 23:37."
    },
    related: ["great_destruction_and_darkness", "jesus_at_bountiful"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "jesus_at_bountiful", book: "bom-3nephi", no: 9, kind: "heavenly", type: "love", rarity: 6,
    zh: "豐足地顯現的基督", en: "Christ at Bountiful",
    tag: { zh: "摸他的傷痕", en: "Touch the Marks" },
    role: { zh: "復活後向新大陸百姓顯現（11 章）", en: "The risen Lord appears to the people (ch. 11)" },
    ch: [11],
    passages: ["11:1-17"],
    moves: [
      { zh: "自我宣告", en: "I Am Jesus Christ", ref: "11:10",
        dzh: "看哪，我是耶穌基督，先知們見證要到世上來的。",
        den: "Behold, I am Jesus Christ, whom the prophets testified shall come into the world." },
      { zh: "親手觸摸", en: "Come and Feel", ref: "11:14",
        dzh: "起來到我這裡，把手探我肋旁，摸我手腳的釘痕。",
        den: "Arise and come forth unto me, that ye may thrust your hands into my side" }
    ],
    traits: [
      { k: "identity", zh: "父神聲音介紹愛子", en: "The Father’s voice presents the Son" },
      { k: "strength", zh: "讓人一個一個親眼親手見證", en: "Lets them witness one by one" }
    ],
    lesson: {
      zh: "百姓在廢墟中聽見聲音，第三次才聽懂。耶穌沒有只遠遠宣告，而是叫每個人走近觸摸。信仰在這裡不是抽象的消息，是一場個別的相遇。",
      en: "Amid the ruins the people hear a voice and understand it only on the third time. Jesus does not stay distant but calls each to come and feel. Faith here is not abstract news but a personal meeting."
    },
    quote: { ref: "11:11",
      zh: "我是世界的光和生命",
      en: "I am the light and the life of the world" },
    keyVerses: ["11:3", "11:7", "11:10", "11:11", "11:14", "11:15"],
    intro: {
      zh: "全書的中心（11 章）。",
      en: "The heart of the book (ch. 11)."
    },
    tip: {
      zh: "對照約翰福音 20:27 多馬。",
      en: "Compare Thomas in John 20:27."
    },
    related: ["voice_in_the_darkness", "little_ones_at_bountiful"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "no_contention_at_baptism", book: "bom-3nephi", no: 10, kind: "other", type: "wisdom", rarity: 3,
    zh: "洗禮與不爭吵", en: "Baptize without Disputing",
    tag: { zh: "爭執不出於他", en: "Contention Is Not of Him" },
    role: { zh: "確立洗禮與教義（11 章）", en: "Baptism and doctrine set out (ch. 11)" },
    ch: [11],
    passages: ["11:18-41"],
    moves: [
      { zh: "不要爭辯", en: "No Disputations", ref: "11:22",
        dzh: "你們要這樣施洗，彼此不可爭辯。",
        den: "there shall be no disputations among you." },
      { zh: "爭執的源頭", en: "Source of Contention", ref: "11:29",
        dzh: "有爭執之靈的，不屬於我，而屬於那紛爭之父魔鬼。",
        den: "he that hath the spirit of contention is not of me, but is of the devil" }
    ],
    traits: [
      { k: "identity", zh: "父、子、聖靈彼此作證", en: "Father, Son and Spirit bear witness" },
      { k: "strength", zh: "教義簡明：悔改、信、受洗", en: "Simple core: repent, believe, be baptized" }
    ],
    lesson: {
      zh: "基督一顯現就先處理爭論：洗禮要清楚，彼此不吵。可以分享不同看法，但帶著怒氣的爭鬥不屬於他。回想你最近的爭辯，它在建立還是拆毀？",
      en: "Almost first, Christ deals with disputes: baptize clearly and do not quarrel. One may differ, but angry strife is not of him. Think of your latest argument: did it build or break?"
    },
    quote: { ref: "11:29",
      zh: "爭執之靈不屬於我",
      en: "he that hath the spirit of contention is not of me" },
    keyVerses: ["11:21", "11:22", "11:29", "11:32"],
    intro: {
      zh: "第一課：合一（11:29）。",
      en: "First lesson: unity (11:29)."
    },
    tip: {
      zh: "對照提摩太後書 2:24。",
      en: "Compare 2 Timothy 2:24."
    },
    related: ["jesus_at_bountiful", "sermon_at_bountiful"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "sermon_at_bountiful", book: "bom-3nephi", no: 11, kind: "other", type: "wisdom", rarity: 5,
    zh: "豐足地的寶訓", en: "The Sermon at Bountiful",
    tag: { zh: "你們是光", en: "Be the Light" },
    role: { zh: "類似登山寶訓的教導（12–14 章）", en: "A sermon like the one on the mount (chs. 12–14)" },
    ch: [12, 13, 14],
    passages: ["12:1-48", "13:1-34", "14:1-27"],
    moves: [
      { zh: "作世上的光", en: "Light of This People", ref: "12:14",
        dzh: "我賜你們作這百姓的光；建在山上的城不能隱藏。",
        den: "I give unto you to be the light of this people. A city that is set on a hill cannot be hid." },
      { zh: "己所欲施於人", en: "Do unto Them", ref: "14:12",
        dzh: "你們願意人怎樣待你們，你們也要怎樣待人。",
        den: "all things whatsoever ye would that men should do to you, do ye even so to them" }
    ],
    traits: [
      { k: "identity", zh: "近似馬太福音 5–7 章", en: "Closely parallels Matthew 5–7" },
      { k: "strength", zh: "從行為追到內心", en: "Reaches past acts to the heart" }
    ],
    lesson: {
      zh: "心靈貧窮的人有福；施捨不張揚；天上積財；求就給你。律法被成全在基督裡。挑一句照做，例如：暗中行一件善事，不讓任何人知道。",
      en: "Blessed are the poor in spirit; give without show; lay up treasure in heaven; ask and it shall be given. The law is fulfilled in him. Take one line and do it: a kindness in secret."
    },
    quote: { ref: "13:21",
      zh: "你的財寶在哪裡，你的心也在哪裡",
      en: "where your treasure is, there will your heart be also." },
    keyVerses: ["12:3", "12:14", "13:9", "14:7", "14:12"],
    intro: {
      zh: "山上寶訓的迴響（12 章）。",
      en: "An echo of the Sermon on the Mount (ch. 12)."
    },
    tip: {
      zh: "對照馬太福音 5–7 章。",
      en: "Read beside Matthew 5–7."
    },
    related: ["no_contention_at_baptism", "the_other_sheep"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "the_other_sheep", book: "bom-3nephi", no: 12, kind: "other", type: "love", rarity: 4,
    zh: "另外的羊", en: "The Other Sheep",
    tag: { zh: "一群一牧", en: "One Fold, One Shepherd" },
    role: { zh: "基督解釋約翰福音的話（15–16 章）", en: "Christ explains a saying from John (chs. 15–16)" },
    ch: [15, 16],
    passages: ["15:11-24", "16:1-5"],
    moves: [
      { zh: "你們就是", en: "Ye Are They", ref: "15:21",
        dzh: "你們就是我所說的：我另外有羊不是這圈裡的。",
        den: "ye are they of whom I said: Other sheep I have which are not of this fold" },
      { zh: "聽聲見面", en: "Heard and Seen", ref: "15:24",
        dzh: "你們聽過我的聲音，也見了我，你們是我的羊。",
        den: "ye have both heard my voice, and seen me; and ye are my sheep" }
    ],
    traits: [
      { k: "identity", zh: "書以此解讀約翰福音 10:16", en: "Reads John 10:16 as fulfilled here" },
      { k: "strength", zh: "心裡掛念所有散落的羊", en: "Cares for every scattered flock" }
    ],
    lesson: {
      zh: "基督說耶路撒冷的門徒不明白「另外的羊」是誰；他還要到失落的支派那裡。關懷超越我們的圈子。想想你心裡的「羊圈」有多窄。",
      en: "Christ says those at Jerusalem did not grasp who the other sheep were, and that he has yet others among the lost tribes. His care outruns our circles. How narrow is yours?"
    },
    quote: { ref: "15:21",
      zh: "只有一群，一個牧人",
      en: "there shall be one fold, and one shepherd." },
    keyVerses: ["15:17", "15:21", "15:24", "16:3"],
    intro: {
      zh: "超出邊界的牧養（15:21）。",
      en: "A shepherd beyond borders (15:21)."
    },
    tip: {
      zh: "對照約翰福音 10:14-16。",
      en: "Compare John 10:14–16."
    },
    related: ["sermon_at_bountiful", "little_ones_at_bountiful"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "little_ones_at_bountiful", book: "bom-3nephi", no: 13, kind: "other", type: "love", rarity: 5,
    zh: "祝福小孩", en: "Blessing the Little Ones",
    tag: { zh: "看你們的孩子", en: "Behold Your Little Ones" },
    role: { zh: "醫治病人、抱起孩子（17 章）", en: "Healing the sick and blessing children (ch. 17)" },
    ch: [17],
    passages: ["17:1-25"],
    moves: [
      { zh: "帶病人來", en: "Bring the Sick", ref: "17:7",
        dzh: "你們中間有病的嗎？帶他們到這裡來，我要醫治，因我憐憫你們。",
        den: "Have ye any that are sick among you? Bring them hither." },
      { zh: "逐一祝福", en: "One by One", ref: "17:21",
        dzh: "他哭了，一個一個抱起小孩子，祝福他們，為他們向父禱告。",
        den: "he took their little children, one by one, and blessed them, and prayed unto the Father for them." }
    ],
    traits: [
      { k: "strength", zh: "因憐憫而多留一會", en: "Lingers from compassion" },
      { k: "identity", zh: "天使環繞孩子", en: "Angels minister around the children" }
    ],
    lesson: {
      zh: "基督原要離開，見百姓含淚望著他，就留下。他不趕時間，逐一祝福孩子。愛不是大場面，是逐個的注視。今天把一個人放在你的注意裡。",
      en: "About to leave, he sees them weeping and stays. Unhurried, he blesses the children one at a time. Love is not the big scene but the attention given to each. Give someone yours today."
    },
    quote: { ref: "17:23",
      zh: "看你們的小孩子！",
      en: "Behold your little ones." },
    keyVerses: ["17:3", "17:7", "17:21", "17:23"],
    intro: {
      zh: "最溫柔的一章（17:21）。",
      en: "The tenderest chapter (17:21)."
    },
    tip: {
      zh: "對照馬可福音 10:13-16。",
      en: "Compare Mark 10:13–16."
    },
    related: ["jesus_at_bountiful", "loosed_tongues_of_children"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "sacrament_at_bountiful", book: "bom-3nephi", no: 14, kind: "other", type: "faith", rarity: 4,
    zh: "聖餐與禱告", en: "Bread, Wine and Prayer",
    tag: { zh: "常常記念我", en: "Always Remember Me" },
    role: { zh: "設立記念的餅和酒（18 章）", en: "The sacrament given (ch. 18)" },
    ch: [18],
    passages: ["18:1-39"],
    moves: [
      { zh: "記念身體", en: "In Remembrance", ref: "18:7",
        dzh: "你們要行此事，記念我向你們顯現的身體。",
        den: "this shall ye do in remembrance of my body, which I have shown unto you." },
      { zh: "常常禱告", en: "Pray Always", ref: "18:19",
        dzh: "你們要常常奉我的名向父禱告。",
        den: "ye must always pray unto the Father in my name" }
    ],
    traits: [
      { k: "identity", zh: "記念、見證與聖靈同在", en: "Remembrance brings the Spirit" },
      { k: "strength", zh: "吩咐看顧教會、不趕走罪人", en: "Tells them not to cast out the seeker" }
    ],
    lesson: {
      zh: "基督親手掰餅祝福，叫門徒分給眾人，並吩咐要時常禱告，不要趕走願意來的人。記念使人不忘；禱告使人相連；歡迎使人有路回來。",
      en: "He breaks bread with his own hands, has the disciples give it to all, tells them to pray always and not to turn away those who come. Remembrance keeps us; prayer joins us; welcome leaves a way back."
    },
    quote: { ref: "18:20",
      zh: "凡奉我的名合理祈求並相信的，必得著",
      en: "whatsoever ye shall ask the Father in my name, which is right, believing that ye shall receive" },
    keyVerses: ["18:7", "18:19", "18:20", "18:32"],
    intro: {
      zh: "掰餅與禱告（18:7）。",
      en: "Bread and prayer (18:7)."
    },
    tip: {
      zh: "對照路加福音 22:19。",
      en: "Compare Luke 22:19."
    },
    related: ["jesus_at_bountiful", "prayer_of_the_twelve"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "prayer_of_the_twelve", book: "bom-3nephi", no: 15, kind: "person", type: "heaven", rarity: 4,
    zh: "十二門徒的禱告", en: "The Prayer of the Twelve",
    tag: { zh: "火中禱告", en: "Encircled by Fire" },
    role: { zh: "受洗、聖靈與天使（19 章）", en: "Baptism, Spirit and angels (ch. 19)" },
    ch: [19],
    passages: ["19:9-36"],
    moves: [
      { zh: "火環繞身", en: "Fire Around Them", ref: "19:14",
        dzh: "他們好像被火環繞，天使降臨服事他們。",
        den: "they were encircled about as if it were by fire; and it came down from heaven" },
      { zh: "潔白如衣", en: "White as Light", ref: "19:25",
        dzh: "耶穌的面容向他們微笑，他們潔白發光。",
        den: "behold they were as white as the countenance and also the garments of Jesus" }
    ],
    traits: [
      { k: "strength", zh: "同心禱告不斷", en: "Pray together without ceasing" },
      { k: "identity", zh: "領受聖靈與火", en: "Receive the Holy Ghost and fire" }
    ],
    lesson: {
      zh: "門徒受洗後跪下禱告，基督也為他們向父代求。所求的不是權位，而是聖靈。聯合的禱告改變的是禱告的人。",
      en: "After baptism the disciples kneel and pray, and Jesus prays for them to the Father. They ask not for rank but for the Spirit. Praying together changes those who pray."
    },
    quote: { ref: "19:25",
      zh: "耶穌祝福他們，面容向他們微笑",
      en: "Jesus blessed them as they did pray unto him; and his countenance did smile upon them" },
    keyVerses: ["19:9", "19:14", "19:23", "19:25"],
    intro: {
      zh: "光中的禱告（19:25）。",
      en: "Prayer in light (19:25)."
    },
    tip: {
      zh: "對照使徒行傳 2 章的火舌。",
      en: "Compare tongues of fire in Acts 2."
    },
    related: ["sacrament_at_bountiful", "three_disciples_who_tarry"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "gathering_and_the_marvelous_work", book: "bom-3nephi", no: 16, kind: "other", type: "harvest", rarity: 3,
    zh: "聚集與奇妙的工作", en: "Gathering and a Marvelous Work",
    tag: { zh: "永遠的慈愛", en: "Kindness That Will Not Depart" },
    role: { zh: "關於以色列未來的預言（20–22 章）", en: "Prophecy of Israel’s future (chs. 20–22)" },
    ch: [20, 21, 22],
    passages: ["20:29-46", "21:1-29", "22:1-17"],
    moves: [
      { zh: "佳音的腳蹤", en: "Beautiful Feet", ref: "20:40",
        dzh: "那傳佳音、宣告和平者的腳蹤，在山上何等佳美！",
        den: "How beautiful upon the mountains are the feet of him that bringeth good tidings unto them" },
      { zh: "後有神護", en: "Your Rearward", ref: "21:29",
        dzh: "你們不必慌忙逃跑，我在你們前面行，也作你們的後盾。",
        den: "I will go before them, saith the Father, and I will be their rearward." }
    ],
    traits: [
      { k: "identity", zh: "引用以賽亞書 52、54 章", en: "Quotes Isaiah 52 and 54" },
      { k: "strength", zh: "盼望大過眼前散落", en: "Hope larger than present scattering" }
    ],
    lesson: {
      zh: "基督引以賽亞，講散居之民終必聚集。山可以挪開，山可以遷移，神的慈愛不離開。把你以為永久的損失，放在更長的時間裡看。",
      en: "He quotes Isaiah on the scattered gathered at last: mountains may depart, but his kindness will not. Set a loss you think final inside a longer story."
    },
    quote: { ref: "22:10",
      zh: "我的慈愛必不離開你",
      en: "my kindness shall not depart from thee" },
    keyVerses: ["20:40", "21:9", "21:29", "22:10"],
    intro: {
      zh: "以賽亞的迴響（22:10）。",
      en: "An echo of Isaiah (22:10)."
    },
    tip: {
      zh: "對照以賽亞書 52:7-12、54:10。",
      en: "Compare Isaiah 52:7–12 and 54:10."
    },
    related: ["search_the_scriptures", "the_other_sheep"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "search_the_scriptures", book: "bom-3nephi", no: 17, kind: "other", type: "wisdom", rarity: 3,
    zh: "要查考經文", en: "Search the Prophets",
    tag: { zh: "撒母耳的話補上", en: "Recording What Was Left Out" },
    role: { zh: "基督叫人查考以賽亞（23 章）", en: "Christ tells them to search Isaiah (ch. 23)" },
    ch: [23],
    passages: ["23:1-14"],
    moves: [
      { zh: "勤查經文", en: "Search Diligently", ref: "23:1",
        dzh: "你們要查考這些事，因以賽亞的話是偉大的。",
        den: "ye ought to search these things. Yea, a commandment I give unto you that ye search these things diligently" },
      { zh: "補記應驗", en: "Write It Down", ref: "23:9",
        dzh: "我吩咐過我僕人拉曼人撒母耳向這百姓作證。",
        den: "I commanded my servant Samuel, the Lamanite, that he should testify unto this people" }
    ],
    traits: [
      { k: "strength", zh: "重視記錄的完整", en: "Cares that the record be complete" },
      { k: "identity", zh: "肯定撒母耳的預言", en: "Confirms Samuel’s prophecy" }
    ],
    lesson: {
      zh: "基督發現記錄缺了撒母耳關於聖徒復活的預言，叫人補上。信仰的記憶需要細心保存。讀經不只是讀，也是記下神在你身上的事。",
      en: "He notes the record left out Samuel’s words about the saints rising and has it added. Faith’s memory wants careful keeping. Read, and also write down what God has done for you."
    },
    quote: { ref: "23:5",
      zh: "要查考眾先知，因很多人為此作證",
      en: "Search the prophets, for many there be that testify of these things." },
    keyVerses: ["23:1", "23:5", "23:9", "23:13"],
    intro: {
      zh: "勤讀的吩咐（23:1）。",
      en: "A command to study (23:1)."
    },
    tip: {
      zh: "對照使徒行傳 17:11 庇哩亞人。",
      en: "Compare the Bereans in Acts 17:11."
    },
    related: ["gathering_and_the_marvelous_work", "malachi_for_the_nephites"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "malachi_for_the_nephites", book: "bom-3nephi", no: 18, kind: "other", type: "harvest", rarity: 3,
    zh: "瑪拉基的話", en: "Words of Malachi",
    tag: { zh: "十分之一與以利亞", en: "Tithes and Elijah" },
    role: { zh: "基督口述瑪拉基 3–4 章（24–25 章）", en: "Christ gives them Malachi 3–4 (chs. 24–25)" },
    ch: [24, 25],
    passages: ["24:1-18", "25:1-6"],
    moves: [
      { zh: "天窗傾福", en: "Windows of Heaven", ref: "24:10",
        dzh: "把十分之一全送入倉庫，看我是否為你們敞開天上的窗戶。",
        den: "Bring ye all the tithes into the storehouse, that there may be meat in my house" },
      { zh: "以利亞將至", en: "Elijah Will Come", ref: "25:5",
        dzh: "主大而可畏的日子來到之前，我要差先知以利亞到你們那裡。",
        den: "I will send you Elijah the prophet before the coming of the great and dreadful day of the Lord" }
    ],
    traits: [
      { k: "identity", zh: "與瑪拉基書 3–4 章相同", en: "Parallels Malachi 3–4" },
      { k: "strength", zh: "父子之心彼此轉回", en: "Hearts of fathers and children turn" }
    ],
    lesson: {
      zh: "章中問：人豈可搶奪神？又應許天上的窗戶打開。最後把父子之心轉回。給予與和解常是一起的：打開手，也打開心。",
      en: "The chapter asks whether a man will rob God and promises open windows; it ends with hearts turned between fathers and children. Giving and reconciling go together: open the hand and the heart."
    },
    quote: { ref: "25:6",
      zh: "使父親的心轉向兒女，兒女的心轉向父親",
      en: "turn the heart of the fathers to the children, and the heart of the children to their fathers" },
    keyVerses: ["24:8", "24:10", "25:1", "25:5", "25:6"],
    intro: {
      zh: "舊約末章的迴響（25 章）。",
      en: "An echo of the Old Testament’s last chapter (ch. 25)."
    },
    tip: {
      zh: "對照瑪拉基書 3:8-10、4:5-6。",
      en: "Compare Malachi 3:8–10 and 4:5–6."
    },
    related: ["search_the_scriptures", "loosed_tongues_of_children"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "loosed_tongues_of_children", book: "bom-3nephi", no: 19, kind: "other", type: "love", rarity: 3,
    zh: "孩童開口", en: "Children Speak",
    tag: { zh: "嬰孩說奇事", en: "Babes Utter Marvels" },
    role: { zh: "被基督開口的孩子（26 章）", en: "Children whose tongues are loosed (ch. 26)" },
    ch: [26],
    passages: ["26:13-16"],
    moves: [
      { zh: "舌頭鬆開", en: "Tongues Loosed", ref: "26:14",
        dzh: "他開了孩子的舌頭，他們向父親說出偉大奇妙的事。",
        den: "he did loose their tongues, and they did speak unto their fathers great and marvelous things" },
      { zh: "嬰孩發言", en: "Babes Open Mouths", ref: "26:16",
        dzh: "連嬰孩也開口說奇妙的事。",
        den: "even babes did open their mouths and utter marvelous things" }
    ],
    traits: [
      { k: "strength", zh: "最小的也有聲音", en: "Even the smallest have a voice" },
      { k: "identity", zh: "內容被禁止寫下", en: "Their words were not to be written" }
    ],
    lesson: {
      zh: "大人聽孩子說話——這次是孩子教導父母。書刻意不記下他們說甚麼。有些聖事不需公開；但請聽孩子說話。",
      en: "For once the fathers listen to the children. The book purposely leaves their words unwritten. Some holy things need not be published, but do listen to children."
    },
    quote: { ref: "26:16",
      zh: "嬰孩開口說奇妙的事",
      en: "even babes did open their mouths and utter marvelous things" },
    keyVerses: ["26:14", "26:16"],
    intro: {
      zh: "無字的啟示（26:16）。",
      en: "Words left unwritten (26:16)."
    },
    tip: {
      zh: "對照詩篇 8:2。",
      en: "Compare Psalm 8:2."
    },
    related: ["little_ones_at_bountiful", "in_the_name_of_christ"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "in_the_name_of_christ", book: "bom-3nephi", no: 20, kind: "other", type: "faith", rarity: 4,
    zh: "以基督之名", en: "In My Name",
    tag: { zh: "你們當像我", en: "Even as I Am" },
    role: { zh: "教會名稱與福音（27 章）", en: "The church’s name and gospel (ch. 27)" },
    ch: [27],
    passages: ["27:1-22"],
    moves: [
      { zh: "以我名為教會", en: "My Church", ref: "27:8",
        dzh: "若以我的名立，建在我的福音上，就是我的教會。",
        den: "if it be called in my name then it is my church, if it so be that they are built upon my gospel." },
      { zh: "要像我一樣", en: "What Manner of Men", ref: "27:27",
        dzh: "你們應當是怎樣的人呢？應當像我。",
        den: "what manner of men ought ye to be? Verily I say unto you, even as I am." }
    ],
    traits: [
      { k: "identity", zh: "福音是遵行父的旨意", en: "The gospel: he came to do the Father’s will" },
      { k: "strength", zh: "名字與行為相稱", en: "The name must match the life" }
    ],
    lesson: {
      zh: "門徒爭論教會該叫甚麼。基督答：叫我的名，建在我的福音上。名稱是表面，標準是「像我」。問自己：我掛的名和我的行為一致嗎？",
      en: "The disciples dispute what to call the church. He answers: by my name, built on my gospel. A name is the surface; the measure is to be as he is. Does your life match the name you bear?"
    },
    quote: { ref: "27:27",
      zh: "你們應當像我一樣",
      en: "Verily I say unto you, even as I am." },
    keyVerses: ["27:8", "27:13", "27:20", "27:27"],
    intro: {
      zh: "名與實（27:27）。",
      en: "Name and likeness (27:27)."
    },
    tip: {
      zh: "對照約翰一書 2:6。",
      en: "Compare 1 John 2:6."
    },
    related: ["loosed_tongues_of_children", "three_disciples_who_tarry"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "three_disciples_who_tarry", book: "bom-3nephi", no: 21, kind: "person", type: "heaven", rarity: 4,
    zh: "三位留下的門徒", en: "The Three Who Tarry",
    tag: { zh: "不嘗死味", en: "Never Taste of Death" },
    role: { zh: "求留世上領人歸主（28 章）", en: "Asking to stay and bring souls (ch. 28)" },
    ch: [28],
    passages: ["28:1-40"],
    moves: [
      { zh: "特別的應許", en: "No Taste of Death", ref: "28:7",
        dzh: "你們更有福，因為你們永不嘗死亡的滋味。",
        den: "ye shall never taste of death" },
      { zh: "一霎改變", en: "In a Twinkling", ref: "28:8",
        dzh: "我榮耀再來時，你們必在一霎之間變化為不朽。",
        den: "ye shall be changed in the twinkling of an eye from mortality to immortality" }
    ],
    traits: [
      { k: "strength", zh: "所求是領人歸向基督", en: "Desire only to bring souls to him" },
      { k: "identity", zh: "類似約翰福音 21:22", en: "Echoes John 21:22" }
    ],
    lesson: {
      zh: "其他九人求盡快到天上，三人卻猶豫、心願被看透：想留下帶領人歸向基督直到末了。渴望不同，同樣蒙愛。你最深的願望是甚麼？",
      en: "Nine ask to come soon to him; three hold back, and he sees their wish: to stay and bring souls while the world stands. Different desires, equal love. What is your deepest one?"
    },
    quote: { ref: "28:9",
      zh: "你們所願的是把人的靈魂帶到我面前",
      en: "ye have desired that ye might bring the souls of men unto me" },
    keyVerses: ["28:2", "28:7", "28:8", "28:9"],
    intro: {
      zh: "願意多受苦留下（28:9）。",
      en: "Choosing to stay on (28:9)."
    },
    tip: {
      zh: "對照腓立比書 1:23-24 保羅的兩難。",
      en: "Compare Paul’s dilemma in Philippians 1:23–24."
    },
    related: ["prayer_of_the_twelve", "warning_to_the_nations"]
  },

  // ── 022 ──────────────────────────────────────────────────────────────────
  {
    id: "warning_to_the_nations", book: "bom-3nephi", no: 22, kind: "other", type: "vision", rarity: 2,
    zh: "對外邦人的呼喚", en: "A Call to the Nations",
    tag: { zh: "悔改歸向我", en: "Turn and Come" },
    role: { zh: "摩爾門的結語（29–30 章）", en: "Mormon’s closing (chs. 29–30)" },
    ch: [29, 30],
    passages: ["29:1-9", "30:1-2"],
    moves: [
      { zh: "不可輕看", en: "Do Not Spurn", ref: "29:4",
        dzh: "你們看見這些話傳出時，若輕看主的作為，祂的公義很快臨到。",
        den: "if ye shall spurn at his doings he will cause that it shall soon overtake you." },
      { zh: "回轉認罪", en: "Turn from Evil", ref: "30:2",
        dzh: "外邦人啊，離開惡道，悔改一切虛謊、仇恨和紛爭。",
        den: "Turn, all ye Gentiles, from your wicked ways; and repent of your evil doings" }
    ],
    traits: [
      { k: "identity", zh: "向後世讀者說話", en: "Addresses readers to come" },
      { k: "strength", zh: "警告之後仍是邀請", en: "Warning ends in invitation" }
    ],
    lesson: {
      zh: "末章列出謊言、忌妒、紛爭和偶像崇拜，然後說：到我這裡來受洗、得赦免。嚴厲的清單以歡迎收尾。自省不是為了定罪，是為了回家。",
      en: "The last chapter lists lying, envy, strife and idolatry and then says come, be baptized and forgiven. A stern list ends in welcome. Self-examination is for coming home, not for despair."
    },
    quote: { ref: "30:2",
      zh: "離開惡道，悔改你們的惡行",
      en: "repent of your evil doings" },
    keyVerses: ["29:1", "29:4", "30:2"],
    intro: {
      zh: "全書的結尾呼召（30:2）。",
      en: "The closing call (30:2)."
    },
    tip: {
      zh: "對照啟示錄 22:17 的邀請。",
      en: "Compare the invitation of Revelation 22:17."
    },
    related: ["three_disciples_who_tarry", "voice_in_the_darkness"]
  }
);
