// 聖經人物卡 · 約書亞記 (Joshua) — book info + cards.
// Verse text comes from data/joshua.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/joshua.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Num 13–14, 27; Deut 7, 20, 31; Judg 1–2; 2 Sam 21; Matt 1:5; Heb 4:8, 11:30–31; Jas 2:25) appear in prose only.
// Flagged rather than decided: the conquest and the "ban" (herem) and how it relates to Judges 1; archaeology and the date
// (Jericho, Ai); Rahab's deception and the word "prostitute"; Achan's household put to death; the Gibeonite treaty; what
// happened when "the sun stood still" (10:12–14: literal, poetic, or an omen); and how "all the land" (11:23; 21:43–45)
// fits with the land that remained (13:1).

window.BOOKS.push({
  id: "joshua",
  zh: "約書亞記", en: "Joshua", abbr: { zh: "書", en: "Josh" },
  chapters: 24,
  order: 6, section: { zh: "歷史書", en: "History" },
  fan: ["joshua", "rahab", "fall_of_jericho"],
  summary: {
    zh: "摩西死了，約書亞接棒，帶領以色列人過約旦河，進入神應許給亞伯拉罕的地。全書分三段：第 1–12 章是進入與征服：過約旦河、耶利哥城牆倒塌、艾城與亞干的罪、基遍人的詭計、日頭停住、北方的戰事；第 13–21 章是分地：各支派得了產業，迦勒要求希伯崙，設立逃城與利未人的城；第 22–24 章是結尾：東邊支派回家、約書亞的告別與在示劍的更新約：「你們今日就可以選擇所要事奉的…至於我和我家，我們必定事奉耶和華」（24:15）。全書有一個重複的信息：神信守他的應許（21:45），而百姓要在這地上忠心於他。書中的「滅絕」命令是難讀的經文，讀者要誠實面對。",
    en: "Moses is dead, and Joshua leads Israel across the Jordan into the land God promised to Abraham. The book has three parts: chapters 1–12, entry and conquest: crossing the Jordan, the fall of Jericho, Ai and Achan’s sin, the Gibeonites’ trick, the sun standing still, the northern campaign; chapters 13–21, the division of the land: each tribe receives its inheritance, Caleb asks for Hebron, cities of refuge and Levitical towns are named; chapters 22–24, the close: the eastern tribes go home, Joshua’s farewell and the renewal of the covenant at Shechem: “choose today whom you will serve… but as for me and my house, we will serve Yahweh” (24:15). A repeated message: God keeps his promises (21:45), and the people must be faithful to him in the land. The “ban” on the Canaanites is a hard text that readers should face honestly."
  },
  outline: [
    { zh: "神的命令：剛強壯膽", en: "God’s charge: be strong and courageous" },
    { zh: "喇合與兩個探子", en: "Rahab and the two spies" },
    { zh: "過約旦河", en: "Crossing the Jordan" },
    { zh: "十二塊石頭", en: "The twelve stones" },
    { zh: "割禮與逾越節；耶和華軍隊的元帥", en: "Circumcision and Passover; the commander of Yahweh’s army" },
    { zh: "耶利哥城牆倒塌", en: "The walls of Jericho fall" },
    { zh: "亞干的罪", en: "Achan’s sin" },
    { zh: "艾城被攻取；在以巴路山立約", en: "Ai taken; the covenant at Ebal" },
    { zh: "基遍人的詭計", en: "The Gibeonites’ trick" },
    { zh: "日頭停住；五王被擊敗", en: "The sun stands still; five kings defeated" },
    { zh: "北方的戰事", en: "The northern campaign" },
    { zh: "被擊敗的王名單", en: "The list of defeated kings" },
    { zh: "分地開始；仍有未得之地", en: "Division begins; land still remains" },
    { zh: "迦勒要求希伯崙", en: "Caleb asks for Hebron" },
    { zh: "猶大的地界", en: "Judah’s territory" },
    { zh: "以法蓮的地界", en: "Ephraim’s territory" },
    { zh: "瑪拿西的地；西羅非哈的女兒", en: "Manasseh’s land; Zelophehad’s daughters" },
    { zh: "設立會幕於示羅；其餘支派的地", en: "The tent set up at Shiloh; the remaining tribes" },
    { zh: "其餘支派的地；約書亞的產業", en: "The remaining lots; Joshua’s own inheritance" },
    { zh: "六座逃城", en: "The six cities of refuge" },
    { zh: "利未人的城", en: "The Levitical towns" },
    { zh: "東邊支派回家；證壇", en: "The eastern tribes go home; the altar of witness" },
    { zh: "約書亞的告別", en: "Joshua’s farewell" },
    { zh: "在示劍更新約", en: "The covenant renewed at Shechem" }
  ],
  notes: {
    zh: "小提示：傳統認為約書亞記大部分由約書亞所寫，也有人認為是後來編成。征服的歷史（耶利哥與艾城的考古、年代的問題）與「滅絕」（herem）的命令，學者與信徒有許多不同的看法：有人認為是誇張的戰爭語言（11:23 說「奪了全地」，13:1 又說仍有許多地未得），有人認為在道德上難讀；要與士師記 1 章一起讀。喇合的欺騙（2 章）、亞干全家被處死（7 章）、基遍人的詭計（9 章）、日頭停住（10 章）的意義，也有不同讀法。讀時要分辨「記載」與「認可」。",
    en: "Good to know: tradition holds Joshua wrote much of the book; others think it was compiled later. The conquest (archaeology at Jericho and Ai, the dating question) and the “ban” (herem) are read in many ways by scholars and believers: as exaggerated war language (11:23 says “took the whole land,” yet 13:1 says much land remained), or as morally troubling; read it with Judges 1. Rahab’s deception (ch. 2), Achan’s household put to death (ch. 7), the Gibeonites’ trick (ch. 9) and the sun standing still (ch. 10) are also read in different ways. Distinguish “recorded” from “approved.”"
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "joshua", book: "joshua", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "約書亞", en: "Joshua",
    tag: { zh: "至於我和我家，我們必定事奉耶和華", en: "As for Me and My House, We Will Serve Yahweh" },
    role: { zh: "摩西的接班人，領以色列人進入迦南（1–24 章）", en: "Moses’ successor, who led Israel into Canaan (chs. 1–24)" },
    ch: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24],
    names: ["約書亞"],
    moves: [
      { zh: "城牆塌陷", en: "The Wall Falls", ref: "6:20",
        dzh: "百姓聽見角聲，便大聲呼喊，城牆就塌陷。",
        den: "When the people heard the sound of the trumpet, the people shouted with a great shout, and the wall fell down flat" },
      { zh: "我和我家", en: "Me and My House", ref: "24:15",
        dzh: "至於我和我家，我們必定事奉耶和華。",
        den: "but as for me and my house, we will serve Yahweh." }
    ],
    traits: [
      { k: "strength", zh: "順服：照著神的吩咐行，不偏左右（1:7；11:15）", en: "Obedience: did as God commanded, turning neither right nor left (1:7; 11:15)" },
      { k: "weakness", zh: "沒有求問神，與基遍人立了約（9:14）", en: "Did not ask Yahweh, and made a treaty with the Gibeonites (9:14)" }
    ],
    lesson: {
      zh: "約書亞是嫩的兒子，早年在曠野作摩西的幫手，與迦勒一同窺探迦南（民 13–14），神曾說他是「心中有聖靈的」（民 27:18）。摩西死後，神對他說：「我怎樣與摩西同在，也必照樣與你同在；我必不撇下你，也不丟棄你」（1:5）。他領百姓過約旦河，攻取耶利哥，把地分給各支派，臨終在示劍與百姓更新約，宣告：「至於我和我家，我們必定事奉耶和華」（24:15）。他活了一百一十歲，被葬在自己的產業裡（24:29-30）。「約書亞」與「耶穌」在希伯來文是同一個名字（Yehoshua，意思是「耶和華是拯救」）。",
      en: "Joshua son of Nun was Moses’ assistant in the wilderness and, with Caleb, scouted Canaan (Num 13–14); God called him “a man in whom is the Spirit” (Num 27:18). After Moses’ death God says to him, “As I was with Moses, so I will be with you. I will not fail you nor forsake you” (1:5). He leads Israel across the Jordan, takes Jericho, divides the land among the tribes, and near the end renews the covenant at Shechem: “as for me and my house, we will serve Yahweh” (24:15). He dies at 110 and is buried in his own inheritance (24:29–30). “Joshua” and “Jesus” are the same name in Hebrew (Yehoshua, “Yahweh saves”)."
    },
    quote: { ref: "1:5",
      zh: "我怎樣與摩西同在，也必照樣與你同在",
      en: "As I was with Moses, so I will be with you" },
    keyVerses: ["1:1", "1:5", "1:6", "1:9", "3:7", "6:2", "6:20", "9:14", "10:12", "11:15", "24:15", "24:29"],
    intro: {
      zh: "「我怎樣與摩西同在，也必照樣與你同在。」（1:5）「約書亞」與「耶穌」是同一名字，因此新約（來 4:8）區分約書亞所領的「安息」與基督所帶來的更大的安息。約書亞的軍事行動與「滅絕」命令，是本書最難讀的部分。",
      en: "“As I was with Moses, so I will be with you” (1:5). “Joshua” and “Jesus” are the same name, so Hebrews 4:8 distinguishes the “rest” Joshua gave from the greater rest Christ brings. Joshua’s military campaigns and the “ban” are the hardest part of the book."
    },
    tip: {
      zh: "「約書亞」與「耶穌」是同一名字；來 4:8 區分約書亞所給的「安息」與基督所帶來的更大安息。",
      en: "“Joshua” and “Jesus” are the same name; Hebrews 4:8 distinguishes the “rest” Joshua gave from the greater rest Christ brings."
    },
    related: ["rahab", "caleb_claims_hebron", "choose_this_day", "fall_of_jericho"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "be_strong_and_very_courageous", book: "joshua", no: 2, kind: "other", type: "faith", rarity: 3,
    zh: "剛強，大大壯膽", en: "Be Strong and Very Courageous",
    tag: { zh: "這律法書不可離開你的口", en: "This Book of the Law Shall Not Depart from Your Mouth" },
    role: { zh: "神對約書亞的命令（1:1-9）", en: "God’s charge to Joshua (1:1–9)" },
    ch: [1],
    passages: ["1:1-18"],
    moves: [
      { zh: "我必不撇下你", en: "I Will Not Fail You", ref: "1:5",
        dzh: "我怎樣與摩西同在，也必照樣與你同在；我必不撇下你，也不丟棄你。",
        den: "As I was with Moses, so I will be with you. I will not fail you nor forsake you." },
      { zh: "晝夜思想", en: "Meditate Day and Night", ref: "1:8",
        dzh: "這律法書不可離開你的口，總要晝夜思想。",
        den: "This book of the law shall not depart from your mouth, but you shall meditate on it day and night" }
    ],
    traits: [
      { k: "strength", zh: "勇氣的根基是神的同在與神的話（1:5, 8）", en: "Courage rests on God’s presence and God’s word (1:5, 8)" },
      { k: "identity", zh: "三次說「剛強壯膽」（1:6, 7, 9）", en: "“Be strong and courageous” three times (1:6, 7, 9)" }
    ],
    lesson: {
      zh: "「我的僕人摩西死了。現在你要起來，和眾百姓過這約旦河」（1:2）：領袖死了，但神的工作繼續。神三次對約書亞說：「剛強壯膽」（1:6, 7, 9）。這個勇氣不是性格，而是兩件事：神的同在（1:5, 9）與神的話（1:7-8）。「這律法書不可離開你的口，總要晝夜思想」，目的是「好使你謹守遵行」，這樣「你的道路就可以亨通」（1:8）。「亨通」不是財富，而是明智地行走。後半章，約書亞向百姓傳達命令，東邊支派答應與他一同前去（1:12-18）。",
      en: "“Moses my servant is dead. Now therefore arise, go across this Jordan” (1:2): the leader has died, but God’s work goes on. Three times God says to Joshua, “Be strong and courageous” (1:6, 7, 9). Such courage is not temperament but two things: God’s presence (1:5, 9) and God’s word (1:7–8). “This book of the law shall not depart from your mouth, but you shall meditate on it day and night,” so that he may do it, and then “you shall make your way prosperous” (1:8). “Prosper” here means walking wisely, not wealth. In the second half Joshua gives orders to the people and the eastern tribes agree to cross with him (1:12–18)."
    },
    quote: { ref: "1:8",
      zh: "這律法書不可離開你的口，總要晝夜思想",
      en: "This book of the law shall not depart from your mouth, but you shall meditate on it day and night" },
    keyVerses: ["1:2", "1:5", "1:6", "1:7", "1:8", "1:9"],
    intro: {
      zh: "「你當剛強壯膽！」（1:9）詩篇 1:2 的「晝夜思想」與這裡相呼應。「亨通」（tsalach）有成功、順利之意，但在聖經裡與順服相連，不是「成功神學」的保證。",
      en: "“Be strong and courageous” (1:9). Psalm 1:2’s “meditates day and night” echoes this. “Prosper” (tsalach) means success, but in Scripture it is bound to obedience and is no guarantee of a “prosperity gospel.”"
    },
    tip: {
      zh: "「亨通」在聖經裡與順服相連，不是「成功神學」的保證；詩篇 1:2 與這裡相呼應。",
      en: "“Prosper” is tied to obedience, not a prosperity guarantee; Psalm 1:2 echoes this."
    },
    related: ["joshua", "crossing_the_jordan", "choose_this_day", "caleb_claims_hebron"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "rahab", book: "joshua", no: 3, kind: "person", type: "faith", rarity: 5,
    zh: "喇合", en: "Rahab",
    tag: { zh: "耶和華本是上天下地的神", en: "Yahweh Is God in Heaven Above and on Earth Beneath" },
    role: { zh: "耶利哥的女子，藏了探子（2；6:17-25）", en: "The woman of Jericho who hid the spies (ch. 2; 6:17–25)" },
    ch: [2, 6],
    names: ["喇合"],
    moves: [
      { zh: "隱藏探子", en: "She Hid the Spies", ref: "2:4",
        dzh: "女人將二人隱藏，就回答說：「那人果然到我這裡來。」",
        den: "The woman took the two men and hid them. Then she said, “Yes, the men came to me, but I didn’t know where they came from.”" },
      { zh: "我知道耶和華", en: "I Know Yahweh", ref: "2:11",
        dzh: "耶和華─你們的神本是上天下地的神。",
        den: "for Yahweh your God, he is God in heaven above, and on earth beneath." }
    ],
    traits: [
      { k: "strength", zh: "憑所聽見的消息，選擇站在神這一邊（2:9-11）", en: "On what she had heard, chose God’s side (2:9–11)" },
      { k: "weakness", zh: "向官差說謊（2:4-5）；身分是妓女（6:17）", en: "Lied to the king’s men (2:4–5); a prostitute by trade (6:17)" }
    ],
    lesson: {
      zh: "兩個探子住進了耶利哥一個叫喇合的女人家中。耶利哥王派人搜索，她把二人藏在房頂的麻秸中，說他們已經走了（2:3-6）。她對探子說：「我知道耶和華已經把這地賜給你們…耶和華─你們的神本是上天下地的神」（2:9, 11）；她求他們也恩待她父家。探子吩咐她把朱紅線繩繫在窗戶上，城破時，只有她與家人存活（6:22-25）。她「住在以色列中，直到今日」（6:25）。馬太福音 1:5 把她列入耶穌的家譜；希伯來書 11:31 稱讚她的信心，雅各書 2:25 稱讚她的行為。",
      en: "Two spies lodge at the house of a woman named Rahab in Jericho. When the king of Jericho sends men to find them, she hides the spies under flax on the roof and says they have already left (2:3–6). She tells them, “I know that Yahweh has given you the land… Yahweh your God, he is God in heaven above, and on earth beneath” (2:9, 11), and asks that her father’s house be spared. The spies tell her to tie a scarlet cord in her window, and when the city falls, she and her family alone are saved (6:22–25). She “lives in the middle of Israel to this day” (6:25). Matthew 1:5 lists her in Jesus’ genealogy; Hebrews 11:31 praises her faith and James 2:25 her works."
    },
    quote: { ref: "2:11",
      zh: "耶和華─你們的神本是上天下地的神",
      en: "he is God in heaven above" },
    keyVerses: ["2:1", "2:4", "2:6", "2:9", "2:11", "2:12", "2:18", "2:21", "6:17", "6:25"],
    intro: {
      zh: "「喇合」的職業，原文 zonah 一般譯為妓女，也有學者認為是「旅店主人」；新約並不迴避（來 11:31；雅 2:25）。她對探子說謊，是否得到經文的認可，基督徒有不同看法：經文稱許的是她的信心與保護神的僕人，並沒有評論說謊本身。",
      en: "Rahab’s trade, zonah, is usually rendered “prostitute,” though some scholars suggest “innkeeper”; the New Testament doesn’t avoid it (Heb 11:31; Jas 2:25). Whether Scripture approves her lie Christians see differently: what is commended is her faith and protecting God’s servants, and the text makes no comment on the lying itself."
    },
    tip: {
      zh: "「妓女」的原文 zonah 也有人理解為「旅店主人」；她說謊是否被認可，有不同看法。",
      en: "Zonah is usually “prostitute” but some read “innkeeper”; whether her lie is approved is seen differently."
    },
    related: ["joshua", "fall_of_jericho", "gibeonites", "crossing_the_jordan"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "crossing_the_jordan", book: "joshua", no: 4, kind: "other", type: "power", rarity: 4,
    zh: "過約旦河", en: "Crossing the Jordan",
    tag: { zh: "這些石頭是甚麼意思？", en: "What Do You Mean by These Stones?" },
    role: { zh: "約櫃入水，水便停住（3–4 章）", en: "The ark enters the water and the river stops (chs. 3–4)" },
    ch: [3, 4],
    passages: ["3:1-17", "4:1-24"],
    moves: [
      { zh: "水成壘", en: "The Waters Heaped Up", ref: "3:17",
        dzh: "抬耶和華約櫃的祭司在約旦河中的乾地上站定，以色列眾人都從乾地上過去。",
        den: "The priests who bore the ark of Yahweh’s covenant stood firm on dry ground in the middle of the Jordan; and all Israel crossed over on dry ground" },
      { zh: "十二塊石頭", en: "Twelve Stones", ref: "4:6",
        dzh: "這些石頭在你們中間可以作為證據。日後，你們的子孫問你們說：這些石頭是甚麼意思？",
        den: "that this may be a sign among you, that when your children ask in the future, saying, ‘What do you mean by these stones?’" }
    ],
    traits: [
      { k: "strength", zh: "先踏入水中，水才停住（3:15）", en: "The priests step into the water first, and then it stops (3:15)" },
      { k: "identity", zh: "與過紅海呼應：新一代的出埃及（4:23）", en: "Echoes the Red Sea: a new generation’s exodus (4:23)" }
    ],
    lesson: {
      zh: "約旦河在收割的日子漲過兩岸（3:15）。約書亞吩咐：抬約櫃的祭司走在百姓前頭，腳一入水，上流的水就停住，立起成壘，以色列人從乾地上過去（3:14-17）。每支派取一塊石頭，共十二塊，放在百姓過河的地方，另一堆十二塊立在河中，作為記念：「日後，你們的子孫問你們說：這些石頭是甚麼意思？你們就對他們說：因為約旦河的水在耶和華的約櫃前斷絕」（4:6-7）。這次過河與四十年前過紅海互相呼應：神用同樣的方式，領新一代進入應許地（4:23）。",
      en: "The Jordan is in flood at harvest time (3:15). Joshua tells the priests carrying the ark to go ahead of the people; as their feet touch the water the upstream flow stops and stands in a heap, and Israel crosses on dry ground (3:14–17). One man from each tribe takes a stone, twelve in all, to set up where they camp, and another twelve are set in the riverbed, as a memorial: “when your children ask in the future, ‘What do you mean by these stones?’ then you shall tell them, ‘Because the waters of the Jordan were cut off before the ark of Yahweh’s covenant’” (4:6–7). The crossing echoes the Red Sea forty years before: God brings a new generation in by the same means (4:23)."
    },
    quote: { ref: "3:17",
      zh: "抬耶和華約櫃的祭司在約旦河中的乾地上站定",
      en: "The priests who bore the ark of Yahweh’s covenant stood firm on dry ground in the middle of the Jordan" },
    keyVerses: ["3:5", "3:8", "3:13", "3:15", "3:16", "3:17", "4:3", "4:6", "4:7", "4:21", "4:23"],
    intro: {
      zh: "「水便停住，立起成壘。」（3:16）水停住的地點（亞當城，在上游），一般認為可能與山崩阻塞河流有關（歷史上約旦河曾因地震而斷流），這是否是自然的方式，經文以神蹟描述，有不同的讀法。",
      en: "“The waters stood, and rose up in one heap” (3:16). The place (Adam, upstream) has been linked with landslides that have blocked the Jordan in history; whether God used natural means here the text describes as a miracle, and readers differ."
    },
    tip: {
      zh: "水停住的地點「亞當城」在上游；歷史上約旦河曾因山崩斷流，神蹟是否以自然方式發生有不同讀法。",
      en: "The stoppage was at Adam, upstream; the Jordan has been dammed by landslides in history, and readers differ on whether the miracle used natural means."
    },
    related: ["be_strong_and_very_courageous", "fall_of_jericho", "commander_of_yahwehs_army", "joshua"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "commander_of_yahwehs_army", book: "joshua", no: 5, kind: "heavenly", type: "heaven", rarity: 4,
    zh: "耶和華軍隊的元帥", en: "The Commander of Yahweh’s Army",
    tag: { zh: "不是的，我來是要作元帥", en: "No, But I Have Come as Commander" },
    role: { zh: "耶利哥前的神祕人物（5:13-15）", en: "The mysterious figure before Jericho (5:13–15)" },
    ch: [5, 6],
    passages: ["5:13-15", "6:1-2"],
    moves: [
      { zh: "你是幫助我們呢？", en: "Are You for Us?", ref: "5:13",
        dzh: "有一個人手裡有拔出來的刀，對面站立。",
        den: "behold, a man stood in front of him with his sword drawn in his hand. Joshua went to him and said to him, “Are you for us, or for our adversaries?”" },
      { zh: "脫鞋", en: "Take Off Your Shoes", ref: "5:15",
        dzh: "把你腳上的鞋脫下來，因為你所站的地方是聖的。",
        den: "Take off your shoes; for the place on which you stand is holy. Joshua did so." }
    ],
    traits: [
      { k: "strength", zh: "他不是站在任何一方，而是來「作元帥」（5:14）", en: "He takes no side but comes to be “commander” (5:14)" },
      { k: "identity", zh: "與摩西的荊棘一樣，「所站之地是聖的」（出 3:5）", en: "As at Moses’ bush, “the place is holy” (Exod 3:5)" }
    ],
    lesson: {
      zh: "約書亞在耶利哥城外，抬頭看見一個人，手裡拿著拔出來的刀。他問：「你是幫助我們呢，是幫助我們的敵人呢？」答案出人意外：「不是的，我來是要作耶和華軍隊的元帥」（5:13-14）。他不屬任何一方；真正的問題不是神站在我們這邊，而是我們是否站在神那邊。約書亞俯伏下拜，聽到與摩西在荊棘前相同的吩咐：「把你腳上的鞋脫下來，因為你所站的地方是聖的」（5:15）。此後神吩咐耶利哥城的攻取（6:2）。這位元帥是耶和華的使者、基督顯現，或是天使長（但 10 章），解經者有不同看法。",
      en: "Outside Jericho Joshua looks up and sees a man with a drawn sword. He asks, “Are you for us, or for our adversaries?” The answer is unexpected: “No; but I have come now as commander of Yahweh’s army” (5:13–14). He takes no side; the question is not whether God is on our side but whether we are on his. Joshua falls and worships, and hears the same command as Moses at the bush: “Take off your shoes; for the place on which you stand is holy” (5:15). Then God gives the plan for taking Jericho (6:2). Whether the commander is the angel of Yahweh, a pre-incarnate appearance of Christ, or an archangel (Dan 10), interpreters see differently."
    },
    quote: { ref: "5:14",
      zh: "不是的，我來是要作耶和華軍隊的元帥",
      en: "No; but I have come now as commander of Yahweh’s army" },
    keyVerses: ["5:13", "5:14", "5:15", "6:1", "6:2"],
    intro: {
      zh: "「我來是要作耶和華軍隊的元帥。」（5:14）這位「元帥」（sar）是誰，經文沒有說明；接受下拜（天使通常拒絕，如啟 22:8-9）、與荊棘前相同的聖地吩咐，使有些人認為是神的顯現。第 6 章第 2 節接著「耶和華曉諭約書亞」，顯示兩者可能是同一位。",
      en: "“I have come now as commander of Yahweh’s army” (5:14). The text doesn’t say who the “commander” (sar) is; accepting worship (angels refuse it, as in Rev 22:8–9) and the holy-ground command echoing the bush lead some to see a divine appearance. 6:2 continues with “Yahweh said to Joshua,” suggesting they may be the same."
    },
    tip: {
      zh: "這位「元帥」是誰，有不同看法（耶和華的使者、基督顯現，或天使長）；他接受下拜，令人想起荊棘前的神。",
      en: "Who the commander is is seen differently (the angel of Yahweh, a pre-incarnate Christ, an archangel); he accepts worship, recalling the God of the bush."
    },
    related: ["fall_of_jericho", "crossing_the_jordan", "joshua", "rahab"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "fall_of_jericho", book: "joshua", no: 6, kind: "other", type: "power", rarity: 4,
    zh: "耶利哥城牆倒塌", en: "The Fall of Jericho",
    tag: { zh: "城牆就塌陷", en: "The Wall Fell" },
    role: { zh: "繞城七日，七次吹角（6 章）", en: "Seven days around the city, seven trumpet blasts (ch. 6)" },
    ch: [6],
    passages: ["6:1-27"],
    moves: [
      { zh: "繞城七日", en: "Seven Days Around the City", ref: "6:4",
        dzh: "七個祭司要拿七個羊角走在約櫃前。到第七日，你們要繞城七次。",
        den: "Seven priests shall bear seven trumpets of rams’ horns before the ark. On the seventh day, you shall march around the city seven times" },
      { zh: "呼喊", en: "The Great Shout", ref: "6:20",
        dzh: "於是百姓呼喊，祭司也吹角。",
        den: "So the people shouted and the priests blew the trumpets." }
    ],
    traits: [
      { k: "strength", zh: "不靠攻城的工具，靠神的方法與百姓的順服（6:3-5）", en: "No siege weapons: God’s way and the people’s obedience (6:3–5)" },
      { k: "identity", zh: "奪取的第一座城，「當滅的物」歸耶和華（6:17-19）", en: "The first city taken; its “devoted things” belong to Yahweh (6:17–19)" }
    ],
    lesson: {
      zh: "耶利哥「因以色列人就關得嚴緊，無人出入」（6:1）。神的計畫很特別：所有兵丁每日繞城一次，共六日；七個祭司拿七個羊角，走在約櫃前面；第七日繞城七次，祭司吹角，百姓大聲呼喊，城牆就必塌陷（6:3-5）。他們照著做，「城牆就塌陷」（6:20）。只有喇合與她的家得救。這是一次完全靠神、人只是順服的得勝。這章也有「當滅的物」的規定（6:17-19），並提到城被「滅絕」，是本書最難讀的部分之一；考古學家對耶利哥的城牆、年代（Kenyon、Garstang、Wood 的不同意見）有許多爭議。",
      en: "Jericho was “tightly shut up because of the children of Israel” (6:1). God’s plan is unusual: all the soldiers march around the city once a day for six days; seven priests carry seven ram’s-horn trumpets before the ark; on the seventh day they march around seven times, the priests blow, the people give a great shout, and the wall falls (6:3–5). They do it, and “the wall fell” (6:20). Only Rahab and her household are spared. It is a victory wholly God’s, with people merely obeying. The chapter also has rules about “devoted things” (6:17–19) and the “destruction” of the city, one of the book’s hardest parts; archaeologists dispute Jericho’s walls and date (Kenyon, Garstang, Wood differ)."
    },
    quote: { ref: "6:20",
      zh: "於是百姓呼喊，祭司也吹角",
      en: "So the people shouted and the priests blew the trumpets" },
    keyVerses: ["6:1", "6:2", "6:3", "6:4", "6:5", "6:16", "6:17", "6:20", "6:25", "6:27"],
    intro: {
      zh: "「城牆就塌陷。」（6:20）耶利哥的考古與年代（早期與晚期的出埃及說法）有不同看法；「當滅的物」（herem）的規定，與「滅絕」的命令，是本書的核心難題，要與申命記 7、20 章一起讀。希伯來書 11:30 稱讚這是憑信心的行動。",
      en: "“The wall fell” (6:20). The archaeology and date of Jericho (early and late dates for the exodus) are seen differently; the “devoted things” (herem) and the “destruction” are the book’s central difficulty, to be read with Deuteronomy 7 and 20. Hebrews 11:30 praises the march as an act of faith."
    },
    tip: {
      zh: "耶利哥的考古與年代有不同看法；「滅絕」命令是本書的核心難題，要與申命記 7、20 章一起讀。",
      en: "Jericho’s archaeology and date are seen differently; the “ban” is the book’s central difficulty, to be read with Deuteronomy 7 and 20."
    },
    related: ["rahab", "commander_of_yahwehs_army", "achan", "crossing_the_jordan"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "achan", book: "joshua", no: 7, kind: "person", type: "scheme", rarity: 3,
    zh: "亞干", en: "Achan",
    tag: { zh: "我就貪愛這些物件，便拿去了", en: "I Coveted Them and Took Them" },
    role: { zh: "取了當滅之物的人（7 章）", en: "The man who took the devoted things (ch. 7)" },
    ch: [7, 22],
    names: ["亞干"],
    moves: [
      { zh: "以色列犯了罪", en: "Israel Has Sinned", ref: "7:11",
        dzh: "以色列人犯了罪，違背了我所吩咐他們的約，取了當滅的物。",
        den: "Israel has sinned. Yes, they have even transgressed my covenant which I commanded them." },
      { zh: "我實在得罪了耶和華", en: "I Have Truly Sinned", ref: "7:20",
        dzh: "亞干回答約書亞說：「我實在得罪了耶和華─以色列的神。」",
        den: "Achan answered Joshua, and said, “I have truly sinned against Yahweh, the God of Israel" }
    ],
    traits: [
      { k: "strength", zh: "最後承認罪，說出實情（7:20-21）", en: "In the end confessed and told the truth (7:20–21)" },
      { k: "weakness", zh: "貪愛一件外衣、銀子與金子，就藏在帳篷裡（7:21）", en: "Coveted a robe, silver and gold, and hid them in his tent (7:21)" }
    ],
    lesson: {
      zh: "耶利哥之後，以色列人攻打小城艾，卻大敗，死了三十六人（7:4-5）。約書亞俯伏哀哭。耶和華說：「以色列人犯了罪，違背了我所吩咐他們的約，取了當滅的物」（7:11）。經過抽籤，亞干被揭出來。他承認：「我在所奪的財物中看見一件美好的示拿衣服，二百舍客勒銀子，一條金子重五十舍客勒，我就貪愛這些物件，便拿去了」（7:21）。亞干和他的家人與財物，在亞割谷被石頭打死（7:24-26）。這一章最令人不安的是家人也一同受刑，這是否是集體懲罰，家人是否同謀（東西藏在帳篷底下），有不同看法。保羅在新約把這個經驗當作罪影響整個群體的例子（參林前 5:6）。",
      en: "After Jericho Israel attacks the small town of Ai and is routed, losing thirty-six men (7:4–5). Joshua falls on his face. Yahweh says, “Israel has sinned. Yes, they have even transgressed my covenant which I commanded them. Yes, they have even taken some of the devoted things” (7:11). By lot Achan is identified. He confesses: “When I saw among the plunder a beautiful Babylonian robe, two hundred shekels of silver, and a wedge of gold weighing fifty shekels, then I coveted them and took them” (7:21). Achan, his family and his possessions are stoned in the Valley of Achor (7:24–26). The most disturbing feature is that his family dies with him; whether this was collective punishment or the family was complicit (the goods were hidden under the tent) is seen differently. The New Testament applies the lesson that one person’s sin affects the community (cf. 1 Cor 5:6)."
    },
    quote: { ref: "7:21",
      zh: "我就貪愛這些物件，便拿去了",
      en: "then I coveted them" },
    keyVerses: ["7:1", "7:4", "7:11", "7:12", "7:19", "7:20", "7:21", "7:24", "7:25", "7:26"],
    intro: {
      zh: "「以色列人在當滅的物上犯了罪。」（7:1）全會眾的失敗，起因於一個人的隱藏之罪。亞干的家人是否知情，有不同看法；「亞割」意思是「煩擾」，這個谷後來在何西阿書 2:15 被改為「盼望的門」。",
      en: "“The children of Israel committed a trespass in the devoted things” (7:1). A whole assembly fails because of one person’s hidden sin. Whether his family knew is seen differently; “Achor” means “trouble,” and Hosea 2:15 later turns that valley into “a door of hope.”"
    },
    tip: {
      zh: "亞干的家人是否知情有不同看法；何西阿書 2:15 把「亞割谷」改為「盼望的門」。",
      en: "Whether Achan’s family knew is seen differently; Hosea 2:15 turns the Valley of Achor into “a door of hope.”"
    },
    related: ["fall_of_jericho", "gibeonites", "joshua", "sun_stands_still"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "gibeonites", book: "joshua", no: 8, kind: "person", type: "scheme", rarity: 3,
    zh: "基遍人", en: "The Gibeonites",
    tag: { zh: "我們是從遠方來的，求你與我們立約", en: "We Have Come from a Far Country; Make a Covenant with Us" },
    role: { zh: "假裝遠方來的使者（9 章）", en: "The delegation who pretended to come from afar (ch. 9)" },
    ch: [9, 10],
    passages: ["9:1-27", "10:1-11"],
    moves: [
      { zh: "舊口袋與乾餅", en: "Old Sacks and Dry Bread", ref: "9:5",
        dzh: "將補過的舊鞋穿在腳上，把舊衣服穿在身上；他們所帶的餅都是乾的，長了霉了。",
        den: "and old and patched shoes on their feet, and wore old garments. All the bread of their food supply was dry and moldy." },
      { zh: "沒有求問耶和華", en: "They Didn’t Ask Yahweh", ref: "9:14",
        dzh: "以色列人受了他們些食物，並沒有求問耶和華。",
        den: "The men sampled their provisions, and didn’t ask counsel from Yahweh’s mouth." }
    ],
    traits: [
      { k: "strength", zh: "機智，及時認識到以色列的神，保住性命（9:9, 24）", en: "Shrewd; recognized Israel’s God and saved their lives (9:9, 24)" },
      { k: "weakness", zh: "以詭計得到條約（9:4）；以色列沒有求問神（9:14）", en: "Gained the treaty by trickery (9:4); Israel did not ask God (9:14)" }
    ],
    lesson: {
      zh: "基遍人聽說耶利哥與艾城的事，就設詭計，假充遠方來的使者，拿舊口袋、補過的舊鞋、乾而長霉的餅，到吉甲見約書亞，說：「我們是從遠方來的，現在求你與我們立約」（9:3-6）。以色列人「受了他們些食物，並沒有求問耶和華」（9:14），約書亞就與他們立了約，首領也起誓。三天後發現被騙，但首領說：「我們已經指著耶和華─以色列的神向他們起誓，現在我們不能害他們」（9:19），讓他們作「劈柴挑水的人」（9:21）。誓言有約束力，連受騙的誓言也是；後來掃羅違背了這個誓，引來飢荒（撒下 21 章）。",
      en: "The Gibeonites hear of Jericho and Ai and resort to a ruse: they go to Joshua at Gilgal pretending to be ambassadors from far away, with old sacks, patched sandals and dry, moldy bread: “We have come from a far country. Now therefore make a covenant with us” (9:3–6). The men of Israel “sampled their provisions, and didn’t ask counsel from Yahweh’s mouth” (9:14), and Joshua makes peace with them, the leaders swearing an oath. Three days later the truth comes out, but the leaders say, “We have sworn to them by Yahweh, the God of Israel. Now therefore we may not touch them” (9:19), and make them wood cutters and water carriers (9:21). An oath binds, even one obtained by deceit; later, when Saul broke it, famine followed (2 Sam 21)."
    },
    quote: { ref: "9:14",
      zh: "以色列人受了他們些食物，並沒有求問耶和華",
      en: "The men sampled their provisions, and didn’t ask counsel from Yahweh’s mouth" },
    keyVerses: ["9:3", "9:4", "9:6", "9:9", "9:14", "9:15", "9:19", "9:21", "9:27"],
    intro: {
      zh: "「他們都沒有求問耶和華。」（9:14）基遍人是希未人（9:7），本應被「滅絕」，這個條約使他們成為例外；他們與以色列的關係在約書亞記 10 章（五王攻打基遍）與撒母耳記下 21 章繼續。誓言在被詭計取得時是否仍有約束，聖經認為仍有。",
      en: "“They didn’t ask counsel from Yahweh’s mouth” (9:14). The Gibeonites were Hivites (9:7), who should have been “destroyed”; the treaty makes them an exception, and their relationship with Israel continues in Joshua 10 (the five kings attack Gibeon) and 2 Samuel 21. Scripture holds that an oath still binds even when obtained by trickery."
    },
    tip: {
      zh: "被詭計取得的誓言是否仍有約束，聖經認為仍有（撒下 21 章）。",
      en: "Whether an oath gained by trickery still binds: Scripture says it does (2 Samuel 21)."
    },
    related: ["achan", "sun_stands_still", "rahab", "joshua"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "sun_stands_still", book: "joshua", no: 9, kind: "other", type: "power", rarity: 4,
    zh: "日頭停住", en: "The Sun Stands Still",
    tag: { zh: "耶和華為以色列爭戰", en: "Yahweh Fought for Israel" },
    role: { zh: "基遍之戰（10:1-15）", en: "The battle at Gibeon (10:1–15)" },
    ch: [10],
    passages: ["10:1-15"],
    moves: [
      { zh: "日頭停住", en: "Sun, Stand Still", ref: "10:13",
        dzh: "於是日頭停留，月亮止住，直等國民向敵人報仇。",
        den: "The sun stood still, and the moon stayed, until the nation had avenged themselves of their enemies." },
      { zh: "沒有一日像這日", en: "No Day Like It", ref: "10:14",
        dzh: "在這日以前，這日以後，耶和華聽人的禱告，沒有像這日的。",
        den: "There was no day like that before it or after it, that Yahweh listened to the voice of a man; for Yahweh fought for Israel." }
    ],
    traits: [
      { k: "strength", zh: "神聽人的禱告；也用冰雹作戰（10:11, 14）", en: "God listens to a man’s prayer and fights with hailstones (10:11, 14)" },
      { k: "identity", zh: "引用古老的「雅煞珥書」（10:13）", en: "Quotes the ancient “Book of Jashar” (10:13)" }
    ],
    lesson: {
      zh: "基遍人與以色列立了約，耶路撒冷等五個亞摩利王就聯合攻打基遍。基遍人求援，約書亞連夜從吉甲上去，耶和華對他說：「不要怕他們」（10:8）。戰事中耶和華降下大冰雹，死的比刀殺的更多（10:11）。接著，約書亞向耶和華禱告，在眾人眼前說：「日頭啊，你要停在基遍；月亮啊，你要止在亞雅崙谷」（10:12）。「於是日頭停留，月亮止住，直等國民向敵人報仇」（10:13）。經文又說：「耶和華聽人的禱告，沒有像這日的」（10:14）。這段經文是詩（引自雅煞珥書），到底發生了什麼事：字面的天象、日光延長，或是詩的語言與異象，有許多不同的讀法。",
      en: "Because Gibeon has made peace with Israel, five Amorite kings, including Jerusalem’s, attack it. The Gibeonites call for help; Joshua marches all night from Gilgal, and Yahweh tells him, “Don’t fear them” (10:8). Yahweh sends great hailstones that kill more than the swords do (10:11). Then Joshua speaks to Yahweh in the sight of Israel: “Sun, stand still on Gibeon. You, moon, stand still in the valley of Aijalon” (10:12). “The sun stood still, and the moon stayed, until the nation had avenged themselves of their enemies” (10:13). “There was no day like that before it or after it, that Yahweh listened to the voice of a man” (10:14). The passage is poetry (from the Book of Jashar); what happened has been read in many ways: a literal change in the heavens, a lengthened daylight, or poetic language and a vision."
    },
    quote: { ref: "10:14",
      zh: "耶和華為以色列爭戰",
      en: "Yahweh fought for Israel" },
    keyVerses: ["10:6", "10:8", "10:10", "10:11", "10:12", "10:13", "10:14", "10:42"],
    intro: {
      zh: "「日頭啊，你要停在基遍。」（10:12）「停留」（damam）也可譯為「靜止、沉默」：有人認為是請求太陽「不要發熱」，使戰事在清涼中進行；也有人認為是日光延長、日蝕或某種天象。這一段的詩體與解釋，是舊約最常被討論的經文之一。",
      en: "“Sun, stand still on Gibeon” (10:12). The Hebrew “stand still” (damam) can also mean “be silent, cease”: some read it as asking the sun to stop shining so the battle could go on in the cool; others take it as a lengthened day, an eclipse or another celestial sign. The poetry and meaning of this passage is among the most discussed in the Old Testament."
    },
    tip: {
      zh: "「停留」（damam）也可譯為「靜止」；這段詩體經文的意思有字面、延長日光、日蝕或詩的語言等不同讀法。",
      en: "“Stand still” (damam) can also mean “cease”; the passage is read as literal, a lengthened day, an eclipse or poetic language."
    },
    related: ["gibeonites", "joshua", "caleb_claims_hebron", "fall_of_jericho"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "caleb_claims_hebron", book: "joshua", no: 10, kind: "person", type: "faith", rarity: 4,
    zh: "八十五歲的迦勒", en: "Caleb at Eighty-Five",
    tag: { zh: "求你將這山地給我", en: "Give Me This Hill Country" },
    role: { zh: "要求希伯崙山地的老戰士（14:6-15）", en: "The old warrior who asked for the hill country of Hebron (14:6–15)" },
    ch: [14, 15, 21],
    names: ["迦勒"],
    moves: [
      { zh: "我還是強壯", en: "Still as Strong", ref: "14:11",
        dzh: "我還是強壯，像摩西打發我去的那天一樣。",
        den: "As yet I am as strong today as I was in the day that Moses sent me." },
      { zh: "給我這山地", en: "Give Me This Mountain", ref: "14:12",
        dzh: "求你將耶和華那日應許我的這山地給我。",
        den: "Now therefore give me this hill country, of which Yahweh spoke in that day" }
    ],
    traits: [
      { k: "strength", zh: "到老仍然信靠：「我專心跟從耶和華」（14:8）", en: "Faith to old age: “I wholly followed Yahweh” (14:8)" },
      { k: "identity", zh: "基尼洗人耶孚尼的兒子，猶大支派的長者（14:6）", en: "Son of Jephunneh the Kenizzite, an elder of Judah (14:6)" }
    ],
    lesson: {
      zh: "分地進行時，猶大人來到吉甲，迦勒對約書亞說：四十五年前，摩西打發我去窺探這地，「我按著心意回報他。然而，同我上去的眾弟兄使百姓的心消化；但我專心跟從耶和華─我的神」（14:7-8）。現在他八十五歲了，說：「我還是強壯，像摩西打發我去的那天一樣；無論是爭戰，是出入，我的力量那時如何，現在還是如何。求你將耶和華那日應許我的這山地給我；那裡有亞衲族人，並寬大堅固的城」（14:11-12）。約書亞為他祝福，把希伯崙給了他（14:13）。他的故事後來在約書亞記 15 章（趕出亞衲族人，把女兒押撒許配給立下戰功的人）與士師記 1 章繼續。",
      en: "As the land is divided, the people of Judah come to Gilgal and Caleb says to Joshua that forty-five years ago Moses sent him to scout the land, and “I brought him word again as it was in my heart. Nevertheless, my brothers who went up with me made the heart of the people melt; but I wholly followed Yahweh my God” (14:7–8). Now he is eighty-five: “I am as strong today as I was in the day that Moses sent me. As my strength was then, even so is my strength now for war, to go out and to come in. Now therefore give me this hill country, of which Yahweh spoke in that day; for you heard how the Anakim were there, and great and fortified cities” (14:11–12). Joshua blesses him and gives him Hebron (14:13). His story continues in Joshua 15 (driving out the Anakim, giving his daughter Achsah to the man who takes Debir) and Judges 1."
    },
    quote: { ref: "14:11",
      zh: "我還是強壯，像摩西打發我去的那天一樣",
      en: "I am as strong today as I was in the day that Moses sent me" },
    keyVerses: ["14:6", "14:8", "14:9", "14:10", "14:11", "14:12", "14:13", "14:14", "15:13"],
    intro: {
      zh: "「求你將這山地給我。」（14:12）迦勒向約書亞要求的不是平地，而是有亞衲族人的山地。他在民數記 14:24 所得的應許，在這裡實現。他是基尼洗人（外族）還是猶大人，見民數記 13–14 章。",
      en: "“Give me this hill country” (14:12). What Caleb asks for is not easy ground but the hills where the Anakim live. The promise of Numbers 14:24 is fulfilled here. Whether he is Kenizzite (foreign) or Judahite, see Numbers 13–14."
    },
    tip: {
      zh: "迦勒要的不是平地，而是有亞衲族人的山地；民數記 14:24 的應許在此實現。",
      en: "Caleb asks not for easy ground but for the hills held by the Anakim; the promise of Numbers 14:24 is fulfilled here."
    },
    related: ["joshua", "dividing_the_land", "sun_stands_still", "choose_this_day"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "dividing_the_land", book: "joshua", no: 11, kind: "other", type: "harvest", rarity: 3,
    zh: "分地", en: "The Land Divided",
    tag: { zh: "一句也沒有落空", en: "Nothing Failed" },
    role: { zh: "各支派的產業、逃城與利未人的城（13–21 章）", en: "Tribal inheritances, cities of refuge and Levitical towns (chs. 13–21)" },
    ch: [13, 20, 21],
    passages: ["13:1-7", "20:1-9", "21:43-45"],
    moves: [
      { zh: "四境平安", en: "Rest on Every Side", ref: "21:44",
        dzh: "耶和華照著向他們列祖起誓所應許的一切話，使他們四境平安。",
        den: "Yahweh gave them rest all around, according to all that he swore to their fathers." },
      { zh: "一句也沒有落空", en: "Not a Word Failed", ref: "21:45",
        dzh: "耶和華應許賜福給以色列家的話一句也沒有落空，都應驗了。",
        den: "Nothing failed of any good thing which Yahweh had spoken to the house of Israel. All came to pass." }
    ],
    traits: [
      { k: "strength", zh: "神信守向亞伯拉罕、以撒、雅各所立的誓（21:43）", en: "God keeps his oath to Abraham, Isaac and Jacob (21:43)" },
      { k: "weakness", zh: "仍有很多地未得（13:1）；許多迦南人沒有被趕出（15:63；16:10）", en: "Much land remained (13:1); Canaanites not driven out (15:63; 16:10)" }
    ],
    lesson: {
      zh: "第 13–21 章是本書最長、也最容易被略過的部分：許多地名與地界。它的意思是：應許是具體的，有地，有名，有邊界。約書亞年紀老邁，耶和華說：「還有許多未得之地」（13:1）；他仍吩咐按抽籤把地分給九個半支派。猶大、以法蓮與瑪拿西先得，其餘支派在示羅分得（18 章）。設立六座逃城，使誤殺人的可以逃入（20 章）；利未人沒有地，但得了四十八座城（21 章）。結尾是一句全書的總結：「耶和華應許賜福給以色列家的話一句也沒有落空，都應驗了」（21:45）；但第 15–17 章又承認有些迦南人沒被趕出，是士師記要面對的問題。",
      en: "Chapters 13–21 are the longest and most often skipped part of the book: place names and boundaries. They mean that the promise is concrete: land, names, borders. Joshua is old, and Yahweh says, “There remains yet very much land to be possessed” (13:1); he still has the land allotted by lot to the nine and a half tribes. Judah, Ephraim and Manasseh receive theirs first, and the rest are assigned at Shiloh (ch. 18). Six cities of refuge protect those who kill unintentionally (ch. 20); the Levites have no land but receive forty-eight towns (ch. 21). The summary: “Nothing failed of any good thing which Yahweh had spoken to the house of Israel. All came to pass” (21:45); yet chapters 15–17 admit that some Canaanites were not driven out, a problem Judges must face."
    },
    quote: { ref: "21:45",
      zh: "耶和華應許賜福給以色列家的話一句也沒有落空，都應驗了",
      en: "Nothing failed of any good thing which Yahweh had spoken to the house of Israel" },
    keyVerses: ["13:1", "13:7", "14:1", "18:1", "20:2", "20:9", "21:43", "21:44", "21:45"],
    intro: {
      zh: "「還有許多未得之地。」（13:1）「全地都奪了」（11:23）與「還有許多地未得」（13:1）如何同時成立，學者有不同解釋（誇張的修辭、主要城市被擊敗、或不同的層面）；這與士師記 1 章要一起讀。",
      en: "“There remains yet very much land to be possessed” (13:1). How “took the whole land” (11:23) and “very much land remains” (13:1) fit together is explained in different ways (hyperbole, major cities defeated, or different aspects); read it with Judges 1."
    },
    tip: {
      zh: "「全地都奪了」與「還有許多地未得」如何並存，有不同解釋；要與士師記 1 章一起讀。",
      en: "How “took the whole land” and “much land remains” fit together is explained in different ways; read with Judges 1."
    },
    related: ["caleb_claims_hebron", "altar_of_witness", "choose_this_day", "joshua"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "altar_of_witness", book: "joshua", no: 12, kind: "other", type: "wisdom", rarity: 3,
    zh: "證壇", en: "The Altar of Witness",
    tag: { zh: "這壇在我們中間證明耶和華是神", en: "A Witness Between Us That Yahweh Is God" },
    role: { zh: "東邊支派回家，在約旦河邊築壇（22 章）", en: "The eastern tribes go home and build an altar by the Jordan (ch. 22)" },
    ch: [22],
    passages: ["22:1-34"],
    moves: [
      { zh: "高大的壇", en: "A Great Altar", ref: "22:10",
        dzh: "流便人、迦得人，和瑪拿西半支派的人就在約旦河那裡築了一座壇；那壇看著高大。",
        den: "the children of Reuben and the children of Gad and the half-tribe of Manasseh built there an altar by the Jordan, a great altar to look at." },
      { zh: "證壇", en: "A Witness", ref: "22:34",
        dzh: "流便人、迦得人給壇起名叫證壇，意思說：這壇在我們中間證明耶和華是神。",
        den: "The children of Reuben and the children of Gad named the altar “A Witness Between Us that Yahweh is God.”" }
    ],
    traits: [
      { k: "strength", zh: "西邊支派先問，而不是先動刀（22:13-20）", en: "The western tribes ask first rather than strike first (22:13–20)" },
      { k: "identity", zh: "壇不是用來獻祭，而是用來記念：我們也是耶和華的百姓（22:27）", en: "An altar not for sacrifice but for memory: we too belong to Yahweh (22:27)" }
    ],
    lesson: {
      zh: "東邊的兩個半支派完成了參戰任務，回到約旦河以東，在河邊築了一座高大的壇。西邊的支派聽見，以為他們背叛了，要上去攻打（22:11-12），但先派人去問。祭司非尼哈等人嚴肅地提醒他們（亞干的事、毘珥的罪），東邊支派回答：「我們行這事並非無故…恐怕日後你們的子孫對我們的子孫說：你們與耶和華─以色列的神有何關涉呢？…這壇不是為獻燔祭，乃是為你我中間作證據」（22:24-27）。非尼哈聽了，說：「今日我們知道耶和華在我們中間，因為你們沒有向耶和華犯這罪」（22:31）。一場可能的內戰，因為先問、再聽，避免了。",
      en: "The two and a half eastern tribes, having done their service in the war, go home east of the Jordan and build a great altar by the river. The western tribes hear of it, assume rebellion, and gather to attack (22:11–12), but first send envoys. Phinehas and the leaders warn them solemnly (Achan, Peor); the eastern tribes answer, “If we have not out of concern done this, and for a reason… in time to come your children might speak to our children, saying, ‘What have you to do with Yahweh, the God of Israel?’… it will be a witness between us and you” (22:24–27). Phinehas replies, “Today we know that Yahweh is among us, because you have not committed this trespass against Yahweh” (22:31). A threatened civil war is avoided by asking first and then listening."
    },
    quote: { ref: "22:34",
      zh: "這壇在我們中間證明耶和華是神",
      en: "A Witness Between Us that Yahweh is God" },
    keyVerses: ["22:1", "22:10", "22:11", "22:12", "22:16", "22:24", "22:27", "22:31", "22:33", "22:34"],
    intro: {
      zh: "「這壇在我們中間證明耶和華是神。」（22:34）這一章展示了一種解決衝突的方式：在動手之前先派代表詢問。壇是否違反「只在一處敬拜」（申 12 章），經文的答案是：它不是祭壇，而是「樣式」（22:28）。",
      en: "“A Witness Between Us that Yahweh is God” (22:34). The chapter models a way of resolving conflict: send representatives to ask before taking up arms. Whether the altar broke the rule of one place of worship (Deut 12) is answered by saying it is not an altar for sacrifice but a “copy” (22:28)."
    },
    tip: {
      zh: "壇是否違反「只在一處敬拜」（申 12 章）？經文的答案是：它只是證據，不是祭壇。",
      en: "Did the altar break the one-place-of-worship rule (Deut 12)? The text says it is only a witness, not for sacrifice."
    },
    related: ["dividing_the_land", "choose_this_day", "achan", "joshua"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "choose_this_day", book: "joshua", no: 13, kind: "other", type: "faith", rarity: 5,
    zh: "今日就可以選擇", en: "Choose This Day",
    tag: { zh: "我們必定事奉耶和華", en: "We Will Serve Yahweh" },
    role: { zh: "在示劍更新約（24 章）", en: "The covenant renewed at Shechem (ch. 24)" },
    ch: [23, 24],
    passages: ["23:1-16", "24:1-33"],
    moves: [
      { zh: "除掉別的神", en: "Put Away the Gods", ref: "24:14",
        dzh: "現在你們要敬畏耶和華，誠心實意地事奉他，將你們列祖所事奉的神除掉。",
        den: "Now therefore fear Yahweh, and serve him in sincerity and in truth. Put away the gods which your fathers served beyond the River, in Egypt; and serve Yahweh." },
      { zh: "我們必事奉", en: "We Will Serve", ref: "24:24",
        dzh: "百姓回答約書亞說：「我們必事奉耶和華─我們的神，聽從他的話。」",
        den: "The people said to Joshua, “We will serve Yahweh our God, and we will listen to his voice.”" }
    ],
    traits: [
      { k: "strength", zh: "先回顧神的作為，才要百姓回應（24:2-13）", en: "Recites what God has done before asking for a response (24:2–13)" },
      { k: "identity", zh: "「選擇」：信仰是自由的回應，不是遺傳（24:15）", en: "“Choose”: faith is a free response, not inheritance (24:15)" }
    ],
    lesson: {
      zh: "約書亞年紀老邁，在示劍招聚全以色列。他先從亞伯拉罕講起，講到出埃及、曠野、過約旦河，最後說：「現在你們要敬畏耶和華，誠心實意地事奉他，將你們列祖…所事奉的神除掉」（24:14）。然後他給了一個選擇：「若是你們以事奉耶和華為不好，今日就可以選擇所要事奉的…至於我和我家，我們必定事奉耶和華」（24:15）。百姓回答：「我們必事奉耶和華」，他回答：「你們不能事奉耶和華，因為他是聖潔的神」（24:19），意思是要他們認真；他們仍堅持，約書亞立約，立一塊大石為證（24:25-27）。士師記接著說明：他們的承諾有多脆弱。",
      en: "Old Joshua gathers all Israel at Shechem. He recounts the story from Abraham through the exodus, the wilderness and the Jordan, and then says, “Now therefore fear Yahweh, and serve him in sincerity and in truth. Put away the gods which your fathers served” (24:14). Then he gives a choice: “If it seems evil to you to serve Yahweh, choose today whom you will serve… but as for me and my house, we will serve Yahweh” (24:15). The people say, “We will serve Yahweh”; he answers, “You can’t serve Yahweh, for he is a holy God” (24:19), meaning they must take it seriously; they insist, and he makes a covenant and sets up a great stone as witness (24:25–27). Judges next shows how fragile their promise was."
    },
    quote: { ref: "24:14",
      zh: "現在你們要敬畏耶和華，誠心實意地事奉他",
      en: "fear Yahweh, and serve him in sincerity and in truth" },
    keyVerses: ["23:14", "24:2", "24:14", "24:15", "24:16", "24:19", "24:22", "24:24", "24:25", "24:29", "24:31"],
    intro: {
      zh: "「至於我和我家，我們必定事奉耶和華。」（24:15）示劍是亞伯拉罕最先築壇的地方（創 12:6-7），也是以巴路山與基利心山的所在，是立約的象徵地點。約書亞的「你們不能事奉耶和華」（24:19）是警告，不是禁止。",
      en: "“As for me and my house, we will serve Yahweh” (24:15). Shechem is where Abraham first built an altar (Gen 12:6–7) and lies between Ebal and Gerizim, a fitting place for a covenant. Joshua’s “You can’t serve Yahweh” (24:19) is a warning, not a prohibition."
    },
    tip: {
      zh: "示劍是亞伯拉罕最先築壇之地；「你們不能事奉耶和華」（24:19）是警告，不是禁止。",
      en: "Shechem is where Abraham first built an altar; “you can’t serve Yahweh” (24:19) is a warning, not a prohibition."
    },
    related: ["joshua", "be_strong_and_very_courageous", "altar_of_witness", "dividing_the_land"]
  }

);
