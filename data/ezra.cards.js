// 聖經人物卡 · 以斯拉記 (Ezra) — book info + cards.
// Verse text comes from data/ezra.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/ezra.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (2 Chr 36; Haggai; Zechariah; Malachi; Ruth; 1 Cor 7) appear in prose only.
// Flagged rather than decided: the order of events in chapter 4 (later kings inside an earlier story); the date of Ezra’s
// arrival (458 or 398 BC); the list totals in chapter 2; and, above all, the dissolving of marriages in chapters 9–10.

window.BOOKS.push({
  id: "ezra",
  zh: "以斯拉記", en: "Ezra", abbr: { zh: "拉", en: "Ezr" },
  chapters: 10,
  order: 15, section: { zh: "歷史書", en: "History" },
  fan: ["ezra_sets_his_heart", "shouts_and_weeping", "fast_by_the_river_ahava"],
  summary: {
    zh: "以斯拉記接續歷代志下：波斯王古列下詔，讓被擄的猶大人回耶路撒冷重建聖殿（1 章）。第一批約四萬多人在所羅巴伯與耶書亞帶領下歸回，先築壇、立根基，歡呼與哭聲混在一起（2–3 章）。敵人攔阻使工程停頓（4 章），先知哈該、撒迦利亞勸勉後重新動工，大利烏王查到古列的詔書，聖殿終於完成（5–6 章）。數十年後，文士以斯拉帶第二批人回來，教導律法（7–8 章），面對通婚問題認罪禱告，百姓立約處理（9–10 章）。全書的線索是神的手：「神施恩的手」幫助尋求他的人。",
    en: "Ezra continues from 2 Chronicles: King Cyrus of Persia lets the exiled Judeans return to rebuild the temple (ch. 1). A first company of over forty thousand under Zerubbabel and Jeshua builds the altar and lays the foundation amid shouting and weeping (chs. 2–3). Opposition halts the work (ch. 4); the prophets Haggai and Zechariah stir it again, Darius finds Cyrus’s decree, and the temple is finished (chs. 5–6). Decades later the scribe Ezra leads a second company to teach the law (chs. 7–8), prays in confession over intermarriage, and the people make a covenant about it (chs. 9–10). The thread is God’s hand, good upon those who seek him."
  },
  outline: [
    { zh: "古列下詔，歸還器皿", en: "Cyrus’s decree; vessels returned" },
    { zh: "歸回者的名單", en: "The list of those who returned" },
    { zh: "築壇與立根基", en: "The altar and the foundation" },
    { zh: "敵人攔阻，工程停頓", en: "Opposition stops the work" },
    { zh: "先知勸勉，重新動工", en: "Prophets stir; work resumes" },
    { zh: "聖殿完工；守逾越節", en: "Temple finished; Passover" },
    { zh: "以斯拉蒙王差遣", en: "Ezra is sent by the king" },
    { zh: "同行者、禁食與起行", en: "The company, a fast, the journey" },
    { zh: "以斯拉的認罪禱告", en: "Ezra’s prayer of confession" },
    { zh: "百姓立約處理通婚", en: "The covenant on foreign marriages" }
  ],
  notes: {
    zh: "小提示：以斯拉記和尼希米記原是一卷。4:6-23 插入後來亞哈隨魯、亞達薛西年間的攔阻，是按主題排列而非時間順序。部分章節用亞蘭文寫成（4:8–6:18；7:12-26）。以斯拉到耶路撒冷的年份，傳統是公元前 458 年，也有學者主張 398 年。9–10 章要求遣走外邦妻子和兒女，是很難讀的經文：背景是一個弱小群體擔心失去信仰，但對今日不是通則——路得就是外邦女子，新約也不叫信徒因此離婚（林前 7:12-14）。",
    en: "Good to know: Ezra and Nehemiah were originally one book. 4:6–23 inserts later opposition under Ahasuerus and Artaxerxes, arranged by theme rather than time. Parts are written in Aramaic (4:8–6:18; 7:12–26). Ezra’s arrival is traditionally dated 458 BC, though some argue 398. The demand in chapters 9–10 to send away foreign wives and children is hard to read. Its setting is a small community fearing loss of its faith, but it is no general rule today: Ruth was a foreigner, and the New Testament does not tell believers to divorce over this (1 Cor 7:12–14)."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "cyrus_returns_the_vessels", book: "ezra", no: 1, kind: "person", type: "heaven", rarity: 4,
    zh: "古列的詔書", en: "Cyrus and the Vessels",
    tag: { zh: "神激動王的心", en: "God Stirred His Spirit" },
    role: { zh: "波斯王准許歸回，交還聖殿器皿（1 章）", en: "Persia’s king lets the people go and returns the vessels (ch. 1)" },
    ch: [1],
    passages: ["1:1-11"],
    moves: [
      { zh: "可以上去重建", en: "Go Up and Build", ref: "1:3",
        dzh: "在耶路撒冷重建耶和華─以色列神的殿",
        den: "let him go up to Jerusalem, which is in Judah, and build the house of Yahweh" },
      { zh: "交還器皿", en: "The Vessels Restored", ref: "1:7",
        dzh: "古列王也將耶和華殿的器皿拿出來",
        den: "Also Cyrus the king brought out the vessels of Yahweh’s house" }
    ],
    traits: [
      { k: "identity", zh: "外邦君王，成為神應許的器具（1:1）", en: "A foreign king who serves God’s promise (1:1)" },
      { k: "strength", zh: "器皿逐件點交，共五千四百件（1:8-11）", en: "Counted out piece by piece, 5,400 in all (1:8–11)" }
    ],
    lesson: {
      zh: "古列元年（公元前 538 年）下詔，准許神的子民回耶路撒冷建殿，並叫鄰舍以金銀牲畜幫助（1:2-4）。經文說是耶和華激動他的心，為應驗耶利米的話（1:1；參耶 25、29 章）。尼布甲尼撒掠走的器皿，逐一交給猶大首領設巴薩帶回（1:8、11）。古代的「古列圓柱」也記載他讓各族歸回、復興神廟的政策。聖經的看法是：歷史上的大事，背後有神的手。",
      en: "In his first year (538 BC) Cyrus decrees that God’s people may go up to Jerusalem to build, and neighbours should help with silver, gold and livestock (1:2–4). The text says Yahweh stirred his spirit to fulfil Jeremiah’s word (1:1; see Jer 25 and 29). The vessels Nebuchadnezzar took are counted out to Sheshbazzar, prince of Judah, who carries them home (1:8, 11). The ancient Cyrus Cylinder also describes his policy of letting peoples return and restore their temples. Scripture’s view: behind great events is God’s hand."
    },
    quote: { ref: "1:1",
      zh: "就激動波斯王古列的心",
      en: "Yahweh stirred up the spirit of Cyrus king of Persia" },
    keyVerses: ["1:1", "1:2", "1:3", "1:5", "1:7", "1:11"],
    intro: {
      zh: "「耶和華……激動波斯王古列的心。」（1:1）歸回從一道王令開始。",
      en: "“Yahweh stirred up the spirit of Cyrus” (1:1): the return begins with a royal decree."
    },
    tip: {
      zh: "接讀：歷代志下 36:22-23 幾乎一樣。",
      en: "2 Chronicles 36:22–23 says nearly the same."
    },
    related: ["those_who_returned", "darius_finds_the_decree"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "those_who_returned", book: "ezra", no: 2, kind: "other", type: "harvest", rarity: 2,
    zh: "歸回的人", en: "Those Who Returned",
    tag: { zh: "各歸本城", en: "Everyone to His City" },
    role: { zh: "第一批歸回者的名單和奉獻（2 章）", en: "The first company’s list and gifts (ch. 2)" },
    ch: [2],
    passages: ["2:1-2", "2:61-70"],
    moves: [
      { zh: "回到自己的城", en: "Back to Their Towns", ref: "2:1",
        dzh: "他們的子孫從被擄到之地回耶路撒冷和猶大，各歸本城。",
        den: "who returned to Jerusalem and Judah, everyone to his city" },
      { zh: "甘心奉獻", en: "Willing Gifts", ref: "2:68",
        dzh: "便為神的殿甘心獻上禮物，要重新建造。",
        den: "offered willingly for God’s house to set it up in its place." }
    ],
    traits: [
      { k: "identity", zh: "所羅巴伯、耶書亞帶領（2:2）", en: "Led by Zerubbabel and Jeshua (2:2)" },
      { k: "strength", zh: "量力捐款，各盡其分（2:69）", en: "Give according to their means (2:69)" }
    ],
    lesson: {
      zh: "長長的名單看似枯燥，卻是重建身分的紀錄：誰屬哪一家、哪一城。連無法證明家譜的祭司也寫下來，暫停供聖職直到查明（2:61-63）。會眾四萬二千多人（2:64），族長們看到聖殿原址就甘心奉獻。回歸不是一個人的事，是許多有名有姓的人一起做的決定：放下在巴比倫的生活，回到廢墟。",
      en: "A long list looks dry, yet it rebuilds identity: who belongs to which family and town. Even priests who could not prove their line are recorded, barred from priestly food until it is settled (2:61–63). The assembly numbers over forty-two thousand (2:64), and at the old temple site the family heads give willingly. Return was not one person’s act but many named people choosing to leave life in Babylon for a ruin."
    },
    quote: { ref: "2:68",
      zh: "甘心獻上禮物",
      en: "offered willingly for God’s house" },
    keyVerses: ["2:1", "2:2", "2:64", "2:68", "2:69", "2:70"],
    intro: {
      zh: "名單背後是一個群體重新站起來（2:70）。",
      en: "Behind the list a community gets back on its feet (2:70)."
    },
    tip: {
      zh: "對照尼希米記 7 章的相似名單。",
      en: "Compare the parallel list in Nehemiah 7."
    },
    related: ["cyrus_returns_the_vessels", "altar_before_foundations"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "altar_before_foundations", book: "ezra", no: 3, kind: "other", type: "faith", rarity: 3,
    zh: "先築壇", en: "The Altar First",
    tag: { zh: "根基之前先敬拜", en: "Worship Before Walls" },
    role: { zh: "七月聚集，先獻燔祭（3:1–6）", en: "Gathering in the seventh month to offer sacrifice (3:1–6)" },
    ch: [3],
    passages: ["3:1-7"],
    moves: [
      { zh: "原有的根基", en: "On Its Old Base", ref: "3:3",
        dzh: "他們在原有的根基上築壇",
        den: "they set the altar on its base" },
      { zh: "殿基未立", en: "Before the Foundation", ref: "3:6",
        dzh: "但耶和華殿的根基尚未立定。",
        den: "but the foundation of Yahweh’s temple was not yet laid." }
    ],
    traits: [
      { k: "strength", zh: "雖懼怕鄰國，仍早晚獻祭（3:3）", en: "Afraid of neighbours, yet offer morning and evening (3:3)" },
      { k: "identity", zh: "按摩西律法書和大衛的定例（3:2、10）", en: "By Moses’ law and David’s order (3:2, 10)" }
    ],
    lesson: {
      zh: "歸回者「如同一人」聚集在耶路撒冷（3:1）。他們沒有等建築物完工，先在原有的根基上築壇，早晚獻祭，守住棚節。經文直言他們懼怕鄰國的民（3:3）；敬拜不是在安全之後才開始的。然後才付工價、運香柏木（3:7）。先修好與神的關係，再修牆垣屋宇，這次序值得想一想。",
      en: "The returned gather “as one man” in Jerusalem (3:1). Before any building stands they set the altar on its old base, offer morning and evening and keep the Feast of Booths. The text says plainly they feared the peoples around them (3:3); worship did not wait for safety. Only then do they pay masons and ship cedar (3:7). The order is worth pondering: first the relationship with God, then walls and roofs."
    },
    quote: { ref: "3:3",
      zh: "因懼怕鄰國的民，又在其上向耶和華早晚獻燔祭",
      en: "they offered burnt offerings on it to Yahweh" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:6", "3:7"],
    intro: {
      zh: "「他們如同一人。」（3:1）重建從合一的敬拜開始。",
      en: "“As one man” (3:1): rebuilding begins with united worship."
    },
    tip: {
      zh: "住棚節的規定見利未記 23 章。",
      en: "For the Feast of Booths see Leviticus 23."
    },
    related: ["shouts_and_weeping", "those_who_returned"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "shouts_and_weeping", book: "ezra", no: 4, kind: "other", type: "love", rarity: 5,
    zh: "歡呼與哭聲", en: "Shouting and Weeping",
    tag: { zh: "分不出哪是哪", en: "No One Could Tell Apart" },
    role: { zh: "殿的根基立定時的百感交集（3:8–13）", en: "Mixed feelings as the foundation is laid (3:8–13)" },
    ch: [3],
    passages: ["3:8-13"],
    moves: [
      { zh: "唱和稱謝", en: "Answering Praise", ref: "3:11",
        dzh: "他本為善，他向以色列人永發慈愛。",
        den: "“For he is good, for his loving kindness endures forever toward Israel.”" },
      { zh: "兩種聲音", en: "Two Sounds at Once", ref: "3:13",
        dzh: "甚至百姓不能分辨歡呼的聲音和哭號的聲音",
        den: "the people could not discern the noise of the shout of joy from the noise of the weeping" }
    ],
    traits: [
      { k: "identity", zh: "見過舊殿的老人哭號（3:12）", en: "Old people who saw the first temple weep (3:12)" },
      { k: "strength", zh: "哭和笑同在一場敬拜", en: "Grief and joy share one service" }
    ],
    lesson: {
      zh: "匠人立根基時，祭司吹號、利未人敲鈸，唱和讚美：神本為善。百姓大聲歡呼。可是見過舊殿的老年人卻放聲痛哭（3:12）——也許是想起失去的輝煌，也許是感慨終於重建。歡呼和哭聲混在一起，傳到遠處。經文沒有說哪一種才對。群體中不同的人，可以帶著不同的感受站在同一個敬拜裡。重建常是悲喜交集的。",
      en: "As the builders lay the foundation, priests sound trumpets and Levites clash cymbals, singing that God is good, and the people shout. But old people who had seen the first house weep aloud (3:12), perhaps for lost glory, perhaps in relief that it rises again. Shout and sob mingle and carry far. The text does not say which is right. Different people in one community can stand in the same worship with different feelings. Rebuilding is often both sorrow and joy."
    },
    quote: { ref: "3:13",
      zh: "聲音聽到遠處",
      en: "the noise was heard far away" },
    keyVerses: ["3:8", "3:10", "3:11", "3:12", "3:13"],
    intro: {
      zh: "同一刻，有人歡呼，有人痛哭（3:12-13）。",
      en: "In the same moment some shout and some weep (3:12–13)."
    },
    tip: {
      zh: "對照哈該書 2:3：新殿看來遜色。",
      en: "Compare Haggai 2:3: the new house seemed small."
    },
    related: ["altar_before_foundations", "the_house_finished"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "help_refused_and_work_stopped", book: "ezra", no: 5, kind: "other", type: "scheme", rarity: 3,
    zh: "拒絕與攔阻", en: "Refused, Then Hindered",
    tag: { zh: "使他們的手發軟", en: "Weakening Their Hands" },
    role: { zh: "敵人請求合建被拒，轉而控告（4 章）", en: "Refused a share, adversaries accuse them (ch. 4)" },
    ch: [4],
    passages: ["4:1-24"],
    moves: [
      { zh: "劃清界線", en: "Drawing a Line", ref: "4:3",
        dzh: "我們建造神的殿與你們無干",
        den: "You have nothing to do with us in building a house to our God" },
      { zh: "使手發軟", en: "Wearing Them Down", ref: "4:4",
        dzh: "那地的民，就在猶大人建造的時候，使他們的手發軟，擾亂他們",
        den: "Then the people of the land weakened the hands of the people of Judah" }
    ],
    traits: [
      { k: "weakness", zh: "工程停頓多年，直到大利烏第二年（4:24）", en: "Work stalls until Darius’s second year (4:24)" },
      { k: "identity", zh: "反對者用上本奏告、賄買謀士（4:5、11-16）", en: "Opponents use letters and hired advisers (4:5, 11–16)" }
    ],
    lesson: {
      zh: "鄰近的人說：「我們尋求你們的神」，要一同建造。所羅巴伯拒絕，可能怕信仰混雜（參王下 17:33）。結果換來攔阻：恐嚇、賄買、上本控告，工程停了多年。作者在此插入後來亞哈隨魯、亞達薛西時代的控訴（4:6-23），讓讀者看見這是長期的掙扎。正確的決定不保證順利。停工的年日，是考驗耐心的年日。",
      en: "Neighbours say, “we seek your God,” and ask to build with them. Zerubbabel refuses, perhaps fearing a mixed faith (see 2 Kgs 17:33). Hindrance follows: discouragement, hired advisers and letters of accusation, and the work stops for years. The writer inserts later complaints from the days of Ahasuerus and Artaxerxes (4:6–23) to show a long struggle. A right choice does not promise an easy road; the years of stoppage test patience."
    },
    quote: { ref: "4:5",
      zh: "要敗壞他們的謀算",
      en: "to frustrate their purpose" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:5", "4:24"],
    intro: {
      zh: "「使他們的手發軟。」（4:4）攔阻常是慢慢磨人。",
      en: "“Weakened the hands” (4:4): opposition often wears people down slowly."
    },
    tip: {
      zh: "4:8 起改用亞蘭文。",
      en: "From 4:8 the text switches to Aramaic."
    },
    related: ["prophets_stir_the_builders", "darius_finds_the_decree"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "prophets_stir_the_builders", book: "ezra", no: 6, kind: "other", type: "vision", rarity: 3,
    zh: "先知喚起工程", en: "Prophets Stir the Work",
    tag: { zh: "神的眼目看顧", en: "God’s Eye Upon Them" },
    role: { zh: "哈該與撒迦利亞勸勉百姓復工（5 章）", en: "Haggai and Zechariah get the builders going again (ch. 5)" },
    ch: [5],
    passages: ["5:1-5"],
    moves: [
      { zh: "奉神名勸勉", en: "Speaking in God’s Name", ref: "5:1",
        dzh: "先知哈該和易多的孫子撒迦利亞奉以色列神的名向猶大和耶路撒冷的猶大人說勸勉的話。",
        den: "They prophesied to them in the name of the God of Israel." },
      { zh: "看顧長老", en: "Watching Over the Elders", ref: "5:5",
        dzh: "神的眼目看顧猶大的長老",
        den: "But the eye of their God was on the elders of the Jews" }
    ],
    traits: [
      { k: "strength", zh: "不但說話，也親自幫助（5:2）", en: "They not only speak but help (5:2)" },
      { k: "identity", zh: "對應《哈該書》《撒迦利亞書》", en: "Their books are Haggai and Zechariah" }
    ],
    lesson: {
      zh: "停工多年後，兩位先知起來。哈該責備百姓住天花板的房屋而任神的殿荒涼（哈 1:4）；撒迦利亞傳異象與盼望。所羅巴伯和耶書亞起來動工，先知在旁幫助。官員來查問時，「神的眼目看顧猶大的長老」，工程沒有停下（5:5）。話語使人起來，神的看顧使人能繼續。",
      en: "After years of stoppage two prophets rise. Haggai rebukes the people for living in panelled houses while God’s house lies waste (Hag 1:4), and Zechariah brings visions of hope. Zerubbabel and Jeshua resume, with the prophets helping. When officials come to inquire, “the eye of their God was on the elders,” and the work is not halted (5:5). A word gets people up; God’s care lets them go on."
    },
    quote: { ref: "5:2",
      zh: "有神的先知在那裡幫助他們",
      en: "with them were the prophets of God, helping them" },
    keyVerses: ["5:1", "5:2", "5:3", "5:5", "5:11"],
    intro: {
      zh: "「神的先知在那裡幫助他們。」（5:2）話語與勞力並肩。",
      en: "“The prophets of God, helping them” (5:2): word and labour side by side."
    },
    tip: {
      zh: "先讀哈該書 1 章，明白背景。",
      en: "Read Haggai 1 for the background."
    },
    related: ["help_refused_and_work_stopped", "the_house_finished"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "darius_finds_the_decree", book: "ezra", no: 7, kind: "other", type: "wisdom", rarity: 3,
    zh: "大利烏查詔", en: "The Scroll at Achmetha",
    tag: { zh: "不要攔阻神殿的工作", en: "Leave the Work Alone" },
    role: { zh: "波斯檔案中找到古列的詔書（6:1–12）", en: "Cyrus’s decree turns up in the Persian archives (6:1–12)" },
    ch: [6],
    passages: ["6:1-12"],
    moves: [
      { zh: "尋得一卷", en: "A Scroll Is Found", ref: "6:2",
        dzh: "在米底亞省亞馬他城的宮內尋得一卷",
        den: "A scroll was found at Achmetha, in the palace that is in the province of Media" },
      { zh: "王的命令", en: "The King’s Order", ref: "6:7",
        dzh: "不要攔阻神殿的工作",
        den: "Leave the work of this house of God alone" }
    ],
    traits: [
      { k: "strength", zh: "查核檔案而不偏聽一方（6:1）", en: "Checks the records before deciding (6:1)" },
      { k: "identity", zh: "經費出於王庫（6:4、8）", en: "Costs paid from the royal treasury (6:4, 8)" }
    ],
    lesson: {
      zh: "總督上本詢問建殿是否獲准。大利烏命人查檔，原在巴比倫，卻在亞馬他尋到古列的記錄（6:1-2）。王下令：不要攔阻，並從河西稅款供應建殿和祭物，違命者嚴懲。本想叫人停工的查問，反而帶來經費和保護。神常借正常的行政程序成就事情。大利烏也請百姓為王和王子代求（6:10）。",
      en: "The governor writes to ask whether the building was authorised. Darius orders the records searched, first in Babylon, and Cyrus’s memorandum turns up at Achmetha (6:1–2). The king commands that the work be left alone, funds temple and sacrifices from the province’s taxes and threatens any who interfere. An inquiry that might have stopped the work ends up funding and protecting it. God often works through ordinary administration. Darius even asks prayer for the king and his sons (6:10)."
    },
    quote: { ref: "6:7",
      zh: "不要攔阻神殿的工作",
      en: "Leave the work of this house of God alone" },
    keyVerses: ["6:1", "6:2", "6:3", "6:7", "6:8", "6:10"],
    intro: {
      zh: "一卷舊檔案（6:2），改變了整件事。",
      en: "One old file (6:2) changes everything."
    },
    tip: {
      zh: "大利烏第二年也是哈該書開始的年份。",
      en: "Darius’s second year is when Haggai’s book begins."
    },
    related: ["cyrus_returns_the_vessels", "the_house_finished"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "the_house_finished", book: "ezra", no: 8, kind: "other", type: "harvest", rarity: 4,
    zh: "聖殿完成", en: "The House Finished",
    tag: { zh: "歡歡喜喜地奉獻", en: "Dedicated With Joy" },
    role: { zh: "第二聖殿落成，守逾越節（6:13–22）", en: "The second temple is finished and Passover kept (6:13–22)" },
    ch: [6],
    passages: ["6:13-22"],
    moves: [
      { zh: "殿修成了", en: "Completed", ref: "6:15",
        dzh: "大利烏王第六年，亞達月初三日，這殿修成了。",
        den: "This house was finished on the third day of the month Adar" },
      { zh: "歡喜守節", en: "A Feast of Joy", ref: "6:22",
        dzh: "歡歡喜喜地守除酵節七日",
        den: "kept the feast of unleavened bread seven days with joy" }
    ],
    traits: [
      { k: "strength", zh: "靠先知的勸勉，凡事亨通（6:14）", en: "They prosper through the prophets’ words (6:14)" },
      { k: "identity", zh: "與除去污穢的人同吃逾越節（6:21）", en: "Passover shared with those who turn to God (6:21)" }
    ],
    lesson: {
      zh: "大利烏第六年（公元前 515 年），第二聖殿完工，距被毀約七十年。祭司利未人按班次事奉，百姓歡喜奉獻，獻贖罪祭代表十二支派（6:17）。接著守逾越節，歸回的人和除掉污穢、尋求神的人一同吃（6:21）。作者說「耶和華使他們歡喜」。一件拖延多年的工程完成時，喜樂被歸給神，而不是自己的毅力。",
      en: "In Darius’s sixth year (515 BC) the second temple is finished, about seventy years after the first fell. Priests and Levites take their courses, the people dedicate it with joy and offer a sin offering for the twelve tribes (6:17). Then comes Passover, shared by the returned and by those who turn from the nations’ filth to seek God (6:21). “Yahweh had made them joyful.” When a long-delayed work is done, the joy is credited to God rather than their grit."
    },
    quote: { ref: "6:22",
      zh: "耶和華使他們歡喜",
      en: "Yahweh had made them joyful" },
    keyVerses: ["6:14", "6:15", "6:16", "6:19", "6:21", "6:22"],
    intro: {
      zh: "「這殿修成了。」（6:15）停工多年後的好消息。",
      en: "“This house was finished” (6:15): good news after years of stoppage."
    },
    tip: {
      zh: "公元前 586 年殿毀，515 年重建完成。",
      en: "Destroyed 586 BC, rebuilt by 515 BC."
    },
    related: ["prophets_stir_the_builders", "shouts_and_weeping"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "ezra_sets_his_heart", book: "ezra", no: 9, kind: "person", type: "wisdom", rarity: 6,
    zh: "以斯拉", en: "Ezra",
    tag: { zh: "考究、遵行、教訓", en: "Seek, Do, Teach" },
    role: { zh: "通達律法的祭司文士（7 章）", en: "The priest and scribe skilled in the law (ch. 7)" },
    ch: [7],
    passages: ["7:1-10"],
    moves: [
      { zh: "敏捷的文士", en: "A Skilled Scribe", ref: "7:6",
        dzh: "他是敏捷的文士，通達耶和華─以色列神所賜摩西的律法書。",
        den: "He was a skilled scribe in the law of Moses, which Yahweh, the God of Israel, had given" },
      { zh: "施恩的手", en: "A Good Hand on Him", ref: "7:9",
        dzh: "因他神施恩的手幫助他，五月初一日就到了耶路撒冷。",
        den: "according to the good hand of his God on him." }
    ],
    traits: [
      { k: "strength", zh: "先自己遵行，才教導別人（7:10）", en: "Practises before he teaches (7:10)" },
      { k: "identity", zh: "亞倫的後代（7:1-5）", en: "A descendant of Aaron (7:1–5)" }
    ],
    lesson: {
      zh: "以斯拉的族譜直追亞倫。他是敏捷的文士，從巴比倫回來。經文用三個動詞描寫他的心志：考究律法、遵行、教訓（7:10）。次序很重要：知道、實行、傳授。王允准他一切所求，作者說因神的手幫助他（7:6）。傳統認為以斯拉對猶太教的律法教導影響極深。他的力量來自專注於一件事，並相信神與他同行。",
      en: "Ezra’s line runs back to Aaron. A skilled scribe, he comes up from Babylon, and three verbs describe his resolve: to seek the law, to do it, and to teach it (7:10). The order matters: know, live, pass on. The king grants all he asks, the writer says, because God’s hand was on him (7:6). Tradition gives Ezra a great part in shaping Jewish study of the law. His strength was giving himself to one thing, trusting God went with him."
    },
    quote: { ref: "7:10",
      zh: "以斯拉定志考究遵行耶和華的律法",
      en: "For Ezra had set his heart to seek Yahweh’s law, and to do it" },
    keyVerses: ["7:6", "7:8", "7:9", "7:10"],
    intro: {
      zh: "「定志。」（7:10）一句話說明他的一生。",
      en: "“Set his heart” (7:10): one phrase sums up his life."
    },
    tip: {
      zh: "尼希米記 8 章記他向百姓宣讀律法。",
      en: "Nehemiah 8 shows him reading the law to the people."
    },
    related: ["artaxerxes_sends_him", "ezra_tears_and_prays", "fast_by_the_river_ahava"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "artaxerxes_sends_him", book: "ezra", no: 10, kind: "other", type: "power", rarity: 3,
    zh: "王的諭旨", en: "The King’s Commission",
    tag: { zh: "照你神賜你的智慧", en: "By the Wisdom of Your God" },
    role: { zh: "亞達薛西王授權以斯拉（7:11–28）", en: "King Artaxerxes commissions Ezra (7:11–28)" },
    ch: [7],
    passages: ["7:11-28"],
    moves: [
      { zh: "按智慧設官", en: "Appoint by Wisdom", ref: "7:25",
        dzh: "要照著你神賜你的智慧",
        den: "according to the wisdom of your God that is in your hand" },
      { zh: "稱頌神", en: "Bless the God", ref: "7:27",
        dzh: "因他使王起這心意修飾耶路撒冷耶和華的殿",
        den: "who has put such a thing as this in the king’s heart" }
    ],
    traits: [
      { k: "strength", zh: "免祭司利未人稅（7:24）", en: "Temple servants are exempt from tax (7:24)" },
      { k: "identity", zh: "諭旨原文以亞蘭文記錄（7:12-26）", en: "The decree is preserved in Aramaic (7:12–26)" }
    ],
    lesson: {
      zh: "王的諭旨准許願意的人同回，帶金銀、器皿，從王庫支取經費；又授權以斯拉設立審判官、教導律法，執行時有很大權力（7:25-26）。以斯拉沒有自誇，反而稱頌神：因他使王起這心意。外邦政權成為幫助；感恩讓人不把成功據為己有。也要看到：律法與王法並行的刑罰，是古代政治的一部分。",
      en: "The decree lets the willing return with silver, gold and vessels, draw on the royal treasury, and authorises Ezra to appoint judges and teach the law, with strong powers of enforcement (7:25–26). Ezra does not boast but blesses God, who put this in the king’s heart. A foreign power becomes a help, and thanks keeps one from claiming success as one’s own. The penalties joining God’s law and the king’s belong to ancient politics."
    },
    quote: { ref: "7:28",
      zh: "因耶和華─我神的手幫助我",
      en: "according to Yahweh my God’s hand on me" },
    keyVerses: ["7:11", "7:13", "7:25", "7:26", "7:27", "7:28"],
    intro: {
      zh: "「耶和華─我神的手。」（7:28）全書反覆出現的主題。",
      en: "“Yahweh my God’s hand” (7:28): a theme that returns again and again."
    },
    tip: {
      zh: "「神的手」見 7:6、9、28；8:18、22、31。",
      en: "“The hand of God” recurs at 7:6, 9, 28; 8:18, 22, 31."
    },
    related: ["ezra_sets_his_heart", "fast_by_the_river_ahava"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "fast_by_the_river_ahava", book: "ezra", no: 11, kind: "other", type: "faith", rarity: 5,
    zh: "河邊禁食", en: "Fasting at the River",
    tag: { zh: "求一條平坦的路", en: "A Straight Way for Us" },
    role: { zh: "起行前不求王兵，只求神（8:21–23）", en: "No royal escort, only prayer before the journey (8:21–23)" },
    ch: [8],
    passages: ["8:21-23", "8:31-32"],
    moves: [
      { zh: "刻苦己心", en: "Humbling Ourselves", ref: "8:21",
        dzh: "為要在我們神面前克苦己心，求他使我們和婦人孩子，並一切所有的，都得平坦的道路。",
        den: "that we might humble ourselves before our God, to seek from him a straight way for us" },
      { zh: "他應允了", en: "He Answered", ref: "8:23",
        dzh: "所以我們禁食祈求我們的神，他就應允了我們。",
        den: "So we fasted and begged our God for this: and he granted our request." }
    ],
    traits: [
      { k: "strength", zh: "言行一致，不求護兵（8:22）", en: "Lives up to his words, asking no soldiers (8:22)" },
      { k: "identity", zh: "帶著婦孺和大批金銀上路", en: "Travels with families and great treasure" }
    ],
    lesson: {
      zh: "路途遙遠，又帶著大批金銀，容易遇劫。以斯拉曾向王說神施恩的手必幫助尋求他的人，因此羞於請求軍隊護送（8:22），便在亞哈瓦河邊宣告禁食。他們到了耶路撒冷，一路蒙保守（8:31）。這不是叫人不用防備——尼希米後來就接受護兵（尼 2:9）。兩人做法不同，都出於信靠：重點是在各自處境中向神坦誠。",
      en: "The road is long and the treasure great, easy prey for bandits. Ezra had told the king that God’s hand is on all who seek him, so he is ashamed to ask for troops (8:22) and calls a fast at the river Ahava. They reach Jerusalem safely (8:31). This is no rule against precaution: Nehemiah later accepts an escort (Neh 2:9). The two acted differently, both in trust; what matters is honesty before God in one’s own situation."
    },
    quote: { ref: "8:22",
      zh: "我們神施恩的手必幫助一切尋求他的",
      en: "The hand of our God is on all those who seek him, for good" },
    keyVerses: ["8:21", "8:22", "8:23", "8:31", "8:32"],
    intro: {
      zh: "出發前先俯伏（8:21）。",
      en: "Before setting out, they bow (8:21)."
    },
    tip: {
      zh: "與尼希米記 2:9 對照。",
      en: "Compare Nehemiah 2:9."
    },
    related: ["weighed_and_delivered", "ezra_sets_his_heart"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "weighed_and_delivered", book: "ezra", no: 12, kind: "other", type: "wisdom", rarity: 3,
    zh: "過秤交付", en: "Weighed and Delivered",
    tag: { zh: "按分量寫在冊上", en: "Counted to the Last" },
    role: { zh: "金銀器皿的託付與點交（8:24–34）", en: "Treasure entrusted and checked in (8:24–34)" },
    ch: [8],
    passages: ["8:24-34"],
    moves: [
      { zh: "警醒看守", en: "Watch and Keep", ref: "8:29",
        dzh: "你們當警醒看守",
        den: "Watch and keep them, until you weigh them" },
      { zh: "按分量記冊", en: "Recorded by Weight", ref: "8:34",
        dzh: "當時都點了數目，按著分量寫在冊上。",
        den: "everything by number and by weight" }
    ],
    traits: [
      { k: "strength", zh: "出發過秤、到達再秤（8:25、33）", en: "Weighed at departure and again on arrival (8:25, 33)" },
      { k: "identity", zh: "交給十二位祭司長保管（8:24）", en: "Entrusted to twelve chief priests (8:24)" }
    ],
    lesson: {
      zh: "以斯拉分派十二位祭司長，當面秤金銀器皿交給他們，提醒：你們和器皿都是歸耶和華為聖的（8:28），要警醒看守。到了耶路撒冷，在神殿裡再秤一次，件件記錄（8:33-34）。既信靠神保守（8:31），也用清楚的帳目管理財物。信任和問責並不衝突：為神的事奉，更要清白可查。",
      en: "Ezra appoints twelve chief priests, weighs the silver, gold and vessels into their hands, and reminds them that both they and the things are holy to Yahweh (8:28), so watch them. In Jerusalem they are weighed again in the temple and every item recorded (8:33–34). Trusting God to protect (8:31) goes with clear accounts. Faith and accountability do not clash; what serves God should be all the more open to checking."
    },
    quote: { ref: "8:31",
      zh: "我們神的手保佑我們",
      en: "The hand of our God was on us" },
    keyVerses: ["8:24", "8:28", "8:29", "8:31", "8:33", "8:34"],
    intro: {
      zh: "每件東西都有數（8:34）。",
      en: "Every item is counted (8:34)."
    },
    tip: {
      zh: "對照哥林多後書 8:20-21 的坦蕩理財。",
      en: "Compare 2 Corinthians 8:20–21 on open handling of gifts."
    },
    related: ["fast_by_the_river_ahava", "artaxerxes_sends_him"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "ezra_tears_and_prays", book: "ezra", no: 13, kind: "other", type: "faith", rarity: 5,
    zh: "認罪禱告", en: "The Prayer of Confession",
    tag: { zh: "我抱愧蒙羞", en: "I Am Ashamed" },
    role: { zh: "以斯拉為通婚的事俯伏認罪（9 章）", en: "Ezra mourns and confesses over the marriages (ch. 9)" },
    ch: [9],
    passages: ["9:1-15"],
    moves: [
      { zh: "撕裂衣服", en: "Torn Garments", ref: "9:3",
        dzh: "就撕裂衣服和外袍，拔了頭髮和鬍鬚，驚懼憂悶而坐。",
        den: "I tore my garment and my robe, and pulled the hair out of my head and of my beard, and sat down confounded." },
      { zh: "不敢仰面", en: "Ashamed to Look Up", ref: "9:6",
        dzh: "我的神啊，我抱愧蒙羞，不敢向我神仰面",
        den: "My God, I am ashamed and blush to lift up my face to you" }
    ],
    traits: [
      { k: "strength", zh: "自己沒有犯，卻說「我們」的罪（9:6）", en: "Says “our” sin though not his own (9:6)" },
      { k: "identity", zh: "以祭司身分代百姓認罪", en: "Confesses as a priest for the people" }
    ],
    lesson: {
      zh: "首領報告百姓與周圍民族通婚、效法他們可憎的事。以斯拉撕衣、拔髮，坐到獻晚祭，然後跪下禱告。他用「我們」，把自己和百姓的罪連在一起，承認神的刑罰輕於應得的（9:13），又指出我們在神面前站立不住（9:15）。禱告裡沒有為自己辯解，也沒有指責別人。真誠的認罪影響了旁人（10:1）。",
      en: "Leaders report that the people have married among the surrounding nations and taken up their abominations. Ezra tears his clothes and hair, sits stunned until the evening sacrifice, then kneels. He says “we,” joining himself to the people’s guilt, admits God punished less than they deserved (9:13) and that no one can stand before him (9:15). No self-defence, no blaming of others. Such honest confession draws others in (10:1)."
    },
    quote: { ref: "9:13",
      zh: "並且你刑罰我們輕於我們罪所當得的",
      en: "you, our God, have punished us less than our iniquities deserve" },
    keyVerses: ["9:3", "9:5", "9:6", "9:8", "9:13", "9:15"],
    intro: {
      zh: "「我們的罪孽滅頂。」（9:6）一篇代求的禱告。",
      en: "“Our iniquities have increased over our head” (9:6): a prayer on behalf of others."
    },
    tip: {
      zh: "對照但以理書 9 章的禱告。",
      en: "Compare Daniel’s prayer in Daniel 9."
    },
    related: ["there_is_still_hope", "ezra_sets_his_heart"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "there_is_still_hope", book: "ezra", no: 14, kind: "person", type: "love", rarity: 3,
    zh: "示迦尼", en: "Shecaniah",
    tag: { zh: "然而還有指望", en: "Yet There Is Hope" },
    role: { zh: "在眾人痛哭中提出行動（10:1–4）", en: "Offers a way forward amid weeping (10:1–4)" },
    ch: [10],
    passages: ["10:1-4"],
    moves: [
      { zh: "還有指望", en: "Still Hope", ref: "10:2",
        dzh: "然而以色列人還有指望。",
        den: "Yet now there is hope for Israel concerning this thing." },
      { zh: "奮勉而行", en: "Be Courageous", ref: "10:4",
        dzh: "你起來，這是你當辦的事，我們必幫助你，你當奮勉而行。",
        den: "Arise; for the matter belongs to you, and we are with you. Be courageous, and do it." }
    ],
    traits: [
      { k: "strength", zh: "從哀哭轉向行動", en: "Turns grief toward action" },
      { k: "identity", zh: "以攔的子孫（10:2）", en: "Of the sons of Elam (10:2)" }
    ],
    lesson: {
      zh: "以斯拉俯伏哭泣時，百姓也痛哭。示迦尼承認「我們干犯了神」，但說「以色列人還有指望」（10:2），提議立約處理，又鼓勵以斯拉起來。他帶出希望和承擔：不只哀嘆，還願同行。不過他建議的方法（遣走妻兒）代價極大，後世讀者常有保留。指望可以真，方法仍要審慎。",
      en: "As Ezra lies weeping, the people weep too. Shecaniah owns that “we have trespassed,” yet says “there is hope for Israel” (10:2), proposes a covenant to deal with the matter and urges Ezra to act. He brings hope and shared responsibility rather than mere lament. The remedy he proposes, sending away wives and children, is very costly, and later readers often hesitate. Hope can be real while the method still needs weighing."
    },
    quote: { ref: "10:2",
      zh: "以色列人還有指望",
      en: "Yet now there is hope for Israel" },
    keyVerses: ["10:1", "10:2", "10:3", "10:4"],
    intro: {
      zh: "「然而……還有指望。」（10:2）哭聲中的一句話。",
      en: "“Yet now there is hope” (10:2): one sentence in the weeping."
    },
    tip: {
      zh: "留意 10:2 與 10:3 的分量不同：指望與方法。",
      en: "Weigh 10:2 and 10:3 separately: the hope and the method."
    },
    related: ["ezra_tears_and_prays", "assembly_in_the_rain"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "assembly_in_the_rain", book: "ezra", no: 15, kind: "other", type: "faith", rarity: 2,
    zh: "雨中的大會", en: "Assembly in the Rain",
    tag: { zh: "戰兢而聚", en: "Trembling in the Downpour" },
    role: { zh: "百姓聚集，分期查辦（10:5–17）", en: "The people gather and set a process (10:5–17)" },
    ch: [10],
    passages: ["10:5-17"],
    moves: [
      { zh: "大雨戰兢", en: "Trembling in the Rain", ref: "10:9",
        dzh: "因這事，又因下大雨，就都戰兢。",
        den: "trembling because of this matter, and because of the great rain." },
      { zh: "分期辦理", en: "Not in a Day", ref: "10:13",
        dzh: "百姓眾多，又逢大雨的時令，我們不能站在外頭",
        den: "the people are many, and it is a time of much rain" }
    ],
    traits: [
      { k: "strength", zh: "不倉促，設定官長逐城審查（10:14、16）", en: "Not rushed: officials examine city by city (10:14, 16)" },
      { k: "identity", zh: "也有人反對（10:15）", en: "Some oppose it (10:15)" }
    ],
    lesson: {
      zh: "九月二十日，眾人在大雨中坐在殿前寬闊處。以斯拉要求認罪並離絕通婚，百姓同意，但指出這不是一兩天能辦完的，建議分期由長老審理（10:12-14）。經文記下反對的聲音（10:15），也記下審查用了幾個月。最後名單一一列出。今天讀這段需要謙卑：它記載一個群體的決定，不是普遍的命令。",
      en: "On the twentieth of the ninth month everyone sits shivering in a downpour before the temple. Ezra calls for confession and separation; the people agree but say it cannot be done in a day and propose that elders hear cases in turn (10:12–14). The text records some opposition (10:15) and several months of hearings, ending with a list of names. Today it asks for humility: it records one community’s decision, not a command for all."
    },
    quote: { ref: "10:13",
      zh: "因我們在這事上犯了大罪",
      en: "for we have greatly transgressed in this matter" },
    keyVerses: ["10:9", "10:11", "10:12", "10:13", "10:16", "10:17"],
    intro: {
      zh: "雨聲中，一群人站在難題前（10:9）。",
      en: "Amid the rain a people faces a hard question (10:9)."
    },
    tip: {
      zh: "先讀書後的小提示，再讀這段。",
      en: "Read the book note before this passage."
    },
    related: ["there_is_still_hope", "ezra_tears_and_prays"]
  }
);
