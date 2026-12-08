// 摩爾門經人物卡 · 雅各書 (Jacob) — book info + cards.
// Verse text comes from data/bom-jacob.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// (雅各, 歇雷, 徐納斯 …).
// Flagged rather than decided: the plural-marriage verses (2:23–30) and the Church's own history of the practice, the
// "looking beyond the mark" verses about the Jews (4:14–17), the Zenos allegory's identification of the trees, and Sherem's sign.

window.BOOKS.push({
  id: "bom-jacob",
  zh: "雅各書", en: "Jacob", abbr: { zh: "雅", en: "Jacob" },
  order: 69, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Jacob",
  enOnly: true, official: "jacob",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 7,
  fan: ["jacob_the_priest", "olive_tree_allegory", "sherem"],
  summary: {
    zh: "雅各書是尼腓的弟弟雅各的紀錄。尼腓晚年把小片交給他，吩咐他只記最重要的事。書中說，尼腓去世後，人民立了王，也漸漸富裕、驕傲（第 1–2 章）。雅各在聖殿講道，責備驕傲與對財富的貪愛，並講到婚姻的忠貞與（書中所說的）一夫一妻（第 2–3 章），也向「心裡純潔的人」說話。他勸人不要「看過了標竿」（第 4 章），並引用先知徐納斯的長篇橄欖樹比喻，描寫神如何一再看顧以色列家（第 5–6 章）。最後，有一個叫歇雷的人否認基督，要求神蹟，被擊倒後承認錯誤（第 7 章）。雅各以「我向你們告別」結束，把頁片交給兒子以挪士。",
    en: "Jacob is the record of Nephi’s younger brother Jacob. In his old age Nephi gave him the small plates and told him to record only the most important things. The book says that after Nephi’s death the people crowned a king and grew wealthy and proud (chs. 1–2). Jacob preaches in the temple, rebuking pride and love of wealth and speaking about marital faithfulness and (as the book puts it) monogamy (chs. 2–3), and addressing “the pure in heart.” He urges people not to “look beyond the mark” (ch. 4) and quotes the prophet Zenos’s long allegory of the olive tree, which pictures how God again and again tends the house of Israel (chs. 5–6). Finally a man named Sherem denies Christ, demands a sign, and after being struck down confesses his error (ch. 7). Jacob ends with “I bid you farewell” and hands the plates to his son Enos."
  },
  outline: [
    { zh: "雅各領受小片；尼腓去世，人民立王", en: "Jacob receives the small plates; Nephi dies and the people choose a king" },
    { zh: "雅各在聖殿講道：財富與驕傲", en: "Jacob’s temple sermon: riches and pride" },
    { zh: "心裡純潔的人；警告不要放縱", en: "The pure in heart; a warning against uncleanness" },
    { zh: "不要看過了標竿；猶太人與基石", en: "Not looking beyond the mark; the Jews and the stone" },
    { zh: "徐納斯的橄欖樹比喻", en: "Zenos’s allegory of the olive tree" },
    { zh: "比喻的應用與勸勉", en: "The allegory applied; an invitation" },
    { zh: "歇雷與雅各；雅各的告別", en: "Sherem and Jacob; Jacob’s farewell" }
  ],
  notes: {
    zh: "小提示：雅各書 5 章的橄欖樹比喻，是摩爾門經中最長的一個比喻，書中說它引自徐納斯，一位聖經中沒有記載的先知；這個比喻的長度與細節常讓初讀者卻步，可以先讀 5:1-14 與 5:70-77，抓住大意：園主不斷照顧他的樹，不願意放棄。雅各書 2:23-30 是書中講到一夫多妻的段落，需要對照末世聖徒教會 19 世紀的歷史來讀。",
    en: "Good to know: the olive-tree allegory of Jacob 5 is the longest parable in the Book of Mormon; the book says it is quoted from Zenos, a prophet not recorded in the Bible. Its length and detail often put first-time readers off; start with 5:1–14 and 5:70–77 to catch the sense: the owner keeps tending his tree and will not give up. Jacob 2:23–30 is the passage on plural marriage and has to be read alongside the Latter-day Saint Church’s nineteenth-century history."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "jacob_the_priest", book: "bom-jacob", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "祭司雅各", en: "Jacob the Priest",
    tag: { zh: "我來到聖殿，向你們宣講神的話", en: "I Come up into the Temple to Declare the Word of God" },
    role: { zh: "尼腓的弟弟，小片的記錄者（雅各書）", en: "Nephi’s brother, keeper of the small plates (the Book of Jacob)" },
    ch: [1, 2, 3, 4, 6, 7],
    passages: ["1:1-8", "2:1-3", "6:11-13", "7:26-27"],
    moves: [
      { zh: "尼腓交給我小片", en: "Nephi Gave Me the Small Plates", ref: "1:1",
        dzh: "尼腓吩咐我，要我記錄小片上的事。",
        den: "Nephi gave me, Jacob, a commandment concerning the small plates, upon which these things are engraven." },
      { zh: "為你們的靈魂憂慮", en: "Weighed Down with Anxiety for Your Souls", ref: "2:3",
        dzh: "我今天為你們靈魂的福祉，比以往更加憂慮、更加渴望。",
        den: "I this day am weighed down with much more desire and anxiety for the welfare of your souls than I have hitherto been." }
    ],
    traits: [
      { k: "strength", zh: "看重責任：「按著我對神的責任，謹慎地盡我的職分」（2:2）", en: "Takes his duty seriously: “to magnify mine office with soberness” (2:2)" },
      { k: "weakness", zh: "他的講章常常令人不安，因為他得說人們不想聽的話（2:3；2:23）", en: "His sermons are uncomfortable because he must say what people do not want to hear (2:3; 2:23)" }
    ],
    lesson: {
      zh: "雅各是尼腓的弟弟，在曠野出生，是尼腓一書與二書中少見的、沒有被兄長欺負的那一個。尼腓老了，把小片交給他，吩咐他只寫「最寶貴的事」（1:1-4）。他被祝聖為祭司與教師（尼腓二書 5:26），書中說，他在人民中「盡力做事」，也因此背上責任：「以免我的衣服沾上你們的罪」（2:2）。他最著名的講章，是聖殿裡的一次講道：他憂慮人民變得驕傲、貪愛財富、放縱，他說：「我為你們靈魂的福祉，比以往更加憂慮」（2:3）。他講完了，說：「我向你們告別，直到我在神面前的審判臺前與你們相見」（6:13）。",
      en: "Jacob is Nephi’s younger brother, born in the wilderness. When Nephi is old he gives Jacob the small plates and tells him to write only “the things which I considered to be most precious” (1:1–4). Jacob was consecrated a priest and teacher (2 Nephi 5:26), and the book says he “labored diligently” among the people, which brought a duty: “that I might rid my garments of your sins” (2:2). His best-known talk is a sermon in the temple: he worries that the people have become proud, love wealth and have grown loose, and says, “I am weighed down with much more desire and anxiety for the welfare of your souls than I have hitherto been” (2:3). When he finishes he says, “I bid you farewell, until I shall meet you before the pleasing bar of God” (6:13)."
    },
    quote: { ref: "2:2",
      zh: "按著我對神的責任，謹慎地盡我的職分",
      en: "according to the responsibility which I am under to God, to magnify mine office with soberness" },
    keyVerses: ["1:1", "1:2", "1:8", "2:2", "2:3", "6:12", "6:13", "7:26", "7:27"],
    intro: {
      zh: "「我雅各……按著我對神的責任，謹慎地盡我的職分……今天來到聖殿，向你們宣講神的話。」（2:2）雅各書是接在尼腓二書之後的小片紀錄，時間跨度很長（約 55 年至更後）。他與創世記的雅各同名，但是不同的人。「聖殿」指尼腓人在尼腓所建的聖殿（尼腓二書 5:16）。",
      en: "“I, Jacob, according to the responsibility which I am under to God, to magnify mine office with soberness … I come up into the temple this day that I might declare unto you the word of God” (2:2). Jacob follows 2 Nephi as part of the small plates and covers a long span of years. He shares a name with Genesis’s Jacob but is a different person. “The temple” is the one Nephi built (2 Nephi 5:16)."
    },
    tip: {
      zh: "雅各與創世記的雅各同名，但不是同一個人；他的講章在聖殿中發表，聖殿是尼腓所建（尼腓二書 5:16）；他受尼腓的吩咐，只記錄最寶貴的事。",
      en: "Jacob shares a name with Genesis’s Jacob but is a different person; his sermons are delivered in the temple Nephi built (2 Nephi 5:16); Nephi told him to record only the most precious things."
    },
    related: ["riches_and_pride", "olive_tree_allegory", "sherem", "nephi_dies_and_the_kings"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "nephi_dies_and_the_kings", book: "bom-jacob", no: 2, kind: "other", type: "power", rarity: 3,
    zh: "尼腓去世，人民立王", en: "Nephi Dies and a King Is Anointed",
    tag: { zh: "他曾用拉班的劍保衛他們", en: "He Had Wielded the Sword of Laban in Their Defence" },
    role: { zh: "尼腓的繼承（1:9-14）", en: "Nephi’s succession (1:9–14)" },
    ch: [1],
    passages: ["1:9-14"],
    moves: [
      { zh: "他膏立一人作王", en: "He Anointed a Man to Be a King", ref: "1:9",
        dzh: "尼腓年紀老了，知道自己不久將死，就膏立一人作人民的王與統治者。",
        den: "Now Nephi began to be old, and he saw that he must soon die; wherefore, he anointed a man to be a king and a ruler over his people" },
      { zh: "第二尼腓、第三尼腓", en: "Second Nephi, Third Nephi", ref: "1:11",
        dzh: "後來繼位的王，人民都稱為「第二尼腓」「第三尼腓」，以紀念他。",
        den: "whoso should reign in his stead were called by the people, second Nephi, third Nephi, and so forth" }
    ],
    traits: [
      { k: "strength", zh: "人民深愛尼腓，「他曾是他們偉大的保護者」（1:10）", en: "The people loved Nephi, “a great protector for them” (1:10)" },
      { k: "weakness", zh: "他的角色從先知轉為王的稱號，權力問題埋下伏筆（1:9-11）", en: "His role passes to a royal title, laying a seed for questions of power (1:9–11)" }
    ],
    lesson: {
      zh: "尼腓老了，知道自己快死，就膏立一個人作王與統治者。人民非常愛他，「他曾是人民偉大的保護者，曾用拉班的劍保衛他們，一生為他們的福祉勞苦」（1:10），所以後來每一位繼位的王，不論本名是甚麼，都被稱為「第二尼腓」「第三尼腓」（1:11）。這是個關於紀念的小段落：一個名字成為一個職位。它也讓人想到聖經中人民要求立王的故事（撒母耳記上 8 章）。",
      en: "Nephi is old and knows he will soon die, so he anoints a man to be king and ruler. The people loved him greatly: “he having been a great protector for them, having wielded the sword of Laban in their defence, and having labored in all his days for their welfare” (1:10), so every king who followed, whatever his own name, was called “second Nephi, third Nephi” (1:11). It is a small passage about remembrance: a name becomes an office. It also recalls the Bible’s story of the people asking for a king (1 Samuel 8)."
    },
    quote: { ref: "1:10",
      zh: "他曾用拉班的劍保衛他們，一生為他們的福祉勞苦",
      en: "having wielded the sword of Laban in their defence, and having labored in all his days for their welfare" },
    keyVerses: ["1:9", "1:10", "1:11", "1:14"],
    intro: {
      zh: "「他曾用拉班的劍保衛他們，一生為他們的福祉勞苦。」（1:10）這一段說，王位的稱號是以尼腓的名字連結的，連同「拉班的劍」（尼腓一書 4 章）這個物件，被當作權柄的象徵。書中沒有說尼腓去世的確切年代，只說時間是離開耶路撒冷後約五十五年（1:1）。",
      en: "“Having wielded the sword of Laban in their defence, and having labored in all his days for their welfare” (1:10). The passage says the title of king was tied to Nephi’s name, with the “sword of Laban” (1 Nephi 4) as a token of authority. The book does not give Nephi’s exact death date, only that it was about fifty-five years after leaving Jerusalem (1:1)."
    },
    tip: {
      zh: "這一段說王位稱號與尼腓的名字連結，「拉班的劍」被當作權柄的象徵；書中只說尼腓去世的時間約在離開耶路撒冷後五十五年。",
      en: "The passage ties the royal title to Nephi’s name, with the sword of Laban as a token of authority; the book only says Nephi died about fifty-five years after leaving Jerusalem."
    },
    related: ["jacob_the_priest", "riches_and_pride", "farewell_of_jacob", "sherem"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "riches_and_pride", book: "bom-jacob", no: 3, kind: "other", type: "scheme", rarity: 3,
    zh: "財富與驕傲", en: "Riches and Pride",
    tag: { zh: "在你們尋求財富之前，先尋求神的國", en: "Before Ye Seek for Riches, Seek Ye for the Kingdom of God" },
    role: { zh: "雅各的聖殿講道（2:12-21）", en: "Jacob’s temple sermon (2:12–21)" },
    ch: [2],
    passages: ["2:12-21"],
    moves: [
      { zh: "心裡的驕傲", en: "Lifted Up in the Pride of Your Hearts", ref: "2:13",
        dzh: "你們中間有些人得的財富比弟兄們多，就在心裡驕傲起來，昂著頭，因為衣服華貴。",
        den: "some of you have obtained more abundantly than that of your brethren ye are lifted up in the pride of your hearts" },
      { zh: "為了行善而求財富", en: "Seek Riches to Do Good", ref: "2:19",
        dzh: "你們有了在基督裡的盼望之後，若尋求財富，就是為了行善：給赤身的衣穿，給飢餓的食物。",
        den: "ye shall obtain riches, if ye seek them; and ye will seek them for the intent to do good—to clothe the naked, and to feed the hungry" }
    ],
    traits: [
      { k: "strength", zh: "給財富一個次序：先尋求神的國，再談財富（2:18）", en: "Gives wealth an order: first God’s kingdom, then riches (2:18)" },
      { k: "weakness", zh: "他指出人們因為貧富比較而輕看弟兄（2:13）", en: "He shows people looking down on their brothers over wealth (2:13)" }
    ],
    lesson: {
      zh: "雅各看見人民富裕了，也開始比較：有些人「昂著頭，因為衣服華貴，並且逼迫弟兄，因為你們以為自己比他們好」（2:13）。他說：「要像對待自己一樣，對待你們的弟兄，對所有人要親切，慷慨用你們的財物，使他們也和你們一樣富有」（2:17）。接著是整段最有名的一句：「但在你們尋求財富之前，先尋求神的國」（2:18）。他並沒有說財富不好；他說，若有了在基督裡的盼望，就能為了行善而求財富：給赤身的衣穿，給飢餓的食物，釋放被擄的，醫治病痛的（2:19）。這與聖經中耶穌在馬太福音 6:33 的話相近。",
      en: "Jacob sees the people grown rich and beginning to compare: some “wear stiff necks and high heads because of the costliness of your apparel, and persecute your brethren, because ye suppose that ye are better than they” (2:13). He says, “Think of your brethren like unto yourselves, and be familiar with all and free with your substance, that they may be rich like unto you” (2:17). Then the best-known line of the passage: “But before ye seek for riches, seek ye for the kingdom of God” (2:18). He does not say wealth is bad; he says that with a hope in Christ one can seek riches for doing good: to clothe the naked, feed the hungry, free the captive, relieve the sick (2:19). It is close to Jesus’s word in Matthew 6:33."
    },
    quote: { ref: "2:18",
      zh: "但在你們尋求財富之前，先尋求神的國",
      en: "before ye seek for riches, seek ye for the kingdom of God" },
    keyVerses: ["2:12", "2:13", "2:17", "2:18", "2:19", "2:21"],
    intro: {
      zh: "「但在你們尋求財富之前，先尋求神的國。」（2:18）雅各的講道，是對人民的興旺與隨之而來的驕傲說的，與先知書中對富人的責備（阿摩司書 6:4-7）以及耶穌的教導（馬太福音 6:19-33）相近。2:21 還提到，神看每個人都同樣寶貴：「這一個人與那一個人，在祂眼中同樣寶貴」。",
      en: "“Before ye seek for riches, seek ye for the kingdom of God” (2:18). Jacob’s sermon addresses the people’s prosperity and the pride that follows, like the prophets’ rebukes of the rich (Amos 6:4–7) and Jesus’s teaching (Matthew 6:19–33). 2:21 adds that God sees everyone as equally precious: “the one being is as precious in his sight as the other.”"
    },
    tip: {
      zh: "這段講道與阿摩司書 6:4-7、馬太福音 6:19-33 的教導相近；2:21 說每個人在神眼中同樣寶貴。",
      en: "This sermon is close to Amos 6:4–7 and Matthew 6:19–33; 2:21 says everyone is equally precious in God’s sight."
    },
    related: ["jacob_the_priest", "chastity_and_the_hearts_of_the_pure", "pure_in_heart", "nephi_dies_and_the_kings"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "chastity_and_the_hearts_of_the_pure", book: "bom-jacob", no: 4, kind: "other", type: "scheme", rarity: 3,
    zh: "婦女的貞潔", en: "The Chastity of Women",
    tag: { zh: "我，主神，喜悅婦女的貞潔", en: "I, the Lord God, Delight in the Chastity of Women" },
    role: { zh: "雅各講到婚姻的段落（2:22-35）", en: "Jacob’s passage on marriage (2:22–35)" },
    ch: [2],
    passages: ["2:22-35"],
    moves: [
      { zh: "我喜悅婦女的貞潔", en: "I Delight in the Chastity of Women", ref: "2:28",
        dzh: "因為我，主神，喜悅婦女的貞潔；淫亂在我面前是可憎的。",
        den: "For I, the Lord God, delight in the chastity of women. And whoredoms are an abomination before me; thus saith the Lord of Hosts." },
      { zh: "除非我吩咐", en: "Otherwise They Shall Hearken", ref: "2:30",
        dzh: "若我願意為自己興起後裔，我會吩咐我的人民；不然，他們就要聽從這些話。",
        den: "if I will, saith the Lord of Hosts, raise up seed unto me, I will command my people; otherwise they shall hearken unto these things." }
    ],
    traits: [
      { k: "strength", zh: "替被傷害的婦女與兒童說話：「你們使她們心碎」（2:35）", en: "Speaks for wounded women and children: “ye have broken the hearts of your tender wives” (2:35)" },
      { k: "weakness", zh: "2:30 的「除非」，是這一段最難讀、也最被討論的一句", en: "The “otherwise” of 2:30 is the hardest and most discussed line here" }
    ],
    lesson: {
      zh: "雅各責備人民，其中有些人像聖經中的大衛與所羅門那樣，有多個妻子與妾，他說，那在主面前是「可憎的」（2:24）。他轉述主的話：「我，主神，喜悅婦女的貞潔」（2:28）；他說，主聽見了「這民中婦女的哀哭與兒女的傷痛」（2:31-35）。然後是 2:30 的「除非」：「若我願意興起後裔，我會吩咐我的人民；不然，他們就要聽從這些話」。末世聖徒教會在 19 世紀曾實行一夫多妻（1890、1904 年宣布停止），這節常被用來說明：一夫一妻是原則，多妻只在主特別吩咐時才有；教會外的讀者也對這節有不同的解釋。這一段是這一卷書裡最需要對照歷史來讀的段落。",
      en: "Jacob rebukes people, some of whom, like David and Solomon in the Bible, had many wives and concubines; he says it is “abominable” before the Lord (2:24). He relays the Lord’s word: “I, the Lord God, delight in the chastity of women” (2:28); he says the Lord has heard “the mourning of the daughters of my people, and … the sorrow of their children” (2:31–35). Then comes the “otherwise” of 2:30: “if I will … raise up seed unto me, I will command my people; otherwise they shall hearken unto these things.” The Church practiced plural marriage in the nineteenth century (ended by declarations in 1890 and 1904), and this verse is often cited to say monogamy is the rule and plural marriage only when specially commanded; readers outside the Church interpret it differently. This is the passage in the book that most needs to be read alongside history."
    },
    quote: { ref: "2:28",
      zh: "我，主神，喜悅婦女的貞潔",
      en: "I, the Lord God, delight in the chastity of women" },
    keyVerses: ["2:23", "2:24", "2:27", "2:28", "2:30", "2:31", "2:35"],
    intro: {
      zh: "「因為我，主神，喜悅婦女的貞潔。」（2:28）2:30 的「除非」，在末世聖徒教會 19 世紀的多妻制度（教義與聖約第 132 篇）與 1890 年的《宣言》、2014 年教會網站的〈多妻制〉文章中，都被討論；教會外的讀者與歷史學者看法不一。本站只如實記下經文，並提醒這一段需要對照歷史來讀。",
      en: "“For I, the Lord God, delight in the chastity of women” (2:28). The “otherwise” of 2:30 is discussed in connection with the Church’s nineteenth-century plural marriage (Doctrine and Covenants 132), the 1890 Manifesto and the Church’s own essays on the subject; readers and historians outside the Church differ. This site only records the text and reminds readers that this passage needs history alongside it."
    },
    tip: {
      zh: "2:30 的「除非」，在末世聖徒教會 19 世紀的多妻制度與 1890 年的《宣言》中都被討論，教會外的讀者與歷史學者看法不一；這一段需要對照歷史來讀。",
      en: "The “otherwise” of 2:30 is discussed in connection with the Church’s nineteenth-century plural marriage and the 1890 Manifesto, and readers and historians outside the Church differ; this passage needs history alongside it."
    },
    related: ["riches_and_pride", "pure_in_heart", "jacob_the_priest", "looking_beyond_the_mark"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "pure_in_heart", book: "bom-jacob", no: 5, kind: "other", type: "love", rarity: 3,
    zh: "心裡純潔的人", en: "The Pure in Heart",
    tag: { zh: "你們要抬起頭，享受祂的愛", en: "Lift Up Your Heads and Feast upon His Love" },
    role: { zh: "對受傷的人說話（3:1-3）", en: "Words to the wounded (3:1–3)" },
    ch: [3],
    passages: ["3:1-3"],
    moves: [
      { zh: "對心裡純潔的人說", en: "To You That Are Pure in Heart", ref: "3:1",
        dzh: "我雅各，要對你們心裡純潔的人說：以堅定的心仰望神，以極大的信心向祂禱告，祂必安慰你們。",
        den: "I, Jacob, would speak unto you that are pure in heart. Look unto God with firmness of mind, and pray unto him with exceeding faith" },
      { zh: "抬起頭來", en: "Lift Up Your Heads", ref: "3:2",
        dzh: "心裡純潔的人哪，要抬起頭，領受神悅耳的話，享受祂的愛。",
        den: "O all ye that are pure in heart, lift up your heads and receive the pleasing word of God, and feast upon his love" }
    ],
    traits: [
      { k: "strength", zh: "在嚴厲的責備之後，轉向受苦的人給予安慰（3:1）", en: "After stern rebukes, turns to the afflicted with comfort (3:1)" },
      { k: "weakness", zh: "這份安慰的條件是「心思堅定」，不是輕易就能做到（3:2）", en: "The comfort depends on “if your minds are firm,” which is not easy (3:2)" }
    ],
    lesson: {
      zh: "雅各前一節還在責備，這裡突然轉向另一群人：「我雅各，要對你們那些心裡純潔的人說」（3:1）。這是一個很溫柔的轉彎。他對那些被傷害的人（特別是前一章提到的被傷害的婦女與兒童）說：「以堅定的心仰望神，以極大的信心向祂禱告，祂必安慰你們的苦難，為你們伸冤，並降下公義，臨到那些想毀滅你們的人」（3:1）。接著是：「心裡純潔的人哪，要抬起頭，領受神悅耳的話，享受祂的愛；只要你們的心思堅定，你們永遠都可以」（3:2）。嚴厲的先知，也有柔軟的一面。",
      en: "Jacob has just been rebuking; here he turns suddenly to another group: “I, Jacob, would speak unto you that are pure in heart” (3:1). It is a very gentle turn. To those who have been wronged (especially the wives and children of the previous chapter) he says: “Look unto God with firmness of mind, and pray unto him with exceeding faith, and he will console you in your afflictions, and he will plead your cause, and send down justice upon those who seek your destruction” (3:1). Then: “O all ye that are pure in heart, lift up your heads and receive the pleasing word of God, and feast upon his love; for ye may, if your minds are firm, forever” (3:2). A stern prophet also has a tender side."
    },
    quote: { ref: "3:2",
      zh: "心裡純潔的人哪，要抬起頭，領受神悅耳的話，享受祂的愛",
      en: "O all ye that are pure in heart, lift up your heads and receive the pleasing word of God, and feast upon his love" },
    keyVerses: ["3:1", "3:2", "3:3"],
    intro: {
      zh: "「心裡純潔的人哪，要抬起頭，領受神悅耳的話，享受祂的愛。」（3:2）「心裡純潔的人」的說法與馬太福音 5:8（「清心的人有福了」）相近。這兩節是雅各書中最常被引為安慰的經文，也出現在許多末世聖徒教會的聖詩與演講中。",
      en: "“O all ye that are pure in heart, lift up your heads and receive the pleasing word of God, and feast upon his love” (3:2). “Pure in heart” is close to Matthew 5:8 (“Blessed are the pure in heart”). These two verses are the most often cited comfort in Jacob and appear in many Latter-day Saint hymns and talks."
    },
    tip: {
      zh: "「心裡純潔的人」與馬太福音 5:8 的「清心的人」相近；這兩節是雅各書中最常被引為安慰的經文。",
      en: "“Pure in heart” is close to Matthew 5:8; these two verses are the most often cited comfort in Jacob."
    },
    related: ["chastity_and_the_hearts_of_the_pure", "riches_and_pride", "jacob_the_priest", "farewell_of_jacob"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "looking_beyond_the_mark", book: "bom-jacob", no: 6, kind: "other", type: "wisdom", rarity: 4,
    zh: "看過了標竿", en: "Looking Beyond the Mark",
    tag: { zh: "他們絆倒，因為拒絕了基石", en: "They Will Reject the Stone upon Which They Might Build" },
    role: { zh: "猶太人與基石（4:14-18）", en: "The Jews and the stone (4:14–18)" },
    ch: [4],
    passages: ["4:14-18"],
    moves: [
      { zh: "看過了標竿的瞎眼", en: "Blindness by Looking Beyond the Mark", ref: "4:14",
        dzh: "他們因瞎眼而必跌倒；這瞎眼，是因為看過了標竿。",
        den: "because of their blindness, which blindness came by looking beyond the mark, they must needs fall" },
      { zh: "大而最後、唯一穩固的根基", en: "The Only Sure Foundation", ref: "4:16",
        dzh: "但是，照著經文，這塊石頭要成為偉大、最後、唯一穩固的根基，猶太人可以在上面建造。",
        den: "according to the scriptures, this stone shall become the great, and the last, and the only sure foundation, upon which the Jews can build." }
    ],
    traits: [
      { k: "strength", zh: "他的警告也是自我提醒：「看過了標竿」的危險對每個人都在（4:14）", en: "His warning doubles as self-warning: the danger of “looking beyond the mark” is for everyone (4:14)" },
      { k: "weakness", zh: "這段話容易被誤解為對猶太人整體的論斷，歷史上曾被如此濫用", en: "The passage is easily misread as a judgment on Jews as a people, and has been misused so in history" }
    ],
    lesson: {
      zh: "雅各在這一章說，猶太人「是硬著頸項的民，輕看平實的話，殺害先知，尋求他們不能明白的事」（4:14）。他的結論是：「因為看過了標竿而瞎眼，他們必須跌倒」。「標竿」指簡單明白的福音；「看過了標竿」是追求更玄妙的東西而忽略了面前的真理。他說，猶太人會拒絕那塊本來可以建造的石頭（4:15），但「這塊石頭要成為偉大、最後、唯一穩固的根基，猶太人可以在上面建造」（4:16）。這段話的主題是警告：「看過了標竿」不是某一個民族的問題，也是每個人的問題。本站提醒：這段話說的是書中古代的猶太人，不能被讀為對今天猶太人的論斷；尼腓二書 29 章也責備外邦人對猶太人的惡待。",
      en: "In this chapter Jacob says the Jews “were a stiffnecked people; and they despised the words of plainness, and killed the prophets, and sought for things that they could not understand” (4:14). His conclusion: “because of their blindness, which blindness came by looking beyond the mark, they must needs fall.” The “mark” is the plain gospel; “looking beyond the mark” means chasing deeper things while missing the truth before one’s eyes. He says the Jews will reject the stone on which they might build (4:15), but “this stone shall become the great, and the last, and the only sure foundation, upon which the Jews can build” (4:16). The passage’s theme is warning: “looking beyond the mark” is not one people’s problem but everyone’s. A note: these verses speak of the ancient Jews in the book’s setting and cannot be read as a judgment of Jewish people today; 2 Nephi 29 also rebukes the Gentiles for their treatment of the Jews."
    },
    quote: { ref: "4:14",
      zh: "他們因瞎眼而必跌倒；這瞎眼，是因為看過了標竿",
      en: "because of their blindness, which blindness came by looking beyond the mark, they must needs fall" },
    keyVerses: ["4:14", "4:15", "4:16", "4:17", "4:18"],
    intro: {
      zh: "「他們因瞎眼而必跌倒；這瞎眼，是因為看過了標竿。」（4:14）「基石」的說法來自詩篇 118:22 與新約（彼得前書 2:6-8，使徒行傳 4:11）。4:14-18 的警告，不應該被當作對今天猶太人的評斷；尼腓二書 29:4-5 責備外邦人詛咒、憎恨猶太人，可與這段並讀。",
      en: "“Because of their blindness, which blindness came by looking beyond the mark, they must needs fall” (4:14). The “stone” language comes from Psalm 118:22 and the New Testament (1 Peter 2:6–8; Acts 4:11). The warning of 4:14–18 should not be taken as a judgment on Jewish people today; 2 Nephi 29:4–5, which rebukes the Gentiles for cursing and hating the Jews, can be read alongside it."
    },
    tip: {
      zh: "「基石」的說法來自詩篇 118:22 與新約；4:14-18 的警告不應該被當作對今天猶太人的評斷；尼腓二書 29:4-5 責備外邦人憎恨猶太人，可與這段並讀。",
      en: "The “stone” language comes from Psalm 118:22 and the New Testament; the warning of 4:14–18 should not be taken as a judgment on Jewish people today; 2 Nephi 29:4–5 rebukes Gentiles for hating Jews and can be read alongside."
    },
    related: ["jacob_the_priest", "olive_tree_allegory", "sherem", "chastity_and_the_hearts_of_the_pure"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "olive_tree_allegory", book: "bom-jacob", no: 7, kind: "other", type: "harvest", rarity: 5,
    zh: "橄欖樹的比喻", en: "The Allegory of the Olive Tree",
    tag: { zh: "這是我最後一次栽培我的葡萄園", en: "This Is the Last Time That I Shall Nourish My Vineyard" },
    role: { zh: "徐納斯的長篇比喻（5 章）", en: "Zenos’s long allegory (ch. 5)" },
    ch: [5, 6],
    passages: ["5:3-8", "5:70-77", "6:1-5"],
    moves: [
      { zh: "園生橄欖樹", en: "A Tame Olive-Tree", ref: "5:3",
        dzh: "我要把你以色列家，比作一棵園生的橄欖樹，有人把它栽在葡萄園裡養育；它長大、老了，開始衰敗。",
        den: "I will liken thee, O house of Israel, like unto a tame olive-tree, which a man took and nourished in his vineyard; and it grew, and waxed old, and began to decay." },
      { zh: "這是最後一次", en: "The Last Time", ref: "5:71",
        dzh: "園主對他們說：盡力在葡萄園裡工作吧；這是我最後一次栽培我的葡萄園，因為末期近了。",
        den: "this is the last time that I shall nourish my vineyard; for the end is nigh at hand, and the season speedily cometh" }
    ],
    traits: [
      { k: "strength", zh: "園主一次又一次不肯放棄：「我捨不得毀掉這棵樹」（5:11）", en: "The owner refuses again and again to give up: “it grieveth me that I should lose this tree” (5:11)" },
      { k: "weakness", zh: "比喻很長、意象繁複，各個樹與枝的對應，各讀者不盡相同", en: "The allegory is long and complex, and readers differ on what each tree and branch represents" }
    ],
    lesson: {
      zh: "雅各引用一位叫徐納斯的先知（聖經中沒有記載）的比喻：一個園主有一棵園生的橄欖樹，它漸漸老了、衰敗，他就修剪、嫁接野生橄欖樹的枝子，又把原來的枝子移到各處的園地。多年後，他一次次回來看，發現有的枝子結好果，有的結壞果，他說了好幾次：「我捨不得毀掉這棵樹」。最後他召來僕人，說：「這是我最後一次栽培我的葡萄園」（5:71），要把壞果收了，好果存起來。雅各說，這個比喻講的是以色列家：被分散、被嫁接，神一再看顧，不願意放棄。比喻裡園主與僕人「一同勞苦」，並且「與主同樂」（5:75）。",
      en: "Jacob quotes the allegory of a prophet named Zenos (not recorded in the Bible): a master has a tame olive tree that grows old and decays; he prunes it, grafts in branches of wild olive and moves the original branches to other parts of his vineyard. Over many years he returns again and again, finding some branches bear good fruit and some bad, and says several times, “it grieveth me that I should lose this tree.” At last he calls his servants and says, “this is the last time that I shall nourish my vineyard” (5:71), gathering the bad fruit and preserving the good. Jacob says the allegory is about the house of Israel: scattered, grafted, tended again and again by God who will not give up. In it the master and servants “labor with my might” together and rejoice with the Lord (5:75)."
    },
    quote: { ref: "5:3",
      zh: "我要把你以色列家，比作一棵園生的橄欖樹，有人把它栽在葡萄園裡養育",
      en: "I will liken thee, O house of Israel, like unto a tame olive-tree, which a man took and nourished in his vineyard" },
    keyVerses: ["5:1", "5:2", "5:3", "5:11", "5:70", "5:71", "5:75", "6:1", "6:4"],
    intro: {
      zh: "「這是我最後一次栽培我的葡萄園。」（5:71）橄欖樹的比喻與聖經中以賽亞書 5 章（葡萄園之歌）、耶利米書 11:16、何西阿書 14:6 與羅馬書 11 章（橄欖樹的接枝）相近。徐納斯在聖經中沒有記載，書中其他地方也引用他（尼腓一書 19:10；阿爾瑪書 33 章；希拉曼書 8:19）。園生與野生橄欖樹分別代表誰，書中的解釋（6 章，以及雅各書本身）與讀者的解釋有些差異。",
      en: "“This is the last time that I shall nourish my vineyard” (5:71). The olive allegory resembles Isaiah 5 (the song of the vineyard), Jeremiah 11:16, Hosea 14:6 and Romans 11 (the grafted olive tree). Zenos is not recorded in the Bible, and other places in the book also cite him (1 Nephi 19:10; Alma 33; Helaman 8:19). What the tame and wild olive trees each represent is explained in the book (ch. 6 and Jacob’s own words), and readers’ interpretations differ somewhat."
    },
    tip: {
      zh: "橄欖樹的比喻與以賽亞書 5 章、耶利米書 11:16、羅馬書 11 章相近；徐納斯在聖經中沒有記載；各個樹與枝的對應，書中的解釋與讀者的解釋有些差異。",
      en: "The allegory resembles Isaiah 5, Jeremiah 11:16 and Romans 11; Zenos is not recorded in the Bible; what each tree and branch represents is explained in the book and read somewhat differently by readers."
    },
    related: ["zenos_the_prophet", "jacob_the_priest", "looking_beyond_the_mark", "farewell_of_jacob"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "zenos_the_prophet", book: "bom-jacob", no: 8, kind: "person", type: "vision", rarity: 3,
    zh: "先知徐納斯", en: "Zenos the Prophet",
    tag: { zh: "聽哪，以色列家，聽我這主的先知所說的話", en: "Hearken, O Ye House of Israel, and Hear the Words of Me, a Prophet of the Lord" },
    role: { zh: "書中引用的一位聖經沒有記載的先知（5:1-2）", en: "A prophet cited in the book but not recorded in the Bible (5:1–2)" },
    ch: [5],
    passages: ["5:1-2"],
    moves: [
      { zh: "你們不記得徐納斯的話嗎？", en: "Do Ye Not Remember the Words of Zenos?", ref: "5:1",
        dzh: "我親愛的弟兄們，你們不記得讀過先知徐納斯對以色列家所說的話嗎？",
        den: "my brethren, do ye not remember to have read the words of the prophet Zenos, which he spake unto the house of Israel, saying:" },
      { zh: "聽主的先知所說的話", en: "The Words of a Prophet of the Lord", ref: "5:2",
        dzh: "聽哪，以色列家，聽我這主的先知所說的話。",
        den: "Hearken, O ye house of Israel, and hear the words of me, a prophet of the Lord." }
    ],
    traits: [
      { k: "strength", zh: "他的比喻被雅各整段引用，成為全書最長的比喻（5 章）", en: "His allegory is quoted whole by Jacob, the book’s longest (ch. 5)" },
      { k: "weakness", zh: "我們對他所知極少：只有書中的幾處引用", en: "We know very little about him: only a few citations in the book" }
    ],
    lesson: {
      zh: "徐納斯在聖經中沒有被記載；他的名字出現在摩爾門經的好幾個地方（尼腓一書 19:10、雅各書 5、阿爾瑪書 33、希拉曼書 8），書中說，他的話記在銅頁片上。雅各引用他，說：「你們不記得讀過先知徐納斯的話嗎？」（5:1），意思是這些話是尼腓人熟悉的經文。這張卡提醒我們：摩爾門經的世界有一部分，是建立在一份我們今天沒有的書上；這是信徒與教外學者看法分歧的地方：前者視為古代的真實文獻，後者視為書中的文學構成。",
      en: "Zenos is not recorded in the Bible; his name appears in several places in the Book of Mormon (1 Nephi 19:10, Jacob 5, Alma 33, Helaman 8), and the book says his words were on the brass plates. Jacob quotes him with “do ye not remember to have read the words of the prophet Zenos?” (5:1), implying these words were familiar scripture to the Nephites. This card reminds us that part of the Book of Mormon’s world rests on a book we do not have today, a point where believers and scholars outside the tradition differ: the former see an ancient real text, the latter a literary construction within the book."
    },
    quote: { ref: "5:2",
      zh: "聽哪，以色列家，聽我這主的先知所說的話",
      en: "Hearken, O ye house of Israel, and hear the words of me, a prophet of the Lord" },
    keyVerses: ["5:1", "5:2"],
    intro: {
      zh: "「聽哪，以色列家，聽我這主的先知所說的話。」（5:2）徐納斯的名字在書中出現多次，但聖經沒有這位先知；書中說他的話記載在銅頁片上，而銅頁片今天沒有流傳。信徒與學者對這位先知是否為歷史人物，看法不同。",
      en: "“Hearken, O ye house of Israel, and hear the words of me, a prophet of the Lord” (5:2). Zenos’s name appears several times in the book, but the Bible has no such prophet; the book says his words were on the brass plates, which have not survived. Believers and scholars differ on whether he was a historical figure."
    },
    tip: {
      zh: "徐納斯在聖經中沒有記載；書中說他的話在銅頁片上，銅頁片今天沒有流傳；信徒與學者對這位先知是否為歷史人物，看法不同。",
      en: "Zenos is not in the Bible; the book says his words were on the brass plates, which have not survived; believers and scholars differ on whether he was historical."
    },
    related: ["olive_tree_allegory", "jacob_the_priest", "looking_beyond_the_mark", "sherem"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "sherem", book: "bom-jacob", no: 9, kind: "person", type: "scheme", rarity: 4,
    zh: "歇雷", en: "Sherem",
    tag: { zh: "給我一個神蹟", en: "Show Me a Sign" },
    role: { zh: "否認基督的人（7:1-23）", en: "The man who denied Christ (7:1–23)" },
    ch: [7],
    passages: ["7:1-23"],
    moves: [
      { zh: "他說根本沒有基督", en: "He Said There Should Be No Christ", ref: "7:2",
        dzh: "他開始在人民中傳講，宣稱根本沒有基督。",
        den: "he began to preach among the people, and to declare unto them that there should be no Christ." },
      { zh: "給我一個神蹟", en: "Show Me a Sign", ref: "7:13",
        dzh: "他對我說：你既然對聖靈的能力知道那麼多，就給我顯一個神蹟吧。",
        den: "Show me a sign by this power of the Holy Ghost, in the which ye know so much." }
    ],
    traits: [
      { k: "strength", zh: "他博學，口才好，善於奉承（7:4）", en: "Learned, eloquent and good at flattery (7:4)" },
      { k: "weakness", zh: "他自己要求神蹟，結果被擊倒（7:13-15）", en: "He demands a sign and is struck down by it (7:13–15)" }
    ],
    lesson: {
      zh: "歇雷是書中第一個明顯否認基督的人。他「博學，通曉人民的語言，所以能運用大量的奉承與口才」（7:4），他傳講許多討人喜歡的話，想推翻基督的教義，也想動搖雅各的信心（7:3-5）。他說雅各把摩西的律法「變成對將在幾百年後降臨的人的敬拜」（7:7）。他要求雅各顯一個神蹟；神蹟發生後，歇雷被擊倒，沒有力氣；他承認自己被欺騙，並宣告基督的存在，對人民說了話，然後死去（7:15-20）。書中說，人民因此重新回到愛與平安中，查考經文（7:23）。這是一個關於「懷疑與要求證明」的故事，書中的結論很清楚：他為自己的否認付了代價。",
      en: "Sherem is the first person in the book to openly deny Christ. He “was learned, that he had a perfect knowledge of the language of the people; wherefore, he could use much flattery, and much power of speech” (7:4), preaching many flattering things to overthrow the doctrine of Christ and hoping to shake Jacob’s faith (7:3–5). He says Jacob has turned the law of Moses into “the worship of a being which ye say shall come many hundred years hence” (7:7). He demands a sign from Jacob; after the sign Sherem is struck down, loses strength, admits he was deceived, declares Christ’s existence to the people, and dies (7:15–20). The book says the people returned to love and peace and searched the scriptures (7:23). It is a story about doubt and demanding proof, and the book’s conclusion is clear: he paid for his denial."
    },
    quote: { ref: "7:2",
      zh: "他開始在人民中傳講，宣稱根本沒有基督",
      en: "he began to preach among the people, and to declare unto them that there should be no Christ" },
    keyVerses: ["7:1", "7:2", "7:4", "7:7", "7:13", "7:15", "7:19", "7:23"],
    intro: {
      zh: "「他開始在人民中傳講，宣稱根本沒有基督。」（7:2）歇雷的故事常與聖經中的巫師西門（使徒行傳 8）、以及所羅門王時代的假先知相比較。「要求神蹟」也見於福音書（馬太福音 12:38-39）。歇雷在書中的下場，書中的作者與讀者的反應不同：有人視為神的審判，有人視為戲劇性的敘事手法。",
      en: "“He began to preach among the people, and to declare unto them that there should be no Christ” (7:2). Sherem’s story is often compared with Simon the magician in the Bible (Acts 8) and with false prophets. Demanding a sign also appears in the Gospels (Matthew 12:38–39). Readers react differently to Sherem’s end: some see divine judgment, some a dramatic narrative device."
    },
    tip: {
      zh: "「要求神蹟」也見於福音書（馬太福音 12:38-39）；歇雷在書中的下場，有人視為神的審判，有人視為戲劇性的敘事手法。",
      en: "Demanding a sign also appears in the Gospels (Matthew 12:38–39); some see Sherem’s end as divine judgment, others as a dramatic narrative device."
    },
    related: ["jacob_the_priest", "looking_beyond_the_mark", "zenos_the_prophet", "farewell_of_jacob"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "farewell_of_jacob", book: "bom-jacob", no: 10, kind: "other", type: "heaven", rarity: 3,
    zh: "雅各的告別", en: "Jacob’s Farewell",
    tag: { zh: "要有智慧；我還能說甚麼呢？", en: "O Be Wise; What Can I Say More?" },
    role: { zh: "結束與交棒給以挪士（6:11-13；7:26-27）", en: "The close and the handing on to Enos (6:11–13; 7:26–27)" },
    ch: [6, 7],
    passages: ["6:11-13", "7:26-27"],
    moves: [
      { zh: "要有智慧", en: "O Be Wise", ref: "6:12",
        dzh: "要有智慧；我還能說甚麼呢？",
        den: "O be wise; what can I say more?" },
      { zh: "我對兒子以挪士說：拿著這些頁片", en: "Take These Plates", ref: "7:27",
        dzh: "我雅各知道自己不久就要進入墳墓，就對我兒子以挪士說：拿著這些頁片。",
        den: "I said unto my son Enos: Take these plates." }
    ],
    traits: [
      { k: "strength", zh: "他的結語很短：勸人悔改，然後放手（6:11-13）", en: "His closing is short: urge repentance, then let go (6:11–13)" },
      { k: "weakness", zh: "他也承認這個民族「生於憂患」，長期被拉曼人憎恨（7:26）", en: "He admits the people lived in distress, hated by the Lamanites (7:26)" }
    ],
    lesson: {
      zh: "雅各以一個很短的呼籲結束講道：「我親愛的弟兄們，要悔改，進入窄門，繼續走那窄路，直到得著永生」（6:11）。然後說：「要有智慧；我還能說甚麼呢？最後，我向你們告別，直到我在神悅人的審判臺前與你們相見」（6:12-13）。他在 7 章結束時，承認尼腓人的日子是一段流浪與憂患：「我們的日子像夢一樣過去……我們是孤單、嚴肅的民族，被趕出耶路撒冷的流浪者」（7:26）。他把頁片交給兒子以挪士，並說了「告別」（7:27）。這是一個老祭司的最後交棒。",
      en: "Jacob closes his sermon with a short appeal: “O then, my beloved brethren, repent ye, and enter in at the strait gate, and continue in the way which is narrow, until ye shall obtain eternal life” (6:11). Then: “O be wise; what can I say more? Finally, I bid you farewell, until I shall meet you before the pleasing bar of God” (6:12–13). Ending ch. 7 he admits the Nephites’ days were a wandering and a distress: “our lives passed away like as it were unto us a dream, we being a lonesome and a solemn people, wanderers cast out from Jerusalem” (7:26). He hands the plates to his son Enos and says farewell (7:27). It is an old priest’s last handing on."
    },
    quote: { ref: "6:13",
      zh: "我向你們告別，直到我在神悅人的審判臺前與你們相見",
      en: "I bid you farewell, until I shall meet you before the pleasing bar of God" },
    keyVerses: ["6:11", "6:12", "6:13", "7:26", "7:27"],
    intro: {
      zh: "「最後，我向你們告別，直到我在神悅人的審判臺前與你們相見。」（6:13）「悅人的審判臺」（pleasing bar）在書中也出現在摩羅乃書 10:34，是一個反覆出現的說法。接下來是以挪士書，由雅各的兒子以挪士接手記錄。",
      en: "“Finally, I bid you farewell, until I shall meet you before the pleasing bar of God” (6:13). “The pleasing bar” recurs in the book (Moroni 10:34). Next comes the Book of Enos, with Jacob’s son Enos taking up the record."
    },
    tip: {
      zh: "「悅人的審判臺」在書中也出現在摩羅乃書 10:34；接下來是以挪士書，由雅各的兒子以挪士接手記錄。",
      en: "“The pleasing bar” recurs in Moroni 10:34; the Book of Enos follows, with Jacob’s son taking up the record."
    },
    related: ["jacob_the_priest", "sherem", "nephi_dies_and_the_kings", "pure_in_heart"]
  }

);
