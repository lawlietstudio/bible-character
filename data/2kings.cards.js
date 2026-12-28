// 聖經人物卡 · 列王紀下 (2 Kings) — book info + cards.
// Verse text comes from data/2kings.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/2kings.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (2 Chr 22–23, 29–35; Isa 36–39; Jer 52; Hos 1:4; Mal 4:5; Matt 17:3; Luke 4:27) appear in prose only.
// Flagged rather than decided: the fire on the two captains (1:9–12) and the bears at Bethel (2:23–24); the eldest son
// offered on the wall and the "great wrath" (3:27); Naaman's bowing in the house of Rimmon (5:18–19); Jehu's bloodshed,
// praised in 10:30 yet condemned in Hos 1:4; the number 185,000 and how the Assyrian army fell (19:35); the shadow going
// back (20:11); which "book of the law" was found (22:8); and the chronology of the kings.

window.BOOKS.push({
  id: "2kings",
  zh: "列王紀下", en: "2 Kings", abbr: { zh: "王下", en: "2Ki" },
  chapters: 25,
  order: 12, section: { zh: "歷史書", en: "History" },
  fan: ["elisha", "elijah_taken_up", "josiah_finds_the_book"],
  summary: {
    zh: "列王紀下接著上卷，從亞哈死後寫到兩個王國先後滅亡。開頭以利亞乘旋風升天，以利沙接續他（1–2 章）；以利沙行了許多事：寡婦的油、書念婦人的兒子復活、乃縵的大痲瘋得潔淨、多坍的火車火馬（3–8 章）。耶戶受膏，剪除亞哈全家和巴力（9–10 章）；約阿施幼年登基，修理聖殿（11–12 章）。此後諸王一代接一代，北國以色列終於被亞述攻取，百姓被擄（17 章）。猶大有希西家倚靠耶和華，耶路撒冷蒙拯救（18–20 章）；瑪拿西大行惡事（21 章）；約西亞發現律法書，徹底改革（22–23 章）。但猶大仍被巴比倫攻陷，聖殿焚毀（24–25 章）。全書最後一幕，被擄的約雅斤王從監裡被提出來，在巴比倫王面前吃飯（25:27-30）。作者的問題是：國為甚麼亡了？他的回答是：百姓離棄了耶和華的約，先知屢次警告，他們不聽（17:13-14）。",
    en: "2 Kings picks up after Ahab’s death and follows both kingdoms to their fall. It opens with Elijah taken up by a whirlwind and Elisha succeeding him (chs. 1–2). Elisha does many works: the widow’s oil, the Shunammite’s son restored to life, Naaman cleansed, the chariots of fire at Dothan (chs. 3–8). Jehu is anointed and wipes out Ahab’s house and Baal worship (chs. 9–10); the child Joash is crowned and repairs the temple (chs. 11–12). King follows king until Assyria takes the northern kingdom and deports its people (ch. 17). In Judah, Hezekiah trusts Yahweh and Jerusalem is delivered (chs. 18–20); Manasseh does great evil (ch. 21); Josiah finds the book of the law and reforms thoroughly (chs. 22–23). Yet Babylon takes Judah and burns the temple (chs. 24–25). The last scene shows the captive king Jehoiachin lifted out of prison to eat at the king of Babylon’s table (25:27–30). The author is asking why the nation fell, and answers: the people forsook Yahweh’s covenant, and though the prophets warned them again and again, they would not listen (17:13–14)."
  },
  outline: [
    { zh: "亞哈謝問巴力西卜；火從天降", en: "Ahaziah seeks Baal Zebub; fire from heaven" },
    { zh: "以利亞升天；以利沙接續", en: "Elijah taken up; Elisha succeeds him" },
    { zh: "三王攻打摩押", en: "Three kings march against Moab" },
    { zh: "寡婦的油；書念婦人的兒子", en: "The widow’s oil; the Shunammite’s son" },
    { zh: "乃縵得潔淨；基哈西", en: "Naaman cleansed; Gehazi" },
    { zh: "浮起的斧頭；火車火馬；圍城", en: "The floating axe; chariots of fire; the siege" },
    { zh: "四個痲瘋病人的好信息", en: "Four lepers bring good news" },
    { zh: "書念婦人的田地；哈薛篡位", en: "The Shunammite’s land; Hazael seizes power" },
    { zh: "耶戶受膏；耶洗別之死", en: "Jehu anointed; the death of Jezebel" },
    { zh: "耶戶剪除亞哈家與巴力", en: "Jehu ends Ahab’s house and Baal worship" },
    { zh: "亞他利雅；約阿施登基", en: "Athaliah; Joash is crowned" },
    { zh: "約阿施修理聖殿", en: "Joash repairs the temple" },
    { zh: "約哈斯、約阿施；以利沙去世", en: "Jehoahaz and Joash; Elisha dies" },
    { zh: "亞瑪謝；耶羅波安二世", en: "Amaziah; Jeroboam II" },
    { zh: "猶大與以色列的王一再更替", en: "A rush of kings in Judah and Israel" },
    { zh: "亞哈斯與大馬士革的壇", en: "Ahaz and the altar from Damascus" },
    { zh: "撒馬利亞陷落", en: "The fall of Samaria" },
    { zh: "希西家作王；亞述大軍壓境", en: "Hezekiah reigns; the Assyrian threat" },
    { zh: "希西家的禱告；耶和華拯救", en: "Hezekiah’s prayer; Yahweh delivers" },
    { zh: "希西家患病；巴比倫的使者", en: "Hezekiah’s illness; envoys from Babylon" },
    { zh: "瑪拿西與亞們", en: "Manasseh and Amon" },
    { zh: "約西亞與律法書", en: "Josiah and the book of the law" },
    { zh: "約西亞的改革；末後的幾個王", en: "Josiah’s reforms; the last kings" },
    { zh: "巴比倫入侵；被擄", en: "Babylon invades; deportation" },
    { zh: "耶路撒冷陷落；約雅斤蒙恩", en: "Jerusalem falls; Jehoiachin shown favor" }
  ],
  notes: {
    zh: "小提示：列王紀下的王很多，猶大和以色列交錯記載，又常有同名的人（兩國都有約阿施、約蘭、亞哈謝），讀時要看清是哪一國。作者給北國的王幾乎一律是惡評，因為他們不離開耶羅波安的金牛犢。書中有些事很難讀：兩隊兵士被火燒滅（1:9-12）、伯特利的母熊（2:23-24）、耶戶的大屠殺（9–10 章；何 1:4 對此有所責備），記載不等於認可。一些事件可與聖經以外的資料對照，例如摩押王米沙的石碑、亞述和巴比倫的銘文，學者仍在研究年代與細節。19–20 章與以賽亞書 36–39 章大致相同。",
    en: "Good to know: 2 Kings has many kings, alternating between Judah and Israel, and names repeat (both kingdoms have a Joash, a Joram and an Ahaziah), so check which kingdom you are in. The northern kings are almost all judged evil because they did not turn from Jeroboam’s golden calves. Some episodes are hard: fire on two companies of soldiers (1:9–12), the bears at Bethel (2:23–24), Jehu’s slaughter (chs. 9–10; Hos 1:4 speaks against it); to record is not to approve. Some events can be compared with sources outside the Bible, such as the stele of Mesha king of Moab and Assyrian and Babylonian inscriptions; scholars still study dates and details. Chapters 19–20 largely parallel Isaiah 36–39."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "elijah_taken_up", book: "2kings", no: 1, kind: "other", type: "heaven", rarity: 5,
    zh: "以利亞升天", en: "Elijah Taken Up",
    tag: { zh: "火車火馬", en: "Chariots of Fire" },
    role: { zh: "以利亞乘旋風升天，以利沙拾起外衣（2 章）", en: "Elijah goes up by a whirlwind; Elisha takes up his mantle (ch. 2)" },
    ch: [2],
    passages: ["2:1-12"],
    moves: [
      { zh: "求雙倍的靈", en: "A Double Portion", ref: "2:9",
        dzh: "以利沙說：「願感動你的靈加倍地感動我。」",
        den: "Elisha said, “Please let a double portion of your spirit be on me.”" },
      { zh: "旋風升天", en: "Up by a Whirlwind", ref: "2:11",
        dzh: "忽有火車火馬將二人隔開，以利亞就乘旋風升天去了。",
        den: "a chariot of fire and horses of fire separated them, and Elijah went up by a whirlwind into heaven." }
    ],
    traits: [
      { k: "strength", zh: "以利沙三次堅持不離開師傅（2:2、4、6）", en: "Three times Elisha refuses to leave his master (2:2, 4, 6)" },
      { k: "identity", zh: "舊約中沒有經過死亡而離世的人之一（另一位是以諾）", en: "One of two in the Old Testament taken without dying (the other is Enoch)" }
    ],
    lesson: {
      zh: "耶和華要接以利亞升天，師徒二人從吉甲走到伯特利、耶利哥、約旦河。每到一處，以利亞都叫以利沙留下，以利沙每次都說：「我必不離開你。」（2:2、4、6）過了河，以利亞問他要甚麼，以利沙說：「願感動你的靈加倍地感動我。」（2:9）按古代長子得雙分的習俗（申 21:17），許多解經者認為他求的是作師傅的繼承人，而非比師傅大一倍。二人正走著說話，「忽有火車火馬將二人隔開，以利亞就乘旋風升天去了」（2:11）。以利沙呼叫：「我父啊！我父啊！以色列的戰車馬兵啊！」（2:12）然後他拾起師傅掉下的外衣。瑪拉基書 4:5 說以利亞要再來，福音書中他也在耶穌變像時顯現（太 17:3）。",
      en: "Yahweh is about to take Elijah up, and master and disciple walk from Gilgal to Bethel, Jericho and the Jordan. At each place Elijah tells Elisha to stay, and each time Elisha says, “I will not leave you” (2:2, 4, 6). Across the river Elijah asks what he wants, and Elisha says, “Please let a double portion of your spirit be on me” (2:9). Since the firstborn received a double share (Deut 21:17), many interpreters think he is asking to be the heir, not to be twice as great. As they walk and talk, “a chariot of fire and horses of fire separated them, and Elijah went up by a whirlwind into heaven” (2:11). Elisha cries, “My father, my father, the chariots of Israel and its horsemen!” (2:12), then takes up the mantle that fell. Malachi 4:5 says Elijah will come again, and the Gospels show him at Jesus’ transfiguration (Matt 17:3)."
    },
    quote: { ref: "2:11",
      zh: "以利亞就乘旋風升天去了",
      en: "Elijah went up by a whirlwind into heaven" },
    keyVerses: ["2:2", "2:9", "2:10", "2:11", "2:12", "2:13", "2:14"],
    intro: {
      zh: "「以利亞就乘旋風升天去了。」（2:11）注意：經文說以利亞乘旋風升天，火車火馬是把師徒二人分開。外衣傳到以利沙手中，事奉接續下去。",
      en: "“Elijah went up by a whirlwind into heaven” (2:11). Note that he goes up by the whirlwind; the fiery chariot separates master and disciple. The mantle passes to Elisha and the work goes on."
    },
    tip: {
      zh: "經文說他乘旋風升天；火車火馬的作用是把二人分開（2:11）。",
      en: "He goes up by the whirlwind; the chariot of fire separates the two (2:11)."
    },
    related: ["elisha", "chariots_of_fire_at_dothan"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "elisha", book: "2kings", no: 2, kind: "person", type: "faith", rarity: 6,
    zh: "以利沙", en: "Elisha",
    tag: { zh: "以色列中有先知", en: "A Prophet in Israel" },
    role: { zh: "接續以利亞的先知（2–13 章）", en: "The prophet who succeeds Elijah (chs. 2–13)" },
    ch: [2, 3, 4, 5, 6, 7, 8, 9, 13],
    names: ["以利沙"],
    notNames: ["以利沙瑪"],
    moves: [
      { zh: "拾起外衣", en: "The Fallen Mantle", ref: "2:14",
        dzh: "他用以利亞身上掉下來的外衣打水，說：「耶和華─以利亞的神在哪裡呢？」",
        den: "He took Elijah’s mantle that fell from him, and struck the waters, and said, “Where is Yahweh, the God of Elijah?”" },
      { zh: "骸骨復活", en: "Even His Bones", ref: "13:21",
        dzh: "把死人拋在以利沙的墳墓裡，一碰著以利沙的骸骨，死人就復活，站起來了。",
        den: "As soon as the man touched Elisha’s bones, he revived, and stood up on his feet." }
    ],
    traits: [
      { k: "strength", zh: "幫助寡婦、外邦將軍、先知門徒，甚至善待敵軍（4–6 章）", en: "Helps widows, a foreign general, students, even enemy troops (chs. 4–6)" },
      { k: "identity", zh: "沙法的兒子，曾服事以利亞（3:11）", en: "Son of Shaphat, once Elijah’s attendant (3:11)" }
    ],
    lesson: {
      zh: "以利沙原是耕地的人，蒙召跟隨以利亞（王上 19:19-21）。他接過外衣，打約旦河水而過，先知門徒就承認「感動以利亞的靈感動以利沙了」（2:15）。他的事蹟多半貼近人的需要：使耶利哥的壞水變好（2:21）、讓寡婦的油倒滿器皿、使書念婦人的兒子活過來、解去鍋中的毒、用二十個餅讓一百人吃飽（4 章）、指引乃縵得潔淨（5 章）、讓借來的斧頭浮起（6:6）。他也介入國事：預言圍城中的糧食轉機（7 章）、面對哈薛流淚（8:11-12）、差人膏耶戶（9 章）。他病重時，以色列王伏在他面前哭（13:14）；他死後，一具屍首碰到他的骸骨就復活（13:21）。也有難讀的一幕：童子嘲笑他，母熊傷了四十二人（2:23-24）。",
      en: "Elisha was a farmer at the plough when called to follow Elijah (1 Kgs 19:19–21). He takes the mantle, strikes the Jordan and crosses, and the prophets’ disciples say, “The spirit of Elijah rests on Elisha” (2:15). Most of his works meet plain needs: healing Jericho’s bad water (2:21), filling a widow’s jars with oil, restoring the Shunammite’s son, purging a poisoned pot, feeding a hundred men from twenty loaves (ch. 4), directing Naaman to cleansing (ch. 5), making a borrowed axe head float (6:6). He also enters affairs of state: foretelling relief in the siege (ch. 7), weeping before Hazael (8:11–12), sending a man to anoint Jehu (ch. 9). When he is dying the king of Israel weeps over him (13:14); after his death a body touching his bones revives (13:21). One episode is hard: youths mock him and two bears maul forty-two of them (2:23–24)."
    },
    quote: { ref: "5:8",
      zh: "他就知道以色列中有先知了",
      en: "he shall know that there is a prophet in Israel" },
    keyVerses: ["2:9", "2:15", "3:11", "4:7", "5:8", "6:16", "8:11", "13:14", "13:21"],
    intro: {
      zh: "「他就知道以色列中有先知了。」（5:8）「以利沙」這名字的意思是「神是拯救」。路加福音 4:27 記耶穌提起以利沙與乃縵。",
      en: "“He shall know that there is a prophet in Israel” (5:8). The name Elisha means “God is salvation.” Jesus recalls Elisha and Naaman in Luke 4:27."
    },
    tip: {
      zh: "以利沙的事蹟很多是幫助平凡人，不只是向君王說話。",
      en: "Many of Elisha’s works help ordinary people, not only speak to kings."
    },
    related: ["elijah_taken_up", "widows_jar_of_oil", "shunammite_woman", "naaman", "chariots_of_fire_at_dothan"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "widows_jar_of_oil", book: "2kings", no: 3, kind: "other", type: "harvest", rarity: 3,
    zh: "寡婦的油", en: "The Widow’s Oil",
    tag: { zh: "不要少借", en: "Borrow Not a Few" },
    role: { zh: "欠債寡婦的一瓶油倒滿許多器皿（4:1–7）", en: "A debt-ridden widow’s one pot of oil fills many jars (4:1–7)" },
    ch: [4],
    passages: ["4:1-7"],
    moves: [
      { zh: "你家裡有甚麼", en: "What Is in Your House?", ref: "4:2",
        dzh: "她說：「婢女家中除了一瓶油之外，沒有甚麼。」",
        den: "She said, “Your servant has nothing in the house, except a pot of oil.”" },
      { zh: "倒滿器皿", en: "Every Vessel Filled", ref: "4:6",
        dzh: "兒子說：「再沒有器皿了。」油就止住了。",
        den: "He said to her, “There isn’t another container.” Then the oil stopped flowing." }
    ],
    traits: [
      { k: "strength", zh: "照吩咐向鄰舍借空器皿，關上門倒油（4:3-5）", en: "Borrows empty jars as told, shuts the door and pours (4:3–5)" },
      { k: "weakness", zh: "丈夫去世，債主要取她兩個兒子作奴僕（4:1）", en: "Widowed, with a creditor coming to take her two sons as slaves (4:1)" }
    ],
    lesson: {
      zh: "一位先知門徒的妻子向以利沙哀求：丈夫死了，債主要取她兩個兒子抵債（4:1）。以利沙先問：「你家裡有甚麼？」她只有一瓶油。他叫她向鄰舍借空器皿，「不要少借」，然後關上門倒油。器皿一個個倒滿，直到兒子說再沒有了，油才停住（4:6）。以利沙叫她賣油還債，剩下的供母子生活（4:7）。故事中神蹟從她手裡僅有的東西開始，數量與她借來的器皿相應。律法本來要求以色列人顧念寡婦和孤兒（出 22:22；申 24:19-21），這一幕也讓人看見欠債的重壓在窮人身上。",
      en: "The wife of one of the prophets’ disciples cries to Elisha: her husband is dead and a creditor is coming to take her two sons for the debt (4:1). He first asks, “What do you have in the house?” She has only a pot of oil. He tells her to borrow empty containers from her neighbors, “don’t borrow just a few,” then shut the door and pour. Jar after jar fills until her son says there are no more, and then the oil stops (4:6). Elisha tells her to sell the oil, pay the debt and live on the rest (4:7). The provision starts with the one thing she has, and its measure matches the jars she borrowed. The law told Israel to care for widows and orphans (Exod 22:22; Deut 24:19–21), and this scene shows how heavily debt fell on the poor."
    },
    quote: { ref: "4:7",
      zh: "你去賣油還債",
      en: "Go, sell the oil, and pay your debt" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:6", "4:7"],
    intro: {
      zh: "「你家裡有甚麼？」（4:2）以利沙從她僅有的一瓶油開始。器皿借多少，就倒滿多少。",
      en: "“What do you have in the house?” (4:2). Elisha starts with her one pot of oil; as many jars as she borrows are filled."
    },
    tip: {
      zh: "可與王上 17 章撒勒法寡婦的麵和油對照。",
      en: "Compare the flour and oil of the widow of Zarephath (1 Kgs 17)."
    },
    related: ["elisha", "shunammite_woman"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "shunammite_woman", book: "2kings", no: 4, kind: "person", type: "love", rarity: 4,
    zh: "書念婦人", en: "The Shunammite",
    tag: { zh: "平安無事", en: "It Is Well" },
    role: { zh: "接待以利沙，兒子得回生命（4:8–37；8:1–6）", en: "Shelters Elisha and receives her son back (4:8–37; 8:1–6)" },
    ch: [4, 8],
    passages: ["4:8-37", "8:1-6"],
    moves: [
      { zh: "牆上小樓", en: "A Room on the Roof", ref: "4:10",
        dzh: "我們可以為他在牆上蓋一間小樓，在其中安放床榻、桌子、椅子、燈臺。",
        den: "Please let us make a little room on the roof. Let us set for him there a bed, a table, a chair, and a lamp stand." },
      { zh: "兒子睜眼", en: "His Eyes Open", ref: "4:35",
        dzh: "孩子打了七個噴嚏，就睜開眼睛了。",
        den: "Then the child sneezed seven times, and the child opened his eyes." }
    ],
    traits: [
      { k: "strength", zh: "主動款待神人，又堅持要先知親自前來（4:30）", en: "Offers hospitality unasked, and insists the prophet come himself (4:30)" },
      { k: "identity", zh: "書念的一位大戶婦人（4:8）", en: "A prominent woman of Shunem (4:8)" }
    ],
    lesson: {
      zh: "她看出常路過的以利沙是「聖潔的神人」，就與丈夫為他蓋一間小樓（4:9-10）。以利沙想回報，她只說：「我在我本鄉安居無事。」（4:13）基哈西指出她沒有兒子，以利沙就應許她明年抱子，她甚至怕被欺哄（4:16）。孩子長大後忽然死在她膝上。她把孩子放在神人的床上，騎驢直奔迦密山，路上只答「平安」（4:23、26），見到以利沙才傾吐愁苦。以利沙進屋禱告，伏在孩子身上，孩子打了七個噴嚏，睜開眼睛（4:33-35）。後來她因饑荒外出七年，回來時正趕上王在聽基哈西講這件事，王就把她的房屋田地都歸還給她（8:1-6）。",
      en: "She sees that the man who passes by is “a holy man of God,” and she and her husband build him a room (4:9–10). When Elisha wishes to repay her she says, “I dwell among my own people” (4:13). Gehazi points out she has no son, and Elisha promises one within the year, though she fears being deceived (4:16). Years later the boy dies on her knees. She lays him on the prophet’s bed and rides hard to Carmel, answering only “It’s all right” on the way (4:23, 26), and pours out her grief only to Elisha. He goes in, prays, and stretches out on the child, who sneezes seven times and opens his eyes (4:33–35). Later, after seven years away in a famine, she returns just as Gehazi is telling the king this story, and the king restores her house and land (8:1–6)."
    },
    quote: { ref: "4:13",
      zh: "我在我本鄉安居無事",
      en: "I dwell among my own people." },
    keyVerses: ["4:8", "4:10", "4:16", "4:20", "4:27", "4:30", "4:35", "4:37", "8:6"],
    intro: {
      zh: "「平安。」（4:26）孩子剛死，她仍這樣回答基哈西，把話留給先知。聖經沒有記下她的名字。",
      en: "“It is well” (4:26). With her child just dead she answers Gehazi this way and keeps her words for the prophet. Scripture does not record her name."
    },
    tip: {
      zh: "4:23、26 的「平安」原文是 shalom。",
      en: "The “all right” of 4:23 and 4:26 is shalom."
    },
    related: ["elisha", "gehazi", "widows_jar_of_oil"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "captive_girl_of_israel", book: "2kings", no: 5, kind: "person", type: "love", rarity: 3,
    zh: "以色列小女子", en: "The Captive Girl",
    tag: { zh: "巴不得我主人去見先知", en: "If Only My Lord Would Go" },
    role: { zh: "被擄的小女孩，指引乃縵求醫（5:2–4）", en: "A captured girl who points Naaman to healing (5:2–4)" },
    ch: [5],
    passages: ["5:2-4", "5:14-15"],
    moves: [
      { zh: "一句指引", en: "A Word of Hope", ref: "5:3",
        dzh: "巴不得我主人去見撒馬利亞的先知，必能治好他的大痲瘋。",
        den: "I wish that my lord were with the prophet who is in Samaria! Then he would heal him of his leprosy." },
      { zh: "像小孩子", en: "Like a Little Child", ref: "5:14",
        dzh: "他的肉復原，好像小孩子的肉，他就潔淨了。",
        den: "his flesh was restored like the flesh of a little child, and he was clean." }
    ],
    traits: [
      { k: "strength", zh: "身在敵國為奴，仍為主人的病著想", en: "A slave in an enemy land, she still cares about her master’s sickness" },
      { k: "weakness", zh: "年幼被擄，離開家鄉（5:2）", en: "Captured young and torn from home (5:2)" }
    ],
    lesson: {
      zh: "亞蘭人成群出去掠奪，從以色列擄來一個小女子，她服事乃縵的妻（5:2）。元帥大能卻長了大痲瘋。小女子對主母說：「巴不得我主人去見撒馬利亞的先知，必能治好他的大痲瘋。」（5:3）這一句話傳到乃縵，再傳到亞蘭王，最後帶乃縵到了以利沙門前。故事之後沒有再提她。留意經文的呼應：乃縵得潔淨後，「肉復原，好像小孩子的肉」（5:14），那個「小」女子和「小孩子」之間有意味深長的對照。她的處境本是不義的受害，經文沒有為擄掠辯護，卻讓人看見無名之人的話也能改變大人物。",
      en: "Syrian raiders have carried off a little girl from Israel, and she waits on Naaman’s wife (5:2). The great general has leprosy. She says to her mistress, “I wish that my lord were with the prophet who is in Samaria! Then he would heal him of his leprosy” (5:3). That one sentence goes to Naaman, then to the king of Syria, and finally brings Naaman to Elisha’s door. She is not mentioned again. Notice the echo: cleansed, Naaman’s flesh becomes “like the flesh of a little child” (5:14), a pointed counterpart to the little girl. Her captivity is a wrong done to her; the text does not defend the raid, yet shows that an unnamed person’s word can change a great man’s life."
    },
    quote: { ref: "5:3",
      zh: "必能治好他的大痲瘋",
      en: "Then he would heal him of his leprosy." },
    keyVerses: ["5:1", "5:2", "5:3", "5:4", "5:14", "5:15"],
    intro: {
      zh: "「巴不得我主人去見撒馬利亞的先知。」（5:3）一個沒有名字的小女孩，開啟了整段故事。",
      en: "“I wish that my lord were with the prophet…” (5:3). A nameless girl sets the whole story in motion."
    },
    tip: {
      zh: "「大痲瘋」在聖經中指多種皮膚病，未必等於今天的痲瘋病。",
      en: "Biblical “leprosy” covers various skin diseases, not necessarily today’s Hansen’s disease."
    },
    related: ["naaman", "elisha"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "naaman", book: "2kings", no: 6, kind: "person", type: "faith", rarity: 4,
    zh: "乃縵", en: "Naaman",
    tag: { zh: "沐浴七回", en: "Seven Times in the Jordan" },
    role: { zh: "得潔淨的亞蘭元帥（5 章）", en: "The Syrian general who is cleansed (ch. 5)" },
    ch: [5],
    names: ["乃縵"],
    moves: [
      { zh: "忿然轉身", en: "He Went Away Angry", ref: "5:11",
        dzh: "乃縵卻發怒走了，說：「我想他必定出來見我。」",
        den: "But Naaman was angry, and went away, and said, “Behold, I thought, ‘He will surely come out to me…’”" },
      { zh: "約旦河中", en: "Into the Jordan", ref: "5:14",
        dzh: "於是乃縵下去，照著神人的話，在約旦河裡沐浴七回。",
        den: "Then went he down, and dipped himself seven times in the Jordan, according to the saying of the man of God" }
    ],
    traits: [
      { k: "strength", zh: "肯聽僕人的勸，放下身段（5:13-14）", en: "Listens to his servants and lays aside his pride (5:13–14)" },
      { k: "weakness", zh: "期望隆重的儀式，嫌約旦河不如家鄉的河（5:11-12）", en: "Expects ceremony and scorns the Jordan beside the rivers of home (5:11–12)" }
    ],
    lesson: {
      zh: "乃縵是亞蘭王的元帥，「大能的勇士，只是長了大痲瘋」（5:1）。他帶著銀子金子和衣裳來到以色列，以色列王以為這是找碴，撕裂衣服。以利沙叫乃縵來，卻只打發使者說：去約旦河沐浴七回。乃縵發怒：他想像先知會出來揮手呼求，大馬士革的河水也更好。僕人勸他：若吩咐你做大事你豈不做？何況只是沐浴（5:13）。他下去了，肉復原如小孩子，就說：「如今我知道，除了以色列之外，普天下沒有神。」（5:15）他要兩騾子的土帶回去築壇，又為陪王進臨門廟求饒恕，以利沙說：「你可以平平安安地回去！」（5:19）這個回答如何理解，解經者看法不一。",
      en: "Naaman is commander of the Syrian army, “a mighty man of valor, but he was a leper” (5:1). He arrives with silver, gold and clothing; the king of Israel takes it as a pretext and tears his clothes. Elisha asks Naaman to come, then only sends a messenger: wash seven times in the Jordan. Naaman is furious: he expected the prophet to come out, call on God and wave his hand, and Damascus has better rivers. His servants urge him: if he had asked something great, would you not have done it? How much more just to wash (5:13). He goes down, his flesh is restored like a child’s, and he says, “See now, I know that there is no God in all the earth, but in Israel” (5:15). He asks for two mules’ load of earth, and pardon for bowing beside his king in the house of Rimmon; Elisha says, “Go in peace” (5:19). Interpreters differ on how to read that reply."
    },
    quote: { ref: "5:15",
      zh: "除了以色列之外，普天下沒有神",
      en: "there is no God in all the earth, but in Israel" },
    keyVerses: ["5:1", "5:9", "5:10", "5:11", "5:13", "5:14", "5:15", "5:17", "5:19"],
    intro: {
      zh: "「如今我知道，除了以色列之外，普天下沒有神。」（5:15）耶穌在拿撒勒提起他：以利沙時代只有敘利亞人乃縵得潔淨（路 4:27）。",
      en: "“There is no God in all the earth, but in Israel” (5:15). At Nazareth Jesus recalls that in Elisha’s day only Naaman the Syrian was cleansed (Luke 4:27)."
    },
    tip: {
      zh: "一個外邦敵軍將領得醫治，是耶穌引用的例子。",
      en: "A foreign enemy general is healed: Jesus uses him as an example."
    },
    related: ["captive_girl_of_israel", "gehazi", "elisha"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "gehazi", book: "2kings", no: 7, kind: "person", type: "scheme", rarity: 2,
    zh: "基哈西", en: "Gehazi",
    tag: { zh: "僕人沒有往哪裡去", en: "Your Servant Went Nowhere" },
    role: { zh: "以利沙的僕人，貪圖禮物（4–5、8 章）", en: "Elisha’s servant who grasped at gifts (chs. 4–5, 8)" },
    ch: [4, 5, 8],
    names: ["基哈西"],
    moves: [
      { zh: "追上乃縵", en: "He Ran After Him", ref: "5:20",
        dzh: "我指著永生的耶和華起誓，我必跑去追上他，向他要些。",
        den: "As Yahweh lives, I will run after him, and take something from him." },
      { zh: "白如雪", en: "White as Snow", ref: "5:27",
        dzh: "基哈西從以利沙面前退出去，就長了大痲瘋，像雪那樣白。",
        den: "He went out from his presence a leper, as white as snow." }
    ],
    traits: [
      { k: "strength", zh: "曾留意書念婦人沒有兒子（4:14）", en: "Once noticed that the Shunammite had no son (4:14)" },
      { k: "weakness", zh: "假借主人的名索取財物，又向主人撒謊（5:22-25）", en: "Takes goods in his master’s name, then lies to him (5:22–25)" }
    ],
    lesson: {
      zh: "以利沙堅決不收乃縵的禮物，好讓人知道神的恩典不是用錢買的。基哈西卻心裡不平：主人放過了這亞蘭人，他要去拿一些（5:20）。他追上乃縵，編造有兩位先知門徒來到，請求銀子和衣裳；乃縵慷慨給了雙倍（5:22-23）。他藏好東西，回到主人面前說：「僕人沒有往哪裡去。」（5:25）以利沙指出：「這豈是受銀子、衣裳」的時候？乃縵的大痲瘋就沾染他（5:26-27）。一個外邦人因信得潔淨，一個神人身邊的人卻因貪心得病，兩者形成尖銳的對照。8:4 王請基哈西講以利沙的事蹟，這段在書中的時間次序，學者有不同解釋。",
      en: "Elisha firmly refuses Naaman’s gift, so that it is clear God’s grace is not bought. Gehazi resents this: his master has let the Syrian off, and he means to get something (5:20). He runs after Naaman, invents two young prophets who need silver and clothes, and Naaman generously gives double (5:22–23). He hides it, stands before his master and says, “Your servant went nowhere” (5:25). Elisha asks whether this was a time to receive money and clothing, and Naaman’s leprosy clings to him (5:26–27). A foreigner is cleansed by trusting, while a man at the prophet’s side is struck for greed: a sharp contrast. In 8:4 the king asks Gehazi to recount Elisha’s deeds; scholars explain that order of events in different ways."
    },
    quote: { ref: "5:25",
      zh: "僕人沒有往哪裡去",
      en: "Your servant went nowhere." },
    keyVerses: ["4:12", "4:14", "5:20", "5:22", "5:25", "5:26", "5:27", "8:4"],
    intro: {
      zh: "「僕人沒有往哪裡去。」（5:25）貪心之後接著就是謊言。以利沙說他的心早已同去（5:26）。",
      en: "“Your servant went nowhere” (5:25). Greed is followed by a lie; Elisha says his heart went along (5:26)."
    },
    tip: {
      zh: "乃縵得潔淨，基哈西得病：故事首尾形成對照。",
      en: "Naaman is cleansed and Gehazi struck: the story ends in reversal."
    },
    related: ["naaman", "elisha", "shunammite_woman"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "chariots_of_fire_at_dothan", book: "2kings", no: 8, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "多坍的火車火馬", en: "Fire at Dothan",
    tag: { zh: "與我們同在的更多", en: "Those With Us Are More" },
    role: { zh: "圍城之中，僕人的眼睛被打開（6:8–23）", en: "A servant’s eyes are opened while the city is surrounded (6:8–23)" },
    ch: [6],
    passages: ["6:8-23"],
    moves: [
      { zh: "開他的眼", en: "Open His Eyes", ref: "6:17",
        dzh: "耶和華開他的眼目，他就看見滿山有火車火馬圍繞以利沙。",
        den: "the mountain was full of horses and chariots of fire around Elisha." },
      { zh: "設宴送敵", en: "Bread for the Enemy", ref: "6:22",
        dzh: "當在他們面前設擺飲食，使他們吃喝回到他們的主人那裡。",
        den: "Set bread and water before them, that they may eat and drink, and go to their master." }
    ],
    traits: [
      { k: "strength", zh: "以利沙不靠兵力，禱告就使敵軍迷路（6:18-19）", en: "Elisha uses no force: at his prayer the army is led astray (6:18–19)" },
      { k: "identity", zh: "看不見的天軍比看得見的敵軍更多（6:16）", en: "The unseen host outnumbers the visible one (6:16)" }
    ],
    lesson: {
      zh: "亞蘭王發現每次埋伏都被識破，原來先知把他臥房裡的話告訴了以色列王（6:12）。他派大軍夜間圍住多坍。清早僕人一看，驚叫：「我們怎樣行才好呢？」以利沙說：「不要懼怕！與我們同在的比與他們同在的更多。」（6:16）他求耶和華開少年人的眼目，僕人就看見滿山火車火馬（6:17）。接著敵軍眼目昏迷，被領進撒馬利亞城中。王問可否擊殺，以利沙說不可，反要擺飯款待，放他們回去（6:21-23）。從此亞蘭軍一段時間不再犯境。這一幕的勝利，不是殺敵，而是看見與憐憫。",
      en: "The king of Syria finds every ambush foreseen, because the prophet tells Israel’s king what is said in his bedroom (6:12). By night he surrounds Dothan with a great army. In the morning the servant cries, “Alas, my master! What shall we do?” Elisha says, “Don’t be afraid; for those who are with us are more than those who are with them” (6:16). He prays that the young man’s eyes be opened, and the servant sees the mountain full of horses and chariots of fire (6:17). The enemy’s sight is then confused and they are led into Samaria. The king asks whether to strike them; Elisha says no, set a meal before them and send them home (6:21–23). For a time the raids stop. The victory here is not slaughter but sight and mercy."
    },
    quote: { ref: "6:16",
      zh: "與我們同在的比與他們同在的更多",
      en: "those who are with us are more than those who are with them" },
    keyVerses: ["6:12", "6:15", "6:16", "6:17", "6:20", "6:22", "6:23"],
    intro: {
      zh: "「不要懼怕！」（6:16）僕人看見的是敵軍，先知看見的是天軍。結局是一頓飯，不是一場屠殺。",
      en: "“Don’t be afraid” (6:16). The servant sees the enemy; the prophet sees the heavenly host. It ends in a meal, not a massacre."
    },
    tip: {
      zh: "留意「開眼」與「昏迷」在這段中三次相對。",
      en: "Watch the play of opened and darkened eyes through the story."
    },
    related: ["elisha", "elijah_taken_up"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "lepers_bring_good_news", book: "2kings", no: 9, kind: "other", type: "harvest", rarity: 3,
    zh: "四個痲瘋病人", en: "Four Lepers",
    tag: { zh: "今日是有好信息的日子", en: "A Day of Good News" },
    role: { zh: "城外的病人發現敵營已空（7 章）", en: "Outcasts find the enemy camp empty (ch. 7)" },
    ch: [7],
    passages: ["7:3-16"],
    moves: [
      { zh: "大軍之聲", en: "The Sound of an Army", ref: "7:6",
        dzh: "主使亞蘭人的軍隊聽見車馬的聲音，是大軍的聲音。",
        den: "the Lord had made the army of the Syrians to hear the sound of chariots, and the sound of horses" },
      { zh: "好信息", en: "Good News", ref: "7:9",
        dzh: "我們所做的不好！今日是有好信息的日子，我們竟不作聲！",
        den: "We aren’t doing right. Today is a day of good news, and we keep silent." }
    ],
    traits: [
      { k: "strength", zh: "想到城中挨餓的人，決定去報信（7:9-10）", en: "They think of the starving city and go to tell (7:9–10)" },
      { k: "weakness", zh: "起初只顧自己吃喝收藏（7:8）", en: "At first they only eat, drink and hide the loot (7:8)" }
    ],
    lesson: {
      zh: "撒馬利亞被圍，饑荒極重。以利沙預言明日此時糧價大跌，王的軍長不信，以利沙說他必看見卻吃不到（7:1-2）。城門外有四個長大痲瘋的人，橫豎是死，就往敵營去投降。營中一人也沒有，原來主使亞蘭人聽見大軍的聲音，他們拋下一切逃命（7:6-7）。四人先吃喝收藏財物，然後彼此說：「今日是有好信息的日子，我們竟不作聲！」（7:9）他們回去報信，王起初疑有埋伏，派人查看，才知是真。糧價果然如先知所說，不信的軍長在城門被擁擠的人踐踏而死（7:17）。最先帶來好信息的，是被排斥在城外的人。",
      en: "Samaria is besieged and starving. Elisha foretells that by this time tomorrow food will be cheap; the king’s officer scoffs, and Elisha says he will see it but not eat (7:1–2). Outside the gate four lepers reason that they will die either way, and go to surrender to the Syrians. The camp is empty: the Lord had made the army hear the noise of a great army, and they fled, leaving everything (7:6–7). The four first eat and hide plunder, then say to one another, “Today is a day of good news, and we keep silent” (7:9). They report it; the king suspects an ambush and sends scouts, who find it true. Prices fall as the prophet said, and the unbelieving officer is trampled at the gate (7:17). The first bearers of good news are people shut outside the city."
    },
    quote: { ref: "7:9",
      zh: "今日是有好信息的日子",
      en: "Today is a day of good news" },
    keyVerses: ["7:1", "7:2", "7:3", "7:6", "7:8", "7:9", "7:16", "7:17"],
    intro: {
      zh: "「今日是有好信息的日子。」（7:9）好信息若只留給自己，就「做得不好」。",
      en: "“Today is a day of good news” (7:9). To keep good news to oneself is “not doing right.”"
    },
    tip: {
      zh: "圍城饑荒的慘狀（6:25-29）是這好消息的背景。",
      en: "The horror of the siege famine (6:25–29) is the backdrop."
    },
    related: ["elisha", "chariots_of_fire_at_dothan"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "hazael", book: "2kings", no: 10, kind: "person", type: "scheme", rarity: 2,
    zh: "哈薛", en: "Hazael",
    tag: { zh: "你必作亞蘭王", en: "You Will Be King" },
    role: { zh: "篡位的亞蘭王，苦害以色列（8–13 章）", en: "Usurping king of Syria who afflicts Israel (chs. 8–13)" },
    ch: [8, 9, 10, 12, 13],
    names: ["哈薛"],
    moves: [
      { zh: "自稱為狗", en: "But a Dog?", ref: "8:13",
        dzh: "哈薛說：「你僕人算甚麼，不過是一條狗，焉能行這大事呢？」",
        den: "But what is your servant, who is but a dog, that he could do this great thing?" },
      { zh: "篡位", en: "He Seized the Throne", ref: "8:15",
        dzh: "哈薛拿被窩浸在水中，蒙住王的臉，王就死了。",
        den: "he took a thick cloth, dipped it in water, and spread it on his face, so that he died." }
    ],
    traits: [
      { k: "strength", zh: "長期壓制以色列與猶大（10:32；12:17-18）", en: "Presses Israel and Judah for years (10:32; 12:17–18)" },
      { k: "weakness", zh: "以謊言和暗殺奪取王位（8:14-15）", en: "Takes the throne through a lie and a killing (8:14–15)" }
    ],
    lesson: {
      zh: "亞蘭王便‧哈達病重，差哈薛帶禮物問以利沙能否痊癒。以利沙定睛看他，哭了，因為知道他將苦害以色列人（8:11-12）。哈薛自稱「不過是一條狗」，以利沙說他必作亞蘭王。次日，哈薛蒙死了主人，篡了位（8:15）。早在以利亞時代，神已吩咐膏哈薛作王（王上 19:15）。此後他成了神管教以色列的杖：「耶和華才割裂以色列國」（10:32）；猶大王約阿施要用聖殿和王宮的金子買他退兵（12:18）。然而神因與亞伯拉罕、以撒、雅各的約，仍憐恤以色列（13:23）。聖經的記載不表示哈薛的惡行得神稱許。",
      en: "Ben-Hadad of Syria is sick and sends Hazael with gifts to ask Elisha whether he will recover. Elisha stares at him and weeps, knowing how he will harm Israel (8:11–12). Hazael calls himself “but a dog,” and Elisha says he will be king of Syria. The next day Hazael smothers his master and takes the throne (8:15). Long before, in Elijah’s time, God had spoken of anointing Hazael (1 Kgs 19:15). He becomes a rod of judgment: “Yahweh began to cut away parts of Israel” (10:32), and Joash of Judah buys him off with gold from the temple and palace (12:18). Yet because of the covenant with Abraham, Isaac and Jacob, God still has compassion on Israel (13:23). That the Bible records Hazael’s deeds does not mean God approves them."
    },
    quote: { ref: "8:13",
      zh: "耶和華指示我，你必作亞蘭王",
      en: "Yahweh has shown me that you will be king over Syria." },
    keyVerses: ["8:8", "8:11", "8:12", "8:13", "8:15", "10:32", "12:17", "13:23"],
    intro: {
      zh: "「神人就哭了。」（8:11）先知看見將來的苦難，沒有興奮，只有眼淚。",
      en: "“The man of God wept” (8:11). The prophet sees the coming suffering with tears, not triumph."
    },
    tip: {
      zh: "「哈薛」的名字也出現在亞述的銘文中。",
      en: "Hazael’s name also appears in Assyrian inscriptions."
    },
    related: ["elisha", "jehu"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "jehu", book: "2kings", no: 11, kind: "person", type: "power", rarity: 3,
    zh: "耶戶", en: "Jehu",
    tag: { zh: "車趕得甚猛", en: "He Drives Furiously" },
    role: { zh: "受膏剪除亞哈家的王（9–10 章）", en: "King anointed to end the house of Ahab (chs. 9–10)" },
    ch: [9, 10, 12, 13, 14, 15],
    names: ["耶戶"],
    moves: [
      { zh: "受膏作王", en: "Anointed King", ref: "9:6",
        dzh: "耶和華─以色列的神如此說：『我膏你作耶和華民以色列的王。",
        den: "I have anointed you king over the people of Yahweh, even over Israel." },
      { zh: "猛烈趕車", en: "Driving Furiously", ref: "9:20",
        dzh: "車趕得甚猛，像寧示的孫子耶戶的趕法。",
        den: "The driving is like the driving of Jehu the son of Nimshi, for he drives furiously." }
    ],
    traits: [
      { k: "strength", zh: "果斷除去巴力崇拜（10:28）", en: "Decisively removes Baal worship (10:28)" },
      { k: "weakness", zh: "仍不離開金牛犢的罪（10:29、31）", en: "Still does not turn from the golden calves (10:29, 31)" }
    ],
    lesson: {
      zh: "以利沙差一個少年先知暗中膏耶戶，吩咐他擊打亞哈全家（9:6-10）。耶戶立刻行動：他趕車之猛，遠處守望的人一看就認得（9:20）。他射殺約蘭王，猶大王亞哈謝也因傷而死，耶洗別被扔下窗戶（9 章）。隨後他剪除亞哈的子孫和親信，又用詭計聚集拜巴力的人而殺之，拆毀巴力廟（10 章）。神稱許他按旨意待亞哈家，應許子孫坐王位四代（10:30）。但經文立刻補充：他沒有盡心守律法（10:31）。後來何西阿先知宣告要向耶戶家追討耶斯列的血（何 1:4）。這讓人看見：奉命行事，仍可能出於私心而過分。",
      en: "Elisha sends a young prophet to anoint Jehu secretly and charge him to strike down Ahab’s house (9:6–10). Jehu moves at once: his driving is so furious that the watchman knows him from afar (9:20). He shoots King Joram, Ahaziah of Judah dies of his wounds, and Jezebel is thrown from her window (ch. 9). Then he kills Ahab’s sons and officials, gathers the worshipers of Baal by a ruse, kills them and tears down Baal’s house (ch. 10). God commends him for dealing with Ahab’s house as intended and promises his line four generations (10:30). But the text adds at once that he did not keep the law with all his heart (10:31). Later Hosea declares that the blood of Jezreel will be required of Jehu’s house (Hos 1:4). Even commissioned action can run beyond its bounds."
    },
    quote: { ref: "10:16",
      zh: "看我為耶和華怎樣熱心",
      en: "see my zeal for Yahweh" },
    keyVerses: ["9:2", "9:6", "9:20", "9:22", "10:16", "10:28", "10:30", "10:31"],
    intro: {
      zh: "「看我為耶和華怎樣熱心。」（10:16）熱心不等於全心。10:31 給了清醒的評語。",
      en: "“See my zeal for Yahweh” (10:16). Zeal is not the same as a whole heart: 10:31 gives the sober verdict."
    },
    tip: {
      zh: "亞述王撒縵以色三世的黑色方尖碑上刻有耶戶進貢的圖像。",
      en: "Shalmaneser III’s Black Obelisk depicts Jehu bringing tribute."
    },
    related: ["elisha", "hazael", "joash_hidden_in_the_temple"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "joash_hidden_in_the_temple", book: "2kings", no: 12, kind: "person", type: "love", rarity: 4,
    zh: "約阿施與約示巴", en: "Joash and Jehosheba",
    tag: { zh: "願王萬歲", en: "Long Live the King" },
    role: { zh: "被藏在聖殿六年的小王子（11–12 章）", en: "The prince hidden six years in the temple (chs. 11–12)" },
    ch: [11, 12],
    passages: ["11:1-21", "12:1-16"],
    moves: [
      { zh: "偷出藏起", en: "Stolen to Safety", ref: "11:2",
        dzh: "約示巴，將亞哈謝的兒子約阿施從那被殺的王子中偷出來",
        den: "Jehosheba… took Joash the son of Ahaziah, and stole him away from among the king’s sons who were slain" },
      { zh: "戴冠膏立", en: "The Crowning", ref: "11:12",
        dzh: "給他戴上冠冕，將律法書交給他，膏他作王。",
        den: "and put the crown on him, and gave him the covenant; and they made him king, and anointed him" }
    ],
    traits: [
      { k: "strength", zh: "約示巴冒險救嬰孩，大衛的王統得以延續（11:2）", en: "Jehosheba risks her life, and David’s line survives (11:2)" },
      { k: "weakness", zh: "約阿施後來把聖物送給哈薛，最後被臣僕所殺（12:18、20）", en: "Joash later gives sacred things to Hazael and is killed by his servants (12:18, 20)" }
    ],
    lesson: {
      zh: "亞哈謝死後，他母親亞他利雅起來剿滅王室，自己掌權。亞哈謝的妹子約示巴從被殺的王子中偷出嬰孩約阿施，與乳母藏在耶和華的殿裡六年（11:1-3）。第七年，祭司耶何耶大召集護衛，在聖殿中給七歲的王子戴冠、交律法書、膏他作王，眾人拍掌喊「願王萬歲！」（11:12）亞他利雅喊「反了！」被帶出殿外處死。耶何耶大使王與民與耶和華立約，拆毀巴力廟（11:17-18）。約阿施在祭司教導下行正事，修理聖殿，只是邱壇未廢（12:2-3）。大衛之約的燈火，幾乎熄滅，卻因一個女子的勇氣保存下來。",
      en: "After Ahaziah dies, his mother Athaliah sets about destroying the royal family and rules herself. Jehosheba, Ahaziah’s sister, steals the baby Joash from among the king’s sons and hides him with his nurse in Yahweh’s house six years (11:1–3). In the seventh year the priest Jehoiada gathers the guard, and in the temple the seven-year-old is crowned, given the covenant and anointed, while the people clap and cry, “Long live the king!” (11:12). Athaliah cries “Treason!” and is led out and put to death. Jehoiada makes a covenant between Yahweh, king and people, and Baal’s house is torn down (11:17–18). Guided by the priest, Joash does right and repairs the temple, though the high places remain (12:2–3). The lamp of the promise to David nearly went out, and one woman’s courage kept it."
    },
    quote: { ref: "11:12",
      zh: "願王萬歲",
      en: "Long live the king!" },
    keyVerses: ["11:1", "11:2", "11:3", "11:12", "11:17", "12:2", "12:9", "12:18"],
    intro: {
      zh: "「願王萬歲！」（11:12）一個在聖殿中長大的孩子，延續了大衛的王統。歷代志下 22–24 章有更多細節。",
      en: "“Long live the king!” (11:12). A child raised in the temple carries on David’s line; 2 Chronicles 22–24 adds detail."
    },
    tip: {
      zh: "耶穌的家譜（太 1 章）從大衛王統而來。",
      en: "Jesus’ genealogy (Matt 1) runs through this royal line."
    },
    related: ["jehu", "josiah_finds_the_book"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "fall_of_samaria", book: "2kings", no: 13, kind: "other", type: "power", rarity: 4,
    zh: "撒馬利亞陷落", en: "Samaria Falls",
    tag: { zh: "以色列被擄", en: "Israel Carried Away" },
    role: { zh: "北國滅亡，百姓被擄到亞述（17 章）", en: "The northern kingdom ends in exile to Assyria (ch. 17)" },
    ch: [17, 18],
    passages: ["17:1-23", "18:9-12"],
    moves: [
      { zh: "圍城三年", en: "Three Years’ Siege", ref: "17:6",
        dzh: "亞述王攻取了撒馬利亞，將以色列人擄到亞述",
        den: "the king of Assyria took Samaria, and carried Israel away to Assyria" },
      { zh: "先知的警告", en: "The Prophets’ Call", ref: "17:13",
        dzh: "當離開你們的惡行，謹守我的誡命律例。",
        den: "Turn from your evil ways, and keep my commandments and my statutes" }
    ],
    traits: [
      { k: "identity", zh: "公元前 722 年左右，亞述攻取撒馬利亞", en: "Around 722 BC Assyria takes Samaria" },
      { k: "weakness", zh: "硬著頸項不聽從，效法外邦的風俗（17:14-17）", en: "Stiff-necked, they copy the nations (17:14–17)" }
    ],
    lesson: {
      zh: "何細亞背叛亞述，被囚；亞述王圍撒馬利亞三年，攻取後把以色列人擄去（17:4-6）。作者停下敘事，用一大段解釋原因：百姓拜別神、築邱壇、鑄牛犢、使兒女經火；耶和華藉眾先知勸他們回轉，他們卻硬著頸項（17:7-18）。「這樣，以色列人從本地被擄到亞述」（17:23）。亞述又遷來各族住在撒馬利亞，他們「又懼怕耶和華，又事奉自己的神」（17:33）。後來新約時代猶太人與撒馬利亞人的隔閡，與這段歷史有關（約 4 章），但形成經過複雜，學者有不同看法。猶大也沒有因此學到教訓（17:19）。",
      en: "Hoshea rebels against Assyria and is imprisoned; the Assyrian king besieges Samaria three years, takes it and deports the Israelites (17:4–6). The author pauses the story to explain why: the people served other gods, built high places, cast calves and made their children pass through fire; Yahweh urged them by every prophet to turn, but they stiffened their necks (17:7–18). “So Israel was carried away out of their own land to Assyria” (17:23). Assyria settles other peoples in Samaria, who “feared Yahweh, and served their own gods” (17:33). The later rift between Jews and Samaritans (John 4) is connected with this history, though its development was complex and scholars differ. Judah too failed to learn the lesson (17:19)."
    },
    quote: { ref: "17:13",
      zh: "當離開你們的惡行",
      en: "Turn from your evil ways" },
    keyVerses: ["17:5", "17:6", "17:7", "17:13", "17:14", "17:18", "17:23", "17:33", "18:12"],
    intro: {
      zh: "「當離開你們的惡行。」（17:13）滅亡之前，有漫長的警告。17 章是全卷的神學解釋。",
      en: "“Turn from your evil ways” (17:13). A long warning preceded the fall; chapter 17 is the book’s theological explanation."
    },
    tip: {
      zh: "17 章把歷史寫成解釋：為何亡國？因為離棄了約。",
      en: "Chapter 17 turns history into explanation: the covenant was forsaken."
    },
    related: ["hezekiah", "jerusalem_burned"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "hezekiah", book: "2kings", no: 14, kind: "person", type: "faith", rarity: 5,
    zh: "希西家", en: "Hezekiah",
    tag: { zh: "倚靠耶和華", en: "He Trusted in Yahweh" },
    role: { zh: "除去偶像、倚靠耶和華的猶大王（18–20 章）", en: "Judah’s reforming king who trusted Yahweh (chs. 18–20)" },
    ch: [16, 18, 19, 20, 21],
    names: ["希西家"],
    moves: [
      { zh: "除去偶像", en: "Breaking the Idols", ref: "18:4",
        dzh: "他廢去邱壇，毀壞柱像，砍下木偶，打碎摩西所造的銅蛇",
        den: "He removed the high places, and broke the pillars, and cut down the Asherah." },
      { zh: "展開書信", en: "The Letter Spread Out", ref: "19:14",
        dzh: "就上耶和華的殿，將書信在耶和華面前展開。",
        den: "Hezekiah went up to Yahweh’s house, and spread it before Yahweh." }
    ],
    traits: [
      { k: "strength", zh: "在猶大列王中以倚靠神著稱（18:5）", en: "Noted above Judah’s kings for trust (18:5)" },
      { k: "weakness", zh: "把府庫盡都給巴比倫使者看（20:13）", en: "Shows the Babylonian envoys all his treasures (20:13)" }
    ],
    lesson: {
      zh: "希西家除去邱壇，甚至打碎百姓向它燒香的銅蛇（18:4）。亞述王西拿基立攻取猶大的堅固城，希西家先付巨款求和（18:14-16），亞述仍派大軍壓境嘲笑他倚靠的神。希西家撕裂衣服進殿，派人求問先知以賽亞；接到恐嚇信後，他把信在耶和華面前展開禱告：求你拯救，使天下萬國知道惟獨你是神（19:14-19）。耶和華藉以賽亞回應，亞述大軍折損，西拿基立撤退（19:35-36）。他病重痛哭，神加他十五年壽數（20:5-6）。但他向巴比倫使者誇示財寶，以賽亞預言日後一切要被擄到巴比倫（20:17）。忠心的王也有軟弱。",
      en: "Hezekiah removes the high places and even breaks the bronze serpent the people burned incense to (18:4). Sennacherib of Assyria takes Judah’s fortified cities; Hezekiah first pays heavy tribute (18:14–16), yet Assyria still sends a great army and mocks his God. Hezekiah tears his clothes, enters the temple and asks for the prophet Isaiah; receiving a threatening letter, he spreads it before Yahweh and prays that all the kingdoms may know that Yahweh alone is God (19:14–19). Yahweh answers through Isaiah; the Assyrian army is struck and Sennacherib withdraws (19:35–36). Ill and weeping, the king is granted fifteen more years (20:5–6). Yet he shows the Babylonian envoys all his treasures, and Isaiah foretells that everything will one day be carried to Babylon (20:17). Even a faithful king has weaknesses."
    },
    quote: { ref: "18:5",
      zh: "希西家倚靠耶和華─以色列的神",
      en: "He trusted in Yahweh, the God of Israel" },
    keyVerses: ["18:3", "18:5", "19:1", "19:14", "19:19", "20:3", "20:5", "20:13", "20:20"],
    intro: {
      zh: "「希西家倚靠耶和華。」（18:5）20:20 提到他引水入城的工程，考古上的西羅亞水道常與此相關。",
      en: "“He trusted in Yahweh” (18:5). 20:20 mentions his water works; the Siloam tunnel is commonly linked with them."
    },
    tip: {
      zh: "以賽亞書 36–39 章記載同一段歷史。",
      en: "Isaiah 36–39 tells the same events."
    },
    related: ["rabshakeh", "deliverance_of_jerusalem", "manasseh_king_of_judah"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "rabshakeh", book: "2kings", no: 15, kind: "person", type: "scheme", rarity: 2,
    zh: "拉伯沙基", en: "Rabshakeh",
    tag: { zh: "你倚靠誰", en: "In Whom Do You Trust?" },
    role: { zh: "在城下向耶路撒冷喊話的亞述將官（18–19 章）", en: "The Assyrian officer who taunts Jerusalem (chs. 18–19)" },
    ch: [18, 19],
    names: ["拉伯沙基"],
    moves: [
      { zh: "倚靠甚麼", en: "What Confidence?", ref: "18:19",
        dzh: "你所倚靠的有甚麼可仗賴的呢？",
        den: "What confidence is this in which you trust?" },
      { zh: "大聲挑戰", en: "A Challenge at the Wall", ref: "18:35",
        dzh: "難道耶和華能救耶路撒冷脫離我的手嗎？",
        den: "that Yahweh should deliver Jerusalem out of my hand?" }
    ],
    traits: [
      { k: "strength", zh: "懂猶大語，直接向城上百姓喊話（18:26-28）", en: "Speaks the Judeans’ language, straight to the people (18:26–28)" },
      { k: "weakness", zh: "把耶和華當作列國的神像一樣看待（18:33-35）", en: "Treats Yahweh as just another nation’s idol (18:33–35)" }
    ],
    lesson: {
      zh: "「拉伯沙基」多半是官銜（大臣、酒政長之類），而非人名。他站在上池水溝旁，代亞述王質問：你倚靠埃及嗎？那是壓傷的葦杖；倚靠耶和華嗎？希西家豈不拆了他的壇？城中代表求他說亞蘭語，免得百姓聽懂，他偏用猶大語大聲喊：不要聽希西家，投降就可安享葡萄和無花果（18:28-32）。最後他說列國的神沒有一個救得了本國，耶和華又怎能救耶路撒冷（18:35）。百姓照王的吩咐靜默不答（18:36）。他的宣傳有事實，有謊言，有誘惑，目的是瓦解信心。",
      en: "“Rabshakeh” is probably a title (a high official, perhaps chief cupbearer) rather than a name. Standing by the upper pool he speaks for the Assyrian king: do you trust Egypt? It is a bruised reed. Do you trust Yahweh? Did not Hezekiah remove his altars? The city’s officers ask him to speak Aramaic so the people will not understand, but he shouts in their own language: don’t listen to Hezekiah; surrender and eat your own vine and fig (18:28–32). Finally he says no nation’s god has saved his land, so how could Yahweh save Jerusalem (18:35)? The people keep silent as the king commanded (18:36). His speech mixes fact, falsehood and temptation, aiming to break their trust."
    },
    quote: { ref: "18:19",
      zh: "你所倚靠的有甚麼可仗賴的呢",
      en: "What confidence is this in which you trust?" },
    keyVerses: ["18:17", "18:19", "18:22", "18:28", "18:32", "18:35", "18:36", "19:8"],
    intro: {
      zh: "「你所倚靠的有甚麼可仗賴的呢？」（18:19）這個問題，正是整段故事要回答的。",
      en: "“What confidence is this in which you trust?” (18:19). The whole story answers that question."
    },
    tip: {
      zh: "「倚靠」這個詞在 18 章反覆出現。",
      en: "“Trust” echoes again and again in chapter 18."
    },
    related: ["hezekiah", "deliverance_of_jerusalem"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "deliverance_of_jerusalem", book: "2kings", no: 16, kind: "heavenly", type: "heaven", rarity: 4,
    zh: "耶路撒冷得救", en: "Jerusalem Delivered",
    tag: { zh: "必保護拯救這城", en: "I Will Defend This City" },
    role: { zh: "一夜之間亞述大軍受挫（19 章）", en: "The Assyrian army is struck in one night (ch. 19)" },
    ch: [19],
    passages: ["19:20-37"],
    moves: [
      { zh: "為大衛的緣故", en: "For David’s Sake", ref: "19:34",
        dzh: "我為自己的緣故，又為我僕人大衛的緣故，必保護拯救這城。",
        den: "I will defend this city to save it, for my own sake, and for my servant David’s sake." },
      { zh: "一夜之間", en: "In One Night", ref: "19:35",
        dzh: "當夜，耶和華的使者出去，在亞述營中殺了十八萬五千人。",
        den: "That night, Yahweh’s angel went out, and struck one hundred eighty-five thousand in the camp of the Assyrians." }
    ],
    traits: [
      { k: "strength", zh: "神聽了禱告，藉以賽亞回應（19:20）", en: "God hears the prayer and answers through Isaiah (19:20)" },
      { k: "identity", zh: "錫安的「處女」嗤笑傲慢的亞述王（19:21）", en: "Virgin Zion laughs at the proud king (19:21)" }
    ],
    lesson: {
      zh: "以賽亞傳來耶和華的回話：亞述辱罵的是「以色列的聖者」（19:22）。亞述以為靠自己毀滅列國，其實神早已定下（19:25）。神應許他「必不得來到這城」，從哪條路來就從哪條路回去（19:32-33）。當夜耶和華的使者擊殺亞述營中十八萬五千人，西拿基立拔營回尼尼微，後來在神廟中被兒子所殺（19:35-37）。亞述自己的銘文說把希西家困在城中「像籠中之鳥」，卻沒有說攻陷耶路撒冷；至於軍隊如何受挫、數字如何理解，學者看法不一。",
      en: "Isaiah brings Yahweh’s answer: the one Assyria has defied is “the Holy One of Israel” (19:22). Assyria thinks it destroyed nations by its own strength, but God had planned it long ago (19:25). God promises that the king shall not come to this city, and will return by the way he came (19:32–33). That night Yahweh’s angel strikes 185,000 in the Assyrian camp; Sennacherib breaks camp, returns to Nineveh, and is later killed by his sons in his god’s temple (19:35–37). Assyria’s own inscriptions say he shut Hezekiah up “like a bird in a cage,” but make no claim to have taken Jerusalem. Scholars differ on how the army was struck and how to read the number."
    },
    quote: { ref: "19:34",
      zh: "必保護拯救這城",
      en: "I will defend this city to save it" },
    keyVerses: ["19:20", "19:22", "19:25", "19:32", "19:34", "19:35", "19:36", "19:37"],
    intro: {
      zh: "「我……必保護拯救這城。」（19:34）王的禱告與先知的話相接，危城得存。",
      en: "“I will defend this city to save it” (19:34). The king’s prayer meets the prophet’s word, and the city stands."
    },
    tip: {
      zh: "這事發生在公元前 701 年左右。",
      en: "These events date to around 701 BC."
    },
    related: ["hezekiah", "rabshakeh"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "manasseh_king_of_judah", book: "2kings", no: 17, kind: "person", type: "scheme", rarity: 2,
    zh: "瑪拿西王", en: "King Manasseh",
    tag: { zh: "流無辜人的血", en: "Innocent Blood" },
    role: { zh: "作王五十五年、大行惡事的猶大王（21 章）", en: "Judah’s king who reigned 55 years in great evil (ch. 21)" },
    ch: [21, 23, 24],
    passages: ["21:1-18", "23:26", "24:3-4"],
    moves: [
      { zh: "重建邱壇", en: "The High Places Rebuilt", ref: "21:3",
        dzh: "重新建築他父希西家所毀壞的邱壇，又為巴力築壇",
        den: "he built again the high places which Hezekiah his father had destroyed; and he raised up altars for Baal" },
      { zh: "流無辜血", en: "Bloodshed", ref: "21:16",
        dzh: "又流許多無辜人的血，充滿了耶路撒冷",
        den: "Manasseh shed innocent blood very much, until he had filled Jerusalem from one end to another" }
    ],
    traits: [
      { k: "identity", zh: "希西家的兒子，十二歲登基（21:1）", en: "Hezekiah’s son, king at twelve (21:1)" },
      { k: "weakness", zh: "引誘百姓行惡，比被趕出的列國更甚（21:9）", en: "Leads the people into worse evil than the nations before them (21:9)" }
    ],
    lesson: {
      zh: "瑪拿西在位五十五年，是猶大最長的王朝。他重建父親拆除的邱壇，為巴力築壇，在聖殿院中拜天象，使兒子經火，行巫術，又流許多無辜人的血（21:3-6、16）。先知宣告耶路撒冷要像盤子一樣被擦淨倒扣（21:13）。列王紀把猶大滅亡的禍根歸到他身上（23:26；24:3-4）。歷代志下 33 章卻記他被擄到巴比倫後自卑悔改，神就聽了他；列王紀沒有記這一段。兩書著眼不同，讀者宜一併考慮。一代的敗壞，影響了後代。",
      en: "Manasseh reigns fifty-five years, the longest in Judah. He rebuilds the high places his father destroyed, raises altars to Baal, worships the host of heaven in the temple courts, passes his son through fire, practices sorcery and sheds much innocent blood (21:3–6, 16). The prophets declare that Jerusalem will be wiped like a dish and turned upside down (21:13). Kings lays the root of Judah’s fall on him (23:26; 24:3–4). 2 Chronicles 33, however, tells that in captivity in Babylon he humbled himself and God heard him; Kings does not record it. The two books look from different angles, and readers do well to weigh both. One generation’s corruption marked those that followed."
    },
    quote: { ref: "21:16",
      zh: "又流許多無辜人的血",
      en: "Manasseh shed innocent blood very much" },
    keyVerses: ["21:1", "21:2", "21:3", "21:9", "21:11", "21:13", "21:16", "23:26", "24:3"],
    intro: {
      zh: "「流許多無辜人的血。」（21:16）歷代志下 33 章另記他後來悔改。",
      en: "“Shed innocent blood very much” (21:16). 2 Chronicles 33 adds that he later repented."
    },
    tip: {
      zh: "父親敬虔，不保證兒子敬虔。",
      en: "A godly father does not guarantee a godly son."
    },
    related: ["hezekiah", "josiah_finds_the_book", "jerusalem_burned"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "josiah_finds_the_book", book: "2kings", no: 18, kind: "person", type: "wisdom", rarity: 5,
    zh: "約西亞與律法書", en: "Josiah and the Book",
    tag: { zh: "盡心、盡性、盡力", en: "With All His Heart" },
    role: { zh: "發現律法書後全面改革的王（22–23 章）", en: "The king who reforms after the book is found (chs. 22–23)" },
    ch: [21, 22, 23],
    names: ["約西亞"],
    moves: [
      { zh: "撕裂衣服", en: "He Tore His Clothes", ref: "22:11",
        dzh: "王聽見律法書上的話，便撕裂衣服",
        den: "When the king had heard the words of the book of the law, he tore his clothes." },
      { zh: "柱旁立約", en: "A Covenant by the Pillar", ref: "23:3",
        dzh: "王站在柱旁，在耶和華面前立約，要盡心盡性地順從耶和華",
        den: "The king stood by the pillar, and made a covenant before Yahweh, to walk after Yahweh" }
    ],
    traits: [
      { k: "strength", zh: "八歲登基，行事不偏左右（22:1-2）", en: "King at eight, turning neither right nor left (22:1–2)" },
      { k: "weakness", zh: "在米吉多迎擊埃及王而陣亡（23:29）", en: "Falls at Megiddo opposing Pharaoh Necoh (23:29)" }
    ],
    lesson: {
      zh: "約西亞第十八年修理聖殿，大祭司希勒家在殿裡「得了律法書」（22:8）。書記沙番讀給王聽，王撕裂衣服，派人求問耶和華（22:11-13）。王聚集眾民，親自念約書給他們聽，在柱旁立約（23:2-3）；清除偶像、拆毀邱壇和伯特利的壇，應驗了多年前神人的話（王上 13:2；王下 23:16），又守了前所未有的逾越節（23:21-23）。經文評價：「在約西亞以前沒有王像他」（23:25）。可是猶大的審判仍未撤回（23:26）。許多學者認為所得的書與申命記有關，看法不一。約西亞的死是沉重的一筆。",
      en: "In Josiah’s eighteenth year, during temple repairs, the high priest Hilkiah finds “the book of the law in Yahweh’s house” (22:8). The scribe Shaphan reads it to the king, who tears his clothes and sends to inquire of Yahweh (22:11–13). He gathers the people, reads the book of the covenant to them and makes a covenant by the pillar (23:2–3); he removes the idols, destroys the high places and the altar at Bethel, fulfilling a word spoken long before (1 Kgs 13:2; 2 Kgs 23:16), and keeps a Passover unlike any before (23:21–23). The verdict: “There was no king like him before him” (23:25). Still, the judgment on Judah is not withdrawn (23:26). Many scholars connect the book with Deuteronomy, though views differ. His death is a heavy blow."
    },
    quote: { ref: "23:25",
      zh: "盡心、盡性、盡力地歸向耶和華",
      en: "turned to Yahweh with all his heart" },
    keyVerses: ["22:2", "22:8", "22:11", "22:13", "23:2", "23:3", "23:21", "23:25", "23:29"],
    intro: {
      zh: "「我在耶和華殿裡得了律法書。」（22:8）聽見神的話，王先自己悔改，再帶領百姓。",
      en: "“I have found the book of the law” (22:8). Hearing God’s word, the king first humbles himself, then leads the people."
    },
    tip: {
      zh: "「盡心、盡性、盡力」呼應申命記 6:5。",
      en: "“Heart, soul, might” echoes Deuteronomy 6:5."
    },
    related: ["huldah", "manasseh_king_of_judah", "jerusalem_burned"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "huldah", book: "2kings", no: 19, kind: "person", type: "wisdom", rarity: 3,
    zh: "女先知戶勒大", en: "Huldah",
    tag: { zh: "耶和華如此說", en: "Thus Says Yahweh" },
    role: { zh: "為王解答律法書的女先知（22:14–20）", en: "The prophet who answers the king about the book (22:14–20)" },
    ch: [22],
    names: ["戶勒大"],
    moves: [
      { zh: "直言審判", en: "Words of Judgment", ref: "22:16",
        dzh: "我必照著猶大王所讀那書上的一切話，降禍與這地和其上的居民。",
        den: "Behold, I will bring evil on this place, and on its inhabitants, even all the words of the book" },
      { zh: "向王施恩", en: "Mercy for a Tender Heart", ref: "22:19",
        dzh: "你便心裡敬服，在我面前自卑，撕裂衣服，向我哭泣，因此我應允了你。",
        den: "because your heart was tender, and you humbled yourself before Yahweh" }
    ],
    traits: [
      { k: "strength", zh: "不因對方是王而改變信息（22:15-16）", en: "Does not soften the message for a king (22:15–16)" },
      { k: "identity", zh: "掌管禮服的沙龍之妻，住在耶路撒冷第二區（22:14）", en: "Wife of Shallum, keeper of the wardrobe, in Jerusalem’s second quarter (22:14)" }
    ],
    lesson: {
      zh: "王差祭司希勒家和幾位大臣去求問耶和華，他們找的是女先知戶勒大（22:14）。同時代還有耶利米和西番雅，卻由她作答，聖經沒有解釋原因。她的回話分兩部分：對這地，書上的禍患必臨到，因為百姓離棄耶和華、向別神燒香（22:16-17）；對王本人，因他心裡敬服、自卑流淚，神應允他，他必平安歸到列祖，不致親眼看見災禍（22:18-20）。她誠實指出審判，也傳達憐憫。王得了回話，沒有放棄，反而立即召眾人立約改革（23 章）。神的話藉一位女子清楚臨到一國。",
      en: "The king sends the priest Hilkiah and officials to inquire of Yahweh, and they go to the prophet Huldah (22:14). Jeremiah and Zephaniah were contemporaries, yet she is the one who answers, and the text gives no reason. Her reply has two parts: on the land, the disasters in the book will come because the people forsook Yahweh and burned incense to other gods (22:16–17); to the king, because his heart was tender and he humbled himself and wept, God has heard: he will be gathered to his fathers in peace and will not see the evil (22:18–20). She speaks judgment plainly and mercy too. Far from giving up, the king at once gathers the people for covenant and reform (ch. 23). God’s word comes clearly to a nation through a woman."
    },
    quote: { ref: "22:19",
      zh: "你便心裡敬服，在我面前自卑",
      en: "your heart was tender, and you humbled yourself before Yahweh" },
    keyVerses: ["22:14", "22:15", "22:16", "22:17", "22:18", "22:19", "22:20"],
    intro: {
      zh: "「你們可以回覆那差遣你們來見我的人。」（22:15）舊約中的女先知不多：米利暗、底波拉、戶勒大等。",
      en: "“Tell the man who sent you to me” (22:15). Few women are called prophets in the Old Testament: Miriam, Deborah, Huldah among them."
    },
    tip: {
      zh: "她的丈夫沙龍掌管王室或聖殿的禮服。",
      en: "Her husband Shallum kept the royal or temple wardrobe."
    },
    related: ["josiah_finds_the_book"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "jerusalem_burned", book: "2kings", no: 20, kind: "other", type: "power", rarity: 4,
    zh: "耶路撒冷陷落", en: "Jerusalem Falls",
    tag: { zh: "聖殿被焚", en: "The Temple Burned" },
    role: { zh: "巴比倫攻陷聖城，百姓被擄（24–25 章）", en: "Babylon takes the city and deports the people (chs. 24–25)" },
    ch: [24, 25],
    passages: ["24:10-17", "25:1-21"],
    moves: [
      { zh: "焚燒聖殿", en: "The House Burned", ref: "25:9",
        dzh: "用火焚燒耶和華的殿和王宮，又焚燒耶路撒冷的房屋",
        den: "He burned Yahweh’s house, the king’s house, and all the houses of Jerusalem" },
      { zh: "拆毀城牆", en: "The Walls Broken", ref: "25:10",
        dzh: "迦勒底的全軍就拆毀耶路撒冷四圍的城牆。",
        den: "All the army of the Chaldeans… broke down the walls around Jerusalem." }
    ],
    traits: [
      { k: "identity", zh: "公元前 586 年左右，聖殿被毀", en: "Around 586 BC the temple is destroyed" },
      { k: "weakness", zh: "西底家背叛巴比倫王（24:20；25:1）", en: "Zedekiah rebels against Babylon (24:20; 25:1)" }
    ],
    lesson: {
      zh: "尼布甲尼撒圍困耶路撒冷，先擄走約雅斤王、首領和匠人（24:10-16），立西底家作王。西底家背叛，城被圍兩年，饑荒嚴重，城破後王在耶利哥平原被追上，眼看兒子被殺，又被剜去眼睛帶到巴比倫（25:1-7）。護衛長焚燒聖殿與王宮，拆毀城牆，搬走銅柱和銅海（25:8-17）。「猶大人被擄去離開本地。」（25:21）所羅門的聖殿就此毀滅。耶利米書與哀歌從內部寫出這份悲痛（耶 52 章）。被擄卻不是故事的終結：神仍與子民同在，先知說有歸回的盼望。",
      en: "Nebuchadnezzar besieges Jerusalem, first carrying off King Jehoiachin, the officials and craftsmen (24:10–16), and sets up Zedekiah. Zedekiah rebels; the city is besieged for two years with severe famine, and after the breach he is caught on the plains of Jericho, sees his sons killed, is blinded and taken to Babylon (25:1–7). The captain of the guard burns the temple and palace, breaks down the walls and carries off the bronze pillars and sea (25:8–17). “So Judah was carried away captive out of his land” (25:21). Solomon’s temple is gone. Jeremiah and Lamentations voice the grief from inside (Jer 52). Yet exile is not the end of the story: God is still with his people, and the prophets speak of return."
    },
    quote: { ref: "25:21",
      zh: "猶大人被擄去離開本地",
      en: "So Judah was carried away captive out of his land." },
    keyVerses: ["24:10", "24:14", "24:20", "25:1", "25:4", "25:7", "25:9", "25:10", "25:21"],
    intro: {
      zh: "「用火焚燒耶和華的殿。」（25:9）這是舊約歷史的重大轉折。",
      en: "“He burned Yahweh’s house” (25:9): a great turning point of Old Testament history."
    },
    tip: {
      zh: "耶利米書 52 章有相近的記述。",
      en: "Jeremiah 52 gives a closely similar account."
    },
    related: ["jehoiachin_lifted_up", "manasseh_king_of_judah", "fall_of_samaria"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "jehoiachin_lifted_up", book: "2kings", no: 21, kind: "other", type: "love", rarity: 3,
    zh: "約雅斤蒙恩", en: "Jehoiachin Lifted Up",
    tag: { zh: "提他出監", en: "Lifted From Prison" },
    role: { zh: "全卷最後的一線光（25:27–30）", en: "The book’s last gleam of light (25:27–30)" },
    ch: [25],
    passages: ["25:27-30"],
    moves: [
      { zh: "提他出監", en: "Out of Prison", ref: "25:27",
        dzh: "使猶大王約雅斤抬頭，提他出監",
        den: "Evilmerodach king of Babylon… lifted up the head of Jehoiachin king of Judah out of prison" },
      { zh: "日日賜糧", en: "A Daily Portion", ref: "25:30",
        dzh: "王賜他所需用的食物，日日賜他一分，終身都是這樣。",
        den: "there was a continual allowance given him from the king, every day a portion, all the days of his life." }
    ],
    traits: [
      { k: "identity", zh: "大衛的後裔，被擄三十七年（25:27）", en: "A son of David, thirty-seven years in exile (25:27)" },
      { k: "strength", zh: "脫下囚服，在王面前吃飯（25:29）", en: "Changes his prison clothes and eats before the king (25:29)" }
    ],
    lesson: {
      zh: "全卷書在耶路撒冷被毀之後，沒有就此結束。被擄第三十七年，巴比倫新王以未‧米羅達把約雅斤從監裡提出來，對他說恩言，使他的位高過其他被擄的王，脫去囚服，終身在王面前吃飯（25:27-30）。這不是復國，王仍在異鄉，但大衛的血脈沒有斷絕。新約中約雅斤（耶哥尼雅）出現在耶穌的家譜裡（太 1:11-12）。巴比倫出土的配給記錄提到猶大王約雅斤領取糧油。在最深的黑暗之後，列王紀以一點盼望收筆。",
      en: "The book does not end with Jerusalem in ruins. In the thirty-seventh year of exile the new Babylonian king, Evilmerodach, lifts Jehoiachin out of prison, speaks kindly to him, sets his seat above the other captive kings, changes his prison garments and feeds him at his table all his life (25:27–30). This is no restoration, for he is still in a foreign land, but David’s line has not been cut off. In the New Testament Jehoiachin (Jechoniah) appears in Jesus’ genealogy (Matt 1:11–12). Babylonian ration tablets mention oil issued to Jehoiachin king of Judah. After the deepest darkness Kings closes with a small hope."
    },
    quote: { ref: "25:28",
      zh: "又對他說恩言",
      en: "and he spoke kindly to him" },
    keyVerses: ["25:27", "25:28", "25:29", "25:30"],
    intro: {
      zh: "「對他說恩言。」（25:28）最後一幕沒有凱旋，只有一頓飯和一套新衣，卻仍是恩典。",
      en: "“He spoke kindly to him” (25:28). The last scene is no triumph, only a meal and new clothes, yet still grace."
    },
    tip: {
      zh: "以色列的故事沒有停在滅亡。",
      en: "Israel’s story does not stop at ruin."
    },
    related: ["jerusalem_burned", "josiah_finds_the_book"]
  }
);
