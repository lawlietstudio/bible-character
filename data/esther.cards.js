// 聖經人物卡 · 以斯帖記 (Esther) — book info + cards.
// Verse text comes from data/esther.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/esther.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (1 Sam 15; Greek additions to Esther) appear in prose only.
// Flagged rather than decided: the identity of Ahasuerus (usually Xerxes I); the historical questions raised about the
// story; the violence of chapters 8–9; and why God is never named.

window.BOOKS.push({
  id: "esther",
  zh: "以斯帖記", en: "Esther", abbr: { zh: "斯", en: "Est" },
  chapters: 10,
  order: 17, section: { zh: "歷史書", en: "History" },
  fan: ["for_such_a_time_as_this", "the_sleepless_king", "the_golden_scepter"],
  summary: {
    zh: "以斯帖記的舞台是波斯王亞哈隨魯的宮廷。王后瓦實提被廢，猶大孤女以斯帖被立為后（1–2 章）。宰相哈曼因末底改不跪拜，竟要滅絕全國猶大人，掣普珥定日期（3 章）。末底改勸以斯帖為民求情，她禁食後冒死進見王（4–5 章）。王失眠時想起末底改的功勞，哈曼反要為他牽馬遊街（6 章）；以斯帖在筵席上揭發哈曼，他被掛在自己預備的木架上（7 章）。新的諭旨讓猶大人自衛，形勢反轉（8–9 章），普珥節由此而立。全書沒有提神的名，卻處處看見巧合背後的手。",
    en: "Esther is set in the court of the Persian king Ahasuerus. Queen Vashti is deposed and the Jewish orphan Esther made queen (chs. 1–2). The vizier Haman, angry that Mordecai will not bow, plots to destroy all the Jews and casts lots (pur) for the date (ch. 3). Mordecai urges Esther to plead, and after fasting she goes to the king at risk of death (chs. 4–5). On a sleepless night the king recalls Mordecai’s service, and Haman must lead his horse (ch. 6); at a feast Esther exposes Haman, who is hanged on his own gallows (ch. 7). A new decree lets the Jews defend themselves and the tables turn (chs. 8–9), giving the feast of Purim. God is never named, yet a hand is felt behind the coincidences."
  },
  outline: [
    { zh: "王的筵席；瓦實提被廢", en: "The king’s feast; Vashti deposed" },
    { zh: "以斯帖為后；末底改揭陰謀", en: "Esther made queen; a plot uncovered" },
    { zh: "哈曼謀滅猶大人", en: "Haman’s plot" },
    { zh: "末底改與以斯帖的抉擇", en: "Mordecai and Esther’s choice" },
    { zh: "金杖與第一次筵席", en: "The golden scepter; first banquet" },
    { zh: "失眠之夜；哈曼牽馬", en: "A sleepless night; Haman leads the horse" },
    { zh: "哈曼敗露", en: "Haman exposed" },
    { zh: "第二道諭旨", en: "The second decree" },
    { zh: "猶大人得勝；普珥節", en: "Deliverance and Purim" },
    { zh: "末底改為相", en: "Mordecai’s greatness" }
  ],
  notes: {
    zh: "小提示：亞哈隨魯多數認為即薛西一世（公元前 486–465 年在位）。全書沒有明說「神」，猶太傳統和基督教傳統都常讀出其中的護理；希臘文譯本另有增補部分。普珥節至今猶太人仍歡慶。第 8–9 章的殺戮是在諭旨下的自衛（8:11），且多次說沒有奪取財物，但仍是沉重的經文，不宜拿來作復仇的藍本。歷史細節有爭議，讀者可按自己的傳統理解文體。",
    en: "Good to know: Ahasuerus is usually identified with Xerxes I (reigned 486–465 BC). The book never names God, yet Jewish and Christian readers alike see providence; the Greek version has additions. Jews still celebrate Purim. The killing of chapters 8–9 is self-defence under decree (8:11), with no plunder taken, yet it is heavy reading and no model for revenge. Historians debate some details, and readers understand the genre according to their traditions."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "queen_vashti_refuses", book: "esther", no: 1, kind: "person", type: "power", rarity: 2,
    zh: "瓦實提", en: "Queen Vashti",
    tag: { zh: "不肯遵命而來", en: "She Would Not Come" },
    role: { zh: "拒絕在宴會上展示美貌的王后（1 章）", en: "The queen who refused to be displayed at the feast (ch. 1)" },
    ch: [1, 2],
    names: ["瓦實提"],
    moves: [
      { zh: "拒絕", en: "Refusal", ref: "1:12",
        dzh: "王后瓦實提卻不肯遵太監所傳的王命而來",
        den: "But the queen Vashti refused to come at the king’s commandment by the eunuchs." },
      { zh: "永不再見", en: "Never Again", ref: "1:19",
        dzh: "不准瓦實提再到王面前",
        den: "that Vashti may never again come before King Ahasuerus" }
    ],
    traits: [
      { k: "strength", zh: "不順從一個醉酒的王的要求", en: "Declines a drunk king’s demand" },
      { k: "identity", zh: "她的被廢為以斯帖鋪了路", en: "Her removal opens the way for Esther" }
    ],
    lesson: {
      zh: "王擺了一百八十日的大宴，又設七日筵席。第七天酒酣，要王后戴冠冕出來讓人看她的美貌，她不肯。經文沒有解釋原因，也沒有評斷。大臣怕婦女效法，勸王下令廢后，並叫丈夫在家作主。這一幕寫盡宮廷的虛榮與不穩：一個決定可以因一時怒氣作出。後來王「想念瓦實提」（2:1），似有悔意，卻無法收回。",
      en: "The king feasts for one hundred eighty days, then seven more. Merry with wine on the seventh, he orders the queen to appear crowned to show her beauty, and she refuses. The text gives no reason and no judgment. Ministers, fearing other wives will follow, urge her removal and decree that every man rule his house. The scene shows a court of vanity and instability where a decision rides on a moment’s anger. Later the king “remembered Vashti” (2:1) but could not undo it."
    },
    quote: { ref: "1:12",
      zh: "卻不肯遵太監所傳的王命而來",
      en: "refused to come at the king’s commandment" },
    keyVerses: ["1:3", "1:10", "1:11", "1:12", "1:19", "2:1"],
    intro: {
      zh: "一個「不」字，改變了王宮（1:12）。",
      en: "One “no” changes the palace (1:12)."
    },
    tip: {
      zh: "她在哈曼之前就顯出這王容易受人左右。",
      en: "She shows early how easily this king is swayed."
    },
    related: ["hadassah_becomes_queen"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "hadassah_becomes_queen", book: "esther", no: 2, kind: "person", type: "love", rarity: 4,
    zh: "以斯帖", en: "Esther",
    tag: { zh: "孤女成了王后", en: "An Orphan Crowned" },
    role: { zh: "末底改撫養的猶大女子（2:1–20）", en: "The Jewish girl Mordecai raised (2:1–20)" },
    ch: [2],
    passages: ["2:5-20"],
    moves: [
      { zh: "收為女兒", en: "Taken as a Daughter", ref: "2:7",
        dzh: "末底改就收她為自己的女兒。",
        den: "Mordecai took her for his own daughter." },
      { zh: "冠冕加頂", en: "Crowned", ref: "2:17",
        dzh: "王就把王后的冠冕戴在她頭上",
        den: "he set the royal crown on her head, and made her queen instead of Vashti." }
    ],
    traits: [
      { k: "strength", zh: "得人喜悅，不多求（2:15）", en: "Wins favour and asks for little (2:15)" },
      { k: "identity", zh: "本名哈大沙（2:7）", en: "Her Hebrew name is Hadassah (2:7)" }
    ],
    lesson: {
      zh: "以斯帖原名哈大沙，父母雙亡，由堂兄末底改撫養。王招選女子時她被送入宮，守著末底改的吩咐不透露族籍（2:10、20）。一切看來是時勢造人，並非她自己選擇。王愛她，立她為后。此時沒有人知道她的身分將決定一族的存亡。人生有些位置是被動得來的，但可以怎樣用它，仍是選擇。",
      en: "Born Hadassah and orphaned, Esther is raised by her cousin Mordecai. When the king gathers young women she is taken into the palace and, as Mordecai told her, keeps her people hidden (2:10, 20). It all looks like circumstance rather than her choosing. The king loves her and crowns her. No one yet knows her identity will decide a people’s survival. Some positions come to us unasked; how we use them is still a choice."
    },
    quote: { ref: "2:10",
      zh: "末底改囑咐她不可叫人知道",
      en: "Esther had not made known her people nor her relatives" },
    keyVerses: ["2:7", "2:9", "2:10", "2:15", "2:17", "2:20"],
    intro: {
      zh: "「王就把王后的冠冕戴在她頭上。」（2:17）一個孤女登上后位。",
      en: "“He set the royal crown on her head” (2:17): an orphan on the throne."
    },
    tip: {
      zh: "讀到 4:14 時，回想這一章。",
      en: "When you reach 4:14, think back to this chapter."
    },
    related: ["for_such_a_time_as_this", "mordecai_uncovers_the_plot", "queen_vashti_refuses"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "mordecai_uncovers_the_plot", book: "esther", no: 3, kind: "other", type: "wisdom", rarity: 3,
    zh: "末底改揭密", en: "A Plot Uncovered",
    tag: { zh: "寫進了史冊", en: "Written in the Records" },
    role: { zh: "救了王一命，當時無人賞賜（2:21–23）", en: "He saves the king’s life, unrewarded for now (2:21–23)" },
    ch: [2],
    passages: ["2:21-23"],
    moves: [
      { zh: "通報王后", en: "Telling the Queen", ref: "2:22",
        dzh: "末底改知道了，就告訴王后以斯帖。",
        den: "This thing became known to Mordecai, who informed Esther the queen" },
      { zh: "記入史書", en: "Entered in the Book", ref: "2:23",
        dzh: "就把二人掛在木頭上，將這事在王面前寫於歷史上。",
        den: "they were both hanged on a tree; and it was written in the book of the chronicles in the king’s presence." }
    ],
    traits: [
      { k: "strength", zh: "忠心報告，不求回報", en: "Reports faithfully without seeking reward" },
      { k: "identity", zh: "坐在朝門，有任職的身分（2:21）", en: "Sits at the king’s gate, a post of some standing (2:21)" }
    ],
    lesson: {
      zh: "兩個守門太監要害王，末底改得知，藉以斯帖報告。查明屬實，二人受刑，事情寫入史冊。然後甚麼也沒發生：末底改沒有得賞。幾章後，王失眠翻史，這條記錄才派上用場（6:1-3）。善行沒有即時回應，不等於被忘記。這是全書「伏筆」的典型。",
      en: "Two gatekeeping eunuchs plot against the king; Mordecai learns of it and reports through Esther. It proves true, the men are executed and the matter is recorded. Then nothing: Mordecai gets no reward. Chapters later a sleepless king reads the records and this entry matters (6:1–3). A good deed with no quick reply is not forgotten. It is the book’s classic foreshadowing."
    },
    quote: { ref: "2:22",
      zh: "奉末底改的名，報告於王",
      en: "Esther informed the king in Mordecai’s name" },
    keyVerses: ["2:21", "2:22", "2:23"],
    intro: {
      zh: "一條沒人理會的記錄（2:23）。",
      en: "A record no one heeds yet (2:23)."
    },
    tip: {
      zh: "留意 6:2。",
      en: "Watch for 6:2."
    },
    related: ["the_sleepless_king", "hadassah_becomes_queen"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "mordecai_will_not_bow", book: "esther", no: 4, kind: "person", type: "faith", rarity: 4,
    zh: "末底改", en: "Mordecai",
    tag: { zh: "不跪不拜", en: "He Would Not Bow" },
    role: { zh: "拒向哈曼下拜的猶大人（3:1–6）", en: "The Jew who would not bow to Haman (3:1–6)" },
    ch: [3],
    passages: ["3:1-6"],
    moves: [
      { zh: "屹立不拜", en: "Standing Upright", ref: "3:2",
        dzh: "惟獨末底改不跪不拜。",
        den: "But Mordecai didn’t bow down or pay him homage." },
      { zh: "他是猶大人", en: "A Jew", ref: "3:4",
        dzh: "因他已經告訴他們自己是猶大人。",
        den: "for he had told them that he was a Jew." }
    ],
    traits: [
      { k: "strength", zh: "天天被勸仍不改（3:4）", en: "Urged daily, he does not yield (3:4)" },
      { k: "identity", zh: "基士的後代，與亞甲族哈曼相對（2:5；3:1）", en: "Of Kish’s line, set against Haman the Agagite (2:5; 3:1)" }
    ],
    lesson: {
      zh: "王命眾人跪拜哈曼，末底改不從，只說自己是猶大人。經文沒有明說理由；有人聯想到以色列與亞瑪力（亞甲是亞瑪力王，撒上 15 章）的舊怨，也有人認為他不肯向人下敬拜之禮。哈曼的怒氣卻遠超個人恩怨，要滅絕全族（3:6）。一個人的堅持引出危機，也讓民族面對身分。原則有代價，且可能牽連他人。",
      en: "Everyone must bow to Haman, but Mordecai will not, saying only that he is a Jew. The text gives no fuller reason: some recall the old feud with Amalek (Agag was Amalek’s king, 1 Sam 15); others think he refused worshipful homage. Haman’s rage outgrows a personal slight and aims to destroy the whole people (3:6). One man’s stand triggers a crisis and makes the people face who they are. Convictions cost, and may involve others."
    },
    quote: { ref: "3:2",
      zh: "惟獨末底改不跪不拜",
      en: "Mordecai didn’t bow down or pay him homage" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6"],
    intro: {
      zh: "滿朝跪拜，一人站著（3:2）。",
      en: "A whole court kneels; one man stands (3:2)."
    },
    tip: {
      zh: "對照但以理書 3 章的三位朋友。",
      en: "Compare Daniel 3."
    },
    related: ["haman_casts_the_lot", "sackcloth_at_the_gate"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "haman_casts_the_lot", book: "esther", no: 5, kind: "other", type: "scheme", rarity: 5,
    zh: "哈曼的普珥", en: "Haman Casts the Lot",
    tag: { zh: "一日之間滅絕", en: "Destroyed in a Day" },
    role: { zh: "掣籤定日，買下屠殺的諭旨（3:7–15）", en: "Casts lots for the date and buys a decree (3:7–15)" },
    ch: [3],
    passages: ["3:7-15"],
    moves: [
      { zh: "掣普珥", en: "Casting Pur", ref: "3:7",
        dzh: "人在哈曼面前，按日日月月掣普珥，就是掣籤",
        den: "they cast Pur, that is, the lot, before Haman from day to day" },
      { zh: "用銀子買命", en: "Silver for a Massacre", ref: "3:9",
        dzh: "王若以為美，請下旨意滅絕他們",
        den: "If it pleases the king, let it be written that they be destroyed" }
    ],
    traits: [
      { k: "weakness", zh: "把個人的羞辱放大成種族仇恨（3:6）", en: "Turns a slight into hatred of a whole people (3:6)" },
      { k: "weakness", zh: "扭曲事實：「容留他們與王無益」（3:8）", en: "Twists facts: “not for the king’s profit” (3:8)" }
    ],
    lesson: {
      zh: "哈曼不提族名，只說「有一種民」律例不同、不守王法，又許一萬他連得銀子。王沒有查問就把戒指給他。諭旨要在亞達月十三日滅絕全國猶大人。王與哈曼坐下飲酒，書珊城卻慌亂（3:15）。這是對偏見、流言和掌權者輕率的警示：幾句話和一枚戒指就可以危害一整群人。",
      en: "Haman names no people, only says “a certain people” with different laws who do not keep the king’s, and offers ten thousand talents of silver. The king hands him his ring without asking. The decree sets the thirteenth of Adar to destroy every Jew. King and Haman sit down to drink while Susa is in confusion (3:15). A warning about prejudice, slander and careless power: a few words and a ring can endanger a whole people."
    },
    quote: { ref: "3:8",
      zh: "容留他們與王無益",
      en: "it is not for the king’s profit to allow them to remain" },
    keyVerses: ["3:7", "3:8", "3:9", "3:10", "3:13", "3:15"],
    intro: {
      zh: "王和哈曼喝酒，城裡一片慌亂（3:15）。",
      en: "The king and Haman drink while the city reels (3:15)."
    },
    tip: {
      zh: "「普珥」日後成了節日的名字（9:26）。",
      en: "“Pur” later names the feast (9:26)."
    },
    related: ["mordecai_will_not_bow", "for_such_a_time_as_this", "days_of_purim"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "sackcloth_at_the_gate", book: "esther", no: 6, kind: "other", type: "love", rarity: 2,
    zh: "朝門前的麻衣", en: "Sackcloth at the Gate",
    tag: { zh: "痛哭哀號", en: "Loud and Bitter Wailing" },
    role: { zh: "末底改與各省猶大人哀哭（4:1–9）", en: "Mordecai and the Jews everywhere mourn (4:1–9)" },
    ch: [4],
    passages: ["4:1-9"],
    moves: [
      { zh: "撕衣蒙灰", en: "Torn Clothes, Ashes", ref: "4:1",
        dzh: "就撕裂衣服，穿麻衣，蒙灰塵，在城中行走，痛哭哀號。",
        den: "Mordecai tore his clothes, and put on sackcloth with ashes" },
      { zh: "全境悲哀", en: "Mourning in Every Province", ref: "4:3",
        dzh: "猶大人大大悲哀，禁食哭泣哀號",
        den: "there was great mourning among the Jews, and fasting, and weeping, and wailing" }
    ],
    traits: [
      { k: "strength", zh: "公開哀哭，不掩飾危機", en: "Mourns openly and hides nothing" },
      { k: "identity", zh: "讓宮中的以斯帖知道事態", en: "Makes the queen inside learn the truth" }
    ],
    lesson: {
      zh: "宮牆裡的以斯帖不知道外面的事，直到末底改穿麻衣停在朝門前。她先送衣服給他，他不受。然後派人問清楚，得到諭旨副本和哈曼許銀的數目。悲傷沒有被收起來，反而成了喚醒身在高位者的聲音。有時幫助別人看見危機，就是行動的第一步。",
      en: "Inside the palace Esther knows nothing until Mordecai stands in sackcloth at the king’s gate. She first sends him clothes, which he refuses, then sends to learn the truth and receives a copy of the decree and the sum Haman promised. Grief is not tucked away; it becomes a voice that wakes the one on high. Sometimes helping another see the danger is the first act."
    },
    quote: { ref: "4:3",
      zh: "穿麻衣躺在灰中的甚多",
      en: "many lay in sackcloth and ashes" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:7", "4:8"],
    intro: {
      zh: "王宮外傳來哭聲（4:1）。",
      en: "Weeping reaches the palace (4:1)."
    },
    tip: {
      zh: "麻衣灰塵是古代哀悼的記號。",
      en: "Sackcloth and ashes were signs of mourning."
    },
    related: ["for_such_a_time_as_this", "haman_casts_the_lot"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "for_such_a_time_as_this", book: "esther", no: 7, kind: "person", type: "faith", rarity: 6,
    zh: "為現今的機會", en: "For Such a Time as This",
    tag: { zh: "我若死就死吧", en: "If I Perish, I Perish" },
    role: { zh: "末底改勸，以斯帖下決心（4:13–17）", en: "Mordecai presses; Esther decides (4:13–17)" },
    ch: [4],
    passages: ["4:10-17"],
    moves: [
      { zh: "為甚麼是你", en: "Why You?", ref: "4:14",
        dzh: "焉知你得了王后的位分不是為現今的機會嗎？",
        den: "Who knows if you haven’t come to the kingdom for such a time as this?" },
      { zh: "冒死進見", en: "Risking Death", ref: "4:16",
        dzh: "我若死就死吧！",
        den: "and if I perish, I perish." }
    ],
    traits: [
      { k: "strength", zh: "先請眾人禁食，不獨自撐（4:16）", en: "Asks the people to fast with her (4:16)" },
      { k: "identity", zh: "由被保護的人成為代求者", en: "From the protected becomes the intercessor" }
    ],
    lesson: {
      zh: "以斯帖起初推辭：未蒙召擅入內院會被處死，而王已三十天沒召她。末底改回答：不要以為可以獨善其身；你不開口，拯救也會從別處來；焉知你作后不是為今天（4:13-14）？她改變了主意，請全城猶大人禁食三晝三夜，「我若死就死吧」。末底改的話沒有指名神，卻滿有信心。位置帶來責任；勇氣不是不怕，而是怕仍去做。",
      en: "Esther first demurs: entering the inner court uncalled means death, and she has not been summoned for thirty days. Mordecai answers: do not think you alone will escape; if you are silent, deliverance will come from elsewhere; who knows whether you became queen for such a time as this (4:13–14)? She changes her mind, asks the Jews to fast three days and nights and says, “if I perish, I perish.” Mordecai names no God, yet speaks with deep trust. Position brings responsibility; courage is not the absence of fear but acting through it."
    },
    quote: { ref: "4:14",
      zh: "焉知你得了王后的位分不是為現今的機會嗎",
      en: "Who knows if you haven’t come to the kingdom for such a time as this?" },
    keyVerses: ["4:11", "4:13", "4:14", "4:15", "4:16", "4:17"],
    intro: {
      zh: "全書的轉捩點（4:14）。",
      en: "The hinge of the book (4:14)."
    },
    tip: {
      zh: "留意「別處」二字，常讀作暗指神。",
      en: "“Another place” is often read as a quiet reference to God."
    },
    related: ["the_golden_scepter", "hadassah_becomes_queen", "let_my_life_be_given_me"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "the_golden_scepter", book: "esther", no: 8, kind: "other", type: "faith", rarity: 5,
    zh: "伸出金杖", en: "The Golden Scepter",
    tag: { zh: "王施恩於她", en: "Favor at the Threshold" },
    role: { zh: "以斯帖穿朝服進院，王接納她（5:1–8）", en: "Esther enters in royal robes and is received (5:1–8)" },
    ch: [5],
    passages: ["5:1-8"],
    moves: [
      { zh: "金杖伸出", en: "Scepter Extended", ref: "5:2",
        dzh: "向她伸出手中的金杖",
        den: "the king held out to Esther the golden scepter that was in his hand." },
      { zh: "先請一席", en: "First a Banquet", ref: "5:4",
        dzh: "就請王帶著哈曼今日赴我所預備的筵席。",
        den: "let the king and Haman come today to the banquet that I have prepared for him." }
    ],
    traits: [
      { k: "strength", zh: "沉著，不急於開口（5:4、8）", en: "Calm, not rushing to ask (5:4, 8)" },
      { k: "identity", zh: "禁食三天後穿上朝服（5:1）", en: "Puts on royal robes after three days’ fast (5:1)" }
    ],
    lesson: {
      zh: "她站在對著王座的院子裡，王見了就伸出金杖，並許「就是國的一半也必賜給你」。她沒有立刻求情，只邀王和哈曼赴宴；第二次仍邀宴。這可能出於智慧，也是在時機中等候。有勇氣之後，還需要分寸和耐心。王的許諾出乎意料地慷慨，禁食的代求得到回應。",
      en: "She stands in the court facing the throne; seeing her the king holds out the golden scepter and offers up to half the kingdom. She does not plead at once but invites king and Haman to a banquet, then to another. That may be wisdom, waiting for the right moment: courage is followed by tact and patience. The king’s offer is unexpectedly generous, as if the fasting were heard."
    },
    quote: { ref: "5:3",
      zh: "就是國的一半也必賜給你",
      en: "It shall be given you even to the half of the kingdom." },
    keyVerses: ["5:1", "5:2", "5:3", "5:4", "5:6", "5:8"],
    intro: {
      zh: "金杖伸出（5:2），生死一線。",
      en: "The scepter is extended (5:2): life or death turns on it."
    },
    tip: {
      zh: "「未蒙召」的危險見 4:11。",
      en: "For the danger of entering uncalled see 4:11."
    },
    related: ["for_such_a_time_as_this", "hamans_gallows", "let_my_life_be_given_me"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "hamans_gallows", book: "esther", no: 9, kind: "other", type: "scheme", rarity: 3,
    zh: "哈曼的木架", en: "Haman’s Gallows",
    tag: { zh: "雖有一切也與我無益", en: "It Avails Me Nothing" },
    role: { zh: "滿足不了的虛榮立起五丈高架（5:9–14）", en: "Unsatisfied pride raises a fifty-cubit gallows (5:9–14)" },
    ch: [5],
    passages: ["5:9-14"],
    moves: [
      { zh: "榮耀無益", en: "Nothing Satisfies", ref: "5:13",
        dzh: "雖有這一切榮耀，也與我無益。",
        den: "Yet all this avails me nothing" },
      { zh: "立高木架", en: "Raise a High Gallows", ref: "5:14",
        dzh: "不如立一個五丈高的木架",
        den: "Let a gallows be made fifty cubits high" }
    ],
    traits: [
      { k: "weakness", zh: "一個不起立的人毀掉全部快樂（5:9）", en: "One man who won’t stand spoils all his joy (5:9)" },
      { k: "weakness", zh: "聽從朋友妻子的慫恿", en: "Takes the advice of wife and friends" }
    ],
    lesson: {
      zh: "哈曼剛從王后筵席歡喜出來，看見末底改不動就滿心惱怒。他數算富貴、兒女、地位，仍說「與我無益」。妻子和朋友建議立高架，次日請王掛末底改。他便立了。驕傲讓人看不見已有的，只盯住缺少的那一點尊敬。這木架後來掛的是他自己（7:10）。",
      en: "Haman leaves the queen’s banquet glad, then sees Mordecai unmoved and boils with anger. He counts wealth, sons and rank and still says, “all this avails me nothing.” His wife and friends suggest a high gallows to hang Mordecai on tomorrow, and he builds it. Pride cannot see what it has, only the one bow it lacks. The gallows will in the end hold him (7:10)."
    },
    quote: { ref: "5:13",
      zh: "也與我無益",
      en: "all this avails me nothing" },
    keyVerses: ["5:9", "5:11", "5:12", "5:13", "5:14"],
    intro: {
      zh: "「雖有這一切榮耀，也與我無益。」（5:13）",
      en: "“All this avails me nothing” (5:13)."
    },
    tip: {
      zh: "對照箴言 16:18。",
      en: "Compare Proverbs 16:18."
    },
    related: ["haman_leads_the_horse", "let_my_life_be_given_me"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "the_sleepless_king", book: "esther", no: 10, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "失眠的王", en: "The Sleepless King",
    tag: { zh: "那夜王睡不著", en: "He Could Not Sleep" },
    role: { zh: "一夜失眠翻出舊功勞（6:1–3）", en: "A night without sleep turns up an old service (6:1–3)" },
    ch: [6],
    passages: ["6:1-3"],
    moves: [
      { zh: "取史來念", en: "Read the Records", ref: "6:1",
        dzh: "那夜王睡不著覺，就吩咐人取歷史來，念給他聽。",
        den: "On that night, the king couldn’t sleep." },
      { zh: "尚未賞賜", en: "Nothing Done", ref: "6:3",
        dzh: "沒有賜他甚麼。",
        den: "“Nothing has been done for him.”" }
    ],
    traits: [
      { k: "identity", zh: "全書沒提神的名，這一夜卻最像祂的手", en: "God is unnamed, yet this night looks most like his hand" },
      { k: "strength", zh: "時間恰到好處", en: "Perfectly timed" }
    ],
    lesson: {
      zh: "哈曼正要來求王掛末底改，王卻在那一夜睡不著，叫人念史，正好念到末底改救駕的事（6:1-2）。王發現沒有賞賜他，問誰在院子裡——正是哈曼。經文不說「神使他失眠」，只把事情平平寫下。讀者自己看得出巧合之密。生活中有些看似偶然的小事，可能正在轉動大事。",
      en: "Just as Haman is coming to ask to hang Mordecai, the king cannot sleep and has the records read, landing on Mordecai’s rescue (6:1–2). Finding nothing was done for him, the king asks who is in the court: Haman. The text never says God kept him awake; it simply tells it, and the reader sees how tightly the coincidences fit. Small seeming accidents may be turning large things."
    },
    quote: { ref: "6:1",
      zh: "那夜王睡不著覺",
      en: "On that night, the king couldn’t sleep." },
    keyVerses: ["6:1", "6:2", "6:3", "6:4"],
    intro: {
      zh: "一個失眠的夜，改變了一族的命運（6:1）。",
      en: "A sleepless night changes a people’s fate (6:1)."
    },
    tip: {
      zh: "回看 2:23 的記錄。",
      en: "Look back at the entry of 2:23."
    },
    related: ["haman_leads_the_horse", "mordecai_uncovers_the_plot"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "haman_leads_the_horse", book: "esther", no: 11, kind: "other", type: "wisdom", rarity: 3,
    zh: "哈曼牽馬", en: "Haman Leads the Horse",
    tag: { zh: "王所喜悅尊榮的人", en: "Whom the King Honors" },
    role: { zh: "自作聰明反為敵人榮耀（6:4–14）", en: "His own scheme honours his enemy (6:4–14)" },
    ch: [6],
    passages: ["6:4-14"],
    moves: [
      { zh: "以為是自己", en: "Surely Me", ref: "6:6",
        dzh: "王所喜悅尊榮的，不是我是誰呢？",
        den: "“Who would the king delight to honor more than myself?”" },
      { zh: "當街宣告", en: "Proclaiming in the Street", ref: "6:11",
        dzh: "王所喜悅尊榮的人，就如此待他。",
        den: "“Thus shall it be done to the man whom the king delights to honor!”" }
    ],
    traits: [
      { k: "weakness", zh: "自我中心到聽不出別的可能", en: "So self-centred he imagines no other choice" },
      { k: "identity", zh: "妻子和智士預言他必敗（6:13）", en: "His own circle predicts his fall (6:13)" }
    ],
    lesson: {
      zh: "王問「當如何尊榮人」，哈曼以為是自己，建議穿王袍、騎王馬遊街。結果王叫他照樣為末底改做。他只得親自牽馬宣告，回家蒙頭。自以為是的人常替自己挖坑。末底改榮耀後仍回到朝門（6:12），並不因此忘形。",
      en: "Asked how to honour someone, Haman assumes it is himself and suggests the king’s robe and horse through the city. He is told to do just that for Mordecai, leads the horse, proclaims and goes home with his head covered. The self-absorbed often dig their own pit. Mordecai, after the honour, simply returns to the gate (6:12), not carried away."
    },
    quote: { ref: "6:11",
      zh: "王所喜悅尊榮的人，就如此待他",
      en: "Thus shall it be done to the man whom the king delights to honor!" },
    keyVerses: ["6:4", "6:6", "6:10", "6:11", "6:12", "6:13"],
    intro: {
      zh: "敵人為你牽馬（6:11）。",
      en: "Your enemy leads your horse (6:11)."
    },
    tip: {
      zh: "反諷是這書的常用手法。",
      en: "Irony is the book’s favourite tool."
    },
    related: ["the_sleepless_king", "hamans_gallows", "let_my_life_be_given_me"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "let_my_life_be_given_me", book: "esther", no: 12, kind: "other", type: "faith", rarity: 4,
    zh: "筵席上的揭發", en: "Unmasked at the Banquet",
    tag: { zh: "求王將我的本族賜給我", en: "My Life and My People" },
    role: { zh: "以斯帖表明身分，指出仇人（7 章）", en: "Esther reveals herself and names the enemy (ch. 7)" },
    ch: [7],
    passages: ["7:1-10"],
    moves: [
      { zh: "為命求情", en: "Plea for Life", ref: "7:3",
        dzh: "願王將我的性命賜給我",
        den: "let my life be given me at my petition" },
      { zh: "指出惡人", en: "Naming Him", ref: "7:6",
        dzh: "仇人敵人就是這惡人哈曼！",
        den: "“An adversary and an enemy, even this wicked Haman!”" }
    ],
    traits: [
      { k: "strength", zh: "把自己與受害的民綁在一起（7:4）", en: "Ties her fate to her people’s (7:4)" },
      { k: "strength", zh: "時機成熟才直言（7:2-4）", en: "Speaks plainly when the time is ripe (7:2–4)" }
    ],
    lesson: {
      zh: "第二次筵席，王再問她要甚麼。她第一次公開自己的民族：「我和我的本族被賣了」。王問是誰，她指著哈曼。王大怒出園，哈曼伏在榻上求饒，反被當作冒犯王后。最後他被掛在自己為末底改所造的木架上。這不是報復的樂趣，而是惡謀反噬：公義有時來得出人意料。",
      en: "At the second feast the king asks again. For the first time she declares her people: “we are sold, I and my people.” Asked who did it, she points to Haman. The king storms into the garden; Haman falls on her couch begging and is taken as assaulting the queen. He is hanged on the gallows built for Mordecai. It is not revenge relished but evil recoiling on itself; justice can come unexpectedly."
    },
    quote: { ref: "7:3",
      zh: "求王將我的本族賜給我",
      en: "and my people at my request" },
    keyVerses: ["7:2", "7:3", "7:4", "7:6", "7:8", "7:10"],
    intro: {
      zh: "身分揭開的一刻（7:4）。",
      en: "The moment of disclosure (7:4)."
    },
    tip: {
      zh: "對照箴言 26:27。",
      en: "Compare Proverbs 26:27."
    },
    related: ["the_golden_scepter", "the_second_decree", "hamans_gallows"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "the_second_decree", book: "esther", no: 13, kind: "other", type: "power", rarity: 3,
    zh: "第二道諭旨", en: "The Second Decree",
    tag: { zh: "不能廢除，只能另下", en: "Cannot Be Reversed" },
    role: { zh: "以斯帖流淚求情，末底改擬旨（8 章）", en: "Esther pleads with tears and Mordecai drafts (ch. 8)" },
    ch: [8],
    passages: ["8:3-17"],
    moves: [
      { zh: "戒指蓋印", en: "Sealed With the Ring", ref: "8:8",
        dzh: "用王戒指蓋印的諭旨，人都不能廢除。",
        den: "sealed with the king’s ring, may not be reversed by any man." },
      { zh: "歡喜尊貴", en: "Light and Gladness", ref: "8:16",
        dzh: "猶大人有光榮，歡喜快樂而得尊貴。",
        den: "The Jews had light, gladness, joy, and honor." }
    ],
    traits: [
      { k: "strength", zh: "危機過了仍為同胞哭求（8:3）", en: "Still weeps for her people after her own safety (8:3)" },
      { k: "identity", zh: "末底改接過哈曼的戒指（8:2）", en: "Mordecai receives the ring Haman held (8:2)" }
    ],
    lesson: {
      zh: "哈曼死了，諭旨仍在。波斯法不能撤回，以斯帖俯伏流淚求王另下旨意。王把戒指交給末底改，新旨准猶大人聚集自衛。形勢反轉，許多人加入猶大籍。解決問題往往不是「除掉壞人」就完，還要處理他留下的制度。自衛的權利寫得很寬（8:11），讀時應帶謹慎。",
      en: "Haman is dead but his decree stands. Persian law cannot be revoked, so Esther falls weeping and asks for a new one. The king gives Mordecai his ring, and the decree lets the Jews gather and defend their lives. The tables turn and many join them. Solving a problem is often more than removing the villain; the system he left must be faced. The terms are broad (8:11), so read them with care."
    },
    quote: { ref: "8:6",
      zh: "我何忍見我本族的人受害",
      en: "how can I endure to see the evil that would come to my people" },
    keyVerses: ["8:3", "8:5", "8:6", "8:8", "8:11", "8:16"],
    intro: {
      zh: "舊旨不能撤，只能用新旨抵銷（8:8）。",
      en: "The old decree cannot be undone, only answered (8:8)."
    },
    tip: {
      zh: "對照但以理書 6 章「米底亞波斯的例」。",
      en: "Compare “the law of the Medes and Persians” in Daniel 6."
    },
    related: ["let_my_life_be_given_me", "the_day_turned"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "the_day_turned", book: "esther", no: 14, kind: "other", type: "power", rarity: 2,
    zh: "反轉的一天", en: "The Day That Turned",
    tag: { zh: "猶大人反倒轄制仇敵", en: "The Tables Turned" },
    role: { zh: "亞達月十三、十四日的戰鬥與歇息（9:1–19）", en: "Fighting and rest on the 13th and 14th of Adar (9:1–19)" },
    ch: [9],
    passages: ["9:1-19"],
    moves: [
      { zh: "形勢顛倒", en: "Reversal", ref: "9:1",
        dzh: "猶大人反倒轄制恨他們的人。",
        den: "the Jews conquered those who hated them" },
      { zh: "不取財物", en: "No Plunder", ref: "9:16",
        dzh: "卻沒有下手奪取財物。",
        den: "but they didn’t lay their hand on the plunder." }
    ],
    traits: [
      { k: "strength", zh: "三次記明不取掠物（9:10、15、16）", en: "Three times takes no plunder (9:10, 15, 16)" },
      { k: "weakness", zh: "死傷數字沉重（9:6、16）", en: "A heavy death toll (9:6, 16)" }
    ],
    lesson: {
      zh: "原定滅絕的日子，成了猶大人抵抗並得勝的日子。經文三次說他們沒有奪取財物，表示不是為利。人數很大，讀者不必美化。故事的重點在民族得以存活和「轉悲為喜」。解讀時要記住：這是在特定諭旨下的自衛，不是今天仿效的命令。",
      en: "The day set for destruction becomes a day of resistance and victory. Three times it says they took no plunder: not for gain. The numbers are large and need no glorifying. The point is that a people survived and sorrow turned to gladness. Read it as self-defence under a particular decree, not a command for today."
    },
    quote: { ref: "9:1",
      zh: "猶大人反倒轄制恨他們的人",
      en: "the Jews conquered those who hated them" },
    keyVerses: ["9:1", "9:2", "9:5", "9:10", "9:16", "9:17"],
    intro: {
      zh: "普珥定下的日子，變了樣（9:1）。",
      en: "The day the lot chose turns out otherwise (9:1)."
    },
    tip: {
      zh: "讀書後小提示，再讀這段。",
      en: "Read the book note before this passage."
    },
    related: ["the_second_decree", "days_of_purim"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "days_of_purim", book: "esther", no: 15, kind: "other", type: "love", rarity: 4,
    zh: "普珥節", en: "The Days of Purim",
    tag: { zh: "轉悲為樂", en: "From Mourning to Feast" },
    role: { zh: "定節紀念，送禮濟貧（9:20–32）", en: "A yearly feast of gifts to each other and the poor (9:20–32)" },
    ch: [9],
    passages: ["9:20-32"],
    moves: [
      { zh: "分享與賙濟", en: "Gifts and Alms", ref: "9:22",
        dzh: "彼此餽送禮物，賙濟窮人。",
        den: "of sending presents of food to one another, and gifts to the needy." },
      { zh: "代代紀念", en: "Remembered Always", ref: "9:28",
        dzh: "世世代代紀念遵守這兩日",
        den: "these days should be remembered and kept throughout every generation" }
    ],
    traits: [
      { k: "strength", zh: "喜樂包括窮人（9:22）", en: "Joy that includes the poor (9:22)" },
      { k: "identity", zh: "名字來自「普珥」（籤）（9:26）", en: "Named after pur, “the lot” (9:26)" }
    ],
    lesson: {
      zh: "末底改和以斯帖寫信，使亞達月十四、十五日成為節日：筵席、送禮、周濟窮人。原本用來定屠殺日期的籤，成了慶祝得救的名字。節日讓下一代記得曾被救，也讓分享成為紀念的方式。猶太人至今守普珥節，念以斯帖書卷。",
      en: "Mordecai and Esther write to make the fourteenth and fifteenth of Adar a feast of banquets, food gifts and alms. The lot once cast to fix a massacre now names a celebration of deliverance. The feast teaches the next generation they were saved and makes sharing the way of remembering. Jews still keep Purim and read the scroll of Esther."
    },
    quote: { ref: "9:22",
      zh: "轉憂為喜、轉悲為樂",
      en: "turned to them from sorrow to gladness, and from mourning into a good day" },
    keyVerses: ["9:20", "9:22", "9:23", "9:26", "9:28", "9:32"],
    intro: {
      zh: "「轉悲為樂。」（9:22）普珥節的故事。",
      en: "“From sorrow to gladness” (9:22): the story of Purim."
    },
    tip: {
      zh: "猶太人念到哈曼名字時會喧鬧。",
      en: "Listeners make noise at Haman’s name when the scroll is read."
    },
    related: ["haman_casts_the_lot", "the_day_turned", "mordecai_next_to_the_king"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "mordecai_next_to_the_king", book: "esther", no: 16, kind: "other", type: "wisdom", rarity: 2,
    zh: "為本族求好處", en: "Seeking His People’s Good",
    tag: { zh: "向他們說和平的話", en: "Speaking Peace" },
    role: { zh: "末底改升為宰相（10 章）", en: "Mordecai becomes second to the king (ch. 10)" },
    ch: [10],
    passages: ["10:1-3"],
    moves: [
      { zh: "王的進貢", en: "Empire Levy", ref: "10:1",
        dzh: "亞哈隨魯王使旱地和海島的人民都進貢。",
        den: "King Ahasuerus laid a tribute on the land, and on the islands of the sea." },
      { zh: "居王之次", en: "Second to the King", ref: "10:3",
        dzh: "猶大人末底改作亞哈隨魯王的宰相",
        den: "For Mordecai the Jew was next to King Ahasuerus" }
    ],
    traits: [
      { k: "strength", zh: "位高仍為民謀福（10:3）", en: "In high office, seeks his people’s good (10:3)" },
      { k: "identity", zh: "事蹟記在波斯史冊（10:2）", en: "Recorded in the Persian annals (10:2)" }
    ],
    lesson: {
      zh: "全書以末底改的地位收結。他為猶大人求好處，向後裔說和平的話。權位在這裡不是目的，而是服事的工具。從朝門外穿麻衣到王身旁的宰相，是一個反轉的圓滿。結尾沒有頌歌，只平實寫下：他做了對同胞有益的事。",
      en: "The book ends with Mordecai’s standing. He seeks the good of his people and speaks peace to his descendants. Rank here is no goal but a means to serve. From sackcloth at the gate to vizier beside the throne the reversal is complete. No hymn closes it, only the plain note that he did good for his own."
    },
    quote: { ref: "10:3",
      zh: "向他們說和平的話",
      en: "speaking peace to all his descendants" },
    keyVerses: ["10:1", "10:2", "10:3"],
    intro: {
      zh: "位高之人記念同胞（10:3）。",
      en: "A man on high remembers his people (10:3)."
    },
    tip: {
      zh: "對照創世記 41 章的約瑟。",
      en: "Compare Joseph in Genesis 41."
    },
    related: ["mordecai_will_not_bow", "days_of_purim"]
  }
);
