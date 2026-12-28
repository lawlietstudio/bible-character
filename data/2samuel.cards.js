// 聖經人物卡 · 撒母耳記下 (2 Samuel) — book info + cards.
// Verse text comes from data/2samuel.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/2samuel.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Ps 18, 51, 3, 32; 1 Chr 11, 13, 15, 17, 20, 21; 1 Kgs 1–2; Matt 1:6; Luke 1:32–33; Acts 2:30, 13:22–23;
// Heb 1:5) appear in prose only.
// Flagged rather than decided: the "forever" of the Davidic covenant (7:13, 16) and how Jews and Christians read it (a
// line of kings, or a Messiah); Uzzah's death (6:6–7); David and Bathsheba (11:4: "sent… and took her": abuse of power, whether or
// not she consented, which the text does not say); Tamar's assault (13) and David's anger without action (13:21); "Yahweh has
// said to him, 'Curse David'" (16:10) and "Yahweh had ordained to defeat the good counsel of Ahithophel" (17:14) as the
// narrator's theology of events; the seven sons of Saul given to the Gibeonites (21:1–14); "Yahweh moved David" to count
// (24:1) versus "Satan" in 1 Chronicles 21:1; and Elhanan and Goliath (21:19 versus 1 Chr 20:5).

window.BOOKS.push({
  id: "2samuel",
  zh: "撒母耳記下", en: "2 Samuel", abbr: { zh: "撒下", en: "2Sa" },
  chapters: 24,
  order: 10, section: { zh: "歷史書", en: "History" },
  fan: ["davidic_covenant", "david_king_of_israel", "o_absalom_my_son"],
  summary: {
    zh: "撒母耳記下記載大衛作王的歲月。掃羅死後，大衛先在希伯崙作猶大王，七年半後作全以色列的王，奪取錫安，定都耶路撒冷，抬約櫃進城（1–6 章）。耶和華藉拿單與大衛立約：「你的家和你的國必在我面前永遠堅立」（7 章）。大衛的勝仗與對米非波設的恩惠（8–10 章）之後，是全書的轉折：大衛與拔示巴的罪，烏利亞被殺，拿單說「你就是那人！」（11–12 章）。從此，刀劍不離他的家：暗嫩與他瑪、押沙龍的謀殺與叛變、示每的咒罵、押沙龍之死，大衛哀哭：「我兒押沙龍啊！」（13–19 章）。最後幾章（21–24 章）是附錄：基遍人與饑荒、大衛的詩歌與勇士、數點百姓與瘟疫，結束在亞勞拿禾場築壇。這是一本誠實的書：它沒有隱藏大衛的失敗。",
    en: "2 Samuel tells of David’s reign. After Saul’s death David is king of Judah at Hebron, and after seven and a half years king of all Israel; he takes Zion, makes Jerusalem the capital and brings the ark in (chs. 1–6). Through Nathan Yahweh makes a covenant with him: “Your house and your kingdom will be made sure forever before you” (ch. 7). After his victories and his kindness to Mephibosheth (chs. 8–10) comes the turning point: David’s sin with Bathsheba, the killing of Uriah, and Nathan’s “You are the man” (chs. 11–12). From then on the sword never leaves his house: Amnon and Tamar, Absalom’s murder and rebellion, Shimei’s curse, Absalom’s death, and David’s weeping, “My son Absalom!” (chs. 13–19). The last chapters (21–24) are an appendix: the Gibeonites and the famine, David’s poems and warriors, the census and plague, ending with an altar on Araunah’s threshing floor. It is an honest book: it does not hide David’s failures."
  },
  outline: [
    { zh: "掃羅之死的消息；大衛的哀歌", en: "News of Saul’s death; David’s lament" },
    { zh: "大衛在希伯崙作猶大王", en: "David king of Judah at Hebron" },
    { zh: "押尼珥歸順，被約押所殺", en: "Abner defects and is killed by Joab" },
    { zh: "伊施波設被殺", en: "Ish-bosheth murdered" },
    { zh: "大衛作全以色列的王；奪取錫安", en: "David king of all Israel; Zion taken" },
    { zh: "約櫃進入耶路撒冷", en: "The ark brought to Jerusalem" },
    { zh: "耶和華與大衛立約", en: "Yahweh’s covenant with David" },
    { zh: "大衛的勝仗與臣僚", en: "David’s victories and officials" },
    { zh: "大衛善待米非波設", en: "David’s kindness to Mephibosheth" },
    { zh: "與亞捫人與亞蘭人的戰事", en: "War with Ammon and Aram" },
    { zh: "大衛與拔示巴，烏利亞被殺", en: "David and Bathsheba; Uriah killed" },
    { zh: "拿單的責備；孩子死了；所羅門出生", en: "Nathan’s rebuke; the child dies; Solomon born" },
    { zh: "暗嫩與他瑪；押沙龍殺暗嫩", en: "Amnon and Tamar; Absalom kills Amnon" },
    { zh: "提哥亞的婦人；押沙龍回來", en: "The woman of Tekoa; Absalom returns" },
    { zh: "押沙龍叛變，大衛逃出耶路撒冷", en: "Absalom’s rebellion; David flees Jerusalem" },
    { zh: "洗巴與示每；亞希多弗的計謀", en: "Ziba and Shimei; Ahithophel’s counsel" },
    { zh: "戶篩的計謀被採納", en: "Hushai’s counsel accepted" },
    { zh: "押沙龍之死；大衛哀哭", en: "Absalom’s death; David’s mourning" },
    { zh: "大衛回耶路撒冷", en: "David’s return to Jerusalem" },
    { zh: "示巴的叛亂", en: "Sheba’s revolt" },
    { zh: "基遍人與饑荒；大衛的勇士與巨人", en: "The Gibeonites and the famine; warriors and giants" },
    { zh: "大衛的得救之歌", en: "David’s song of deliverance" },
    { zh: "大衛末了的話；勇士名單", en: "David’s last words; the list of mighty men" },
    { zh: "數點百姓；瘟疫；亞勞拿的禾場", en: "The census; the plague; Araunah’s threshing floor" }
  ],
  notes: {
    zh: "小提示：撒母耳記上下原是一卷書。有幾處值得留意：7 章的「永遠」（7:13, 16）在猶太教與基督教傳統中有不同的讀法（王位的世系，或彌賽亞）；22 章與詩篇 18 篇幾乎相同；24:1 說「耶和華激動大衛」數點百姓，歷代志上 21:1 卻說是「撒但」；21:19 說殺歌利亞的是伊勒哈難，歷代志上 20:5 說殺的是拉哈米。11 章拔示巴的事、13 章他瑪的事、21 章基遍人的事都是難讀的經文：經文記載了，並沒有認可。詩篇 51 的標題把這首詩與拿單的責備連在一起。",
    en: "Good to know: 1 and 2 Samuel were originally one scroll. Several things deserve notice: the “forever” of chapter 7 (7:13, 16) is read differently in Jewish and Christian tradition (a line of kings, or a Messiah); chapter 22 is almost the same as Psalm 18; 24:1 says “Yahweh moved David” to count the people, while 1 Chronicles 21:1 says “Satan”; 21:19 says Elhanan killed Goliath, 1 Chronicles 20:5 says he killed Lahmi, Goliath’s brother. The stories of Bathsheba (ch. 11), Tamar (ch. 13) and the Gibeonites (ch. 21) are hard texts: recorded, not approved. The title of Psalm 51 links that psalm to Nathan’s rebuke."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "lament_for_saul_and_jonathan", book: "2samuel", no: 1, kind: "other", type: "love", rarity: 3,
    zh: "大衛的哀歌", en: "David’s Lament",
    tag: { zh: "大英雄何竟死亡", en: "How the Mighty Have Fallen" },
    role: { zh: "為掃羅與約拿單所作的弓歌（1:17-27）", en: "The song of the bow for Saul and Jonathan (1:17–27)" },
    ch: [1],
    passages: ["1:17-27"],
    moves: [
      { zh: "英雄何竟死亡", en: "How the Mighty Have Fallen", ref: "1:19",
        dzh: "歌中說：以色列啊，你尊榮者在山上被殺！大英雄何竟死亡！",
        den: "Your glory, Israel, was slain on your high places! How the mighty have fallen!" },
      { zh: "我兄約拿單", en: "My Brother Jonathan", ref: "1:26",
        dzh: "我兄約拿單哪，我為你悲傷！我甚喜悅你！",
        den: "I am distressed for you, my brother Jonathan. You have been very pleasant to me. Your love to me was wonderful, passing the love of women." }
    ],
    traits: [
      { k: "strength", zh: "對仇敵的死也不幸災樂禍：為追殺他的王哀悼（1:19-24）", en: "No gloating over a foe’s death: mourned the king who hunted him (1:19–24)" },
      { k: "identity", zh: "要人教導猶大人這首「弓歌」（1:18）", en: "Ordered that Judah be taught “the song of the bow” (1:18)" }
    ],
    lesson: {
      zh: "一個亞瑪力人帶著掃羅的冠冕與臂釧來見大衛，自稱是他殺了重傷的掃羅（1:6-10）。大衛沒有高興，撕裂衣服，哀哭禁食，又吩咐殺了那報信的人（1:11-16）。他作了哀歌，吩咐教導猶大人：「以色列啊，你尊榮者在山上被殺！大英雄何竟死亡！」（1:19）他沒有讚美自己，也沒有提掃羅的追殺，只念掃羅的勇猛與慷慨，又說：「我兄約拿單哪，我為你悲傷！我甚喜悅你！你向我發的愛情奇妙非常，過於婦女的愛情」（1:26）。這首歌顯示大衛的心：他沒有靠仇敵的倒下登上王位。",
      en: "An Amalekite brings Saul’s crown and armlet to David, claiming he killed the wounded Saul (1:6–10). David is not glad: he tears his clothes, mourns and fasts, and has the messenger killed (1:11–16). He composes a lament and orders Judah taught: “Your glory, Israel, was slain on your high places! How the mighty have fallen!” (1:19). He does not praise himself or mention Saul’s pursuit but remembers Saul’s bravery and generosity, and says, “I am distressed for you, my brother Jonathan. You have been very pleasant to me. Your love to me was wonderful, passing the love of women” (1:26). The song shows David’s heart: he does not climb to the throne on his enemy’s fall."
    },
    quote: { ref: "1:19",
      zh: "大英雄何竟死亡",
      en: "How the mighty have fallen" },
    keyVerses: ["1:11", "1:12", "1:17", "1:18", "1:19", "1:23", "1:25", "1:26", "1:27"],
    intro: {
      zh: "「大英雄何竟死亡！」（1:19）這首詩引自《雅煞珥書》（1:18），與約書亞記 10:13 同一本書。「過於婦女的愛情」是古代近東盟約忠誠的語言，後世有不同讀法。",
      en: "“How the mighty have fallen!” (1:19). The poem is quoted from the Book of Jashar (1:18), the same book as Joshua 10:13. “Passing the love of women” is the language of covenant loyalty in the ancient Near East and has been read differently by later readers."
    },
    tip: {
      zh: "這首詩引自《雅煞珥書》（1:18），與約書亞記 10:13 是同一本書。",
      en: "The poem is quoted from the Book of Jashar (1:18), the same book as Joshua 10:13."
    },
    related: ["david_king_of_israel", "abner", "mephibosheth", "davids_mighty_men"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "david_king_of_israel", book: "2samuel", no: 2, kind: "person", type: "power", rarity: 5,
    zh: "大衛王", en: "King David",
    tag: { zh: "耶和華與他同在", en: "Yahweh Was with Him" },
    role: { zh: "從希伯崙到耶路撒冷的王（2–8、23 章）", en: "The king from Hebron to Jerusalem (chs. 2–8, 23)" },
    ch: [2, 5, 8, 23],
    passages: ["2:1-7", "5:1-12", "8:1-15", "23:1-7"],
    moves: [
      { zh: "在希伯崙立約", en: "A Covenant at Hebron", ref: "5:3",
        dzh: "大衛在希伯崙耶和華面前與他們立約，他們就膏大衛作以色列的王。",
        den: "king David made a covenant with them in Hebron before Yahweh; and they anointed David king over Israel." },
      { zh: "秉公行義", en: "Justice and Righteousness", ref: "8:15",
        dzh: "大衛作以色列眾人的王，又向眾民秉公行義。",
        den: "David reigned over all Israel; and David executed justice and righteousness for all his people." }
    ],
    traits: [
      { k: "strength", zh: "「耶和華─萬軍之神與他同在」，日見強盛（5:10）", en: "“Yahweh, the God of Armies, was with him,” so he grew greater and greater (5:10)" },
      { k: "weakness", zh: "他的罪在 11 章後，成為王朝一直的陰影（12:10）", en: "His sin in chapter 11 casts a long shadow over his house (12:10)" }
    ],
    lesson: {
      zh: "掃羅死後，大衛問耶和華，上到希伯崙，猶大人膏他作猶大的王（2:1-4）。七年半後，以色列的長老都到希伯崙來，「大衛在希伯崙耶和華面前與他們立約，他們就膏大衛作以色列的王」（5:3）。他三十歲登基，在位四十年（5:4）。他攻取耶布斯人的錫安，那就是大衛的城，定都耶路撒冷（5:6-9）。「大衛日見強盛，因為耶和華─萬軍之神與他同在」（5:10）。他的勝仗與公義（8 章），以及他的最後之言：「那以公義治理人民的，敬畏神執掌權柄，他必像日出的晨光」（23:3-4），顯示聖經裡的理想君王。但他也是犯了大罪的人（11 章）。使徒行傳 13:22 說：「我尋得耶西的兒子大衛，他是合我心意的人」。",
      en: "After Saul’s death David inquires of Yahweh, goes up to Hebron, and the men of Judah anoint him king of Judah (2:1–4). Seven and a half years later all the elders of Israel come to Hebron: “king David made a covenant with them in Hebron before Yahweh; and they anointed David king over Israel” (5:3). He is thirty when he begins to reign, and reigns forty years (5:4). He takes the Jebusite stronghold of Zion, “David’s city,” and makes Jerusalem his capital (5:6–9). “David grew greater and greater; for Yahweh, the God of Armies, was with him” (5:10). His victories and justice (ch. 8), and his last words, “One who rules over men righteously, who rules in the fear of God, shall be as the light of the morning” (23:3–4), show the Bible’s ideal king. But he is also a man who sinned greatly (ch. 11). Acts 13:22 says, “I have found David the son of Jesse, a man after my heart.”"
    },
    quote: { ref: "5:10",
      zh: "大衛日見強盛，因為耶和華─萬軍之神與他同在",
      en: "David grew greater and greater; for Yahweh, the God of Armies, was with him" },
    keyVerses: ["2:4", "5:3", "5:4", "5:7", "5:10", "7:18", "8:15", "9:1", "12:13", "22:2", "23:1", "23:3"],
    intro: {
      zh: "「大衛日見強盛。」（5:10）大衛是舊約最重要的人物之一：他是「耶西的兒子」、詩人、戰士、王，他的名字在新約出現約六十次（太 1:1）。聖經對他的描寫既有理想也有缺點，這是它對「人」的誠實。",
      en: "“David grew greater and greater” (5:10). David is among the Old Testament’s most important figures: son of Jesse, poet, warrior, king; his name appears about sixty times in the New Testament (Matt 1:1). Scripture’s portrait has both ideals and flaws, honest about human beings."
    },
    tip: {
      zh: "「大衛的城」指錫安；大衛的名字在新約出現約六十次（太 1:1）。",
      en: "“The city of David” is Zion; David’s name appears about sixty times in the New Testament (Matt 1:1)."
    },
    related: ["davidic_covenant", "ark_comes_to_jerusalem", "joab", "davids_song_of_deliverance"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "abner", book: "2samuel", no: 3, kind: "person", type: "power", rarity: 2,
    zh: "押尼珥", en: "Abner",
    tag: { zh: "死了一位大丈夫", en: "A Great Man Has Fallen" },
    role: { zh: "掃羅的元帥，被約押刺死（2–4 章）", en: "Saul’s commander, killed by Joab (chs. 2–4)" },
    ch: [2, 3, 4],
    names: ["押尼珥"],
    moves: [
      { zh: "長久的戰爭", en: "A Long War", ref: "3:1",
        dzh: "掃羅家和大衛家爭戰許久。大衛家日見強盛；掃羅家日見衰弱。",
        den: "Now there was long war between Saul’s house and David’s house. David grew stronger and stronger, but Saul’s house grew weaker and weaker." },
      { zh: "在城門被殺", en: "Struck at the Gate", ref: "3:27",
        dzh: "約押領他到城門的甕洞，假作要與他說機密話，就在那裡刺透他的肚腹。",
        den: "Joab took him aside into the middle of the gate to speak with him quietly, and struck him there in the body, so that he died" }
    ],
    traits: [
      { k: "strength", zh: "最後轉向大衛，要把以色列歸給他（3:12, 21）", en: "At last turned to David to bring Israel over to him (3:12, 21)" },
      { k: "weakness", zh: "曾殺了約押的兄弟亞撒黑，結下血仇（2:23）", en: "Had killed Joab’s brother Asahel, creating a blood feud (2:23)" }
    ],
    lesson: {
      zh: "押尼珥是掃羅的堂兄與元帥。掃羅死後，他擁立掃羅的兒子伊施波設作王，與大衛家爭戰許久（2:8-9；3:1）。他在逃跑時殺了約押的兄弟亞撒黑（2:23）。後來他與伊施波設反目，派人對大衛說：「我必幫助你，使以色列人都歸順你」（3:12）。大衛與他立了和平。他離開時，約押從外面回來，召回押尼珥，在希伯崙城門「假作要與他說機密話，就在那裡刺透他的肚腹」（3:27），為弟兄報仇。大衛公開哀悼，跟在棺後走，說：「你們豈不知今日以色列人中死了一個作元帥的大丈夫嗎？」（3:38）大衛立刻與這件事劃清了界限，但終其一生沒有懲辦約押。",
      en: "Abner was Saul’s cousin and commander. After Saul’s death he made Saul’s son Ish-bosheth king, and there was long war with David’s house (2:8–9; 3:1). In the rout he had killed Joab’s brother Asahel (2:23). Later, falling out with Ish-bosheth, he sends word to David: “I will help you bring all Israel to you” (3:12). David makes peace with him. After Abner leaves, Joab returns, has Abner called back, and at the gate of Hebron “took him aside into the middle of the gate to speak with him quietly, and struck him there in the body, so that he died,” for his brother’s blood (3:27). David mourns publicly, walking behind the bier, and says, “Don’t you know that there a prince and a great man has fallen today in Israel?” (3:38). He at once distances himself from the deed, but never punishes Joab in his lifetime."
    },
    quote: { ref: "3:38",
      zh: "今日以色列人中死了一個作元帥的大丈夫",
      en: "a prince and a great man has fallen today in Israel" },
    keyVerses: ["2:8", "2:23", "3:1", "3:12", "3:21", "3:27", "3:31", "3:38", "4:1"],
    intro: {
      zh: "「死了一個作元帥的大丈夫。」（3:38）押尼珥與約押的結怨，說明了血仇的循環；亞撒黑的死（2:23）與押尼珥的死（3:27）相連。大衛對約押的處置，要等到列王紀上 2:5-6 才有交代。",
      en: "“A prince and a great man has fallen” (3:38). The feud between Abner and Joab shows the cycle of blood vengeance: Asahel’s death (2:23) and Abner’s (3:27) are linked. David’s dealing with Joab waits until 1 Kings 2:5–6."
    },
    tip: {
      zh: "大衛對約押的處置要等到列王紀上 2:5-6；亞撒黑與押尼珥的死相連。",
      en: "David’s reckoning with Joab comes in 1 Kings 2:5–6; the deaths of Asahel and Abner are linked."
    },
    related: ["joab", "david_king_of_israel", "lament_for_saul_and_jonathan", "mephibosheth"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "joab", book: "2samuel", no: 4, kind: "person", type: "power", rarity: 3,
    zh: "約押", en: "Joab",
    tag: { zh: "大衛的元帥，也是他的重擔", en: "David’s Commander and Burden" },
    role: { zh: "洗魯雅的兒子，大衛軍隊的統帥（2–24 章）", en: "Son of Zeruiah and commander of David’s army (chs. 2–24)" },
    ch: [2, 3, 8, 10, 11, 12, 14, 17, 18, 19, 20, 23, 24],
    names: ["約押"],
    moves: [
      { zh: "當剛強", en: "Be Courageous", ref: "10:12",
        dzh: "我們都當剛強，為本國的民和神的城邑作大丈夫。",
        den: "Be courageous, and let us be strong for our people, and for the cities of our God; and may Yahweh do what seems good to him." },
      { zh: "刺透押沙龍", en: "The Three Darts", ref: "18:14",
        dzh: "約押手拿三杆短槍，趁押沙龍在橡樹上還活著，就刺透他的心。",
        den: "He took three darts in his hand, and thrust them through the heart of Absalom, while he was yet alive in the middle of the oak." }
    ],
    traits: [
      { k: "strength", zh: "能幹的將軍：勇敢、決斷，敢於對王直言（10:12；19:5-7）", en: "A capable general: brave, decisive, and willing to speak bluntly to the king (10:12; 19:5–7)" },
      { k: "weakness", zh: "殺了押尼珥與亞瑪撒，也違背王的命令殺了押沙龍（3:27；18:14；20:10）", en: "Killed Abner and Amasa, and Absalom against the king’s order (3:27; 18:14; 20:10)" }
    ],
    lesson: {
      zh: "約押是大衛姊妹洗魯雅的兒子。他在 2 章以後一直是大衛的元帥。亞捫人戰事中，他對兄弟亞比篩說：「我們都當剛強，為本國的民和神的城邑作大丈夫。願耶和華憑他的意旨而行！」（10:12）大衛差他圍拉巴時，也是他轉達了烏利亞被殺的消息（11 章）。他殺了押尼珥（3:27）、押沙龍（18:14），又殺了亞瑪撒（20:10）。在押沙龍死後，大衛哀哭，約押直言責備他：「你今日使你一切的僕人羞愧」（19:5）。大衛死前，吩咐所羅門不要讓他平安下到陰間（王上 2:5-6）。他是一個有能力、卻使大衛的家蒙羞的人。",
      en: "Joab is the son of David’s sister Zeruiah, and from chapter 2 on David’s commander. In the Ammonite war he tells his brother Abishai, “Be courageous, and let us be strong for our people, and for the cities of our God; and may Yahweh do what seems good to him” (10:12); at Rabbah it is Joab who handles the Uriah affair (ch. 11). He kills Abner (3:27), Absalom (18:14) and Amasa (20:10). After Absalom’s death, when David weeps, Joab bluntly rebukes him: “You have shamed the faces of all your servants today” (19:5). On his deathbed David tells Solomon not to let Joab go down to Sheol in peace (1 Kgs 2:5–6). A capable man who also brought shame on David’s house."
    },
    quote: { ref: "10:12",
      zh: "我們都當剛強，為本國的民和神的城邑作大丈夫",
      en: "Be courageous, and let us be strong for our people, and for the cities of our God" },
    keyVerses: ["2:13", "3:27", "10:12", "11:1", "11:14", "14:1", "18:14", "19:5", "20:10", "24:3"],
    intro: {
      zh: "「我們都當剛強。」（10:12）約押的故事問：一位有用的、卻殘忍的人，一個領袖要如何處置。大衛說「這些洗魯雅的兒子太剛強，我制伏不了他們」（3:39）。",
      en: "“Be courageous” (10:12). Joab’s story asks how a leader should deal with a useful but ruthless man. David says, “these men the sons of Zeruiah are too hard for me” (3:39)."
    },
    tip: {
      zh: "大衛承認「洗魯雅的兒子太剛強，我制伏不了」（3:39）；約押最後被所羅門處決（王上 2:28-34）。",
      en: "David admits “the sons of Zeruiah are too hard for me” (3:39); Joab is finally executed under Solomon (1 Kgs 2:28–34)."
    },
    related: ["abner", "absalom", "david_king_of_israel", "uriah_the_hittite"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "ark_comes_to_jerusalem", book: "2samuel", no: 5, kind: "other", type: "power", rarity: 3,
    zh: "約櫃進耶路撒冷", en: "The Ark Comes to Jerusalem",
    tag: { zh: "在耶和華面前極力跳舞", en: "Dancing Before Yahweh with All His Might" },
    role: { zh: "烏撒之死與大衛的舞蹈（6 章）", en: "Uzzah’s death and David’s dancing (ch. 6)" },
    ch: [6],
    passages: ["6:1-23"],
    moves: [
      { zh: "烏撒", en: "Uzzah", ref: "6:7",
        dzh: "神耶和華向烏撒發怒，因這錯誤擊殺他，他就死在神的約櫃旁。",
        den: "Yahweh’s anger burned against Uzzah; and God struck him there for his error; and he died there by God’s ark." },
      { zh: "極力跳舞", en: "With All His Might", ref: "6:14",
        dzh: "大衛穿著細麻布的以弗得，在耶和華面前極力跳舞。",
        den: "David danced before Yahweh with all his might; and David was clothed in a linen ephod." }
    ],
    traits: [
      { k: "strength", zh: "大衛把神放在首都的中心，歡樂敬拜（6:12-15）", en: "David puts God at the center of the capital and worships with joy (6:12–15)" },
      { k: "weakness", zh: "第一次運送時，用牛車而不是按規矩用人抬（6:3；民 4:15）", en: "The first attempt used an ox cart rather than the prescribed bearers (6:3; Num 4:15)" }
    ],
    lesson: {
      zh: "大衛要把約櫃從基列‧耶琳運進耶路撒冷，用新車載著。到了拿艮的禾場，牛失前蹄，烏撒伸手扶住約櫃，「神耶和華向烏撒發怒，因這錯誤擊殺他」（6:6-7）。大衛又憤又懼，把約櫃暫放在俄別‧以東家三個月（6:8-11）。第二次，他按規矩（用人抬、獻祭）把約櫃送進大衛城，「在耶和華面前極力跳舞」，穿細麻布的以弗得（6:14）。掃羅的女兒米甲從窗戶看見，「心裡就輕視他」（6:16）；大衛說，他要在耶和華面前更加卑微（6:21-22）。「米甲，直到死日，沒有生養兒女」（6:23）。烏撒的死令人不安，經文說是「錯誤」（shal），有人認為是碰觸聖物的規矩（民 4:15），有人認為是不順服的象徵，也有人覺得難以明白。",
      en: "David has the ark carried from Kiriath Jearim to Jerusalem on a new cart. At the threshing floor of Nacon the oxen stumble, Uzzah reaches out to steady the ark, and “Yahweh’s anger burned against Uzzah; and God struck him there for his error” (6:6–7). David is angry and afraid and leaves the ark with Obed-Edom for three months (6:8–11). The second time he does it by the rules (bearers, sacrifices) and the ark enters the city of David, with David “danc[ing] before Yahweh with all his might,” clothed in a linen ephod (6:14). Michal, Saul’s daughter, looks from a window and “despised him in her heart” (6:16); David says he will be even more lowly before Yahweh (6:21–22). “Michal the daughter of Saul had no child to the day of her death” (6:23). Uzzah’s death is disturbing; the text calls it his “error”; some link it to the rule against touching holy things (Num 4:15), some read it as a sign about obedience, and some find it hard to understand."
    },
    quote: { ref: "6:14",
      zh: "大衛穿著細麻布的以弗得，在耶和華面前極力跳舞",
      en: "David danced before Yahweh with all his might" },
    keyVerses: ["6:2", "6:3", "6:6", "6:7", "6:9", "6:12", "6:14", "6:16", "6:21", "6:23"],
    intro: {
      zh: "「在耶和華面前極力跳舞。」（6:14）烏撒的死是舊約的難題之一，與利未記 10 章拿答、亞比戶的故事有相似之處。歷代志上 13、15 章也記載了這個故事，並說明第二次是由利未人抬的（代上 15:2）。",
      en: "“David danced before Yahweh with all his might” (6:14). Uzzah’s death is one of the Old Testament’s difficulties, with parallels to Nadab and Abihu in Leviticus 10. 1 Chronicles 13 and 15 also tell it and make clear the second time Levites carried the ark (1 Chr 15:2)."
    },
    tip: {
      zh: "烏撒之死與利未記 10 章拿答、亞比戶相似；歷代志上 15:2 說明第二次是由利未人抬約櫃。",
      en: "Uzzah’s death resembles Nadab and Abihu in Leviticus 10; 1 Chronicles 15:2 explains that Levites carried the ark the second time."
    },
    related: ["david_king_of_israel", "davidic_covenant", "davids_song_of_deliverance", "davids_mighty_men"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "davidic_covenant", book: "2samuel", no: 6, kind: "other", type: "vision", rarity: 6,
    zh: "與大衛立的約", en: "The Davidic Covenant",
    tag: { zh: "你的國位必堅定，直到永遠", en: "Your Throne Will Be Established Forever" },
    role: { zh: "耶和華藉拿單對大衛的應許（7 章）", en: "Yahweh’s promise to David through Nathan (ch. 7)" },
    ch: [7],
    passages: ["7:1-17", "7:18-29"],
    moves: [
      { zh: "我要作他的父", en: "I Will Be His Father", ref: "7:14",
        dzh: "我要作他的父，他要作我的子；他若犯了罪，我必用人的杖責打他。",
        den: "I will be his father, and he will be my son. If he commits iniquity, I will chasten him with the rod of men, and with the stripes of the children of men" },
      { zh: "永遠堅立", en: "Sure Forever", ref: "7:16",
        dzh: "你的國位也必堅定，直到永遠。",
        den: "Your house and your kingdom will be made sure forever before you. Your throne will be established forever." }
    ],
    traits: [
      { k: "strength", zh: "大衛要為神建殿，神卻說「我必為你建立家室」（7:2, 11）", en: "David wanted to build God a house; God says “Yahweh will make you a house” (7:2, 11)" },
      { k: "identity", zh: "後代若犯罪會被管教，但恩典不會收回（7:14-15）", en: "A descendant who sins will be disciplined, but loving kindness won’t be removed (7:14–15)" }
    ],
    lesson: {
      zh: "大衛住在香柏木的宮裡，想給耶和華建殿。拿單先說可以，當夜耶和華卻對他說：不是你建殿給我，而是「耶和華應許你，必為你建立家室」（7:11）。應許包括：使大衛得大名（7:9）；使他的後裔接續他的位，他必為我的名建造殿宇（7:12-13）；「我要作他的父，他要作我的子」，若犯了罪，必管教他，「但我的慈愛仍不離開他」（7:14-15）；「你的家和你的國必在我面前永遠堅立。你的國位也必堅定，直到永遠」（7:16）。大衛進去坐在耶和華面前，說：「主耶和華啊，我是誰？我的家算甚麼？你竟使我到這地步呢？」（7:18）。這個應許貫穿整本舊約，在新約被用在耶穌身上（路 1:32-33；徒 2:30；來 1:5）；猶太教傳統讀為王朝的世系與彌賽亞的盼望。",
      en: "David, living in a cedar house, wants to build Yahweh a house. Nathan first says go ahead, but that night Yahweh tells him it is not David who will build for him but “Yahweh will make you a house” (7:11). The promise includes: a great name for David (7:9); an offspring to succeed him who will “build a house for my name” (7:12–13); “I will be his father, and he will be my son,” who if he sins will be chastened, “but my loving kindness will not depart from him” (7:14–15); “Your house and your kingdom will be made sure forever before you. Your throne will be established forever” (7:16). David goes in, sits before Yahweh and says, “Who am I, Lord Yahweh, and what is my house, that you have brought me this far?” (7:18). The promise runs through the Old Testament and is applied to Jesus in the New (Luke 1:32–33; Acts 2:30; Heb 1:5); Jewish tradition reads it as a dynasty and a messianic hope."
    },
    quote: { ref: "7:16",
      zh: "你的國位也必堅定，直到永遠",
      en: "Your house and your kingdom will be made sure forever before you" },
    keyVerses: ["7:1", "7:2", "7:5", "7:8", "7:9", "7:11", "7:12", "7:13", "7:14", "7:15", "7:16", "7:18", "7:29"],
    intro: {
      zh: "「你的家和你的國必在我面前永遠堅立。」（7:16）「家」一詞在這裡雙關：大衛要建「殿」（house），神要建大衛的「家」（house/dynasty）。詩篇 89 與 132 篇回顧這個約，歷代志上 17 章是平行記載；「永遠」的意思，在王朝被擄後，成為先知所盼望的。",
      en: "“Your house and your kingdom will be made sure forever” (7:16). “House” is a pun: David wants to build a “house” (temple), God will build David a “house” (dynasty). Psalms 89 and 132 look back to the covenant, and 1 Chronicles 17 is the parallel; what “forever” means became, after the dynasty ended in exile, the prophets’ hope."
    },
    tip: {
      zh: "「家」一詞雙關（殿宇與王朝）；歷代志上 17 章是平行記載；「永遠」在被擄後成為先知的盼望。",
      en: "“House” puns temple and dynasty; 1 Chronicles 17 is the parallel; “forever” became the prophets’ hope after the exile."
    },
    related: ["david_king_of_israel", "nathan_you_are_the_man", "davids_song_of_deliverance", "ark_comes_to_jerusalem"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "mephibosheth", book: "2samuel", no: 7, kind: "person", type: "love", rarity: 3,
    zh: "米非波設", en: "Mephibosheth",
    tag: { zh: "因約拿單的緣故施恩", en: "Kindness for Jonathan’s Sake" },
    role: { zh: "約拿單的瘸腿兒子，與大衛同席（9 章）", en: "Jonathan’s lame son, who ate at David’s table (ch. 9)" },
    ch: [4, 9, 16, 19, 21],
    names: ["米非波設"],
    moves: [
      { zh: "因約拿單的緣故", en: "For Jonathan’s Sake", ref: "9:7",
        dzh: "我必因你父親約拿單的緣故施恩與你，將你祖父掃羅的一切田地都歸還你。",
        den: "I will surely show you kindness for Jonathan your father’s sake, and will restore to you all the land of Saul your father." },
      { zh: "如死狗一般", en: "Such a Dead Dog", ref: "9:8",
        dzh: "米非波設又叩拜，說：「僕人算甚麼，不過如死狗一般。」",
        den: "He bowed down, and said, “What is your servant, that you should look at such a dead dog as I am?”" }
    ],
    traits: [
      { k: "strength", zh: "被君王找回、恩待，不是因為他有什麼，而是因為約拿單（9:7）", en: "Sought out and shown kindness not for what he was but for Jonathan (9:7)" },
      { k: "weakness", zh: "兩腿瘸，被稱為「死狗」，在王族中處於邊緣（4:4；9:8）", en: "Lame in both feet, calling himself a “dead dog,” on the edge of the royal family (4:4; 9:8)" }
    ],
    lesson: {
      zh: "掃羅的孫子米非波設，五歲時聽見父親約拿單與祖父的死訊，乳母抱著他逃跑，掉在地上，成了瘸腿（4:4）。大衛作王後問：「掃羅家還有剩下的人沒有？我要因約拿單的緣故向他施恩」（9:1）。有人告訴他米非波設住在羅‧底巴。大衛對他說：「你不要懼怕，我必因你父親約拿單的緣故施恩與你，將你祖父掃羅的一切田地都歸還你；你也可以常與我同席吃飯」（9:7）。他回答：「僕人算甚麼，不過如死狗一般」（9:8）。「於是米非波設住在耶路撒冷，常與王同席吃飯。他兩腿都是瘸的」（9:13）。這是恩典的圖畫：一位王，因一個過去的約，善待一個無力的人。後來押沙龍叛變時，洗巴的說法使這個故事變得複雜（16:1-4；19:24-30）。",
      en: "Saul’s grandson Mephibosheth was five when news came of the deaths of his father Jonathan and grandfather; his nurse picked him up and fled, dropped him, and he became lame (4:4). When David is king he asks, “Is there yet any who is left of Saul’s house, that I may show him kindness for Jonathan’s sake?” (9:1). He is told of Mephibosheth, in Lo Debar. David says to him, “Don’t be afraid; for I will surely show you kindness for Jonathan your father’s sake, and will restore to you all the land of Saul your father. You will eat bread at my table continually” (9:7). He answers, “What is your servant, that you should look at such a dead dog as I am?” (9:8). “So Mephibosheth lived in Jerusalem; for he ate continually at the king’s table. He was lame in both his feet” (9:13). A picture of grace: a king, because of an old covenant, shows kindness to a helpless man. During Absalom’s revolt Ziba’s account complicates the story (16:1–4; 19:24–30)."
    },
    quote: { ref: "9:7",
      zh: "我必因你父親約拿單的緣故施恩與你",
      en: "I will surely show you kindness for Jonathan your father’s sake" },
    keyVerses: ["4:4", "9:1", "9:3", "9:7", "9:8", "9:11", "9:13", "16:3", "19:24", "21:7"],
    intro: {
      zh: "「我必因你父親約拿單的緣故施恩與你。」（9:7）米非波設在別處又叫「米利巴力」（代上 8:34）。洗巴說他「留在耶路撒冷，盼望復國」（16:3），而米非波設說自己被洗巴所騙（19:26），大衛如何裁決（19:29），有不同看法。",
      en: "“I will surely show you kindness for Jonathan your father’s sake” (9:7). He is also called Merib-baal (1 Chr 8:34). Ziba says he stayed in Jerusalem hoping to regain the kingdom (16:3), while Mephibosheth says Ziba deceived him (19:26); how David judged it (19:29) is seen differently."
    },
    tip: {
      zh: "米非波設在歷代志上 8:34 又叫「米利巴力」；洗巴與米非波設的說法不同，大衛如何裁決有不同看法。",
      en: "Mephibosheth is also called Merib-baal (1 Chr 8:34); Ziba’s and his accounts differ, and David’s ruling is seen differently."
    },
    related: ["lament_for_saul_and_jonathan", "abner", "david_king_of_israel", "shimei_curses_david"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "bathsheba", book: "2samuel", no: 8, kind: "person", type: "love", rarity: 3,
    zh: "拔示巴", en: "Bathsheba",
    tag: { zh: "烏利亞的妻，所羅門的母", en: "Wife of Uriah, Mother of Solomon" },
    role: { zh: "大衛所召去的婦人（11–12 章）", en: "The woman David sent for (chs. 11–12)" },
    ch: [11, 12],
    names: ["拔示巴"],
    moves: [
      { zh: "差人接她", en: "David Took Her", ref: "11:4",
        dzh: "大衛差人去，將婦人接來；她來了，大衛與她同房，她就回家去了。",
        den: "David sent messengers, and took her; and she came in to him, and he lay with her (for she was purified from her uncleanness); and she returned to her house." },
      { zh: "所羅門", en: "Solomon", ref: "12:24",
        dzh: "大衛安慰他的妻拔示巴，與她同寢，她就生了兒子，給他起名叫所羅門。",
        den: "David comforted Bathsheba his wife, and went in to her, and lay with her. She bore a son, and he called his name Solomon." }
    ],
    traits: [
      { k: "weakness", zh: "在王的權力面前，她沒有選擇的餘地（11:4）", en: "Before the king’s power, she had little room to choose (11:4)" },
      { k: "identity", zh: "後來成為王母，在列王紀上 1–2 章為所羅門爭取（王上 1:15-31）", en: "Later queen mother, who pressed Solomon’s claim (1 Kgs 1:15–31)" }
    ],
    lesson: {
      zh: "「到列王出戰的時候」，大衛卻留在耶路撒冷（11:1）。傍晚，他從王宮平頂上看見一個婦人沐浴，「容貌甚美」（11:2），打聽之後知道她是赫人烏利亞的妻拔示巴。「大衛差人去，將婦人接來…大衛與她同房」（11:4）。經文沒有說她是否同意，也沒有說她的感受；但說話的方式（王「差人」「接」她）顯示權力的不對等。她懷孕了。大衛想盡辦法掩蓋，最後使烏利亞被殺。她為丈夫哀哭，之後被接進王宮；「但大衛所行的這事，耶和華甚不喜悅」（11:27）。她生的第一個孩子死了；她再生所羅門，「耶和華也喜愛他」（12:24-25）。馬太福音 1:6 把她列在耶穌家譜中，稱她為「烏利亞的妻子」。",
      en: "“At the time when kings go out” David stays in Jerusalem (11:1). One evening he sees from the roof a woman bathing, “very beautiful to look at” (11:2), inquires, and learns she is Bathsheba, wife of Uriah the Hittite. “David sent messengers, and took her; and she came in to him, and he lay with her” (11:4). The text doesn’t say whether she consented or how she felt; but the way it speaks (the king “sent” and “took”) shows the imbalance of power. She conceives. David works to cover it up and finally has Uriah killed. She mourns her husband and is brought into the palace; “But the thing that David had done displeased Yahweh” (11:27). Her first child dies; she bears Solomon, “Yahweh loved him” (12:24–25). Matthew 1:6 lists her in Jesus’ genealogy as “the wife of Uriah.”"
    },
    quote: { ref: "12:24",
      zh: "大衛安慰他的妻拔示巴",
      en: "David comforted Bathsheba his wife" },
    keyVerses: ["11:2", "11:3", "11:4", "11:5", "11:26", "11:27", "12:15", "12:24", "12:25"],
    intro: {
      zh: "「大衛差人去，將婦人接來。」（11:4）這個故事不是「勾引」的故事：拿單的比喻（12:1-6）把拔示巴比作被奪走的小母羊，而非同謀。詩篇 51 的標題把這首悔罪詩與這件事連在一起。拔示巴是「以連的女兒」；亞希多弗（15:12）是她的祖父（23:34），有人推測這與他後來背叛大衛有關。",
      en: "“David sent messengers, and took her” (11:4). This is not a story of “seduction”: Nathan’s parable (12:1–6) pictures Bathsheba as the lamb taken, not an accomplice. The title of Psalm 51 ties that penitential psalm to this event. She is “the daughter of Eliam”; Ahithophel (15:12) is likely her grandfather (23:34), which some speculate relates to his later betrayal."
    },
    tip: {
      zh: "拿單的比喻把拔示巴比作被奪走的小母羊；亞希多弗可能是她的祖父（11:3；23:34）。",
      en: "Nathan’s parable pictures her as the lamb taken; Ahithophel may be her grandfather (11:3; 23:34)."
    },
    related: ["uriah_the_hittite", "nathan_you_are_the_man", "david_king_of_israel", "absalom"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "uriah_the_hittite", book: "2samuel", no: 9, kind: "person", type: "faith", rarity: 3,
    zh: "赫人烏利亞", en: "Uriah the Hittite",
    tag: { zh: "我豈可回家吃喝呢？", en: "Shall I Go into My House to Eat?" },
    role: { zh: "忠誠的勇士，被大衛設計害死（11 章）", en: "The loyal soldier whom David had killed (ch. 11)" },
    ch: [11, 12, 23],
    names: ["烏利亞"],
    moves: [
      { zh: "我豈可回家？", en: "Shall I Go Home?", ref: "11:11",
        dzh: "約櫃和以色列與猶大兵都住在棚裡，我豈可回家吃喝、與妻子同寢呢？",
        den: "The ark, Israel, and Judah, are staying in tents… Shall I then go into my house to eat and to drink, and to lie with my wife?" },
      { zh: "帶著自己的死刑令", en: "Carrying His Own Death Order", ref: "11:15",
        dzh: "要派烏利亞前進，到陣勢極險之處，你們便退後，使他被殺。",
        den: "Send Uriah to the forefront of the hottest battle, and retreat from him, that he may be struck, and die." }
    ],
    traits: [
      { k: "strength", zh: "寧願與士兵同甘苦，不肯享受家中安樂（11:11）", en: "Would not enjoy home comfort while his comrades were in the field (11:11)" },
      { k: "identity", zh: "「赫人」，是外族而忠於以色列的神與王（11:3；23:39）", en: "A “Hittite,” a foreigner loyal to Israel’s God and king (11:3; 23:39)" }
    ],
    lesson: {
      zh: "大衛得知拔示巴懷孕，把烏利亞從戰場召回，想要他回家與妻子同房，掩蓋這件事。烏利亞卻說：「約櫃和以色列與猶大兵都住在棚裡，我主約押和我主的僕人都在田野安營，我豈可回家吃喝、與妻子同寢呢？」（11:11）大衛把他灌醉，他仍不回家。大衛於是寫信給約押，叫烏利亞自己帶著信，上面寫著：「要派烏利亞前進，到陣勢極險之處，你們便退後，使他被殺」（11:14-15）。烏利亞就這樣死了。他在大衛的勇士名單中也有名字（23:39）。他是整件事中最清白、最忠誠的人。他被大衛殺害，「你借亞捫人的刀殺害赫人烏利亞」（12:9）。",
      en: "When David learns Bathsheba is pregnant, he recalls Uriah from the front hoping he will go home and sleep with his wife, hiding the matter. But Uriah says, “The ark, Israel, and Judah, are staying in tents; and my lord Joab and the servants of my lord, are encamped in the open field. Shall I then go into my house to eat and to drink, and to lie with my wife?” (11:11). David gets him drunk, yet he still does not go home. David then writes to Joab, and Uriah himself carries the letter: “Send Uriah to the forefront of the hottest battle, and retreat from him, that he may be struck, and die” (11:14–15). Uriah dies. His name appears in David’s list of mighty men (23:39). He is the most innocent and loyal person in the whole affair. “You have struck Uriah the Hittite with the sword” (12:9)."
    },
    quote: { ref: "11:11",
      zh: "我豈可回家吃喝、與妻子同寢呢",
      en: "Shall I then go into my house to eat and to drink" },
    keyVerses: ["11:3", "11:6", "11:11", "11:12", "11:14", "11:15", "11:17", "11:24", "12:9", "23:39"],
    intro: {
      zh: "「我豈可回家吃喝？」（11:11）烏利亞是「赫人」（外族人），卻表現出比以色列王更多的忠誠。馬太福音 1:6 在耶穌的家譜裡特意稱拔示巴為「烏利亞的妻子」，沒有讓人忘記。",
      en: "“Shall I then go into my house to eat and to drink?” (11:11). Uriah is a “Hittite” (a foreigner) yet shows more loyalty than Israel’s king. Matthew 1:6 in Jesus’ genealogy deliberately calls Bathsheba “the wife of Uriah,” not letting it be forgotten."
    },
    tip: {
      zh: "馬太福音 1:6 在耶穌家譜中特別稱拔示巴為「烏利亞的妻子」；烏利亞是外族人。",
      en: "Matthew 1:6 deliberately calls Bathsheba “the wife of Uriah” in Jesus’ genealogy; Uriah was a foreigner."
    },
    related: ["bathsheba", "nathan_you_are_the_man", "joab", "david_king_of_israel"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "nathan_you_are_the_man", book: "2samuel", no: 10, kind: "person", type: "vision", rarity: 4,
    zh: "拿單：「你就是那人」", en: "Nathan: “You Are the Man”",
    tag: { zh: "我得罪耶和華了", en: "I Have Sinned Against Yahweh" },
    role: { zh: "先知拿單用比喻責備大衛（7、12 章）", en: "The prophet Nathan rebukes David with a parable (chs. 7, 12)" },
    ch: [7, 12],
    passages: ["7:1-17", "12:1-25"],
    moves: [
      { zh: "你就是那人", en: "You Are the Man", ref: "12:7",
        dzh: "拿單對大衛說：「你就是那人！耶和華─以色列的神如此說：『我膏你作以色列的王。』」",
        den: "Nathan said to David, “You are the man. This is what Yahweh, the God of Israel, says: ‘I anointed you king over Israel, and I delivered you out of the hand of Saul.’" },
      { zh: "我得罪耶和華了", en: "I Have Sinned", ref: "12:13",
        dzh: "大衛對拿單說：「我得罪耶和華了！」拿單說：「耶和華已經除掉你的罪，你必不至於死。」",
        den: "David said to Nathan, “I have sinned against Yahweh.” Nathan said to David, “Yahweh also has put away your sin. You will not die." }
    ],
    traits: [
      { k: "strength", zh: "敢對王說真話，並用比喻讓他看見自己（12:1-7）", en: "Dared to tell the king the truth and used a parable to show him himself (12:1–7)" },
      { k: "identity", zh: "耶和華的先知，既傳立約的應許，也傳審判（7、12 章）", en: "Yahweh’s prophet, bringing both the covenant promise and the judgment (chs. 7, 12)" }
    ],
    lesson: {
      zh: "耶和華差拿單去見大衛，他說了一個比喻：一個富人有許多牛羊，窮人只有一隻小母羊，像女兒一樣；富人卻把窮人的羊奪來，款待客人（12:1-4）。大衛大怒，說做這事的人該死。拿單說：「你就是那人！」（12:7）他列出神為大衛所做的，以及大衛所行的：藐視耶和華的命令，殺了烏利亞，取了他的妻（12:7-9）。「刀劍必永不離開你的家」（12:10）。大衛說：「我得罪耶和華了！」拿單說：「耶和華已經除掉你的罪，你必不至於死」，但孩子必要死（12:13-14）。孩子病了七天，大衛禁食禱告；孩子死後，他起來吃飯，說：「我必往他那裡去，他卻不能回我這裡來」（12:23）。詩篇 51 的標題與這件事相連。",
      en: "Yahweh sends Nathan to David, who tells a parable: a rich man with many flocks and herds, and a poor man with one little ewe lamb, like a daughter to him; the rich man takes the poor man’s lamb to feed a guest (12:1–4). David is furious and says the man deserves to die. Nathan says, “You are the man!” (12:7). He sets out what God had done for David and what David had done: despised Yahweh’s word, killed Uriah and taken his wife (12:7–9). “The sword will never depart from your house” (12:10). David says, “I have sinned against Yahweh.” Nathan: “Yahweh also has put away your sin. You will not die,” but the child will (12:13–14). The child is ill seven days and David fasts and prays; when he dies, David rises and eats, saying, “I will go to him, but he will not return to me” (12:23). The title of Psalm 51 links it to this event."
    },
    quote: { ref: "12:7",
      zh: "你就是那人",
      en: "You are the man" },
    keyVerses: ["7:2", "7:3", "12:1", "12:5", "12:7", "12:9", "12:10", "12:13", "12:14", "12:23", "12:25"],
    intro: {
      zh: "「你就是那人！」（12:7）拿單也給所羅門一個名字「耶底底亞」（意思是「耶和華所愛的」，12:25）。拿單在 7 章阻止大衛建殿，在 12 章責備大衛，又在列王紀上 1 章支持所羅門登基，是三代中的先知。",
      en: "“You are the man!” (12:7). Nathan also gives Solomon the name Jedidiah (“beloved of Yahweh,” 12:25). Nathan stops David from building the temple (ch. 7), rebukes David (ch. 12) and supports Solomon’s accession (1 Kgs 1), a prophet across three reigns."
    },
    tip: {
      zh: "拿單也給所羅門起名「耶底底亞」（耶和華所愛的）；詩篇 51 的標題與此相連。",
      en: "Nathan also gave Solomon the name Jedidiah (“beloved of Yahweh”); the title of Psalm 51 links to this."
    },
    related: ["bathsheba", "uriah_the_hittite", "davidic_covenant", "david_king_of_israel"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "tamar_davids_daughter", book: "2samuel", no: 11, kind: "person", type: "wisdom", rarity: 3,
    zh: "他瑪", en: "Tamar",
    tag: { zh: "不要玷辱我", en: "Do Not Force Me" },
    role: { zh: "大衛的女兒，被同父異母的哥哥暗嫩侵犯（13 章）", en: "David’s daughter, assaulted by her half-brother Amnon (ch. 13)" },
    ch: [13, 14],
    names: ["他瑪"],
    moves: [
      { zh: "我哥哥，不要", en: "No, My Brother", ref: "13:12",
        dzh: "我哥哥，不要玷辱我。以色列人中不當這樣行，你不要做這醜事。",
        den: "No, my brother, do not force me! For no such thing ought to be done in Israel. Don’t you do this folly." },
      { zh: "孤孤單單", en: "Desolate", ref: "13:20",
        dzh: "他瑪就孤孤單單地住在她胞兄押沙龍家裡。",
        den: "So Tamar remained desolate in her brother Absalom’s house." }
    ],
    traits: [
      { k: "strength", zh: "清楚地拒絕，並向暗嫩、向王提出正當的出路（13:12-13）", en: "Refused clearly and argued for a lawful way out (13:12–13)" },
      { k: "weakness", zh: "被侵犯後，被兄弟勸她沉默，王「甚發怒」卻沒有行動（13:20-21）", en: "After the assault she is told to keep silent; the king “was very angry” but did nothing (13:20–21)" }
    ],
    lesson: {
      zh: "押沙龍的妹妹他瑪「美貌」，同父異母的哥哥暗嫩愛上她（13:1）。暗嫩假裝生病，請王叫她來作餅給他吃。他瑪來到，暗嫩抓住她。她說：「我哥哥，不要玷辱我。以色列人中不當這樣行，你不要做這醜事」（13:12）；暗嫩不聽，強暴了她。之後，「暗嫩極其恨她，那恨她的心比先前愛她的心更甚」，吩咐僕人把她趕出去（13:15-17）。他瑪撕裂身上的彩衣，把灰撒在頭上，一面走一面哭（13:19）。押沙龍說：「暫且不要作聲，他是你的哥哥」，「他瑪就孤孤單單地住在她胞兄押沙龍家裡」（13:20）。大衛聽見這事，「甚發怒」（13:21），卻沒有行動。兩年後，押沙龍殺了暗嫩（13:23-29）。",
      en: "Absalom’s sister Tamar is “beautiful,” and her half-brother Amnon loves her (13:1). Amnon feigns illness and asks the king to send her to bake for him. When she comes he seizes her. She says, “No, my brother, do not force me! For no such thing ought to be done in Israel. Don’t you do this folly” (13:12); he will not listen and rapes her. Then “Amnon hated her with exceedingly great hatred; for the hatred with which he hated her was greater than the love with which he had loved her,” and has her thrown out (13:15–17). Tamar tears her robe of many colors, puts ashes on her head and goes away weeping (13:19). Absalom says, “hold your peace, my sister. He is your brother,” and “Tamar remained desolate in her brother Absalom’s house” (13:20). David hears and “was very angry” (13:21) but does nothing. Two years later Absalom kills Amnon (13:23–29)."
    },
    quote: { ref: "13:12",
      zh: "我哥哥，不要玷辱我。以色列人中不當這樣行",
      en: "No, my brother, do not force me! For no such thing ought to be done in Israel." },
    keyVerses: ["13:1", "13:11", "13:12", "13:13", "13:15", "13:19", "13:20", "13:21", "13:22", "14:27"],
    intro: {
      zh: "「不要玷辱我！」（13:12）這是聖經中少數記錄受害女性清楚說「不」的故事之一。經文對暗嫩的罪沒有含糊，也沒有責怪他瑪。大衛的沉默（13:21；七十士譯本與昆蘭抄本多一句「因為他是長子，所以他愛他」）使押沙龍後來自己行動。",
      en: "“Do not force me!” (13:12). One of the few stories in Scripture where the victim clearly says “no.” The text is not vague about Amnon’s crime and does not blame Tamar. David’s silence (13:21; the Septuagint and a Qumran scroll add “because he was his firstborn he loved him”) leads Absalom to act on his own."
    },
    tip: {
      zh: "七十士譯本與昆蘭抄本在 13:21 多一句解釋大衛為何沒有行動（因為暗嫩是長子）；經文沒有責怪他瑪。",
      en: "The Septuagint and a Qumran scroll add at 13:21 why David did nothing (Amnon was his firstborn); the text doesn’t blame Tamar."
    },
    related: ["absalom", "bathsheba", "david_king_of_israel", "nathan_you_are_the_man"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "absalom", book: "2samuel", no: 12, kind: "person", type: "scheme", rarity: 4,
    zh: "押沙龍", en: "Absalom",
    tag: { zh: "暗中得了以色列人的心", en: "He Stole the Hearts of Israel" },
    role: { zh: "大衛最美貌的兒子，起兵叛變（13–19 章）", en: "David’s most handsome son, who led a revolt (chs. 13–19)" },
    ch: [3, 13, 14, 15, 16, 17, 18, 19, 20],
    names: ["押沙龍"],
    moves: [
      { zh: "無瑕疵的俊美", en: "Without Blemish", ref: "14:25",
        dzh: "以色列全地之中，無人像押沙龍那樣俊美，得人的稱讚，從腳底到頭頂毫無瑕疵。",
        den: "in all Israel there was no one to be so much praised as Absalom for his beauty. From the sole of his foot even to the crown of his head there was no defect in him." },
      { zh: "偷人的心", en: "Stealing Hearts", ref: "15:6",
        dzh: "押沙龍都是如此待他們。這樣，押沙龍暗中得了以色列人的心。",
        den: "Absalom did this sort of thing to all Israel who came to the king for judgment. So Absalom stole the hearts of the men of Israel." }
    ],
    traits: [
      { k: "strength", zh: "魅力、口才，懂得贏得人心（15:2-6）", en: "Charm, eloquence, a gift for winning hearts (15:2–6)" },
      { k: "weakness", zh: "殺了暗嫩，又起兵奪父親的位（13:28-29；15:10）", en: "Killed Amnon, then rebelled to seize his father’s throne (13:28–29; 15:10)" }
    ],
    lesson: {
      zh: "押沙龍殺暗嫩為妹妹報仇之後，逃到基述三年（13:37-38），經約押設計，才被大衛召回，又過兩年才見到王面（14 章）。他「俊美…從腳底到頭頂毫無瑕疵」（14:25）。回來後，他每天在城門口，對所有來求判斷的人說，王那裡沒有人聽你；若我作士師，必給你們公義（15:2-4）。「這樣，押沙龍暗中得了以色列人的心」（15:6）。四年後，他在希伯崙自立為王，大衛被迫逃出耶路撒冷（15:10-14）。這場叛變，以押沙龍騎騾子經過橡樹，頭髮被樹枝繞住，被約押殺死而終（18 章）。他的故事是一個才能出眾卻走歪路的人的悲劇，也是大衛家因 12:10 的預言而遭受的苦。",
      en: "After Absalom kills Amnon to avenge his sister, he flees to Geshur for three years (13:37–38), is brought back only through Joab’s ruse, and two more years pass before he sees the king (ch. 14). He is “handsome… from the sole of his foot even to the crown of his head there was no defect in him” (14:25). Back in the city he stands daily at the gate and tells everyone with a case that no one will hear them from the king; if he were judge he would give them justice (15:2–4). “So Absalom stole the hearts of the men of Israel” (15:6). Four years later he proclaims himself king at Hebron, and David is forced to flee Jerusalem (15:10–14). The revolt ends when Absalom, riding a mule under an oak, is caught by his hair and killed by Joab (ch. 18). His story is the tragedy of a gifted man who took the wrong road, and of David’s house suffering under the word of 12:10."
    },
    quote: { ref: "15:6",
      zh: "押沙龍暗中得了以色列人的心",
      en: "Absalom stole the hearts of the men of Israel" },
    keyVerses: ["13:28", "13:37", "14:25", "14:28", "15:2", "15:6", "15:10", "15:13", "16:22", "18:9", "18:14", "18:18"],
    intro: {
      zh: "「押沙龍暗中得了以色列人的心。」（15:6）押沙龍的名字意思是「我父是平安」，他卻帶來了戰爭。他生前在王谷立了一根石柱，因為沒有兒子紀念他的名（18:18）；這與 14:27 提到他有三個兒子，一般解釋為這些兒子早夭。",
      en: "“Absalom stole the hearts of the men of Israel” (15:6). His name means “my father is peace,” yet he brought war. He set up a pillar in the King’s Valley because he had no son to carry his name (18:18); this is usually reconciled with 14:27 (three sons) by supposing they died young."
    },
    tip: {
      zh: "押沙龍的名字意思是「我父是平安」；14:27 提到三個兒子與 18:18「沒有兒子」，一般解釋為兒子早夭。",
      en: "“Absalom” means “my father is peace”; 14:27 (three sons) and 18:18 (no son) are usually reconciled by sons who died young."
    },
    related: ["tamar_davids_daughter", "ahithophel_and_hushai", "o_absalom_my_son", "joab"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "ahithophel_and_hushai", book: "2samuel", no: 13, kind: "person", type: "scheme", rarity: 3,
    zh: "亞希多弗與戶篩", en: "Ahithophel and Hushai",
    tag: { zh: "良謀被破壞", en: "The Good Counsel Defeated" },
    role: { zh: "押沙龍的兩位謀士（15–17 章）", en: "Absalom’s two counselors (chs. 15–17)" },
    ch: [15, 16, 17, 23],
    names: ["亞希多弗", "戶篩"],
    moves: [
      { zh: "戶篩的計謀更好", en: "Hushai’s Counsel Is Better", ref: "17:14",
        dzh: "押沙龍和以色列眾人說：「亞基人戶篩的計謀比亞希多弗的計謀更好！」",
        den: "Absalom and all the men of Israel said, “The counsel of Hushai the Archite is better than the counsel of Ahithophel.”" },
      { zh: "亞希多弗之死", en: "Ahithophel’s End", ref: "17:23",
        dzh: "到了家，留下遺言，便吊死了，葬在他父親的墳墓裡。",
        den: "he saddled his donkey, arose, and went home, to his city, and set his house in order, and hanged himself; and he died, and was buried in the tomb of his father." }
    ],
    traits: [
      { k: "strength", zh: "亞希多弗的謀略「好像人問神的話一樣」（16:23）；戶篩假裝歸順，拖延時間（15:34）", en: "Ahithophel’s counsel was “as if one inquired at the oracle of God” (16:23); Hushai feigned loyalty to buy time (15:34)" },
      { k: "weakness", zh: "亞希多弗背叛大衛，可能與拔示巴事件有關（11:3；23:34）", en: "Ahithophel betrayed David, perhaps linked to the Bathsheba affair (11:3; 23:34)" }
    ],
    lesson: {
      zh: "大衛的謀士亞希多弗轉投押沙龍。大衛向耶和華禱告，求他把亞希多弗的計謀變為愚拙（15:31），又吩咐朋友亞基人戶篩回去假裝效忠押沙龍，破壞亞希多弗的計謀。亞希多弗建議立刻追擊大衛，趁他疲乏。戶篩卻建議等到集合全以色列的軍隊，由押沙龍親自領兵，說得誇張動人。押沙龍說：「亞基人戶篩的計謀比亞希多弗的計謀更好！」經文說：「這是因耶和華定意破壞亞希多弗的良謀，為要降禍與押沙龍」（17:14）。亞希多弗知道自己的計謀沒有被採納，回到家，留下遺言，便吊死了（17:23）。",
      en: "David’s counselor Ahithophel has gone over to Absalom. David prays that Yahweh will turn Ahithophel’s counsel to foolishness (15:31) and sends his friend Hushai the Archite back to feign loyalty to Absalom and defeat Ahithophel’s plan. Ahithophel advises pursuing David at once, while he is weary. Hushai urges waiting to gather all Israel, with Absalom leading in person, and speaks grandly and persuasively. Absalom says, “The counsel of Hushai the Archite is better than the counsel of Ahithophel.” The text says, “For Yahweh had ordained to defeat the good counsel of Ahithophel, to the intent that Yahweh might bring evil on Absalom” (17:14). Ahithophel, seeing that his counsel was not followed, goes home, puts his affairs in order and hangs himself (17:23)."
    },
    quote: { ref: "17:14",
      zh: "亞基人戶篩的計謀比亞希多弗的計謀更好",
      en: "The counsel of Hushai the Archite is better than the counsel of Ahithophel" },
    keyVerses: ["15:12", "15:31", "15:32", "15:34", "16:23", "17:1", "17:7", "17:14", "17:23"],
    intro: {
      zh: "「耶和華定意破壞亞希多弗的良謀。」（17:14）這是撒母耳記的神學：人的決定與神的主權同時運作，經文沒有解釋它們如何並存。亞希多弗之死是聖經中對自殺的簡短記載；新約的猶大（太 27:5）常被拿來比較。",
      en: "“Yahweh had ordained to defeat the good counsel of Ahithophel” (17:14). This is Samuel’s theology: human decisions and God’s sovereignty working together, without explaining how. Ahithophel’s death is a brief biblical report of suicide; Judas in the New Testament (Matt 27:5) is often compared."
    },
    tip: {
      zh: "撒母耳記的神學是人的決定與神的主權並存；亞希多弗常被拿來與新約的猶大比較。",
      en: "Samuel’s theology holds human choices and God’s sovereignty together; Ahithophel is often compared with Judas."
    },
    related: ["absalom", "bathsheba", "o_absalom_my_son", "shimei_curses_david"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "o_absalom_my_son", book: "2samuel", no: 14, kind: "other", type: "love", rarity: 4,
    zh: "我兒押沙龍啊！", en: "O My Son Absalom",
    tag: { zh: "我恨不得替你死", en: "I Wish I Had Died for You" },
    role: { zh: "押沙龍之死與大衛的哀哭（18–19 章）", en: "Absalom’s death and David’s grief (chs. 18–19)" },
    ch: [18, 19],
    passages: ["18:1-33", "19:1-8"],
    moves: [
      { zh: "掛在橡樹上", en: "Caught in the Oak", ref: "18:9",
        dzh: "押沙龍騎著騾子，從大橡樹密枝底下經過，他的頭髮被樹枝繞住，就懸掛起來。",
        den: "Absalom was riding on his mule, and the mule went under the thick boughs of a great oak, and his head caught hold of the oak" },
      { zh: "王的哀哭", en: "The King’s Weeping", ref: "18:33",
        dzh: "我兒押沙龍啊！我兒，我兒押沙龍啊！我恨不得替你死。",
        den: "My son Absalom! My son, my son Absalom! I wish I had died for you, Absalom, my son, my son!" }
    ],
    traits: [
      { k: "strength", zh: "父親的愛，即使兒子背叛也不曾減少（18:5, 33）", en: "A father’s love, undiminished by his son’s betrayal (18:5, 33)" },
      { k: "weakness", zh: "他的哀哭使得勝的軍隊羞愧，約押直言責備（19:2-5）", en: "His weeping shames the victorious army and Joab confronts him (19:2–5)" }
    ],
    lesson: {
      zh: "大衛把軍隊分成三隊，吩咐約押、亞比篩、以太：「你們要為我的緣故，寬待那少年人押沙龍」（18:5）。戰爭在以法蓮的樹林裡進行，押沙龍騎騾子經過大橡樹，頭髮被繞住，懸在空中；有人告訴約押，約押就用三杆短槍刺他的心（18:9-14）。有人把消息報告大衛，他問：「少年人押沙龍平安不平安？」報信的人說了，「王就心裡傷慟，上城門樓去哀哭，一面走一面說：我兒押沙龍啊！我兒，我兒押沙龍啊！我恨不得替你死，押沙龍啊，我兒！我兒！」（18:33）得勝的日子變成哀哭，軍隊悄悄溜回城，像打敗了一樣（19:2-3）。約押直言責備他，他才出來坐在城門口。",
      en: "David divides the army in three under Joab, Abishai and Ittai and says, “Deal gently for my sake with the young man, even with Absalom” (18:5). The battle is in the forest of Ephraim; Absalom, riding a mule under a great oak, is caught by his head and hangs in the air; when Joab hears, he thrusts three darts through his heart (18:9–14). When the news is brought, David asks, “Is it well with the young man Absalom?” and on hearing, “The king was much moved, and went up to the room over the gate, and wept. As he went, he said, ‘My son Absalom! My son, my son Absalom! I wish I had died for you, Absalom, my son, my son!’” (18:33). The day of victory turns to mourning, and the army slips into the city as if defeated (19:2–3). Joab bluntly rebukes him and the king comes out and sits in the gate."
    },
    quote: { ref: "18:33",
      zh: "我兒押沙龍啊！我兒，我兒押沙龍啊！我恨不得替你死",
      en: "My son Absalom! My son, my son Absalom! I wish I had died for you" },
    keyVerses: ["18:5", "18:9", "18:14", "18:17", "18:18", "18:32", "18:33", "19:1", "19:2", "19:4", "19:5"],
    intro: {
      zh: "「我兒押沙龍啊！」（18:33）這一章同時是勝利與悲劇；希伯來聖經裡這節是 19:1 的開頭。大衛想以自己代替兒子的死，與耶穌在新約中的「替死」有許多後世的對照，但經文本身只是父親的哀痛。",
      en: "“My son Absalom!” (18:33). The chapter is victory and tragedy at once; in the Hebrew Bible this verse is the start of 19:1. David’s wish to die in his son’s place has been compared by later readers with the New Testament’s “dying for” but in the text is only a father’s grief."
    },
    tip: {
      zh: "在希伯來聖經中 18:33 是 19:1 的開頭，章節編號與中英譯本不同。",
      en: "In the Hebrew Bible 18:33 is 19:1, so verse numbers differ from English and Chinese versions."
    },
    related: ["absalom", "joab", "david_king_of_israel", "ahithophel_and_hushai"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "shimei_curses_david", book: "2samuel", no: 15, kind: "person", type: "scheme", rarity: 2,
    zh: "示每", en: "Shimei",
    tag: { zh: "由他咒罵吧", en: "Let Him Curse" },
    role: { zh: "咒罵逃亡的大衛的便雅憫人（16、19 章）", en: "The Benjamite who cursed the fleeing David (chs. 16, 19)" },
    ch: [16, 19],
    names: ["示每"],
    moves: [
      { zh: "流人血的壞人", en: "Man of Blood", ref: "16:7",
        dzh: "示每咒罵說：「你這流人血的壞人哪，去吧去吧！」",
        den: "Shimei said when he cursed, “Be gone, be gone, you man of blood, and wicked fellow!”" },
      { zh: "你必不死", en: "You Will Not Die", ref: "19:23",
        dzh: "於是王對示每說：「你必不死。」王就向他起誓。",
        den: "The king said to Shimei, “You will not die.” The king swore to him." }
    ],
    traits: [
      { k: "strength", zh: "大衛不報復，說：「或者耶和華…施恩與我」（16:12）", en: "David did not retaliate: “It may be that Yahweh will repay me good” (16:12)" },
      { k: "weakness", zh: "趁人落難時咒罵與拋石（16:5-8, 13）", en: "Cursed and threw stones when a man was down (16:5–8, 13)" }
    ],
    lesson: {
      zh: "大衛逃出耶路撒冷，經過巴戶琳，掃羅家的親屬示每沿著山坡一路咒罵，用石頭扔他，說：「你這流人血的壞人哪，去吧去吧！」（16:5-8）亞比篩要去砍他的頭，大衛制止，說：「由他咒罵吧！因為這是耶和華吩咐他的…或者耶和華見我遭難，為我今日被這人咒罵，就施恩與我」（16:11-12）。後來，大衛得勝歸來，示每第一個迎接，俯伏認罪；亞比篩要殺他，大衛說：「你必不死」，並起誓（19:16-23）。但到臨終時，他吩咐所羅門要處理示每（王上 2:8-9, 36-46）。「耶和華吩咐他」是否說耶和華真的命令咒罵，或是大衛的信仰說法，有不同讀法。",
      en: "Fleeing Jerusalem, David passes Bahurim, where Shimei, a relative of Saul’s house, walks along the hillside cursing and throwing stones: “Be gone, be gone, you man of blood, and wicked fellow!” (16:5–8). Abishai wants to cut off his head, but David stops him: “Leave him alone, and let him curse; for Yahweh has invited him. It may be that Yahweh will look on the wrong done to me, and that Yahweh will repay me good for the cursing of me today” (16:11–12). Later, when David returns victorious, Shimei is first to meet him, prostrate and confessing; Abishai wants him killed, but David says “You will not die” and swears it (19:16–23). Yet on his deathbed he tells Solomon to deal with Shimei (1 Kgs 2:8–9, 36–46). Whether “Yahweh has invited him” means Yahweh really commanded the cursing or is David’s way of expressing faith is read differently."
    },
    quote: { ref: "16:11",
      zh: "由他咒罵吧！因為這是耶和華吩咐他的",
      en: "Leave him alone, and let him curse" },
    keyVerses: ["16:5", "16:7", "16:10", "16:11", "16:12", "16:13", "19:16", "19:19", "19:23"],
    intro: {
      zh: "「由他咒罵吧。」（16:11）大衛的反應是聖經對受辱時如何回應的典範之一，詩篇 3 篇（「大衛逃避他兒子押沙龍的時候所作」）與此有關。示每與大衛的故事在列王紀上 2 章作結。",
      en: "“Leave him alone, and let him curse” (16:11). David’s response is one of Scripture’s patterns for responding to insult; Psalm 3 (“when he fled from Absalom his son”) is linked. The Shimei story closes in 1 Kings 2."
    },
    tip: {
      zh: "詩篇 3 篇的標題與大衛逃避押沙龍有關；示每的故事在列王紀上 2 章作結。",
      en: "The title of Psalm 3 ties to David’s flight from Absalom; Shimei’s story ends in 1 Kings 2."
    },
    related: ["absalom", "mephibosheth", "joab", "ahithophel_and_hushai"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "famine_and_the_gibeonites", book: "2samuel", no: 16, kind: "other", type: "beast", rarity: 2,
    zh: "饑荒與基遍人", en: "The Famine and the Gibeonites",
    tag: { zh: "掃羅流人血之家", en: "Saul’s Bloody House" },
    role: { zh: "三年饑荒與掃羅七個子孫被交出（21 章）", en: "Three years of famine and the surrender of seven of Saul’s descendants (ch. 21)" },
    ch: [21],
    passages: ["21:1-14"],
    moves: [
      { zh: "饑荒的原因", en: "The Cause", ref: "21:1",
        dzh: "耶和華說：「這饑荒是因掃羅和他流人血之家殺死基遍人。」",
        den: "Yahweh said, “It is for Saul, and for his bloody house, because he put the Gibeonites to death.”" },
      { zh: "七人被懸掛", en: "Seven Hanged", ref: "21:9",
        dzh: "基遍人就把他們，在耶和華面前，懸掛在山上，這七人就一同死亡。",
        den: "and they hanged them on the mountain before Yahweh, and all seven of them fell together." }
    ],
    traits: [
      { k: "weakness", zh: "子孫為父親的罪付代價，與申命記 24:16 難以調和", en: "Descendants pay for a father’s sin, hard to square with Deuteronomy 24:16" },
      { k: "strength", zh: "利斯巴守著死人，使大衛把掃羅與約拿單的骸骨好好安葬（21:10-14）", en: "Rizpah’s vigil leads David to bury the bones of Saul and Jonathan properly (21:10–14)" }
    ],
    lesson: {
      zh: "大衛年間，有饑荒一連三年。大衛求問耶和華，耶和華說：「這饑荒是因掃羅和他流人血之家殺死基遍人」（21:1）。基遍人是以色列人在約書亞時代起誓留下的（書 9 章），掃羅卻曾想殺滅他們。基遍人不要銀子，只要掃羅的七個子孫；大衛交給他們，他們「在耶和華面前，懸掛在山上」（21:6, 9）。掃羅的妾利斯巴用麻布鋪在磐石上，從收割開始到下雨，守著屍體，不容飛鳥走獸近前（21:10）。大衛聽說，便把掃羅與約拿單的骸骨取來，與這些人的骸骨一同葬在掃羅父親的墳墓裡，「此後神垂聽國民所求的」（21:14）。這段經文令人不安，因為它與申命記 24:16（不可因兒子殺父親）看似衝突；經文記載了，沒有評論對錯。",
      en: "In David’s days there is a famine three years running. David seeks Yahweh’s face, and Yahweh says, “It is for Saul, and for his bloody house, because he put the Gibeonites to death” (21:1). The Gibeonites were spared by Israel’s oath in Joshua’s time (Josh 9), but Saul had tried to wipe them out. The Gibeonites want no silver, only seven of Saul’s descendants; David hands them over, and they hang them “on the mountain before Yahweh” (21:6, 9). Saul’s concubine Rizpah spreads sackcloth on the rock and from the start of harvest until rain falls keeps birds and beasts from the bodies (21:10). When David hears, he gathers the bones of Saul and Jonathan, buries them with the seven in the tomb of Saul’s father Kish, “and after that God was entreated for the land” (21:14). The passage is disturbing, seeming to conflict with Deuteronomy 24:16 (children are not put to death for fathers); the text records it without comment on right or wrong."
    },
    quote: { ref: "21:1",
      zh: "這饑荒是因掃羅和他流人血之家殺死基遍人",
      en: "It is for Saul, and for his bloody house, because he put the Gibeonites to death" },
    keyVerses: ["21:1", "21:2", "21:3", "21:6", "21:8", "21:9", "21:10", "21:12", "21:14"],
    intro: {
      zh: "「這饑荒是因掃羅…殺死基遍人。」（21:1）這個故事是 9 章的條約的後續；基遍人的誓言在約書亞記 9 章已建立。經文把「為罪付代價」與「利斯巴的守候」並列，讀者有不同的反應，有些人看見的是正義，有些人看見的是悲劇。",
      en: "“It is for Saul… because he put the Gibeonites to death” (21:1). This story follows up the treaty of Joshua 9. The text sets “paying for sin” beside Rizpah’s vigil, and readers respond differently: some see justice, others tragedy."
    },
    tip: {
      zh: "與約書亞記 9 章的條約相連；與申命記 24:16 的衝突，有不同的解釋。",
      en: "Links to the treaty of Joshua 9; how it fits Deuteronomy 24:16 is explained in different ways."
    },
    related: ["mephibosheth", "abner", "david_king_of_israel", "census_and_the_threshing_floor"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "davids_song_of_deliverance", book: "2samuel", no: 17, kind: "other", type: "faith", rarity: 3,
    zh: "大衛的得救之歌", en: "David’s Song of Deliverance",
    tag: { zh: "耶和華是我的巖石", en: "Yahweh Is My Rock" },
    role: { zh: "大衛晚年的詩歌（22 章；詩篇 18 篇）", en: "David’s late-life poem (ch. 22; Psalm 18)" },
    ch: [22],
    passages: ["22:1-51"],
    moves: [
      { zh: "巖石、山寨、救主", en: "Rock, Fortress, Deliverer", ref: "22:2",
        dzh: "耶和華是我的巖石，我的山寨，我的救主。",
        den: "Yahweh is my rock, my fortress, and my deliverer, even mine" },
      { zh: "他的道是完全的", en: "His Way Is Perfect", ref: "22:31",
        dzh: "至於神，他的道是完全的；耶和華的話是煉淨的。",
        den: "As for God, his way is perfect. Yahweh’s word is tested. He is a shield to all those who take refuge in him." }
    ],
    traits: [
      { k: "strength", zh: "回顧一生被救的經歷，把功勞歸給耶和華（22:1, 18-20）", en: "Looks back on a lifetime of rescue and credits Yahweh (22:1, 18–20)" },
      { k: "identity", zh: "與詩篇 18 篇幾乎相同，在聖經中出現兩次", en: "Nearly identical to Psalm 18, appearing twice in Scripture" }
    ],
    lesson: {
      zh: "「耶和華救大衛脫離一切仇敵和掃羅的手，那日大衛向耶和華念這歌，說：耶和華是我的巖石，我的山寨，我的救主，我的神，我的磐石，我所投靠的。他是我的盾牌，是拯救我的角，是我的高臺，是我的避難所」（22:1-3）。詩的結構：先是讚美；再是他在死亡的網羅中呼求，耶和華從天上降臨，地震動，他伸手拉他出來（22:5-20）；然後是他的忠心與耶和華的公平（22:21-31）；最後是戰爭的得勝，以及「所以，耶和華啊，我要在外邦中稱謝你，歌頌你的名」（22:50）。與詩篇 18 篇大同小異；它是大衛晚年對自己一生的回顧，也是聖經中最完整的得救見證之一。",
      en: "“David spoke to Yahweh the words of this song in the day that Yahweh delivered him out of the hand of all his enemies, and out of the hand of Saul: ‘Yahweh is my rock, my fortress, and my deliverer, even mine; God is my rock in whom I take refuge; my shield, and the horn of my salvation, my high tower, and my refuge’” (22:1–3). The poem’s shape: praise; then a cry from the snares of death and Yahweh’s descent from heaven, the earth shaking, reaching down to draw him out (22:5–20); then his faithfulness and Yahweh’s justice (22:21–31); finally victory in war, and “Therefore I will give thanks to you, Yahweh, among the nations, and will sing praises to your name” (22:50). It is close to Psalm 18, David’s retrospective on his whole life, and one of Scripture’s fullest testimonies of rescue."
    },
    quote: { ref: "22:2",
      zh: "耶和華是我的巖石，我的山寨，我的救主",
      en: "Yahweh is my rock, my fortress, and my deliverer" },
    keyVerses: ["22:1", "22:2", "22:3", "22:7", "22:17", "22:29", "22:31", "22:47", "22:50"],
    intro: {
      zh: "「耶和華是我的巖石。」（22:2）與詩篇 18 篇有許多小差異（拼寫、字詞），顯示詩篇在傳承中被抄寫、修改；22:50 在羅馬書 15:9 被引用，說外邦人也當稱頌神。",
      en: "“Yahweh is my rock” (22:2). Small differences from Psalm 18 (spelling, words) show the psalm being copied and adjusted in transmission; 22:50 is quoted in Romans 15:9 to say the Gentiles too should praise God."
    },
    tip: {
      zh: "與詩篇 18 篇有許多小差異；22:50 在羅馬書 15:9 被引用。",
      en: "Small differences from Psalm 18; 22:50 is quoted in Romans 15:9."
    },
    related: ["david_king_of_israel", "davidic_covenant", "davids_mighty_men", "census_and_the_threshing_floor"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "davids_mighty_men", book: "2samuel", no: 18, kind: "other", type: "power", rarity: 3,
    zh: "大衛的勇士", en: "David’s Mighty Men",
    tag: { zh: "這水好像他們的血", en: "This Is the Blood of Men" },
    role: { zh: "勇士名單與伯利恆之水（23:8-39）", en: "The list of warriors and the water of Bethlehem (23:8–39)" },
    ch: [23],
    passages: ["23:8-39"],
    moves: [
      { zh: "三十七位", en: "The Names", ref: "23:8",
        dzh: "大衛勇士的名字記在下面：約設‧巴設，軍長的統領，一時擊殺了八百人。",
        den: "These are the names of the mighty men whom David had: Josheb Basshebeth a Tahchemonite, chief of the captains" },
      { zh: "伯利恆的水", en: "The Well of Bethlehem", ref: "23:17",
        dzh: "耶和華啊，這三個人冒死去打水；這水好像他們的血一般，我斷不敢喝。",
        den: "Be it far from me, Yahweh, that I should do this! Isn’t this the blood of the men who risked their lives to go?" }
    ],
    traits: [
      { k: "strength", zh: "忠勇：冒死穿過非利士營，只為一口水（23:16）", en: "Loyal and brave: broke through a Philistine camp for a drink of water (23:16)" },
      { k: "identity", zh: "名單的結尾是赫人烏利亞（23:39）：一位外族人與大衛的罪相連", en: "The list ends with Uriah the Hittite (23:39): a foreigner tied to David’s sin" }
    ],
    lesson: {
      zh: "「大衛勇士的名字記在下面」（23:8）：約設‧巴設一時擊殺八百人；以利亞撒擊殺非利士人，手粘在刀上；沙瑪在一塊豆田裡獨自擋住非利士人（23:8-12）。有一次，大衛在亞杜蘭洞，非利士人駐紮在伯利恆。大衛渴想，說：「甚願有人將伯利恆城門旁、井裡的水打來給我喝」（23:15）。三個勇士冒險闖過非利士營，打了水回來。大衛卻不肯喝，把水奠在耶和華面前，說：「耶和華啊，這三個人冒死去打水；這水好像他們的血一般，我斷不敢喝」（23:16-17）。名單最後以「赫人烏利亞」結束（23:39），在全卷故事的背景中，這個結尾令人沉思。",
      en: "“These are the names of the mighty men whom David had” (23:8): Josheb Basshebeth killed eight hundred at one time; Eleazar struck the Philistines until his hand clung to his sword; Shammah held a field of lentils alone against them (23:8–12). Once, when David was at the cave of Adullam and a Philistine garrison held Bethlehem, he longed, “Oh that someone would give me water to drink from the well of Bethlehem, which is by the gate!” (23:15). Three of the mighty men broke through the Philistine camp, drew water and brought it back. David would not drink it but poured it out to Yahweh: “Be it far from me, Yahweh, that I should do this! Isn’t this the blood of the men who risked their lives to go?” (23:16–17). The list ends with “Uriah the Hittite” (23:39), a closing that gives pause given the story of the book."
    },
    quote: { ref: "23:17",
      zh: "這水好像他們的血一般，我斷不敢喝",
      en: "Isn’t this the blood of the men who risked their lives to go?" },
    keyVerses: ["23:8", "23:9", "23:11", "23:15", "23:16", "23:17", "23:20", "23:39"],
    intro: {
      zh: "「這水好像他們的血一般。」（23:17）勇士名單與歷代志上 11 章的名單大致相同，有幾處名字與數字不同，學者以抄寫與不同資料解釋。「三十位」勇士實際上列出了三十七人。",
      en: "“This is the blood of the men” (23:17). The list is largely the same as 1 Chronicles 11, with some name and number differences explained by scribal changes and different sources. The “thirty” in fact lists thirty-seven."
    },
    tip: {
      zh: "名單與歷代志上 11 章大致相同，有幾處不同；「三十位」實際上列出了三十七人。",
      en: "The list largely matches 1 Chronicles 11 with some differences; the “thirty” in fact names thirty-seven."
    },
    related: ["david_king_of_israel", "uriah_the_hittite", "joab", "davids_song_of_deliverance"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "census_and_the_threshing_floor", book: "2samuel", no: 19, kind: "other", type: "harvest", rarity: 3,
    zh: "數點百姓與亞勞拿的禾場", en: "The Census and Araunah’s Threshing Floor",
    tag: { zh: "我不肯用白得之物獻給耶和華", en: "I Will Not Offer What Costs Me Nothing" },
    role: { zh: "大衛的最後一個罪與悔改（24 章）", en: "David’s last sin and repentance (ch. 24)" },
    ch: [24],
    passages: ["24:1-25"],
    moves: [
      { zh: "落在耶和華手裡", en: "Into Yahweh’s Hand", ref: "24:14",
        dzh: "我甚為難！我願落在耶和華的手裡，因為他有豐盛的憐憫。",
        den: "I am in distress. Let us fall now into Yahweh’s hand; for his mercies are great. Let me not fall into man’s hand." },
      { zh: "不白得", en: "Not for Nothing", ref: "24:24",
        dzh: "我不肯用白得之物作燔祭獻給耶和華─我的神。",
        den: "I will not offer burnt offerings to Yahweh my God which cost me nothing." }
    ],
    traits: [
      { k: "strength", zh: "自己認罪，並願代替百姓受罰（24:10, 17）", en: "Confessed his own sin and offered to bear the punishment in the people’s place (24:10, 17)" },
      { k: "identity", zh: "亞勞拿的禾場，後來成為聖殿的地基（代下 3:1）", en: "Araunah’s threshing floor later became the temple’s site (2 Chr 3:1)" }
    ],
    lesson: {
      zh: "「耶和華又向以色列人發怒，就激動大衛，使他吩咐人去數點以色列人和猶大人」（24:1）。約押勸止，大衛堅持。九個月又二十天後，數點完畢，大衛「心中自責」，向耶和華說：「我行這事大有罪了。」（24:10）先知迦得給他三種選擇：三年饑荒、三個月被追殺，或三日瘟疫。大衛說：「我甚為難！我願落在耶和華的手裡，因為他有豐盛的憐憫。我不願落在人的手裡」（24:14）。瘟疫殺死七萬人。天使將要毀滅耶路撒冷時，耶和華止住了。大衛向亞勞拿買禾場，亞勞拿要白送，大衛說：「不然。我必要按著價值向你買；我不肯用白得之物作燔祭獻給耶和華─我的神」（24:24）。他在那裡築壇，瘟疫就止住了。這禾場後來成為聖殿的地基（代下 3:1）。24:1 說是「耶和華激動」，歷代志上 21:1 說是「撒但」，這兩個說法如何並存，有不同的解釋。",
      en: "“Again Yahweh’s anger burned against Israel, and he moved David against them, saying, ‘Go, count Israel and Judah’” (24:1). Joab objects, but David insists. After nine months and twenty days the count is done, and David’s “heart struck him”: “I have sinned greatly in that which I have done” (24:10). The prophet Gad offers three choices: three years of famine, three months fleeing enemies, or three days of plague. David says, “I am in distress. Let us fall now into Yahweh’s hand; for his mercies are great. Let me not fall into man’s hand” (24:14). The plague kills seventy thousand. As the angel is about to destroy Jerusalem, Yahweh stops him. David goes to buy the threshing floor from Araunah, who offers it free; David says, “No; but I will most certainly buy it from you for a price. I will not offer burnt offerings to Yahweh my God which cost me nothing” (24:24). He builds an altar there and the plague is removed. The site later becomes the temple’s foundation (2 Chr 3:1). 24:1 says “Yahweh moved,” 1 Chronicles 21:1 says “Satan”; how the two fit is explained in different ways."
    },
    quote: { ref: "24:24",
      zh: "我不肯用白得之物作燔祭獻給耶和華─我的神",
      en: "I will not offer burnt offerings to Yahweh my God which cost me nothing" },
    keyVerses: ["24:1", "24:3", "24:10", "24:14", "24:15", "24:17", "24:21", "24:24", "24:25"],
    intro: {
      zh: "「我不肯用白得之物獻給耶和華。」（24:24）為什麼數點百姓是罪，經文沒有解釋（有人認為是倚靠兵力，而不是耶和華）。結尾顯示：這個將成為聖殿所在地的地方，是用錢買的，不是白得的。",
      en: "“I will not offer burnt offerings… which cost me nothing” (24:24). Why the census was sinful the text doesn’t explain (some say it showed trust in troop numbers rather than Yahweh). The ending shows that the site of the future temple was bought, not free."
    },
    tip: {
      zh: "為何數點百姓是罪，經文沒有解釋；24:1「耶和華激動」與代上 21:1「撒但」如何並存，有不同解釋。",
      en: "Why the census was sin isn’t explained; how 24:1 (“Yahweh moved”) and 1 Chr 21:1 (“Satan”) fit together is explained in different ways."
    },
    related: ["david_king_of_israel", "davidic_covenant", "famine_and_the_gibeonites", "davids_song_of_deliverance"]
  }

);
