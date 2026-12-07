// 摩爾門經人物卡 · 尼腓一書 (1 Nephi) — book info + cards.
// Verse text comes from data/bom-1nephi.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// (尼腓, 李海, 撒拉亞, 拉曼, 雷米爾, 賽姆, 拉班, 卓倫, 以實瑪利, 利阿賀拿 …).
// Flagged rather than decided: the book's own account vs. outside scholarship on its origin, the killing of Laban (4:10–18),
// the identity of the "great and spacious building" and of the "church of the devil" (ch. 14), and the Isaiah chapters (20–21).

window.BOOKS.push({
  id: "bom-1nephi",
  zh: "尼腓一書", en: "1 Nephi", abbr: { zh: "尼一", en: "1 Ne" },
  order: 67, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The First Book of Nephi",
  enOnly: true, official: "1-ne",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 22,
  fan: ["nephi", "lehi", "tree_of_life"],
  summary: {
    zh: "根據書中的敘述，尼腓一書的故事始於約主前 600 年的耶路撒冷：先知李海在異象中得知這城將被毀，奉命帶著家人逃進曠野。他的小兒子尼腓是全書的作者，他與兄長們回耶路撒冷取得載有聖經經文的銅頁片，又接來以實瑪利一家。曠野中，李海看見生命樹的異象，尼腓也蒙神啟示看見更多；他們靠著利阿賀拿（一個像指南針的銅球）前行，經過饑餓、折斷的弓與兄長們的埋怨，終於在豐盛之地造了一艘船，渡海到達「應許地」。書中不斷出現的主題是：信靠主所吩咐的事、家人之間的衝突與寬恕，以及「主所吩咐的，祂必預備道路」（3:7）。",
    en: "According to the book’s own account, 1 Nephi begins in Jerusalem around 600 BC: the prophet Lehi learns in a vision that the city will be destroyed and is told to take his family into the wilderness. His younger son Nephi, the book’s author, returns with his brothers to obtain the brass plates, which carry scripture, and to bring Ishmael’s family along. In the wilderness Lehi sees the vision of the tree of life and Nephi is shown more; guided by the Liahona, a compass-like brass ball, they endure hunger, a broken bow and their older brothers’ complaints, until at Bountiful Nephi builds a ship and they cross the sea to “the promised land.” Recurring themes are trusting what the Lord commands, conflict and forgiveness within a family, and “the Lord giveth no commandments … save he shall prepare a way” (3:7)."
  },
  outline: [
    { zh: "尼腓開始寫紀錄；李海的異象，被猶太人嘲笑", en: "Nephi begins his record; Lehi’s vision and the mockery of the Jews" },
    { zh: "李海帶家人進入曠野；尼腓蒙召", en: "Lehi leads his family into the wilderness; Nephi’s calling" },
    { zh: "兄弟回耶路撒冷取銅頁片；拉班拒絕", en: "The brothers return for the brass plates; Laban refuses" },
    { zh: "尼腓取得銅頁片；卓倫加入", en: "Nephi obtains the plates; Zoram joins them" },
    { zh: "撒拉亞的埋怨與喜樂；銅頁片的內容", en: "Sariah’s complaint and joy; what the plates contain" },
    { zh: "尼腓寫屬神的事", en: "Nephi writes of sacred things" },
    { zh: "以實瑪利一家加入；尼腓被兄長捆綁", en: "Ishmael’s family joins; Nephi is bound by his brothers" },
    { zh: "李海的夢：生命樹", en: "Lehi’s dream: the tree of life" },
    { zh: "兩套紀錄", en: "The two sets of plates" },
    { zh: "李海的預言；橄欖樹的比喻", en: "Lehi’s prophecies; the olive tree" },
    { zh: "尼腓的異象：生命樹與神的羔羊", en: "Nephi’s vision: the tree and the Lamb of God" },
    { zh: "尼腓的異象：他後裔的歷史", en: "Nephi’s vision: the history of his descendants" },
    { zh: "異象：外邦人與聖經", en: "The vision: the Gentiles and the Bible" },
    { zh: "兩個教會；使徒約翰的書", en: "Two churches; the writing of the apostle John" },
    { zh: "解釋生命樹的夢；橄欖樹", en: "The dream explained; the olive tree" },
    { zh: "利阿賀拿；以實瑪利之死；折斷的弓", en: "The Liahona; Ishmael’s death; the broken bow" },
    { zh: "神吩咐造船；尼腓的勇氣", en: "The command to build a ship; Nephi’s courage" },
    { zh: "造船、風暴與抵達應許地", en: "The ship, the storm and arrival in the promised land" },
    { zh: "兩套金屬片；尼腓與以賽亞", en: "The two records; Nephi and Isaiah" },
    { zh: "以賽亞書第 48 章", en: "Isaiah 48" },
    { zh: "以賽亞書第 49 章", en: "Isaiah 49" },
    { zh: "以色列的分散與聚集", en: "The scattering and gathering of Israel" }
  ],
  notes: {
    zh: "小提示：《摩爾門經》自稱是古代美洲居民的記載，由先知摩爾門節錄，再由他的兒子摩羅乃封存，後來由約瑟·斯密於 1830 年翻譯出版；末世聖徒教會的信徒相信它是神的話與歷史紀錄，教會以外的學者則多把它視為 19 世紀的宗教作品，這兩種看法本站都不加裁決。尼腓一書是第一人稱的敘述（「我，尼腓……」），讀的時候要記得這是尼腓一個人的角度，書中他的兄長們多數是被他描寫的。",
    en: "Good to know: the Book of Mormon presents itself as the record of ancient peoples of the Americas, abridged by the prophet Mormon, sealed by his son Moroni, and translated and published by Joseph Smith in 1830. Latter-day Saints receive it as scripture and history; most scholars outside the tradition treat it as a nineteenth-century religious work. This site does not adjudicate between these views. 1 Nephi is a first-person account (“I, Nephi …”), so remember the story is told from Nephi’s own point of view, and his older brothers are mostly described by him."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "nephi", book: "bom-1nephi", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "尼腓", en: "Nephi",
    tag: { zh: "我，尼腓，生於善良的父母", en: "I, Nephi, Having Been Born of Goodly Parents" },
    role: { zh: "李海的兒子，全書的作者", en: "Lehi’s son and the author of the book" },
    ch: [1, 2, 3, 4, 16, 17, 18, 19],
    passages: ["1:1-4", "2:16-20", "3:1-7", "4:6-18", "16:18-32", "17:7-55", "18:1-25", "19:1-6"],
    moves: [
      { zh: "向主呼求，心被軟化", en: "He Cried Unto the Lord", ref: "2:16",
        dzh: "我向主呼求，祂就軟化了我的心，使我相信父親所說的一切。",
        den: "I did cry unto the Lord; and behold he did visit me, and did soften my heart that I did believe all the words which had been spoken by my father" },
      { zh: "受聖靈引導，事先不知道", en: "Led by the Spirit", ref: "4:6",
        dzh: "我受聖靈引導，事先不知道我該做甚麼。",
        den: "And I was led by the Spirit, not knowing beforehand the things which I should do." }
    ],
    traits: [
      { k: "strength", zh: "年紀雖輕，卻渴望認識神的奧祕，並憑信心行動（2:16）", en: "Young, yet eager to know the mysteries of God and ready to act in faith (2:16)" },
      { k: "weakness", zh: "被兄長們欺凌、捆綁；也要面對殺拉班的掙扎（4:10；7:16）", en: "Bullied and bound by his brothers; and struggling over killing Laban (4:10; 7:16)" }
    ],
    lesson: {
      zh: "尼腓一開始就交代自己的身份：他生於善良的父母，受過父親的教導，歷經許多苦難，卻也「在一生中大蒙主的眷顧」（1:1）。他不是長子，在兄長們不信、抱怨時，他求問主，心被軟化，選擇相信（2:16）。從此他一次次說「我要去」：回耶路撒冷取銅頁片、造船渡海。他的信心不是沒有掙扎：殺拉班前，他「不願意」（4:10）；被兄長捆綁時，他向主求力量掙脫（7:17）。全書最著名的一句話，是他的決心：「我要去做主所吩咐的事」（3:7）。",
      en: "Nephi begins by giving his credentials: born of goodly parents, taught by his father, having seen many afflictions yet “highly favored of the Lord” (1:1). He is not the eldest, and while his brothers doubt and complain he asks the Lord, his heart is softened, and he chooses to believe (2:16). From then on he says again and again, “I will go”: back to Jerusalem for the brass plates, and later to build a ship. His faith is not without struggle: before killing Laban he “shrunk and would that I might not slay him” (4:10); bound by his brothers he asks the Lord for strength to break free (7:17). The book’s best-known line is his resolve: “I will go and do the things which the Lord hath commanded” (3:7)."
    },
    quote: { ref: "1:1",
      zh: "我尼腓生於善良的父母，因此我從父親學到許多學問",
      en: "I, Nephi, having been born of goodly parents, therefore I was taught somewhat in all the learning of my father" },
    keyVerses: ["1:1", "1:2", "2:16", "2:19", "3:7", "4:6", "17:50", "18:2", "19:23"],
    intro: {
      zh: "「我，尼腓，生於善良的父母，因此我從父親學到許多學問。」（1:1）尼腓說他用「我父親的語言」寫作，那是猶太人的學問加上埃及人的文字（1:2）。尼腓一書的敘述者就是他本人，他的哥哥們是怎樣的人，都是透過他的眼睛看到的；他「年紀很輕，身材卻高大」（2:16）。",
      en: "“I, Nephi, having been born of goodly parents, therefore I was taught somewhat in all the learning of my father” (1:1). Nephi says he writes “in the language of my father, which consists of the learning of the Jews and the language of the Egyptians” (1:2). Nephi himself is the narrator, so his brothers are seen through his eyes; he was “exceedingly young, nevertheless being large in stature” (2:16)."
    },
    tip: {
      zh: "尼腓一書是尼腓自己的第一人稱敘述，書中兄長們的形象都出自他的角度；尼腓是否為「聖經時代」的人，信徒與學者看法不同，本站按書中自己的說法介紹。",
      en: "1 Nephi is Nephi’s own first-person account, so his brothers are shown from his point of view; how the book’s ancient setting is understood differs between believers and scholars, and this site follows the book’s own telling."
    },
    related: ["lehi", "laman_and_lemuel", "i_will_go_and_do", "building_the_ship"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "lehi", book: "bom-1nephi", no: 2, kind: "person", type: "vision", rarity: 5,
    zh: "李海", en: "Lehi",
    tag: { zh: "主在夢中吩咐他帶家人進曠野", en: "Commanded in a Dream to Take His Family into the Wilderness" },
    role: { zh: "先知，尼腓的父親", en: "Prophet and Nephi’s father" },
    ch: [1, 2, 3, 5, 7, 8, 10, 16, 18],
    names: ["李海"], enNames: ["Lehi"],
    passages: ["1:5-20", "2:1-7", "5:1-8", "8:2-38", "10:1-16"],
    moves: [
      { zh: "異象中見到神的寶座", en: "A Vision of God on His Throne", ref: "1:8",
        dzh: "他被聖靈所充滿，在異象中被帶走，看見諸天開啟，彷彿看見神坐在寶座上，周圍有無數天使唱詩讚美。",
        den: "he was carried away in a vision, even that he saw the heavens open, and he thought he saw God sitting upon his throne, surrounded with numberless concourses" },
      { zh: "在夢中受命離開", en: "Commanded in a Dream", ref: "2:2",
        dzh: "主在夢中吩咐我父親，叫他帶著家人，進入曠野。",
        den: "the Lord commanded my father, even in a dream, that he should take his family and depart into the wilderness." }
    ],
    traits: [
      { k: "strength", zh: "被異象感動後，立刻順從，並向人傳講（1:18；2:3）", en: "Moved by his vision, he obeys at once and speaks to the people (1:18; 2:3)" },
      { k: "weakness", zh: "被猶太人嘲笑，也被兒子和妻子稱為「異象者」（1:19；2:11；5:2）", en: "Mocked by the Jews, and called a “visionary man” by sons and wife alike (1:19; 2:11; 5:2)" }
    ],
    lesson: {
      zh: "李海在耶路撒冷為百姓向主禱告時，有火柱停在他面前的磐石上，他看見、聽見許多事，而震驚戰慄（1:6）。他得到的訊息是：這座城將被毀，百姓要悔改（1:13）。他傳講後，猶太人嘲笑他，甚至想殺他（1:19-20）。主在夢中吩咐他離開，他「順從主的話」（2:3），放下家業，帶著家人進入曠野。這個「異象者」的角色，也帶來家人間的緊張：兒子拉曼與雷米爾說他是「異象者」，撒拉亞也曾這樣埋怨過（2:11；5:2）。在曠野中，他又看見了生命樹的夢（8 章），並講述橄欖樹的預言（10 章）。",
      en: "While Lehi prays for his people in Jerusalem, a pillar of fire rests on a rock before him; he sees and hears so much that he quakes and trembles (1:6). The message: the city will be destroyed unless the people repent (1:13). He preaches; the Jews mock him and even seek his life (1:19–20). The Lord commands him in a dream to leave; “he was obedient unto the word of the Lord” (2:3), leaving his inheritance and taking his family into the wilderness. The “visionary man” role also brings tension at home: his sons Laman and Lemuel say he is a “visionary man,” and Sariah says so too in her distress (2:11; 5:2). In the wilderness he sees the dream of the tree of life (ch. 8) and speaks of the olive tree (ch. 10)."
    },
    quote: { ref: "1:14",
      zh: "主神全能者啊，你的作為大哉奇哉！你的寶座高在天上",
      en: "Great and marvelous are thy works, O Lord God Almighty! Thy throne is high in the heavens" },
    keyVerses: ["1:5", "1:6", "1:8", "1:14", "1:18", "1:19", "2:2", "2:3", "2:9", "2:10", "8:10"],
    intro: {
      zh: "「他因為所看見和聽見的事而說：主神全能者啊，你的作為大哉奇哉！」（1:14）李海住在耶路撒冷，書中說他出現在猶大王西底家元年（1:4）。2:9-10 他勸兒子們要像一條河和一個山谷：「堅定、不動搖」。書中也提到他是約瑟的後裔（5:14）。",
      en: "“Great and marvelous are thy works, O Lord God Almighty!” (1:14). Lehi lived at Jerusalem, and the book places him “in the commencement of the first year of the reign of Zedekiah, king of Judah” (1:4). In 2:9–10 he urges his sons to be like a river and a valley, “firm and steadfast.” The book also says he was a descendant of Joseph (5:14)."
    },
    tip: {
      zh: "李海的名字在書中又寫作利海；「異象者」是兒子與妻子的說法，語氣是埋怨；他是約瑟支派的後裔（5:14），與聖經中的猶大國同一時代。",
      en: "“Visionary man” is how his sons and his wife describe him, in a tone of complaint; he is presented as a descendant of Joseph (5:14), living in the same era as the kingdom of Judah in the Bible."
    },
    related: ["nephi", "sariah", "tree_of_life", "laman_and_lemuel"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "sariah", book: "bom-1nephi", no: 3, kind: "person", type: "love", rarity: 3,
    zh: "撒拉亞", en: "Sariah",
    tag: { zh: "我現在確實知道", en: "Now I Know of a Surety" },
    role: { zh: "李海的妻子，尼腓的母親", en: "Lehi’s wife and Nephi’s mother" },
    ch: [2, 5, 8],
    names: ["撒拉亞"], enNames: ["Sariah"],
    passages: ["5:1-8"],
    moves: [
      { zh: "為兒子們哀痛", en: "She Truly Had Mourned Because of Us", ref: "5:1",
        dzh: "他們回來了，父親滿心喜樂，我的母親撒拉亞也十分歡喜，因為她真的為我們哀痛過。",
        den: "he was filled with joy, and also my mother, Sariah, was exceedingly glad, for she truly had mourned because of us." },
      { zh: "我現在確實知道", en: "Now I Know of a Surety", ref: "5:8",
        dzh: "我現在確實知道，主吩咐我丈夫逃進曠野，並保護了我的兒子們。",
        den: "Now I know of a surety that the Lord hath commanded my husband to flee into the wilderness; yea, and I also know of a surety that the Lord hath protected my sons" }
    ],
    traits: [
      { k: "strength", zh: "在懷疑之後，坦白承認「我現在確實知道」（5:8）", en: "After doubt, she plainly says, “Now I know of a surety” (5:8)" },
      { k: "weakness", zh: "在曠野等待兒子們的日子裡，埋怨丈夫（5:2）", en: "During the wait for her sons, she complained against her husband (5:2)" }
    ],
    lesson: {
      zh: "撒拉亞是書中少數有名字、也有聲音的女性。她的兒子們回耶路撒冷取銅頁片，久久未歸，她以為他們已死在曠野，於是向丈夫抱怨：「你把我們從繼承的地方領出來，我的兒子們都不在了，我們要死在曠野了」（5:2）。李海安慰她，兒子們回來時，她「十分歡喜」。這時她說了那句話：「我現在確實知道……」（5:8）。她的故事很誠實：信仰不是從不懷疑，而是在懷疑之後，仍可以說出自己所確知的。",
      en: "Sariah is one of the few women in the book who is named and given a voice. When her sons are long gone to Jerusalem for the brass plates, she supposes they have perished in the wilderness and complains to her husband: “Thou hast led us forth from the land of our inheritance, and my sons are no more, and we perish in the wilderness” (5:2). Lehi comforts her; when the sons return she is “exceedingly glad,” and says, “Now I know of a surety …” (5:8). Her story is honest: faith is not never doubting, but being able to say what one knows after doubt."
    },
    quote: { ref: "5:8",
      zh: "我現在確實知道，主已吩咐我的丈夫逃進曠野",
      en: "Now I know of a surety that the Lord hath commanded my husband to flee into the wilderness" },
    keyVerses: ["5:1", "5:2", "5:6", "5:7", "5:8"],
    intro: {
      zh: "「我現在確實知道，主已吩咐我的丈夫逃進曠野……並且保護了我的兒子們。」（5:8）撒拉亞的名字在書中只出現幾次（2:5；5:1、6、8；8:14、16；18:19），尼腓說她對兒子們的「淚水和禱告」影響了家人。經文沒有說明她的來歷。",
      en: "“Now I know of a surety that the Lord hath commanded my husband to flee into the wilderness … and hath protected my sons” (5:8). Sariah’s name appears only a few times in the book (2:5; 5:1, 6, 8; 8:14, 16; 18:19). The text does not give her background."
    },
    tip: {
      zh: "撒拉亞的名字在書中只出現幾次；她的來歷與年齡，書中沒有說明；她在 5:2 的抱怨與 5:8 的確認，是書中少見、直接記下的女性的話。",
      en: "Sariah’s name appears only a few times; her background and age are not given; her complaint in 5:2 and her confirmation in 5:8 are among the rare directly recorded words of a woman in the book."
    },
    related: ["lehi", "nephi", "laman_and_lemuel", "ishmael_of_jerusalem"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "laman_and_lemuel", book: "bom-1nephi", no: 4, kind: "person", type: "scheme", rarity: 3,
    zh: "拉曼與雷米爾", en: "Laman and Lemuel",
    tag: { zh: "他是個強大的人，怎麼可能？", en: "How Is It Possible?" },
    role: { zh: "尼腓的兩位兄長（2:11-14；3:28-31；7:6-19；17:17-22；18:9-21）", en: "Nephi’s two older brothers (2:11–14; 3:28–31; 7:6–19; 17:17–22; 18:9–21)" },
    ch: [2, 3, 4, 7, 8, 9, 10, 16, 17, 18],
    names: ["拉曼", "雷米爾"], enNames: ["Laman", "Lemuel"],
    passages: ["2:11-14", "3:28-31", "7:6-19", "17:17-22", "18:9-21"],
    moves: [
      { zh: "埋怨父親", en: "They Murmured Against Their Father", ref: "2:12",
        dzh: "拉曼與雷米爾是兄長，就埋怨父親，因為他們不認識創造他們之神的作為。",
        den: "Laman and Lemuel, being the eldest, did murmur against their father. And they did murmur because they knew not the dealings of that God who had created them." },
      { zh: "他們終於悔改，鬆開了綁", en: "They Repented and Loosed Him", ref: "18:20",
        dzh: "他們看見自己快被大海吞沒，就為所做的事悔改，把我鬆了綁。",
        den: "when they saw that they were about to be swallowed up in the depths of the sea they repented of the thing which they had done, insomuch that they loosed me." }
    ],
    traits: [
      { k: "strength", zh: "兩次在面對死亡時，願意低頭悔改（7:21；18:20）", en: "Twice, facing death, they humble themselves and repent (7:21; 18:20)" },
      { k: "weakness", zh: "常埋怨、不信，並多次想殺害尼腓（2:11；7:16；17:48）", en: "Habitually murmuring and unbelieving, repeatedly seeking Nephi’s life (2:11; 7:16; 17:48)" }
    ],
    lesson: {
      zh: "拉曼與雷米爾是李海的長子與次子，也是書中最常出現的對手。他們埋怨父親是「異象者」，不信耶路撒冷會被毀（2:11-13）；當銅頁片的任務變得危險，他們說：「拉班是個強大的人……為甚麼不是我們？」（3:31）；他們兩次綁住尼腓。但書中也記下他們的另一面：在天使的斥責、在風暴快要吞沒他們時，他們都低過頭、悔改過（18:20）。這些記載是尼腓的角度，書中也提到後來的拉曼人與尼腓人長期的對立。讀這組人物時，值得留意：尼腓自己也說，「他們不認識創造他們的神的作為」（2:12），所以重點是不認識，而不是天生如此。",
      en: "Laman and Lemuel are Lehi’s eldest sons and the book’s most frequent opponents. They murmur that their father is a “visionary man” and do not believe Jerusalem will be destroyed (2:11–13); when the task of the brass plates grows dangerous they say, “he is a mighty man … then why not us?” (3:31); twice they bind Nephi. Yet the book also records another side: under the angel’s rebuke, and when the storm is about to swallow them, they humble themselves and repent (18:20). These accounts are from Nephi’s side, and the book later describes the long enmity of Lamanites and Nephites. Note that Nephi says they “knew not the dealings of that God who had created them” (2:12): the issue is not knowing, not that they were born that way."
    },
    quote: { ref: "3:31",
      zh: "主怎麼可能把拉班交在我們手中？他是個強大的人",
      en: "How is it possible that the Lord will deliver Laban into our hands? Behold, he is a mighty man" },
    keyVerses: ["2:11", "2:12", "3:28", "3:29", "3:31", "7:16", "17:17", "17:48", "18:11", "18:20"],
    intro: {
      zh: "「拉曼與雷米爾……就埋怨他們的父親，因為他們不認識創造他們的神的作為。」（2:12）拉曼與雷米爾的後裔，書中稱為拉曼人，他們與尼腓人的長期對立，是全書的背景。書中還說，另有一位兄長賽姆，他則像尼腓一樣順從（2:17）。",
      en: "“Laman and Lemuel … did murmur against their father, because they knew not the dealings of that God who had created them” (2:12). The descendants of Laman and Lemuel are called Lamanites in the book, and their long enmity with the Nephites is the backdrop of the whole book. The book also names a third older brother, Sam, who like Nephi was obedient (2:17)."
    },
    tip: {
      zh: "對拉曼與雷米爾的描述，是尼腓的角度；後來的拉曼人與尼腓人的對立，是書中的重要背景，書中的作者們對此也有不同的說法。",
      en: "The portrait of Laman and Lemuel is from Nephi’s point of view; the later enmity of Lamanites and Nephites is an important backdrop, and later writers in the book speak of it in different ways."
    },
    related: ["nephi", "lehi", "laban_of_jerusalem", "storm_on_the_great_deep"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "laban_of_jerusalem", book: "bom-1nephi", no: 5, kind: "person", type: "scheme", rarity: 3,
    zh: "拉班", en: "Laban",
    tag: { zh: "一個人滅亡，勝過一國滅亡", en: "Better That One Man Should Perish" },
    role: { zh: "持有銅頁片的人（3:11-14；4:1-38）", en: "The keeper of the brass plates (3:11–14; 4:1–38)" },
    ch: [3, 4, 5, 7],
    names: ["拉班"], enNames: ["Laban"],
    passages: ["3:11-14", "3:22-27", "4:1-19"],
    moves: [
      { zh: "我要殺你", en: "Thou Art a Robber", ref: "3:13",
        dzh: "拉班發怒，把他趕出去，不肯讓他得到紀錄，說：你是個強盜，我要殺你。",
        den: "Laban was angry, and thrust him out from his presence; and he would not that he should have the records. … Behold thou art a robber, and I will slay thee." },
      { zh: "被聖靈催促", en: "I Was Constrained by the Spirit", ref: "4:10",
        dzh: "我被聖靈催促要殺拉班；我心裡說：我從來沒有流過人的血。我退縮，不願殺他。",
        den: "I was constrained by the Spirit that I should kill Laban; but I said in my heart: Never at any time have I shed the blood of man." }
    ],
    traits: [
      { k: "strength", zh: "掌管耶路撒冷的銅頁片，是個有權勢的人（3:31）", en: "A powerful man who keeps the brass plates at Jerusalem (3:31)" },
      { k: "weakness", zh: "拒絕交出紀錄，奪取他們的財產，並想殺他們（3:13；3:25-27）", en: "Refuses the records, seizes their property and seeks to kill them (3:13; 3:25–27)" }
    ],
    lesson: {
      zh: "拉班是書中第一個與尼腓一家對立的人。他持有銅頁片，三次拒絕交出，甚至奪走他們以財物換取的機會，並想殺他們（3 章）。尼腓第四次回到城中，夜間見到醉倒的拉班；書中說，聖靈催促他殺拉班，尼腓不願意，聖靈再三勸說，並給了一個理由：「一個人滅亡，勝過一國在不信中衰落滅亡」（4:13）。尼腓於是照做。這是全書最難讀的一個章節，也是書中自己記載的掙扎：尼腓並不輕易接受這個命令。",
      en: "Laban is the first person in the book to oppose Nephi’s family. He holds the brass plates, refuses them again and again, seizes the property they offered in exchange and tries to kill them (ch. 3). On the fourth attempt Nephi finds the drunken Laban by night; the book says the Spirit constrained him to kill Laban, he was reluctant, and the Spirit pressed with a reason: “It is better that one man should perish than that a nation should dwindle and perish in unbelief” (4:13). Nephi does as told. It is the hardest passage in the book, and the book itself records the struggle: Nephi does not accept the command easily."
    },
    quote: { ref: "4:13",
      zh: "一個人滅亡，勝過整個國家在不信中衰落滅亡",
      en: "It is better that one man should perish than that a nation should dwindle and perish in unbelief" },
    keyVerses: ["3:13", "3:25", "3:26", "3:27", "4:10", "4:11", "4:12", "4:13", "4:18"],
    intro: {
      zh: "「我被聖靈催促要殺拉班；但我心裡說：我從來沒有流過人的血。」（4:10）這個故事常被與舊約中神吩咐殺人的故事對比，讀者（包括教內與教外）的倫理判斷不同：有人看為神的特別命令，有人認為難以接受。書中自己給的理由，是為了讓一個民族保有紀錄。",
      en: "“I was constrained by the Spirit that I should kill Laban; but I said in my heart: Never at any time have I shed the blood of man” (4:10). The story is often compared with Old Testament accounts of God commanding killing, and readers (inside and outside the tradition) judge it differently: some see a special divine command, others find it hard to accept. The book’s own reason is that a people be given the record."
    },
    tip: {
      zh: "這是全書最難讀的一個段落，教內外讀者的倫理判斷不同；書中自己給的理由，是為了讓一個民族保有紀錄；本站只如實介紹，不替它辯護或批評。",
      en: "This is the hardest passage in the book, and readers inside and outside the tradition judge it differently; the book’s own reason is that a people be given the record; this site tells it as it is, without defending or condemning it."
    },
    related: ["nephi", "brass_plates", "zoram", "laman_and_lemuel"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "zoram", book: "bom-1nephi", no: 6, kind: "person", type: "faith", rarity: 3,
    zh: "卓倫", en: "Zoram",
    tag: { zh: "他立誓要與我們同在", en: "He Made an Oath Unto Us" },
    role: { zh: "拉班的僕人，加入李海一家（4:20-38）", en: "Laban’s servant who joins Lehi’s family (4:20–38)" },
    ch: [4, 16],
    names: ["卓倫"], enNames: ["Zoram"],
    passages: ["4:20-38"],
    moves: [
      { zh: "卓倫鼓起勇氣", en: "Zoram Took Courage", ref: "4:35",
        dzh: "卓倫聽了我的話，就鼓起勇氣；他答應跟我們到曠野，去找我父親。",
        den: "Zoram did take courage at the words which I spake. Now Zoram was the name of the servant; and he promised that he would go down into the wilderness unto our father." },
      { zh: "立誓同行", en: "He Made an Oath", ref: "4:37",
        dzh: "卓倫向我們立了誓之後，我們對他的懼怕就消除了。",
        den: "when Zoram had made an oath unto us, our fears did cease concerning him." }
    ],
    traits: [
      { k: "strength", zh: "在懼怕中，仍選擇信任並立誓（4:35）", en: "Chose trust and swore an oath despite fear (4:35)" },
      { k: "weakness", zh: "他的選擇，是在被抓住、沒有多少餘地的情況下作的", en: "His choice was made when he was caught, with little room to refuse" }
    ],
    lesson: {
      zh: "尼腓穿上拉班的衣服，用拉班的聲音走進藏寶庫，帶著管鑰匙的僕人卓倫與銅頁片出來。卓倫起初以為在跟主人走，當尼腓表明身份，卓倫嚇壞了，想逃，尼腓抓住他，向他保證：只要他跟著去，就是自由人，與他們同在（4:30-33）。卓倫「鼓起勇氣」，並立了誓（4:35）。尼腓一書後來說，卓倫娶了以實瑪利的長女（16:7）。這是一個少見的故事：一個本來是僕人的人，選擇了一個新的家。",
      en: "Nephi puts on Laban’s clothes, speaks in Laban’s voice and enters the treasury, then leaves with the plates and Zoram, the servant with the keys. At first Zoram thinks he is walking with his master; when Nephi reveals himself, Zoram is terrified and tries to flee, and Nephi holds him and assures him that if he comes he will be a free man with them (4:30–33). Zoram “did take courage” and swears an oath (4:35). Later the book says Zoram marries Ishmael’s eldest daughter (16:7). It is an unusual story: a man who was a servant chooses a new family."
    },
    quote: { ref: "4:37",
      zh: "卓倫向我們立了誓之後，我們對他的懼怕就消除了",
      en: "when Zoram had made an oath unto us, our fears did cease concerning him" },
    keyVerses: ["4:31", "4:32", "4:33", "4:34", "4:35", "4:37", "16:7"],
    intro: {
      zh: "「卓倫聽了我的話，就鼓起勇氣。」（4:35）卓倫的角色很小，卻是個轉折：他是銅頁片到李海家的最後一個「鑰匙」。書中沒有說明他為甚麼要跟著，他的心情，只記下立誓的事。",
      en: "“Zoram did take courage at the words which I spake” (4:35). Zoram’s role is small, but he is the last “key” in bringing the plates to Lehi’s family. The book does not say why he chose to follow, or how he felt, only that he swore an oath."
    },
    tip: {
      zh: "卓倫的選擇，是在被抓住的處境下作的，書中沒有說明他的內心；他的後裔（卓倫人）在書中後來的歷史裡出現。",
      en: "Zoram’s choice was made while he was held, and the book does not describe his inner life; his descendants (the Zoramites) appear later in the book’s history."
    },
    related: ["laban_of_jerusalem", "nephi", "ishmael_of_jerusalem", "brass_plates"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "ishmael_of_jerusalem", book: "bom-1nephi", no: 7, kind: "person", type: "love", rarity: 3,
    zh: "以實瑪利一家", en: "Ishmael and His Household",
    tag: { zh: "主軟化了以實瑪利的心", en: "The Lord Did Soften the Heart of Ishmael" },
    role: { zh: "加入李海一家的另一個家族（7:2-5；16:7-8；16:34-35）", en: "The second family who join Lehi’s (7:2–5; 16:7–8; 16:34–35)" },
    ch: [7, 16, 18],
    names: ["以實瑪利"], enNames: ["Ishmael"],
    passages: ["7:2-5", "7:19", "16:7-8", "16:34-35"],
    moves: [
      { zh: "主軟化他們的心", en: "The Lord Softened Their Hearts", ref: "7:3",
        dzh: "主軟化了以實瑪利和他全家的心，他們就與我們一起進入曠野，到我父親的帳棚。",
        den: "the Lord did soften the heart of Ishmael, and also his household, insomuch that they took their journey with us down into the wilderness to the tent of our father." },
      { zh: "以實瑪利的女兒替尼腓求情", en: "A Daughter of Ishmael Pleads", ref: "7:19",
        dzh: "以實瑪利的一個女兒、她的母親和一個兒子替尼腓求情，使兄長們心軟了。",
        den: "one of the daughters of Ishmael, yea, and also her mother, and one of the sons of Ishmael, did plead with my brethren, insomuch that they did soften their hearts" }
    ],
    traits: [
      { k: "strength", zh: "他的家人在關鍵時刻，為尼腓說話（7:19）", en: "His family speak up for Nephi at a critical moment (7:19)" },
      { k: "weakness", zh: "以實瑪利在曠野中去世，女兒們哀痛，並也埋怨（16:34-35）", en: "Ishmael dies in the wilderness; his daughters mourn and also murmur (16:34–35)" }
    ],
    lesson: {
      zh: "李海一家與以實瑪利一家，是這場旅程的兩個家族：主吩咐尼腓與兄長們回耶路撒冷，把以實瑪利和他的家人接來（7:2），「主軟化了他們的心」，他們就上了路（7:4）。後來，尼腓與兄長們娶了以實瑪利的女兒，卓倫娶了她的長女（7:6）。在曠野中，當兄長們想殺尼腓，是「以實瑪利的一個女兒、她的母親和一個兒子」替他求情（7:19）。以實瑪利在曠野去世，埋在一個叫拿含的地方（16:34）；他的女兒們哀痛，並說了埋怨的話。這個家族，是這個新民族的共同祖先之一。",
      en: "Lehi’s family and Ishmael’s family are the two families of this journey: the Lord commands Nephi and his brothers to return to Jerusalem and bring Ishmael’s family (7:2), “the Lord did soften the heart of Ishmael” and they set out (7:3–4). Later Nephi and his brothers marry Ishmael’s daughters, and Zoram marries the eldest (7:6). In the wilderness, when the brothers want to kill Nephi, it is “one of the daughters of Ishmael, … her mother, and one of the sons of Ishmael” who plead for him (7:19). Ishmael dies and is buried at a place called Nahom (16:34); his daughters mourn and also murmur. This household is one of the common ancestors of the new people."
    },
    quote: { ref: "7:19",
      zh: "替尼腓求情，使兄長們的心軟化",
      en: "did plead with my brethren, insomuch that they did soften their hearts" },
    keyVerses: ["7:2", "7:3", "7:4", "7:5", "7:6", "7:19", "16:7", "16:34", "16:35"],
    intro: {
      zh: "「主軟化了以實瑪利和他全家的心。」（7:3）這個以實瑪利與創世記中的以實瑪利同名，但不是同一個人；書中說他是耶路撒冷的人，並說他是以法蓮的後裔（尼腓二書的後文也有提到）。拿含這個地名（16:34），常被連到阿拉伯半島南部的一個地名，這是教內外學者常談論的一個點。",
      en: "“The Lord did soften the heart of Ishmael, and also his household” (7:3). This Ishmael shares a name with the Ishmael of Genesis but is not the same person; the book describes him as a man of Jerusalem. “Nahom” (16:34) has often been linked with a place name in southern Arabia, a point discussed by scholars both inside and outside the tradition."
    },
    tip: {
      zh: "這個以實瑪利與創世記中的以實瑪利同名，但不是同一個人；「拿含」常被連到阿拉伯半島南部的一個地名，教內外學者都常談論。",
      en: "This Ishmael shares a name with Genesis’s but is a different person; “Nahom” has often been linked with a place name in southern Arabia, discussed by scholars inside and outside the tradition."
    },
    related: ["zoram", "sariah", "nephi", "laman_and_lemuel"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "brass_plates", book: "bom-1nephi", no: 8, kind: "other", type: "wisdom", rarity: 4,
    zh: "銅頁片", en: "The Brass Plates",
    tag: { zh: "把它們帶在身邊是明智的", en: "It Was Wisdom in the Lord That We Should Carry Them" },
    role: { zh: "載有律法與先知的紀錄（3:3；5:10-22）", en: "The record of the law and the prophets (3:3; 5:10–22)" },
    ch: [3, 4, 5],
    passages: ["3:3-4", "5:10-22"],
    moves: [
      { zh: "李海查考頁片", en: "Lehi Searched the Records", ref: "5:10",
        dzh: "他們感謝以色列的神之後，我父親李海拿起銅頁片上的紀錄，從頭查考。",
        den: "my father, Lehi, took the records which were engraven upon the plates of brass, and he did search them from the beginning." },
      { zh: "包含摩西五經", en: "The Five Books of Moses", ref: "5:11",
        dzh: "他看見其中有摩西五經，記載世界的創造，以及我們的始祖亞當與夏娃。",
        den: "he beheld that they did contain the five books of Moses, which gave an account of the creation of the world, and also of Adam and Eve, who were our first parents;" }
    ],
    traits: [
      { k: "strength", zh: "保存了律法、先知，和李海的家譜（5:11-16）", en: "Preserves the law, the prophets and Lehi’s genealogy (5:11–16)" },
      { k: "weakness", zh: "為了取得它們，有人付出了性命（4:18）", en: "Getting them cost a man his life (4:18)" }
    ],
    lesson: {
      zh: "這部份的故事是整個旅程的起因：李海夢見他的兒子要回耶路撒冷，取得「載有猶太人紀錄的銅頁片」，以便他的後裔不會失去語言與律法（3:3；3:19-20）。頁片包含摩西五經、猶太人的歷史，以及先知的話，一直到猶大王西底家的時候（5:11-13）。李海還發現，他是約瑟的後裔（5:14-16）。書中說：把頁片帶在身邊是「主的智慧」，為的是要把主的誡命傳給子孫（5:21-22）。在這個故事裡，聖經式的經文成為這群人的根。",
      en: "This part of the story is why the journey happens: Lehi dreams that his sons should return to Jerusalem for “the plates of brass,” which hold the record of the Jews, so that his descendants will not lose their language and law (3:3; 3:19–20). The plates contain the five books of Moses, a history of the Jews and the words of the prophets down to the reign of Zedekiah (5:11–13). Lehi also learns he is a descendant of Joseph (5:14–16). The book says carrying them was “wisdom in the Lord,” to preserve the commandments for their children (5:21–22). In this story, biblical-style scripture becomes the root of this people."
    },
    quote: { ref: "5:22",
      zh: "把它們帶在身邊，是主的智慧",
      en: "it was wisdom in the Lord that we should carry them with us" },
    keyVerses: ["3:3", "3:19", "3:20", "4:18", "5:10", "5:11", "5:12", "5:13", "5:21", "5:22"],
    intro: {
      zh: "「把它們帶在身邊，是主的智慧，我們要在曠野向應許地前進。」（5:22）銅頁片後來在書中一再被提到，是摩爾門經與聖經的連結：書中的先知們常引用其中的話（如以賽亞）。銅頁片不是現存的文物，它是否存在過，信徒與學者看法不同。",
      en: "“It was wisdom in the Lord that we should carry them with us, as we journeyed in the wilderness towards the land of promise” (5:22). The brass plates are mentioned again and again in the book as its link to the Bible: its prophets often quote from them (for example Isaiah). They are not an extant artifact, and whether they existed believers and scholars see differently."
    },
    tip: {
      zh: "銅頁片是摩爾門經與聖經的連結：書中的先知們常引用其中的話；它們不是現存的文物，是否存在過，信徒與學者看法不同。",
      en: "The brass plates are the book’s link to the Bible: its prophets often quote from them; they are not an extant artifact, and whether they existed believers and scholars see differently."
    },
    related: ["laban_of_jerusalem", "lehi", "nephi_and_isaiah", "zoram"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "i_will_go_and_do", book: "bom-1nephi", no: 9, kind: "other", type: "faith", rarity: 5,
    zh: "我要去，去做", en: "I Will Go and Do",
    tag: { zh: "主所吩咐的，祂必預備道路", en: "The Lord Giveth No Commandments Save He Shall Prepare a Way" },
    role: { zh: "全書最著名的一句話（3:1-7；3:15-16）", en: "The book’s best-known line (3:1–7; 3:15–16)" },
    ch: [3, 17],
    passages: ["3:1-7", "3:15-16", "17:7-15"],
    moves: [
      { zh: "我要去，去做", en: "I Will Go and Do", ref: "3:7",
        dzh: "我要去，去做主所吩咐的事；因為我知道，主不會給人類任何吩咐，而不預備一條路讓他們完成。",
        den: "I will go and do the things which the Lord hath commanded, for I know that the Lord giveth no commandments unto the children of men, save he shall prepare a way" },
      { zh: "我們必不退縮", en: "We Will Not Go Down Until We Have Accomplished", ref: "3:15",
        dzh: "主活著，我們也活著，我們必不回去，直到完成主所吩咐我們的事。",
        den: "As the Lord liveth, and as we live, we will not go down unto our father in the wilderness until we have accomplished the thing which the Lord hath commanded us." }
    ],
    traits: [
      { k: "strength", zh: "決心的根據不是自己的能力，而是「主必預備道路」（3:7）", en: "The resolve rests not on his own ability but on “the Lord will prepare a way” (3:7)" },
      { k: "weakness", zh: "這句話常被簡化；尼腓的兩次嘗試失敗（3:14；3:25）", en: "The line is often simplified; Nephi’s first two attempts failed (3:14; 3:25)" }
    ],
    lesson: {
      zh: "兄長們第一次回去，用財物換銅頁片，被拉班趕出（3:13）；第二次，拉班奪走了他們的財產，還想殺他們（3:25-27）。拉曼與雷米爾灰心了，要放棄。這時尼腓說了一句話，也成為整本書最常被引用的話：「我要去，去做主所吩咐的事，因為我知道，主不會給人類任何吩咐，而不預備一條路，讓他們完成祂所吩咐的事」（3:7，在更早的對話中）。這是一種信心的邏輯：吩咐與道路同在；不是知道怎麼做才行動，而是在行動中得到路。後來他在造船時，也以這個原則面對嘲笑（17:50-51）。",
      en: "On the brothers’ first attempt they offer their property for the brass plates and Laban drives them out (3:13); on the second Laban seizes the property and tries to kill them (3:25–27). Laman and Lemuel lose heart and want to give up. Nephi’s earlier words, the most quoted in the book, set the logic: “I will go and do the things which the Lord hath commanded, for I know that the Lord giveth no commandments unto the children of men, save he shall prepare a way for them that they may accomplish the thing which he commandeth them” (3:7). It is a logic of faith: the command and the way come together; one does not act once the way is known but finds the way in acting. Later, building the ship, he faces mockery with the same principle (17:50–51)."
    },
    quote: { ref: "3:7",
      zh: "我要去，去做主所吩咐的事",
      en: "I will go and do the things which the Lord hath commanded" },
    keyVerses: ["3:2", "3:4", "3:5", "3:7", "3:14", "3:15", "3:16", "3:19", "17:3", "17:50"],
    intro: {
      zh: "「我要去，去做主所吩咐的事。」（3:7）這句話在信徒間常被當成座右銘。它出現在尼腓與父親的對話裡（李海要他們回去取銅頁片），不是出現在兄長們的埋怨之後。為了完整，3:15 是另一句與它相呼應的話：「主活著，我們也活著，我們必不回去，直到完成主所吩咐的事。」",
      en: "“I will go and do the things which the Lord hath commanded” (3:7). The line is often taken as a motto among believers. It appears in Nephi’s reply to his father (when Lehi asks them to go back for the brass plates), not after the brothers’ complaints. To round it out, 3:15 is a companion: “As the Lord liveth, and as we live, we will not go down unto our father in the wilderness until we have accomplished the thing which the Lord hath commanded us.”"
    },
    tip: {
      zh: "3:7 出現在尼腓與父親的對話中；3:15 是兩次失敗之後的另一句決心的話；這個原則「主預備道路」，常被信徒用來說明信心與行動的關係。",
      en: "3:7 occurs in Nephi’s reply to his father; 3:15 is a second resolve after failures; believers often use the principle “the Lord prepares a way” to explain how faith and action relate."
    },
    related: ["nephi", "laban_of_jerusalem", "building_the_ship", "brass_plates"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "tree_of_life", book: "bom-1nephi", no: 10, kind: "other", type: "vision", rarity: 5,
    zh: "生命樹的夢", en: "The Dream of the Tree of Life",
    tag: { zh: "那果子比我所嚐過的都甜", en: "Most Sweet, Above All That I Ever Before Tasted" },
    role: { zh: "李海的夢與尼腓的解釋（8 章；11:21-25；15:21-36）", en: "Lehi’s dream and Nephi’s explanation (ch. 8; 11:21–25; 15:21–36)" },
    ch: [8, 11, 15],
    passages: ["8:2-34", "11:21-25", "15:21-36"],
    moves: [
      { zh: "甜美的果子", en: "The Fruit Was Most Sweet", ref: "8:10",
        dzh: "我看見一棵樹，它的果子能使人快樂。",
        den: "I beheld a tree, whose fruit was desirable to make one happy." },
      { zh: "鐵桿與窄路", en: "The Rod of Iron and the Strait Path", ref: "8:19",
        dzh: "我看見一根鐵桿，沿著河岸延伸，通到我所站的那棵樹。",
        den: "I beheld a rod of iron, and it extended along the bank of the river, and led to the tree by which I stood." }
    ],
    traits: [
      { k: "strength", zh: "尼腓的解釋：樹代表神的愛，鐵桿代表神的話（11:25；15:23）", en: "Nephi’s interpretation: the tree is the love of God, the rod of iron the word of God (11:25; 15:23)" },
      { k: "weakness", zh: "有人在霧中迷失、羞愧而離開（8:23-28）", en: "Some are lost in the mist, or ashamed and fall away (8:23–28)" }
    ],
    lesson: {
      zh: "李海在夢中看見一片黑暗荒涼的曠野，並有一位穿白袍的人帶領他；他見到一棵樹，果子又白又甜，他吃了，滿心喜樂，渴望家人也能吃（8:10-12）。他看見一根鐵桿與一條窄而小的路，通往樹，路邊是黑霧，許多人沿著鐵桿前進，有的在霧中迷失；河對岸有一棟大而寬廣的大廈，裡面的人嘲笑吃了果子的人，有些人羞愧離開（8:19-28）。拉曼與雷米爾不肯吃，撒拉亞、尼腓、賽姆吃了。尼腓後來從天使處明白：樹是「神的愛」，鐵桿是「神的話」，黑霧是魔鬼的試探（11:25；15:23-24）。",
      en: "In his dream Lehi finds himself in a dark and dreary wilderness, led by a man in a white robe; he sees a tree whose fruit is white and sweet; he eats and is filled with joy, desiring his family to partake (8:10–12). He sees a rod of iron and a strait and narrow path to the tree, with a mist of darkness along it; many cling to the rod and press on, while some are lost in the mist; across the river a great and spacious building holds people who mock those eating the fruit, and some are ashamed and fall away (8:19–28). Laman and Lemuel will not eat; Sariah, Nephi and Sam do. Nephi later learns from an angel that the tree is “the love of God,” the rod of iron “the word of God,” and the mists the temptations of the devil (11:25; 15:23–24)."
    },
    quote: { ref: "11:22",
      zh: "那是神的愛，澆灌在世人的心中，所以它是萬物中最可羨慕的",
      en: "it is the love of God, which sheddeth itself abroad in the hearts of the children of men" },
    keyVerses: ["8:10", "8:11", "8:12", "8:19", "8:20", "8:21", "8:24", "8:28", "11:22", "11:25", "15:23", "15:24"],
    intro: {
      zh: "「我看見一棵樹，它的果子能使人快樂。」（8:10）生命樹的夢，是摩爾門經最著名的象徵之一，也是信徒說明信仰歷程的圖像。它與聖經創世記和啟示錄中的生命樹有呼應。尼腓的解釋在 11 章與 15 章；他說這些象徵的意思，是由天使和聖靈教導的。",
      en: "“I beheld a tree, whose fruit was desirable to make one happy” (8:10). The dream of the tree of life is one of the Book of Mormon’s best-known symbols and a picture believers use for the path of faith. It echoes the tree of life in Genesis and Revelation. Nephi’s interpretation is in chs. 11 and 15; he says the meanings were taught by an angel and the Spirit."
    },
    tip: {
      zh: "生命樹的夢與聖經創世記、啟示錄中的生命樹有呼應；尼腓的解釋在 11 與 15 章，信徒常以這個夢說明信仰的路。",
      en: "The tree of life dream echoes the tree of life in Genesis and Revelation; Nephi’s interpretation is in chs. 11 and 15, and believers often use the dream to picture the path of faith."
    },
    related: ["lehi", "great_and_spacious_building", "nephis_vision_of_the_lamb", "nephi"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "great_and_spacious_building", book: "bom-1nephi", no: 11, kind: "other", type: "scheme", rarity: 3,
    zh: "大而寬廣的大廈", en: "The Great and Spacious Building",
    tag: { zh: "指著吃果子的人嘲笑", en: "Mocking and Pointing Their Fingers" },
    role: { zh: "河對岸的大廈（8:26-28；8:31-33；11:35-36）", en: "The building across the river (8:26–28, 31–33; 11:35–36)" },
    ch: [8, 11],
    passages: ["8:26-28", "8:31-33", "11:35-36"],
    moves: [
      { zh: "他們羞愧地離開", en: "They Were Ashamed and Fell Away", ref: "8:28",
        dzh: "他們嚐了果子之後，因為被人嘲笑而羞愧，就走到禁止的路上，迷失了。",
        den: "after they had tasted of the fruit they were ashamed, because of those that were scoffing at them; and they fell away into forbidden paths and were lost." },
      { zh: "我們不理會他們", en: "We Heeded Them Not", ref: "8:33",
        dzh: "他們指著我，和吃果子的人，用手指頭嘲笑；但我們不理會他們。",
        den: "they did point the finger of scorn at me and those that were partaking of the fruit also; but we heeded them not." }
    ],
    traits: [
      { k: "strength", zh: "它的力量是別人的眼光：誘人、華麗、人多（8:27）", en: "Its power is other people’s eyes: showy, fine, crowded (8:27)" },
      { k: "weakness", zh: "「立在空中」，沒有根基（8:26）", en: "It “stood as it were in the air,” without foundation (8:26)" }
    ],
    lesson: {
      zh: "這棟大廈「像是立在空中，高出地面」，裡面擠滿了男女老少，衣著華麗，不斷嘲笑和指點著那些吃果子的人（8:26-27）。有人吃了果子之後，因為羞愧而走開，迷失了（8:28）。李海一家站在樹旁，說：「我們不理會他們」（8:33）。尼腓後來從天使那裡明白：這棟大廈代表「世人的虛妄想像與驕傲」，中間隔著一道深淵（11:35-36）。它描寫的，不是一個特定的人，而是一種壓力：來自別人的嘲笑與比較，使人羞於持守自己所信的。",
      en: "The building “stood as it were in the air, high above the earth,” filled with people old and young in very fine dress, mocking and pointing at those who partake of the fruit (8:26–27). Some, having eaten, are ashamed and fall away into forbidden paths (8:28). Lehi’s family stand at the tree and say, “we heeded them not” (8:33). Nephi later learns from the angel that the building stands for “vain imaginations and the pride of the children of men,” divided from the tree by a great gulf (11:35–36). It does not picture one particular person but a kind of pressure: the mockery and comparison of others that makes people ashamed to hold to what they believe."
    },
    quote: { ref: "8:27",
      zh: "指著吃果子的人嘲笑",
      en: "pointing their fingers towards those who had come at and were partaking of the fruit" },
    keyVerses: ["8:26", "8:27", "8:28", "8:31", "8:33", "11:35", "11:36"],
    intro: {
      zh: "「在河的另一邊，有一棟大而寬廣的大廈；它彷彿立在空中，高出地面。」（8:26）這棟大廈代表世人的驕傲與虛妄想像（11:36）。書中沒有說它是某個機構或某個特定的人群；它在後文（尼腓一書 12–14 章）與尼腓的後裔的歷史也有連結，這部分各讀者解釋不同。",
      en: "“I also cast my eyes round about, and beheld, on the other side of the river of water, a great and spacious building; and it stood as it were in the air, high above the earth” (8:26). The building stands for the vain imaginations and pride of the children of men (11:36). The book does not identify it with a particular institution or group; it is also linked to the history of Nephi’s descendants in 1 Nephi 12–14, and readers explain this part differently."
    },
    tip: {
      zh: "這棟大廈代表世人的驕傲與虛妄想像；書中沒有說它是某個機構或群體；它與後文歷史的連結，各讀者解釋不同。",
      en: "The building stands for human pride and vain imaginations; the book does not identify it with an institution or group; its link to later history is read differently."
    },
    related: ["tree_of_life", "lehi", "nephis_vision_of_the_lamb", "laman_and_lemuel"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "nephis_vision_of_the_lamb", book: "bom-1nephi", no: 12, kind: "other", type: "vision", rarity: 5,
    zh: "尼腓的異象與神的羔羊", en: "Nephi’s Vision of the Lamb of God",
    tag: { zh: "你知道神的紆尊降貴嗎？", en: "Knowest Thou the Condescension of God?" },
    role: { zh: "尼腓親眼所見（11–14 章）", en: "What Nephi saw for himself (chs. 11–14)" },
    ch: [11, 12, 13, 14],
    passages: ["11:1-36", "12:1-23", "13:1-9", "14:1-12"],
    moves: [
      { zh: "我不知道萬事的意思", en: "I Do Not Know the Meaning of All Things", ref: "11:17",
        dzh: "我知道祂愛祂的兒女；然而，我不知道萬事的意思。",
        den: "I know that he loveth his children; nevertheless, I do not know the meaning of all things." },
      { zh: "看哪，神的羔羊", en: "Behold the Lamb of God", ref: "11:21",
        dzh: "天使說：看哪，神的羔羊，就是永恆之父的兒子！",
        den: "Behold the Lamb of God, yea, even the Son of the Eternal Father!" }
    ],
    traits: [
      { k: "strength", zh: "他也想自己「看見、聽見、知道」，而不只是聽父親說（11:1）", en: "He wanted to “see, and hear, and know” for himself, not only hear his father (11:1)" },
      { k: "weakness", zh: "異象中有許多象徵，書中承認他「不知道萬事的意思」（11:17）", en: "The vision is full of symbols, and he admits, “I do not know the meaning of all things” (11:17)" }
    ],
    lesson: {
      zh: "聽完父親的夢後，尼腓也渴望「看見、聽見、知道」這些事，他坐下來思想，被聖靈帶到一座高山上（11:1）。天使問他：「你知道神的紆尊降貴嗎？」他回答：「我知道祂愛祂的兒女，然而我不知道萬事的意思」（11:16-17）。接下來是一連串異象：神的羔羊的出生、事工與被釘十字架，他的門徒；他自己後裔的興衰；外邦人與聖經；兩個教會的對立（11–14 章）。尼腓寫下的，很多是象徵語言，他自己承認有些不明白；這也使這一段成為書中最需要謙卑的閱讀之一。",
      en: "After hearing his father’s dream Nephi desires “to see, and hear, and know of these things,” and, pondering, is carried by the Spirit to a high mountain (11:1). The angel asks, “Knowest thou the condescension of God?” and he answers, “I know that he loveth his children; nevertheless, I do not know the meaning of all things” (11:16–17). A series of visions follows: the birth, ministry and crucifixion of the Lamb of God and his disciples; the rise and fall of Nephi’s descendants; the Gentiles and the Bible; the conflict of two churches (chs. 11–14). Much of what Nephi writes is symbolic language, and he admits some he does not understand, which makes this one of the passages in the book that calls for the most humility."
    },
    quote: { ref: "11:17",
      zh: "我知道祂愛祂的兒女；然而，我不知道萬事的意思",
      en: "I know that he loveth his children; nevertheless, I do not know the meaning of all things" },
    keyVerses: ["11:1", "11:16", "11:17", "11:21", "11:25", "12:17", "13:20", "14:10", "14:12"],
    intro: {
      zh: "「你知道神的紆尊降貴嗎？」（11:16）尼腓看到的羔羊，與聖經啟示錄、約翰福音的「神的羔羊」是同一個詞。11:13-20 提到「神的兒子的母親」，沒有說出名字。第 13–14 章的「大而可憎的教會」是甚麼，書中沒有點名，各讀者解釋不同，教內也有不同的看法。",
      en: "“Knowest thou the condescension of God?” (11:16). The “Lamb of God” Nephi sees is the same title found in Revelation and John’s Gospel. 11:13–20 mentions “the mother of the Son of God” without naming her. What the “great and abominable church” of chs. 13–14 is the book does not name, and readers, including those within the tradition, read it differently."
    },
    tip: {
      zh: "「神的羔羊」與聖經中的詞相同；第 13–14 章的「大而可憎的教會」書中沒有點名，各讀者解釋不同。",
      en: "“Lamb of God” is the same title as in the Bible; the “great and abominable church” of chs. 13–14 is not named in the book and is read differently."
    },
    related: ["tree_of_life", "great_and_spacious_building", "nephi", "nephi_and_isaiah"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "liahona", book: "bom-1nephi", no: 13, kind: "other", type: "wisdom", rarity: 4,
    zh: "利阿賀拿", en: "The Liahona",
    tag: { zh: "藉著小事，主能成就大事", en: "By Small Means the Lord Can Bring About Great Things" },
    role: { zh: "曠野中的指引（16:10；16:26-31）", en: "The guide in the wilderness (16:10; 16:26–31)" },
    ch: [16],
    passages: ["16:10", "16:26-31"],
    moves: [
      { zh: "帳棚門外的銅球", en: "A Round Ball at the Tent Door", ref: "16:10",
        dzh: "我父親早晨起來，走到帳棚門口，驚訝地看見地上有一個做工奇特的圓球，是上好的銅做的。",
        den: "he beheld upon the ground a round ball of curious workmanship; and it was of fine brass. And within the ball were two spindles" },
      { zh: "按著信心與勤勉運作", en: "According to Faith and Diligence", ref: "16:28",
        dzh: "我看見球裡的指針，是按著我們的信心、勤勉與留意來運作的。",
        den: "I, Nephi, beheld the pointers which were in the ball, that they did work according to the faith and diligence and heed which we did give unto them." }
    ],
    traits: [
      { k: "strength", zh: "指針按信心與勤勉運作，並且有「新的字跡」教導他們（16:29）", en: "Pointers worked by faith and diligence, with “a new writing” that taught them (16:29)" },
      { k: "weakness", zh: "他們不專心時，它就停止運作（18:12-13）", en: "When they were careless it ceased to work (18:12–13)" }
    ],
    lesson: {
      zh: "曠野中的一天，李海在帳棚門口發現一個圓形的銅球，有兩個指針，其中一個指示他們前進的方向（16:10）。主對他說：「看球，看上面寫的事」；他又懼怕又戰慄（16:26-27）。尼腓發現，指針是按著「我們的信心、勤勉與留意」而運作；上面也有一段段新的字，教導他們主的道路，隨著時間改變（16:28-29）。書中說：「藉著小事，主能成就大事」（16:29）。這個物件後來被稱為「利阿賀拿」（Liahona，書中後來解釋為「指南針」）。當他們失去信心、態度不專一，它就停止運作（18:12 之後）。",
      en: "One morning in the wilderness Lehi finds at the tent door a round ball of fine brass with two spindles, one of which points the way they should go (16:10). The Lord says, “Look upon the ball, and behold the things which are written,” and Lehi fears and trembles (16:26–27). Nephi observes the pointers work “according to the faith and diligence and heed” they gave them, and that there was also “a new writing” teaching them the Lord’s ways, changing from time to time (16:28–29). The book says, “by small means the Lord can bring about great things” (16:29). The object is later called the Liahona (a name the book elsewhere explains as “compass”). When they lose faith or focus, it stops working (after 18:12)."
    },
    quote: { ref: "16:28",
      zh: "指針是按著我們的信心、勤勉與留意來運作的",
      en: "they did work according to the faith and diligence and heed which we did give unto them" },
    keyVerses: ["16:10", "16:26", "16:27", "16:28", "16:29", "16:30", "16:31"],
    intro: {
      zh: "「藉著小事，主能成就大事。」（16:29）「利阿賀拿」這個名字出現在後文（阿爾瑪書 37:38）；尼腓一書稱它為「球」或「羅盤」。它與聖經中的以弗得、烏陵與土明、雲柱與火柱有類比，是一個引導的工具。同一段曠野路程中，尼腓的弓折斷了（16:18），他做了木頭的弓，並向父親求問往哪裡打獵（16:23-31）。",
      en: "“By small means the Lord can bring about great things” (16:29). The name “Liahona” appears later (Alma 37:38); 1 Nephi calls it “the ball” or “compass.” It is comparable to the Bible’s ephod, Urim and Thummim, and pillar of cloud and fire as a means of guidance. In the same stretch of the journey Nephi’s steel bow breaks (16:18); he makes a wooden bow and asks his father where to hunt (16:23–31)."
    },
    tip: {
      zh: "「利阿賀拿」這個名字出現在後文阿爾瑪書 37:38；它與聖經中的引導（雲柱、火柱）可以類比；同一段路中，尼腓的弓折斷，是個關於謙卑與倚靠的小故事。",
      en: "The name “Liahona” appears later in Alma 37:38; it can be compared with guidance in the Bible (pillar of cloud and fire); in the same stretch Nephi’s bow breaks, a small story of humility and dependence."
    },
    related: ["nephi", "lehi", "storm_on_the_great_deep", "building_the_ship"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "building_the_ship", book: "bom-1nephi", no: 14, kind: "other", type: "power", rarity: 4,
    zh: "造船", en: "Building the Ship",
    tag: { zh: "若神吩咐我做一切事，我就能做", en: "If God Had Commanded Me to Do All Things I Could Do Them" },
    role: { zh: "豐盛之地的工程（17:7-55；18:1-4）", en: "The project at Bountiful (17:7–55; 18:1–4)" },
    ch: [17, 18],
    passages: ["17:7-15", "17:46-55", "18:1-4"],
    moves: [
      { zh: "你要造一艘船", en: "Thou Shalt Construct a Ship", ref: "17:8",
        dzh: "主對我說：你要造一艘船，照著我指示你的方式，我要用它載你的人民渡過這些水。",
        den: "the Lord spake unto me, saying: Thou shalt construct a ship, after the manner which I shall show thee, that I may carry thy people across these waters." },
      { zh: "不是照人的方式", en: "Not After the Manner of Men", ref: "18:2",
        dzh: "我不照世人所學的方式做船，乃是照主所指示我的方式做。",
        den: "I did build it after the manner which the Lord had shown unto me; wherefore, it was not after the manner of men." }
    ],
    traits: [
      { k: "strength", zh: "尼腓「常常上山禱告」，主就一次次指示他怎樣做（18:3）", en: "Nephi “went into the mount oft” and prayed, and the Lord showed him how (18:3)" },
      { k: "weakness", zh: "兄長們譏笑他：他不知道怎麼造船（17:17-18）", en: "His brothers mock him: he knows nothing of shipbuilding (17:17–18)" }
    ],
    lesson: {
      zh: "在豐盛之地，主吩咐尼腓造一艘船。他的第一個反應，是一個很實際的問題：「主啊，我要到哪裡找礦石來熔，做造船的工具？」（17:9）主指示了；兄長們則嘲笑他：他不懂造船，他是個瘋子（17:17-18）。尼腓回答他們：「如果神吩咐我做一切事，我都能做」（17:50）。他向主求問，主「不時指示我該怎樣處理木材」（18:1）。他的造船方式，「不是照世人所學的方式」（18:2）。書中描寫了一個人把信心與工作連在一起的樣子：不是等待奇蹟，而是上山禱告、下山做事，一點一點造成。",
      en: "At Bountiful the Lord commands Nephi to build a ship. His first response is a practical question: “Lord, whither shall I go that I may find ore to molten, that I may make tools to construct the ship?” (17:9). The Lord shows him; his brothers mock him as a fool who knows nothing of shipbuilding (17:17–18). Nephi answers them, “If God had commanded me to do all things I could do them” (17:50). He asks the Lord, who “did show me from time to time after what manner I should work the timbers” (18:1). He builds it “not after the manner learned by men” (18:2). The book pictures a man joining faith to work: not waiting for a miracle but going up the mountain to pray, coming down to work, building bit by bit."
    },
    quote: { ref: "17:50",
      zh: "若神吩咐我做一切事，我就能做",
      en: "If God had commanded me to do all things I could do them" },
    keyVerses: ["17:8", "17:9", "17:17", "17:50", "17:51", "18:1", "18:2", "18:3"],
    intro: {
      zh: "「若神吩咐我做一切事，我就能做。」（17:50）造船的故事與聖經的挪亞方舟有呼應，也與尼腓回應兄長們的長篇話（17:23-47，重述出埃及的歷史）連在一起。豐盛之地的位置，書中只說在曠野的海邊；學者與信徒有各種推測。",
      en: "“If God had commanded me to do all things I could do them” (17:50). The shipbuilding story echoes Noah’s ark in the Bible and is joined to Nephi’s long reply to his brothers (17:23–47), which retells the Exodus. The book says only that Bountiful lay by the sea at the end of the wilderness journey; believers and scholars have various proposals."
    },
    tip: {
      zh: "造船的故事與聖經的挪亞方舟有呼應；尼腓回應兄長們的長篇話（17:23-47）重述了出埃及的歷史；豐盛之地的位置書中只說在海邊，各種推測都沒有定論。",
      en: "The shipbuilding story echoes Noah’s ark; Nephi’s long reply (17:23–47) retells the Exodus; the book only says Bountiful was by the sea, and the various proposals remain unsettled."
    },
    related: ["nephi", "i_will_go_and_do", "storm_on_the_great_deep", "liahona"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "storm_on_the_great_deep", book: "bom-1nephi", no: 15, kind: "other", type: "power", rarity: 3,
    zh: "海上的風暴", en: "The Storm at Sea",
    tag: { zh: "風停了，風暴也停了，就有大寧靜", en: "The Winds Did Cease, and There Was a Great Calm" },
    role: { zh: "被捆綁的尼腓與風暴（18:9-23）", en: "The bound Nephi and the storm (18:9–23)" },
    ch: [18],
    passages: ["18:9-23"],
    moves: [
      { zh: "被兄長捆綁", en: "Laman and Lemuel Bind Him", ref: "18:11",
        dzh: "拉曼與雷米爾用繩子把我綁起來，對我十分粗暴；然而主容許，要顯示祂的能力。",
        den: "Laman and Lemuel did take me and bind me with cords, and they did treat me with much harshness; nevertheless, the Lord did suffer it" },
      { zh: "風暴平息", en: "A Great Calm", ref: "18:21",
        dzh: "他們鬆開我之後，我拿起羅盤，它照我的意思運作；我向主禱告，風停了，風暴也停了，就有大寧靜。",
        den: "I prayed unto the Lord; and after I had prayed the winds did cease, and the storm did cease, and there was a great calm." }
    ],
    traits: [
      { k: "strength", zh: "被綁了四天，仍向主禱告，沒有懷恨（18:16；18:21）", en: "Bound for four days, he still prays and bears no grudge (18:16; 18:21)" },
      { k: "weakness", zh: "兄長們一旦覺得安全，就又狂歡，忘了神（18:9）", en: "Once the brothers feel safe they revel again and forget God (18:9)" }
    ],
    lesson: {
      zh: "船出海了，一切順利，兄長們與以實瑪利的兒子們開始「跳舞、唱歌、說粗魯的話」，忘了是誰把他們帶到這裡（18:9）。尼腓勸他們，他們就生氣，把他綁了（18:11）。一場暴風把船向後推了四天，「船快要沉入深海」，他們才明白這是神的審判（18:13-15）。書中說，尼腓的妻子、孩子們「流淚祈求」也沒有使兄長們心軟；惟有看見自己快滅頂，他們才悔改，鬆開了他（18:19-20）。尼腓拿起羅盤，禱告，風停了（18:21）。這個故事描寫了一個情緒：被自己人傷害，卻仍選擇禱告而不報復。",
      en: "The ship sails, all goes well, and the brothers and Ishmael’s sons begin “to dance, and to sing, and to speak with much rudeness,” forgetting by what power they were brought here (18:9). Nephi rebukes them and they are angry and bind him (18:11). A tempest drives them back four days and “they were about to be swallowed up in the depths of the sea,” until they see it as God’s judgment (18:13–15). The book says even his wife’s and children’s tears and prayers did not soften his brothers; only seeing themselves about to perish led them to repent and loose him (18:19–20). Nephi takes the compass, prays, and the winds cease (18:21). The story pictures an emotion: being wronged by one’s own, yet choosing prayer over revenge."
    },
    quote: { ref: "18:21",
      zh: "我向主禱告之後，風停了，風暴也停了，就有大寧靜",
      en: "I prayed unto the Lord; and after I had prayed the winds did cease, and the storm did cease, and there was a great calm" },
    keyVerses: ["18:9", "18:10", "18:11", "18:13", "18:15", "18:19", "18:20", "18:21", "18:23"],
    intro: {
      zh: "「風停了，風暴也停了，就有大寧靜。」（18:21）這個故事與聖經中耶穌平靜風浪（馬可福音 4）、約拿書的風暴，都有可比較之處。18:23 記下他們抵達「應許地」，並在那裡搭起帳棚。尼腓一書常說「主容許」（18:11）的事，是書中一個不容易的主題：主容許尼腓受苦，是為了顯示祂的能力。",
      en: "“The winds did cease, and the storm did cease, and there was a great calm” (18:21). The story can be compared with Jesus calming the storm (Mark 4) and the storm in Jonah. 18:23 records their arrival at “the promised land,” where they pitch their tents. “The Lord did suffer it” (18:11) is a hard theme in the book: the Lord allows Nephi’s suffering in order to show his power."
    },
    tip: {
      zh: "這個故事可與馬可福音 4 章與約拿書的風暴對照；「主容許」（18:11）是書中一個不容易的主題。",
      en: "The story can be compared with Mark 4 and the storm in Jonah; “the Lord did suffer it” (18:11) is a hard theme in the book."
    },
    related: ["building_the_ship", "laman_and_lemuel", "nephi", "liahona"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "nephi_and_isaiah", book: "bom-1nephi", no: 16, kind: "other", type: "wisdom", rarity: 3,
    zh: "尼腓與以賽亞", en: "Nephi and Isaiah",
    tag: { zh: "我把一切經文比作我們自己", en: "I Did Liken All Scriptures Unto Us" },
    role: { zh: "兩套紀錄與引用以賽亞書（19–22 章）", en: "The two records and the quoting of Isaiah (chs. 19–22)" },
    ch: [19, 20, 21, 22],
    passages: ["19:22-24", "21:14-16", "22:25-28"],
    moves: [
      { zh: "把經文比作我們自己", en: "Likening Scripture to Ourselves", ref: "19:23",
        dzh: "為了更完全地說服他們相信主，我就把先知以賽亞所寫的讀給他們聽；我把一切經文比作我們自己。",
        den: "I did read unto them that which was written by the prophet Isaiah; for I did liken all scriptures unto us, that it might be for our profit and learning." },
      { zh: "婦人豈能忘記乳養的嬰孩？", en: "Can a Woman Forget Her Sucking Child?", ref: "21:15",
        dzh: "婦人豈能忘記她乳養的孩子，不憐恤她親生的兒子？即或有忘記的，我也不忘記你，以色列家啊！",
        den: "can a woman forget her sucking child, that she should not have compassion on the son of her womb? Yea, they may forget, yet will I not forget thee" }
    ],
    traits: [
      { k: "strength", zh: "把古代先知的話，應用在當下的處境（19:23）", en: "Applies an ancient prophet’s words to the present situation (19:23)" },
      { k: "weakness", zh: "20–21 章全文引用，對初讀者是不易的一段", en: "Chs. 20–21 quote Isaiah at length, a hard stretch for a first-time reader" }
    ],
    lesson: {
      zh: "到了應許地，尼腓把紀錄刻在兩套金屬片上（19:1-6）。他在結尾引用先知以賽亞（第 20–21 章，即以賽亞書 48–49 章），並解釋為何：「為了更完全地說服他們相信主，我就把以賽亞所寫的讀給他們聽；我把一切經文比作我們自己，使它對我們有益處與教導」（19:23）。這是一種讀經的方法：不只是看經文原本說甚麼，也問它對現在的我們說甚麼。在 21:15-16，他引用了一句聖經中最溫柔的話：婦人也許會忘記她乳養的孩子，「我卻不忘記你」。",
      en: "Having arrived in the promised land Nephi engraves his record on two sets of plates (19:1–6). He closes by quoting the prophet Isaiah (chs. 20–21, i.e. Isaiah 48–49) and explains why: “I did read unto them that which was written by the prophet Isaiah; for I did liken all scriptures unto us, that it might be for our profit and learning” (19:23). It is a way of reading: asking not only what the text originally says but what it says to us now. In 21:15–16 he quotes one of the tenderest lines in the Bible: a woman may forget her nursing child, “yet will I not forget thee.”"
    },
    quote: { ref: "19:23",
      zh: "我把一切經文比作我們自己，使它對我們有益處與教導",
      en: "I did liken all scriptures unto us, that it might be for our profit and learning" },
    keyVerses: ["19:22", "19:23", "19:24", "21:14", "21:15", "21:16", "22:26", "22:28"],
    intro: {
      zh: "「我把一切經文比作我們自己，使它對我們有益處與教導。」（19:23）尼腓一書第 20–21 章是以賽亞書 48–49 章的引文，用字與英王欽定本（KJV）相近，與聖經經文有些差異。這些差異的來源（譯本、抄本傳承，或其他），信徒與學者看法不同。尼腓二書後面還有更長的以賽亞書引文。",
      en: "“I did liken all scriptures unto us, that it might be for our profit and learning” (19:23). 1 Nephi 20–21 quote Isaiah 48–49 in wording close to the King James Version, with some differences from the Bible text. The source of those differences (translation, manuscript tradition, or something else) believers and scholars see differently. 2 Nephi has longer Isaiah quotations still."
    },
    tip: {
      zh: "第 20–21 章是以賽亞書 48–49 章的引文，用字與英王欽定本相近，與聖經經文的差異的來源，信徒與學者看法不同；尼腓二書有更長的以賽亞書引文。",
      en: "Chs. 20–21 quote Isaiah 48–49 in wording close to the KJV, and the source of the differences from the Bible text believers and scholars see differently; 2 Nephi has longer Isaiah quotations."
    },
    related: ["nephi", "brass_plates", "nephis_vision_of_the_lamb", "tree_of_life"]
  }

);
