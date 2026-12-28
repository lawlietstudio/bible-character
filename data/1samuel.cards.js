// 聖經人物卡 · 撒母耳記上 (1 Samuel) — book info + cards.
// Verse text comes from data/1samuel.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/1samuel.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Lev 19:31; Deut 17:14–20, 18:10–11, 25:17–19; Ps 34, 52, 54, 56, 57, 142; 2 Sam 1; Matt 12:3–4; Mark 2:25–26;
// Luke 1:46–55; Acts 13:22; Heb 11:32) appear in prose only.
// Flagged rather than decided: whether asking for a king was itself rebellion (8:7; 12:12–17); the ban (herem) on Amalek
// (15:3) and God's "regret" (15:11, 35 versus 15:29); the "evil spirit from Yahweh" (16:14; 18:10); Goliath's height (6 cubits
// and a span in the Hebrew, 4 cubits and a span in the Septuagint and a Qumran scroll) and the shorter Septuagint text of
// chapters 17–18; Ahimelech versus Abiathar (21:1; Mark 2:26); the vengeance on Nob (22:18–19); the woman of Endor and what
// "appeared" (28:12–19); the manner of Saul's death (31:4; compare 2 Sam 1:6–10).

window.BOOKS.push({
  id: "1samuel",
  zh: "撒母耳記上", en: "1 Samuel", abbr: { zh: "撒上", en: "1Sa" },
  chapters: 31,
  order: 9, section: { zh: "歷史書", en: "History" },
  fan: ["david_and_goliath", "samuel", "saul"],
  summary: {
    zh: "撒母耳記上橫跨三個人的故事：撒母耳、掃羅與大衛。開頭是不育的哈拿向耶和華禱告，生下撒母耳（1–3 章）；以利的家敗落，約櫃被非利士人奪去（4–7 章）。百姓要求立王「像列國一樣」，撒母耳膏立了掃羅（8–12 章）；但掃羅違命，被廢（13–15 章）。耶和華「看內心」，差撒母耳膏立牧羊少年大衛（16 章），大衛殺死歌利亞（17 章），與約拿單結下深厚的友誼，卻被掃羅追殺（18–27 章）。兩次，他有機會殺掃羅，卻不肯伸手害「耶和華的受膏者」（24、26 章）。全書結束時，掃羅與約拿單在基利波山戰死（31 章）。這本書問的是：真正的領袖是怎樣的，以及神怎樣在人的失敗與勇氣中作工。",
    en: "1 Samuel follows three lives: Samuel, Saul and David. It opens with barren Hannah praying to Yahweh and bearing Samuel (chs. 1–3); Eli’s house collapses and the Philistines take the ark (chs. 4–7). The people demand a king “like all the nations,” and Samuel anoints Saul (chs. 8–12); but Saul disobeys and is rejected (chs. 13–15). Yahweh “looks at the heart,” and sends Samuel to anoint the shepherd boy David (ch. 16), who kills Goliath (ch. 17), forms a deep friendship with Jonathan, and is hunted by Saul (chs. 18–27). Twice he has a chance to kill Saul and will not stretch out his hand against “Yahweh’s anointed” (chs. 24, 26). The book closes with Saul and Jonathan dying on Mount Gilboa (ch. 31). It asks what real leadership looks like and how God works through human failure and courage."
  },
  outline: [
    { zh: "哈拿的禱告；撒母耳出生", en: "Hannah’s prayer; Samuel is born" },
    { zh: "哈拿之歌；以利兩個兒子的罪", en: "Hannah’s song; the sin of Eli’s sons" },
    { zh: "耶和華呼喚撒母耳", en: "Yahweh calls Samuel" },
    { zh: "約櫃被擄；以利之死", en: "The ark captured; Eli’s death" },
    { zh: "約櫃在非利士人中", en: "The ark among the Philistines" },
    { zh: "約櫃送回以色列", en: "The ark returned" },
    { zh: "以便以謝", en: "Ebenezer" },
    { zh: "百姓要求立王", en: "The people demand a king" },
    { zh: "掃羅尋驢，遇見撒母耳", en: "Saul seeks donkeys and meets Samuel" },
    { zh: "撒母耳膏掃羅", en: "Samuel anoints Saul" },
    { zh: "掃羅拯救基列‧雅比", en: "Saul saves Jabesh Gilead" },
    { zh: "撒母耳的告別演說", en: "Samuel’s farewell address" },
    { zh: "掃羅獻祭，被責備", en: "Saul’s sacrifice and rebuke" },
    { zh: "約拿單與拿兵器的少年", en: "Jonathan and his armor bearer" },
    { zh: "掃羅與亞瑪力人；被廢", en: "Saul and Amalek; rejected" },
    { zh: "撒母耳膏立大衛", en: "Samuel anoints David" },
    { zh: "大衛與歌利亞", en: "David and Goliath" },
    { zh: "約拿單與大衛結盟；掃羅的嫉妒", en: "Jonathan’s covenant with David; Saul’s jealousy" },
    { zh: "米甲幫助大衛逃走", en: "Michal helps David escape" },
    { zh: "約拿單的箭", en: "Jonathan’s arrows" },
    { zh: "大衛在挪伯與迦特", en: "David at Nob and Gath" },
    { zh: "亞杜蘭洞；挪伯祭司被殺", en: "The cave of Adullam; the priests of Nob killed" },
    { zh: "基伊拉；約拿單堅固大衛", en: "Keilah; Jonathan strengthens David" },
    { zh: "大衛在洞裡不殺掃羅", en: "David spares Saul in the cave" },
    { zh: "拿八與亞比該", en: "Nabal and Abigail" },
    { zh: "大衛夜入掃羅營，再次不殺他", en: "David spares Saul a second time at night" },
    { zh: "大衛在非利士人的地", en: "David among the Philistines" },
    { zh: "隱‧多珥的交鬼婦人", en: "The medium at Endor" },
    { zh: "非利士人不要大衛同去", en: "The Philistines refuse David" },
    { zh: "洗革拉被焚，大衛追回", en: "Ziklag burned; David recovers all" },
    { zh: "掃羅與約拿單之死", en: "The deaths of Saul and Jonathan" }
  ],
  notes: {
    zh: "小提示：撒母耳記上下原是一卷書。經文有許多值得留意的地方：歌利亞的身高在希伯來文是「六肘零一虎口」（17:4），七十士譯本與一份昆蘭抄本是「四肘零一虎口」；七十士譯本的 17–18 章也比希伯來文短。15:3 對亞瑪力人的「滅絕」是難讀的經文；15:11 與 15:29 對神「後悔」的說法看似相反。「從耶和華那裡來的惡魔」（16:14）、挪伯祭司被殺（22 章）、隱‧多珥的婦人（28 章）、掃羅之死（31 章，與撒下 1 章略有不同）都有不同的讀法。讀時要分辨「記載」與「認可」。",
    en: "Good to know: 1 and 2 Samuel were originally one scroll. Several texts deserve attention: Goliath’s height is “six cubits and a span” in the Hebrew (17:4) but “four cubits and a span” in the Septuagint and a Qumran scroll, and the Septuagint of chapters 17–18 is shorter than the Hebrew. The “ban” on Amalek (15:3) is a hard text; God’s “regret” in 15:11 and 15:35 seems to contradict 15:29. “An evil spirit from Yahweh” (16:14), the killing of the priests of Nob (ch. 22), the medium at Endor (ch. 28) and Saul’s death (ch. 31, slightly different from 2 Sam 1) are read in different ways. Distinguish “recorded” from “approved.”"
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "hannah", book: "1samuel", no: 1, kind: "person", type: "faith", rarity: 4,
    zh: "哈拿", en: "Hannah",
    tag: { zh: "這是我從耶和華那裡求來的", en: "Because I Have Asked Him of Yahweh" },
    role: { zh: "撒母耳的母親，在示羅禱告的婦人（1–2 章）", en: "Samuel’s mother, the woman who prayed at Shiloh (chs. 1–2)" },
    ch: [1, 2],
    names: ["哈拿"],
    moves: [
      { zh: "許願", en: "The Vow", ref: "1:11",
        dzh: "你若垂顧婢女的苦情，賜我一個兒子，我必使他終身歸與耶和華。",
        den: "if you will indeed look at the affliction of your servant, and remember me, and not forget your servant, but will give to your servant a boy" },
      { zh: "哈拿之歌", en: "Hannah’s Song", ref: "2:2",
        dzh: "只有耶和華為聖；除他以外沒有可比的，也沒有磐石像我們的神。",
        den: "There is no one as holy as Yahweh, For there is no one besides you, nor is there any rock like our God." }
    ],
    traits: [
      { k: "strength", zh: "在苦痛中沒有放棄，把心傾倒在神面前（1:10, 15）", en: "In pain she did not give up but poured out her soul before God (1:10, 15)" },
      { k: "identity", zh: "把孩子歸還給神：撒母耳終身事奉耶和華（1:28）", en: "Gave the child back to God: Samuel serves Yahweh for life (1:28)" }
    ],
    lesson: {
      zh: "哈拿是以利加拿的妻子，沒有孩子，還受另一位妻子毘尼拿的譏諷（1:6）。她在示羅的殿中，「心裡愁苦，就痛痛哭泣，祈禱耶和華」（1:10）；祭司以利看她嘴唇動而不出聲，以為她醉了（1:13）。她說：「我是心裡愁苦的婦人…我是在耶和華面前傾倒我的心」（1:15）。以利為她祝福。她生了撒母耳，說：「這是我從耶和華那裡求來的」（1:20），孩子斷奶後，她把他交給以利，歸耶和華終身事奉。第 2 章的哈拿之歌，說神使貧窮的人富足、使飢餓的人飽足，不育的生七個孩子（2:5-8）；馬利亞的尊主頌（路 1:46-55）有許多與它相呼應之處。",
      en: "Hannah, wife of Elkanah, is childless and provoked by his other wife Peninnah (1:6). In the house of Yahweh at Shiloh she “was in bitterness of soul, and prayed to Yahweh, weeping bitterly” (1:10); the priest Eli sees her lips moving without sound and thinks she is drunk (1:13). She says, “I am a woman of a sorrowful spirit… I poured out my soul before Yahweh” (1:15). Eli blesses her. She bears Samuel, saying, “Because I have asked him of Yahweh” (1:20), and when he is weaned she brings him to Eli to serve Yahweh for life. Hannah’s song in chapter 2 says God makes the poor rich and the hungry full, and the barren bears seven (2:5–8); Mary’s Magnificat (Luke 1:46–55) echoes it at many points."
    },
    quote: { ref: "1:20",
      zh: "這是我從耶和華那裡求來的",
      en: "Because I have asked him of Yahweh" },
    keyVerses: ["1:2", "1:6", "1:10", "1:11", "1:15", "1:17", "1:20", "1:27", "1:28", "2:1", "2:2", "2:6"],
    intro: {
      zh: "「我的心因耶和華快樂。」（2:1）「撒母耳」的名字意思是「神聽見」，或與「求問」（sha’al）的諧音有關。哈拿的許願要把兒子「終身歸與耶和華」，這與拿細耳人的規定相似（民 6 章）。",
      en: "“My heart exults in Yahweh!” (2:1). “Samuel” sounds like “God has heard” and plays on the word “asked” (sha’al). Hannah’s vow to give her son to Yahweh for life resembles the Nazirite rules (Num 6)."
    },
    tip: {
      zh: "哈拿之歌與馬利亞的尊主頌（路 1:46-55）有許多呼應；「撒母耳」的名字與「求」有諧音。",
      en: "Hannah’s song is echoed in Mary’s Magnificat (Luke 1:46–55); “Samuel” plays on “asked.”"
    },
    related: ["eli_and_his_sons", "samuel", "saul", "jonathan"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "eli_and_his_sons", book: "1samuel", no: 2, kind: "person", type: "wisdom", rarity: 2,
    zh: "以利與他的兒子", en: "Eli and His Sons",
    tag: { zh: "不認識耶和華", en: "They Didn’t Know Yahweh" },
    role: { zh: "示羅的祭司家，敗落於約櫃被擄之日（1–4 章）", en: "The priestly house at Shiloh, which fell the day the ark was taken (chs. 1–4)" },
    ch: [1, 2, 3, 4],
    passages: ["1:9-18", "2:12-36", "3:11-18", "4:10-18"],
    moves: [
      { zh: "惡人", en: "Wicked Men", ref: "2:12",
        dzh: "以利的兩個兒子是惡人，不認識耶和華。",
        den: "Now the sons of Eli were wicked men. They didn’t know Yahweh." },
      { zh: "以利之死", en: "Eli’s Fall", ref: "4:11",
        dzh: "神的約櫃被擄去，以利的兩個兒子何弗尼、非尼哈也都被殺了。",
        den: "God’s ark was taken; and the two sons of Eli, Hophni and Phinehas, were slain." }
    ],
    traits: [
      { k: "strength", zh: "他對撒母耳的指導：「請說，僕人敬聽」（3:9）", en: "He guided Samuel: “Speak, Yahweh; for your servant hears” (3:9)" },
      { k: "weakness", zh: "沒有真正約束兒子的惡行（2:22-25, 29）", en: "Did not truly restrain his sons’ wickedness (2:22–25, 29)" }
    ],
    lesson: {
      zh: "以利是示羅的祭司，年老，眼睛昏花。他的兒子何弗尼與非尼哈「不認識耶和華」（2:12）：他們強取獻祭的肉，又與在會幕門前伺候的婦女行淫（2:13-17, 22）。以利責備他們，卻沒有真正制止；有神人來說，他家要敗落（2:27-36）。耶和華又向少年撒母耳說明這一切（3:11-14）。以色列人在以便以謝被非利士人打敗，以利的兩個兒子死了，約櫃被擄。以利聽到這消息，從座位上往後仰跌，頸項折斷而死，他作以色列的士師四十年（4:18）。",
      en: "Eli is the aged priest at Shiloh, with failing eyesight. His sons Hophni and Phinehas “didn’t know Yahweh” (2:12): they seize the sacrificial meat by force and sleep with the women who serve at the tent’s entrance (2:13–17, 22). Eli rebukes them but does not truly stop them; a man of God comes to say his house will fall (2:27–36). Yahweh tells the young Samuel the same (3:11–14). Israel is beaten by the Philistines, Eli’s two sons die, and the ark is taken. Hearing the news, Eli falls backward from his seat, breaks his neck and dies; he had judged Israel forty years (4:18)."
    },
    quote: { ref: "2:12",
      zh: "以利的兩個兒子是惡人，不認識耶和華",
      en: "the sons of Eli were wicked men" },
    keyVerses: ["1:9", "1:17", "2:12", "2:22", "2:23", "2:29", "2:30", "3:13", "4:11", "4:18"],
    intro: {
      zh: "「你尊重你的兒子過於尊重我。」（2:29）以利的故事問的是：一位屬靈的領袖對家人與同工的失敗要負多少責任。他的後裔亞比亞他後來被所羅門革職（王上 2:27），應驗了這個預言。",
      en: "“You honor your sons above me” (2:29). Eli’s story asks how much a spiritual leader is responsible for the failures of family and colleagues. His descendant Abiathar was later dismissed by Solomon (1 Kgs 2:27), fulfilling this word."
    },
    tip: {
      zh: "以利的後裔亞比亞他被所羅門革職（王上 2:27），應驗了 2:27-36 的預言。",
      en: "Eli’s descendant Abiathar was dismissed by Solomon (1 Kgs 2:27), fulfilling 2:27–36."
    },
    related: ["hannah", "samuel", "ark_among_the_philistines", "ahimelech_and_nob"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "samuel", book: "1samuel", no: 3, kind: "person", type: "vision", rarity: 5,
    zh: "撒母耳", en: "Samuel",
    tag: { zh: "請說，僕人敬聽", en: "Speak, for Your Servant Hears" },
    role: { zh: "最後的士師、先知與立王者（1–16 章）", en: "The last judge, a prophet and king-maker (chs. 1–16)" },
    ch: [1, 2, 3, 7, 8, 9, 10, 11, 12, 13, 15, 16, 19, 25, 28],
    names: ["撒母耳"],
    moves: [
      { zh: "請說，僕人敬聽", en: "Speak; Your Servant Hears", ref: "3:10",
        dzh: "耶和華又來站著，像前三次呼喚說：「撒母耳啊！撒母耳啊！」",
        den: "Yahweh came, and stood, and called as at other times, “Samuel! Samuel!” Then Samuel said, “Speak; for your servant hears.”" },
      { zh: "以便以謝", en: "Ebenezer", ref: "7:12",
        dzh: "撒母耳將一塊石頭立在米斯巴和善的中間，給石頭起名叫以便以謝。",
        den: "Then Samuel took a stone, and set it between Mizpah and Shen, and called its name Ebenezer, saying, “Yahweh helped us until now.”" }
    ],
    traits: [
      { k: "strength", zh: "耶和華與他同在，他所說的話一句都不落空（3:19）", en: "Yahweh was with him and let none of his words fall to the ground (3:19)" },
      { k: "weakness", zh: "他的兒子不行他的道（8:3, 5）", en: "His own sons did not walk in his ways (8:3, 5)" }
    ],
    lesson: {
      zh: "撒母耳從小在示羅的以利身邊事奉。一夜，耶和華呼喚他，他以為是以利，跑去三次；以利才明白是耶和華，教他說：「請說，僕人敬聽」（3:9-10）。「撒母耳長大了，耶和華與他同在，使他所說的話一句都不落空」（3:19）。約櫃被擄後，他呼召百姓歸向耶和華，在米斯巴禱告，在以便以謝立石說：「到如今耶和華都幫助我們」（7:12）。他年老時，百姓要求立王；他不悅，但耶和華說「他們不是厭棄你，乃是厭棄我」（8:7）。他膏立了掃羅，後來又膏立大衛。他是最後一位士師，也是第一位王的先知。",
      en: "Samuel serves from childhood beside Eli at Shiloh. One night Yahweh calls him; he thinks it is Eli and runs three times, until Eli realizes and tells him to say, “Speak; for your servant hears” (3:9–10). “Samuel grew, and Yahweh was with him, and let none of his words fall to the ground” (3:19). After the ark is captured he calls the people back to Yahweh at Mizpah, and at Ebenezer sets up a stone, saying, “Yahweh helped us until now” (7:12). In his old age the people demand a king; he is displeased, but Yahweh says “they have not rejected you, but they have rejected me” (8:7). He anoints Saul, and later David. He is the last of the judges and the first of the kings’ prophets."
    },
    quote: { ref: "3:10",
      zh: "請說，僕人敬聽",
      en: "Speak; for your servant hears" },
    keyVerses: ["1:20", "2:26", "3:4", "3:10", "3:19", "7:3", "7:12", "8:7", "10:1", "12:3", "12:23", "15:22", "16:13"],
    intro: {
      zh: "「請說，僕人敬聽。」（3:10）他的名字意思是「神聽見」。他兼有士師、祭司與先知的職份：他是耶和華話語的出口，也是百姓與王之間的見證（12 章）。後世（耶 15:1；詩 99:6）把他與摩西並列為代求者。",
      en: "“Speak; for your servant hears” (3:10). His name means “God has heard.” He combines the roles of judge, priest and prophet: Yahweh’s word-bearer and a witness between people and king (ch. 12). Later writers (Jer 15:1; Ps 99:6) place him beside Moses as an intercessor."
    },
    tip: {
      zh: "耶利米書 15:1 與詩篇 99:6 把撒母耳與摩西並列為代求者。",
      en: "Jeremiah 15:1 and Psalm 99:6 pair Samuel with Moses as intercessors."
    },
    related: ["hannah", "eli_and_his_sons", "israel_demands_a_king", "samuel_anoints_david"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "ark_among_the_philistines", book: "1samuel", no: 4, kind: "other", type: "power", rarity: 3,
    zh: "約櫃被擄", en: "The Ark Captured",
    tag: { zh: "榮耀離開以色列了", en: "The Glory Has Departed from Israel" },
    role: { zh: "以色列人把約櫃當作護身符（4–6 章）", en: "Israel treats the ark like a charm (chs. 4–6)" },
    ch: [4, 5, 6],
    passages: ["4:1-22", "5:1-12", "6:1-21"],
    moves: [
      { zh: "約櫃被擄", en: "The Ark Taken", ref: "4:11",
        dzh: "神的約櫃被擄去，以利的兩個兒子何弗尼、非尼哈也都被殺了。",
        den: "God’s ark was taken; and the two sons of Eli, Hophni and Phinehas, were slain." },
      { zh: "大袞仆倒", en: "Dagon Falls", ref: "5:3",
        dzh: "次日清早，亞實突人起來，見大袞仆倒在耶和華的約櫃前，臉伏於地。",
        den: "When the people of Ashdod arose early on the next day, behold, Dagon had fallen on his face to the ground before Yahweh’s ark." }
    ],
    traits: [
      { k: "weakness", zh: "百姓把約櫃當作法寶，而不是尋求耶和華（4:3）", en: "The people used the ark like a talisman rather than seeking Yahweh (4:3)" },
      { k: "identity", zh: "神不需要人的保護：在敵人的廟裡，祂自己顯為大（5:3-4）", en: "God needs no protection: in the enemy’s temple he shows himself great (5:3–4)" }
    ],
    lesson: {
      zh: "以色列人與非利士人在以便以謝交戰，死了四千人。長老說：「我們不如將耶和華的約櫃從示羅抬到我們這裡來」（4:3），結果又敗了，三萬步兵死了，約櫃被擄，何弗尼與非尼哈也死了（4:10-11）。以利的媳婦，非尼哈的妻子，臨產時聽見消息，生下孩子，起名「以迦博」，說：「榮耀離開以色列了！」（4:21）非利士人把約櫃抬到亞實突大袞廟，大袞仆倒在約櫃前，又有瘟疫；約櫃被轉移到迦特、以革倫，都有災難（5 章）。非利士人終於用新車載著約櫃，連同賠罪的金子，送回伯示麥（6 章）。約櫃不是護身符：神不被任何人所操縱。",
      en: "Israel fights the Philistines at Ebenezer and loses four thousand men. The elders say, “Let us get the ark of Yahweh’s covenant out of Shiloh and bring it to us” (4:3), and they lose again: thirty thousand foot soldiers die, the ark is captured, and Hophni and Phinehas die (4:10–11). Phinehas’s wife, in labor when she hears the news, bears a son and names him Ichabod, saying, “The glory has departed from Israel” (4:21). The Philistines bring the ark into Dagon’s temple at Ashdod; Dagon falls before it, and plague breaks out; moved to Gath and Ekron, it brings disaster there too (ch. 5). At last the Philistines send it back on a new cart with gold guilt offerings to Beth Shemesh (ch. 6). The ark is no charm: God can’t be manipulated."
    },
    quote: { ref: "4:21",
      zh: "榮耀離開以色列了",
      en: "The glory has departed from Israel" },
    keyVerses: ["4:3", "4:4", "4:10", "4:11", "4:21", "5:3", "5:4", "5:6", "6:2", "6:19", "6:20"],
    intro: {
      zh: "「榮耀離開以色列了！」（4:21）這是約櫃故事的轉折：神不是被約櫃所限制。6:19 記載伯示麥人因擅看約櫃而死的人數，希伯來文抄本是「五萬零七十人」，有些學者認為是抄寫的變化，數字有不同讀法。",
      en: "“The glory has departed from Israel!” (4:21). A turning point: God isn’t contained by the ark. At 6:19 the Hebrew gives the number struck at Beth Shemesh as 50,070, which some scholars take as a scribal change; the number is read differently."
    },
    tip: {
      zh: "6:19 伯示麥人死亡的人數（希伯來文五萬零七十）有不同讀法；約櫃不是護身符。",
      en: "The death toll at Beth Shemesh (6:19, 50,070 in Hebrew) is read differently; the ark is no charm."
    },
    related: ["eli_and_his_sons", "samuel", "israel_demands_a_king", "hannah"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "israel_demands_a_king", book: "1samuel", no: 5, kind: "other", type: "wisdom", rarity: 3,
    zh: "要求立王", en: "Israel Demands a King",
    tag: { zh: "像列國一樣", en: "Like All the Nations" },
    role: { zh: "從士師到君主制（8、12 章）", en: "From judges to monarchy (chs. 8 and 12)" },
    ch: [8, 12],
    passages: ["8:1-22", "12:1-25"],
    moves: [
      { zh: "給我們一個王", en: "Give Us a King", ref: "8:5",
        dzh: "現在求你為我們立一個王治理我們，像列國一樣。",
        den: "Now make us a king to judge us like all the nations." },
      { zh: "選擇之後", en: "After the Choice", ref: "12:14",
        dzh: "你們和治理你們的王也都順從耶和華─你們的神就好了。",
        den: "then both you and also the king who reigns over you are followers of Yahweh your God." }
    ],
    traits: [
      { k: "weakness", zh: "要「像列國一樣」，而不是依靠耶和華為王（8:5, 7）", en: "Wanted “like all the nations,” not Yahweh as king (8:5, 7)" },
      { k: "strength", zh: "撒母耳警告王權的代價，也仍然承諾為他們禱告（8:11-18；12:23）", en: "Samuel warns of the cost of kingship and still promises to pray for them (8:11–18; 12:23)" }
    ],
    lesson: {
      zh: "撒母耳年老，他的兒子不行他的道（8:3）。以色列的長老對他說：「現在求你為我們立一個王治理我們，像列國一樣」（8:5）。撒母耳不悅，耶和華卻說：「他們不是厭棄你，乃是厭棄我，不要我作他們的王」（8:7）。他警告：王會徵召你們的兒女，奪取你們的田園，使你們作他的僕人（8:11-18）。百姓仍說：「不然！我們定要一個王」（8:19）。第 12 章，撒母耳在王面前告別，說明這個決定的重量：不管有王沒有王，「你們若敬畏耶和華，事奉他，聽從他的話…就好了」（12:14）。申命記 17:14-20 早已預見並限制王權；這件事本身是罪或是被許可的，有不同的讀法。",
      en: "Samuel is old, and his sons do not walk in his ways (8:3). Israel’s elders say to him, “Now make us a king to judge us like all the nations” (8:5). Samuel is displeased, but Yahweh says, “they have not rejected you, but they have rejected me as the king over them” (8:7). He warns that a king will take their sons and daughters and fields and make them his servants (8:11–18). The people reply, “No; but we will have a king over us” (8:19). In chapter 12 Samuel, farewelling before the king, spells out the weight of the decision: with or without a king, “If you will fear Yahweh, and serve him, and listen to his voice… then both you and also the king who reigns over you are followers of Yahweh your God” (12:14). Deuteronomy 17:14–20 had foreseen and limited kingship; whether asking was itself sin or permitted is read differently."
    },
    quote: { ref: "8:7",
      zh: "他們不是厭棄你，乃是厭棄我，不要我作他們的王",
      en: "they have not rejected you, but they have rejected me as the king over them" },
    keyVerses: ["8:3", "8:5", "8:7", "8:11", "8:18", "8:19", "12:12", "12:14", "12:20", "12:22", "12:23"],
    intro: {
      zh: "「他們不是厭棄你，乃是厭棄我。」（8:7）撒母耳記對君主制有「贊成」與「反對」兩種聲音（9–11 章對王有肯定，8、12 章有警告）；學者認為這是不同傳統的編輯，也有人認為是對王權的複雜評價。",
      en: "“They have rejected me as the king over them” (8:7). Samuel contains both “pro” and “anti” voices on monarchy (chs. 9–11 are positive about the king; chs. 8 and 12 are warnings); scholars see different traditions edited together, others a complex assessment of kingship."
    },
    tip: {
      zh: "撒母耳記中對君主制有贊成與警告兩種聲音；要求立王是罪或被許可，有不同讀法。",
      en: "Samuel carries both approving and warning voices on kingship; whether asking was sin or permitted is read differently."
    },
    related: ["samuel", "saul", "hannah", "saul_rejected"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "saul", book: "1samuel", no: 6, kind: "person", type: "power", rarity: 5,
    zh: "掃羅", en: "Saul",
    tag: { zh: "以色列的第一位王", en: "Israel’s First King" },
    role: { zh: "便雅憫人，被膏的王，後來被廢（9–31 章）", en: "A Benjamite, anointed king, later rejected (chs. 9–31)" },
    ch: [9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 31],
    names: ["掃羅"],
    moves: [
      { zh: "新的心", en: "Another Heart", ref: "10:9",
        dzh: "掃羅轉身離別撒母耳，神就賜他一個新心。",
        den: "when he had turned his back to go from Samuel, God gave him another heart; and all those signs happened that day." },
      { zh: "你比我公義", en: "You Are More Righteous Than I", ref: "24:17",
        dzh: "你比我公義；因為你以善待我，我卻以惡待你。",
        den: "You are more righteous than I; for you have done good to me, whereas I have done evil to you." }
    ],
    traits: [
      { k: "strength", zh: "起初謙卑：「躲在器具中」（10:22）；勇敢救了基列‧雅比（11 章）", en: "Humble at first: “hidden among the baggage” (10:22); rescued Jabesh Gilead (ch. 11)" },
      { k: "weakness", zh: "恐懼人過於神、嫉妒、多疑，後來求問交鬼的婦人（13；18；28 章）", en: "Feared people more than God; jealous, suspicious, and finally consulted a medium (chs. 13; 18; 28)" }
    ],
    lesson: {
      zh: "掃羅是便雅憫人基士的兒子，「又健壯、又俊美，在以色列人中沒有一個能比他的；身體比眾民高過一頭」（9:2）。他為尋找走失的驢遇見撒母耳，被膏為王；加冕時，他卻「藏在器具中」（10:22）。他最初的功績：救基列‧雅比（11 章）。但在非利士戰爭中，他沒等撒母耳就獻祭（13 章），又沒有照吩咐滅盡亞瑪力人（15 章），耶和華的靈就離開他（16:14）。他嫉妒大衛，多次想要殺他，甚至殺了挪伯的祭司。最後，他求問隱‧多珥的婦人，次日在基利波山戰死（28、31 章）。他是一個被神揀選、卻因恐懼和驕傲而一步一步走下去的人。他在 24:17 的承認，是他一生中少有的清醒的時刻。",
      en: "Saul son of Kish, a Benjamite, is “an impressive young man; and there was not among the children of Israel a better person than he. From his shoulders and upward he was taller than any of the people” (9:2). Searching for lost donkeys he meets Samuel and is anointed; at the public choosing he is found “hidden among the baggage” (10:22). His early triumph: rescuing Jabesh Gilead (ch. 11). But in the Philistine war he offers sacrifice without waiting for Samuel (ch. 13) and fails to destroy Amalek as commanded (ch. 15), and Yahweh’s Spirit departs from him (16:14). He grows jealous of David, repeatedly tries to kill him, and even has the priests of Nob killed. At the end he consults the medium at Endor and dies on Mount Gilboa the next day (chs. 28, 31). A man God chose who, through fear and pride, slid down step by step. His admission in 24:17 is one of the few clear moments in his life."
    },
    quote: { ref: "9:2",
      zh: "身體比眾民高過一頭",
      en: "From his shoulders and upward he was taller than any of the people" },
    keyVerses: ["9:2", "10:1", "10:9", "10:22", "11:6", "13:13", "14:45", "15:23", "16:14", "18:9", "24:17", "28:7", "31:4"],
    intro: {
      zh: "「耶和華的靈離開掃羅。」（16:14）掃羅的故事是聖經最有同情心的悲劇之一；大衛為他與約拿單作了哀歌（撒下 1:19-27）。使徒保羅也叫掃羅（徒 13:21）：保羅在演講中提到以色列的第一位王，同樣來自便雅憫支派。",
      en: "“Yahweh’s Spirit departed from Saul” (16:14). Saul’s is one of the Bible’s most sympathetic tragedies; David composes a lament for him and Jonathan (2 Sam 1:19–27). The apostle Paul, who was also called Saul, was from the same tribe of Benjamin and mentions Israel’s first king in his speech (Acts 13:21)."
    },
    tip: {
      zh: "使徒保羅也叫掃羅，同屬便雅憫支派；大衛為掃羅與約拿單作了哀歌（撒下 1 章）。",
      en: "The apostle Paul was also called Saul, of the same tribe of Benjamin; David wrote a lament for Saul and Jonathan (2 Sam 1)."
    },
    related: ["saul_rejected", "jonathan", "saul_jealous_of_david", "death_of_saul"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "saul_rejected", book: "1samuel", no: 7, kind: "other", type: "wisdom", rarity: 4,
    zh: "聽命勝於獻祭", en: "To Obey Is Better Than Sacrifice",
    tag: { zh: "你已被棄絕作王", en: "Rejected as King" },
    role: { zh: "掃羅兩次違命，被廢（13、15 章）", en: "Saul’s two acts of disobedience and his rejection (chs. 13, 15)" },
    ch: [13, 15],
    passages: ["13:5-14", "15:1-35"],
    moves: [
      { zh: "糊塗事", en: "You Have Done Foolishly", ref: "13:14",
        dzh: "現在你的王位必不長久。耶和華已經尋著一個合他心意的人。",
        den: "But now your kingdom will not continue. Yahweh has sought for himself a man after his own heart" },
      { zh: "悖逆如邪術", en: "Rebellion Like Witchcraft", ref: "15:23",
        dzh: "悖逆的罪與行邪術的罪相等。你既厭棄耶和華的命令，耶和華也厭棄你作王。",
        den: "For rebellion is as the sin of witchcraft, and stubbornness is as idolatry and teraphim." }
    ],
    traits: [
      { k: "weakness", zh: "怕人過於怕神：「我怕百姓，聽從了他們的話」（15:24）", en: "Feared people more than God: “I feared the people, and obeyed their voice” (15:24)" },
      { k: "identity", zh: "「合他心意的人」：大衛的出場（13:14）", en: "“A man after his own heart”: David foreshadowed (13:14)" }
    ],
    lesson: {
      zh: "在吉甲，非利士人大軍壓境，百姓四散，撒母耳遲到，掃羅就自己獻了燔祭（13:8-9）。撒母耳說：「你做了糊塗事了…現在你的王位必不長久。耶和華已經尋著一個合他心意的人」（13:13-14）。第 15 章，撒母耳吩咐掃羅攻打亞瑪力人，把他們與一切所有的「滅絕淨盡」（15:3）；掃羅卻留下亞甲王和上好的牛羊，說是要獻給耶和華（15:9, 15）。撒母耳說：「耶和華喜悅燔祭和平安祭，豈如喜悅人聽從他的話呢？聽命勝於獻祭；順從勝於公羊的脂油」（15:22）。掃羅承認：「我有罪了…因我懼怕百姓，聽從了他們的話」（15:24）。撒母耳轉身離去，掃羅拉住他的外袍，扯裂；撒母耳說：耶和華今日把以色列的國從你身上撕裂（15:27-28）。亞瑪力的「滅絕」是難讀的經文，與申命記 25:17-19 相關。",
      en: "At Gilgal, with the Philistines massing and the people scattering, Saul grows impatient when Samuel is late and offers the burnt offering himself (13:8–9). Samuel says, “You have done foolishly… now your kingdom will not continue. Yahweh has sought for himself a man after his own heart” (13:13–14). In chapter 15, Samuel tells Saul to attack Amalek and “utterly destroy” all that they have (15:3); Saul spares King Agag and the best sheep and cattle, saying they are for sacrifice to Yahweh (15:9, 15). Samuel answers: “Has Yahweh as great delight in burnt offerings and sacrifices, as in obeying Yahweh’s voice? Behold, to obey is better than sacrifice, and to listen than the fat of rams” (15:22). Saul admits, “I have sinned… because I feared the people, and obeyed their voice” (15:24). As Samuel turns away Saul grabs his robe and it tears; Samuel says Yahweh has torn the kingdom from him today (15:27–28). The “ban” on Amalek is a hard text, linked to Deuteronomy 25:17–19."
    },
    quote: { ref: "15:22",
      zh: "聽命勝於獻祭；順從勝於公羊的脂油",
      en: "to obey is better than sacrifice, and to listen than the fat of rams" },
    keyVerses: ["13:8", "13:9", "13:13", "13:14", "15:3", "15:9", "15:11", "15:22", "15:23", "15:24", "15:29", "15:35"],
    intro: {
      zh: "「聽命勝於獻祭。」（15:22）15:11 與 15:35 說耶和華「後悔」立掃羅為王，15:29 卻說「以色列的大能者必不致說謊也不致後悔」；解經者理解為神對人的回應有真實的情感，但不是出於不確定。「滅絕」亞瑪力人是難讀的經文，與申命記 7、20 章一併閱讀。",
      en: "“To obey is better than sacrifice” (15:22). 15:11 and 15:35 say Yahweh “regretted” making Saul king, but 15:29 says “the Strength of Israel will not lie nor repent”; interpreters read this as God’s real response to people without uncertainty. The “ban” on Amalek is a hard text, read together with Deuteronomy 7 and 20."
    },
    tip: {
      zh: "15:11 神「後悔」與 15:29 「必不後悔」如何並存有不同讀法；亞瑪力的「滅絕」是難讀的經文。",
      en: "How God’s “regret” (15:11) fits 15:29 (“will not repent”) is read differently; the ban on Amalek is a hard text."
    },
    related: ["saul", "samuel", "samuel_anoints_david", "israel_demands_a_king"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "jonathan", book: "1samuel", no: 8, kind: "person", type: "love", rarity: 5,
    zh: "約拿單", en: "Jonathan",
    tag: { zh: "愛大衛，如同愛自己的性命", en: "Loved David as His Own Soul" },
    role: { zh: "掃羅的長子，大衛最忠誠的朋友（13–31 章）", en: "Saul’s eldest son and David’s most loyal friend (chs. 13–31)" },
    ch: [13, 14, 18, 19, 20, 23, 31],
    names: ["約拿單"],
    moves: [
      { zh: "多人少人沒有分別", en: "By Many or by Few", ref: "14:6",
        dzh: "耶和華使人得勝，不在乎人多人少。",
        den: "It may be that Yahweh will work for us; for there is no restraint on Yahweh to save by many or by few." },
      { zh: "結盟", en: "The Covenant", ref: "18:3",
        dzh: "約拿單愛大衛如同愛自己的性命，就與他結盟。",
        den: "Then Jonathan and David made a covenant, because he loved him as his own soul." }
    ],
    traits: [
      { k: "strength", zh: "信心勇敢：只帶著拿兵器的少年，就攻上非利士營（14 章）", en: "Bold faith: with only his armor bearer he attacked a Philistine garrison (ch. 14)" },
      { k: "identity", zh: "放下自己的王位，承認並支持大衛（18:4；23:17）", en: "Set aside his own claim to the throne and backed David (18:4; 23:17)" }
    ],
    lesson: {
      zh: "約拿單是掃羅的兒子，一位勇敢的將軍。他對拿兵器的少年說：「我們不如過到未受割禮人的防營那裡去，或者耶和華為我們施展能力；因為耶和華使人得勝，不在乎人多人少」（14:6），帶頭攻上，使非利士人大亂。大衛殺了歌利亞後，「約拿單的心與大衛的心深相契合。約拿單愛大衛，如同愛自己的性命」（18:1）；他把自己的外袍、戰衣、刀、弓、腰帶給了大衛（18:4），知道神要揀選大衛，不是他自己。他幾次在父親與朋友之間，冒險為大衛辯護、傳消息（19、20 章）；最後在樹林裡去見大衛，說：「不要懼怕…你必作以色列的王，我也作你的宰相」（23:17）。他與掃羅一同戰死於基利波山（31 章）。大衛為他作了哀歌（撒下 1 章）。",
      en: "Jonathan is Saul’s son and a bold commander. He says to his armor bearer, “Come, let us go over to the garrison of these uncircumcised. It may be that Yahweh will work for us; for there is no restraint on Yahweh to save by many or by few” (14:6), and leads an attack that throws the Philistines into panic. After David kills Goliath, “the soul of Jonathan was knit with the soul of David, and Jonathan loved him as his own soul” (18:1); he gives David his robe, armor, sword, bow and belt (18:4), accepting that God has chosen David and not himself. Several times he risks his father’s anger to defend David and warn him (chs. 19, 20); at the last he goes to David in the wood and says, “Don’t be afraid… you will be king over Israel, and I will be next to you” (23:17). He dies with Saul on Mount Gilboa (ch. 31), and David composes a lament for him (2 Sam 1)."
    },
    quote: { ref: "14:6",
      zh: "耶和華使人得勝，不在乎人多人少",
      en: "there is no restraint on Yahweh to save by many or by few" },
    keyVerses: ["14:6", "14:12", "14:45", "18:1", "18:3", "18:4", "19:4", "20:42", "23:16", "23:17", "31:2"],
    intro: {
      zh: "「約拿單愛大衛，如同愛自己的性命。」（18:1）大衛與約拿單的友誼，是聖經中最美的友誼故事之一；後來大衛照著這個盟約，善待約拿單的兒子米非波設（撒下 9 章）。「愛」在這裡是結盟與忠誠，在古代近東盟約的語言中常見。",
      en: "“Jonathan loved him as his own soul” (18:1). David and Jonathan’s friendship is one of the Bible’s most beautiful; David later keeps this covenant by showing kindness to Jonathan’s son Mephibosheth (2 Sam 9). “Love” here is the language of covenant loyalty, common in ancient Near Eastern treaties."
    },
    tip: {
      zh: "這裡的「愛」是結盟與忠誠的語言；大衛後來善待約拿單的兒子米非波設（撒下 9 章）。",
      en: "“Love” here is covenant-loyalty language; David later cared for Jonathan’s son Mephibosheth (2 Sam 9)."
    },
    related: ["saul", "david_and_goliath", "saul_jealous_of_david", "death_of_saul"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "samuel_anoints_david", book: "1samuel", no: 9, kind: "other", type: "vision", rarity: 4,
    zh: "膏立大衛", en: "Samuel Anoints David",
    tag: { zh: "耶和華是看內心", en: "Yahweh Looks at the Heart" },
    role: { zh: "伯利恆的牧羊少年被選中（16:1-13）", en: "The shepherd boy of Bethlehem is chosen (16:1–13)" },
    ch: [16],
    passages: ["16:1-13"],
    moves: [
      { zh: "不看外貌", en: "Not the Outward Appearance", ref: "16:7",
        dzh: "不要看他的外貌和他身材高大，我不揀選他。",
        den: "Don’t look on his face, or on the height of his stature, because I have rejected him" },
      { zh: "耶和華的靈", en: "Yahweh’s Spirit", ref: "16:13",
        dzh: "從這日起，耶和華的靈就大大感動大衛。",
        den: "Then Yahweh’s Spirit came mightily on David from that day forward." }
    ],
    traits: [
      { k: "strength", zh: "最小的、被忘記在羊群中的，反而是被揀選的（16:11）", en: "The youngest, left with the sheep, is the one chosen (16:11)" },
      { k: "identity", zh: "「合他心意的人」（13:14）的實現", en: "The fulfillment of “a man after his own heart” (13:14)" }
    ],
    lesson: {
      zh: "耶和華對撒母耳說：「你為掃羅悲哀要到幾時呢？…我差你往伯利恆人耶西那裡去，因為我在他眾子之內預定一個作王的」（16:1）。耶西的長子以利押出現時，撒母耳心想必是他，耶和華卻說：「不要看他的外貌和他身材高大，我不揀選他。因為，耶和華不像人看人：人是看外貌；耶和華是看內心」（16:7）。七個兒子都過去了，都不是；最後有人把還在放羊的小兒子大衛叫來，「面色光紅，雙目清秀，容貌俊美」（16:12）。「撒母耳就用角裡的膏油，在他諸兄中膏了他。從這日起，耶和華的靈就大大感動大衛」（16:13）。",
      en: "Yahweh says to Samuel, “How long will you mourn for Saul?… I am sending you to Jesse the Bethlehemite: for I have provided myself a king among his sons” (16:1). When Jesse’s eldest, Eliab, comes in, Samuel thinks he must be the one, but Yahweh says, “Don’t look on his face, or on the height of his stature, because I have rejected him; for I don’t see as man sees. For man looks at the outward appearance, but Yahweh looks at the heart” (16:7). Seven sons pass, none chosen; at last the youngest, David, is fetched from the sheep, “ruddy, with beautiful eyes, and good looking” (16:12). “Then Samuel took the horn of oil, and anointed him in the middle of his brothers. Then Yahweh’s Spirit came mightily on David from that day forward” (16:13)."
    },
    quote: { ref: "16:7",
      zh: "耶和華不像人看人：人是看外貌；耶和華是看內心",
      en: "man looks at the outward appearance, but Yahweh looks at the heart" },
    keyVerses: ["16:1", "16:6", "16:7", "16:11", "16:12", "16:13", "16:14"],
    intro: {
      zh: "「耶和華是看內心。」（16:7）大衛的名字意思是「被愛的」。他在眾兄弟中被膏，但他仍然要等許多年才登基；撒母耳的膏立不是立刻的王位，而是呼召的開始。使徒行傳 13:22 稱他為「合我心意的人」。",
      en: "“Yahweh looks at the heart” (16:7). “David” means “beloved.” He is anointed among his brothers but waits many years before reigning; Samuel’s anointing is the start of a calling, not an immediate throne. Acts 13:22 calls him “a man after my heart.”"
    },
    tip: {
      zh: "膏立之後，大衛仍等了許多年才登基；使徒行傳 13:22 稱他為「合我心意的人」。",
      en: "After the anointing David waited many years to reign; Acts 13:22 calls him “a man after my heart.”"
    },
    related: ["samuel", "saul_rejected", "david_and_goliath", "saul"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "david_and_goliath", book: "1samuel", no: 10, kind: "other", type: "faith", rarity: 6,
    zh: "大衛與歌利亞", en: "David and Goliath",
    tag: { zh: "爭戰的勝敗全在乎耶和華", en: "The Battle Is Yahweh’s" },
    role: { zh: "牧童大衛擊倒非利士勇士（17 章）", en: "The shepherd boy David fells the Philistine champion (ch. 17)" },
    ch: [17],
    passages: ["17:1-58"],
    moves: [
      { zh: "奉萬軍耶和華的名", en: "In the Name of Yahweh of Armies", ref: "17:45",
        dzh: "你來攻擊我，是靠著刀槍和銅戟；我來攻擊你，是靠著萬軍之耶和華的名。",
        den: "You come to me with a sword, with a spear, and with a javelin; but I come to you in the name of Yahweh of Armies" },
      { zh: "機弦與石頭", en: "A Sling and a Stone", ref: "17:50",
        dzh: "大衛用機弦甩石，勝了那非利士人，打死他；大衛手中卻沒有刀。",
        den: "So David prevailed over the Philistine with a sling and with a stone, and struck the Philistine, and killed him; but there was no sword in the hand of David." }
    ],
    traits: [
      { k: "strength", zh: "信靠耶和華，曾救他脫離獅子與熊的爪（17:37）", en: "Trust in Yahweh, who delivered him from the lion and the bear (17:37)" },
      { k: "identity", zh: "牧童成為以色列的拯救者（17:50）", en: "The shepherd boy becomes Israel’s savior (17:50)" }
    ],
    lesson: {
      zh: "非利士人的勇士歌利亞，是迦特人，身高「六肘零一虎口」（17:4），每日早晚出來向以色列罵陣四十天。掃羅與全軍都懼怕。大衛受父親差遣，給哥哥們送餅，聽見這話，說：「這未受割禮的非利士人是誰呢？竟敢向永生神的軍隊罵陣嗎？」（17:26）他告訴掃羅，他曾打死獅子與熊：「耶和華救我脫離獅子和熊的爪，也必救我脫離這非利士人的手」（17:37）。他不穿掃羅的戰甲，只拿杖、機弦與五塊光滑的石子。他向歌利亞說：「你來攻擊我，是靠著刀槍和銅戟；我來攻擊你，是靠著萬軍之耶和華的名…爭戰的勝敗全在乎耶和華」（17:45-47）。一塊石子打中前額，歌利亞倒地，大衛用他的刀斬了他的頭（17:49-51）。",
      en: "The Philistine champion Goliath of Gath, “six cubits and a span” tall (17:4), comes out morning and evening for forty days to defy Israel. Saul and the whole army are afraid. David, sent by his father with bread for his brothers, hears it and says, “who is this uncircumcised Philistine, that he should defy the armies of the living God?” (17:26). He tells Saul he has killed a lion and a bear: “Yahweh who delivered me out of the paw of the lion, and out of the paw of the bear, he will deliver me out of the hand of this Philistine” (17:37). He declines Saul’s armor and takes his staff, his sling and five smooth stones. To Goliath he says, “You come to me with a sword, with a spear, and with a javelin; but I come to you in the name of Yahweh of Armies… the battle is Yahweh’s” (17:45–47). A stone strikes the forehead; Goliath falls, and David cuts off his head with Goliath’s own sword (17:49–51)."
    },
    quote: { ref: "17:47",
      zh: "爭戰的勝敗全在乎耶和華",
      en: "the battle is Yahweh’s" },
    keyVerses: ["17:4", "17:11", "17:26", "17:34", "17:37", "17:38", "17:40", "17:45", "17:47", "17:49", "17:50"],
    intro: {
      zh: "「爭戰的勝敗全在乎耶和華。」（17:47）歌利亞的身高，希伯來文是「六肘零一虎口」（約 2.9 米），七十士譯本與一份昆蘭抄本是「四肘零一虎口」（約 2 米）。七十士譯本的 17–18 章也比希伯來文短。撒母耳記下 21:19 說殺歌利亞的是伯利恆人伊勒哈難，這是否是不同的人，有不同的解釋（參代上 20:5）。",
      en: "“The battle is Yahweh’s” (17:47). Goliath’s height is “six cubits and a span” in Hebrew (about 2.9 m); the Septuagint and a Qumran scroll have “four cubits and a span” (about 2 m). The Septuagint of chapters 17–18 is also shorter than the Hebrew. 2 Samuel 21:19 says Elhanan of Bethlehem killed Goliath; how that fits is explained in different ways (cf. 1 Chr 20:5)."
    },
    tip: {
      zh: "歌利亞的身高在希伯來文與七十士譯本不同；撒下 21:19 說殺歌利亞的是伊勒哈難，有不同解釋。",
      en: "Goliath’s height differs in Hebrew and Septuagint; 2 Sam 21:19 credits Elhanan, explained in different ways."
    },
    related: ["samuel_anoints_david", "jonathan", "saul_jealous_of_david", "saul"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "saul_jealous_of_david", book: "1samuel", no: 11, kind: "other", type: "scheme", rarity: 3,
    zh: "掃羅的嫉妒", en: "Saul’s Jealousy",
    tag: { zh: "掃羅殺死千千，大衛殺死萬萬", en: "Saul Thousands, David Ten Thousands" },
    role: { zh: "從宮廷到逃亡（18–19 章）", en: "From the court to the run (chs. 18–19)" },
    ch: [18, 19],
    passages: ["18:6-16", "19:1-17"],
    moves: [
      { zh: "婦女的歌", en: "The Women’s Song", ref: "18:7",
        dzh: "眾婦女舞蹈唱和，說：「掃羅殺死千千，大衛殺死萬萬。」",
        den: "The women sang to one another as they played, and said, “Saul has slain his thousands, and David his ten thousands.”" },
      { zh: "怒視", en: "Saul Watched David", ref: "18:9",
        dzh: "從這日起，掃羅就怒視大衛。",
        den: "Saul watched David from that day and forward." }
    ],
    traits: [
      { k: "weakness", zh: "嫉妒與恐懼使掃羅越來越多疑（18:8-9, 12）", en: "Jealousy and fear made Saul more and more suspicious (18:8–9, 12)" },
      { k: "strength", zh: "大衛「行事精明」，耶和華與他同在（18:14）", en: "David “behaved himself wisely,” and Yahweh was with him (18:14)" }
    ],
    lesson: {
      zh: "大衛得勝回來，眾婦女唱說：「掃羅殺死千千，大衛殺死萬萬」（18:7）。掃羅「甚發怒…從這日起，就怒視大衛」（18:8-9）。第二天，從神那裡來的惡魔又臨到掃羅，他拿槍要刺大衛，大衛躲避了兩次（18:10-11）。掃羅又把大衛派去帶兵，希望非利士人殺了他，提出把女兒嫁給他，要他拿一百非利士人的陽皮為禮（18:25）。到第 19 章，掃羅公開命令兒子與臣僕殺大衛，約拿單向父親說情，掃羅暫時回心；但後來又拿槍刺他，派人去大衛家要殺他，米甲救了他（19:11-12）。大衛開始逃亡。",
      en: "After David’s victory the women sing, “Saul has slain his thousands, and David his ten thousands” (18:7). Saul is “very angry… Saul watched David from that day and forward” (18:8–9). The next day an evil spirit from God comes on Saul and he hurls a spear at David, who avoids it twice (18:10–11). Saul sends David out to command troops hoping the Philistines will kill him, and offers his daughter in marriage for a hundred Philistine foreskins (18:25). In chapter 19 Saul openly orders his son and servants to kill David; Jonathan intercedes and Saul relents for a time; but then he hurls a spear again and sends men to David’s house to kill him, and Michal saves him (19:11–12). David begins to flee."
    },
    quote: { ref: "18:7",
      zh: "掃羅殺死千千，大衛殺死萬萬",
      en: "Saul has slain his thousands, and David his ten thousands" },
    keyVerses: ["18:5", "18:7", "18:8", "18:9", "18:10", "18:12", "18:14", "19:1", "19:4", "19:10", "19:12"],
    intro: {
      zh: "「從神那裡來的惡魔。」（18:10）這句話的意思，有許多不同的讀法：神許可的靈、一種精神上的壓迫，或是神的審判；經文沒有說明。大衛在逃亡期間寫了許多詩篇（如詩 34、52、54、56、57、142 篇的標題）。",
      en: "“An evil spirit from God” (18:10). This is read in many ways: a spirit permitted by God, a form of mental torment, or God’s judgment; the text doesn’t explain. During his flight David is credited with several psalms (see the titles of Pss 34, 52, 54, 56, 57, 142)."
    },
    tip: {
      zh: "「從神那裡來的惡魔」有不同讀法；大衛逃亡期間的詩篇（如詩 34、57、142 篇）標題指向這一段。",
      en: "“An evil spirit from God” is read in many ways; the psalm titles of the flight (Pss 34, 57, 142) point to this stretch."
    },
    related: ["saul", "michal", "jonathan", "david_and_goliath"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "michal", book: "1samuel", no: 12, kind: "person", type: "love", rarity: 3,
    zh: "米甲", en: "Michal",
    tag: { zh: "將大衛從窗戶縋下去", en: "She Let David Down Through the Window" },
    role: { zh: "掃羅的女兒，大衛的第一位妻子（18–19、25 章）", en: "Saul’s daughter and David’s first wife (chs. 18–19, 25)" },
    ch: [14, 18, 19, 25],
    names: ["米甲"],
    moves: [
      { zh: "警告", en: "The Warning", ref: "19:11",
        dzh: "大衛的妻米甲對他說：你今夜若不逃命，明日你要被殺。",
        den: "Michal, David’s wife, told him, saying, “If you don’t save your life tonight, tomorrow you will be killed.”" },
      { zh: "窗戶", en: "The Window", ref: "19:12",
        dzh: "於是米甲將大衛從窗戶裡縋下去，大衛就逃走，躲避了。",
        den: "So Michal let David down through the window. He went away, fled, and escaped." }
    ],
    traits: [
      { k: "strength", zh: "在父親與丈夫之間，選擇保護丈夫的性命（19:11-12）", en: "Between father and husband she chose to save her husband’s life (19:11–12)" },
      { k: "weakness", zh: "她的故事沒有圓滿：被父親另嫁他人（25:44）", en: "Her story has no happy end: her father gave her to another man (25:44)" }
    ],
    lesson: {
      zh: "米甲是掃羅的小女兒。經文說她「愛大衛」（18:20）；在聖經裡，這是少數提到女性「愛」男人的記載。掃羅把她嫁給大衛，原是想用她作網羅（18:21）。大衛逃走的那晚，掃羅差人到大衛家，米甲說：「你今夜若不逃命，明日你要被殺」，將他從窗戶縋下去，又把家中的神像放在床上，用羊毛的被蓋著，騙過掃羅的使者（19:11-16）。後來掃羅把米甲另嫁給別人（25:44）。她後來的故事（撒下 3:13-16；6:16-23）更複雜：大衛要她回來，她在窗戶看見大衛在約櫃前跳舞，心裡藐視他。米甲一生都在男人的政治之間被來回交換。",
      en: "Michal is Saul’s younger daughter. The text says she “loved David” (18:20), one of the few places in Scripture that says a woman loved a man. Saul gave her to David, planning to use her as a snare (18:21). The night David escapes, Saul sends men to his house; Michal says, “If you don’t save your life tonight, tomorrow you will be killed,” lets him down through the window, and puts a household idol in the bed under goat-hair cover to deceive Saul’s messengers (19:11–16). Later Saul gives Michal to another man (25:44). Her later story (2 Sam 3:13–16; 6:16–23) is more complex: David demands her back, and from a window she sees him dancing before the ark and despises him. Michal spent her life being passed between men’s politics."
    },
    quote: { ref: "19:12",
      zh: "於是米甲將大衛從窗戶裡縋下去",
      en: "So Michal let David down through the window" },
    keyVerses: ["14:49", "18:20", "18:27", "19:11", "19:12", "19:13", "19:17", "25:44"],
    intro: {
      zh: "「米甲將大衛從窗戶裡縋下去。」（19:12）她的故事讓人想起喇合的窗戶（書 2 章）。詩篇 59 的標題說這是「掃羅差人窺察大衛的家，要殺他」的時候所作的。米甲所說的謊話（19:17）是否被認可，經文沒有評論。",
      en: "“Michal let David down through the window” (19:12). Her story recalls Rahab’s window (Josh 2). The title of Psalm 59 ties it to the time “Saul sent, and they watched the house to kill him.” Whether Michal’s lie (19:17) is approved the text does not comment."
    },
    tip: {
      zh: "詩篇 59 的標題與這一夜有關；米甲的故事在撒母耳記下 3 與 6 章繼續。",
      en: "The title of Psalm 59 ties to this night; Michal’s story continues in 2 Samuel 3 and 6."
    },
    related: ["saul_jealous_of_david", "jonathan", "saul", "david_and_goliath"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "ahimelech_and_nob", book: "1samuel", no: 13, kind: "other", type: "beast", rarity: 2,
    zh: "挪伯的祭司", en: "The Priests of Nob",
    tag: { zh: "祭司城被滅", en: "The City of Priests Destroyed" },
    role: { zh: "亞希米勒幫助大衛，多益向掃羅告密（21–22 章）", en: "Ahimelech helps David and Doeg informs Saul (chs. 21–22)" },
    ch: [21, 22],
    passages: ["21:1-9", "22:6-23"],
    moves: [
      { zh: "聖餅", en: "The Holy Bread", ref: "21:6",
        dzh: "祭司就拿聖餅給他；因為在那裡沒有別樣餅，只有陳設餅。",
        den: "So the priest gave him holy bread; for there was no bread there but the show bread that was taken from before Yahweh" },
      { zh: "多益殺祭司", en: "Doeg Strikes the Priests", ref: "22:18",
        dzh: "以東人多益就去殺祭司，那日殺了穿細麻布以弗得的八十五人。",
        den: "Doeg the Edomite turned, and he attacked the priests, and he killed on that day eighty-five people who wore a linen ephod." }
    ],
    traits: [
      { k: "strength", zh: "亞希米勒把聖餅給飢餓的大衛，在律法與人命之間選擇了人（21:6）", en: "Ahimelech gave the holy bread to hungry David, choosing life over strict rule (21:6)" },
      { k: "weakness", zh: "大衛說謊，使無辜的祭司付出代價（21:2；22:22）", en: "David’s lie cost innocent priests their lives (21:2; 22:22)" }
    ],
    lesson: {
      zh: "大衛逃亡，來到挪伯的祭司亞希米勒那裡，說自己奉王的差遣，要求食物與武器。祭司把聖餅與歌利亞的刀給了他（21:1-9）。以東人多益也在那裡。後來多益向掃羅告密，掃羅召來亞希米勒，指控他們同謀；亞希米勒為自己辯護說不知情（22:14-15）。掃羅叫衛兵殺祭司，衛兵不肯，以東人多益就去殺了穿細麻布以弗得的八十五人，又殺了挪伯城的男女孩童牲畜（22:17-19）。亞希米勒的兒子亞比亞他逃走，投奔大衛，大衛承認：「是我害了你父家的人」（22:22）。耶穌曾引用 21 章的事，說明人的需要比儀式優先（太 12:3-4）；馬可福音 2:26 說是「亞比亞他作大祭司的時候」，與撒母耳記上的亞希米勒略有不同。",
      en: "Fleeing, David comes to Ahimelech the priest at Nob, says he is on the king’s business, and asks for food and weapons. The priest gives him the holy bread and Goliath’s sword (21:1–9). Doeg the Edomite is there. Later Doeg informs Saul, who summons Ahimelech and accuses the priests of conspiracy; Ahimelech protests his ignorance (22:14–15). Saul orders his guards to kill the priests, but they refuse; Doeg the Edomite strikes the priests and kills eighty-five who wore a linen ephod, then strikes Nob, the city of the priests, killing men, women, children and animals (22:17–19). Ahimelech’s son Abiathar escapes to David, who admits, “I have occasioned all the deaths of the persons of your father’s house” (22:22). Jesus cites chapter 21 to show human need outranks ritual (Matt 12:3–4); Mark 2:26 says “in the days of Abiathar the high priest,” which differs slightly from 1 Samuel’s Ahimelech."
    },
    quote: { ref: "21:6",
      zh: "祭司就拿聖餅給他",
      en: "the priest gave him holy bread" },
    keyVerses: ["21:1", "21:2", "21:6", "21:9", "22:9", "22:14", "22:18", "22:19", "22:20", "22:22"],
    intro: {
      zh: "「祭司就拿聖餅給他。」（21:6）馬可福音 2:26 的「亞比亞他」與撒母耳記上的「亞希米勒」，學者有不同的解釋（兩人是父子、名字的互換，或馬可福音是說在亞比亞他的時代）。挪伯的屠殺，是撒母耳記對掃羅最黑暗的描寫，也應驗了 2:31-36 對以利家的預言。",
      en: "“The priest gave him holy bread” (21:6). The “Abiathar” of Mark 2:26 versus 1 Samuel’s “Ahimelech” is explained in different ways (father and son, interchangeable names, or Mark means in Abiathar’s time). The massacre at Nob is the darkest picture of Saul in Samuel, and fulfills the word against Eli’s house in 2:31–36."
    },
    tip: {
      zh: "馬可福音 2:26 的「亞比亞他」與撒母耳記上的「亞希米勒」有不同解釋；挪伯屠殺應驗 2:31-36。",
      en: "Mark 2:26’s “Abiathar” versus 1 Samuel’s “Ahimelech” is explained in different ways; Nob fulfills 2:31–36."
    },
    related: ["saul", "eli_and_his_sons", "saul_jealous_of_david", "david_spares_saul"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "abigail", book: "1samuel", no: 14, kind: "person", type: "wisdom", rarity: 4,
    zh: "亞比該", en: "Abigail",
    tag: { zh: "聰明俊美的婦人", en: "Intelligent and Beautiful" },
    role: { zh: "攔阻大衛流血報仇的婦人（25 章）", en: "The woman who stopped David from bloodshed (ch. 25)" },
    ch: [25, 27, 30],
    names: ["亞比該"],
    moves: [
      { zh: "願這罪歸我", en: "On Me Be the Blame", ref: "25:24",
        dzh: "俯伏在大衛的腳前，說：「我主啊，願這罪歸我！求你容婢女向你進言。」",
        den: "She fell at his feet, and said, “On me, my lord, on me be the blame! Please let your servant speak in your ears.”" },
      { zh: "攔阻報仇", en: "Kept from Blood Guilt", ref: "25:33",
        dzh: "你和你的見識也當稱讚；因為你今日攔阻我親手報仇、流人的血。",
        den: "Blessed is your discretion, and blessed are you, who have kept me today from blood guiltiness, and from avenging myself with my own hand." }
    ],
    traits: [
      { k: "strength", zh: "迅速、有見識，帶著食物去迎接大衛（25:18-19）", en: "Quick and discerning, she went out with provisions to meet David (25:18–19)" },
      { k: "identity", zh: "「聰明俊美」，丈夫卻「剛愎凶惡」（25:3）", en: "“Intelligent and beautiful,” married to a man “surly and evil” (25:3)" }
    ],
    lesson: {
      zh: "富戶拿八在迦密剪羊毛，大衛的人曾保護他的牧人，大衛派人去求一點食物，拿八卻罵他們：「大衛是誰？」（25:10）大衛發怒，帶四百人要殺拿八全家。拿八的妻子亞比該，「是聰明俊美的婦人。拿八為人剛愎凶惡」（25:3），聽僕人說，就急忙預備餅、酒、羊肉等，騎驢去迎接大衛，俯伏在腳前，說：「我主啊，願這罪歸我！」（25:24）她勸大衛不要因為報仇而流無辜的血，免得日後王位上有愧。大衛說：「耶和華…是應當稱頌的，因為他今日使你來迎接我。你和你的見識也當稱讚；因為你今日攔阻我親手報仇、流人的血」（25:32-33）。十天後，耶和華擊打拿八，他就死了；大衛娶亞比該為妻（25:38-42）。",
      en: "The wealthy Nabal is shearing sheep at Carmel; David’s men had protected his shepherds, and David sends to ask for some food, but Nabal insults them: “Who is David?” (25:10). David, furious, sets out with four hundred men to wipe out Nabal’s house. Nabal’s wife Abigail, “intelligent and had a beautiful face; but the man was surly and evil in his doings” (25:3), hears from a servant, quickly gathers bread, wine, sheep and more, rides out on a donkey to meet David and falls at his feet: “On me, my lord, on me be the blame!” (25:24). She urges him not to shed innocent blood in revenge, lest it trouble him later as king. David says, “Blessed is Yahweh, the God of Israel, who sent you today to meet me! Blessed is your discretion, and blessed are you, who have kept me today from blood guiltiness, and from avenging myself with my own hand” (25:32–33). Ten days later Yahweh strikes Nabal and he dies, and David takes Abigail as wife (25:38–42)."
    },
    quote: { ref: "25:33",
      zh: "你和你的見識也當稱讚",
      en: "Blessed is your discretion" },
    keyVerses: ["25:3", "25:10", "25:18", "25:24", "25:28", "25:32", "25:33", "25:38", "25:39", "25:42"],
    intro: {
      zh: "「願這罪歸我！」（25:24）亞比該是聖經中少數用智慧與外交避免暴力的婦人。她提到大衛是「耶和華爭戰」的人，「必為你建立堅固的家」（25:28）。拿八的名字意思是「愚頑」（25:25）。",
      en: "“On me be the blame!” (25:24). Abigail is one of the few in Scripture who averts violence by wisdom and diplomacy. She tells David he fights “Yahweh’s battles” and will have “a sure house” (25:28). Nabal’s name means “fool” (25:25)."
    },
    tip: {
      zh: "拿八的名字意思是「愚頑」（25:25）；亞比該稱大衛為「耶和華爭戰」的人（25:28）。",
      en: "Nabal’s name means “fool” (25:25); Abigail calls David one who fights “Yahweh’s battles” (25:28)."
    },
    related: ["david_spares_saul", "michal", "ziklag_and_strength", "jonathan"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "david_spares_saul", book: "1samuel", no: 15, kind: "other", type: "power", rarity: 4,
    zh: "大衛不殺掃羅", en: "David Spares Saul",
    tag: { zh: "耶和華的受膏者", en: "Yahweh’s Anointed" },
    role: { zh: "兩次有機會，兩次不伸手（24、26 章）", en: "Two chances, two refusals (chs. 24, 26)" },
    ch: [24, 26],
    passages: ["24:1-22", "26:1-25"],
    moves: [
      { zh: "洞中", en: "In the Cave", ref: "24:6",
        dzh: "我的主乃是耶和華的受膏者，我在耶和華面前萬不敢伸手害他。",
        den: "Yahweh forbid that I should do this thing to my lord, Yahweh’s anointed, to stretch out my hand against him, since he is Yahweh’s anointed." },
      { zh: "夜間的營地", en: "The Night Camp", ref: "26:9",
        dzh: "不可害死他。有誰伸手害耶和華的受膏者而無罪呢？",
        den: "Don’t destroy him; for who can stretch out his hand against Yahweh’s anointed, and be guiltless?" }
    ],
    traits: [
      { k: "strength", zh: "拒絕以暴力奪取應許的王位（24:6；26:9）", en: "Refused to seize the promised throne by violence (24:6; 26:9)" },
      { k: "identity", zh: "把審判交給耶和華：「耶和華在你我中間判斷」（24:12）", en: "Left judgment to Yahweh: “Yahweh judge between me and you” (24:12)" }
    ],
    lesson: {
      zh: "掃羅帶三千精兵追大衛，進洞解手，不知道大衛和他的人藏在洞裡。大衛的人說：「耶和華曾應許你說：我要將你的仇敵交在你手裡」（24:4）；大衛只悄悄割下掃羅外袍的衣襟，心裡卻不安。他對跟隨的人說：「我的主乃是耶和華的受膏者，我在耶和華面前萬不敢伸手害他」（24:6）。他出來，向掃羅俯伏，舉起衣襟說：「有人叫我殺你，我卻愛惜你」（24:10）。掃羅哭了，說：「你比我公義…我知道你必要作王」（24:17, 20）。第 26 章又重複：大衛夜入掃羅營，拿走他頭旁的槍和水瓶，對亞比篩說：「不可害死他。有誰伸手害耶和華的受膏者而無罪呢？」（26:9）大衛相信神會在祂的時間成全應許。",
      en: "Saul takes three thousand chosen men to hunt David and goes into a cave to relieve himself, not knowing David and his men are hiding deep within. David’s men say, “the day of which Yahweh said to you, ‘Behold, I will deliver your enemy into your hand’” (24:4); David only quietly cuts off the corner of Saul’s robe, and his conscience troubles him. He says to his men, “Yahweh forbid that I should do this thing to my lord, Yahweh’s anointed, to stretch out my hand against him” (24:6). Coming out, he bows to Saul, holds up the corner of the robe and says, “Some urged me to kill you; but I spared you” (24:10). Saul weeps: “You are more righteous than I… I know well that you will surely be king” (24:17, 20). Chapter 26 repeats it: David enters Saul’s camp at night, takes the spear and water jug from beside his head, and tells Abishai, “Don’t destroy him; for who can stretch out his hand against Yahweh’s anointed, and be guiltless?” (26:9). David trusts God to fulfill the promise in his own time."
    },
    quote: { ref: "24:6",
      zh: "我的主乃是耶和華的受膏者，我在耶和華面前萬不敢伸手害他",
      en: "Yahweh forbid that I should do this thing to my lord, Yahweh’s anointed" },
    keyVerses: ["24:4", "24:6", "24:10", "24:12", "24:17", "24:20", "26:9", "26:10", "26:11", "26:23"],
    intro: {
      zh: "「耶和華的受膏者。」（24:6）兩個故事的相似（洞中與夜營）是學者認為有「雙重」傳統的例子，經文以此強調大衛的品格。掃羅兩次都承認錯誤，卻沒有真正悔改，仍然繼續追捕。",
      en: "“Yahweh’s anointed” (24:6). The similarity of the two stories (cave and night camp) is an example of “doublets” in the text, used here to stress David’s character. Saul confesses both times but does not truly repent and keeps hunting him."
    },
    tip: {
      zh: "兩段故事相似，學者視為「雙重」傳統；掃羅兩次承認，卻沒有真正悔改。",
      en: "The two stories are similar and seen as “doublets”; Saul confesses both times but does not truly repent."
    },
    related: ["saul", "jonathan", "abigail", "the_medium_of_endor"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "the_medium_of_endor", book: "1samuel", no: 16, kind: "other", type: "beast", rarity: 3,
    zh: "隱‧多珥的婦人", en: "The Medium at Endor",
    tag: { zh: "神也離開我了", en: "God Has Departed from Me" },
    role: { zh: "掃羅戰前的最後一夜（28 章）", en: "Saul’s last night before battle (ch. 28)" },
    ch: [28],
    passages: ["28:3-25"],
    moves: [
      { zh: "找交鬼的婦人", en: "Seek a Medium", ref: "28:7",
        dzh: "當為我找一個交鬼的婦人，我好去問她。",
        den: "Seek for me a woman who has a familiar spirit, that I may go to her, and inquire of her." },
      { zh: "神離開我了", en: "God Has Departed", ref: "28:15",
        dzh: "因為非利士人攻擊我，神也離開我，不再藉先知或夢回答我。",
        den: "for the Philistines make war against me, and God has departed from me, and answers me no more" }
    ],
    traits: [
      { k: "weakness", zh: "掃羅曾驅逐交鬼的人，現在自己求問（28:3, 7）", en: "Saul had expelled mediums and now seeks one himself (28:3, 7)" },
      { k: "identity", zh: "婦人對掃羅有憐憫：她請他吃飯（28:21-25）", en: "The woman shows Saul compassion: she feeds him (28:21–25)" }
    ],
    lesson: {
      zh: "非利士人在書念紮營，掃羅看見大軍，心裡恐懼戰兢（28:5）。他求問耶和華，耶和華不用夢、烏陵或先知回答他（28:6）。他曾把交鬼的與行巫術的人從國中除掉（28:3；利 19:31；申 18:10-11），現在卻吩咐臣僕：「當為我找一個交鬼的婦人」（28:7），喬裝夜間去隱‧多珥。婦人說撒母耳上來了，是「如神的」從地裡上來（28:13）。「撒母耳」問：「你為甚麼攪擾我？」掃羅回答：「我甚窘急；因為非利士人攻擊我，神也離開我，不再藉先知或夢回答我」（28:15）。話語是：耶和華已經離開你，國已經交給大衛，明日你和你眾子必與我在一處了（28:16-19）。掃羅昏倒，婦人憐憫他，殺了肥牛犢，做餅給他吃。出現的是真的撒母耳，是神的許可，或是詐術與幻象，有不同的讀法。",
      en: "The Philistines camp at Shunem, and Saul sees their army and his heart trembles (28:5). He inquires of Yahweh, but Yahweh does not answer by dreams, Urim or prophets (28:6). He had driven mediums and wizards out of the land (28:3; Lev 19:31; Deut 18:10–11), yet now orders his servants, “Seek for me a woman who has a familiar spirit” (28:7), and goes by night in disguise to Endor. The woman says she sees a divine being coming up out of the earth (28:13). “Samuel” asks, “Why have you disturbed me?” Saul answers, “I am very distressed; for the Philistines make war against me, and God has departed from me, and answers me no more, by prophets, or by dreams” (28:15). The word: Yahweh has left you, the kingdom is given to David, and “tomorrow you and your sons will be with me” (28:16–19). Saul collapses; the woman has compassion, kills a fattened calf and bakes bread for him. Whether the figure was the real Samuel, allowed by God, or a deception or vision is read differently."
    },
    quote: { ref: "28:15",
      zh: "神也離開我，不再藉先知或夢回答我",
      en: "God has departed from me, and answers me no more" },
    keyVerses: ["28:3", "28:5", "28:6", "28:7", "28:13", "28:15", "28:16", "28:19", "28:20", "28:23"],
    intro: {
      zh: "「神也離開我，不再藉先知或夢回答我。」（28:15）律法禁止求問亡靈（申 18:10-11）；歷代志上 10:13-14 說掃羅死，是因「他求問交鬼的，沒有求問耶和華」。外傳（傳道經 46:20）說撒母耳死後還說預言；這個故事是聖經中唯一明確描寫的一次交鬼場景。",
      en: "“God has departed from me, and answers me no more” (28:15). The law forbids consulting the dead (Deut 18:10–11); 1 Chronicles 10:13–14 says Saul died because he “asked a medium, and did not ask Yahweh.” The apocryphal Ben Sira (46:20) says Samuel prophesied even after death; this is the only such séance scene described in Scripture."
    },
    tip: {
      zh: "出現的是真的撒母耳、神的許可或詐術，有不同讀法；歷代志上 10:13-14 對此作出評語。",
      en: "Whether the figure was the real Samuel, allowed by God or a deception is read differently; 1 Chronicles 10:13–14 comments on it."
    },
    related: ["saul", "samuel", "death_of_saul", "david_spares_saul"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "ziklag_and_strength", book: "1samuel", no: 17, kind: "other", type: "faith", rarity: 2,
    zh: "洗革拉的重建", en: "Ziklag Recovered",
    tag: { zh: "大衛卻倚靠耶和華，心裡堅固", en: "David Strengthened Himself in Yahweh" },
    role: { zh: "大衛最黑暗的時刻（29–30 章）", en: "David’s darkest hour (chs. 29–30)" },
    ch: [29, 30],
    passages: ["29:1-11", "30:1-31"],
    moves: [
      { zh: "心裡堅固", en: "He Strengthened Himself", ref: "30:6",
        dzh: "大衛卻倚靠耶和華─他的神，心裡堅固。",
        den: "but David strengthened himself in Yahweh his God." },
      { zh: "求問耶和華", en: "He Inquired of Yahweh", ref: "30:8",
        dzh: "大衛求問耶和華說：「我追趕敵軍，追得上追不上呢？」",
        den: "David inquired of Yahweh, saying, “If I pursue after this troop, will I overtake them?” He answered him, “Pursue…”" }
    ],
    traits: [
      { k: "strength", zh: "在被自己人要用石頭打死時，仍然轉向神（30:6）", en: "When his own men spoke of stoning him, he turned to God (30:6)" },
      { k: "identity", zh: "把掠物分給留下的人，立為「定例」（30:24-25）", en: "Shared the plunder with those left behind, making it “a statute” (30:24–25)" }
    ],
    lesson: {
      zh: "大衛在非利士人亞吉那裡住了一年零四個月，被派住在洗革拉。非利士人要攻打以色列，亞吉要大衛同去，其他首領卻不肯，大衛被打發回去（29 章）。回到洗革拉，卻發現亞瑪力人燒了城，擄走所有的婦女孩子，包括他的兩位妻子。大衛的人「放聲大哭，直哭得沒有力氣」，又說要用石頭打死大衛（30:4-6）。「大衛卻倚靠耶和華─他的神，心裡堅固」（30:6）。他求問耶和華，耶和華說：「你可以追，必追得上，都救得回來」（30:8）。他追上亞瑪力人，奪回一切。他又規定：留下看守器具的人與上戰場的人，所得的要一樣分，這就成了「以色列的定例典章」（30:24-25）。",
      en: "David has lived a year and four months with Achish the Philistine, based at Ziklag. When the Philistines march against Israel Achish wants David to come, but the other lords refuse and David is sent back (ch. 29). At Ziklag he finds the Amalekites have burned the town and taken all the women and children, including his two wives. His men “lifted up their voice and wept, until they had no more power to weep” and talked of stoning him (30:4–6). “But David strengthened himself in Yahweh his God” (30:6). He inquires of Yahweh: “Pursue; for you will surely overtake them, and will without fail recover all” (30:8). He overtakes the Amalekites and recovers everything. He also rules that those who guard the baggage share equally with those who fight, which becomes “a statute and an ordinance for Israel” (30:24–25)."
    },
    quote: { ref: "30:6",
      zh: "大衛卻倚靠耶和華─他的神，心裡堅固",
      en: "David strengthened himself in Yahweh his God" },
    keyVerses: ["29:3", "29:6", "29:9", "30:1", "30:4", "30:6", "30:8", "30:18", "30:24", "30:25"],
    intro: {
      zh: "「大衛卻倚靠耶和華，心裡堅固。」（30:6）這一章是大衛一生的轉折點：被自己人責怪、失去所有時，他沒有倚靠自己的軍事才幹，而是倚靠神。大衛住在非利士地的一年多，他的欺騙與誠實的問題，經文沒有評論。",
      en: "“David strengthened himself in Yahweh his God” (30:6). A turning point: blamed by his own men and bereft of everything, David relies not on his military skill but on God. David’s time in Philistine territory, with its mix of deception and honesty, is left uncommented in the text."
    },
    tip: {
      zh: "30:24-25 立下的「均分」定例，後來成為以色列的慣例；大衛住在非利士地時的欺騙，經文沒有評論。",
      en: "The “equal share” rule of 30:24–25 became Israel’s custom; the text leaves David’s deceptions in Philistine territory uncommented."
    },
    related: ["david_spares_saul", "abigail", "death_of_saul", "the_medium_of_endor"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "death_of_saul", book: "1samuel", no: 18, kind: "other", type: "heaven", rarity: 3,
    zh: "掃羅與約拿單之死", en: "The Death of Saul and Jonathan",
    tag: { zh: "基利波山", en: "Mount Gilboa" },
    role: { zh: "全書的終局（31 章）", en: "The book’s end (ch. 31)" },
    ch: [31],
    passages: ["31:1-13"],
    moves: [
      { zh: "掃羅自盡", en: "Saul Falls on His Sword", ref: "31:4",
        dzh: "掃羅就自己伏在刀上死了。",
        den: "Then Saul said to his armor bearer, “Draw your sword, and thrust me through with it, lest these uncircumcised come and thrust me through, and abuse me!”" },
      { zh: "同一日", en: "That Same Day", ref: "31:6",
        dzh: "這樣，掃羅和他三個兒子，與拿他兵器的人，以及跟隨他的人，都一同死亡。",
        den: "So Saul died, and his three sons, and his armor bearer, and all his men, that same day together." }
    ],
    traits: [
      { k: "identity", zh: "以色列的第一位王，與三個兒子一同死於非利士人之手（31:2, 6）", en: "Israel’s first king dies with three sons at Philistine hands (31:2, 6)" },
      { k: "strength", zh: "基列‧雅比的人夜間冒險，取回屍首埋葬（31:11-13）", en: "The men of Jabesh Gilead risked a night raid to bury the bodies (31:11–13)" }
    ],
    lesson: {
      zh: "非利士人在基利波山攻擊以色列，以色列人逃跑，約拿單、亞比拿達、麥基舒亞三個兒子都被殺（31:1-2）。掃羅被弓箭手射傷，對拿兵器的人說：「你拔出刀來，將我刺死，免得那些未受割禮的人來刺我，凌辱我。」但拿兵器的人懼怕不肯，「掃羅就自己伏在刀上死了」（31:4）。非利士人把他們的頭顱割下，把屍首掛在伯珊的城牆上。基列‧雅比的人，想起掃羅當年曾救他們（11 章），夜間走了一整夜，取回掃羅與他兒子們的屍首，燒了，把骸骨葬在雅比的垂絲柳樹下，禁食七日（31:11-13）。撒母耳記下 1 章記載一個亞瑪力人的說法，與這裡略有不同。",
      en: "The Philistines attack at Mount Gilboa, Israel flees, and Saul’s sons Jonathan, Abinadab and Malchishua are killed (31:1–2). Saul, wounded by archers, says to his armor bearer, “Draw your sword, and thrust me through with it, lest these uncircumcised come and thrust me through, and abuse me!” But the armor bearer, terrified, will not, “Therefore Saul took his sword, and fell on it” (31:4). The Philistines cut off his head and fasten his body to the wall of Beth Shan. The men of Jabesh Gilead, remembering how Saul once rescued them (ch. 11), march all night, take down the bodies of Saul and his sons, burn them, bury the bones under the tamarisk tree at Jabesh and fast seven days (31:11–13). 2 Samuel 1 records an Amalekite’s account, slightly different from this."
    },
    quote: { ref: "31:6",
      zh: "掃羅和他三個兒子，與拿他兵器的人，以及跟隨他的人，都一同死亡",
      en: "So Saul died, and his three sons, and his armor bearer, and all his men, that same day together" },
    keyVerses: ["31:1", "31:2", "31:3", "31:4", "31:6", "31:10", "31:11", "31:12", "31:13"],
    intro: {
      zh: "「掃羅就自己伏在刀上死了。」（31:4）聖經對掃羅之死的評價是複雜的：歷代志上 10:13-14 說他死是因為不忠，撒母耳記下 1:19-27 是大衛的哀歌。31:4 與撒下 1:6-10 兩個說法的不同，有不同解釋（亞瑪力人的謊報，或不同的視角）。",
      en: "“Saul took his sword, and fell on it” (31:4). Scripture’s verdict on Saul’s death is complex: 1 Chronicles 10:13–14 says he died for unfaithfulness; 2 Samuel 1:19–27 is David’s lament. The difference between 31:4 and 2 Samuel 1:6–10 is explained in different ways (the Amalekite’s false report, or a different perspective)."
    },
    tip: {
      zh: "31:4 與撒下 1:6-10 的說法不同，有不同解釋；大衛的哀歌在撒下 1:19-27。",
      en: "31:4 and 2 Sam 1:6–10 differ and are explained in different ways; David’s lament is 2 Sam 1:19–27."
    },
    related: ["saul", "jonathan", "the_medium_of_endor", "ziklag_and_strength"]
  }

);
