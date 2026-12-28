// 聖經人物卡 · 列王紀上 (1 Kings) — book info + cards.
// Verse text comes from data/1kings.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/1kings.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (2 Sam 7; 2 Chr 1–9, 10–12; Ps 72, 127; Prov 1:1; Song 1:1; Matt 6:29, 12:42; Luke 4:25–26, 11:31; Rom 11:2–4;
// Jas 5:17–18; Rev 2:20) appear in prose only.
// Flagged rather than decided: "480 years" from exodus to temple (6:1) and the date of the exodus; Solomon's wisdom and his many
// wives (3; 11), "peace" and forced labor (5:13; 9:15); the man of God from Judah and the old prophet's lie (13); the
// killing of the prophets of Baal at the Kishon (18:40); Elijah's flight and the "still small voice" (19:12), sometimes also
// translated "a sound of sheer silence"; Jezebel's use of the king's seal and a false trial (21:8–13); the lying spirit and the
// heavenly council (22:19–23); and the chronology of the kings of Israel and Judah.

window.BOOKS.push({
  id: "1kings",
  zh: "列王紀上", en: "1 Kings", abbr: { zh: "王上", en: "1Ki" },
  chapters: 22,
  order: 11, section: { zh: "歷史書", en: "History" },
  fan: ["fire_on_mount_carmel", "solomons_wisdom", "elijah_the_tishbite"],
  summary: {
    zh: "列王紀上從大衛臨終、所羅門登基開始，到北國亞哈王之死。前半（1–11 章）是所羅門：他求智慧，神賜他「聰明智慧」，他斷了兩個婦人爭孩子的案（3 章）；他建造聖殿，獻殿禱告（5–8 章）；示巴女王來訪（10 章）；但他寵愛許多外邦女子，晚年心偏離耶和華（11 章）。後半（12–22 章）是國家分裂：羅波安拒絕老年人的主意，十個支派離開，耶羅波安在伯特利與但設立金牛犢（12 章）。此後是一連串的王，直到亞哈與耶洗別。先知以利亞出現：他說不下雨、被烏鴉供養、使撒勒法寡婦的兒子復活、在迦密山與巴力的先知對質（17–18 章）、在何烈山聽見微小的聲音（19 章）、為拿伯的葡萄園責備亞哈（21 章）。書中的王多被評價為「行耶和華眼中看為惡的事」，唯一的標準，是他們是否忠於耶和華的約。",
    en: "1 Kings begins with David dying and Solomon enthroned and ends with the death of Ahab of the northern kingdom. The first half (chs. 1–11) is Solomon: he asks for wisdom and God gives him “a wise and understanding heart,” he judges the case of two women and a baby (ch. 3); he builds the temple and prays at its dedication (chs. 5–8); the queen of Sheba visits (ch. 10); but he loves many foreign women and in old age his heart turns from Yahweh (ch. 11). The second half (chs. 12–22) is the divided kingdom: Rehoboam rejects the elders’ advice, ten tribes leave, and Jeroboam sets up golden calves at Bethel and Dan (ch. 12). A line of kings follows until Ahab and Jezebel. Elijah appears: he proclaims drought, is fed by ravens, raises the Zarephath widow’s son, confronts the prophets of Baal on Carmel (chs. 17–18), hears a still small voice at Horeb (ch. 19), and rebukes Ahab over Naboth’s vineyard (ch. 21). The kings are mostly judged as doing “evil in Yahweh’s sight”: the one standard is faithfulness to the covenant."
  },
  outline: [
    { zh: "亞多尼雅自立；所羅門登基", en: "Adonijah’s bid; Solomon anointed" },
    { zh: "大衛的遺言；所羅門鞏固王位", en: "David’s charge; Solomon secures the throne" },
    { zh: "所羅門求智慧；兩個婦人", en: "Solomon asks for wisdom; the two women" },
    { zh: "所羅門的臣僚與智慧", en: "Solomon’s officials and wisdom" },
    { zh: "與希蘭立約，預備建殿", en: "Treaty with Hiram; preparing the temple" },
    { zh: "建造聖殿", en: "Building the temple" },
    { zh: "宮殿與殿中的器具", en: "The palace and the temple’s furnishings" },
    { zh: "獻殿與所羅門的禱告", en: "Dedication and Solomon’s prayer" },
    { zh: "耶和華再次顯現；所羅門的事業", en: "Yahweh appears again; Solomon’s works" },
    { zh: "示巴女王來訪", en: "The queen of Sheba’s visit" },
    { zh: "所羅門的外邦妃嬪；敵人興起", en: "Solomon’s foreign wives; adversaries arise" },
    { zh: "國分裂；金牛犢", en: "The kingdom splits; the golden calves" },
    { zh: "猶大來的神人與老先知", en: "The man of God from Judah and the old prophet" },
    { zh: "耶羅波安家被審判；羅波安", en: "Judgment on Jeroboam’s house; Rehoboam" },
    { zh: "亞比央、亞撒與拿答", en: "Abijam, Asa and Nadab" },
    { zh: "巴沙到暗利；亞哈作王", en: "Baasha to Omri; Ahab becomes king" },
    { zh: "以利亞宣告旱災；撒勒法的寡婦", en: "Elijah announces the drought; the Zarephath widow" },
    { zh: "迦密山", en: "Mount Carmel" },
    { zh: "以利亞在何烈山；蒙召的以利沙", en: "Elijah at Horeb; Elisha called" },
    { zh: "亞蘭王便哈達的戰事", en: "War with Ben-Hadad of Aram" },
    { zh: "拿伯的葡萄園", en: "Naboth’s vineyard" },
    { zh: "米該雅與亞哈之死", en: "Micaiah and Ahab’s death" }
  ],
  notes: {
    zh: "小提示：列王紀上下原是一卷書，後來由編者用「行耶和華眼中看為正／為惡的事」評價每一位王，並指出「邱壇」是否被廢。6:1 的「四百八十年」與出埃及的年代有關，學者有不同的計算。所羅門的智慧也伴隨強制勞役與眾多妃嬪（5:13；11:1-3）；13 章的神人與老先知、18:40 迦密山殺巴力先知、22:19-23 天上的會議，都是難讀的經文。19:12 的「微小的聲音」也可譯為「寂靜的聲音」。列王的年代，兩國交錯，學者作了許多研究。讀時要分辨「記載」與「認可」。",
    en: "Good to know: 1 and 2 Kings were originally one book, in which the editor judges each king by “did that which was right / evil in Yahweh’s eyes” and notes whether the high places were removed. The “480 years” of 6:1 is tied to the date of the exodus and scholars calculate it differently. Solomon’s wisdom comes with forced labor and many wives (5:13; 11:1–3); the man of God and the old prophet (ch. 13), the killing of Baal’s prophets at Carmel (18:40) and the heavenly council of 22:19–23 are hard texts. The “still small voice” of 19:12 can also be rendered “a sound of sheer silence.” The chronology of the two kingdoms is intricate and much studied. Distinguish “recorded” from “approved.”"
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "adonijah_and_the_succession", book: "1kings", no: 1, kind: "person", type: "scheme", rarity: 2,
    zh: "亞多尼雅", en: "Adonijah",
    tag: { zh: "我必作王", en: "I Will Be King" },
    role: { zh: "大衛的兒子，自立為王未成（1–2 章）", en: "David’s son whose bid for the throne failed (chs. 1–2)" },
    ch: [1, 2],
    names: ["亞多尼雅"],
    moves: [
      { zh: "自尊", en: "He Exalted Himself", ref: "1:5",
        dzh: "哈及的兒子亞多尼雅自尊，說：「我必作王」，就為自己預備車輛、馬兵。",
        den: "Adonijah the son of Haggith exalted himself, saying, “I will be king.” Then he prepared him chariots and horsemen, and fifty men to run before him." },
      { zh: "所羅門登基", en: "Solomon Anointed", ref: "1:39",
        dzh: "祭司撒督就從帳幕中取了盛膏油的角來，用膏膏所羅門。",
        den: "Zadok the priest took the horn of oil from the Tent, and anointed Solomon. They blew the trumpet; and all the people said, “Long live king Solomon!”" }
    ],
    traits: [
      { k: "weakness", zh: "自己稱王，沒有等神的選擇（1:5）", en: "Made himself king instead of waiting for God’s choice (1:5)" },
      { k: "identity", zh: "大衛晚年的長子，因父親從未責備他（1:6）", en: "David’s eldest living son, never rebuked by his father (1:6)" }
    ],
    lesson: {
      zh: "大衛年老，被子被蓋也不覺暖（1:1）。他的兒子亞多尼雅「自尊，說：我必作王」，並得到約押與祭司亞比亞他的支持（1:5-7）。但先知拿單與拔示巴去見大衛，提醒他曾起誓：所羅門必接續他作王（1:11-30）。大衛吩咐立刻膏所羅門：撒督祭司在基訓用膏油膏他，「人就吹角，眾民都說：願所羅門王萬歲」（1:39）。亞多尼雅聽見，怕了，抓住祭壇的角，所羅門先赦免他（1:50-53）。後來亞多尼雅求娶大衛的侍妾亞比煞，被所羅門視為奪位的企圖，使比拿雅殺了他（2:13-25）。這一段顯示王位的承接，不是靠野心，而是靠神與大衛立的約（撒下 7 章）。",
      en: "David is old, and covers don’t keep him warm (1:1). His son Adonijah “exalted himself, saying, ‘I will be king,’” and wins the support of Joab and the priest Abiathar (1:5–7). But the prophet Nathan and Bathsheba go to David and remind him he swore Solomon would reign after him (1:11–30). David orders Solomon anointed at once: the priest Zadok anoints him at Gihon with oil, “They blew the trumpet; and all the people said, ‘Long live king Solomon!’” (1:39). Adonijah, afraid, clings to the horns of the altar, and Solomon first spares him (1:50–53). Later Adonijah asks for David’s concubine Abishag, which Solomon sees as a new bid for the throne, and has Benaiah kill him (2:13–25). The passage shows that succession is not by ambition but by God’s covenant with David (2 Sam 7)."
    },
    quote: { ref: "1:5",
      zh: "哈及的兒子亞多尼雅自尊",
      en: "Adonijah the son of Haggith exalted himself" },
    keyVerses: ["1:1", "1:5", "1:6", "1:11", "1:30", "1:39", "1:50", "2:12", "2:25"],
    intro: {
      zh: "「我必作王。」（1:5）1:6 提到大衛從來沒有責備過亞多尼雅，與押沙龍的故事類似。王位繼承的故事（撒下 9–20 與王上 1–2）常被學者視為一段連續的「宮廷故事」。",
      en: "“I will be king” (1:5). 1:6 notes David never rebuked Adonijah, as with Absalom. The succession narrative (2 Sam 9–20 and 1 Kgs 1–2) is often seen by scholars as one continuous “court story.”"
    },
    tip: {
      zh: "王位繼承的故事（撒下 9–20 與王上 1–2）被學者視為一段連續的「宮廷故事」。",
      en: "The succession narrative (2 Sam 9–20 and 1 Kgs 1–2) is seen by scholars as one continuous “court story.”"
    },
    related: ["solomons_wisdom", "the_temple_built", "solomons_fall", "rehoboam_and_the_division"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "solomons_wisdom", book: "1kings", no: 2, kind: "person", type: "wisdom", rarity: 5,
    zh: "所羅門的智慧", en: "Solomon’s Wisdom",
    tag: { zh: "賜我一個聰明的心", en: "An Understanding Heart" },
    role: { zh: "在基遍求智慧，並斷兩個婦人的案（3 章）", en: "Asking for wisdom at Gibeon and judging the two women (ch. 3)" },
    ch: [3, 4],
    passages: ["3:1-28", "4:29-34"],
    moves: [
      { zh: "求智慧", en: "An Understanding Heart", ref: "3:9",
        dzh: "所以求你賜我智慧，可以判斷你的民，能辨別是非。",
        den: "Give your servant therefore an understanding heart to judge your people, that I may discern between good and evil" },
      { zh: "所羅門的判決", en: "The Judgment", ref: "3:26",
        dzh: "求我主將活孩子給那婦人吧，萬不可殺他！",
        den: "Oh, my lord, give her the living child, and in no way kill him!" }
    ],
    traits: [
      { k: "strength", zh: "不求長壽、財富或仇敵的命，而求辨別是非的心（3:11）", en: "Asked not for long life, riches or enemies’ lives but for discernment (3:11)" },
      { k: "weakness", zh: "他的智慧伴隨強制勞役與他對外邦妃嬪的依賴（5:13；11:1）", en: "His wisdom came with forced labor and reliance on foreign alliances (5:13; 11:1)" }
    ],
    lesson: {
      zh: "所羅門在基遍獻祭，夜間夢中，神對他說：「你願我賜你甚麼？你可以求。」（3:5）他說：「你僕人…是個小孩子，不知道如何出入。」（3:7）他求的是：「求你賜我智慧，可以判斷你的民，能辨別是非。」（3:9）神喜悅他沒有求長壽、財富或仇敵的命，就賜他「聰明智慧，甚至在你以前沒有像你的，在你以後也沒有像你的」（3:12），又賜他所沒有求的富足與尊榮。接著是著名的案例：兩個妓女爭一個活孩子。所羅門說：「拿刀來，把活孩子劈成兩半」；真母親心裡急痛，說：「求我主將活孩子給那婦人吧，萬不可殺他！」所羅門就知道她是母親（3:24-27）。「以色列眾人聽見…就都敬畏他；因為見他心裡有神的智慧」（3:28）。第 4 章說他作箴言三千句，詩歌一千零五首（4:32）。",
      en: "At Gibeon, where Solomon has offered sacrifices, God says to him in a dream, “Ask for what I should give you” (3:5). He says, “I am but a little child; I don’t know how to go out or come in” (3:7), and asks, “Give your servant therefore an understanding heart to judge your people, that I may discern between good and evil” (3:9). God is pleased that he did not ask for long life, riches or his enemies’ lives, and gives him “a wise and understanding heart; so that there has been no one like you before you, and after you none will arise like you” (3:12), and what he did not ask: riches and honor. Then the famous case: two prostitutes dispute over a living child. Solomon says, “Fetch me a sword… Divide the living child in two”; the true mother, her heart yearning over her son, says, “Oh, my lord, give her the living child, and in no way kill him!” and Solomon knows she is the mother (3:24–27). “All Israel heard… and they feared the king; for they saw that the wisdom of God was in him” (3:28). Chapter 4 says he spoke three thousand proverbs and his songs numbered 1,005 (4:32)."
    },
    quote: { ref: "3:9",
      zh: "所以求你賜我智慧，可以判斷你的民，能辨別是非",
      en: "Give your servant therefore an understanding heart to judge your people" },
    keyVerses: ["3:5", "3:7", "3:9", "3:11", "3:12", "3:16", "3:26", "3:28", "4:29", "4:32"],
    intro: {
      zh: "「求你賜我智慧。」（3:9）希伯來文「智慧的心」直譯是「能聽的心」（lev shomea）。所羅門被傳統認為是箴言、雅歌，以及傳道書的作者或來源（箴 1:1；歌 1:1；傳 1:1）；現代學者對作者有不同看法。",
      en: "“Give your servant… an understanding heart” (3:9). The Hebrew “understanding heart” is literally “a hearing heart” (lev shomea). Solomon is traditionally credited as author or source of Proverbs, Song of Songs and Ecclesiastes (Prov 1:1; Song 1:1; Eccl 1:1); modern scholars differ on authorship."
    },
    tip: {
      zh: "「聰明的心」原文直譯是「能聽的心」；所羅門與箴言、雅歌、傳道書的關係，學者有不同看法。",
      en: "“Understanding heart” is literally “a hearing heart”; scholars differ on Solomon’s relation to Proverbs, Song and Ecclesiastes."
    },
    related: ["the_temple_built", "queen_of_sheba_visits", "solomons_fall", "adonijah_and_the_succession"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "the_temple_built", book: "1kings", no: 3, kind: "other", type: "harvest", rarity: 4,
    zh: "所羅門建殿", en: "The Temple Built",
    tag: { zh: "為耶和華的名建殿", en: "A House for Yahweh’s Name" },
    role: { zh: "聖殿的建造（5–7 章）", en: "The building of the temple (chs. 5–7)" },
    ch: [5, 6, 7],
    passages: ["5:1-18", "6:1-38", "7:13-51"],
    moves: [
      { zh: "定意建殿", en: "I Intend to Build", ref: "5:5",
        dzh: "我定意要為耶和華─我神的名建殿，是照耶和華應許我父親大衛的話說。",
        den: "I intend to build a house for the name of Yahweh my God, as Yahweh spoke to David my father" },
      { zh: "榮光充滿", en: "Glory Filled the House", ref: "8:11",
        dzh: "甚至祭司不能站立供職，因為耶和華的榮光充滿了殿。",
        den: "so that the priests could not stand to minister by reason of the cloud; for Yahweh’s glory filled Yahweh’s house." }
    ],
    traits: [
      { k: "strength", zh: "與希蘭立約，取黎巴嫩的香柏木，七年完工（5:12；6:38）", en: "Treaty with Hiram for Lebanon cedar; finished in seven years (5:12; 6:38)" },
      { k: "weakness", zh: "強徵以色列人作工，埋下日後的不滿（5:13；12:4）", en: "Conscripted Israelites for labor, sowing later resentment (5:13; 12:4)" }
    ],
    lesson: {
      zh: "「以色列人出埃及地後四百八十年，所羅門作以色列王第四年…開工建造耶和華的殿」（6:1）。所羅門與推羅王希蘭立約，取黎巴嫩的香柏木，又從以色列中徵召工人（5:13-18）。殿的設計與會幕相似，但規模更大：長六十肘，寬二十肘，高三十肘（6:2）；內壁貼上香柏木，包金，雕刻基路伯、棕樹與花；至聖所放約櫃。七年才完工（6:38）。結構之外，經文提醒：「你若遵行我的律例…我就必與你同在」（6:12）。殿成之後，「耶和華的榮光充滿了殿」（8:11）。聖殿是神與百姓相會的地方，但神不被它所限制（8:27）。「四百八十年」與出埃及的年代，學者有不同的計算；建殿者希蘭的銅匠（7:13-14）也是外族人。",
      en: "“In the four hundred and eightieth year after the children of Israel had come out of the land of Egypt, in the fourth year of Solomon’s reign over Israel… he began to build Yahweh’s house” (6:1). Solomon makes a treaty with Hiram of Tyre for Lebanon cedar and conscripts workers from Israel (5:13–18). The design echoes the tent but larger: sixty cubits long, twenty wide, thirty high (6:2); the interior lined with cedar and overlaid with gold, carved with cherubim, palm trees and flowers; the ark in the most holy place. It takes seven years (6:38). Beyond the building, the text adds: “if you will walk in my statutes… I will be with you” (6:12). When it is done “Yahweh’s glory filled Yahweh’s house” (8:11). The temple is where God and his people meet, but God is not contained by it (8:27). The “480 years” and the date of the exodus are calculated differently; the bronze craftsman Hiram (7:13–14) was also a foreigner."
    },
    quote: { ref: "5:5",
      zh: "我定意要為耶和華─我神的名建殿",
      en: "I intend to build a house for the name of Yahweh my God" },
    keyVerses: ["5:5", "5:12", "5:13", "6:1", "6:2", "6:12", "6:19", "6:38", "7:13", "8:11"],
    intro: {
      zh: "「為耶和華的名建殿。」（5:5）聖殿是「名」的居所，不是神的完全居所（8:27）。「四百八十年」（6:1）常被用來估計出埃及的年代（約主前 1446 年）；也有學者視為象徵的數字（12 代 × 40 年）。",
      en: "“A house for the name of Yahweh” (5:5). The temple is the dwelling of God’s “name,” not his full dwelling (8:27). The “480 years” (6:1) is often used to date the exodus (c. 1446 BC); others read it as a symbolic number (12 generations × 40 years)."
    },
    tip: {
      zh: "「四百八十年」常被用來推算出埃及的年代，也有學者視為象徵的數字（12 代 × 40 年）。",
      en: "The “480 years” is often used to date the exodus; some read it as symbolic (12 generations × 40 years)."
    },
    related: ["solomons_dedication_prayer", "solomons_wisdom", "queen_of_sheba_visits", "solomons_fall"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "solomons_dedication_prayer", book: "1kings", no: 4, kind: "other", type: "faith", rarity: 4,
    zh: "獻殿的禱告", en: "Solomon’s Dedication Prayer",
    tag: { zh: "神果真住在地上嗎？", en: "Will God Indeed Dwell on Earth?" },
    role: { zh: "聖殿的獻殿（8 章）", en: "The dedication of the temple (ch. 8)" },
    ch: [8, 9],
    passages: ["8:1-66", "9:1-9"],
    moves: [
      { zh: "天不足以容納你", en: "Heaven Can’t Contain You", ref: "8:27",
        dzh: "神果真住在地上嗎？天和天上的天尚且不足你居住的，何況我所建的這殿呢？",
        den: "But will God in very deed dwell on the earth? Behold, heaven and the heaven of heavens can’t contain you; how much less this house that I have built!" },
      { zh: "一句都沒有落空", en: "Not One Word Failed", ref: "8:56",
        dzh: "耶和華是應當稱頌的！他一切所應許的話，一句都沒有落空。",
        den: "There has not failed one word of all his good promise, which he promised by Moses his servant." }
    ],
    traits: [
      { k: "strength", zh: "他承認神比殿大，也為外邦人和被擄者的禱告祈求（8:27, 41-43, 46-50）", en: "He admits God is greater than the house and prays for foreigners and exiles too (8:27, 41–43, 46–50)" },
      { k: "identity", zh: "禱告的核心：「求你垂聽…並赦免」（8:30）", en: "The prayer’s refrain: “hear… and forgive” (8:30)" }
    ],
    lesson: {
      zh: "約櫃被抬進至聖所，雲充滿了殿（8:10-11）。所羅門面向會眾，說：「耶和華─以色列的神啊，天上地下沒有神可比你的！」（8:23）接著說出這篇獻殿禱告中最有名的話：「神果真住在地上嗎？看哪，天和天上的天尚且不足你居住的，何況我所建的這殿呢？」（8:27）他求神「垂聽」這個地方的禱告，並一再說：「求你在天上垂聽，並赦免」（8:30）。他為各種情況祈求：被冤枉的人、打敗仗、旱災、饑荒，甚至為「不屬你民以色列的外邦人」（8:41-43），也為被擄的人向這殿禱告（8:46-50）。最後他祝福會眾：「耶和華是應當稱頌的！…一句都沒有落空」（8:56）。耶和華第二次向他顯現，應許與警告（9:1-9）。",
      en: "The ark is carried into the most holy place and the cloud fills the house (8:10–11). Solomon faces the assembly: “Yahweh, the God of Israel, there is no God like you, in heaven above, or on earth beneath” (8:23). Then comes the best known line of the prayer: “But will God in very deed dwell on the earth? Behold, heaven and the heaven of heavens can’t contain you; how much less this house that I have built!” (8:27). He asks God to “listen” to prayer toward this place, and repeats, “hear in heaven… and forgive” (8:30). He prays for many situations: the wrongly accused, defeat, drought, famine, even for the foreigner who “is not of your people Israel” (8:41–43), and for those in exile who pray toward this house (8:46–50). Finally he blesses the assembly: “Blessed be Yahweh… There has not failed one word of all his good promise” (8:56). Yahweh appears to him a second time, with promise and warning (9:1–9)."
    },
    quote: { ref: "8:27",
      zh: "天和天上的天尚且不足你居住的，何況我所建的這殿呢",
      en: "heaven and the heaven of heavens can’t contain you" },
    keyVerses: ["8:10", "8:11", "8:22", "8:23", "8:27", "8:30", "8:41", "8:46", "8:56", "8:61", "9:3"],
    intro: {
      zh: "「神果真住在地上嗎？」（8:27）這篇禱告是申命記神學的重要表達（「名」住在這殿，不是神本身）。司提反在使徒行傳 7:48-50 引用這個思想，說至高者不住人手所造的殿。",
      en: "“Will God in very deed dwell on the earth?” (8:27). This prayer is a key expression of Deuteronomic theology (God’s “name” dwells here, not God himself). Stephen draws on this idea in Acts 7:48–50: the Most High does not live in houses made by hands."
    },
    tip: {
      zh: "「名」住在殿中（8:29）是申命記神學的表達；司提反在使徒行傳 7:48-50 回應這個思想。",
      en: "“My name shall be there” (8:29) is Deuteronomic theology; Stephen draws on it in Acts 7:48–50."
    },
    related: ["the_temple_built", "solomons_wisdom", "solomons_fall", "queen_of_sheba_visits"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "queen_of_sheba_visits", book: "1kings", no: 5, kind: "person", type: "wisdom", rarity: 4,
    zh: "示巴女王", en: "The Queen of Sheba",
    tag: { zh: "人所告訴我的還不到一半", en: "Not Even Half Was Told Me" },
    role: { zh: "遠道來看所羅門智慧的女王（10 章）", en: "The queen who traveled far to see Solomon’s wisdom (ch. 10)" },
    ch: [10],
    passages: ["10:1-13"],
    moves: [
      { zh: "我親眼見了", en: "My Eyes Have Seen", ref: "10:7",
        dzh: "我先不信那些話，及至我來親眼見了才知道人所告訴我的還不到一半。",
        den: "However I didn’t believe the words until I came and my eyes had seen it. Behold, not even half was told me!" },
      { zh: "稱頌耶和華", en: "Blessed Be Yahweh", ref: "10:9",
        dzh: "耶和華─你的神是應當稱頌的！他喜悅你，使你坐以色列的國位。",
        den: "Blessed is Yahweh your God, who delighted in you, to set you on the throne of Israel." }
    ],
    traits: [
      { k: "strength", zh: "親自查證，不憑傳聞；誠實地承認「不到一半」（10:7）", en: "Checked in person rather than trust rumor; honestly admits “not even half” (10:7)" },
      { k: "identity", zh: "外邦人讚美耶和華，為以色列的見證（10:9）", en: "A Gentile praising Yahweh, a witness to Israel (10:9)" }
    ],
    lesson: {
      zh: "示巴女王聽見所羅門「因耶和華之名所得的名聲」，就帶著駱駝、香料、寶石、許多金子，來用難解的話試問他（10:1-2）。「所羅門王將她所問的都答覆了，沒有一句不明白、不能答的」（10:3）。她看見所羅門的宮殿、筵席、臣僕、獻祭，「就詫異得神不守舍」（10:5）。她說：「我在本國裡所聽見論到你的事和你的智慧實在是真的！我先不信那些話，及至我來親眼見了才知道人所告訴我的還不到一半」（10:6-7）。她稱頌耶和華，因為他「永遠愛以色列，所以立你作王，使你秉公行義」（10:9）。她送上一百二十他連得金子與香料。耶穌曾說：「南方的女王要在審判的時候起來」，因為她從地極而來聽所羅門的智慧，「看哪，在這裡有一人比所羅門更大」（太 12:42）。",
      en: "The queen of Sheba hears of Solomon’s fame “concerning Yahweh’s name” and comes with camels, spices, gems and much gold to test him with hard questions (10:1–2). “Solomon answered all her questions. There was not anything hidden from the king which he didn’t tell her” (10:3). She sees his palace, his table, his servants and his offerings, “there was no more spirit in her” (10:5). She says, “It was a true report that I heard in my own land of your acts, and of your wisdom. However I didn’t believe the words until I came and my eyes had seen it. Behold, not even half was told me!” (10:6–7). She blesses Yahweh because “Yahweh loved Israel forever, therefore he made you king, to do justice and righteousness” (10:9). She gives him 120 talents of gold and spices. Jesus says, “The queen of the south will rise up in the judgment” for she came from the ends of the earth to hear Solomon’s wisdom, “behold, one greater than Solomon is here” (Matt 12:42)."
    },
    quote: { ref: "10:7",
      zh: "人所告訴我的還不到一半",
      en: "not even half was told me" },
    keyVerses: ["10:1", "10:3", "10:5", "10:6", "10:7", "10:9", "10:13"],
    intro: {
      zh: "「人所告訴我的還不到一半。」（10:7）示巴的位置，學者一般認為是今日的葉門（阿拉伯西南），也有人認為是非洲的衣索比亞；衣索比亞傳統有女王與所羅門生子的故事（不見於聖經）。",
      en: "“Not even half was told me” (10:7). Sheba is generally placed in what is now Yemen (southwest Arabia), though some say Ethiopia; Ethiopian tradition has a story of the queen bearing Solomon a son (not in the Bible)."
    },
    tip: {
      zh: "示巴一般認為在今日的葉門；衣索比亞傳統另有女王與所羅門生子的故事（不見於聖經）。",
      en: "Sheba is generally placed in present-day Yemen; Ethiopian tradition adds a story of a son by Solomon (not in the Bible)."
    },
    related: ["solomons_wisdom", "the_temple_built", "solomons_dedication_prayer", "solomons_fall"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "solomons_fall", book: "1kings", no: 6, kind: "other", type: "beast", rarity: 3,
    zh: "所羅門的偏離", en: "Solomon’s Fall",
    tag: { zh: "他的心偏離耶和華", en: "His Heart Turned Away" },
    role: { zh: "智慧的王晚年轉向別神（11 章）", en: "The wise king turns to other gods in old age (ch. 11)" },
    ch: [11],
    passages: ["11:1-13", "11:26-43"],
    moves: [
      { zh: "妃嬪誘惑", en: "His Wives Turned His Heart", ref: "11:4",
        dzh: "所羅門年老的時候，他的妃嬪誘惑他的心去隨從別神。",
        den: "When Solomon was old, his wives turned away his heart after other gods; and his heart was not perfect with Yahweh his God, as the heart of David his father was." },
      { zh: "國被撕裂", en: "The Kingdom Torn", ref: "11:11",
        dzh: "你既行了這事，不遵守我的約和律例，我必將你的國奪回，賜給你的臣子。",
        den: "Because this is done by you, and you have not kept my covenant and my statutes, which I have commanded you, I will surely tear the kingdom from you" }
    ],
    traits: [
      { k: "weakness", zh: "多妻、多馬、多金銀，違背申命記 17:16-17 的王的律例", en: "Many wives, horses and gold, against the law of the king (Deut 17:16–17)" },
      { k: "identity", zh: "「他的心不像他父親大衛」：最聰明的人最後也會迷失（11:4）", en: "“His heart was not perfect… as David’s”: the wisest can also lose his way (11:4)" }
    ],
    lesson: {
      zh: "「所羅門王在法老的女兒之外，又寵愛許多外邦女子」，他有七百個妃子，三百個嬪（11:1-3）。「所羅門年老的時候，他的妃嬪誘惑他的心去隨從別神」（11:4）：他為亞斯他錄、米勒公、基抹築邱壇。「耶和華向所羅門發怒，因為他的心偏離向他兩次顯現的耶和華」（11:9）。審判是：「我必將你的國奪回，賜給你的臣子」；為大衛的緣故，不在你活著的時候，而在你兒子的手裡，也仍留一個支派（11:11-13）。以東人哈達、利遜與尼八的兒子耶羅波安成為敵人；先知亞希雅撕了新衣成十二片，給耶羅波安十片（11:29-31）。所羅門在位四十年，死後羅波安繼位（11:42-43）。這是一個關於智慧本身無法代替忠心的警告。",
      en: "“Now king Solomon loved many foreign women, together with the daughter of Pharaoh,” and had seven hundred wives and three hundred concubines (11:1–3). “When Solomon was old, his wives turned away his heart after other gods” (11:4): he built high places for Ashtoreth, Milcom and Chemosh. “Yahweh was angry with Solomon, because his heart was turned away from Yahweh, the God of Israel, who had appeared to him twice” (11:9). The judgment: “I will surely tear the kingdom from you, and will give it to your servant”; for David’s sake not in his lifetime but from his son’s hand, and one tribe remains (11:11–13). Adversaries rise: Hadad the Edomite, Rezon, and Jeroboam son of Nebat; the prophet Ahijah tears a new garment in twelve pieces and gives Jeroboam ten (11:29–31). Solomon reigns forty years, and Rehoboam succeeds (11:42–43). A warning that wisdom alone cannot replace faithfulness."
    },
    quote: { ref: "11:4",
      zh: "他的妃嬪誘惑他的心去隨從別神",
      en: "his wives turned away his heart after other gods" },
    keyVerses: ["11:1", "11:3", "11:4", "11:9", "11:11", "11:13", "11:26", "11:31", "11:33", "11:43"],
    intro: {
      zh: "「他的妃嬪誘惑他的心。」（11:4）申命記 17:16-17 的王的律例，限制王「不可多有馬匹、妻妾、金銀」，所羅門違反了三項。傳道書（傳統上與所羅門相連）如何看他的晚年，有不同的讀法。",
      en: "“His wives turned away his heart” (11:4). The law of the king in Deuteronomy 17:16–17 limits horses, wives and gold; Solomon broke all three. How Ecclesiastes (traditionally linked with Solomon) reflects his later years is read differently."
    },
    tip: {
      zh: "所羅門違反了申命記 17:16-17 的三項限制；傳道書如何看他晚年，有不同讀法。",
      en: "Solomon broke all three limits of Deut 17:16–17; whether Ecclesiastes reflects his later years is read differently."
    },
    related: ["solomons_wisdom", "rehoboam_and_the_division", "jeroboam_and_the_golden_calves", "the_temple_built"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "rehoboam_and_the_division", book: "1kings", no: 7, kind: "other", type: "scheme", rarity: 3,
    zh: "國分裂", en: "The Kingdom Divided",
    tag: { zh: "我必使你們負更重的軛", en: "I Will Add to Your Yoke" },
    role: { zh: "羅波安拒絕老年人的主意（12:1-24）", en: "Rehoboam rejects the elders’ counsel (12:1–24)" },
    ch: [12],
    passages: ["12:1-24"],
    moves: [
      { zh: "老年人的主意", en: "The Elders’ Counsel", ref: "12:7",
        dzh: "現在王若服事這民如僕人，用好話回答他們，他們就永遠作王的僕人。",
        den: "If you will be a servant to this people today, and will serve them, and answer them with good words, then they will be your servants forever." },
      { zh: "我們與大衛有甚麼分兒？", en: "What Portion in David?", ref: "12:16",
        dzh: "我們與大衛有甚麼分兒呢？與耶西的兒子並沒有關涉。以色列人哪，各回各家去吧！",
        den: "What portion have we in David? We don’t have an inheritance in the son of Jesse." }
    ],
    traits: [
      { k: "weakness", zh: "放棄老年人的主意，聽從一起長大的少年人（12:8, 13-14）", en: "Abandoned the elders’ counsel and heeded the young men he grew up with (12:8, 13–14)" },
      { k: "identity", zh: "「這事乃出於耶和華」：分裂是對 11 章的審判（12:15, 24）", en: "“The thing was from Yahweh”: the split was judgment on chapter 11 (12:15, 24)" }
    ],
    lesson: {
      zh: "所羅門死後，羅波安到示劍，要受以色列人立他為王。百姓對他說：「你父親使我們負重軛，做苦工，現在求你使我們做的苦工、負的重軛輕鬆些，我們就事奉你」（12:4）。老年人說：「現在王若服事這民如僕人，用好話回答他們，他們就永遠作王的僕人」（12:7）。他卻不用老年人的主意，聽了與他一同長大的少年人，說：「我父親使你們負重軛，我必使你們負更重的軛！我父親用鞭子責打你們，我要用蠍子鞭責打你們！」（12:14）以色列人回答：「我們與大衛有甚麼分兒呢？…以色列人哪，各回各家去吧！」（12:16）十個支派離開，立耶羅波安為王；猶大與便雅憫仍歸羅波安。經文說：「這事乃出於耶和華」（12:15）；耶和華藉神人示瑪雅制止了羅波安的出兵（12:22-24）。",
      en: "After Solomon’s death Rehoboam goes to Shechem to be made king by Israel. The people say, “Your father made our yoke difficult. Now therefore make the hard service of your father, and his heavy yoke which he put on us, lighter, and we will serve you” (12:4). The old men advise, “If you will be a servant to this people today, and will serve them, and answer them with good words, then they will be your servants forever” (12:7). He abandons their counsel and follows the young men who grew up with him, telling the people, “My father made your yoke heavy, but I will add to your yoke. My father chastised you with whips, but I will chastise you with scorpions” (12:14). Israel answers, “What portion have we in David?… To your tents, Israel!” (12:16). Ten tribes leave and make Jeroboam king; Judah and Benjamin stay with Rehoboam. The text says “the thing was from Yahweh” (12:15), and Yahweh through Shemaiah the man of God stops Rehoboam’s planned campaign (12:22–24)."
    },
    quote: { ref: "12:7",
      zh: "現在王若服事這民如僕人，用好話回答他們",
      en: "If you will be a servant to this people today, and will serve them" },
    keyVerses: ["12:1", "12:4", "12:6", "12:7", "12:8", "12:10", "12:14", "12:15", "12:16", "12:20", "12:24"],
    intro: {
      zh: "「各回各家去吧！」（12:16）這句話同於示巴的叛亂（撒下 20:1），顯示南北之間的裂痕早已存在。「蠍子鞭」是帶刺的鞭子。分裂（約主前 931 年）之後，北國稱「以色列」，南國稱「猶大」。",
      en: "“To your tents, Israel!” (12:16). The same cry as Sheba’s revolt (2 Sam 20:1) shows the north–south fault line was old. A “scorpion” is a barbed whip. After the split (c. 931 BC) the north is called Israel and the south Judah."
    },
    tip: {
      zh: "「各回各家」同於撒下 20:1 示巴的叛亂；分裂後，北國稱以色列，南國稱猶大。",
      en: "“To your tents” echoes Sheba’s revolt in 2 Sam 20:1; after the split the north is Israel, the south Judah."
    },
    related: ["solomons_fall", "jeroboam_and_the_golden_calves", "adonijah_and_the_succession", "the_man_of_god_from_judah"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "jeroboam_and_the_golden_calves", book: "1kings", no: 8, kind: "person", type: "scheme", rarity: 3,
    zh: "耶羅波安與金牛犢", en: "Jeroboam and the Golden Calves",
    tag: { zh: "使以色列陷在罪裡的人", en: "He Made Israel Sin" },
    role: { zh: "北國第一位王（11–14 章）", en: "The first king of the northern kingdom (chs. 11–14)" },
    ch: [11, 12, 13, 14, 15, 16, 21, 22],
    names: ["耶羅波安"],
    moves: [
      { zh: "兩個金牛犢", en: "Two Golden Calves", ref: "12:28",
        dzh: "耶羅波安王籌劃定妥，鑄造了兩個金牛犢，對眾民說：「這就是領你們出埃及地的神。」",
        den: "So the king took counsel, and made two calves of gold; and he said to them, “It is too much for you to go up to Jerusalem." },
      { zh: "陷在罪裡", en: "This Became a Sin", ref: "12:30",
        dzh: "這事叫百姓陷在罪裡，因為他們往但去拜那牛犢。",
        den: "This thing became a sin; for the people went even as far as Dan to worship before the one there." }
    ],
    traits: [
      { k: "strength", zh: "由先知亞希雅應許，得十個支派（11:31, 37）", en: "Promised ten tribes by the prophet Ahijah (11:31, 37)" },
      { k: "weakness", zh: "為了政治，在伯特利與但設立金牛犢，改變節期與祭司（12:27-33）", en: "For politics he set up calves at Bethel and Dan and changed feasts and priesthood (12:27–33)" }
    ],
    lesson: {
      zh: "耶羅波安是尼八的兒子，所羅門的臣僕，因為能幹，被派管理約瑟家的工作（11:28）。先知亞希雅撕了新衣，給他十片，應許他作十個支派的王，只要他「遵行我眼中看為正的事」（11:29-38）。分裂後，他卻怕百姓若上耶路撒冷獻祭，心會歸向羅波安，就鑄造兩個金牛犢，一個放在伯特利，一個在但，說：「以色列人哪，你們上耶路撒冷去實在是難；這就是領你們出埃及地的神」（12:28）。他又設立邱壇的祭司，改了節期。「這事叫百姓陷在罪裡」（12:30）。此後經文每一位北國王都被稱為「行耶羅波安所行的路，犯他使以色列人陷在罪裡的罪」。金牛犢是否被視為神的「寶座」或形象，與出 32 章的金牛犢相似，有不同的讀法。",
      en: "Jeroboam son of Nebat, a servant of Solomon, was a capable man put in charge of the labor of the house of Joseph (11:28). The prophet Ahijah tears a new garment and gives him ten pieces, promising him ten tribes if he will “do that which is right in my eyes” (11:29–38). After the split, fearing that if the people go to Jerusalem to sacrifice their hearts will return to Rehoboam, he makes two golden calves, one for Bethel and one for Dan, saying, “It is too much for you to go up to Jerusalem. Look and behold your gods, Israel, which brought you up out of the land of Egypt” (12:28). He also appoints priests for the high places and alters the feasts. “This thing became a sin” (12:30). Afterwards each northern king is judged as walking “in the way of Jeroboam… and in his sin, with which he made Israel to sin.” Whether the calves were meant as God’s pedestal or his image, as with Exodus 32, is read differently."
    },
    quote: { ref: "12:28",
      zh: "以色列人哪，你們上耶路撒冷去實在是難；這就是領你們出埃及地的神",
      en: "It is too much for you to go up to Jerusalem" },
    keyVerses: ["11:28", "11:31", "11:37", "12:20", "12:26", "12:28", "12:30", "12:31", "13:33", "14:9", "14:16"],
    intro: {
      zh: "「這就是領你們出埃及地的神。」（12:28）這句話與出埃及記 32:4 亞倫的話幾乎相同。耶羅波安的名字成為北國王的「罪的標準」，在列王紀中出現二十多次。亞希雅在 14 章又向他宣告審判。",
      en: "“Behold your gods, Israel, which brought you up out of the land of Egypt” (12:28). Almost the same as Aaron’s words in Exodus 32:4. Jeroboam’s name becomes the “standard of sin” for northern kings, recurring more than twenty times in Kings. Ahijah pronounces judgment on him again in chapter 14."
    },
    tip: {
      zh: "12:28 與出埃及記 32:4 幾乎相同；耶羅波安的名字在列王紀中成為北國王「罪的標準」。",
      en: "12:28 is almost identical with Exodus 32:4; Jeroboam becomes the “sin standard” of northern kings in Kings."
    },
    related: ["rehoboam_and_the_division", "the_man_of_god_from_judah", "ahab", "solomons_fall"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "the_man_of_god_from_judah", book: "1kings", no: 9, kind: "person", type: "vision", rarity: 2,
    zh: "猶大來的神人", en: "The Man of God from Judah",
    tag: { zh: "那老先知誆哄他", en: "The Old Prophet Lied to Him" },
    role: { zh: "在伯特利預言約西亞，卻被老先知誆騙（13 章）", en: "Foretold Josiah at Bethel, then deceived by an old prophet (ch. 13)" },
    ch: [13],
    passages: ["13:1-34"],
    moves: [
      { zh: "壇哪，壇哪", en: "Altar! Altar!", ref: "13:2",
        dzh: "壇哪，壇哪！耶和華如此說：大衛家裡必生一個兒子，名叫約西亞。",
        den: "Altar! Altar! Yahweh says: ‘Behold, a son will be born to David’s house, Josiah by name." },
      { zh: "老先知的謊言", en: "The Old Prophet’s Lie", ref: "13:18",
        dzh: "我也是先知，和你一樣。有天使奉耶和華的命對我說，帶他回你的家。這都是老先知誆哄他。",
        den: "I also am a prophet as you are; and an angel spoke to me by Yahweh’s word, saying, ‘Bring him back with you into your house, that he may eat bread and drink water.’" }
    ],
    traits: [
      { k: "strength", zh: "起初勇敢，拒絕王的賞賜（13:8-9）", en: "Bold at first, refusing the king’s reward (13:8–9)" },
      { k: "weakness", zh: "聽信別人的話，違背神直接的吩咐（13:19）", en: "Believed another’s word over God’s direct command (13:19)" }
    ],
    lesson: {
      zh: "耶羅波安在伯特利壇前燒香，一位神人從猶大來，向壇呼叫，預言：「大衛家裡必生一個兒子，名叫約西亞」，他必在壇上殺祭司（13:2）。耶羅波安伸手要抓他，手就枯乾了；神人禱告，手才恢復（13:4-6）。王請他回家吃飯、領賞賜，他拒絕，因為耶和華吩咐他不可在那裡吃喝，也不可從原路回去（13:8-9）。伯特利有一個老先知，騎驢追上他，對他說：「我也是先知，和你一樣。有天使奉耶和華的命對我說，把他帶回你的家」，「這都是老先知誆哄他」（13:18）。他回去吃了飯，老先知說了審判的話，他在路上被獅子咬死。獅子與驢都站在屍身旁（13:24）。老先知把他葬在自己的墳墓裡。這個故事令人不安，經文的重點是：神的話要服從，不能被別人的「話」改變；約西亞的應驗見王下 23:15-18。",
      en: "As Jeroboam stands burning incense at the altar at Bethel, a man of God from Judah cries against it, “Altar! Altar! Yahweh says: ‘Behold, a son will be born to David’s house, Josiah by name,’” who will sacrifice the priests on it (13:2). Jeroboam stretches out his hand to seize him and it withers; at the man’s prayer it is restored (13:4–6). The king invites him home for a meal and a reward; he refuses, because Yahweh commanded him not to eat or drink there or return the way he came (13:8–9). An old prophet of Bethel overtakes him on a donkey: “I also am a prophet as you are; and an angel spoke to me by Yahweh’s word, saying, ‘Bring him back with you into your house.’” “He lied to him” (13:18). He goes back and eats, the old prophet pronounces judgment, and on the road a lion kills him; the lion and donkey stand by the body (13:24). The old prophet buries him in his own tomb. A disturbing story; its point is that God’s word must be obeyed and not overturned by another’s “word”; Josiah’s fulfillment is in 2 Kings 23:15–18."
    },
    quote: { ref: "13:18",
      zh: "我也是先知，和你一樣",
      en: "I also am a prophet as you are" },
    keyVerses: ["13:1", "13:2", "13:4", "13:8", "13:9", "13:11", "13:18", "13:20", "13:24", "13:31"],
    intro: {
      zh: "「約西亞」的名字在約西亞出生三百多年前就被預言（王下 22–23 章）。這個神人從未有名字，他的順服與失敗使老先知的家墳成為見證。有人讀為神對不服從的嚴格，有人讀為對老先知的誆騙的批評，也有人認為結局是為了保存神人的預言。",
      en: "“Josiah by name” is predicted over three hundred years before his birth (2 Kgs 22–23). The man of God is never named, and his obedience and failure leave the old prophet’s tomb as a witness. Some read God’s strictness over disobedience, some a critique of the old prophet’s deceit, and others that the ending preserves the prophecy."
    },
    tip: {
      zh: "「約西亞」的名字在他出生三百多年前被預言（王下 23:15-18 應驗）；這段故事有不同讀法。",
      en: "“Josiah by name” is foretold more than 300 years before his birth (fulfilled in 2 Kgs 23:15–18); the story is read in different ways."
    },
    related: ["jeroboam_and_the_golden_calves", "rehoboam_and_the_division", "elijah_the_tishbite", "ahab"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "ahab", book: "1kings", no: 10, kind: "person", type: "beast", rarity: 4,
    zh: "亞哈", en: "Ahab",
    tag: { zh: "比他以前的列王更甚", en: "Above All Before Him" },
    role: { zh: "北國王，暗利的兒子，耶洗別的丈夫（16–22 章）", en: "King of Israel, son of Omri, husband of Jezebel (chs. 16–22)" },
    ch: [16, 17, 18, 19, 20, 21, 22],
    names: ["亞哈"],
    moves: [
      { zh: "比他們更惡", en: "More Evil Than All", ref: "16:30",
        dzh: "暗利的兒子亞哈行耶和華眼中看為惡的事，比他以前的列王更甚。",
        den: "Ahab the son of Omri did that which was evil in Yahweh’s sight above all that were before him." },
      { zh: "他自卑了", en: "He Humbled Himself", ref: "21:27",
        dzh: "亞哈聽見這話，就撕裂衣服，禁食，身穿麻布，睡臥也穿著麻布。",
        den: "When Ahab heard those words, he tore his clothes, and put sackcloth on his flesh, and fasted, and lay in sackcloth, and went softly." }
    ],
    traits: [
      { k: "strength", zh: "有能力的建設者與戰士；在拿伯事件後真的自卑（20 章；21:27-29）", en: "A capable builder and soldier; truly humbled after Naboth (ch. 20; 21:27–29)" },
      { k: "weakness", zh: "讓妻子耶洗別帶領他拜巴力，又不制止拿伯之死（16:31；21:7）", en: "Let Jezebel lead him into Baal worship and did not stop Naboth’s death (16:31; 21:7)" }
    ],
    lesson: {
      zh: "亞哈是暗利的兒子，北國第七位王，在位二十二年（16:29）。他「行耶和華眼中看為惡的事，比他以前的列王更甚」（16:30）；他娶西頓王的女兒耶洗別，去事奉敬拜巴力，在撒馬利亞建巴力廟。以利亞宣告旱災，亞哈說：「使以色列遭災的就是你嗎？」（18:17）以利亞反駁：是你與你父家。亞哈也有許多戰事，對亞蘭王便哈達得了兩次勝仗（20 章）。他貪圖拿伯的葡萄園，任由耶洗別設計殺了拿伯（21 章）。以利亞宣告審判，亞哈「撕裂衣服，禁食，身穿麻布」；耶和華說他在世時不降這禍（21:27-29）。他在拉末‧基列的戰爭中，被一個「隨便開弓」的人所射，死在戰車上；狗舔他的血，正如耶和華所說（22:34-38）。",
      en: "Ahab son of Omri, the seventh king of the northern kingdom, reigned twenty-two years (16:29). He “did that which was evil in Yahweh’s sight above all that were before him” (16:30); he married Jezebel, daughter of the king of the Sidonians, served Baal and built a Baal temple in Samaria. When Elijah announces a drought, Ahab says, “Is that you, you troubler of Israel?” (18:17); Elijah answers that it is Ahab and his father’s house. Ahab fights many wars, defeating Ben-Hadad of Aram twice (ch. 20). He covets Naboth’s vineyard and lets Jezebel plot Naboth’s death (ch. 21). Elijah pronounces judgment, and Ahab “tore his clothes, and put sackcloth on his flesh, and fasted”; Yahweh says he won’t bring the evil in his days (21:27–29). At Ramoth Gilead a man “drew his bow at random” and strikes him; he dies in his chariot, and dogs lick his blood as Yahweh had said (22:34–38)."
    },
    quote: { ref: "16:30",
      zh: "暗利的兒子亞哈行耶和華眼中看為惡的事，比他以前的列王更甚",
      en: "Ahab the son of Omri did that which was evil in Yahweh’s sight above all that were before him" },
    keyVerses: ["16:29", "16:30", "16:31", "16:33", "18:17", "20:13", "21:2", "21:19", "21:27", "21:29", "22:34", "22:38"],
    intro: {
      zh: "「亞哈行耶和華眼中看為惡的事。」（16:30）亞述王撒縵以色三世的碑文記載亞哈在主前 853 年的加爾加爾戰役中，提供了兩千輛戰車（聖經沒有記載這件事）。他是聖經中少有的有外部考古資料的王。",
      en: "“Ahab… did that which was evil in Yahweh’s sight” (16:30). Shalmaneser III’s inscription records Ahab contributing 2,000 chariots at the battle of Qarqar in 853 BC (the Bible does not mention it). He is one of the few biblical kings with external archaeological record."
    },
    tip: {
      zh: "亞述碑文記載亞哈在主前 853 年加爾加爾戰役中出兵兩千輛戰車（聖經沒有記載）。",
      en: "Assyrian inscriptions record Ahab’s 2,000 chariots at Qarqar in 853 BC (not mentioned in the Bible)."
    },
    related: ["jezebel", "elijah_the_tishbite", "naboths_vineyard", "micaiah_and_ahabs_death"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "jezebel", book: "1kings", no: 11, kind: "person", type: "scheme", rarity: 4,
    zh: "耶洗別", en: "Jezebel",
    tag: { zh: "你現在是治理以色列國不是？", en: "Do You Now Govern Israel?" },
    role: { zh: "西頓公主，亞哈的王后，巴力的推手（16–21 章）", en: "Sidonian princess, Ahab’s queen and promoter of Baal (chs. 16–21)" },
    ch: [16, 18, 19, 21],
    names: ["耶洗別"],
    moves: [
      { zh: "殺耶和華的先知", en: "She Cut Off the Prophets", ref: "18:4",
        dzh: "耶洗別殺耶和華眾先知的時候，俄巴底將一百個先知藏了。",
        den: "for when Jezebel cut off Yahweh’s prophets, Obadiah took one hundred prophets, and hid them by fifty in a cave, and fed them with bread and water." },
      { zh: "我必將葡萄園給你", en: "I Will Give You the Vineyard", ref: "21:7",
        dzh: "王后耶洗別對亞哈說：「你現在是治理以色列國不是？只管起來吃飯。」",
        den: "Do you now govern the kingdom of Israel? Arise, and eat bread, and let your heart be merry. I will give you the vineyard of Naboth the Jezreelite." }
    ],
    traits: [
      { k: "strength", zh: "手段決斷，主動掌握權力，對丈夫有影響力（21:7-8）", en: "Decisive and forceful, with influence over her husband (21:7–8)" },
      { k: "weakness", zh: "用王的印與假審判害死拿伯；逼迫耶和華的先知（18:4；21:8-13）", en: "Used the king’s seal and a false trial to kill Naboth; persecuted Yahweh’s prophets (18:4; 21:8–13)" }
    ],
    lesson: {
      zh: "耶洗別是西頓王謁巴力的女兒，亞哈的妻子；她帶來巴力與亞舍拉的敬拜，供養四百五十個巴力的先知與四百個亞舍拉的先知（16:31-33；18:19）。她「殺耶和華眾先知」（18:4），在迦密山事件之後，威脅以利亞：「明日這時候，我若不使你的性命像那些人的性命一樣，願神明重重地降罰與我」（19:2）。拿伯拒絕賣葡萄園，亞哈悶悶不樂，她說：「你現在是治理以色列國不是？只管起來…我必將耶斯列人拿伯的葡萄園給你」（21:7）。她用亞哈的名字寫信，蓋上王的印，叫人設立兩個匪徒作假見證，指控拿伯咒罵神與王，使他被石頭打死（21:8-14）。以利亞預言，狗要在耶斯列的城外吃耶洗別的肉（21:23）。這在列王紀下 9:30-37 應驗。啟示錄 2:20 用「耶洗別」作象徵。",
      en: "Jezebel is daughter of Ethbaal king of the Sidonians and wife of Ahab; she brings the worship of Baal and Asherah and supports 450 prophets of Baal and 400 of Asherah (16:31–33; 18:19). She “cut off Yahweh’s prophets” (18:4), and after Carmel she threatens Elijah: “So let the gods do to me, and more also, if I don’t make your life as the life of one of them by tomorrow about this time” (19:2). When Naboth refuses to sell his vineyard and Ahab sulks, she says, “Do you now govern the kingdom of Israel? Arise, and eat bread, and let your heart be merry. I will give you the vineyard of Naboth the Jezreelite” (21:7). She writes letters in Ahab’s name, sealed with his seal, to have two worthless men accuse Naboth falsely of cursing God and the king, and he is stoned (21:8–14). Elijah foretells dogs will eat Jezebel by the wall of Jezreel (21:23), fulfilled in 2 Kings 9:30–37. Revelation 2:20 uses “Jezebel” as a symbol."
    },
    quote: { ref: "21:7",
      zh: "你現在是治理以色列國不是",
      en: "Do you now govern the kingdom of Israel?" },
    keyVerses: ["16:31", "18:4", "18:13", "18:19", "19:1", "19:2", "21:5", "21:7", "21:8", "21:14", "21:23"],
    intro: {
      zh: "「你現在是治理以色列國不是？」（21:7）她把王的印與律法程序（兩個見證人，申 19:15）用來行惡。她的名字「耶洗別」可能意思是「巴力是王子」；啟示錄 2:20 用「耶洗別」稱呼教會中誤導人的女先知。",
      en: "“Do you now govern the kingdom of Israel?” (21:7). She uses the royal seal and legal forms (two witnesses, Deut 19:15) for evil. Her name may mean “Baal is the prince”; Revelation 2:20 uses “Jezebel” of a misleading prophetess in the church."
    },
    tip: {
      zh: "她用王的印與兩個見證人的律法程序行惡（申 19:15）；啟示錄 2:20 用她的名字作象徵。",
      en: "She used the royal seal and the two-witness procedure (Deut 19:15) for evil; Revelation 2:20 uses her name as a symbol."
    },
    related: ["ahab", "naboths_vineyard", "elijah_the_tishbite", "fire_on_mount_carmel"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "elijah_the_tishbite", book: "1kings", no: 12, kind: "person", type: "vision", rarity: 5,
    zh: "提斯比人以利亞", en: "Elijah the Tishbite",
    tag: { zh: "我所事奉永生的耶和華", en: "As Yahweh Lives, Before Whom I Stand" },
    role: { zh: "對抗亞哈與巴力的先知（17–21 章）", en: "The prophet who stood against Ahab and Baal (chs. 17–21)" },
    ch: [17, 18, 19, 21],
    passages: ["17:1-7", "18:1-46", "19:1-21", "21:17-29"],
    moves: [
      { zh: "不降露，不下雨", en: "No Dew, No Rain", ref: "17:1",
        dzh: "我指著所事奉永生耶和華─以色列的神起誓，這幾年我若不禱告，必不降露，不下雨。",
        den: "As Yahweh, the God of Israel, lives, before whom I stand, there shall not be dew nor rain these years, but according to my word." },
      { zh: "烏鴉供養", en: "Fed by Ravens", ref: "17:6",
        dzh: "烏鴉早晚給他叼餅和肉來，他也喝那溪裡的水。",
        den: "The ravens brought him bread and meat in the morning, and bread and meat in the evening; and he drank from the brook." }
    ],
    traits: [
      { k: "strength", zh: "敢在王面前宣告神的話，靠禱告帶來雨與火（17:1；18:36-38, 45）", en: "Dared to speak God’s word before the king; through prayer brought fire and rain (17:1; 18:36–38, 45)" },
      { k: "weakness", zh: "迦密山後逃跑，求死，覺得自己是孤單的（19:3-4, 10）", en: "After Carmel he ran, asked to die, and felt alone (19:3–4, 10)" }
    ],
    lesson: {
      zh: "「基列寄居的提斯比人以利亞」忽然出現，對亞哈說：「我指著所事奉永生耶和華─以色列的神起誓，這幾年我若不禱告，必不降露，不下雨」（17:1）。耶和華叫他躲在基立溪，烏鴉早晚給他叼餅和肉來（17:6）；溪乾了，他往西頓的撒勒法，一位寡婦用最後一把麵與油供養他，她的兒子死了，他求神使孩子復活（17 章）。三年後，他在迦密山與巴力的先知對質（18 章）。耶洗別威脅他，他逃到何烈山，在那裡聽見神微小的聲音（19 章）；他把外衣搭在以利沙身上。他向亞哈宣告拿伯葡萄園的審判（21 章）。他沒有死，乘旋風升天（王下 2 章）；瑪拉基書 4:5 預言他將再來，新約中施洗約翰被視為「以利亞的靈」（路 1:17）。雅各書 5:17 說他「與我們是一樣性情的人」。",
      en: "“Elijah the Tishbite, who was one of the settlers of Gilead,” suddenly appears and says to Ahab, “As Yahweh, the God of Israel, lives, before whom I stand, there shall not be dew nor rain these years, but according to my word” (17:1). Yahweh has him hide at the brook Cherith, where ravens bring him bread and meat morning and evening (17:6); when it dries he goes to Zarephath in Sidon, where a widow feeds him from her last handful of meal and oil, and when her son dies he prays and the boy lives (ch. 17). Three years later he confronts the prophets of Baal on Mount Carmel (ch. 18). Threatened by Jezebel he flees to Horeb and hears God in a still small voice (ch. 19); he throws his mantle on Elisha. He announces judgment over Naboth’s vineyard (ch. 21). He does not die but goes up in a whirlwind (2 Kgs 2); Malachi 4:5 foretells his return, and in the New Testament John the Baptist comes “in the spirit of Elijah” (Luke 1:17). James 5:17 says he “was a man with a nature like ours.”"
    },
    quote: { ref: "17:1",
      zh: "這幾年我若不禱告，必不降露，不下雨",
      en: "As Yahweh, the God of Israel, lives, before whom I stand, there shall not be dew nor rain these years" },
    keyVerses: ["17:1", "17:6", "17:14", "17:21", "18:21", "18:36", "18:46", "19:4", "19:12", "19:19", "21:17"],
    intro: {
      zh: "「我所事奉永生的耶和華。」（17:1）「以利亞」意思是「耶和華是我的神」。他在新約中出現約三十次（太 17:3；可 9:4）：在變像山上與摩西同現。他的名字在猶太人逾越節餐桌上仍有位置：為以利亞預備一杯酒。",
      en: "“As Yahweh lives, before whom I stand” (17:1). “Elijah” means “Yahweh is my God.” He appears about thirty times in the New Testament (Matt 17:3; Mark 9:4): on the mountain of transfiguration with Moses. At the Jewish Passover table a cup of wine is still set for Elijah."
    },
    tip: {
      zh: "「以利亞」意思是「耶和華是我的神」；變像山上他與摩西同現；猶太人逾越節餐桌上仍為他預備一杯酒。",
      en: "“Elijah” means “Yahweh is my God”; on the transfiguration mountain he appears with Moses; a cup is still set for him at the Passover table."
    },
    related: ["fire_on_mount_carmel", "widow_of_zarephath", "the_still_small_voice", "naboths_vineyard"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "widow_of_zarephath", book: "1kings", no: 13, kind: "person", type: "faith", rarity: 4,
    zh: "撒勒法的寡婦", en: "The Widow of Zarephath",
    tag: { zh: "罈內的麵不減少", en: "The Jar of Meal Did Not Run Out" },
    role: { zh: "西頓地的寡婦，供養以利亞（17:8-24）", en: "The Sidonian widow who fed Elijah (17:8–24)" },
    ch: [17],
    passages: ["17:8-24"],
    moves: [
      { zh: "最後的一把麵", en: "A Handful of Meal", ref: "17:12",
        dzh: "我沒有餅，罈內只有一把麵，瓶裡只有一點油；我現在找兩根柴，回家要為我和我兒子做餅。",
        den: "I don’t have a cake, but a handful of meal in a jar, and a little oil in a jar. Behold, I am gathering two sticks, that I may go in and bake it for me and my son" },
      { zh: "不減少", en: "It Did Not Fail", ref: "17:16",
        dzh: "罈內的麵果不減少，瓶裡的油也不缺短，正如耶和華藉以利亞所說的話。",
        den: "The jar of meal didn’t run out, and the jar of oil did not fail, according to Yahweh’s word, which he spoke by Elijah." }
    ],
    traits: [
      { k: "strength", zh: "在飢荒中，先拿最後的食物給陌生的先知（17:13-15）", en: "In famine she gave a stranger prophet her last food first (17:13–15)" },
      { k: "identity", zh: "外邦人的寡婦，耶穌也提到她（路 4:25-26）", en: "A Gentile widow, mentioned by Jesus (Luke 4:25–26)" }
    ],
    lesson: {
      zh: "溪乾了，耶和華吩咐以利亞往西頓的撒勒法去，那裡有一個寡婦要供養他（17:9）。以利亞看見她在城門口撿柴，向她要水與餅。她說：「我指著永生耶和華─你的神起誓，我沒有餅，罈內只有一把麵，瓶裡只有一點油；我現在找兩根柴，回家要為我和我兒子做餅；我們吃了，死就死吧！」（17:12）以利亞對她說：「不要懼怕…先為我做一個小餅」，因為「罈內的麵必不減少，瓶裡的油也不缺短，直到耶和華降雨在地上的日子」（17:13-14）。她照著做，「罈內的麵果不減少」（17:16）。後來她的兒子病死，她對以利亞說話帶著責備；以利亞三次伏在孩子身上禱告，孩子活了。婦人說：「現在我知道你是神人，耶和華藉你口所說的話是真的」（17:24）。耶穌在拿撒勒會堂提到她：許多寡婦中，以利亞只被差遣到西頓的撒勒法一個寡婦那裡（路 4:25-26）。",
      en: "When the brook dries up, Yahweh tells Elijah to go to Zarephath in Sidon, where a widow will feed him (17:9). He finds her gathering sticks at the gate and asks for water and bread. She says, “As Yahweh your God lives, I don’t have a cake, but a handful of meal in a jar, and a little oil in a jar. Behold, I am gathering two sticks, that I may go in and bake it for me and my son, that we may eat it, and die” (17:12). Elijah says, “Don’t be afraid… make me a little cake from it first,” for “The jar of meal will not run out, and the jar of oil will not fail, until the day that Yahweh sends rain on the earth” (17:13–14). She does so and “The jar of meal didn’t run out” (17:16). Later her son falls ill and dies, and she speaks bitterly to Elijah; he stretches himself on the boy three times in prayer, and the child lives. The woman says, “Now I know that you are a man of God, and that Yahweh’s word in your mouth is truth” (17:24). In the Nazareth synagogue Jesus notes that among many widows Elijah was sent to none but the widow of Zarephath in Sidon (Luke 4:25–26)."
    },
    quote: { ref: "17:24",
      zh: "現在我知道你是神人，耶和華藉你口所說的話是真的",
      en: "Now I know that you are a man of God, and that Yahweh’s word in your mouth is truth" },
    keyVerses: ["17:9", "17:12", "17:13", "17:14", "17:16", "17:18", "17:21", "17:22", "17:24"],
    intro: {
      zh: "「我現在找兩根柴。」（17:12）這是聖經中第一個「使人死而復活」的記載之一（與以利沙在王下 4 章）。婦人是巴力的家鄉（西頓）的人，在巴力被認為是雨神的地方，神藉以利亞顯明祂才是供應者。",
      en: "“I am gathering two sticks” (17:12). One of the first reports of raising the dead in Scripture (with Elisha in 2 Kings 4). The woman lives in Baal’s homeland (Sidon), where Baal was thought the rain-god, and God shows through Elijah that he is the provider."
    },
    tip: {
      zh: "撒勒法在巴力的家鄉西頓；耶穌在路加福音 4:25-26 提到她。",
      en: "Zarephath is in Baal’s homeland of Sidon; Jesus mentions her in Luke 4:25–26."
    },
    related: ["elijah_the_tishbite", "fire_on_mount_carmel", "the_still_small_voice", "obadiah_the_steward"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "obadiah_the_steward", book: "1kings", no: 14, kind: "person", type: "faith", rarity: 2,
    zh: "家宰俄巴底", en: "Obadiah the Steward",
    tag: { zh: "甚是敬畏耶和華", en: "Feared Yahweh Greatly" },
    role: { zh: "亞哈的家宰，藏了一百個先知（18 章）", en: "Ahab’s steward who hid a hundred prophets (ch. 18)" },
    ch: [18],
    names: ["俄巴底"],
    moves: [
      { zh: "藏先知", en: "Hiding the Prophets", ref: "18:4",
        dzh: "俄巴底將一百個先知藏了，每五十人藏在一個洞裡，拿餅和水供養他們。",
        den: "Obadiah took one hundred prophets, and hid them by fifty in a cave, and fed them with bread and water." },
      { zh: "我主以利亞", en: "My Lord Elijah", ref: "18:7",
        dzh: "俄巴底在路上恰與以利亞相遇，就俯伏在地，說：「你是我主以利亞不是？」",
        den: "As Obadiah was on the way, behold, Elijah met him. He recognized him, and fell on his face, and said, “Is it you, my lord Elijah?”" }
    ],
    traits: [
      { k: "strength", zh: "在王宮中暗中保護耶和華的先知（18:3-4）", en: "Quietly protected Yahweh’s prophets from inside the palace (18:3–4)" },
      { k: "weakness", zh: "害怕亞哈殺他，需要以利亞保證（18:9-14）", en: "Afraid Ahab would kill him and needed Elijah’s assurance (18:9–14)" }
    ],
    lesson: {
      zh: "旱災的第三年，亞哈與家宰俄巴底分頭去尋找水源與草。「俄巴底甚是敬畏耶和華」（18:3），耶洗別殺耶和華眾先知的時候，是他把一百個先知分藏在兩個洞裡，拿餅和水供養他們（18:4）。路上以利亞與他相遇，叫他去告訴亞哈：以利亞在這裡。俄巴底害怕：如果靈把你提走，亞哈找不著你，必定殺我（18:12）；「僕人卻是自幼敬畏耶和華的」。以利亞起誓說他今日必站在亞哈面前，他才去。他是一個在不公義的體制中，儘量保護人的人。他的名字與先知書中的俄巴底書（obadiah）名字相同，但不一定是同一個人。",
      en: "In the third year of the drought, Ahab and his steward Obadiah divide the land to search for water and grass. “Now Obadiah feared Yahweh greatly” (18:3), and when Jezebel killed Yahweh’s prophets he hid a hundred of them in two caves and fed them bread and water (18:4). On the road Elijah meets him and tells him to say to Ahab, “Elijah is here.” Obadiah is afraid: as soon as I leave, Yahweh’s Spirit will carry you away, Ahab won’t find you, and he will kill me (18:12); “But I, your servant, have revered Yahweh from my youth.” Elijah swears he will stand before Ahab that very day, and Obadiah goes. A man who inside an unjust system protected what he could. He shares his name with the prophetic book of Obadiah but is not necessarily the same person."
    },
    quote: { ref: "18:4",
      zh: "俄巴底將一百個先知藏了，每五十人藏在一個洞裡",
      en: "Obadiah took one hundred prophets, and hid them by fifty in a cave" },
    keyVerses: ["18:3", "18:4", "18:7", "18:9", "18:12", "18:13", "18:15"],
    intro: {
      zh: "「俄巴底甚是敬畏耶和華。」（18:3）「俄巴底」意思是「耶和華的僕人」。以利亞後來以為「只剩下我一個人」（19:10），然而經文顯示，俄巴底、七千人、一百個先知都還在。",
      en: "“Obadiah feared Yahweh greatly” (18:3). “Obadiah” means “servant of Yahweh.” Elijah later thinks “I only am left” (19:10), but the text shows Obadiah, the hundred prophets and seven thousand remain."
    },
    tip: {
      zh: "「俄巴底」意思是「耶和華的僕人」；以利亞以為只剩他一人，但還有俄巴底與七千人。",
      en: "“Obadiah” means “servant of Yahweh”; Elijah thinks he is alone, but Obadiah and seven thousand remain."
    },
    related: ["elijah_the_tishbite", "jezebel", "ahab", "fire_on_mount_carmel"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "fire_on_mount_carmel", book: "1kings", no: 15, kind: "other", type: "power", rarity: 6,
    zh: "迦密山降火", en: "Fire on Mount Carmel",
    tag: { zh: "那降火顯應的神，就是神", en: "The God Who Answers by Fire, He Is God" },
    role: { zh: "以利亞與四百五十個巴力先知的對質（18:17-46）", en: "Elijah and the 450 prophets of Baal (18:17–46)" },
    ch: [18],
    passages: ["18:17-46"],
    moves: [
      { zh: "心持兩意", en: "Wavering Between Two", ref: "18:21",
        dzh: "你們心持兩意要到幾時呢？若耶和華是神，就當順從耶和華；若巴力是神，就當順從巴力。",
        den: "How long will you waver between the two sides? If Yahweh is God, follow him; but if Baal, then follow him." },
      { zh: "降火", en: "Yahweh’s Fire Fell", ref: "18:38",
        dzh: "耶和華降下火來，燒盡燔祭、木柴、石頭、塵土，又燒乾溝裡的水。",
        den: "Then Yahweh’s fire fell, and consumed the burnt offering, the wood, the stones, and the dust, and licked up the water that was in the trench." }
    ],
    traits: [
      { k: "strength", zh: "單獨一人面對四百五十位先知與全國，卻讓神作答（18:22）", en: "One man against 450 prophets and the nation, letting God answer (18:22)" },
      { k: "weakness", zh: "之後殺了巴力的先知，這是難讀的結局（18:40）", en: "Afterwards the prophets of Baal were killed, a difficult ending (18:40)" }
    ],
    lesson: {
      zh: "旱災三年後，亞哈見以利亞，說：「使以色列遭災的就是你嗎？」（18:17）以利亞要他招聚全以色列與巴力的四百五十位先知到迦密山。他對眾民說：「你們心持兩意要到幾時呢？若耶和華是神，就當順從耶和華；若巴力是神，就當順從巴力。」眾民一言不答（18:21）。試驗是：各預備一頭公牛，放在柴上，不點火，「那降火顯應的神，就是神」（18:24）。巴力的先知從早到午呼求，跳著，用刀劃身，沒有回應；以利亞嘲諷他們（18:27）。以利亞修好耶和華的壇，用十二塊石頭，挖溝，三次用水澆濕祭物，然後簡短地禱告（18:36-37）。「於是，耶和華降下火來，燒盡燔祭、木柴、石頭、塵土，又燒乾溝裡的水」（18:38）。眾民俯伏，說：「耶和華是神！」以利亞帶他們到基順河邊殺了巴力的先知（18:40），這是難讀的經文。他禱告七次，一小片雲從海上升起，大雨降下（18:44-45）。",
      en: "After three years of drought Ahab meets Elijah and says, “Is that you, you troubler of Israel?” (18:17). Elijah has him gather all Israel and the 450 prophets of Baal at Mount Carmel. He says to the people, “How long will you waver between the two sides? If Yahweh is God, follow him; but if Baal, then follow him.” The people say nothing (18:21). The test: each prepares a bull on wood without fire; “The God who answers by fire, let him be God” (18:24). Baal’s prophets cry from morning to noon, leaping and cutting themselves, with no answer; Elijah mocks them (18:27). Then Elijah repairs Yahweh’s altar with twelve stones, digs a trench, has the offering drenched three times, and prays briefly (18:36–37). “Then Yahweh’s fire fell, and consumed the burnt offering, the wood, the stones, and the dust, and licked up the water that was in the trench” (18:38). The people fall on their faces: “Yahweh, he is God!” Elijah has the prophets of Baal brought to the Kishon and killed (18:40), a hard text. He prays seven times, a small cloud rises from the sea, and heavy rain falls (18:44–45)."
    },
    quote: { ref: "18:21",
      zh: "你們心持兩意要到幾時呢",
      en: "How long will you waver between the two sides?" },
    keyVerses: ["18:17", "18:21", "18:24", "18:27", "18:30", "18:36", "18:38", "18:39", "18:40", "18:44", "18:46"],
    intro: {
      zh: "「耶和華是神！」（18:39）「以利亞」的名字正好是「耶和華是我的神」。巴力被認為是雷電與雨的神，這場對質就在巴力的「專長」上進行。殺巴力先知，是根據申命記 13 章（引人拜別神者要處死）；今日讀者如何看待這件事，有不同的讀法。",
      en: "“Yahweh, he is God!” (18:39). “Elijah” means “Yahweh is my God.” Baal was thought the god of storm and rain, so the contest is on Baal’s “home ground.” The killing of Baal’s prophets follows Deuteronomy 13 (those who lead to other gods are to die); how readers today see it varies."
    },
    tip: {
      zh: "巴力被視為雷電與雨的神；殺巴力先知是根據申命記 13 章，是難讀的經文。",
      en: "Baal was thought a storm-and-rain god; the killing follows Deuteronomy 13 and is a hard text."
    },
    related: ["elijah_the_tishbite", "the_still_small_voice", "jezebel", "ahab"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "the_still_small_voice", book: "1kings", no: 16, kind: "other", type: "heaven", rarity: 4,
    zh: "微小的聲音", en: "The Still Small Voice",
    tag: { zh: "耶和華卻不在風中", en: "But Yahweh Was Not in the Wind" },
    role: { zh: "以利亞在何烈山，並呼召以利沙（19 章）", en: "Elijah at Horeb and the call of Elisha (ch. 19)" },
    ch: [19],
    passages: ["19:1-21"],
    moves: [
      { zh: "罷了，求你取我的性命", en: "It Is Enough", ref: "19:4",
        dzh: "就坐在那裡求死，說：「耶和華啊，罷了！求你取我的性命。」",
        den: "Then he requested for himself that he might die, and said, “It is enough. Now, O Yahweh, take away my life; for I am not better than my fathers.”" },
      { zh: "微小的聲音", en: "A Still Small Voice", ref: "19:12",
        dzh: "地震後有火，耶和華也不在火中；火後有微小的聲音。",
        den: "After the earthquake a fire passed; but Yahweh was not in the fire. After the fire, there was a still small voice." }
    ],
    traits: [
      { k: "strength", zh: "神先使他吃喝休息，才與他說話（19:5-8）", en: "God first fed and rested him, then spoke (19:5–8)" },
      { k: "identity", zh: "他並不孤單：神留下七千人，也預備以利沙（19:18-19）", en: "He is not alone: God kept seven thousand and prepared Elisha (19:18–19)" }
    ],
    lesson: {
      zh: "耶洗別威脅要殺他，以利亞害怕逃跑，在曠野一棵羅騰樹下求死：「耶和華啊，罷了！求你取我的性命」（19:4）。天使兩次摸他，給他餅和水，他靠著這食物走了四十晝夜，到了何烈山（19:5-8）。耶和華問：「以利亞啊，你在這裡做甚麼？」他說：「我為耶和華…大發熱心…只剩下我一個人」（19:10）。耶和華說：「你出來站在山上」；「有烈風大作，崩山碎石，耶和華卻不在風中；風後地震，耶和華也不在其中；地震後有火，耶和華也不在火中；火後有微小的聲音」（19:11-12）。以利亞用外衣蒙上臉，出來站在洞口。神吩咐他去膏哈薛、耶戶與以利沙，又說：「我在以色列人中為自己留下七千人，是未曾向巴力屈膝的」（19:18）。以利亞遇見以利沙，把外衣搭在他身上，以利沙離開牛，跟隨他（19:19-21）。",
      en: "Jezebel threatens to kill him; Elijah flees in fear and sits under a juniper tree in the wilderness, asking to die: “It is enough. Now, O Yahweh, take away my life” (19:4). An angel twice touches him and gives him bread and water, and on that food he walks forty days and nights to Horeb (19:5–8). Yahweh asks, “What are you doing here, Elijah?” and he says, “I have been very jealous for Yahweh… and I, even I only, am left” (19:10). Yahweh says, “Go out, and stand on the mountain before Yahweh”; “a great and strong wind tore the mountains, and broke in pieces the rocks… but Yahweh wasn’t in the wind; and after the wind an earthquake; but Yahweh wasn’t in the earthquake; and after the earthquake a fire passed; but Yahweh was not in the fire. After the fire, there was a still small voice” (19:11–12). Elijah wraps his face in his mantle and stands in the cave’s entrance. God sends him to anoint Hazael, Jehu and Elisha, and says, “Yet I reserved seven thousand in Israel, all the knees of which have not bowed to Baal” (19:18). Elijah finds Elisha, throws his mantle over him, and Elisha leaves the oxen and follows him (19:19–21)."
    },
    quote: { ref: "19:12",
      zh: "火後有微小的聲音",
      en: "After the fire, there was a still small voice" },
    keyVerses: ["19:3", "19:4", "19:5", "19:8", "19:9", "19:10", "19:11", "19:12", "19:13", "19:15", "19:18", "19:19"],
    intro: {
      zh: "「火後有微小的聲音。」（19:12）希伯來文 qol demamah daqqah 可譯為「微小的聲音」、「低語」或「寂靜的聲音」。以利亞在何烈山，就是摩西遇見神之處（出 19、33 章），經文有意把他與摩西相提並論。",
      en: "“After the fire, there was a still small voice” (19:12). The Hebrew qol demamah daqqah can be rendered “a still small voice,” “a whisper,” or “a sound of sheer silence.” Elijah is at Horeb, where Moses met God (Exod 19, 33); the text intentionally compares them."
    },
    tip: {
      zh: "「微小的聲音」也可譯為「低語」或「寂靜的聲音」；何烈山就是摩西遇見神之處。",
      en: "“Still small voice” can also be “a whisper” or “a sound of sheer silence”; Horeb is where Moses met God."
    },
    related: ["elijah_the_tishbite", "fire_on_mount_carmel", "widow_of_zarephath", "naboths_vineyard"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "naboths_vineyard", book: "1kings", no: 17, kind: "other", type: "harvest", rarity: 4,
    zh: "拿伯的葡萄園", en: "Naboth’s Vineyard",
    tag: { zh: "你殺了人，又得他的產業嗎？", en: "Have You Killed and Also Taken Possession?" },
    role: { zh: "王權與產業的衝突（21 章）", en: "Royal power against a family inheritance (ch. 21)" },
    ch: [21],
    passages: ["21:1-29"],
    moves: [
      { zh: "我先人的產業", en: "The Inheritance of My Fathers", ref: "21:3",
        dzh: "拿伯對亞哈說：「我敬畏耶和華，萬不敢將我先人留下的產業給你。」",
        den: "Naboth said to Ahab, “May Yahweh forbid me, that I should give the inheritance of my fathers to you!”" },
      { zh: "又得他的產業嗎？", en: "Also Taken Possession?", ref: "21:19",
        dzh: "耶和華如此說：你殺了人，又得他的產業嗎？",
        den: "Have you killed and also taken possession?" }
    ],
    traits: [
      { k: "strength", zh: "拿伯因律法（利 25:23）與敬畏耶和華，拒絕賣祖業（21:3）", en: "Naboth, by the law (Lev 25:23) and fear of Yahweh, refused to sell the ancestral land (21:3)" },
      { k: "weakness", zh: "亞哈任由耶洗別以司法的名義行惡（21:7-14）", en: "Ahab let Jezebel do evil in the name of the law (21:7–14)" }
    ],
    lesson: {
      zh: "耶斯列人拿伯有一個葡萄園，靠近亞哈的宮。亞哈想要這園子作菜園，願意用更好的園子或銀子交換（21:2）。拿伯說：「我敬畏耶和華，萬不敢將我先人留下的產業給你」（21:3），因為利未記 25:23 說地是耶和華的。亞哈「心裡憂悶煩惱」，躺在床上不吃飯（21:4）。耶洗別說：「我必將…拿伯的葡萄園給你」（21:7），以亞哈的名義寫信給耶斯列的長老，叫兩個匪徒作假見證，說拿伯咒罵神與王，百姓用石頭打死他（21:8-14）。亞哈下去得園。耶和華差以利亞去見他：「你殺了人，又得他的產業嗎？…狗在何處舔拿伯的血，也必在何處舔你的血」（21:19）。亞哈撕裂衣服，禁食，耶和華說：因為他自卑，這禍不在他有生之年降下，而到他兒子的時候（21:27-29）。這個故事成為先知對掌權者剝削窮人的代表。",
      en: "Naboth the Jezreelite has a vineyard next to Ahab’s palace. Ahab wants it for a vegetable garden and offers a better vineyard or silver (21:2). Naboth says, “May Yahweh forbid me, that I should give the inheritance of my fathers to you!” (21:3), as Leviticus 25:23 says the land is Yahweh’s. Ahab is “sullen and angry” and lies on his bed refusing to eat (21:4). Jezebel says, “I will give you the vineyard of Naboth the Jezreelite” (21:7), writes letters in his name to the elders of Jezreel, and has two worthless men testify falsely that Naboth cursed God and the king; the people stone him (21:8–14). Ahab goes down to take possession. Yahweh sends Elijah: “Have you killed and also taken possession?… In the place where dogs licked the blood of Naboth shall dogs lick your blood” (21:19). Ahab tears his clothes and fasts, and Yahweh says that because he has humbled himself the evil will not come in his days but in his son’s (21:27–29). The story becomes the prophets’ emblem of the powerful exploiting the poor."
    },
    quote: { ref: "21:3",
      zh: "我敬畏耶和華，萬不敢將我先人留下的產業給你",
      en: "May Yahweh forbid me, that I should give the inheritance of my fathers to you!" },
    keyVerses: ["21:1", "21:3", "21:4", "21:7", "21:8", "21:10", "21:13", "21:19", "21:23", "21:27", "21:29"],
    intro: {
      zh: "「我先人留下的產業。」（21:3）土地是耶和華所賜（利 25:23），所以不可永賣。耶洗別使用兩個見證人（申 19:15）與咒罵神（出 22:28）等法律的形式，使罪看似合法；彌迦書 2:1-2 與以賽亞書 5:8 的先知批評，與這個故事相呼應。",
      en: "“The inheritance of my fathers” (21:3). The land is Yahweh’s gift (Lev 25:23) and may not be sold permanently. Jezebel uses legal forms (two witnesses, Deut 19:15; cursing God, Exod 22:28) to make the crime look lawful; the prophets’ critiques in Micah 2:1–2 and Isaiah 5:8 echo this story."
    },
    tip: {
      zh: "土地是耶和華所賜，不可永賣（利 25:23）；彌迦書 2:1-2 與以賽亞書 5:8 與這個故事相呼應。",
      en: "The land is Yahweh’s gift, not to be sold permanently (Lev 25:23); Micah 2:1–2 and Isaiah 5:8 echo this story."
    },
    related: ["ahab", "jezebel", "elijah_the_tishbite", "micaiah_and_ahabs_death"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "micaiah_and_ahabs_death", book: "1kings", no: 18, kind: "person", type: "vision", rarity: 3,
    zh: "米該雅與亞哈之死", en: "Micaiah and Ahab’s Death",
    tag: { zh: "耶和華對我說甚麼，我就說甚麼", en: "What Yahweh Says to Me, That I Will Speak" },
    role: { zh: "四百個先知中唯一說真話的人（22 章）", en: "The lone true prophet among four hundred (ch. 22)" },
    ch: [22],
    names: ["米該雅"],
    moves: [
      { zh: "我說甚麼", en: "What Yahweh Says", ref: "22:14",
        dzh: "米該雅說：「我指著永生的耶和華起誓，耶和華對我說甚麼，我就說甚麼。」",
        den: "Micaiah said, “As Yahweh lives, what Yahweh says to me, that I will speak.”" },
      { zh: "天上的軍隊", en: "The Heavenly Throne", ref: "22:19",
        dzh: "我看見耶和華坐在寶座上，天上的萬軍侍立在他左右。",
        den: "I saw Yahweh sitting on his throne, and all the army of heaven standing by him on his right hand and on his left." }
    ],
    traits: [
      { k: "strength", zh: "寧可被關進監牢，也不肯說王愛聽的話（22:8, 27）", en: "Preferred prison to saying what the king wanted to hear (22:8, 27)" },
      { k: "identity", zh: "給亞哈看見天上的會議，說明四百先知的「謊言之靈」（22:19-23）", en: "Shows Ahab the heavenly council behind the four hundred prophets’ “lying spirit” (22:19–23)" }
    ],
    lesson: {
      zh: "三年平安之後，亞哈要與猶大王約沙法一同攻取拉末‧基列。約沙法要先求問耶和華；亞哈召集四百個先知，都說「可以上去」（22:6）。約沙法問：「這裡不是還有耶和華的先知嗎？」亞哈說：「還有一個人，是音拉的兒子米該雅…只是我恨他，因為他指著我所說的預言，不說吉語，單說凶言」（22:8）。米該雅先反諷說「上去必得勝」，後來說：「我看見以色列眾人散在山上，如同沒有牧人的羊」（22:17），又說他看見天上的會議，有一個靈說「我去引誘他」，成為四百先知口中的「謊言的靈」（22:19-23）。他被關進監牢，只給少許餅與水。戰爭中，有一人「隨便開弓」，射中亞哈的甲縫；他撐在車上到晚上死去；血流在車中，狗來舔他的血（22:34-38）。",
      en: "After three years of peace, Ahab wants to take Ramoth Gilead with Jehoshaphat of Judah. Jehoshaphat asks to inquire of Yahweh first; Ahab gathers four hundred prophets who all say “Go up” (22:6). Jehoshaphat asks, “Isn’t there here a prophet of Yahweh?” Ahab says, “There is yet one man… Micaiah the son of Imlah; but I hate him, for he does not prophesy good concerning me, but evil” (22:8). Micaiah first says sarcastically, “Go up and prosper,” then, “I saw all Israel scattered on the mountains, as sheep that have no shepherd” (22:17), and describes a heavenly council in which a spirit says “I will entice him” and becomes “a lying spirit in the mouth of all his prophets” (22:19–23). He is put in prison with bread and water. In the battle a man “drew his bow at random” and hit Ahab between the joints of his armor; he is propped in his chariot until evening, and dies; his blood flows into the chariot, and dogs lick it (22:34–38)."
    },
    quote: { ref: "22:14",
      zh: "耶和華對我說甚麼，我就說甚麼",
      en: "what Yahweh says to me, that I will speak" },
    keyVerses: ["22:5", "22:6", "22:8", "22:14", "22:17", "22:19", "22:22", "22:27", "22:34", "22:38"],
    intro: {
      zh: "「耶和華對我說甚麼，我就說甚麼。」（22:14）天上的會議與「謊言的靈」（22:19-23）是難讀的經文，有不同的讀法：神使用「靈」審判已決定拒絕他的亞哈，或是描寫先知得到的幻象；經文也強調米該雅提前警告了。",
      en: "“What Yahweh says to me, that I will speak” (22:14). The heavenly council and the “lying spirit” (22:19–23) is a hard text, read differently: God using a spirit in judgment on Ahab who had already rejected him, or a vision describing the prophets’ situation; the text also stresses that Micaiah warned in advance."
    },
    tip: {
      zh: "天上的會議與「謊言的靈」是難讀的經文，有不同的讀法；米該雅提前警告了亞哈。",
      en: "The heavenly council and the “lying spirit” is a hard text, read differently; Micaiah warned Ahab in advance."
    },
    related: ["ahab", "jezebel", "naboths_vineyard", "elijah_the_tishbite"]
  }

);
