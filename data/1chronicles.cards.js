// 聖經人物卡 · 歷代志上 (1 Chronicles) — book info + cards.
// Verse text comes from data/1chronicles.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/1chronicles.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (2 Sam 5–7, 24; Ps 96, 105, 106; 2 Chr 3:1; Ruth 4) appear in prose only.
// Flagged rather than decided: the large numbers (gold and silver in 22:14, the census figures in 21:5); "Satan" in 21:1
// beside "Yahweh" in 2 Sam 24:1; the differences from Samuel (what Chronicles leaves out); the meaning of "Jabez" and his
// prayer; the harsh treatment of the Ammonite towns (20:3); and the date and author of the book.

window.BOOKS.push({
  id: "1chronicles",
  zh: "歷代志上", en: "1 Chronicles", abbr: { zh: "代上", en: "1Ch" },
  chapters: 29,
  order: 13, section: { zh: "歷史書", en: "History" },
  fan: ["all_things_come_from_you", "davids_song_of_thanks", "jabez"],
  summary: {
    zh: "歷代志上寫給被擄歸回的人，重新講述他們的故事。前九章是家譜，從亞當一直到被擄後歸回的居民，告訴讀者：你們仍是神的子民，有根可尋（1–9 章）。其中插入雅比斯的禱告（4:9-10）。第 10 章簡短記掃羅之死，然後幾乎全部寫大衛：他受膏作王、得勇士相助（11–12 章），把約櫃運到耶路撒冷（13–16 章），神應許他的後裔要建殿、國位永遠堅定（17 章），打勝仗（18–20 章），數點百姓的罪和在阿珥楠禾場築壇（21 章）。最後數章是大衛為聖殿作一切預備：材料、利未人、祭司、歌唱者、守門人的班次（22–26 章）、軍政首領（27 章），囑咐所羅門（28 章），並獻上禱告（29 章）。與撒母耳記相比，歷代志很少記大衛的私人過犯，著眼在敬拜和聖殿。",
    en: "1 Chronicles is written for people back from exile, retelling their story. The first nine chapters are genealogies from Adam to the returned residents: you are still God’s people, with roots (chs. 1–9), and in them stands Jabez’s prayer (4:9–10). Chapter 10 records Saul’s death briefly, and then almost everything is about David: anointed king and helped by mighty men (chs. 11–12), bringing the ark to Jerusalem (chs. 13–16), God’s promise that his son will build a house and his throne endure (ch. 17), victories (chs. 18–20), the sin of the census and the altar on Ornan’s threshing floor (ch. 21). The last chapters are David preparing everything for the temple: materials, the divisions of Levites, priests, singers and gatekeepers (chs. 22–26), officials (ch. 27), his charge to Solomon (ch. 28) and his prayer (ch. 29). Compared with Samuel, Chronicles says little of David’s private sins; its eye is on worship and the temple."
  },
  outline: [
    { zh: "從亞當到以掃的家譜", en: "Genealogy from Adam to Esau" },
    { zh: "以色列與猶大的家譜", en: "The line of Israel and Judah" },
    { zh: "大衛的子孫", en: "David’s descendants" },
    { zh: "猶大與西緬；雅比斯的禱告", en: "Judah and Simeon; Jabez’s prayer" },
    { zh: "流便、迦得、瑪拿西半支派", en: "Reuben, Gad and half-Manasseh" },
    { zh: "利未的家譜與歌唱者", en: "Levi and the singers" },
    { zh: "其他支派的家譜", en: "Other northern tribes" },
    { zh: "便雅憫與掃羅的家系", en: "Benjamin and Saul’s line" },
    { zh: "歸回的居民與守門人", en: "The returned residents and gatekeepers" },
    { zh: "掃羅之死", en: "The death of Saul" },
    { zh: "大衛作王與他的勇士", en: "David made king; his mighty men" },
    { zh: "投奔大衛的人", en: "Those who joined David" },
    { zh: "約櫃與烏撒", en: "The ark and Uzza" },
    { zh: "大衛的宮殿與勝仗", en: "David’s palace and victories" },
    { zh: "利未人抬約櫃", en: "The Levites carry the ark" },
    { zh: "大衛的感恩詩", en: "David’s song of thanks" },
    { zh: "神與大衛立約", en: "God’s covenant with David" },
    { zh: "大衛的戰功", en: "David’s victories" },
    { zh: "與亞捫、亞蘭爭戰", en: "War with Ammon and Syria" },
    { zh: "攻取拉巴；偉人的兒子", en: "Rabbah taken; the giants’ sons" },
    { zh: "數點百姓；阿珥楠的禾場", en: "The census; Ornan’s threshing floor" },
    { zh: "大衛為建殿預備", en: "David prepares for the temple" },
    { zh: "利未人的班次", en: "The divisions of the Levites" },
    { zh: "祭司的二十四班", en: "The twenty-four courses of priests" },
    { zh: "歌唱者的班次", en: "The divisions of the singers" },
    { zh: "守門與管庫的人", en: "Gatekeepers and treasurers" },
    { zh: "軍隊與首領", en: "Army divisions and officials" },
    { zh: "大衛囑咐所羅門", en: "David charges Solomon" },
    { zh: "樂意奉獻；大衛的禱告與離世", en: "Willing gifts; David’s prayer and death" }
  ],
  notes: {
    zh: "小提示：歷代志上下原是一卷，常被認為在波斯時期（公元前 5–4 世紀）編成；作者不詳，傳統說是以斯拉。歷代志與撒母耳記、列王紀很多平行，但有選擇：它幾乎不記大衛與拔示巴的事，也少記北國；這不是隱瞞（讀者早已知道），而是為歸回的群體強調聖殿、敬拜和大衛之約。家譜看似枯燥，卻是在說「你們仍是亞伯拉罕的子孫」。數字（如 22:14 的金銀）和少數細節與撒母耳記不同（如 21:5 的人數），學者有不同解釋。讀時要分辨「記載」與「認可」。",
    en: "Good to know: 1 and 2 Chronicles were one book, usually dated to the Persian period (5th–4th century BC); the author is unnamed, with Ezra the traditional suggestion. Chronicles often parallels Samuel and Kings but selects: it says almost nothing of David and Bathsheba and little of the northern kingdom. That is not hiding things (readers already knew them) but stressing the temple, worship and the covenant with David for a returned community. The genealogies look dry but say, “you are still Abraham’s children.” Numbers (the gold and silver of 22:14) and a few details differ from Samuel (the census totals of 21:5); scholars explain them in different ways. Distinguish “recorded” from “approved.”"
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "genealogy_from_adam", book: "1chronicles", no: 1, kind: "other", type: "wisdom", rarity: 2,
    zh: "從亞當到大衛", en: "From Adam to David",
    tag: { zh: "有根可尋", en: "A People With Roots" },
    role: { zh: "九章家譜的起頭（1–3 章）", en: "The opening of nine chapters of names (chs. 1–3)" },
    ch: [1, 2, 3],
    passages: ["1:1-4", "1:27-34", "2:1-17", "3:1-10"],
    moves: [
      { zh: "從亞當開始", en: "Starting From Adam", ref: "1:1",
        dzh: "亞當生塞特；塞特生以挪士",
        den: "Adam, Seth, Enosh," },
      { zh: "第七個兒子", en: "The Seventh Son", ref: "2:15",
        dzh: "六子阿鮮，七子大衛。",
        den: "Ozem the sixth, David the seventh;" }
    ],
    traits: [
      { k: "identity", zh: "一條從亞當經亞伯拉罕到大衛的線", en: "A line from Adam through Abraham to David" },
      { k: "strength", zh: "把歸回的小群體放回全人類的故事", en: "Sets a small returned community within the whole human story" }
    ],
    lesson: {
      zh: "歷代志用一長串名字開始。「亞當生塞特」（1:1）以後，名字走到挪亞、亞伯拉罕（1:27）、以色列（2:1），然後集中到猶大與大衛（2–3 章）。對被擄歸回、人數稀少的人，這些名字是在說：你們不是一群偶然聚集的人，而是神從起初就與人同行的故事的一部分。家譜中間也有轉折：耶西的第七個兒子大衛被揀選（2:15）；猶大的家譜裡有他瑪的故事（2:4），也有波阿斯與俄備得（2:11-12，參路得記）。名單不完整，也有節略，古代家譜常是如此。",
      en: "Chronicles opens with a long string of names. After “Adam, Seth, Enosh” (1:1) they run to Noah and Abraham (1:27) and Israel (2:1), then narrow to Judah and David (chs. 2–3). To a small people back from exile the names say: you are not a chance gathering but part of the story of God with humanity from the start. There are turns within it: David, the seventh son of Jesse, is chosen (2:15); Judah’s line includes Tamar (2:4) and Boaz and Obed (2:11–12, see Ruth). The lists are selective and abbreviated, as ancient genealogies often are."
    },
    quote: { ref: "1:1",
      zh: "亞當生塞特；塞特生以挪士",
      en: "Adam, Seth, Enosh" },
    keyVerses: ["1:1", "1:4", "1:27", "1:34", "2:1", "2:12", "2:15", "3:10"],
    intro: {
      zh: "「亞當生塞特。」（1:1）一卷書從全人類的第一個人開始，走向一個王。",
      en: "“Adam, Seth, Enosh” (1:1). A book that starts with the first man and heads toward one king."
    },
    tip: {
      zh: "耶穌的家譜（太 1 章）與歷代志的大衛王統相接。",
      en: "Jesus’ genealogy (Matt 1) joins this royal line."
    },
    related: ["jabez", "david_anointed_at_hebron"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "jabez", book: "1chronicles", no: 2, kind: "person", type: "faith", rarity: 4,
    zh: "雅比斯", en: "Jabez",
    tag: { zh: "賜福與我", en: "Bless Me Indeed" },
    role: { zh: "家譜中向神呼求的人（4:9–10）", en: "A man who prays in the middle of the genealogy (4:9–10)" },
    ch: [4],
    passages: ["4:9-10"],
    moves: [
      { zh: "尊貴的人", en: "More Honorable", ref: "4:9",
        dzh: "雅比斯比他眾弟兄更尊貴，他母親給他起名叫雅比斯",
        den: "Jabez was more honorable than his brothers." },
      { zh: "呼求與應允", en: "God Granted It", ref: "4:10",
        dzh: "甚願你賜福與我，擴張我的境界，常與我同在。",
        den: "Oh that you would bless me indeed, and enlarge my border! May your hand be with me" }
    ],
    traits: [
      { k: "strength", zh: "把名字裡的「痛苦」帶到神面前", en: "Brings the “pain” in his name to God" },
      { k: "identity", zh: "只在這兩節出現，卻被記下他的禱告", en: "Appears in two verses only, yet his prayer is kept" }
    ],
    lesson: {
      zh: "在冗長的猶大家譜裡，忽然停下來：雅比斯「比他眾弟兄更尊貴」。他母親給他起名，意思與痛苦有關（4:9）。他向以色列的神呼求：賜福、擴張境界、同在、保佑不遭患難；神就應允了（4:10）。經文沒有說他怎樣得到境界，也沒有把這禱告說成公式。作者在家譜中插入這一段，多半要提醒讀者：歸回的人也可以向神呼求。求地業與安全，在那個時代是很實在的需要。",
      en: "In the long line of Judah the list suddenly pauses: Jabez “was more honorable than his brothers.” His mother’s name for him is linked with pain (4:9). He calls on the God of Israel for blessing, a larger border, God’s hand with him and protection from evil, and God grants it (4:10). The text does not say how he gained territory, nor turn the prayer into a formula. The writer likely inserted it to remind returning readers that they too could call on God; land and safety were very real needs then."
    },
    quote: { ref: "4:10",
      zh: "甚願你賜福與我",
      en: "Oh that you would bless me indeed" },
    keyVerses: ["4:9", "4:10"],
    intro: {
      zh: "「神就應允他所求的。」（4:10）兩節經文，一段禱告，一個回應。",
      en: "“God granted him that which he requested” (4:10): two verses, one prayer, one answer."
    },
    tip: {
      zh: "名字「雅比斯」與「痛苦」在原文中發音相近。",
      en: "In Hebrew the name Jabez sounds like the word for pain."
    },
    related: ["genealogy_from_adam", "cried_to_god_in_battle"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "cried_to_god_in_battle", book: "1chronicles", no: 3, kind: "other", type: "faith", rarity: 2,
    zh: "陣上呼求", en: "Crying Out in Battle",
    tag: { zh: "倚賴神", en: "They Trusted in Him" },
    role: { zh: "約旦河東兩個半支派的勝與敗（5:18–26）", en: "The eastern tribes’ victory and later fall (5:18–26)" },
    ch: [5],
    passages: ["5:18-26"],
    moves: [
      { zh: "呼求得助", en: "Help in the Fight", ref: "5:20",
        dzh: "因為他們在陣上呼求神，倚賴神，神就應允他們。",
        den: "for they cried to God in the battle, and he answered them, because they put their trust in him." },
      { zh: "離棄而被擄", en: "Then They Turned Away", ref: "5:25",
        dzh: "他們得罪了他們列祖的神，隨從那地之民的神行邪淫",
        den: "They trespassed against the God of their fathers, and played the prostitute after the gods of the peoples of the land" }
    ],
    traits: [
      { k: "strength", zh: "善戰的勇士，關鍵時呼求神（5:18、20）", en: "Skilled warriors who cry to God when it counts (5:18, 20)" },
      { k: "weakness", zh: "後來背離神，被亞述擄去（5:25-26）", en: "Later turn from God and are carried off by Assyria (5:25–26)" }
    ],
    lesson: {
      zh: "流便、迦得和瑪拿西半支派有善戰的勇士四萬多人，與夏甲人爭戰時，他們「呼求神，倚賴神，神就應允他們」（5:20）。作者把勝利歸於倚靠，不單是兵力。可是故事沒有停在勝利：他們後來隨從當地的神，神就激動亞述王，把他們擄走（5:25-26）。歷代志常這樣把「尋求」與「離棄」放在一起，讓歸回的人看見：選擇有後果。",
      en: "Reuben, Gad and half of Manasseh have over forty thousand skilled warriors, and in their war with the Hagrites “they cried to God in the battle, and he answered them” (5:20). The author credits the victory to trust, not numbers alone. But the story does not stop there: they later follow the gods of the land, and God stirs the Assyrian king to carry them off (5:25–26). Chronicles often sets seeking beside forsaking, so that returning readers see that choices bear fruit."
    },
    quote: { ref: "5:20",
      zh: "他們在陣上呼求神",
      en: "they cried to God in the battle" },
    keyVerses: ["5:18", "5:20", "5:22", "5:24", "5:25", "5:26"],
    intro: {
      zh: "「神就應允他們。」（5:20）一段很短的勝敗史。",
      en: "“He answered them” (5:20): a short history of win and loss."
    },
    tip: {
      zh: "「呼求」與「倚靠」是歷代志的重要主題。",
      en: "Crying out and trusting are key themes in Chronicles."
    },
    related: ["jabez", "david_wins_wherever_he_goes"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "asaph_heman_jeduthun", book: "1chronicles", no: 4, kind: "person", type: "faith", rarity: 3,
    zh: "亞薩、希幔、耶杜頓", en: "Asaph, Heman, Jeduthun",
    tag: { zh: "以詩歌事奉", en: "Prophesy With Harps" },
    role: { zh: "大衛所立的歌唱領袖（6、15、25 章）", en: "The song leaders David appointed (chs. 6, 15, 25)" },
    ch: [6, 15, 16, 25],
    passages: ["6:31-48", "15:16-19", "25:1-8"],
    moves: [
      { zh: "約櫃安歇後", en: "After the Ark Rested", ref: "6:31",
        dzh: "約櫃安設之後，大衛派人在耶和華殿中管理歌唱的事。",
        den: "These are they whom David set over the service of song in Yahweh’s house" },
      { zh: "以琴說預言", en: "Prophesying in Song", ref: "25:1",
        dzh: "分派亞薩、希幔，並耶杜頓的子孫彈琴、鼓瑟、敲鈸、唱歌",
        den: "who were to prophesy with harps, with stringed instruments, and with cymbals" }
    ],
    traits: [
      { k: "strength", zh: "學習頌讚，善於歌唱的有 288 人（25:7）", en: "Trained in song: 288 skilled singers (25:7)" },
      { k: "identity", zh: "利未人，父子相傳的事奉（25:6）", en: "Levites, serving father and sons together (25:6)" }
    ],
    lesson: {
      zh: "大衛安置約櫃後，派人掌管歌唱（6:31）。亞薩、希幔、耶杜頓的子孫「彈琴、鼓瑟、敲鈸、唱歌」，原文用的是「說預言」（25:1）。歌唱在這裡不是餘興，而是傳達神話語的事奉。希幔是大衛的先見（25:5），他的兒女也參與。詩篇有多篇題為「亞薩的詩」，與這些歌唱家族相關。學徒與師傅一同抽籤分班（25:8），人人有份。歷代志對敬拜的重視，在此清楚可見。",
      en: "Once the ark rests, David sets men over the singing (6:31). The sons of Asaph, Heman and Jeduthun play harps, strings and cymbals; the Hebrew says they “prophesy” (25:1). Song here is no interlude but a service that carries God’s word. Heman is the king’s seer (25:5), and his children join him. Several psalms are headed “of Asaph,” tied to these families. Teacher and pupil alike cast lots for their turns (25:8). Chronicles’ care for worship shows clearly."
    },
    quote: { ref: "25:7",
      zh: "他們和他們的弟兄學習頌讚耶和華",
      en: "who were instructed in singing to Yahweh" },
    keyVerses: ["6:31", "6:32", "25:1", "25:5", "25:6", "25:7", "25:8"],
    intro: {
      zh: "「學習頌讚耶和華。」（25:7）敬拜也要學習。",
      en: "“Instructed in singing to Yahweh” (25:7): worship is learned too."
    },
    tip: {
      zh: "詩篇 73–83 篇題為「亞薩的詩」。",
      en: "Psalms 73–83 bear Asaph’s name."
    },
    related: ["davids_song_of_thanks", "levites_bear_the_ark"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "gatekeepers_of_the_temple", book: "1chronicles", no: 5, kind: "other", type: "harvest", rarity: 2,
    zh: "守門的利未人", en: "The Gatekeepers",
    tag: { zh: "每早開門", en: "Opening It Each Morning" },
    role: { zh: "看守聖殿門戶與庫房的人（9、26 章）", en: "Those who keep the temple’s gates and stores (chs. 9, 26)" },
    ch: [9, 26],
    passages: ["9:17-34", "26:1-19"],
    moves: [
      { zh: "按班看守", en: "On Duty by Turns", ref: "9:23",
        dzh: "他們和他們的子孫按著班次看守耶和華殿的門",
        den: "So they and their children had the oversight of the gates of Yahweh’s house" },
      { zh: "清早開門", en: "Morning by Morning", ref: "9:27",
        dzh: "因委託他們守殿，要每日早晨開門。",
        den: "They stayed around God’s house, because that duty was on them; and to their duty was its opening morning by morning." }
    ],
    traits: [
      { k: "strength", zh: "日夜輪班，忠心於不起眼的職分（9:25-27）", en: "Faithful in turns at a quiet, humble task (9:25–27)" },
      { k: "identity", zh: "可拉的後代中有守門的（9:19）", en: "Descendants of Korah serve here (9:19)" }
    ],
    lesson: {
      zh: "有人唱歌，有人獻祭，也有人守門、管器皿、預備陳設餅（9:28-32）。守門的住在神殿四圍，每天早晨開門（9:27）。他們的班次由抽籤決定，不分老少（26:13）。可拉的子孫曾參與叛逆（民 16 章），他們的後代卻在殿中忠心服事，這是一個值得留意的對照。歷代志記下這些名字，表明敬拜不只在台前，也在門口和庫房。",
      en: "Some sing, some sacrifice, and some keep the gates, the vessels and the showbread (9:28–32). The gatekeepers live around God’s house and open it each morning (9:27). Their turns are fixed by lot, young and old alike (26:13). Korah joined a rebellion (Num 16), yet his descendants serve faithfully in the temple: a striking contrast. By keeping these names Chronicles says that worship happens not only up front but also at the doors and in the storerooms."
    },
    quote: { ref: "9:27",
      zh: "要每日早晨開門",
      en: "to their duty was its opening morning by morning" },
    keyVerses: ["9:19", "9:22", "9:23", "9:27", "26:12", "26:13", "26:19"],
    intro: {
      zh: "「每日早晨開門。」（9:27）日復一日的忠心。",
      en: "“Opening morning by morning” (9:27): faithfulness day after day."
    },
    tip: {
      zh: "詩篇 84:10 說寧可在神殿中看門。",
      en: "Psalm 84:10 would rather be a doorkeeper in God’s house."
    },
    related: ["asaph_heman_jeduthun", "obed_edom_blessed"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "saul_dies_unfaithful", book: "1chronicles", no: 6, kind: "other", type: "power", rarity: 2,
    zh: "掃羅的下場", en: "Saul’s Fall",
    tag: { zh: "沒有求問耶和華", en: "He Didn’t Inquire of Yahweh" },
    role: { zh: "歷代志以掃羅之死引出大衛（10 章）", en: "Saul’s death opens the way to David (ch. 10)" },
    ch: [10],
    passages: ["10:1-14"],
    moves: [
      { zh: "基利波山", en: "On Mount Gilboa", ref: "10:1",
        dzh: "以色列人在非利士人面前逃跑，在基利波山有被殺仆倒的。",
        den: "the men of Israel fled from before the Philistines, and fell down slain on Mount Gilboa." },
      { zh: "國歸大衛", en: "The Kingdom Turns", ref: "10:14",
        dzh: "耶和華使他被殺，把國歸於耶西的兒子大衛。",
        den: "Therefore he killed him, and turned the kingdom over to David the son of Jesse." }
    ],
    traits: [
      { k: "weakness", zh: "干犯耶和華，求問交鬼的婦人（10:13）", en: "Trespasses, and consults a medium (10:13)" },
      { k: "strength", zh: "基列雅比的勇士冒險收殮他（10:11-12）", en: "Men of Jabesh-gilead risk their lives to bury him (10:11–12)" }
    ],
    lesson: {
      zh: "歷代志把掃羅整個王朝濃縮成一章。他在基利波山戰敗身亡，兒子也死了。作者隨即解釋：他干犯耶和華，沒有遵守他的命，又求問交鬼的婦人，「沒有求問耶和華」（10:13-14）。「求問」和「尋求」是歷代志反覆出現的詞。也記下基列雅比的勇士取回屍身、禁食七天（10:11-12），那是對舊恩的報答（撒上 11 章）。這一章是大衛故事的序幕。",
      en: "Chronicles compresses Saul’s whole reign into one chapter. He is defeated and dies on Mount Gilboa with his sons. The author explains at once: he trespassed against Yahweh, did not keep his word, consulted a medium and “didn’t inquire of Yahweh” (10:13–14). Inquiring and seeking recur throughout Chronicles. It also records the men of Jabesh-gilead recovering the bodies and fasting seven days (10:11–12), repaying an old rescue (1 Sam 11). The chapter is the prologue to David."
    },
    quote: { ref: "10:14",
      zh: "把國歸於耶西的兒子大衛",
      en: "turned the kingdom over to David the son of Jesse" },
    keyVerses: ["10:1", "10:6", "10:11", "10:12", "10:13", "10:14"],
    intro: {
      zh: "「沒有求問耶和華。」（10:14）全章的結論。",
      en: "“Didn’t inquire of Yahweh” (10:14): the chapter’s verdict."
    },
    tip: {
      zh: "留意「尋求」「求問」在歷代志中的分量。",
      en: "Watch how much Chronicles makes of seeking God."
    },
    related: ["david_anointed_at_hebron"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "david_anointed_at_hebron", book: "1chronicles", no: 7, kind: "other", type: "power", rarity: 4,
    zh: "希伯崙受膏", en: "Anointed at Hebron",
    tag: { zh: "你必牧養我的民", en: "You Shall Shepherd My People" },
    role: { zh: "以色列眾人聚集膏大衛作王（11–12 章）", en: "All Israel gathers to make David king (chs. 11–12)" },
    ch: [11, 12],
    passages: ["11:1-9", "12:38-40"],
    moves: [
      { zh: "立約膏王", en: "Covenant and Anointing", ref: "11:3",
        dzh: "大衛在希伯崙耶和華面前與他們立約，他們就膏大衛作以色列的王",
        den: "David made a covenant with them in Hebron before Yahweh; and they anointed David king over Israel" },
      { zh: "日見強盛", en: "Greater and Greater", ref: "11:9",
        dzh: "大衛日見強盛，因為萬軍之耶和華與他同在。",
        den: "David grew greater and greater; for Yahweh of Armies was with him." }
    ],
    traits: [
      { k: "strength", zh: "眾支派「一心」要立他作王（12:38）", en: "The tribes are of one heart to make him king (12:38)" },
      { k: "identity", zh: "牧養百姓的王（11:2）", en: "A king who shepherds the people (11:2)" }
    ],
    lesson: {
      zh: "以色列人來到希伯崙，對大衛說：「我們原是你的骨肉」，又提起神的應許：你必牧養我的民（11:1-2）。大衛與他們立約，他們膏他作王。歷代志把掃羅死後的內戰略去，直接呈現全以色列同心。大衛攻取錫安，建為大衛城（11:5-7），日見強盛，原因只有一句：耶和華與他同在（11:9）。各支派帶餅和無花果餅前來慶祝，三天歡樂（12:39-40）。這幅合一的畫面，對歸回的人很有分量。",
      en: "The people come to David at Hebron: “we are your bone and your flesh,” and they recall God’s word that he should shepherd his people (11:1–2). David makes a covenant with them and they anoint him. Chronicles passes over the civil war after Saul and shows all Israel united. David takes Zion and makes it the City of David (11:5–7), and grows greater for one stated reason: Yahweh was with him (11:9). The tribes bring bread and cakes of figs and feast three days (12:39–40). That picture of unity would have meant much to the returned exiles."
    },
    quote: { ref: "11:9",
      zh: "大衛日見強盛",
      en: "David grew greater and greater" },
    keyVerses: ["11:1", "11:2", "11:3", "11:9", "12:38", "12:40"],
    intro: {
      zh: "「以色列其餘的人也都一心要立大衛作王。」（12:38）",
      en: "“The rest also of Israel were of one heart to make David king” (12:38)."
    },
    tip: {
      zh: "與撒母耳記下 5 章對照讀。",
      en: "Compare 2 Samuel 5."
    },
    related: ["men_of_issachar", "saul_dies_unfaithful", "god_will_build_your_house"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "men_of_issachar", book: "1chronicles", no: 8, kind: "person", type: "wisdom", rarity: 3,
    zh: "以薩迦的首領", en: "Men of Issachar",
    tag: { zh: "通達時務", en: "Understanding the Times" },
    role: { zh: "知道以色列當行之事的二百族長（12:32）", en: "Two hundred chiefs who knew what Israel should do (12:32)" },
    ch: [12],
    passages: ["12:23-40"],
    moves: [
      { zh: "通達時務", en: "Reading the Times", ref: "12:32",
        dzh: "都通達時務，知道以色列人所當行的",
        den: "men who had understanding of the times, to know what Israel ought to do" },
      { zh: "歡樂的宴席", en: "A Joyful Feast", ref: "12:40",
        dzh: "因為以色列人甚是歡樂。",
        den: "for there was joy in Israel." }
    ],
    traits: [
      { k: "strength", zh: "判斷形勢，族人聽從（12:32）", en: "They read the situation and their kin follow (12:32)" },
      { k: "identity", zh: "以薩迦支派的二百族長", en: "Two hundred heads of Issachar" }
    ],
    lesson: {
      zh: "投奔大衛的名單中，各支派多以兵力計算，唯獨以薩迦被描述為「通達時務，知道以色列人所當行的」（12:32）。在新舊王朝交替之際，看清方向與有多少刀槍同樣重要。他們有二百族長，弟兄都聽他們的話。經文沒有說他們怎樣「通達」，不宜讀成占星或預測；重點是判斷力。其後各支派帶糧食來慶賀，「以色列人甚是歡樂」（12:40）。",
      en: "In the roll of those who came to David most tribes are counted by their fighting men, but Issachar is described as having “understanding of the times, to know what Israel ought to do” (12:32). At a change of dynasty, seeing the way matters as much as swords. There were two hundred chiefs, and their kin obeyed them. The text does not say how they understood; it is better read as judgment than astrology or prediction. Then the tribes bring food to celebrate, “for there was joy in Israel” (12:40)."
    },
    quote: { ref: "12:32",
      zh: "通達時務，知道以色列人所當行的",
      en: "men who had understanding of the times" },
    keyVerses: ["12:23", "12:32", "12:38", "12:40"],
    intro: {
      zh: "「通達時務。」（12:32）智慧是知道當做甚麼。",
      en: "“Understanding of the times” (12:32): wisdom is knowing what to do."
    },
    tip: {
      zh: "可與箴言中的「明哲」對照。",
      en: "Compare the prudence praised in Proverbs."
    },
    related: ["david_anointed_at_hebron"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "uzzah_and_the_cart", book: "1chronicles", no: 9, kind: "other", type: "heaven", rarity: 3,
    zh: "新車與烏撒", en: "Uzza and the Cart",
    tag: { zh: "怎可運到我這裡來", en: "How Can I Bring It Home?" },
    role: { zh: "第一次運約櫃的悲劇（13 章）", en: "The failed first attempt to bring the ark (ch. 13)" },
    ch: [13],
    passages: ["13:1-14"],
    moves: [
      { zh: "新車運櫃", en: "On a New Cart", ref: "13:7",
        dzh: "他們將神的約櫃從亞比拿達的家裡抬出來，放在新車上。",
        den: "They carried God’s ark on a new cart, and brought it out of Abinadab’s house" },
      { zh: "大衛懼怕", en: "David Was Afraid", ref: "13:12",
        dzh: "大衛懼怕神，說：「神的約櫃怎可運到我這裡來？」",
        den: "David was afraid of God that day, saying, “How can I bring God’s ark home to me?”" }
    ],
    traits: [
      { k: "strength", zh: "本意是尋回掃羅時代忽略的約櫃（13:3）", en: "The aim was good: to seek the neglected ark (13:3)" },
      { k: "weakness", zh: "沒有按律法由利未人用槓抬（15:13、15）", en: "Not carried by Levites on poles as the law required (15:13, 15)" }
    ],
    lesson: {
      zh: "大衛招聚全以色列，要把掃羅年間沒有求問的約櫃接回來（13:3）。眾人歡樂奏樂，把約櫃放在新車上；牛失前蹄，烏撒伸手一扶，就死在神面前（13:9-10）。這一幕使人震驚，大衛又愁煩又懼怕。第二次運送時，大衛說明原因：先前沒有按定例由利未人抬（15:12-15）。歷代志藉此強調：好心也要按神的方法。約櫃代表神的同在，不可隨意處理。這是一段嚴肅的經文。",
      en: "David gathers all Israel to bring home the ark that had gone unconsulted in Saul’s day (13:3). With joyful music they set it on a new cart; the oxen stumble, Uzza puts out his hand and dies before God (13:9–10). The scene is shocking, and David is grieved and afraid. At the second attempt he explains: before, the Levites had not carried it as prescribed (15:12–15). Chronicles stresses that good intentions must go God’s way. The ark stands for God’s presence and is not to be handled lightly. It is a sobering passage."
    },
    quote: { ref: "13:12",
      zh: "神的約櫃怎可運到我這裡來",
      en: "How can I bring God’s ark home to me?" },
    keyVerses: ["13:3", "13:7", "13:9", "13:10", "13:12", "13:14"],
    intro: {
      zh: "「大衛懼怕神。」（13:12）歡樂突然變成敬畏。",
      en: "“David was afraid of God” (13:12): joy turns suddenly to awe."
    },
    tip: {
      zh: "律法要求用槓抬（民 4:15；出 25:14）。",
      en: "The law required poles (Num 4:15; Exod 25:14)."
    },
    related: ["levites_bear_the_ark", "obed_edom_blessed"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "obed_edom_blessed", book: "1chronicles", no: 10, kind: "person", type: "love", rarity: 3,
    zh: "俄別‧以東", en: "Obed-Edom",
    tag: { zh: "耶和華賜福他的家", en: "Yahweh Blessed His House" },
    role: { zh: "收留約櫃的人，後來守門（13、15、26 章）", en: "Keeper of the ark, later a gatekeeper (chs. 13, 15, 26)" },
    ch: [13, 15, 16, 26],
    names: ["俄別‧以東"],
    moves: [
      { zh: "收留約櫃", en: "Sheltering the Ark", ref: "13:14",
        dzh: "神的約櫃在俄別‧以東家中三個月，耶和華賜福給俄別‧以東的家",
        den: "God’s ark remained with the family of Obed-Edom in his house three months" },
      { zh: "子孫眾多", en: "A Blessed Household", ref: "26:5",
        dzh: "因為神賜福與俄別‧以東。",
        den: "for God blessed him." }
    ],
    traits: [
      { k: "strength", zh: "子孫「都是善於辦事的壯士」（26:8）", en: "His sons are able men for the work (26:8)" },
      { k: "identity", zh: "迦特人稱呼，後列於守門的利未人", en: "Called the Gittite, later listed among Levite gatekeepers" }
    ],
    lesson: {
      zh: "烏撒之事後，大衛不敢把約櫃運進城，就寄在俄別‧以東家中三個月，「耶和華賜福給俄別‧以東的家和他一切所有的」（13:14）。約櫃不再是令人驚懼的物件，在他家裡帶來祝福。後來他出現在歌唱與守門的名單中，子孫眾多（15:24；26:4-8），經文說「神賜福與俄別‧以東」（26:5）。學者對各處的「俄別‧以東」是否同一人有不同看法。",
      en: "After Uzza’s death David dares not bring the ark into the city and leaves it three months in Obed-Edom’s house, “and Yahweh blessed Obed-Edom’s house and all that he had” (13:14). The ark that had caused terror brings blessing in his home. He later appears among the musicians and gatekeepers with many sons (15:24; 26:4–8), “for God blessed him” (26:5). Scholars differ on whether all the mentions of Obed-Edom are the same man."
    },
    quote: { ref: "26:5",
      zh: "神賜福與俄別‧以東",
      en: "for God blessed him." },
    keyVerses: ["13:13", "13:14", "15:24", "16:38", "26:4", "26:5", "26:8"],
    intro: {
      zh: "「耶和華賜福。」（13:14）神的同在不只帶來敬畏，也帶來祝福。",
      en: "“Yahweh blessed” (13:14): God’s presence brings not only awe but blessing."
    },
    tip: {
      zh: "「迦特人」表示他可能出身外邦城市。",
      en: "“The Gittite” may point to origins in Gath."
    },
    related: ["uzzah_and_the_cart", "gatekeepers_of_the_temple"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "levites_bear_the_ark", book: "1chronicles", no: 11, kind: "other", type: "faith", rarity: 3,
    zh: "利未人抬約櫃", en: "The Levites Bear the Ark",
    tag: { zh: "照摩西所吩咐的", en: "As Moses Commanded" },
    role: { zh: "第二次運約櫃，按定例而行（15 章）", en: "The second journey, done by the rule (ch. 15)" },
    ch: [15],
    passages: ["15:1-29"],
    moves: [
      { zh: "只有利未人", en: "Only the Levites", ref: "15:2",
        dzh: "除了利未人之外，無人可抬神的約櫃",
        den: "No one ought to carry God’s ark but the Levites." },
      { zh: "肩抬約櫃", en: "On Their Shoulders", ref: "15:15",
        dzh: "利未子孫就用槓，肩抬神的約櫃，是照耶和華藉摩西所吩咐的。",
        den: "The children of the Levites bore God’s ark on their shoulders with its poles, as Moses commanded" }
    ],
    traits: [
      { k: "strength", zh: "自潔、按班、奏樂，歡喜地迎約櫃（15:14、16）", en: "They purify themselves, take their places and rejoice (15:14, 16)" },
      { k: "identity", zh: "大衛穿細麻布以弗得（15:27）", en: "David wears a linen ephod (15:27)" }
    ],
    lesson: {
      zh: "大衛先預備帳幕，聲明只有利未人可抬約櫃，吩咐他們自潔（15:2、12）。這次用槓肩抬，按摩西所吩咐的。樂師敲鈸、鼓瑟、彈琴，百姓歡呼吹角。大衛與抬櫃的人同穿細麻布外袍，踴躍跳舞；掃羅的女兒米甲從窗戶裡看見，心裡輕視他（15:29）。同一件事，有人歡喜敬拜，有人鄙視。歷代志把這遊行寫得很細緻，是讓歸回的人看見敬拜的榜樣。",
      en: "David first prepares a tent, declares that only Levites may carry the ark and tells them to purify themselves (15:2, 12). This time it is borne on poles on their shoulders, as Moses commanded. Musicians sound cymbals, lyres and harps and the people shout with trumpets. David dances in a linen robe among the bearers, and Saul’s daughter Michal watches from a window and despises him (15:29). One event, one worships with joy and another scorns. Chronicles details the procession as a model of worship for the returned community."
    },
    quote: { ref: "15:2",
      zh: "耶和華揀選他們抬神的約櫃",
      en: "Yahweh has chosen them to carry God’s ark" },
    keyVerses: ["15:2", "15:12", "15:13", "15:15", "15:27", "15:28", "15:29"],
    intro: {
      zh: "「照耶和華藉摩西所吩咐的。」（15:15）歡樂與順服並行。",
      en: "“As Moses commanded” (15:15): joy and obedience together."
    },
    tip: {
      zh: "與撒母耳記下 6 章對照，歷代志多記利未人。",
      en: "Compared with 2 Samuel 6, Chronicles adds the Levites."
    },
    related: ["uzzah_and_the_cart", "davids_song_of_thanks", "asaph_heman_jeduthun"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "davids_song_of_thanks", book: "1chronicles", no: 12, kind: "other", type: "faith", rarity: 5,
    zh: "感恩詩", en: "The Song of Thanks",
    tag: { zh: "他的慈愛永遠長存", en: "His Kindness Endures" },
    role: { zh: "約櫃安歇時獻上的頌歌（16 章）", en: "The hymn sung as the ark comes to rest (ch. 16)" },
    ch: [16],
    passages: ["16:7-36"],
    moves: [
      { zh: "稱謝與傳揚", en: "Give Thanks, Tell It", ref: "16:8",
        dzh: "你們要稱謝耶和華，求告他的名，在萬民中傳揚他的作為！",
        den: "Oh give thanks to Yahweh. Call on his name. Make what he has done known among the peoples." },
      { zh: "尋求他的面", en: "Seek His Face", ref: "16:11",
        dzh: "要尋求耶和華與他的能力，時常尋求他的面。",
        den: "Seek Yahweh and his strength. Seek his face forever more." }
    ],
    traits: [
      { k: "strength", zh: "記念立約，又向萬國宣告（16:15、24）", en: "Remembers the covenant and tells the nations (16:15, 24)" },
      { k: "identity", zh: "眾民以「阿們」回應（16:36）", en: "The people answer “Amen” (16:36)" }
    ],
    lesson: {
      zh: "大衛藉亞薩和弟兄初次唱詩稱頌（16:7）。詩中記念亞伯拉罕、以撒、雅各的約（16:15-18），回想列祖寄居時神的保護（16:19-22），又呼喚全地歌唱：「耶和華作王了！」（16:31），連海洋、田野、樹林都要歡呼。詩的內容與詩篇 105、96、106 篇的部分相近。它以感恩開頭與收結：「他的慈愛永遠長存」（16:34）。對沒有大衛王的歸回群體，「耶和華作王」是一句安慰。",
      en: "Through Asaph and his kin David first gives a hymn of thanks (16:7). It recalls the covenant with Abraham, Isaac and Jacob (16:15–18) and God’s care when the fathers were few and wandering (16:19–22), and calls the whole earth to sing: “Yahweh reigns!” (16:31), with sea, field and forest joining. Much of it matches parts of Psalms 105, 96 and 106. It begins and ends in thanks: “his loving kindness endures forever” (16:34). For a community with no David on the throne, “Yahweh reigns” was a comfort."
    },
    quote: { ref: "16:34",
      zh: "他的慈愛永遠長存",
      en: "his loving kindness endures forever" },
    keyVerses: ["16:7", "16:8", "16:11", "16:15", "16:23", "16:31", "16:34", "16:36"],
    intro: {
      zh: "「應當稱謝耶和華。」（16:34）整首詩的主題是記念和傳揚。",
      en: "“Oh give thanks to Yahweh” (16:34): the song is remembering and telling."
    },
    tip: {
      zh: "與詩篇 105:1-15、96 篇對照。",
      en: "Compare Psalm 105:1–15 and Psalm 96."
    },
    related: ["levites_bear_the_ark", "asaph_heman_jeduthun", "all_things_come_from_you"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "god_will_build_your_house", book: "1chronicles", no: 13, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "神與大衛立約", en: "God Will Build Your House",
    tag: { zh: "我必為你建立家室", en: "Yahweh Will Build You a House" },
    role: { zh: "大衛想建殿，神反應許為他建家（17 章）", en: "David wants to build for God; God promises to build for him (ch. 17)" },
    ch: [17],
    passages: ["17:1-27"],
    moves: [
      { zh: "建立家室", en: "A House for David", ref: "17:10",
        dzh: "我─耶和華應許你，必為你建立家室。",
        den: "Moreover I tell you that Yahweh will build you a house." },
      { zh: "我是誰", en: "Who Am I?", ref: "17:16",
        dzh: "耶和華神啊，我是誰，我的家算甚麼，你竟使我到這地步呢？",
        den: "Who am I, Yahweh God, and what is my house, that you have brought me this far?" }
    ],
    traits: [
      { k: "strength", zh: "以謙卑和感恩回應應許（17:16-27）", en: "Answers the promise with humble thanks (17:16–27)" },
      { k: "identity", zh: "「我要作他的父，他要作我的子」（17:13）", en: "“I will be his father, and he will be my son” (17:13)" }
    ],
    lesson: {
      zh: "大衛住在香柏木宮中，想到約櫃還在帳幕，就想建殿。拿單起初贊成，當夜神的話卻說：建殿的不是你；是我要為你建立「家室」，即王朝（17:4-10）。你的後裔要建殿，國位堅定到永遠（17:11-14）。大衛進去坐在耶和華面前說：「我是誰？」然後求神照所應許的成就（17:16-27）。新約把這應許與耶穌相連（路 1:32-33）。歷代志沒有提到王犯罪時的管教（撒下 7:14），著重應許的永恆。",
      en: "Living in cedar while the ark is in a tent, David wants to build a temple. Nathan agrees at first, but that night God says it is not David who will build; God will build David a house, a dynasty (17:4–10). His offspring will build the temple and his throne will stand forever (17:11–14). David sits before Yahweh, asks “Who am I?” and prays that God will do as he has said (17:16–27). The New Testament links the promise with Jesus (Luke 1:32–33). Chronicles omits the line about correction when the king sins (2 Sam 7:14), stressing the promise’s permanence."
    },
    quote: { ref: "17:10",
      zh: "必為你建立家室",
      en: "Yahweh will build you a house." },
    keyVerses: ["17:4", "17:10", "17:12", "17:13", "17:16", "17:27"],
    intro: {
      zh: "「我是誰？」（17:16）想為神做事的人，反被神的恩典驚訝。",
      en: "“Who am I?” (17:16). The one who wanted to give is astonished by grace."
    },
    tip: {
      zh: "「家室」同時指房屋和王朝。",
      en: "“House” means both a building and a dynasty."
    },
    related: ["charge_to_solomon_be_strong", "david_anointed_at_hebron", "preparing_for_the_temple"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "david_wins_wherever_he_goes", book: "1chronicles", no: 14, kind: "other", type: "power", rarity: 2,
    zh: "大衛的戰功", en: "David’s Victories",
    tag: { zh: "耶和華使他得勝", en: "Yahweh Gave Victory" },
    role: { zh: "擊敗四圍的敵國（18–20 章）", en: "Defeating the surrounding nations (chs. 18–20)" },
    ch: [18, 19, 20],
    passages: ["18:1-17", "20:1-8"],
    moves: [
      { zh: "四方得勝", en: "Victory on Every Side", ref: "18:13",
        dzh: "大衛無論往哪裡去，耶和華都使他得勝。",
        den: "Yahweh gave victory to David wherever he went." },
      { zh: "秉公行義", en: "Justice and Right", ref: "18:14",
        dzh: "大衛作以色列眾人的王，又向眾民秉公行義。",
        den: "David reigned over all Israel; and he executed justice and righteousness for all his people." }
    ],
    traits: [
      { k: "strength", zh: "約押勸弟弟剛強，作大丈夫（19:13）", en: "Joab urges courage for the people and cities (19:13)" },
      { k: "weakness", zh: "戰爭的殘酷（20:3）不宜美化", en: "The harshness of war (20:3) should not be glossed over" }
    ],
    lesson: {
      zh: "這幾章記大衛擊敗非利士、摩押、瑣巴、亞蘭、以東、亞捫。經文兩次說「耶和華使他得勝」（18:6、13），又把戰利品分別為聖，留作建殿之用（18:11）。王也「向眾民秉公行義」（18:14）。20 章有殘酷的戰後處置（20:3，譯法有不同），與偉人的幾個兒子被殺。後來神說大衛流血太多，不能建殿（22:8）：戰功與聖殿之間有張力。",
      en: "These chapters record David’s defeat of the Philistines, Moab, Zobah, Syria, Edom and Ammon. Twice the text says Yahweh gave him victory (18:6, 13), and the spoil is dedicated for the temple (18:11). He also “executed justice and righteousness” (18:14). Chapter 20 has harsh treatment after a siege (20:3, variously translated) and the slaying of giants’ sons. Later God says David shed too much blood to build the temple (22:8): there is a tension between conquest and sanctuary."
    },
    quote: { ref: "18:14",
      zh: "又向眾民秉公行義",
      en: "he executed justice and righteousness for all his people" },
    keyVerses: ["18:6", "18:11", "18:13", "18:14", "19:13", "20:8"],
    intro: {
      zh: "「耶和華都使他得勝。」（18:13）歷代志把勝利歸給神。",
      en: "“Yahweh gave victory” (18:13): Chronicles gives God the credit."
    },
    tip: {
      zh: "撒母耳記下 8、10、21 章有平行記載。",
      en: "2 Samuel 8, 10 and 21 run parallel."
    },
    related: ["preparing_for_the_temple", "satan_incites_the_census"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "satan_incites_the_census", book: "1chronicles", no: 15, kind: "other", type: "scheme", rarity: 3,
    zh: "數點百姓", en: "The Census",
    tag: { zh: "落在耶和華手裡", en: "Let Me Fall Into God’s Hand" },
    role: { zh: "大衛數點百姓的罪與悔改（21:1–17）", en: "David’s sinful census and repentance (21:1–17)" },
    ch: [21],
    passages: ["21:1-17"],
    moves: [
      { zh: "撒但激動", en: "Stirred to Count", ref: "21:1",
        dzh: "撒但起來攻擊以色列人，激動大衛數點他們。",
        den: "Satan stood up against Israel, and moved David to take a census of Israel." },
      { zh: "承認罪過", en: "I Have Sinned", ref: "21:8",
        dzh: "我行這事大有罪了！現在求你除掉僕人的罪孽",
        den: "I have sinned greatly, in that I have done this thing." }
    ],
    traits: [
      { k: "strength", zh: "寧願落在神手裡，因他有豐盛憐憫（21:13）", en: "Chooses God’s hand, for his mercy is great (21:13)" },
      { k: "weakness", zh: "王命勝過約押的勸阻（21:3-4）", en: "Overrides Joab’s warning (21:3–4)" }
    ],
    lesson: {
      zh: "撒母耳記下 24:1 說「耶和華」激動大衛，歷代志這裡說「撒但」。解經者有不同理解：有的認為是從不同角度描述神容許的試探。約押勸阻，王仍堅持。神不喜悅，大衛認罪（21:8），神給三樣災讓他選，他說：「我願落在耶和華的手裡，因為他有豐盛的憐憫」（21:13）。瘟疫中，大衛求神懲罰自己，不要懲罰無辜的羊（21:17）。領袖的罪可以傷及百姓，經文並不迴避。",
      en: "2 Samuel 24:1 says Yahweh moved David; here it is “Satan.” Interpreters explain this differently, some as two angles on a temptation God permitted. Joab objects, but the king insists. God is displeased, David confesses (21:8), and offered three judgments he says, “Let me fall, I pray, into Yahweh’s hand; for his mercies are very great” (21:13). In the plague he asks that the blow fall on him, not on the innocent sheep (21:17). A leader’s sin can harm the people, and the text does not hide it."
    },
    quote: { ref: "21:13",
      zh: "我願落在耶和華的手裡",
      en: "Let me fall, I pray, into Yahweh’s hand" },
    keyVerses: ["21:1", "21:3", "21:7", "21:8", "21:13", "21:15", "21:17"],
    intro: {
      zh: "「他有豐盛的憐憫。」（21:13）即使在管教中，大衛仍信神的憐憫。",
      en: "“His mercies are very great” (21:13): even under judgment David trusts God’s mercy."
    },
    tip: {
      zh: "「撒但」在舊約中多指「敵對者」。",
      en: "In the Old Testament “satan” often means an adversary."
    },
    related: ["ornan_the_jebusite", "david_wins_wherever_he_goes"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "ornan_the_jebusite", book: "1chronicles", no: 16, kind: "heavenly", type: "heaven", rarity: 4,
    zh: "阿珥楠的禾場", en: "Ornan’s Threshing Floor",
    tag: { zh: "不用白得之物", en: "Nothing That Costs Me Nothing" },
    role: { zh: "大衛築壇之處，後來建殿（21:18–22:1）", en: "David’s altar, the future temple site (21:18–22:1)" },
    ch: [21, 22],
    passages: ["21:18-30", "22:1"],
    moves: [
      { zh: "足價購買", en: "For the Full Price", ref: "21:24",
        dzh: "我必要用足價向你買。我不用你的物獻給耶和華",
        den: "No; but I will most certainly buy it for the full price." },
      { zh: "天上降火", en: "Fire From Heaven", ref: "21:26",
        dzh: "耶和華就應允他，使火從天降在燔祭壇上。",
        den: "he answered him from the sky by fire on the altar of burnt offering." }
    ],
    traits: [
      { k: "strength", zh: "阿珥楠願白白獻出一切（21:23）", en: "Ornan offers it all freely (21:23)" },
      { k: "identity", zh: "耶布斯人的禾場，後建聖殿（22:1；代下 3:1）", en: "A Jebusite’s floor where the temple rises (22:1; 2 Chr 3:1)" }
    ],
    lesson: {
      zh: "天使奉命收手時，站在耶布斯人阿珥楠的禾場上（21:15）。神吩咐大衛在那裡築壇。阿珥楠正打麥子，願意連牛、器具、麥子一併送給王。大衛堅持付足價：「也不用白得之物獻為燔祭」（21:24），以六百舍客勒金子買下那地。壇上獻祭，火從天降，瘟疫止住。大衛說：「這就是耶和華神的殿」（22:1）。歷代志下 3:1 說所羅門在摩利亞山、這禾場上建殿。敬拜是有代價的。",
      en: "When the angel is told to stay his hand, he stands by the threshing floor of Ornan the Jebusite (21:15), and God tells David to build an altar there. Ornan, threshing wheat, would give the oxen, sledges and grain for nothing. David insists on full price, “nor offer a burnt offering that costs me nothing” (21:24), and buys the site for six hundred shekels of gold. Fire falls on the altar and the plague ends. David says, “This is the house of Yahweh God” (22:1). 2 Chronicles 3:1 places Solomon’s temple on Mount Moriah at this floor. Worship has a cost."
    },
    quote: { ref: "21:24",
      zh: "也不用白得之物獻為燔祭",
      en: "nor offer a burnt offering that costs me nothing" },
    keyVerses: ["21:18", "21:23", "21:24", "21:26", "21:27", "22:1"],
    intro: {
      zh: "「這就是耶和華神的殿。」（22:1）赦免之地成了敬拜之地。",
      en: "“This is the house of Yahweh God” (22:1): the place of pardon becomes the place of worship."
    },
    tip: {
      zh: "撒母耳記下 24 章稱他為「亞勞拿」。",
      en: "2 Samuel 24 calls him Araunah."
    },
    related: ["satan_incites_the_census", "preparing_for_the_temple"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "preparing_for_the_temple", book: "1chronicles", no: 17, kind: "other", type: "harvest", rarity: 3,
    zh: "為聖殿預備", en: "Preparing for the Temple",
    tag: { zh: "大衛盡力預備", en: "Prepared With All My Might" },
    role: { zh: "大衛積存材料、呼籲樂意奉獻（22、29 章）", en: "David gathers materials and calls for willing gifts (chs. 22, 29)" },
    ch: [22, 29],
    passages: ["22:2-5", "22:14-19", "29:1-9"],
    moves: [
      { zh: "未死之先", en: "Before He Died", ref: "22:5",
        dzh: "大衛在未死之先預備的材料甚多。",
        den: "So David prepared abundantly before his death." },
      { zh: "樂意奉獻", en: "Who Offers Willingly?", ref: "29:5",
        dzh: "今日有誰樂意將自己獻給耶和華呢？",
        den: "Who then offers willingly to consecrate himself today to Yahweh?" }
    ],
    traits: [
      { k: "strength", zh: "不能親手建，仍全力成就下一代（22:5）", en: "Though not to build, he sets up the next generation (22:5)" },
      { k: "identity", zh: "帶頭獻出私產，眾首領跟隨（29:3-9）", en: "Gives from his own wealth first, and leaders follow (29:3–9)" }
    ],
    lesson: {
      zh: "神不讓大衛建殿，他沒有因此灰心，反而為兒子「年幼嬌嫩」作大量預備：石匠、鐵、銅、香柏木、金銀（22:2-5、14）。然後自己獻上私蓄，問：「今日有誰樂意將自己獻給耶和華呢？」（29:5）眾首領樂意獻上，百姓歡喜，王也大大歡喜（29:9）。22:14 的金銀數字極大，可能是象徵或傳抄的問題。重點是：有人播種，別人收成。",
      en: "Told he would not build the temple, David does not sulk but prepares lavishly for a son who is “young and tender”: masons, iron, bronze, cedar, gold and silver (22:2–5, 14). Then he gives from his own store and asks, “Who then offers willingly to consecrate himself today to Yahweh?” (29:5). The leaders give gladly, and people and king rejoice greatly (29:9). The huge figures of 22:14 may be symbolic or a matter of transmission. The point: one sows and another reaps."
    },
    quote: { ref: "29:5",
      zh: "今日有誰樂意將自己獻給耶和華呢",
      en: "Who then offers willingly" },
    keyVerses: ["22:2", "22:5", "22:14", "22:19", "29:2", "29:3", "29:5", "29:9"],
    intro: {
      zh: "「我為我神的殿已經盡力。」（29:2）",
      en: "“I have prepared with all my might for the house of my God” (29:2)."
    },
    tip: {
      zh: "奉獻的動力是喜樂，不是勉強。",
      en: "The gifts are glad, not forced."
    },
    related: ["all_things_come_from_you", "charge_to_solomon_be_strong", "ornan_the_jebusite"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "charge_to_solomon_be_strong", book: "1chronicles", no: 18, kind: "other", type: "wisdom", rarity: 4,
    zh: "剛強去行", en: "Be Strong and Do It",
    tag: { zh: "當剛強壯膽去行", en: "Be Strong and Courageous" },
    role: { zh: "大衛對所羅門的臨別囑咐（22、28 章）", en: "David’s charge to Solomon (chs. 22, 28)" },
    ch: [22, 28],
    passages: ["22:6-16", "28:1-10", "28:20-21"],
    moves: [
      { zh: "認識你父的神", en: "Know Your Father’s God", ref: "28:9",
        dzh: "你當認識耶和華─你父的神，誠心樂意地事奉他",
        den: "know the God of your father, and serve him with a perfect heart and with a willing mind" },
      { zh: "剛強去行", en: "Be Strong and Do It", ref: "28:20",
        dzh: "你當剛強壯膽去行！不要懼怕，也不要驚惶。",
        den: "Be strong and courageous, and do it. Don’t be afraid, nor be dismayed" }
    ],
    traits: [
      { k: "strength", zh: "應許：神必不撇下、不丟棄（28:20）", en: "The promise: God will not fail or forsake (28:20)" },
      { k: "identity", zh: "公開受命於全以色列眼前（28:8）", en: "Charged publicly before all Israel (28:8)" }
    ],
    lesson: {
      zh: "大衛兩次囑咐所羅門。第一次私下說：願耶和華賜你聰明智慧，你當剛強壯膽（22:12-13）。第二次在眾首領面前：認識你父的神，誠心樂意事奉他，因他鑒察人心；尋求他，他必使你尋見（28:9）。最後又說：「剛強壯膽去行」，神「必不撇下你」（28:20），呼應摩西對約書亞的話（申 31:6-8）。信心與行動並行：有應許，也要「去行」。",
      en: "David charges Solomon twice. First privately: may Yahweh give you discretion and understanding; be strong and courageous (22:12–13). Then before the leaders: know the God of your father and serve him with a whole heart and a willing mind, for he searches hearts; if you seek him he will be found (28:9). Finally, “Be strong and courageous, and do it,” for God will not fail you (28:20), echoing Moses to Joshua (Deut 31:6–8). Faith and action go together: a promise, and a “do it.”"
    },
    quote: { ref: "28:20",
      zh: "你當剛強壯膽去行",
      en: "Be strong and courageous, and do it." },
    keyVerses: ["22:11", "22:13", "28:6", "28:8", "28:9", "28:10", "28:20"],
    intro: {
      zh: "「你若尋求他，他必使你尋見。」（28:9）",
      en: "“If you seek him, he will be found by you” (28:9)."
    },
    tip: {
      zh: "呼應約書亞記 1:9。",
      en: "Echoes Joshua 1:9."
    },
    related: ["preparing_for_the_temple", "pattern_by_the_spirit", "god_will_build_your_house"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "pattern_by_the_spirit", book: "1chronicles", no: 19, kind: "other", type: "vision", rarity: 3,
    zh: "聖殿的樣式", en: "The Pattern of the Temple",
    tag: { zh: "被靈感動所得的樣式", en: "Given by the Spirit" },
    role: { zh: "大衛把藍圖交給所羅門（28:11–19）", en: "David hands Solomon the plans (28:11–19)" },
    ch: [28],
    passages: ["28:11-19"],
    moves: [
      { zh: "靈中所得", en: "By the Spirit", ref: "28:12",
        dzh: "又將被靈感動所得的樣式，就是耶和華神殿的院子",
        den: "and the plans of all that he had by the Spirit, for the courts of Yahweh’s house" },
      { zh: "手畫的藍圖", en: "In Writing From His Hand", ref: "28:19",
        dzh: "這一切工作的樣式都是耶和華用手劃出來使我明白的。",
        den: "I have been made to understand in writing from Yahweh’s hand, even all the works of this pattern." }
    ],
    traits: [
      { k: "strength", zh: "器皿分量、班次、基路伯樣式都交代清楚（28:14-18）", en: "Weights, divisions and cherubim are all set out (28:14–18)" },
      { k: "identity", zh: "與摩西照「樣式」造帳幕相呼應（出 25:9）", en: "Echoes Moses building by the pattern shown him (Exod 25:9)" }
    ],
    lesson: {
      zh: "大衛把遊廊、旁屋、府庫、內殿、施恩所的樣式，以及祭司利未人的班次、各器皿的分量，一一指示所羅門（28:11-18）。他說這些是「被靈感動所得」，耶和華用手劃出來使他明白（28:12、19）。像摩西照山上所示的樣式造帳幕，聖殿也不是憑人自己的構想。敬拜需要用心規劃，細節也蒙神看重。",
      en: "David shows Solomon the plans for the porch, the rooms, the treasuries, the inner chambers and the place of the mercy seat, with the divisions of priests and Levites and the weight of every vessel (28:11–18). He says they came “by the Spirit,” in writing from Yahweh’s hand (28:12, 19). As Moses built the tabernacle by the pattern shown him, so the temple is no private design. Worship is planned with care, and God minds the details."
    },
    quote: { ref: "28:19",
      zh: "耶和華用手劃出來使我明白的",
      en: "I have been made to understand in writing from Yahweh’s hand" },
    keyVerses: ["28:11", "28:12", "28:13", "28:18", "28:19"],
    intro: {
      zh: "「樣式。」（28:11、19）聖殿有藍圖。",
      en: "“The pattern” (28:11, 19): the temple has a blueprint."
    },
    tip: {
      zh: "基路伯張翅遮掩約櫃（28:18）。",
      en: "Cherubim spread their wings over the ark (28:18)."
    },
    related: ["charge_to_solomon_be_strong", "preparing_for_the_temple"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "all_things_come_from_you", book: "1chronicles", no: 20, kind: "other", type: "faith", rarity: 6,
    zh: "萬物從你而來", en: "All Things Come From You",
    tag: { zh: "把從你而得的獻給你", en: "Of Your Own We Have Given" },
    role: { zh: "大衛在會眾前的最後禱告（29:10–19）", en: "David’s last prayer before the assembly (29:10–19)" },
    ch: [29],
    passages: ["29:10-19"],
    moves: [
      { zh: "國度是你的", en: "Yours Is the Kingdom", ref: "29:11",
        dzh: "尊大、能力、榮耀、強勝、威嚴都是你的",
        den: "Yours, Yahweh, is the greatness, the power, the glory, the victory, and the majesty!" },
      { zh: "如影的日子", en: "Days Like a Shadow", ref: "29:15",
        dzh: "我們在你面前是客旅，是寄居的，與我們列祖一樣。",
        den: "For we are strangers before you, and foreigners, as all our fathers were." }
    ],
    traits: [
      { k: "strength", zh: "奉獻後不居功，只稱謝（29:13-14）", en: "Takes no credit for giving, only thanks (29:13–14)" },
      { k: "identity", zh: "作王四十年，臨終仍自稱寄居的（29:15、27）", en: "After forty years a king, he still calls himself a sojourner (29:15, 27)" }
    ],
    lesson: {
      zh: "百姓樂意奉獻後，大衛沒有誇耀數目，卻向神說：尊大、能力、榮耀都是你的，天上地下都是你的（29:11）。「我算甚麼，我的民算甚麼，竟能如此樂意奉獻？因為萬物都從你而來，我們把從你而得的獻給你」（29:14）。他又說人生如影、都是客旅（29:15），求神使百姓常存這樣的心，賜所羅門誠實的心（29:18-19）。這禱告把「給予」轉成「領受」。主禱文後來傳下的頌詞也與 29:11 相似。",
      en: "After the glad giving David boasts of no sum but tells God: yours is the greatness, the power and the glory; all in heaven and earth is yours (29:11). “Who am I, and what is my people, that we should be able to offer so willingly? For all things come from you, and of your own have we given you” (29:14). Our days are a shadow and we are sojourners (29:15). He prays that the people keep such a heart and that Solomon be wholehearted (29:18–19). The prayer turns giving into receiving. The doxology later attached to the Lord’s Prayer resembles 29:11."
    },
    quote: { ref: "29:14",
      zh: "萬物都從你而來",
      en: "For all things come from you, and of your own have we given you." },
    keyVerses: ["29:10", "29:11", "29:12", "29:14", "29:15", "29:17", "29:19"],
    intro: {
      zh: "「我們把從你而得的獻給你。」（29:14）歷代志上的高峰。",
      en: "“Of your own have we given you” (29:14): the high point of 1 Chronicles."
    },
    tip: {
      zh: "寫給窮困歸回的人：神是一切的源頭。",
      en: "To a poor returned community: God is the source of all."
    },
    related: ["preparing_for_the_temple", "davids_song_of_thanks", "charge_to_solomon_be_strong"]
  }
);
