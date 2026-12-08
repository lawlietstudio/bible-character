// 聖經人物卡 · 創世記 (Genesis) — book info + cards.
// Verse text comes from data/genesis.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/genesis.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Ps 110; Isa 7, 53; Jer 31:15; Hos 12; Mal 1; Matt 1:3, 2:18; John 1:51; Acts 7; Rom 4, 9; Gal 3–4;
// Heb 7, 11; 2 Pet 2:7–8; 2 Chr 3:1) appear in prose only.
// Flagged rather than decided: authorship and sources, how Gen 1–2 relates to science (the main readings), "Let us" (1:26),
// whether the serpent is Satan, the "protevangelium" reading of 3:15, why Cain's offering was refused, the extent of the flood,
// the "curse of Ham" (never to be used to justify racism), Melchizedek's identity, the binding of Isaac, who wrestled with Jacob,
// "Shiloh" (49:10), and the hard texts Gen 34, 38, and 49:5–7.

window.BOOKS.push({
  id: "genesis",
  zh: "創世記", en: "Genesis", abbr: { zh: "創", en: "Gen" },
  chapters: 50,
  order: 1, section: { zh: "律法書", en: "Law" },
  fan: ["god_the_creator", "abraham", "joseph"],
  summary: {
    zh: "創世記的名字是「起初」。它分為兩大部分：第 1–11 章是「原初的歷史」：創造、人的墮落、該隱與亞伯、挪亞與洪水、巴別塔；第 12–50 章是「列祖的歷史」：亞伯拉罕、以撒、雅各與約瑟。全書的主線是：神創造了美好的世界，人卻破壞了它；然後神揀選一個人（亞伯拉罕），要藉著他的後裔「使地上萬族都因你得福」（12:3）。以色列的祖先並不是完美的人——他們欺騙、嫉妒、軟弱，卻是神所保守的人，一直到雅各的全家下到埃及，約瑟對哥哥們說：「從前你們的意思是要害我，但神的意思原是好的」（50:20）。",
    en: "Genesis means “beginning.” It has two great parts: chapters 1–11, the “primeval history” (creation, the fall, Cain and Abel, Noah and the flood, Babel), and chapters 12–50, the story of the patriarchs (Abraham, Isaac, Jacob and Joseph). The main line: God made a good world, humans damaged it, and then God chose one man (Abraham) so that through his offspring “all the families of the earth will be blessed” (12:3). Israel’s ancestors are not perfect: they deceive, envy and falter, yet are kept by God, until Jacob’s whole family goes down to Egypt and Joseph tells his brothers, “you meant evil against me, but God meant it for good” (50:20)."
  },
  outline: [
    { zh: "創造；神說「有」，就有了", en: "Creation; God speaks and it is so" },
    { zh: "伊甸園、男人與女人", en: "Eden, the man and the woman" },
    { zh: "蛇、墮落與咒詛", en: "The serpent, the fall and the curse" },
    { zh: "該隱與亞伯", en: "Cain and Abel" },
    { zh: "亞當的後裔；以諾與神同行", en: "Adam’s descendants; Enoch walks with God" },
    { zh: "世界敗壞；神吩咐挪亞造方舟", en: "The world corrupt; God tells Noah to build the ark" },
    { zh: "洪水來臨", en: "The flood comes" },
    { zh: "水退去；挪亞獻祭", en: "The waters recede; Noah’s offering" },
    { zh: "神與挪亞立約，彩虹為記", en: "God’s covenant with Noah; the rainbow" },
    { zh: "列國的族譜", en: "The table of nations" },
    { zh: "巴別塔；到亞伯蘭的家譜", en: "Babel; the line to Abram" },
    { zh: "神呼召亞伯蘭", en: "God calls Abram" },
    { zh: "亞伯蘭與羅得分手", en: "Abram and Lot separate" },
    { zh: "救羅得；麥基洗德", en: "The rescue of Lot; Melchizedek" },
    { zh: "神與亞伯蘭立約；信算為義", en: "God’s covenant with Abram; faith counted as righteousness" },
    { zh: "夏甲與以實瑪利", en: "Hagar and Ishmael" },
    { zh: "割禮的約；亞伯拉罕與撒拉改名", en: "The covenant of circumcision; Abraham and Sarah renamed" },
    { zh: "三位訪客；亞伯拉罕為所多瑪代求", en: "Three visitors; Abraham pleads for Sodom" },
    { zh: "所多瑪的毀滅", en: "The destruction of Sodom" },
    { zh: "亞伯拉罕與亞比米勒", en: "Abraham and Abimelech" },
    { zh: "以撒出生；夏甲被打發", en: "Isaac born; Hagar sent away" },
    { zh: "獻以撒", en: "The binding of Isaac" },
    { zh: "撒拉去世與麥比拉洞", en: "Sarah’s death and the cave of Machpelah" },
    { zh: "為以撒娶利百加", en: "A wife for Isaac" },
    { zh: "亞伯拉罕去世；以掃與雅各", en: "Abraham dies; Esau and Jacob" },
    { zh: "以撒在基拉耳", en: "Isaac at Gerar" },
    { zh: "雅各騙取祝福", en: "Jacob takes the blessing" },
    { zh: "雅各在伯特利的夢", en: "Jacob’s dream at Bethel" },
    { zh: "雅各遇見拉結；娶利亞", en: "Jacob meets Rachel; marries Leah" },
    { zh: "雅各的兒子與羊群", en: "Jacob’s sons and flocks" },
    { zh: "雅各離開拉班", en: "Jacob leaves Laban" },
    { zh: "雅各在雅博渡口摔跤", en: "Jacob wrestles at the Jabbok" },
    { zh: "雅各與以掃和好", en: "Jacob and Esau reconcile" },
    { zh: "底拿與示劍", en: "Dinah and Shechem" },
    { zh: "回伯特利；拉結與以撒去世", en: "Back to Bethel; Rachel and Isaac die" },
    { zh: "以掃的後裔", en: "Esau’s descendants" },
    { zh: "約瑟的夢；被賣", en: "Joseph’s dreams; sold" },
    { zh: "猶大與他瑪", en: "Judah and Tamar" },
    { zh: "約瑟在波提乏家與監獄", en: "Joseph in Potiphar’s house and prison" },
    { zh: "酒政與膳長的夢", en: "The cupbearer’s and baker’s dreams" },
    { zh: "法老的夢；約瑟升為宰相", en: "Pharaoh’s dreams; Joseph raised up" },
    { zh: "約瑟的哥哥們下埃及", en: "Joseph’s brothers go to Egypt" },
    { zh: "第二次下埃及", en: "The second journey" },
    { zh: "銀杯", en: "The silver cup" },
    { zh: "約瑟與弟兄相認", en: "Joseph reveals himself" },
    { zh: "雅各一家下埃及", en: "Jacob’s family goes down to Egypt" },
    { zh: "雅各與法老；饑荒中的埃及", en: "Jacob before Pharaoh; Egypt in the famine" },
    { zh: "雅各祝福以法蓮與瑪拿西", en: "Jacob blesses Ephraim and Manasseh" },
    { zh: "雅各為十二個兒子祝福", en: "Jacob blesses his twelve sons" },
    { zh: "雅各與約瑟去世", en: "The deaths of Jacob and Joseph" }
  ],
  notes: {
    zh: "小提示：傳統認為創世記出於摩西；許多學者認為它是由不同來源編輯而成，這是有不同看法的問題。創世記 1–2 章與科學的關係，基督徒大致有幾種讀法：字面的六日、「日」為漫長時期、「框架」（按主題而非時間排列），或是以類比來說明神的創造；各讀法的人都認為經文宣告神是創造者。創世記中也有難讀的經文（例如 19 章、34 章、38 章），讀這些經文時要區分「記載」與「認可」：聖經記下人的所為，並不等於認可。",
    en: "Good to know: tradition holds Moses wrote Genesis; many scholars think it was edited from several sources, a question with different views. How Genesis 1–2 relates to science Christians read in several ways: literal six days, “days” as long ages, a “framework” (arranged by theme, not time), or analogical; readers of each kind affirm the text proclaims God as Creator. Genesis also has hard texts (for example chs. 19, 34, 38); distinguish what the Bible “records” from what it “approves”: telling what people did is not endorsing it."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "god_the_creator", book: "genesis", no: 1, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "創造天地的神", en: "God the Creator",
    tag: { zh: "起初，神創造天地", en: "In the Beginning, God Created" },
    role: { zh: "六日的創造與第七日的安息（1:1–2:3）", en: "Six days of creation and the seventh day’s rest (1:1–2:3)" },
    ch: [1, 2],
    passages: ["1:1-31", "2:1-3"],
    moves: [
      { zh: "照著自己的形像造人", en: "Made Humans in His Image", ref: "1:27",
        dzh: "神就照著自己的形像造人，乃是照著他的形像造男造女。",
        den: "God created man in his own image. In God’s image he created him; male and female he created them." },
      { zh: "都甚好", en: "It Was Very Good", ref: "1:31",
        dzh: "神看著一切所造的都甚好。有晚上，有早晨，是第六日。",
        den: "God saw everything that he had made, and, behold, it was very good." }
    ],
    traits: [
      { k: "strength", zh: "以說話創造：「有光」，就有了光（1:3）", en: "Creates by speaking: “Let there be light,” and there was light (1:3)" },
      { k: "identity", zh: "創造者，也安息、祝福第七日（2:2-3）", en: "Creator, who also rests and blesses the seventh day (2:2–3)" }
    ],
    lesson: {
      zh: "聖經的第一句話不是「人」，而是「神」：「起初，神創造天地」（1:1）。他用話語創造：光、天空、旱地與海、植物、日月星辰、魚鳥、走獸，最後是人。每一日的結尾，是「神看著是好的」，到了第六日是「甚好」（1:31）。人被造，「照著自己的形像」，男和女都是（1:27）；神把管理的責任交給他們。第七日神安息，賜福給這一日，使它成聖（2:2-3）。這一章是詩，也是宣告：天地不是神，也不是戰爭的產物，而是被一位好的神，有秩序地造成的。",
      en: "The Bible’s first words are about God, not people: “In the beginning, God created the heavens and the earth” (1:1). He creates by speaking: light, sky, land and sea, plants, sun, moon and stars, fish and birds, animals, and last, people. Each day ends with “God saw that it was good,” and on the sixth day “very good” (1:31). People are made “in his own image,” male and female (1:27), and are given the care of creation. On the seventh day God rests, blesses it and makes it holy (2:2–3). The chapter is poetry and proclamation: the world is neither divine nor the by-product of a war, but made in order by a good God."
    },
    quote: { ref: "1:1",
      zh: "起初，神創造天地",
      en: "In the beginning, God created the heavens and the earth" },
    keyVerses: ["1:1", "1:2", "1:3", "1:26", "1:27", "1:28", "1:31", "2:1", "2:2", "2:3"],
    intro: {
      zh: "「起初，神創造天地。」（1:1）創世記 1–2 章與科學的關係，基督徒有字面六日、日為長期、框架說與類比說等讀法。1:26 的「我們」（「我們要照著我們的形像造人」）是神的統治群臣、複數的尊嚴，或後來基督教以三位一體讀出的線索，各傳統有不同讀法。「神的形像」是人的理性、道德、關係，或代表神管理世界的身份，也有不同看法。",
      en: "“In the beginning, God created the heavens and the earth” (1:1). How Genesis 1–2 relates to science Christians read as literal six days, days as long ages, a framework view or analogical. “Let us make man in our image” (1:26): the “us” as God and his heavenly court, a plural of majesty, or a hint later Christians read as the Trinity, traditions read differently. The “image of God” as reason, morality, relationship, or the role of representing God in ruling the world is also read differently."
    },
    tip: {
      zh: "創世記 1–2 章與科學的關係，基督徒有字面六日、日為長期、框架說與類比說等讀法；1:26 的「我們」與「神的形像」的含義，各傳統有不同讀法。",
      en: "How Genesis 1–2 relates to science Christians read as literal six days, long ages, a framework view or analogical; the “us” of 1:26 and the meaning of “image of God” traditions read differently."
    },
    related: ["adam", "eve", "noah", "abraham"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "adam", book: "genesis", no: 2, kind: "person", type: "wisdom", rarity: 4,
    zh: "亞當", en: "Adam",
    tag: { zh: "你本是塵土，仍要歸於塵土", en: "You Are Dust, and to Dust You Shall Return" },
    role: { zh: "第一個人（2:7–3:24；5:1-5）", en: "The first man (2:7–3:24; 5:1–5)" },
    ch: [2, 3, 5],
    passages: ["2:7-25", "3:8-24", "5:1-5"],
    moves: [
      { zh: "有靈的活人", en: "A Living Soul", ref: "2:7",
        dzh: "耶和華神用地上的塵土造人，將生氣吹在他鼻孔裡，他就成了有靈的活人。",
        den: "Yahweh God formed man from the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul." },
      { zh: "你在哪裡？", en: "Where Are You?", ref: "3:9",
        dzh: "耶和華神呼喚那人，對他說：你在哪裡？",
        den: "Yahweh God called to the man, and said to him, “Where are you?”" }
    ],
    traits: [
      { k: "strength", zh: "從塵土而來，卻有神吹入的生氣（2:7）", en: "From dust, yet with God’s own breath in him (2:7)" },
      { k: "weakness", zh: "在試探前沉默，事後推卸責任（3:6、12）", en: "Silent at the temptation, then shifting the blame (3:6, 12)" }
    ],
    lesson: {
      zh: "「亞當」（adam）在希伯來文與「土地」（adamah）相近：人是從土而來的，也要歸回土（3:19）。神把他安置在伊甸園，使他耕種、看守，並給他一個條件：園中各樣樹上的果子都可吃，只有分別善惡樹的果子不可吃（2:16-17）。他吃了。後來神呼喚他：「你在哪裡？」（3:9）這不是神不知道，而是一個尋找的問題。亞當被趕出園子，必汗流滿面才得糊口（3:19），但神也用皮子為他和他妻子做衣服（3:21）：審判中有憐憫。",
      en: "“Adam” (adam) sounds like “ground” (adamah) in Hebrew: man comes from the soil and returns to it (3:19). God places him in Eden to work and keep it, with one limit: he may eat from every tree of the garden except the tree of the knowledge of good and evil (2:16–17). He eats. Later God calls to him, “Where are you?” (3:9), not because God doesn’t know but as a seeking question. Adam is driven from the garden and must eat by the sweat of his face (3:19), yet God makes garments of skin for him and his wife (3:21): mercy within judgment."
    },
    quote: { ref: "2:7",
      zh: "耶和華神用地上的塵土造人，將生氣吹在他鼻孔裡，他就成了有靈的活人",
      en: "formed man from the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul" },
    keyVerses: ["2:7", "2:15", "2:16", "2:17", "2:18", "2:20", "3:9", "3:12", "3:17", "3:19", "3:21", "5:1", "5:5"],
    intro: {
      zh: "「耶和華神用地上的塵土造人，將生氣吹在他鼻孔裡，他就成了有靈的活人，名叫亞當。」（2:7）「亞當」是專名，也有「人」的意思。創世記 1 與 2 章如何相連，有不同讀法（兩個創造敘事，或 2 章是 1 章第六日的詳述）。亞當是歷史上的第一個人，或是代表全人類的象徵，基督徒有不同看法；保羅在羅馬書 5 與哥林多前書 15 章把他與基督並列。",
      en: "“Yahweh God formed man from the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul” (2:7). “Adam” is a name and also means “man.” How chs. 1 and 2 connect is read differently (two creation accounts, or ch. 2 a detail of the sixth day of ch. 1). Whether Adam is the historical first man or a representative of all humanity Christians see differently; Paul sets him beside Christ in Romans 5 and 1 Corinthians 15."
    },
    tip: {
      zh: "創世記 1 與 2 章如何相連有不同讀法；亞當是歷史上的第一個人或代表全人類的象徵，基督徒有不同看法。",
      en: "How Genesis 1 and 2 connect is read differently; whether Adam is the historical first man or a representative of all humanity Christians see differently."
    },
    related: ["eve", "the_serpent", "god_the_creator", "cain"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "eve", book: "genesis", no: 3, kind: "person", type: "love", rarity: 4,
    zh: "夏娃", en: "Eve",
    tag: { zh: "她是眾生之母", en: "The Mother of All the Living" },
    role: { zh: "第一個女人（2:18-25；3:1-20）", en: "The first woman (2:18–25; 3:1–20)" },
    ch: [2, 3, 4],
    passages: ["2:18-25", "3:1-24", "4:1-2"],
    moves: [
      { zh: "骨中的骨，肉中的肉", en: "Bone of My Bones, Flesh of My Flesh", ref: "2:23",
        dzh: "這是我骨中的骨，肉中的肉，可以稱她為「女人」。",
        den: "This is now bone of my bones, and flesh of my flesh. She will be called ‘woman,’" },
      { zh: "見那棵樹的果子好", en: "She Saw That the Tree Was Good", ref: "3:6",
        dzh: "女人見那棵樹的果子好作食物，也悅人的眼目，且是可喜愛的，能使人有智慧。",
        den: "When the woman saw that the tree was good for food, and that it was a delight to the eyes, and that the tree was to be desired to make one wise" }
    ],
    traits: [
      { k: "strength", zh: "與亞當同為神的形像，是他「合式的幫手」（1:27；2:18）", en: "Made in God’s image like Adam, his “suitable helper” (1:27; 2:18)" },
      { k: "weakness", zh: "被蛇說服，吃了果子，又給了丈夫（3:6）", en: "Persuaded by the serpent, she ate and gave to her husband (3:6)" }
    ],
    lesson: {
      zh: "神說：「那人獨居不好」（2:18），所以造了一個與他「合式的幫手」。亞當一見她，就說：「這是我骨中的骨，肉中的肉」（2:23）。後來蛇與她對話，她加上了「也不可摸」（3:3）；她「見那棵樹的果子好……就摘下果子來吃了，又給她丈夫」（3:6）。罪進入世界，是兩個人的事。她被判的是生育的痛苦（3:16）；她的名字「夏娃」是亞當在判決之後所起的，意思是「眾生之母」（3:20），在咒詛中仍帶著生命的盼望。",
      en: "God says, “It is not good for the man to be alone” (2:18) and makes a “suitable helper.” When Adam sees her he says, “This is now bone of my bones, and flesh of my flesh” (2:23). Later the serpent speaks with her, she adds “neither shall you touch it” (3:3), and she “saw that the tree was good … she took some of its fruit, and ate; and she gave some to her husband” (3:6). Sin enters the world through two people. Her sentence is pain in childbirth (3:16); her name “Eve,” given by Adam after the verdict, means “mother of all the living” (3:20), a hope for life even in the curse."
    },
    quote: { ref: "3:20",
      zh: "亞當給他妻子起名叫夏娃，因為她是眾生之母",
      en: "The man called his wife Eve because she would be the mother of all the living" },
    keyVerses: ["2:18", "2:21", "2:22", "2:23", "2:24", "3:1", "3:3", "3:6", "3:13", "3:16", "3:20", "4:1"],
    intro: {
      zh: "「耶和華神說：那人獨居不好，我要為他造一個配偶幫助他。」（2:18）「幫助」（ezer）在舊約也用來指神自己，不含低等的意思；「合式」是「與他相對、相稱」的意思。2:21-22 的「肋骨」也可譯為「一側」，各譯本不同。3:6 說她的丈夫「與她同在」，是否在場，有不同讀法。對 3 章的解釋，歷史上常有把罪的責任全推給女人的讀法，這不是經文所說的。",
      en: "“Yahweh God said, ‘It is not good for the man to be alone. I will make him a helper comparable to him’” (2:18). “Helper” (ezer) is also used of God in the Old Testament and carries no sense of inferiority; “comparable” means “corresponding to him.” The “rib” of 2:21–22 can also be “side,” and translations differ. Whether her husband was “with her” at 3:6 is read differently. Historically ch. 3 was often read as placing all the blame on the woman, which is not what the text says."
    },
    tip: {
      zh: "「幫助」（ezer）在舊約也用來指神自己，不含低等的意思；2:21-22 的「肋骨」也可譯為「一側」；歷史上常有把罪的責任全推給女人的讀法，這不是經文所說的。",
      en: "“Helper” (ezer) is also used of God and carries no sense of inferiority; the “rib” of 2:21–22 can be “side”; historically ch. 3 was often read as placing all the blame on the woman, which is not what the text says."
    },
    related: ["adam", "the_serpent", "cain", "abel"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "the_serpent", book: "genesis", no: 4, kind: "other", type: "beast", rarity: 4,
    zh: "蛇與墮落", en: "The Serpent and the Fall",
    tag: { zh: "女人的後裔要傷你的頭", en: "He Will Bruise Your Head" },
    role: { zh: "試探與第一個福音的應許（3:1-15）", en: "The temptation and the first promise (3:1–15)" },
    ch: [3],
    passages: ["3:1-15"],
    moves: [
      { zh: "神豈是真說？", en: "Has God Really Said?", ref: "3:1",
        dzh: "蛇對女人說：神豈是真說不許你們吃園中所有樹上的果子嗎？",
        den: "He said to the woman, “Has God really said, ‘You shall not eat of any tree of the garden?’”" },
      { zh: "你們便如神", en: "You Will Be Like God", ref: "3:5",
        dzh: "因為神知道，你們吃的日子眼睛就明亮了，你們便如神能知道善惡。",
        den: "for God knows that in the day you eat it, your eyes will be opened, and you will be like God, knowing good and evil." }
    ],
    traits: [
      { k: "strength", zh: "「比田野一切的活物更狡猾」（3:1）", en: "“More subtle than any animal of the field” (3:1)" },
      { k: "weakness", zh: "被判在腹行走，吃土，並與女人的後裔為仇（3:14-15）", en: "Condemned to go on its belly, eat dust, and be enemy to the woman’s offspring (3:14–15)" }
    ],
    lesson: {
      zh: "蛇的話很細緻：它先問一個問題，把神的話變成了疑問（「神豈是真說？」，3:1）；再否認後果（「你們不一定死」，3:4）；最後指控神的動機（「因為神知道……」，3:5）。這是試探的三個步驟，至今沒有變。判決中有一句留下盼望：「女人的後裔要傷你的頭；你要傷他的腳跟」（3:15）。教會傳統稱它為「原始福音」：最終，是女人的後裔勝過蛇。",
      en: "The serpent’s speech is subtle: first a question that turns God’s word into doubt (“Has God really said?” 3:1); then denying the consequence (“You won’t really die,” 3:4); finally accusing God’s motive (“for God knows …,” 3:5). These are the steps of temptation, unchanged today. In the verdict one line leaves hope: “He will bruise your head, and you will bruise his heel” (3:15). Church tradition calls it the “protevangelium” (first gospel): in the end the woman’s offspring defeats the serpent."
    },
    quote: { ref: "3:15",
      zh: "女人的後裔要傷你的頭；你要傷他的腳跟",
      en: "He will bruise your head, and you will bruise his heel" },
    keyVerses: ["3:1", "3:2", "3:4", "3:5", "3:6", "3:8", "3:9", "3:12", "3:13", "3:14", "3:15"],
    intro: {
      zh: "「蛇對女人說：你們不一定死。」（3:4）創世記沒有說蛇就是撒但；後來猶太與基督教傳統（啟示錄 12:9；20:2）把牠認為是撒但。3:15「他要傷你的頭」常被讀為指向基督（「原始福音」），也有讀為人類與蛇之間普遍的爭戰，各傳統不同。「後裔」是單數，也可以是集合名詞。",
      en: "“The serpent said to the woman, ‘You won’t really die’” (3:4). Genesis does not say the serpent is Satan; later Jewish and Christian tradition (Revelation 12:9; 20:2) identifies it so. 3:15 (“he will bruise your head”) is often read as pointing to Christ (the “protevangelium”), though some read it as a general conflict between humanity and the serpent; traditions differ. “Offspring” is singular and may also be collective."
    },
    tip: {
      zh: "創世記沒有說蛇就是撒但，後來的傳統（啟示錄 12:9）把牠認為是撒但；3:15 常被讀為指向基督，也有讀為人類與蛇之間普遍的爭戰。",
      en: "Genesis does not say the serpent is Satan, though later tradition (Revelation 12:9) identifies it so; 3:15 is often read as pointing to Christ, though some read it as a general human–serpent conflict."
    },
    related: ["eve", "adam", "cain", "god_the_creator"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "cain", book: "genesis", no: 5, kind: "person", type: "scheme", rarity: 4,
    zh: "該隱", en: "Cain",
    tag: { zh: "罪就伏在門前", en: "Sin Crouches at the Door" },
    role: { zh: "第一個殺人的人（4:1-24）", en: "The first murderer (4:1–24)" },
    ch: [4],
    names: ["該隱"], enNames: ["Cain"],
    moves: [
      { zh: "該隱大大地發怒", en: "Cain Was Very Angry", ref: "4:5",
        dzh: "只是看不中該隱和他的供物。該隱就大大地發怒，變了臉色。",
        den: "but he didn’t respect Cain and his offering. Cain was very angry, and the expression on his face fell." },
      { zh: "我豈是看守我兄弟的嗎？", en: "Am I My Brother’s Keeper?", ref: "4:9",
        dzh: "耶和華對該隱說：你兄弟亞伯在哪裡？他說：我不知道！我豈是看守我兄弟的嗎？",
        den: "He said, “I don’t know. Am I my brother’s keeper?”" }
    ],
    traits: [
      { k: "strength", zh: "神親自警告他，給他選擇（4:6-7）", en: "God warns him personally and gives him a choice (4:6–7)" },
      { k: "weakness", zh: "怒氣變成殺意，殺了他的兄弟（4:8）", en: "Anger became murder: he killed his brother (4:8)" }
    ],
    lesson: {
      zh: "該隱與亞伯各獻供物，神看中亞伯，卻看不中該隱（4:4-5）。經文沒有說明原因；希伯來書 11:4 說亞伯是憑著信。該隱的反應是發怒，神對他說了一句整本聖經最清楚的話：「你若行得不好，罪就伏在門前。它必戀慕你，你卻要制伏它」（4:7）。他沒有聽，殺了弟弟。被問時他說「我豈是看守我兄弟的嗎？」（4:9）。即使這樣，神仍給他一個保護的記號（4:15）：神連殺人者也不放棄。",
      en: "Cain and Abel each bring an offering; God respects Abel’s but not Cain’s (4:4–5). The text does not say why; Hebrews 11:4 says Abel acted by faith. Cain’s response is anger, and God speaks one of the clearest lines in the whole Bible: “If you don’t do well, sin crouches at the door. Its desire is for you, but you are to rule over it” (4:7). He does not listen and kills his brother. Asked, he says, “Am I my brother’s keeper?” (4:9). Even so God gives him a protective sign (4:15): God does not give up even on the murderer."
    },
    quote: { ref: "4:7",
      zh: "你若行得不好，罪就伏在門前。它必戀慕你，你卻要制伏它",
      en: "If you don’t do well, sin crouches at the door. Its desire is for you, but you are to rule over it" },
    keyVerses: ["4:1", "4:3", "4:5", "4:6", "4:7", "4:8", "4:9", "4:10", "4:13", "4:15", "4:16"],
    intro: {
      zh: "「你若行得好，豈不蒙悅納？你若行得不好，罪就伏在門前。」（4:7）4:7 的希伯來文難譯，各譯本略有不同。為甚麼神看中亞伯的供物，經文沒有說（是供物的種類、或獻的態度，各讀法不同）。「該隱的記號」（4:15）是保護的記號，不是咒詛，歷史上它常被誤用。該隱的妻子是誰，經文沒有說明。",
      en: "“If you do well, won’t it be lifted up? If you don’t do well, sin crouches at the door” (4:7). The Hebrew of 4:7 is hard and translations differ slightly. Why God respected Abel’s offering the text does not say (the kind of offering or the attitude, read differently). “The mark of Cain” (4:15) is a protective sign, not a curse, and has often been misused in history. Who Cain’s wife was the text does not say."
    },
    tip: {
      zh: "4:7 的希伯來文難譯；為甚麼神看中亞伯的供物，經文沒有說；「該隱的記號」是保護的記號，不是咒詛，歷史上常被誤用。",
      en: "The Hebrew of 4:7 is hard; why God respected Abel’s offering the text does not say; “the mark of Cain” is a protective sign, not a curse, and has often been misused."
    },
    related: ["abel", "adam", "eve", "noah"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "abel", book: "genesis", no: 6, kind: "person", type: "faith", rarity: 3,
    zh: "亞伯", en: "Abel",
    tag: { zh: "你兄弟的血有聲音從地裡向我哀告", en: "Your Brother’s Blood Cries to Me from the Ground" },
    role: { zh: "第一個被殺的義人（4:2-10）", en: "The first righteous man killed (4:2–10)" },
    ch: [4],
    passages: ["4:2-10"],
    moves: [
      { zh: "頭生的和脂油", en: "The Firstborn and the Fat", ref: "4:4",
        dzh: "亞伯也將他羊群中頭生的和羊的脂油獻上。耶和華看中了亞伯和他的供物。",
        den: "Abel also brought some of the firstborn of his flock and of its fat. Yahweh respected Abel and his offering," },
      { zh: "被兄弟殺害", en: "Killed by His Brother", ref: "4:8",
        dzh: "該隱起來打他兄弟亞伯，把他殺了。",
        den: "Cain rose up against Abel, his brother, and killed him." }
    ],
    traits: [
      { k: "strength", zh: "獻上最好的：頭生的與脂油（4:4）", en: "Offered the best: the firstborn and the fat (4:4)" },
      { k: "weakness", zh: "被殺時，他沒有留下一句話", en: "When he is killed, no word of his is recorded" }
    ],
    lesson: {
      zh: "亞伯的名字（hebel）的意思是「氣息、短暫」。他是牧羊人，把「頭生的和羊的脂油」獻給神（4:4），神看中了他。他在經文裡沒有說一句話，卻有一個聲音留了下來：「你兄弟的血有聲音從地裡向我哀告」（4:10）。這是聖經第一次說，被害者的血會向神呼求。新約說亞伯「雖然死了，卻藉著這信，仍舊說話」（希伯來書 11:4），並且耶穌的血「比亞伯的血更美」（希伯來書 12:24）。",
      en: "Abel’s name (hebel) means “breath, vapor.” A shepherd, he brings “the firstborn of his flock and of its fat” (4:4), and God respects him. He speaks not a word in the text, yet a voice remains: “The voice of your brother’s blood cries to me from the ground” (4:10). It is the first time the Bible says a victim’s blood cries out to God. The New Testament says Abel “being dead, still speaks” by faith (Hebrews 11:4), and Jesus’s blood “speaks better than Abel’s” (Hebrews 12:24)."
    },
    quote: { ref: "4:10",
      zh: "你兄弟的血有聲音從地裡向我哀告",
      en: "The voice of your brother’s blood cries to me from the ground" },
    keyVerses: ["4:2", "4:4", "4:8", "4:9", "4:10", "4:11"],
    intro: {
      zh: "「耶和華說：你做了甚麼事呢？你兄弟的血有聲音從地裡向我哀告。」（4:10）亞伯的名字（hebel）在傳道書中被譯為「虛空」。為甚麼他的供物被悅納，經文沒有說，新約（希伯來書 11:4；約翰一書 3:12）說他是義人，出於信。亞伯沒有後裔，神賜下塞特代替他（4:25）。",
      en: "“Yahweh said, ‘What have you done? The voice of your brother’s blood cries to me from the ground’” (4:10). Abel’s name (hebel) is the word translated “vanity” in Ecclesiastes. Why his offering was accepted the text does not say; the New Testament (Hebrews 11:4; 1 John 3:12) calls him righteous and acting by faith. Abel had no offspring; God gives Seth in his place (4:25)."
    },
    tip: {
      zh: "亞伯的名字（hebel）在傳道書中被譯為「虛空」；為甚麼他的供物被悅納，經文沒有說，新約說他是義人，出於信。",
      en: "Abel’s name (hebel) is the word translated “vanity” in Ecclesiastes; why his offering was accepted the text does not say, and the New Testament calls him righteous, acting by faith."
    },
    related: ["cain", "adam", "eve", "enoch"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "enoch", book: "genesis", no: 7, kind: "person", type: "faith", rarity: 3,
    zh: "與神同行的以諾", en: "Enoch Who Walked with God",
    tag: { zh: "神將他取去，他就不在世了", en: "He Was Not Found, for God Took Him" },
    role: { zh: "不經過死亡的人（5:21-24）", en: "The man who did not see death (5:21–24)" },
    ch: [5],
    passages: ["5:18-24"],
    moves: [
      { zh: "與神同行三百年", en: "Walked with God Three Hundred Years", ref: "5:22",
        dzh: "以諾生瑪土撒拉之後，與神同行三百年，並且生兒養女。",
        den: "After Methuselah’s birth, Enoch walked with God for three hundred years, and became the father of more sons and daughters." },
      { zh: "神將他取去", en: "God Took Him", ref: "5:24",
        dzh: "以諾與神同行，神將他取去，他就不在世了。",
        den: "Enoch walked with God, and he was not found, for God took him." }
    ],
    traits: [
      { k: "strength", zh: "「與神同行」，在一連串「他死了」的族譜中是唯一的例外（5:24）", en: "“Walked with God,” the one exception in a genealogy of “and he died” (5:24)" },
      { k: "weakness", zh: "我們對他所知極少：只有幾句話", en: "We know very little about him: only a few lines" }
    ],
    lesson: {
      zh: "創世記 5 章的族譜重複著一個句式：「他生了……活了……他死了」。只有以諾不同：「以諾與神同行，神將他取去，他就不在世了」（5:24）。他活了 365 歲，在這個族譜裡是最短的，卻是唯一「與神同行」的。「與神同行」是一幅關係的圖畫：同行，就是每日有神的同在。希伯來書 11:5 說，以諾是「因著信」被接去，「不至於見死」；他「得了神喜悅他的明證」。",
      en: "The genealogy of Genesis 5 repeats a pattern: “he lived … and he died.” Only Enoch differs: “Enoch walked with God, and he was not found, for God took him” (5:24). He lived 365 years, the shortest in this list, yet the only one who “walked with God.” “Walking with God” is a picture of relationship: daily company with God. Hebrews 11:5 says Enoch was taken “by faith” so that he “would not see death,” having “had testimony that he had been well pleasing to God.”"
    },
    quote: { ref: "5:24",
      zh: "以諾與神同行，神將他取去，他就不在世了",
      en: "Enoch walked with God, and he was not found, for God took him" },
    keyVerses: ["5:21", "5:22", "5:23", "5:24"],
    intro: {
      zh: "「以諾與神同行，神將他取去，他就不在世了。」（5:24）以諾被「取去」是升天、被接走，或是死亡的委婉說法，各讀法不同；希伯來書 11:5 讀為不經過死亡。猶大書 14-15 引用「亞當的七世孫以諾」的預言，來自不在正典的《以諾一書》；創世記中沒有這些話。",
      en: "“Enoch walked with God, and he was not found, for God took him” (5:24). Whether Enoch’s being “taken” means ascension, translation or a euphemism for death is read differently; Hebrews 11:5 reads it as not seeing death. Jude 14–15 quotes “Enoch, the seventh from Adam” from 1 Enoch, which is outside the canon; Genesis has none of those words."
    },
    tip: {
      zh: "以諾被「取去」是升天或死亡的委婉說法，各讀法不同；猶大書引用的以諾預言來自《以諾一書》，不在創世記中。",
      en: "Enoch’s being “taken” as ascension or a euphemism for death is read differently; the prophecy Jude quotes comes from 1 Enoch, not Genesis."
    },
    related: ["noah", "abel", "adam", "god_the_creator"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "noah", book: "genesis", no: 8, kind: "person", type: "faith", rarity: 5,
    zh: "挪亞", en: "Noah",
    tag: { zh: "凡神所吩咐的，他都照樣行了", en: "He Did All That God Commanded Him" },
    role: { zh: "方舟與洪水（6:8–9:17）", en: "The ark and the flood (6:8–9:17)" },
    ch: [6, 7, 8, 9],
    passages: ["6:8-22", "7:1-24", "8:1-22", "9:1-17"],
    moves: [
      { zh: "照樣行了", en: "Thus Noah Did", ref: "6:22",
        dzh: "挪亞就這樣行。凡神所吩咐的，他都照樣行了。",
        den: "Thus Noah did. He did all that God commanded him." },
      { zh: "彩虹為記", en: "The Rainbow as a Sign", ref: "9:13",
        dzh: "我把虹放在雲彩中，這就可作我與地立約的記號了。",
        den: "I set my rainbow in the cloud, and it will be a sign of a covenant between me and the earth." }
    ],
    traits: [
      { k: "strength", zh: "「義人，在當時的世代是個完全人」，與神同行（6:9）", en: "“A righteous man, blameless among the people of his time,” who walked with God (6:9)" },
      { k: "weakness", zh: "洪水後，他喝醉了，家中發生難堪的事（9:20-23）", en: "After the flood he gets drunk and a shameful event follows (9:20–23)" }
    ],
    lesson: {
      zh: "當世界被「強暴」與敗壞充滿時，神說要毀滅，但「惟有挪亞在耶和華眼前蒙恩」（6:8）。他照神的吩咐造方舟，「凡神所吩咐的，他都照樣行了」（6:22）。洪水之後，「神記念挪亞」（8:1）；他獻祭，神說不再因人的緣故咒詛地（8:21），並立約，以彩虹為記號（9:12-17）。整個故事不只是審判，也是新的開始：神保存了生命，並且「記念」（8:1）。",
      en: "When the world is full of violence and corruption, God says he will destroy it, yet “Noah found favor in Yahweh’s eyes” (6:8). He builds the ark as told: “He did all that God commanded him” (6:22). After the flood, “God remembered Noah” (8:1); he offers a sacrifice, God says he will never again curse the ground on man’s account (8:21), and makes a covenant with the rainbow as its sign (9:12–17). The story is not only judgment but a new beginning: God preserves life and “remembers” (8:1)."
    },
    quote: { ref: "6:9",
      zh: "挪亞是個義人，在當時的世代是個完全人。挪亞與神同行",
      en: "Noah was a righteous man, blameless among the people of his time. Noah walked with God" },
    keyVerses: ["6:5", "6:6", "6:8", "6:9", "6:13", "6:14", "6:22", "7:1", "7:16", "8:1", "8:20", "8:21", "9:1", "9:13"],
    intro: {
      zh: "「挪亞是個義人，在當時的世代是個完全人。挪亞與神同行。」（6:9）洪水是全球性的，或是區域性（人類居住的世界）的大洪水，各傳統有不同看法；古代近東也有類似的洪水故事（如《吉爾伽美什史詩》）。9:25-27「迦南當受咒詛」這一段，歷史上曾被錯誤地用來為種族歧視與奴隸制度辯護，經文本身說的是迦南，而不是任何種族。",
      en: "“Noah was a righteous man, blameless among the people of his time. Noah walked with God” (6:9). Whether the flood was global or a vast regional one (the world known to humanity) traditions see differently; the ancient Near East also has flood stories (such as the Epic of Gilgamesh). The passage 9:25–27 (“Canaan is cursed”) has been wrongly used in history to defend racism and slavery; the text speaks of Canaan, not of any race."
    },
    tip: {
      zh: "洪水是全球性的或區域性的，各傳統有不同看法；9:25-27 的「迦南當受咒詛」歷史上曾被錯誤地用來為種族歧視與奴隸制度辯護，經文說的是迦南，不是任何種族。",
      en: "Whether the flood was global or regional traditions see differently; 9:25–27 (“Canaan is cursed”) was wrongly used to defend racism and slavery, though the text speaks of Canaan, not of any race."
    },
    related: ["enoch", "tower_of_babel", "abraham", "god_the_creator"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "tower_of_babel", book: "genesis", no: 9, kind: "other", type: "scheme", rarity: 3,
    zh: "巴別塔", en: "The Tower of Babel",
    tag: { zh: "為要傳揚我們的名", en: "Let’s Make a Name for Ourselves" },
    role: { zh: "人的驕傲與語言的分散（11:1-9）", en: "Human pride and the scattering of languages (11:1–9)" },
    ch: [11],
    passages: ["11:1-9"],
    moves: [
      { zh: "建一座塔，傳揚我們的名", en: "A Tower, a Name for Ourselves", ref: "11:4",
        dzh: "我們要建造一座城和一座塔，塔頂通天，為要傳揚我們的名。",
        den: "let’s build ourselves a city, and a tower whose top reaches to the sky, and let’s make a name for ourselves" },
      { zh: "分散在全地上", en: "Scattered over the Earth", ref: "11:8",
        dzh: "於是耶和華使他們從那裡分散在全地上；他們就停工，不造那城了。",
        den: "So Yahweh scattered them abroad from there on the surface of all the earth. They stopped building the city." }
    ],
    traits: [
      { k: "strength", zh: "人類同心合意，技術與團結都很強（11:1-4）", en: "Humanity united, with strong technology and unity (11:1–4)" },
      { k: "weakness", zh: "目標是「傳揚我們的名」，而不是榮耀神（11:4）", en: "The aim is “a name for ourselves,” not God’s glory (11:4)" }
    ],
    lesson: {
      zh: "全地的人說一樣的話，往東遷移，在示拿地建城造塔。他們的目的有兩個：「為要傳揚我們的名，免得我們分散在全地上」（11:4）。這與神在洪水之後的吩咐——「要生養眾多，遍滿了地」（9:1）——相反。神「降臨」要看那城與塔（11:5）：從天上看，那座「塔頂通天」的塔，需要降下來才看得見。結果是語言被變亂，人分散。新約五旬節的記載（使徒行傳 2 章），常被讀為這個分散的反轉。",
      en: "The whole earth has one language; moving east they build a city and tower in Shinar. Their aims are two: “to make a name for ourselves, lest we be scattered abroad on the surface of the whole earth” (11:4), against God’s command after the flood to “fill the earth” (9:1). Yahweh “came down” to see the city and tower (11:5): the tower “whose top reaches to the sky” still needs him to come down to see it. Language is confused and people scatter. The New Testament’s Pentecost (Acts 2) is often read as a reversal of this scattering."
    },
    quote: { ref: "11:4",
      zh: "來吧！我們要建造一座城和一座塔，塔頂通天，為要傳揚我們的名",
      en: "let’s build ourselves a city, and a tower whose top reaches to the sky, and let’s make a name for ourselves" },
    keyVerses: ["11:1", "11:2", "11:3", "11:4", "11:5", "11:6", "11:7", "11:8", "11:9"],
    intro: {
      zh: "「因為耶和華在那裡變亂天下人的言語，使眾人分散在全地上，所以那城名叫巴別。」（11:9）「巴別」（Babel）與「變亂」（balal）音近，也是「巴比倫」的希伯來名字。這座塔常被連到美索不達米亞的「塔廟」（ziggurat）。問題的所在是驕傲、自立，或是拒絕分散去遍滿全地，各讀法不同；語言的分化是懲罰，或是恩慈的限制，也有不同看法。",
      en: "“Therefore its name was called Babel, because there Yahweh confused the language of all the earth. From there, Yahweh scattered them abroad” (11:9). “Babel” sounds like “confused” (balal) and is the Hebrew name of Babylon. The tower is often linked with Mesopotamian ziggurats. Whether the problem is pride, self-reliance, or refusing to scatter and fill the earth is read differently; whether the division of languages is punishment or a merciful limit is also read differently."
    },
    tip: {
      zh: "「巴別」與「變亂」音近，也是「巴比倫」的希伯來名字；問題的所在是驕傲、自立，或拒絕遍滿全地，各讀法不同。",
      en: "“Babel” sounds like “confused” and is the Hebrew name of Babylon; whether the problem is pride, self-reliance or refusing to fill the earth is read differently."
    },
    related: ["noah", "abraham", "god_the_creator", "cain"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "abraham", book: "genesis", no: 10, kind: "person", type: "faith", rarity: 6,
    zh: "亞伯拉罕", en: "Abraham",
    tag: { zh: "亞伯蘭信耶和華，耶和華就以此為他的義", en: "He Believed in Yahweh, Who Credited It to Him for Righteousness" },
    role: { zh: "信心之父，萬國之祝福的起點（11:27–25:11）", en: "Father of faith, the start of the blessing for all nations (11:27–25:11)" },
    ch: [12, 15, 17, 22],
    passages: ["12:1-9", "15:1-21", "17:1-27", "22:1-19"],
    moves: [
      { zh: "你要離開本地", en: "Leave Your Country", ref: "12:1-2",
        dzh: "你要離開本地、本族、父家，往我所要指示你的地去。我必叫你成為大國。",
        den: "Leave your country, and your relatives, and your father’s house, and go to the land that I will show you. I will make of you a great nation." },
      { zh: "數算眾星", en: "Count the Stars", ref: "15:5",
        dzh: "你向天觀看，數算眾星，能數得過來嗎？你的後裔將要如此。",
        den: "Look now toward the sky, and count the stars, if you are able to count them. … So will your offspring be." }
    ],
    traits: [
      { k: "strength", zh: "「他信耶和華」，神就算他為義（15:6）", en: "“He believed in Yahweh,” who counted it to him as righteousness (15:6)" },
      { k: "weakness", zh: "兩次說妻子是妹妹，以求自保；用夏甲生子（12:10-20；16章）", en: "Twice calls his wife his sister to protect himself; has a child through Hagar (12:10–20; ch. 16)" }
    ],
    lesson: {
      zh: "神對亞伯蘭說：「你要離開本地、本族、父家，往我所要指示你的地去」，並應許：「地上的萬族都要因你得福」（12:1-3）。他七十五歲出發，沒有地圖，只有一個應許。他不完美：為了自保，他兩次把妻子說成妹妹；他與夏甲生了以實瑪利，是人手的辦法。但在 15:6，經文用一句話概括他的生命：「亞伯蘭信耶和華，耶和華就以此為他的義」。保羅在羅馬書 4 與加拉太書 3 說，這就是因信稱義的起點。",
      en: "God says to Abram, “Leave your country, and your relatives, and your father’s house, and go to the land that I will show you,” and promises, “All the families of the earth will be blessed through you” (12:1–3). He sets out at seventy-five with no map, only a promise. He is not perfect: to protect himself he twice calls his wife his sister; with Hagar he fathers Ishmael, a human solution. But in 15:6 the text sums up his life in one line: “He believed in Yahweh, who credited it to him for righteousness.” Paul (Romans 4; Galatians 3) reads this as the start of justification by faith."
    },
    quote: { ref: "15:6",
      zh: "亞伯蘭信耶和華，耶和華就以此為他的義",
      en: "He believed in Yahweh, who credited it to him for righteousness" },
    keyVerses: ["12:1", "12:2", "12:3", "12:7", "15:1", "15:5", "15:6", "15:18", "17:1", "17:5", "17:7", "18:19", "22:12", "22:18"],
    intro: {
      zh: "「耶和華對亞伯蘭說：你要離開本地、本族、父家，往我所要指示你的地去。」（12:1）亞伯拉罕在猶太教、基督教與伊斯蘭教都受尊敬。他從「迦勒底的吾珥」出來（11:31；15:7）；吾珥的位置與年代有不同看法。他的故事（約主前二千年前後）與聖經事件的確切年代，學者也有不同的估算。名字「亞伯蘭」（崇高的父）改為「亞伯拉罕」（多國的父）在 17:5。",
      en: "“Now Yahweh said to Abram, ‘Leave your country, and your relatives, and your father’s house, and go to the land that I will show you’” (12:1). Abraham is honored in Judaism, Christianity and Islam. He came from “Ur of the Chaldees” (11:31; 15:7); Ur’s location and date are read differently, as is the precise dating of his story (around 2000 BC). His name “Abram” (exalted father) became “Abraham” (father of a multitude) at 17:5."
    },
    tip: {
      zh: "吾珥的位置與年代，以及亞伯拉罕故事的確切年代，有不同的估算；名字「亞伯蘭」改為「亞伯拉罕」在 17:5；他在猶太教、基督教與伊斯蘭教都受尊敬。",
      en: "Ur’s location and the precise dating of Abraham’s story are estimated differently; the name change from Abram to Abraham is at 17:5; he is honored in Judaism, Christianity and Islam."
    },
    related: ["sarah", "binding_of_isaac", "melchizedek_of_salem", "lot"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "sarah", book: "genesis", no: 11, kind: "person", type: "faith", rarity: 4,
    zh: "撒拉", en: "Sarah",
    tag: { zh: "神使我喜笑", en: "God Has Made Me Laugh" },
    role: { zh: "笑的母親（11:29-31；17:15-19；18:9-15；21:1-7）", en: "The mother who laughed (11:29–31; 17:15–19; 18:9–15; 21:1–7)" },
    ch: [11, 12, 16, 17, 18, 21, 23],
    passages: ["11:29-31", "12:10-20", "16:1-6", "17:15-19", "18:9-15", "21:1-13", "23:1-20"],
    moves: [
      { zh: "撒拉暗笑", en: "Sarah Laughed Within Herself", ref: "18:12",
        dzh: "撒拉心裡暗笑，說：我既已衰敗，我主也老邁，豈能有這喜事呢？",
        den: "Sarah laughed within herself, saying, “After I have grown old will I have pleasure, my lord being old also?”" },
      { zh: "耶和華豈有難成的事嗎？", en: "Is Anything Too Hard for Yahweh?", ref: "18:14",
        dzh: "耶和華豈有難成的事嗎？到了日期，明年這時候，我必回到你這裡，撒拉必生一個兒子。",
        den: "Is anything too hard for Yahweh? At the set time I will return to you, when the season comes round, and Sarah will have a son." }
    ],
    traits: [
      { k: "strength", zh: "九十歲生子，成為「列國之母」（17:16）", en: "At ninety she bears a son and becomes “a mother of nations” (17:16)" },
      { k: "weakness", zh: "不信而暗笑；苛待夏甲（16:6；18:12）", en: "Laughs in unbelief; treats Hagar harshly (16:6; 18:12)" }
    ],
    lesson: {
      zh: "撒拉的故事一開始是一句沉重的話：「撒萊不生育，沒有孩子」（11:30）。她用了人的辦法，把使女夏甲給亞伯蘭，結果引起嫉妒與傷害（16 章）。後來三位訪客說明年她必生一個兒子，她在帳棚裡暗笑；神問：「撒拉為甚麼暗笑？」並說：「耶和華豈有難成的事嗎？」（18:12-14）。以撒出生時，她說：「神使我喜笑，凡聽見的必與我一同喜笑」（21:6）。「以撒」的名字，就是「他笑了」。",
      en: "Sarah’s story begins with a heavy line: “Sarai was barren; she had no child” (11:30). She uses a human solution, giving her servant Hagar to Abram, and the result is jealousy and hurt (ch. 16). Later three visitors say she will have a son next year; she laughs in the tent, and Yahweh asks, “Why did Sarah laugh?” and says, “Is anything too hard for Yahweh?” (18:12–14). When Isaac is born she says, “God has made me laugh. Everyone who hears will laugh with me” (21:6). “Isaac” means “he laughs.”"
    },
    quote: { ref: "21:6",
      zh: "神使我喜笑，凡聽見的必與我一同喜笑",
      en: "God has made me laugh. Everyone who hears will laugh with me" },
    keyVerses: ["11:30", "12:11", "16:1", "16:6", "17:15", "17:16", "18:12", "18:14", "21:2", "21:6", "23:2"],
    intro: {
      zh: "「撒拉說：神使我喜笑，凡聽見的必與我一同喜笑。」（21:6）撒拉原名「撒萊」，改為「撒拉」（公主，17:15）。12:10-20（也見 20 章）的「妻子說是妹妹」的故事，以及她對夏甲的對待（16 章、21 章），是難讀的經文：經文如實記下，並沒有稱讚。新約以她為信心的榜樣（希伯來書 11:11；彼得前書 3:6），也在加拉太書 4 章用夏甲與撒拉作比喻。",
      en: "“Sarah said, ‘God has made me laugh. Everyone who hears will laugh with me’” (21:6). Her name was “Sarai,” changed to “Sarah” (princess, 17:15). The “wife as sister” story of 12:10–20 (also ch. 20) and her treatment of Hagar (chs. 16, 21) are hard texts: the Bible records them as they are and does not praise them. The New Testament holds her up as an example of faith (Hebrews 11:11; 1 Peter 3:6) and uses Hagar and Sarah as an allegory in Galatians 4."
    },
    tip: {
      zh: "「妻子說是妹妹」的故事與她對夏甲的對待是難讀的經文，經文如實記下，並沒有稱讚；新約以她為信心的榜樣，也在加拉太書 4 章用夏甲與撒拉作比喻。",
      en: "The “wife as sister” story and her treatment of Hagar are hard texts the Bible records without praise; the New Testament holds her up as an example of faith and uses Hagar and Sarah as an allegory in Galatians 4."
    },
    related: ["abraham", "hagar", "isaac", "binding_of_isaac"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "lot", book: "genesis", no: 12, kind: "person", type: "scheme", rarity: 3,
    zh: "羅得", en: "Lot",
    tag: { zh: "羅得選擇約旦河的全平原", en: "Lot Chose the Plain of the Jordan" },
    role: { zh: "選了好地，卻住進所多瑪（13:5-13；19:1-29）", en: "He chose the good land and moved into Sodom (13:5–13; 19:1–29)" },
    ch: [11, 13, 14, 19],
    passages: ["11:27-31", "13:5-13", "14:11-16", "19:1-29"],
    moves: [
      { zh: "選擇全平原", en: "Chose the Whole Plain", ref: "13:11",
        dzh: "於是羅得選擇約旦河的全平原，往東遷移；他們就彼此分離了。",
        den: "So Lot chose the Plain of the Jordan for himself. Lot traveled east, and they separated themselves the one from the other." },
      { zh: "二人拉著他的手", en: "They Took Him by the Hand", ref: "19:16",
        dzh: "二人因為耶和華憐恤羅得，就拉著他的手和他妻子的手，並他兩個女兒的手，把他們領出來。",
        den: "the men grabbed his hand, his wife’s hand, and his two daughters’ hands, Yahweh being merciful to him" }
    ],
    traits: [
      { k: "strength", zh: "款待陌生人，神憐恤他（19:1-3、16）", en: "Hosts strangers, and God has mercy on him (19:1–3, 16)" },
      { k: "weakness", zh: "按眼目所見選擇，漸漸挪移帳棚，直到所多瑪（13:10-12）", en: "Chooses by sight, gradually moves his tent as far as Sodom (13:10–12)" }
    ],
    lesson: {
      zh: "羅得是亞伯蘭的姪兒。兩家財產太多，必須分開，亞伯蘭讓羅得先選。羅得「舉目」，看見約旦河的全平原「都是滋潤的……像耶和華的園子」（13:10），就選了它，並且「漸漸挪移帳棚，直到所多瑪」（13:12）；而那裡的人「在耶和華面前罪大惡極」（13:13）。這是漸進的過程：先是看，再是選，再是靠近，最後是住在其中。城毀滅時，是天使拉著他的手領出來，「因為耶和華憐恤羅得」（19:16）。他的妻子回頭一看，變成了鹽柱（19:26）。",
      en: "Lot is Abram’s nephew. Their possessions are too many and they must part; Abram lets Lot choose first. Lot “lifted up his eyes” and saw the whole Jordan plain, “well-watered everywhere … like the garden of Yahweh” (13:10), chose it, and “moved his tent as far as Sodom” (13:12), where the men “were exceedingly wicked and sinners against Yahweh” (13:13). It is a gradual process: first looking, then choosing, drawing near, finally living there. When the city is destroyed the angels take his hand and lead him out, “Yahweh being merciful to him” (19:16). His wife looks back and becomes a pillar of salt (19:26)."
    },
    quote: { ref: "13:11",
      zh: "羅得選擇約旦河的全平原，往東遷移",
      en: "Lot chose the Plain of the Jordan for himself" },
    keyVerses: ["13:5", "13:8", "13:10", "13:11", "13:12", "13:13", "14:12", "19:1", "19:15", "19:16", "19:17", "19:26"],
    intro: {
      zh: "「羅得舉目看見約旦河的全平原，直到瑣珥，都是滋潤的。」（13:10）彼得後書 2:7-8 稱羅得為「義人」，與 19 章中他的軟弱並置，是一個難題。19:30-38 記載他與女兒的事，是摩押人與亞捫人的起源，是難讀的經文。所多瑪的罪，聖經的其他地方（以西結書 16:49；猶大書 7）有不同的強調，不只是一件事。",
      en: "“Lot lifted up his eyes, and saw all the plain of the Jordan, that it was well-watered everywhere” (13:10). 2 Peter 2:7–8 calls Lot “righteous,” a puzzle beside his weakness in ch. 19. 19:30–38, about him and his daughters, gives the origin of Moab and Ammon and is a hard text. Sodom’s sin is described with different emphases elsewhere in the Bible (Ezekiel 16:49; Jude 7), not a single thing."
    },
    tip: {
      zh: "彼得後書 2:7-8 稱羅得為「義人」，與 19 章中他的軟弱並置；所多瑪的罪，聖經的其他地方（以西結書 16:49；猶大書 7）有不同的強調。",
      en: "2 Peter 2:7–8 calls Lot “righteous,” beside his weakness in ch. 19; Sodom’s sin is described with different emphases elsewhere in the Bible (Ezekiel 16:49; Jude 7)."
    },
    related: ["abraham", "melchizedek_of_salem", "sarah", "binding_of_isaac"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "melchizedek_of_salem", book: "genesis", no: 13, kind: "person", type: "heaven", rarity: 4,
    zh: "撒冷王麥基洗德", en: "Melchizedek, King of Salem",
    tag: { zh: "他是至高神的祭司", en: "Priest of God Most High" },
    role: { zh: "帶著餅和酒出來迎接（14:17-20）", en: "He met Abram with bread and wine (14:17–20)" },
    ch: [14],
    passages: ["14:17-20"],
    moves: [
      { zh: "帶著餅和酒", en: "He Brought Bread and Wine", ref: "14:18",
        dzh: "又有撒冷王麥基洗德帶著餅和酒出來迎接；他是至高神的祭司。",
        den: "Melchizedek king of Salem brought out bread and wine: and he was priest of God Most High." },
      { zh: "天地的主賜福", en: "Blessed Be Abram by God Most High", ref: "14:19",
        dzh: "他為亞伯蘭祝福，說：願天地的主、至高的神賜福與亞伯蘭！",
        den: "Blessed be Abram of God Most High, possessor of heaven and earth" }
    ],
    traits: [
      { k: "strength", zh: "同時是王與祭司，在摩西的律法之前（14:18）", en: "King and priest at once, before Moses’ law (14:18)" },
      { k: "identity", zh: "「撒冷王」，「義王」（希伯來書 7:2）", en: "“King of Salem,” “king of righteousness” (Hebrews 7:2)" }
    ],
    lesson: {
      zh: "亞伯蘭打敗了眾王，救回羅得，回來的路上，有一個人出來迎接：撒冷王麥基洗德，「帶著餅和酒」，他是「至高神的祭司」（14:18）。他為亞伯蘭祝福，並稱頌神；亞伯蘭「把所得的拿出十分之一來，給麥基洗德」（14:20）。這個人在聖經裡只出現兩三次（創世記 14；詩篇 110:4；希伯來書 7），卻被認為極其重要：他是在亞伯拉罕之外，也敬拜至高神的人，並且是王和祭司的預表。",
      en: "Abram has defeated the kings and rescued Lot. On the way back someone comes out to meet him: Melchizedek, king of Salem, “brought out bread and wine: and he was priest of God Most High” (14:18). He blesses Abram and praises God; Abram “gave him a tenth of all” (14:20). This man appears only a few times in Scripture (Genesis 14; Psalm 110:4; Hebrews 7), yet is considered highly important: a worshiper of God Most High outside Abraham’s line, and a type of king and priest together."
    },
    quote: { ref: "14:18",
      zh: "撒冷王麥基洗德帶著餅和酒出來迎接；他是至高神的祭司",
      en: "Melchizedek king of Salem brought out bread and wine: and he was priest of God Most High" },
    keyVerses: ["14:17", "14:18", "14:19", "14:20"],
    intro: {
      zh: "「撒冷王麥基洗德帶著餅和酒出來迎接；他是至高神的祭司。」（14:18）麥基洗德是誰，有不同看法：一位迦南的王（也許是耶路撒冷的前身）、閃（挪亞的兒子），或基督的顯現（Christophany）。詩篇 110:4 說彌賽亞是「照著麥基洗德的等次」作祭司，希伯來書 7 章據此說明耶穌是更大的祭司。「餅和酒」是否預表聖餐，是基督教傳統中常見但也有不同看法的讀法。",
      en: "“Melchizedek king of Salem brought out bread and wine: and he was priest of God Most High” (14:18). Who Melchizedek was is read differently: a Canaanite king (perhaps of what became Jerusalem), Shem (Noah’s son), or an appearance of Christ (Christophany). Psalm 110:4 says the Messiah is a priest “after the order of Melchizedek,” and Hebrews 7 builds on this to show Jesus as a greater priest. Whether the “bread and wine” foreshadow the Lord’s Supper is a common but differently held reading in Christian tradition."
    },
    tip: {
      zh: "麥基洗德是迦南的王、閃，或基督的顯現，有不同看法；詩篇 110:4 與希伯來書 7 章據此說明耶穌是更大的祭司；「餅和酒」是否預表聖餐，有不同看法。",
      en: "Melchizedek as a Canaanite king, Shem or a Christophany is read differently; Psalm 110:4 and Hebrews 7 build on him to show Jesus as a greater priest; whether the bread and wine foreshadow the Lord’s Supper is differently held."
    },
    related: ["abraham", "lot", "binding_of_isaac", "isaac"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "hagar", book: "genesis", no: 14, kind: "person", type: "love", rarity: 4,
    zh: "夏甲", en: "Hagar",
    tag: { zh: "你是看顧人的神", en: "You Are a God Who Sees" },
    role: { zh: "被神看見的埃及使女（16:1-16；21:8-21）", en: "The Egyptian servant whom God sees (16:1–16; 21:8–21)" },
    ch: [16, 21],
    passages: ["16:1-16", "21:8-21"],
    moves: [
      { zh: "你從哪裡來？要往哪裡去？", en: "Where Did You Come From? Where Are You Going?", ref: "16:8",
        dzh: "撒萊的使女夏甲，你從哪裡來？要往哪裡去？",
        den: "Hagar, Sarai’s servant, where did you come from? Where are you going?" },
      { zh: "神使她的眼睛明亮", en: "God Opened Her Eyes", ref: "21:19",
        dzh: "神使夏甲的眼睛明亮，她就看見一口水井，便去將皮袋盛滿了水，給童子喝。",
        den: "God opened her eyes, and she saw a well of water. She went, filled the bottle with water, and gave the boy drink." }
    ],
    traits: [
      { k: "strength", zh: "聖經中第一個給神起名字的人：「看顧人的神」（16:13）", en: "The only person in the Bible to give God a name: “a God who sees” (16:13)" },
      { k: "weakness", zh: "兩次被趕到曠野，是一個沒有權利的使女", en: "Twice driven into the wilderness, a servant with no rights" }
    ],
    lesson: {
      zh: "夏甲是埃及人，撒萊的使女。撒萊把她給亞伯蘭，她懷孕後，兩個女人之間有了傷害，她逃到曠野（16:1-6）。耶和華的使者在水泉旁找到她，問她：「你從哪裡來？要往哪裡去？」（16:8）。神聽見了她的苦情，並應許她的後裔；她就稱神為「看顧人的神」（16:13）。多年後，她與以實瑪利被趕出，在曠野快渴死時，「神聽見童子的聲音」，並使她的眼睛明亮，看見水井（21:17-19）。在這個以亞伯拉罕為主角的故事裡，神特別看見了被忽略的人。",
      en: "Hagar is an Egyptian, Sarai’s servant. Sarai gives her to Abram; when she conceives there is hurt between the two women and Hagar flees to the wilderness (16:1–6). Yahweh’s angel finds her by a spring and asks, “where did you come from? Where are you going?” (16:8). God has heard her affliction and promises her offspring; she calls him “a God who sees” (16:13). Years later she and Ishmael are sent away and, near death in the wilderness, “God heard the voice of the boy” and opened her eyes to a well (21:17–19). In a story centered on Abraham, God especially sees the overlooked."
    },
    quote: { ref: "16:13",
      zh: "稱那對她說話的耶和華為「看顧人的神」",
      en: "She called the name of Yahweh who spoke to her, “You are a God who sees,”" },
    keyVerses: ["16:1", "16:6", "16:7", "16:8", "16:11", "16:13", "21:10", "21:14", "21:17", "21:19"],
    intro: {
      zh: "「夏甲就稱那對她說話的耶和華為『看顧人的神』。」（16:13）夏甲被撒萊交給亞伯蘭，是古代近東的習俗（代理生育），但經文中它帶來的傷害是明確的。她是一個使女，沒有選擇的權利，這個故事常被受壓迫者重讀。加拉太書 4:21-31 以夏甲與撒拉作比喻；歷史上有人用它來貶低夏甲，也有人讀出神對被壓迫者的看顧。",
      en: "“She called the name of Yahweh who spoke to her, ‘You are a God who sees’” (16:13). Sarai giving Hagar to Abram follows an ancient Near Eastern custom (surrogacy), but the text makes the harm plain. She is a servant with no right to choose, and the story is often reread by the oppressed. Galatians 4:21–31 uses Hagar and Sarah as an allegory; some have used it to belittle Hagar, others read in it God’s care for the oppressed."
    },
    tip: {
      zh: "夏甲被交給亞伯蘭，是古代近東的習俗（代理生育），但經文中它帶來的傷害是明確的；加拉太書 4 章以夏甲與撒拉作比喻，歷史上也有人讀出神對被壓迫者的看顧。",
      en: "Hagar being given to Abram follows an ancient custom (surrogacy), but the text makes the harm plain; Galatians 4 uses Hagar and Sarah as an allegory, and others read in the story God’s care for the oppressed."
    },
    related: ["ishmael", "sarah", "abraham", "isaac"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "ishmael", book: "genesis", no: 15, kind: "person", type: "power", rarity: 3,
    zh: "以實瑪利", en: "Ishmael",
    tag: { zh: "神保佑童子，他就漸長", en: "God Was with the Boy, and He Grew" },
    role: { zh: "「神聽見」的孩子（16:11-12；17:18-23；21:8-21）", en: "The child “God hears” (16:11–12; 17:18–23; 21:8–21)" },
    ch: [16, 17, 21, 25],
    passages: ["16:11-12", "17:18-23", "21:8-21", "25:12-18"],
    moves: [
      { zh: "我必賜福給他", en: "I Will Bless Him", ref: "17:20",
        dzh: "至於以實瑪利，我也應允你：我必賜福給他，使他昌盛，極其繁多。",
        den: "As for Ishmael, I have heard you. Behold, I have blessed him, and will make him fruitful, and will multiply him exceedingly." },
      { zh: "神聽見童子的聲音", en: "God Has Heard the Voice of the Boy", ref: "21:17",
        dzh: "不要害怕，神已經聽見童子的聲音了。",
        den: "Don’t be afraid. For God has heard the voice of the boy where he is." }
    ],
    traits: [
      { k: "strength", zh: "神與他同在；他成了弓箭手，並有十二個族長（17:20；21:20）", en: "God with him; he became an archer and the father of twelve princes (17:20; 21:20)" },
      { k: "weakness", zh: "因家庭的衝突，少年時被趕出家門（21:9-14）", en: "Driven from home as a youth because of family conflict (21:9–14)" }
    ],
    lesson: {
      zh: "以實瑪利的名字意思是「神聽見」（16:11）。他是亞伯拉罕的長子，卻不是應許的兒子；神對亞伯拉罕說：我的約要與以撒立（17:21），然後馬上說：「至於以實瑪利，我也應允你……我必賜福給他」（17:20）。他在曠野快要渴死時，神聽見他的聲音（21:17）；「神保佑童子，他就漸長，住在曠野，成了弓箭手」（21:20）。神的揀選與神的看顧並不衝突：被揀選的另有責任，沒有被揀選的也沒有被遺棄。",
      en: "Ishmael’s name means “God hears” (16:11). He is Abraham’s firstborn but not the son of the promise; God tells Abraham that the covenant will be established with Isaac (17:21), then immediately says, “As for Ishmael, I have heard you … I have blessed him” (17:20). When he is near death of thirst in the wilderness, God hears his voice (21:17); “God was with the boy, and he grew. He lived in the wilderness, and became … an archer” (21:20). God’s choosing and God’s care do not conflict: the chosen have a responsibility, and the not chosen are not abandoned."
    },
    quote: { ref: "21:20",
      zh: "神保佑童子，他就漸長，住在曠野，成了弓箭手",
      en: "God was with the boy, and he grew. He lived in the wilderness, and became, as he grew up, an archer" },
    keyVerses: ["16:11", "16:12", "17:18", "17:20", "17:23", "21:9", "21:17", "21:20", "25:9", "25:12", "25:17"],
    intro: {
      zh: "「神保佑童子，他就漸長，住在曠野，成了弓箭手。」（21:20）16:12「他為人必像野驢」是對他的獨立、不羈的描寫，不一定是貶義。伊斯蘭傳統認為以實瑪利是阿拉伯人的祖先之一，並與亞伯拉罕在麥加建造天房有關（聖經沒有這樣記載）。創世記 25:12-18 記載他的十二個後裔。",
      en: "“God was with the boy, and he grew. He lived in the wilderness, and became, as he grew up, an archer” (21:20). 16:12 (“a wild donkey among men”) describes independence and being unbound, not necessarily derogatory. Islamic tradition holds Ishmael is one of the ancestors of the Arabs and links him with Abraham building the Kaaba in Mecca (the Bible does not record this). Genesis 25:12–18 lists his twelve descendants."
    },
    tip: {
      zh: "16:12「他為人必像野驢」是對他的獨立、不羈的描寫，不一定是貶義；伊斯蘭傳統認為以實瑪利是阿拉伯人的祖先之一，聖經沒有記載他與麥加的關係。",
      en: "“A wild donkey among men” (16:12) describes independence, not necessarily a put-down; Islamic tradition holds Ishmael is an ancestor of the Arabs, and the Bible does not record any link with Mecca."
    },
    related: ["hagar", "abraham", "isaac", "sarah"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "isaac", book: "genesis", no: 16, kind: "person", type: "love", rarity: 4,
    zh: "以撒", en: "Isaac",
    tag: { zh: "以撒自從他母親不在了，這才得了安慰", en: "Isaac Was Comforted After His Mother’s Death" },
    role: { zh: "應許之子（21:1-8；24:62-67；25:19-26；26:1-33）", en: "The son of promise (21:1–8; 24:62–67; 25:19–26; 26:1–33)" },
    ch: [21, 24, 25, 26],
    passages: ["21:1-8", "24:62-67", "25:19-26", "26:1-33"],
    moves: [
      { zh: "在田間默想", en: "Meditating in the Field", ref: "24:63",
        dzh: "天將晚，以撒出來在田間默想，舉目一看，見來了些駱駝。",
        den: "Isaac went out to meditate in the field at the evening. He lifted up his eyes and looked. Behold, there were camels coming." },
      { zh: "耶和華給我們寬闊之地", en: "Yahweh Has Made Room for Us", ref: "26:22",
        dzh: "他說：耶和華現在給我們寬闊之地，我們必在這地昌盛。",
        den: "For now Yahweh has made room for us, and we will be fruitful in the land." }
    ],
    traits: [
      { k: "strength", zh: "挖井、不爭競，寧可離開也不與人鬥爭（26:15-22）", en: "Digs wells and refuses to fight, moving on rather than contending (26:15–22)" },
      { k: "weakness", zh: "學父親，說妻子是妹妹；偏愛以掃（26:7；25:28）", en: "Like his father he calls his wife his sister; favors Esau (26:7; 25:28)" }
    ],
    lesson: {
      zh: "以撒是三位族長中最安靜的一位：他被綁在祭壇上（22 章）、在田間默想、迎接利百加，並愛她（24:63-67），在非利士地挖井，當人爭競，他就離開，再挖一口，直到有一口不被爭競，他說：「耶和華現在給我們寬闊之地」（26:22）。他的軟弱也很真實：他像父親一樣，說利百加是妹妹（26:7）；他偏愛以掃，因為愛吃他的野味（25:28）。他的生命告訴我們：神的應許，是靠著一個平凡人，一代一代傳下去。",
      en: "Isaac is the quietest of the three patriarchs: bound on the altar (ch. 22), meditating in the field, receiving Rebekah and loving her (24:63–67), digging wells in Philistine land and, when people contend, moving on to dig another until one is not contested; he says, “Yahweh has made room for us” (26:22). His weakness is real too: like his father he calls his wife his sister (26:7), and he favors Esau because he loves his wild game (25:28). His life shows that God’s promise passes from generation to generation through ordinary people."
    },
    quote: { ref: "24:67",
      zh: "以撒便領利百加進了他母親撒拉的帳棚，娶了她為妻，並且愛她",
      en: "Isaac brought her into his mother Sarah’s tent, and took Rebekah, and she became his wife. He loved her" },
    keyVerses: ["21:2", "21:3", "21:5", "21:12", "22:2", "24:63", "24:67", "25:21", "25:28", "26:3", "26:22", "26:25"],
    intro: {
      zh: "「以撒自從他母親不在了，這才得了安慰。」（24:67）創世記中，以撒的故事是被他的父親與兒子夾在中間的：他是父親的應許與兒子的故事之間的橋樑。「以撒」的名字意思是「他笑了」（21:6）。26 章的「說妻子是妹妹」的故事與亞伯拉罕的兩個故事（12、20 章）平行，學者有不同的解釋（是否是同一個故事的不同版本）。",
      en: "“Isaac was comforted after his mother’s death” (24:67). In Genesis Isaac’s story is sandwiched between his father’s and his son’s: he is a bridge between his father’s promise and his sons’ story. “Isaac” means “he laughs” (21:6). The “wife as sister” story of ch. 26 parallels Abraham’s two (chs. 12, 20), and scholars explain it differently (whether versions of one story or separate events)."
    },
    tip: {
      zh: "「以撒」的名字意思是「他笑了」；26 章的「說妻子是妹妹」的故事與亞伯拉罕的兩個故事（12、20 章）平行，學者有不同的解釋。",
      en: "“Isaac” means “he laughs”; the “wife as sister” story of ch. 26 parallels Abraham’s two (chs. 12, 20), and scholars explain it differently."
    },
    related: ["binding_of_isaac", "rebekah", "abraham", "esau"]
  }

);

window.CARDS.push(

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "binding_of_isaac", book: "genesis", no: 17, kind: "other", type: "faith", rarity: 5,
    zh: "獻以撒", en: "The Binding of Isaac",
    tag: { zh: "神必自己預備作燔祭的羊羔", en: "God Will Provide Himself the Lamb" },
    role: { zh: "摩利亞山上的試驗（22:1-19）", en: "The test on Mount Moriah (22:1–19)" },
    ch: [22],
    passages: ["22:1-19"],
    moves: [
      { zh: "你獨生的兒子", en: "Your Only Son, Whom You Love", ref: "22:2",
        dzh: "你帶著你的兒子，就是你獨生的兒子，你所愛的以撒，往摩利亞地去。",
        den: "Now take your son, your only son, whom you love, even Isaac, and go into the land of Moriah." },
      { zh: "耶和華以勒", en: "Yahweh Will Provide", ref: "22:14",
        dzh: "亞伯拉罕給那地方起名叫「耶和華以勒」（就是耶和華必預備的意思）。",
        den: "Abraham called the name of that place Yahweh Will Provide." }
    ],
    traits: [
      { k: "strength", zh: "亞伯拉罕順服，以撒也與他「同行」（22:6、8）", en: "Abraham obeys and Isaac walks with him: “they both went together” (22:6, 8)" },
      { k: "weakness", zh: "這個命令的倫理難題，至今困擾讀者", en: "The ethical difficulty of the command still troubles readers" }
    ],
    lesson: {
      zh: "「神試驗亞伯拉罕」（22:1）：他要把「你獨生的兒子，你所愛的以撒」獻為燔祭。亞伯拉罕早起上路，三天後遠遠看見那山。以撒問：「火與柴都有了，但燔祭的羊羔在哪裡呢？」他回答：「我兒，神必自己預備作燔祭的羊羔」（22:7-8）。他舉刀的時候，耶和華的使者從天上呼叫：「不可在這童子身上下手……現在我知道你是敬畏神的了」（22:11-12）。有一隻公羊，兩角扣在小樹中，代替了他的兒子（22:13）。這個故事要說的是：神所要求的，神自己會預備。",
      en: "“God tested Abraham” (22:1): he is to offer “your son, your only son, whom you love, even Isaac” as a burnt offering. Abraham rises early and sets out; on the third day he sees the place from afar. Isaac asks, “Here is the fire and the wood, but where is the lamb for a burnt offering?” He answers, “God will provide himself the lamb for a burnt offering, my son” (22:7–8). As he raises the knife Yahweh’s angel calls from heaven: “Don’t lay your hand on the boy … now I know that you fear God” (22:11–12). A ram caught in a thicket takes his son’s place (22:13). The story’s point: what God asks, God himself provides."
    },
    quote: { ref: "22:8",
      zh: "神必自己預備作燔祭的羊羔",
      en: "God will provide himself the lamb for a burnt offering, my son" },
    keyVerses: ["22:1", "22:2", "22:5", "22:7", "22:8", "22:11", "22:12", "22:13", "22:14", "22:16", "22:18"],
    intro: {
      zh: "「神說：你帶著你的兒子，就是你獨生的兒子，你所愛的以撒，往摩利亞地去。」（22:2）這個故事在猶太傳統稱為「阿克達」（綁以撒），基督教讀為對基督獻祭的預表（約翰福音 3:16；希伯來書 11:17-19），伊斯蘭傳統有類似的故事。摩利亞山被認為就是後來的聖殿山（歷代志下 3:1）。這個命令的倫理難題（神要求獻人），常被這樣回應：結局是神禁止人祭（22:12），並且神自己預備。以撒的年齡經文沒有說。",
      en: "“He said, ‘Now take your son, your only son, whom you love, even Isaac, and go into the land of Moriah’” (22:2). Jewish tradition calls this the Akedah (the binding); Christians read it as a foreshadowing of Christ’s sacrifice (John 3:16; Hebrews 11:17–19); Islamic tradition has a similar story. Mount Moriah is identified with the later temple mount (2 Chronicles 3:1). The ethical difficulty (God asking for a human offering) is often answered by noting the outcome: God forbids human sacrifice (22:12) and provides himself. Isaac’s age the text does not say."
    },
    tip: {
      zh: "猶太傳統稱為「阿克達」，基督教讀為對基督獻祭的預表；摩利亞山被認為就是後來的聖殿山；這個命令的倫理難題常這樣回應：結局是神禁止人祭，並且神自己預備。",
      en: "Jewish tradition calls it the Akedah and Christians read it as foreshadowing Christ’s sacrifice; Mount Moriah is identified with the later temple mount; the ethical difficulty is often answered by the outcome: God forbids human sacrifice and provides himself."
    },
    related: ["abraham", "isaac", "sarah", "melchizedek_of_salem"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "rebekah", book: "genesis", no: 18, kind: "person", type: "love", rarity: 4,
    zh: "利百加", en: "Rebekah",
    tag: { zh: "我去", en: "I Will Go" },
    role: { zh: "井邊的女子，雅各的母親（24；25:19-26；27）", en: "The woman at the well, Jacob’s mother (chs. 24; 25:19–26; 27)" },
    ch: [24, 25, 27],
    passages: ["24:15-67", "25:19-26", "27:1-17"],
    moves: [
      { zh: "我去", en: "I Will Go", ref: "24:58",
        dzh: "就叫了利百加來，問她說：你和這人同去嗎？利百加說：我去。",
        den: "They called Rebekah, and said to her, “Will you go with this man?” She said, “I will go.”" },
      { zh: "兩國在你腹內", en: "Two Nations Are in Your Womb", ref: "25:23",
        dzh: "耶和華對她說：兩國在你腹內；兩族要從你身上出來。大的要服事小的。",
        den: "Two nations are in your womb. Two peoples will be separated from your body… The elder will serve the younger." }
    ],
    traits: [
      { k: "strength", zh: "主動為陌生人的駱駝打水，並勇敢地說「我去」（24:18-20、58）", en: "Takes the initiative to water a stranger’s camels and boldly says “I will go” (24:18–20, 58)" },
      { k: "weakness", zh: "為了雅各，策劃欺騙以撒（27:5-17）", en: "Schemes to deceive Isaac for Jacob’s sake (27:5–17)" }
    ],
    lesson: {
      zh: "利百加的故事有兩個畫面。第一幅是在井邊：她主動為一個陌生人和他的十匹駱駝打水（24:18-20）；被問「你和這人同去嗎？」，她說：「我去」（24:58）。第二幅是在帳棚裡：她從神得到「大的要服事小的」的話（25:23），後來在以撒要祝福以掃的時候，她策劃讓雅各假冒，並說：「我兒，你招的咒詛歸到我身上」（27:13）。她勇敢，也不擇手段；神的應許果然成就，但這家人付出了代價：雅各逃亡二十年，她再沒有見到他。",
      en: "Rebekah’s story has two pictures. The first is at the well: she volunteers to draw water for a stranger and his ten camels (24:18–20); asked “Will you go with this man?” she says, “I will go” (24:58). The second is in the tent: she receives from God the word “the elder will serve the younger” (25:23), and later, as Isaac is about to bless Esau, she plans for Jacob to impersonate him, saying, “Let your curse be on me, my son” (27:13). She is brave and unscrupulous; God’s promise is fulfilled, but the family pays: Jacob flees for twenty years, and she never sees him again."
    },
    quote: { ref: "24:58",
      zh: "利百加說：「我去。」",
      en: "She said, “I will go.”" },
    keyVerses: ["24:15", "24:18", "24:19", "24:58", "24:60", "24:67", "25:22", "25:23", "27:5", "27:13", "27:46"],
    intro: {
      zh: "「就叫了利百加來，問她說：你和這人同去嗎？利百加說：我去。」（24:58）利百加是亞伯拉罕兄弟彼土利的女兒，是以撒的堂妹。24 章是創世記最長的一章，詳細地記載了尋找新娘的經過。利百加的作為，經文沒有直接評論；但後果（27 章之後雅各的逃亡）已經說明了。",
      en: "“They called Rebekah, and said to her, ‘Will you go with this man?’ She said, ‘I will go’” (24:58). Rebekah is the daughter of Bethuel, Abraham’s nephew, and Isaac’s cousin. Ch. 24 is the longest chapter in Genesis, telling in detail how the bride was found. The text does not directly comment on Rebekah’s scheme; the consequences (Jacob’s flight after ch. 27) say it."
    },
    tip: {
      zh: "24 章是創世記最長的一章；利百加的作為，經文沒有直接評論，但後果（雅各的逃亡）已經說明了。",
      en: "Ch. 24 is the longest in Genesis; the text does not directly comment on Rebekah’s scheme, but the consequences (Jacob’s flight) say it."
    },
    related: ["isaac", "jacob", "esau", "laban"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "esau", book: "genesis", no: 19, kind: "person", type: "power", rarity: 3,
    zh: "以掃", en: "Esau",
    tag: { zh: "以掃跑來迎接他，將他抱住", en: "Esau Ran to Meet Him and Embraced Him" },
    role: { zh: "被奪走長子名分的哥哥（25:25-34；27；33）", en: "The brother who lost the birthright (25:25–34; 27; 33)" },
    ch: [25, 27, 33],
    passages: ["25:25-34", "27:30-41", "33:1-11"],
    moves: [
      { zh: "輕看了長子的名分", en: "Esau Despised His Birthright", ref: "25:34",
        dzh: "以掃吃了喝了，便起來走了。這就是以掃輕看了他長子的名分。",
        den: "He ate and drank, rose up, and went his way. So Esau despised his birthright." },
      { zh: "求你也為我祝福", en: "Bless Me, Even Me Also", ref: "27:34",
        dzh: "以掃聽了他父親的話，就放聲痛哭，說：我父啊，求你也為我祝福！",
        den: "Bless me, even me also, my father." }
    ],
    traits: [
      { k: "strength", zh: "最後以寬大的胸懷接納了雅各（33:4、9）", en: "In the end receives Jacob with a generous heart (33:4, 9)" },
      { k: "weakness", zh: "為一碗紅豆湯賣了長子名分（25:30-34）", en: "Sold his birthright for a bowl of red stew (25:30–34)" }
    ],
    lesson: {
      zh: "以掃是一個野外的人，他累昏了，說：「我將要死，這長子的名分於我有甚麼益處呢？」（25:32），就用名分換了一碗紅湯。「以掃輕看了他長子的名分」（25:34）。後來他發現弟弟用詭計奪了他的祝福，「就放聲痛哭」（27:34），並想要殺雅各。然而二十年後，他帶著四百人迎接雅各，卻是「跑來迎接他，將他抱住，又摟著他的頸項，與他親嘴，兩個人就哭了」（33:4）。他說：「兄弟啊，我的已經夠了，你的仍歸你吧」（33:9）。這個和好的場面，是創世記中最動人的畫面之一。",
      en: "Esau is an outdoorsman; famished, he says, “What good is the birthright to me?” (25:32) and trades it for a bowl of red stew. “So Esau despised his birthright” (25:34). When he later finds his brother has taken his blessing by deceit he “cried with an exceeding great and bitter cry” (27:34) and plots to kill Jacob. Twenty years later he approaches with four hundred men, yet “Esau ran to meet him, embraced him, fell on his neck, kissed him, and they wept” (33:4). He says, “I have enough, my brother; let that which you have be yours” (33:9). The reconciliation is among the most moving scenes in Genesis."
    },
    quote: { ref: "33:4",
      zh: "以掃跑來迎接他，將他抱住，又摟著他的頸項，與他親嘴，兩個人就哭了",
      en: "Esau ran to meet him, embraced him, fell on his neck, kissed him, and they wept" },
    keyVerses: ["25:25", "25:27", "25:30", "25:32", "25:34", "27:34", "27:38", "27:41", "33:4", "33:9"],
    intro: {
      zh: "「以掃跑來迎接他，將他抱住，又摟著他的頸項，與他親嘴，兩個人就哭了。」（33:4）以掃（意思是「多毛」）又叫以東（「紅的」，25:30），是以東人的祖先（36 章）。瑪拉基書 1:2-3 與羅馬書 9:13 的「雅各是我所愛的，以掃是我所惡的」，是指兩個民族的對比，而不是對以掃本人的審判，各傳統有不同的讀法。",
      en: "“Esau ran to meet him, embraced him, fell on his neck, kissed him, and they wept” (33:4). Esau (meaning “hairy”) was also called Edom (“red,” 25:30) and is the ancestor of the Edomites (ch. 36). “Jacob I loved, but Esau I hated” (Malachi 1:2–3; Romans 9:13) is read as a contrast of two nations rather than a judgment on Esau himself, though traditions read it differently."
    },
    tip: {
      zh: "以掃又叫以東，是以東人的祖先；瑪拉基書 1:2-3 與羅馬書 9:13 的「以掃是我所惡的」，是指兩個民族的對比，各傳統有不同的讀法。",
      en: "Esau is also called Edom, the ancestor of the Edomites; “Esau I hated” (Malachi 1:2–3; Romans 9:13) is read as a contrast of two nations, though traditions differ."
    },
    related: ["jacob", "isaac", "rebekah", "wrestling_at_the_jabbok"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "jacob", book: "genesis", no: 20, kind: "person", type: "scheme", rarity: 5,
    zh: "雅各（以色列）", en: "Jacob (Israel)",
    tag: { zh: "要叫以色列", en: "Your Name Will Be Israel" },
    role: { zh: "抓住腳跟的人，成為以色列（25-35）", en: "The heel-grabber who becomes Israel (chs. 25–35)" },
    ch: [25, 27, 31, 35],
    passages: ["25:19-34", "27:1-45", "31:36-42", "35:9-15"],
    moves: [
      { zh: "把長子的名分賣給我", en: "First, Sell Me Your Birthright", ref: "25:31",
        dzh: "雅各說：你今日把長子的名分賣給我吧。",
        den: "Jacob said, “First, sell me your birthright.”" },
      { zh: "你的名要叫以色列", en: "Your Name Will Be Israel", ref: "35:10",
        dzh: "你的名原是雅各，從今以後不要再叫雅各，要叫以色列。",
        den: "Your name is Jacob. Your name shall not be Jacob any more, but your name will be Israel." }
    ],
    traits: [
      { k: "strength", zh: "渴慕神的祝福，一生都不放手（32:26）", en: "Longs for God’s blessing and never lets go (32:26)" },
      { k: "weakness", zh: "欺騙哥哥和父親；也被拉班欺騙（27；29:25）", en: "Deceives his brother and father; is himself deceived by Laban (ch. 27; 29:25)" }
    ],
    lesson: {
      zh: "「雅各」的意思是「抓腳跟的」，也是「欺騙者」（27:36）。他一出生就抓著哥哥的腳跟，後來用一碗湯買了名分，又穿上哥哥的衣服騙了父親的祝福。他的一生像鏡子：他欺騙人，也被欺騙（拉班、自己的兒子們）；他逃亡二十年，才回到家鄉。然而神沒有放棄他。在伯特利神應許與他同在（28:15），在雅博渡口，神給他改名「以色列」（32:28；35:10）。以色列十二支派的名字，因此是從一個不完美的人開始的。",
      en: "“Jacob” means “heel-grabber” and also “deceiver” (27:36). He grabs his brother’s heel at birth, later buys the birthright with a bowl of stew and puts on his brother’s clothes to deceive his father for the blessing. His life is a mirror: he deceives and is deceived (by Laban, by his own sons); he flees for twenty years before coming home. Yet God does not give up on him. At Bethel God promises to be with him (28:15); at the Jabbok God renames him “Israel” (32:28; 35:10). The twelve tribes of Israel thus begin with an imperfect man."
    },
    quote: { ref: "32:28",
      zh: "你的名不要再叫雅各，要叫以色列；因為你與神與人較力，都得了勝",
      en: "Your name will no longer be called Jacob, but Israel; for you have fought with God and with men, and have prevailed" },
    keyVerses: ["25:26", "25:31", "27:19", "27:36", "28:15", "29:20", "31:41", "32:28", "33:4", "35:10", "37:3"],
    intro: {
      zh: "「你的名不要再叫雅各，要叫以色列；因為你與神與人較力，都得了勝。」（32:28）「以色列」的意思，常被解為「與神角力者」或「神掌權」。雅各欺騙的行為，經文如實記下，並沒有稱讚；他的家庭中也有偏愛與嫉妒（對約瑟、對拉結），並付上了代價。這卷書的主題是：神的揀選不是因為人的好，而是出於他的恩典。",
      en: "“Your name will no longer be called Jacob, but Israel; for you have fought with God and with men, and have prevailed” (32:28). “Israel” is often explained as “one who wrestles with God” or “God rules.” Jacob’s deceptions are recorded as they are, not praised; his family also has favoritism and jealousy (toward Joseph, toward Rachel), and pays for it. The book’s theme is that God’s choosing is not because people are good but from his grace."
    },
    tip: {
      zh: "「以色列」的意思，常被解為「與神角力者」或「神掌權」；雅各欺騙的行為，經文如實記下，並沒有稱讚。",
      en: "“Israel” is often explained as “one who wrestles with God” or “God rules”; Jacob’s deceptions are recorded as they are, not praised."
    },
    related: ["esau", "jacobs_ladder", "wrestling_at_the_jabbok", "joseph"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "jacobs_ladder", book: "genesis", no: 21, kind: "other", type: "vision", rarity: 4,
    zh: "雅各的夢", en: "Jacob’s Dream at Bethel",
    tag: { zh: "耶和華真在這裡，我竟不知道", en: "Surely Yahweh Is in This Place, and I Didn’t Know It" },
    role: { zh: "梯子、天使與應許（28:10-22）", en: "The stairway, the angels and the promise (28:10–22)" },
    ch: [28],
    passages: ["28:10-22"],
    moves: [
      { zh: "梯子頂著天", en: "A Stairway to Heaven", ref: "28:12",
        dzh: "夢見一個梯子立在地上，梯子的頭頂著天，有神的使者在梯子上，上去下來。",
        den: "He dreamed. Behold, a stairway set upon the earth, and its top reached to heaven. Behold, the angels of God ascending and descending on it." },
      { zh: "我也與你同在", en: "I Am with You", ref: "28:15",
        dzh: "我也與你同在。你無論往哪裡去，我必保佑你，領你歸回這地，總不離棄你。",
        den: "Behold, I am with you, and will keep you, wherever you go, and will bring you again into this land. For I will not leave you" }
    ],
    traits: [
      { k: "strength", zh: "神在他逃亡、沒有人同在的時候，主動臨到他（28:13）", en: "God comes to him on the run, with no one else around, unprompted (28:13)" },
      { k: "weakness", zh: "雅各的回應是討價還價式的誓願（28:20-22）", en: "Jacob’s response is a bargaining vow (28:20–22)" }
    ],
    lesson: {
      zh: "雅各因為騙了哥哥，離家逃亡，在曠野找了一塊石頭當枕頭。他夢見一個梯子立在地上，頂著天，神的使者上去下來，耶和華站在梯子以上，重述對亞伯拉罕、以撒的應許，並對他說：「我也與你同在。你無論往哪裡去，我必保佑你……總不離棄你」（28:15）。雅各醒了說：「耶和華真在這裡，我竟不知道！」（28:16）他把石頭立為柱子，起名「伯特利」（神的殿）。神的恩典，往往在人最不配、最孤單的時候臨到。",
      en: "Jacob has deceived his brother and fled, using a stone for a pillow in the wilderness. He dreams of a stairway set on earth reaching to heaven, angels ascending and descending, and Yahweh standing above it, repeating the promise to Abraham and Isaac, and telling him, “I am with you, and will keep you, wherever you go … I will not leave you” (28:15). Jacob wakes and says, “Surely Yahweh is in this place, and I didn’t know it” (28:16). He sets up the stone as a pillar and names the place “Bethel” (house of God). God’s grace often comes when we are least deserving and most alone."
    },
    quote: { ref: "28:16",
      zh: "耶和華真在這裡，我竟不知道",
      en: "Surely Yahweh is in this place, and I didn’t know it" },
    keyVerses: ["28:10", "28:11", "28:12", "28:13", "28:14", "28:15", "28:16", "28:17", "28:18", "28:19"],
    intro: {
      zh: "「夢見一個梯子立在地上，梯子的頭頂著天，有神的使者在梯子上，上去下來。」（28:12）「梯子」（sullam）也可譯為「階梯」或「斜坡」，與美索不達米亞的塔廟（ziggurat）的臺階相近。約翰福音 1:51 中耶穌說：「你們要看見天開了，神的使者上去下來在人子身上」，是用這幅景象說明自己。雅各在 28:20-22 的誓願，「若神與我同在……耶和華必作我的神」，可以讀為條件式的，或是一個確認，有不同看法。",
      en: "“He dreamed. Behold, a stairway set upon the earth, and its top reached to heaven. Behold, the angels of God ascending and descending on it” (28:12). “Stairway” (sullam) can also be “ladder” or “ramp,” close to the steps of a Mesopotamian ziggurat. In John 1:51 Jesus says, “you will see heaven opened, and the angels of God ascending and descending on the Son of Man,” using this image of himself. Jacob’s vow in 28:20–22 (“If God will be with me … Yahweh will be my God”) can be read as conditional or as a confirmation, with different views."
    },
    tip: {
      zh: "「梯子」（sullam）也可譯為「階梯」，與美索不達米亞的塔廟的臺階相近；約翰福音 1:51 中耶穌用這幅景象說明自己；雅各 28:20-22 的誓願是條件式的或確認，有不同看法。",
      en: "“Stairway” (sullam) can be “ladder” or “ramp,” close to a ziggurat’s steps; Jesus uses this image of himself in John 1:51; whether Jacob’s vow in 28:20–22 is conditional or a confirmation is read differently."
    },
    related: ["jacob", "wrestling_at_the_jabbok", "isaac", "laban"]
  },

  // ── 022 ──────────────────────────────────────────────────────────────────
  {
    id: "wrestling_at_the_jabbok", book: "genesis", no: 22, kind: "other", type: "power", rarity: 4,
    zh: "雅博渡口的摔跤", en: "Wrestling at the Jabbok",
    tag: { zh: "你不給我祝福，我就不容你去", en: "I Won’t Let You Go Unless You Bless Me" },
    role: { zh: "夜裡與一個人摔跤（32:22-32）", en: "Wrestling with a man in the night (32:22–32)" },
    ch: [32],
    passages: ["32:22-32"],
    moves: [
      { zh: "你不給我祝福，我就不容你去", en: "I Won’t Let You Go", ref: "32:26",
        dzh: "那人說：天黎明了，容我去吧！雅各說：你不給我祝福，我就不容你去。",
        den: "The man said, “Let me go, for the day breaks.” Jacob said, “I won’t let you go, unless you bless me.”" },
      { zh: "我面對面見了神", en: "I Have Seen God Face to Face", ref: "32:30",
        dzh: "我面對面見了神，我的性命仍得保全。",
        den: "Jacob called the name of the place Peniel: for, he said, “I have seen God face to face, and my life is preserved.”" }
    ],
    traits: [
      { k: "strength", zh: "不放手，求一個祝福（32:26）", en: "Does not let go and asks for a blessing (32:26)" },
      { k: "weakness", zh: "大腿窩扭了，從此一瘸一拐（32:25、31）", en: "His thigh socket is wrenched and he limps from then on (32:25, 31)" }
    ],
    lesson: {
      zh: "雅各要回家，聽說以掃帶著四百人來，他極其懼怕，把一家人和羊群過了雅博渡口，自己「只剩下雅各一人」。「有一個人來和他摔跤，直到黎明」（32:24）。那人見勝不過他，把他的大腿窩一摸，扭了；雅各卻說：「你不給我祝福，我就不容你去」（32:26）。那人問他的名，改名「以色列」，並祝福他（32:27-29）。雅各給那地方起名「毘努伊勒」，意思是「神之面」（32:30）。他走起路來一瘸一拐，卻是被祝福的人。",
      en: "Jacob is going home; hearing that Esau comes with four hundred men, he is terrified, sends his family and flocks across the Jabbok, and “was left alone.” “A man wrestled with him there until the breaking of the day” (32:24). Seeing he could not prevail, the man touched the hollow of his thigh and it was strained; yet Jacob says, “I won’t let you go, unless you bless me” (32:26). The man asks his name, renames him “Israel,” and blesses him (32:27–29). Jacob calls the place “Peniel,” “face of God” (32:30). He limps as he walks, yet is a blessed man."
    },
    quote: { ref: "32:26",
      zh: "你不給我祝福，我就不容你去",
      en: "I won’t let you go, unless you bless me" },
    keyVerses: ["32:22", "32:24", "32:25", "32:26", "32:27", "32:28", "32:29", "32:30", "32:31"],
    intro: {
      zh: "「只剩下雅各一人。有一個人來和他摔跤，直到黎明。」（32:24）這個「人」是誰，經文沒有直說：天使、神的顯現（何西阿書 12:3-4 說他「與天使較力」），或基督的顯現。雅各說他「面對面見了神」（32:30）。摔跤是肉體的，或是在禱告中的靈裡的掙扎，也有不同的讀法。「大腿的筋」（32:32）成了以色列人不吃的食物。",
      en: "“Jacob was left alone, and wrestled with a man there until the breaking of the day” (32:24). Who the “man” is the text does not say outright: an angel, a manifestation of God (Hosea 12:3–4 says he “fought with the angel”), or a Christophany. Jacob says he has seen “God face to face” (32:30). Whether the wrestling was physical or a struggle in prayer is read differently. The “sinew of the hip” (32:32) became a food the Israelites do not eat."
    },
    tip: {
      zh: "這個「人」是誰，經文沒有直說：天使、神的顯現，或基督的顯現；摔跤是肉體的，或是在禱告中的靈裡的掙扎，有不同的讀法。",
      en: "Who the “man” is the text does not say outright: an angel, a manifestation of God, or a Christophany; whether the wrestling was physical or a struggle in prayer is read differently."
    },
    related: ["jacob", "jacobs_ladder", "esau", "laban"]
  },

  // ── 023 ──────────────────────────────────────────────────────────────────
  {
    id: "laban", book: "genesis", no: 23, kind: "person", type: "scheme", rarity: 3,
    zh: "拉班", en: "Laban",
    tag: { zh: "你又十次改了我的工價", en: "You Have Changed My Wages Ten Times" },
    role: { zh: "雅各的舅父與岳父（29-31）", en: "Jacob’s uncle and father-in-law (chs. 29–31)" },
    ch: [29, 30, 31],
    passages: ["29:13-30", "30:25-43", "31:1-55"],
    moves: [
      { zh: "我們這地方沒有這規矩", en: "It Is Not Done So in Our Place", ref: "29:26",
        dzh: "拉班說：大女兒還沒有給人，先把小女兒給人，在我們這地方沒有這規矩。",
        den: "It is not done so in our place, to give the younger before the firstborn." },
      { zh: "耶和華賜福與我是為你的緣故", en: "Yahweh Has Blessed Me for Your Sake", ref: "30:27",
        dzh: "我若在你眼前蒙恩，請你仍與我同住，因為我已算定，耶和華賜福與我是為你的緣故。",
        den: "If now I have found favor in your eyes, stay here, for I have divined that Yahweh has blessed me for your sake." }
    ],
    traits: [
      { k: "strength", zh: "精明，連神也看出他的富足得自雅各（30:27）", en: "Shrewd; even he sees that his wealth comes through Jacob (30:27)" },
      { k: "weakness", zh: "用利亞換拉結欺騙雅各，並十次改了工價（29:25；31:41）", en: "Deceives Jacob with Leah for Rachel and changes his wages ten times (29:25; 31:41)" }
    ],
    lesson: {
      zh: "拉班是一個精明的人：雅各為拉結服事七年，他在新婚夜把利亞送去；等到早晨，雅各發現了，拉班說：「在我們這地方沒有這規矩」（29:26），並要他再服事七年。在以後的十四年，他又「十次改了我的工價」（31:41）。這個欺騙者終於遇到比自己更會欺騙的人。然而神一直在背後：拉班自己也說：「耶和華賜福與我是為你的緣故」（30:27）。他們最後立了一個約，在一堆石頭旁（31:44-54），各自分手。",
      en: "Laban is a shrewd man: Jacob serves seven years for Rachel, and on the wedding night Laban sends Leah; at dawn Jacob discovers it, and Laban says, “It is not done so in our place” (29:26), requiring seven more years. In the years that follow he “changed my wages ten times” (31:41). The deceiver meets one better at deceiving. Yet God is behind it all: even Laban admits, “Yahweh has blessed me for your sake” (30:27). They finally make a covenant beside a heap of stones (31:44–54) and part."
    },
    quote: { ref: "29:26",
      zh: "大女兒還沒有給人，先把小女兒給人，在我們這地方沒有這規矩",
      en: "It is not done so in our place, to give the younger before the firstborn" },
    keyVerses: ["29:15", "29:18", "29:23", "29:25", "29:26", "30:27", "30:43", "31:7", "31:41", "31:42", "31:49"],
    intro: {
      zh: "「拉班說：大女兒還沒有給人，先把小女兒給人，在我們這地方沒有這規矩。」（29:26）拉班是利百加的哥哥，是雅各的舅父（24:29）。31:19 說拉結偷了她父親的「家中的神像」（teraphim），這些偶像在古代近東與繼承權有關。拉班、雅各的對比有一個反諷：雅各因為騙了哥哥，現在被舅父欺騙；經文用這個反諷說明，他們都在神的手中。",
      en: "“Laban said, ‘It is not done so in our place, to give the younger before the firstborn’” (29:26). Laban is Rebekah’s brother and Jacob’s uncle (24:29). 31:19 says Rachel stole her father’s household gods (teraphim), which in the ancient Near East were linked with inheritance rights. The Laban–Jacob contrast carries an irony: Jacob, who deceived his brother, is now deceived by his uncle; the text uses it to show they are both in God’s hands."
    },
    tip: {
      zh: "31:19 的「家中的神像」（teraphim）在古代近東與繼承權有關；雅各騙了哥哥，現在被舅父欺騙，是一個反諷。",
      en: "The household gods (teraphim) of 31:19 were linked with inheritance rights in the ancient Near East; Jacob, who deceived his brother, being deceived by his uncle is an irony."
    },
    related: ["jacob", "leah", "rachel_beloved_of_jacob", "rebekah"]
  },

  // ── 024 ──────────────────────────────────────────────────────────────────
  {
    id: "leah", book: "genesis", no: 24, kind: "person", type: "faith", rarity: 3,
    zh: "利亞", en: "Leah",
    tag: { zh: "這回我要讚美耶和華", en: "This Time I Will Praise Yahweh" },
    role: { zh: "不被愛的妻子，猶大與利未的母親（29-30）", en: "The unloved wife, mother of Judah and Levi (chs. 29–30)" },
    ch: [29, 30],
    passages: ["29:16-35", "30:14-21"],
    moves: [
      { zh: "耶和華看見我的苦情", en: "Yahweh Has Looked at My Affliction", ref: "29:32",
        dzh: "利亞懷孕生子，就給他起名叫流便，因而說：耶和華看見我的苦情，如今我的丈夫必愛我。",
        den: "Because Yahweh has looked at my affliction; for now my husband will love me." },
      { zh: "這回我要讚美耶和華", en: "This Time I Will Praise Yahweh", ref: "29:35",
        dzh: "她又懷孕生子，說：這回我要讚美耶和華，因此給他起名叫猶大。",
        den: "She conceived again, and bore a son. She said, “This time will I praise Yahweh.” Therefore she named him Judah." }
    ],
    traits: [
      { k: "strength", zh: "從失寵中學會了讚美神，她的兒子成了猶大與利未支派（29:35）", en: "Learns to praise God from being unloved; her sons become the tribes of Judah and Levi (29:35)" },
      { k: "weakness", zh: "渴望丈夫的愛，卻一再失望（29:32-34）", en: "Longs for her husband’s love and is repeatedly disappointed (29:32–34)" }
    ],
    lesson: {
      zh: "利亞是一個被安置在婚姻裡、卻沒有被愛的女子：雅各愛拉結勝似愛她（29:30）。「耶和華見利亞失寵，就使她生育」（29:31）：她的四個兒子的名字，是一個漸漸改變的禱告。流便：「耶和華看見我的苦情，如今我的丈夫必愛我」；西緬：「耶和華聽見」；利未：「他必與我聯合」；到猶大，她說：「這回我要讚美耶和華」（29:32-35）。她的重點從丈夫的愛，轉到了神。從猶大，後來有大衛與耶穌；從利未，有祭司的支派。",
      en: "Leah is a woman placed in a marriage without being loved: Jacob loves Rachel more than her (29:30). “Yahweh saw that Leah was hated, and he opened her womb” (29:31): the names of her first four sons trace a prayer gradually changing. Reuben: “Yahweh has looked at my affliction; now my husband will love me”; Simeon: “Yahweh has heard”; Levi: “my husband will be joined to me”; with Judah she says, “This time will I praise Yahweh” (29:32–35). Her focus moves from her husband’s love to God. From Judah later come David and Jesus; from Levi, the priestly tribe."
    },
    quote: { ref: "29:35",
      zh: "這回我要讚美耶和華",
      en: "This time will I praise Yahweh" },
    keyVerses: ["29:16", "29:17", "29:23", "29:30", "29:31", "29:32", "29:33", "29:34", "29:35", "30:17", "30:20"],
    intro: {
      zh: "「耶和華見利亞失寵，就使她生育，拉結卻不生育。」（29:31）29:17「利亞的眼睛沒有神采」（和合本作「利亞的眼睛沒有神采」或「柔和」，原文 rakkot）可以是「柔弱」或「溫和」，各譯本不同。利亞原是被父親欺騙給了雅各的，她在這場騙局中也是被害者。她與雅各一同葬在麥比拉洞（49:31）。",
      en: "“Yahweh saw that Leah was hated, and he opened her womb, but Rachel was barren” (29:31). In 29:17 “Leah’s eyes were weak” (Hebrew rakkot) can be “tender” or “delicate,” and translations differ. Leah was given to Jacob by her father’s trick, and she too was a victim in the deception. She was buried with Jacob in the cave of Machpelah (49:31)."
    },
    tip: {
      zh: "29:17 的「眼睛」（rakkot）可以是「柔弱」或「溫和」，各譯本不同；利亞也是父親欺騙中的被害者。",
      en: "“Eyes” in 29:17 (rakkot) can be “weak” or “tender,” and translations differ; Leah too was a victim of her father’s deception."
    },
    related: ["rachel_beloved_of_jacob", "jacob", "laban", "judah"]
  },

  // ── 025 ──────────────────────────────────────────────────────────────────
  {
    id: "rachel_beloved_of_jacob", book: "genesis", no: 25, kind: "person", type: "love", rarity: 4,
    zh: "拉結", en: "Rachel",
    tag: { zh: "看這七年如同幾天", en: "They Seemed to Him but a Few Days" },
    role: { zh: "雅各深愛的妻子，約瑟與便雅憫的母親（29-35）", en: "The wife Jacob loved, mother of Joseph and Benjamin (chs. 29–35)" },
    ch: [29, 30, 35],
    passages: ["29:9-30", "30:1-24", "35:16-20"],
    moves: [
      { zh: "如同幾天", en: "Like a Few Days", ref: "29:20",
        dzh: "雅各就為拉結服事了七年；他因為深愛拉結，就看這七年如同幾天。",
        den: "Jacob served seven years for Rachel. They seemed to him but a few days, for the love he had for her." },
      { zh: "神除去了我的羞恥", en: "God Has Taken Away My Reproach", ref: "30:23",
        dzh: "拉結懷孕生子，說：神除去了我的羞恥。",
        den: "She conceived, bore a son, and said, “God has taken away my reproach.”" }
    ],
    traits: [
      { k: "strength", zh: "被深愛；生了約瑟與便雅憫（29:20；30:24）", en: "Deeply loved; mother of Joseph and Benjamin (29:20; 30:24)" },
      { k: "weakness", zh: "長年不育，與姊姊嫉妒；偷了父親的神像（30:1；31:19）", en: "Long barren, jealous of her sister; steals her father’s household gods (30:1; 31:19)" }
    ],
    lesson: {
      zh: "雅各在井邊遇見拉結，上前把石頭滾開，向她親嘴，放聲而哭（29:10-11）。他為她服事七年，「看這七年如同幾天」（29:20）。但她不生育，嫉妒姊姊（30:1）。神「顧念拉結」（30:22），她生了約瑟：「願耶和華再增添我一個兒子」。後來在往以法他的路上生便雅憫，她難產而死，臨終給兒子起名「便‧俄尼」（我受苦之子），雅各改名「便雅憫」（右手之子）（35:16-19）。雅各在路旁為她立了碑。耶利米書 31:15 說她「為兒女哭泣」，馬太福音 2:18 引用此句。",
      en: "Jacob meets Rachel at the well, rolls away the stone, kisses her and weeps aloud (29:10–11). He serves seven years for her, which “seemed to him but a few days” (29:20). But she is barren and envies her sister (30:1). God “remembered Rachel” (30:22) and she bore Joseph, saying “May Yahweh add another son to me.” Later, on the way to Ephrath, she bears Benjamin and dies in hard labor, naming him “Ben-oni” (son of my sorrow), which Jacob changes to “Benjamin” (son of the right hand) (35:16–19). Jacob sets up a pillar over her grave. Jeremiah 31:15 describes Rachel “weeping for her children,” quoted in Matthew 2:18."
    },
    quote: { ref: "29:20",
      zh: "他因為深愛拉結，就看這七年如同幾天",
      en: "They seemed to him but a few days, for the love he had for her" },
    keyVerses: ["29:9", "29:11", "29:17", "29:20", "30:1", "30:22", "30:23", "30:24", "35:16", "35:18", "35:19", "35:20"],
    intro: {
      zh: "「雅各就為拉結服事了七年；他因為深愛拉結，就看這七年如同幾天。」（29:20）拉結偷了她父親的神像（31:19、34），雅各不知道，並說「誰有，誰就不得活」（31:32），後來她死在路上，這之間是否有關係，經文沒有說。她被葬在「以法他的路旁」（35:19），傳統的拉結墓在伯利恆附近。",
      en: "“Jacob served seven years for Rachel. They seemed to him but a few days, for the love he had for her” (29:20). Rachel stole her father’s household gods (31:19, 34), Jacob not knowing, and he said, “With whoever you find your gods, he shall not live” (31:32); whether this is linked to her death on the road the text does not say. She was buried “on the way to Ephrath” (35:19); the traditional tomb of Rachel is near Bethlehem."
    },
    tip: {
      zh: "拉結偷了父親的神像，雅各不知道，並說「誰有，誰就不得活」，她後來死在路上，兩者是否有關係，經文沒有說；傳統的拉結墓在伯利恆附近。",
      en: "Rachel stole her father’s gods, Jacob not knowing, saying whoever has them “shall not live,” and whether it is linked to her death on the road the text does not say; the traditional tomb of Rachel is near Bethlehem."
    },
    related: ["jacob", "leah", "laban", "joseph"]
  },

  // ── 026 ──────────────────────────────────────────────────────────────────
  {
    id: "judah", book: "genesis", no: 26, kind: "person", type: "power", rarity: 4,
    zh: "猶大", en: "Judah",
    tag: { zh: "求你容僕人住下，替這童子作奴僕", en: "Let Your Servant Stay Instead of the Boy" },
    role: { zh: "從背叛到擔當的兒子（37；38；43-44；49）", en: "A son who goes from betrayal to taking responsibility (chs. 37; 38; 43–44; 49)" },
    ch: [37, 38, 43, 44, 49],
    passages: ["37:26-27", "38:1-26", "43:8-10", "44:18-34", "49:8-12"],
    moves: [
      { zh: "我們不如將他賣給以實瑪利人", en: "Let’s Sell Him to the Ishmaelites", ref: "37:26-27",
        dzh: "我們不如將他賣給以實瑪利人，不可下手害他；因為他是我們的兄弟，我們的骨肉。",
        den: "Come, and let’s sell him to the Ishmaelites, and not let our hand be on him; for he is our brother, our flesh." },
      { zh: "我為他作保", en: "I’ll Be Collateral for Him", ref: "43:9",
        dzh: "我為他作保；你可以從我手中追討，我若不帶他回來交在你面前，我情願永遠擔罪。",
        den: "I’ll be collateral for him. From my hand will you require him. If I don’t bring him to you, and set him before you, then let me bear the blame forever," }
    ],
    traits: [
      { k: "strength", zh: "最後願意代替便雅憫作奴僕（44:33）", en: "In the end offers to be a slave in Benjamin’s place (44:33)" },
      { k: "weakness", zh: "提議賣約瑟；沒有照約給他瑪示拉（37:27；38:26）", en: "Proposed selling Joseph; did not give Tamar to Shelah as promised (37:27; 38:26)" }
    ],
    lesson: {
      zh: "猶大是利亞的第四個兒子，在約瑟的故事裡，他起初是提議賣掉弟弟的人（37:26-27）；在 38 章，他又承認自己虧欠了他瑪：「她比我更有義」（38:26）。他是在一點一點改變。到了約瑟在埃及試驗哥哥們，要留下便雅憫為奴，猶大走上前，說了創世記最動人的一段話：「求你容僕人住下，替這童子作我主的奴僕」（44:33），因為他曾向父親保證過（43:9）。雅各臨終時，王權的應許給了猶大：「圭必不離猶大」（49:10）。",
      en: "Judah is Leah’s fourth son. In Joseph’s story he first proposes selling his brother (37:26–27); in ch. 38 he admits wrongdoing to Tamar: “She is more righteous than I” (38:26). He is changing, step by step. When Joseph tests his brothers in Egypt and wants to keep Benjamin as a slave, Judah steps forward and speaks the most moving speech in Genesis: “let your servant stay instead of the boy, my lord’s slave” (44:33), because he had pledged to his father (43:9). At Jacob’s death the promise of kingship goes to Judah: “The scepter will not depart from Judah” (49:10)."
    },
    quote: { ref: "44:33",
      zh: "求你容僕人住下，替這童子作我主的奴僕",
      en: "please let your servant stay instead of the boy, my lord’s slave" },
    keyVerses: ["37:26", "37:27", "38:26", "43:8", "43:9", "44:18", "44:33", "44:34", "49:8", "49:9", "49:10"],
    intro: {
      zh: "「求你容僕人住下，替這童子作我主的奴僕，叫童子和他哥哥們一同上去。」（44:33）猶大支派後來成為大衛與彌賽亞的支派。馬太福音 1:3 在耶穌的家譜中特別提到猶大與他瑪的兒子法勒斯。49:10「細羅」（Shiloh）的意思有不同的讀法：地名、人名（賜平安者）、或「他所屬的那一位」（WEB 的譯法），各傳統爭論不一。",
      en: "“Now therefore, please let your servant stay instead of the boy, my lord’s slave; and let the boy go up with his brothers” (44:33). The tribe of Judah later became the tribe of David and the Messiah. Matthew 1:3 specifically names Perez, Judah and Tamar’s son, in Jesus’s genealogy. 49:10 (“Shiloh”) is read differently: a place, a person (the one who brings peace), or “he to whom it belongs” (the WEB’s rendering), debated among traditions."
    },
    tip: {
      zh: "馬太福音 1:3 在耶穌的家譜中特別提到猶大與他瑪的兒子法勒斯；49:10「細羅」的意思有不同的讀法：地名、人名，或「他所屬的那一位」，各傳統爭論不一。",
      en: "Matthew 1:3 names Perez, Judah and Tamar’s son, in Jesus’s genealogy; “Shiloh” in 49:10 as a place, a person or “he to whom it belongs” is debated among traditions."
    },
    related: ["tamar", "joseph", "twelve_sons_of_israel", "leah"]
  },

  // ── 027 ──────────────────────────────────────────────────────────────────
  {
    id: "tamar", book: "genesis", no: 27, kind: "person", type: "wisdom", rarity: 4,
    zh: "他瑪", en: "Tamar",
    tag: { zh: "她比我更有義", en: "She Is More Righteous Than I" },
    role: { zh: "被虧欠的寡婦，耶穌家譜中的女子（38）", en: "The wronged widow, a woman in Jesus’s genealogy (ch. 38)" },
    ch: [38],
    passages: ["38:1-30"],
    moves: [
      { zh: "坐在亭拿路上", en: "She Sat by the Road to Timnah", ref: "38:14",
        dzh: "他瑪見示拉已經長大，還沒有娶她為妻，就用帕子蒙著臉，坐在亭拿路上的伊拿印城門口。",
        den: "she covered herself with her veil, and wrapped herself, and sat in the gate of Enaim, which is by the way to Timnah" },
      { zh: "你的印、帶子和杖", en: "Your Signet, Your Cord, Your Staff", ref: "38:18",
        dzh: "他瑪說：你的印、你的帶子，和你手裡的杖。",
        den: "She said, “Your signet and your cord, and your staff that is in your hand.”" }
    ],
    traits: [
      { k: "strength", zh: "在沒有其他出路時，為自己和家族的權利而行動（38:14）", en: "Acts for her rights and the family line when no other way remains (38:14)" },
      { k: "weakness", zh: "用了欺騙的手段；她的處境是被丈夫與公公共同虧待的結果", en: "Used deception; her situation came from being wronged by her husband’s family" }
    ],
    lesson: {
      zh: "他瑪嫁給猶大的長子珥，珥死了；按習俗，要嫁給次子俄南，俄南也死了（38:6-10）。猶大把她打發回娘家，卻沒有把三子示拉給她。她被困在一個沒有丈夫、沒有孩子、沒有保障的處境裡。她用一個大膽的辦法，讓猶大自己面對：猶大認出了自己的印、帶子、杖，承認：「她比我更有義，因為我沒有將她給我的兒子示拉」（38:26）。她生了雙胞胎，其中法勒斯在大衛與耶穌的家譜中（路得記 4:18-22；馬太福音 1:3）。",
      en: "Tamar marries Judah’s firstborn Er, who dies; by custom she is to marry the second son Onan, who also dies (38:6–10). Judah sends her back to her father’s house but does not give her his third son Shelah. She is stuck with no husband, no children and no security. She takes a bold step that makes Judah face himself: he recognizes his signet, cord and staff and admits, “She is more righteous than I, because I didn’t give her to Shelah, my son” (38:26). She bears twins, and Perez is in the genealogy of David and Jesus (Ruth 4:18–22; Matthew 1:3)."
    },
    quote: { ref: "38:26",
      zh: "她比我更有義，因為我沒有將她給我的兒子示拉",
      en: "She is more righteous than I, because I didn’t give her to Shelah, my son" },
    keyVerses: ["38:6", "38:8", "38:11", "38:14", "38:18", "38:25", "38:26", "38:29"],
    intro: {
      zh: "「猶大承認說：她比我更有義，因為我沒有將她給我的兒子示拉。」（38:26）這一章是創世記裡難讀的經文之一。「娶兄弟之妻」（levirate）是古代近東的習俗，後來寫進申命記 25:5-10；它的目的是保護寡婦與家族的繼承。經文沒有稱讚她的辦法，只說猶大承認她「更有義」，是因為猶大自己違背了責任。",
      en: "“Judah acknowledged them, and said, ‘She is more righteous than I, because I didn’t give her to Shelah, my son’” (38:26). This chapter is among the hard texts in Genesis. Levirate marriage was an ancient Near Eastern custom, later written into Deuteronomy 25:5–10, meant to protect the widow and the family inheritance. The text does not praise her method, only says Judah admits she is “more righteous” because he himself failed in his duty."
    },
    tip: {
      zh: "「娶兄弟之妻」（levirate）是古代近東的習俗，目的是保護寡婦與家族的繼承；經文沒有稱讚她的辦法，只說猶大承認她「更有義」。",
      en: "Levirate marriage was an ancient custom meant to protect widows and inheritance; the text does not praise her method, only says Judah admits she is “more righteous.”"
    },
    related: ["judah", "joseph", "leah", "rachel_beloved_of_jacob"]
  },

  // ── 028 ──────────────────────────────────────────────────────────────────
  {
    id: "joseph", book: "genesis", no: 28, kind: "person", type: "wisdom", rarity: 5,
    zh: "約瑟", en: "Joseph",
    tag: { zh: "神的意思原是好的", en: "God Meant It for Good" },
    role: { zh: "被賣的兒子，埃及的宰相（37；39-50）", en: "The son who was sold, Egypt’s vizier (chs. 37; 39–50)" },
    ch: [37, 39, 41, 45, 50],
    passages: ["37:1-36", "39:1-23", "41:37-57", "45:1-15", "50:15-26"],
    moves: [
      { zh: "我怎能作這大惡，得罪神呢？", en: "How Can I Sin Against God?", ref: "39:9",
        dzh: "我怎能作這大惡，得罪神呢？",
        den: "How then can I do this great wickedness, and sin against God?" },
      { zh: "這是神差我來的", en: "God Sent Me Before You", ref: "45:5",
        dzh: "這是神差我在你們以先來，為要保全生命。",
        den: "God sent me before you to preserve life." }
    ],
    traits: [
      { k: "strength", zh: "在奴隸、囚犯、宰相的每一個位置上，都是誠實與有智慧的（39:2-4；41:39）", en: "Faithful and wise as a slave, a prisoner and a vizier (39:2–4; 41:39)" },
      { k: "weakness", zh: "年輕時誇耀自己的夢，使哥哥們更恨他（37:5-11）", en: "As a youth he boasts of his dreams, making his brothers hate him more (37:5–11)" }
    ],
    lesson: {
      zh: "約瑟是父親最愛的兒子，穿著一件彩衣，卻被哥哥們賣到埃及（37 章）。在波提乏家，他拒絕主母的引誘：「我怎能作這大惡，得罪神呢？」（39:9），卻被誣告入獄。在獄中，他解了酒政與膳長的夢；兩年後，他被叫去為法老解夢，說：「這不在乎我，神必將平安的話回答法老」（41:16），法老立他為宰相。饑荒中，哥哥們來了，他沒有報復，而說：「差我到這裡來的不是你們，乃是神」（45:8）。父親去世後，哥哥們怕他報復，他說：「從前你們的意思是要害我，但神的意思原是好的」（50:20）。",
      en: "Joseph is his father’s favorite, wearing a special coat, and his brothers sell him into Egypt (ch. 37). In Potiphar’s house he refuses his master’s wife: “How then can I do this great wickedness, and sin against God?” (39:9), yet is falsely accused and imprisoned. In prison he interprets the cupbearer’s and baker’s dreams; two years later he is called to interpret Pharaoh’s, saying “It isn’t in me. God will give Pharaoh an answer of peace” (41:16), and Pharaoh makes him vizier. In the famine his brothers come; he does not take revenge but says, “it wasn’t you who sent me here, but God” (45:8). After Jacob’s death, when they fear revenge, he says, “you meant evil against me, but God meant it for good” (50:20)."
    },
    quote: { ref: "50:20",
      zh: "從前你們的意思是要害我，但神的意思原是好的，要保全許多人的性命",
      en: "you meant evil against me, but God meant it for good, to bring to pass, as it is today, to save many people alive" },
    keyVerses: ["37:3", "37:5", "37:28", "39:2", "39:9", "39:21", "41:16", "41:38", "41:40", "45:5", "45:8", "50:19", "50:20"],
    intro: {
      zh: "「從前你們的意思是要害我，但神的意思原是好的，要保全許多人的性命，成就今日的光景。」（50:20）約瑟的「彩衣」（37:3）也有譯為「長袖的外袍」或「有裝飾的外袍」，各譯本不同。創世記的約瑟故事是舊約中最完整的敘事之一，全無「神說」，只有神在背後的作為。50:20 不是說惡因為神的使用而成了善，而是說神能在人的惡之中完成他的計劃。",
      en: "“As for you, you meant evil against me, but God meant it for good, to bring to pass, as it is today, to save many people alive” (50:20). Joseph’s “coat of many colors” (37:3) can also be “a long-sleeved robe” or “an ornamented robe,” and translations differ. Joseph’s story is among the most complete narratives in the Old Testament, with no “God said,” only God working behind the scenes. 50:20 does not say evil became good because God used it, but that God can accomplish his purpose within human evil."
    },
    tip: {
      zh: "「彩衣」（37:3）也有譯為「長袖的外袍」或「有裝飾的外袍」；約瑟的故事全無「神說」，只有神在背後的作為；50:20 不是說惡成了善，而是說神能在人的惡之中完成他的計劃。",
      en: "The “coat of many colors” (37:3) can also be “a long-sleeved robe”; Joseph’s story has no “God said,” only God working behind the scenes; 50:20 does not say evil became good but that God can accomplish his purpose within human evil."
    },
    related: ["judah", "pharaoh_and_his_dreams", "twelve_sons_of_israel", "ephraim_and_manasseh"]
  },

  // ── 029 ──────────────────────────────────────────────────────────────────
  {
    id: "pharaoh_and_his_dreams", book: "genesis", no: 29, kind: "person", type: "vision", rarity: 3,
    zh: "法老與他的夢", en: "Pharaoh and His Dreams",
    tag: { zh: "有神的靈在他裡頭的人", en: "A Man in Whom Is the Spirit of God" },
    role: { zh: "七個豐年與七個荒年（41:1-57）", en: "Seven years of plenty and seven of famine (41:1–57)" },
    ch: [41],
    passages: ["41:1-8", "41:14-45"],
    moves: [
      { zh: "沒有人能解", en: "No One Can Interpret It", ref: "41:15",
        dzh: "法老對約瑟說：我做了一夢，沒有人能解；我聽見人說，你聽了夢就能解。",
        den: "I have dreamed a dream, and there is no one who can interpret it. I have heard it said of you, that when you hear a dream you can interpret it." },
      { zh: "惟獨在寶座上我比你大", en: "Only on the Throne Am I Greater", ref: "41:40",
        dzh: "你可以掌管我的家；我的民都必聽從你的話。惟獨在寶座上我比你大。",
        den: "Only in the throne I will be greater than you." }
    ],
    traits: [
      { k: "strength", zh: "認出神的靈在約瑟身上，並信任一個外國的囚犯（41:38-41）", en: "Recognizes God’s Spirit in Joseph and trusts a foreign prisoner (41:38–41)" },
      { k: "weakness", zh: "他自己的術士與智慧人都解不了夢（41:8）", en: "His own magicians and wise men could not interpret (41:8)" }
    ],
    lesson: {
      zh: "法老做了兩個夢：七隻肥母牛被七隻瘦母牛吞了，七個肥穗子被七個枯穗子吞了。埃及所有的術士與智慧人，都解不了（41:8）。酒政才想起約瑟。約瑟說：「這不在乎我，神必將平安的話回答法老」（41:16），並解釋：七個大豐年，之後是七個荒年；並建議找一個有聰明有智慧的人，預備儲存糧食（41:33-36）。法老說：「像這樣的人，有神的靈在他裡頭，我們豈能找得著呢？」（41:38），把約瑟立為宰相。一個外邦君王，看出了神的靈。",
      en: "Pharaoh has two dreams: seven fat cows eaten by seven thin ones, seven plump heads of grain swallowed by seven withered ones. None of Egypt’s magicians and wise men can interpret them (41:8). Only then does the cupbearer remember Joseph. Joseph says, “It isn’t in me. God will give Pharaoh an answer of peace” (41:16), and explains: seven years of great plenty, then seven of famine; and he advises appointing a discreet and wise man to store grain (41:33–36). Pharaoh says, “Can we find such a one as this, a man in whom is the Spirit of God?” (41:38) and makes Joseph his vizier. A foreign king recognizes the Spirit of God."
    },
    quote: { ref: "41:38",
      zh: "像這樣的人，有神的靈在他裡頭，我們豈能找得著呢",
      en: "Can we find such a one as this, a man in whom is the Spirit of God?" },
    keyVerses: ["41:1", "41:8", "41:15", "41:16", "41:25", "41:32", "41:33", "41:38", "41:40", "41:41", "41:46"],
    intro: {
      zh: "「法老對臣僕說：像這樣的人，有神的靈在他裡頭，我們豈能找得著呢？」（41:38）創世記沒有說出這位法老的名字，所以他是埃及哪一個朝代的法老，學者有不同看法（有人認為是第十二王朝，有人認為是喜克索人時期）。「神的靈」在法老口中是否與以色列所說的相同，也有不同看法。約瑟三十歲出來服事法老（41:46）。",
      en: "“Pharaoh said to his servants, ‘Can we find such a one as this, a man in whom is the Spirit of God?’” (41:38). Genesis does not name this Pharaoh, so which Egyptian dynasty he belonged to scholars see differently (some say the Twelfth, some the Hyksos period). Whether “the Spirit of God” in Pharaoh’s mouth means what Israel means by it is also read differently. Joseph was thirty when he entered Pharaoh’s service (41:46)."
    },
    tip: {
      zh: "創世記沒有說出這位法老的名字，所以他屬哪一個朝代，學者有不同看法；「神的靈」在法老口中是否與以色列所說的相同，也有不同看法。",
      en: "Genesis does not name this Pharaoh, so his dynasty scholars see differently; whether “the Spirit of God” in Pharaoh’s mouth means what Israel means by it is also read differently."
    },
    related: ["joseph", "judah", "twelve_sons_of_israel", "ephraim_and_manasseh"]
  },

  // ── 030 ──────────────────────────────────────────────────────────────────
  {
    id: "twelve_sons_of_israel", book: "genesis", no: 30, kind: "other", type: "vision", rarity: 4,
    zh: "雅各為十二個兒子祝福", en: "Jacob Blesses His Twelve Sons",
    tag: { zh: "圭必不離猶大", en: "The Scepter Will Not Depart from Judah" },
    role: { zh: "十二支派的祝福（49:1-28）", en: "The blessings of the twelve tribes (49:1–28)" },
    ch: [49],
    passages: ["49:1-28"],
    moves: [
      { zh: "猶大是個小獅子", en: "Judah Is a Lion’s Cub", ref: "49:9",
        dzh: "猶大是個小獅子；我兒啊，你抓了食便上去。",
        den: "Judah is a lion’s cub. From the prey, my son, you have gone up." },
      { zh: "以色列的牧者，以色列的磐石", en: "The Shepherd, the Stone of Israel", ref: "49:24",
        dzh: "但他的弓仍舊堅硬；他的手健壯敏捷。這是因以色列的牧者，以色列的磐石。",
        den: "But his bow remained strong. The arms of his hands were made strong, by the hands of the Mighty One of Jacob" }
    ],
    traits: [
      { k: "strength", zh: "每一個兒子的祝福各有不同，按著各人的福分（49:28）", en: "Each son’s blessing is different, “according to his blessing” (49:28)" },
      { k: "weakness", zh: "流便、西緬、利未受到責備，因為他們的過去（49:3-7）", en: "Reuben, Simeon and Levi are rebuked for their past (49:3–7)" }
    ],
    lesson: {
      zh: "雅各臨終，把兒子們叫來，說：「你們都來聚集，我好把你們日後必遇的事告訴你們」（49:1）。這不是一般的祝福，而是詩體的預言。流便因犯罪失去長子的地位；西緬與利未因為殘暴被責備（49:5-7）；猶大要有王權：「圭必不離猶大，杖必不離他兩腳之間，直等細羅來到，萬民都必歸順」（49:10）；約瑟是「多結果子的樹枝」。這個預言後來被讀為：從猶大支派會出大衛，以及彌賽亞。49:28 說：「這一切是以色列的十二支派。」",
      en: "As Jacob dies he calls his sons and says, “Gather yourselves together, that I may tell you that which will happen to you in the days to come” (49:1). It is not an ordinary blessing but poetic prophecy. Reuben loses the firstborn’s place for his sin; Simeon and Levi are rebuked for violence (49:5–7); Judah is to have kingship: “The scepter will not depart from Judah … until he comes to whom it belongs. To him will the obedience of the peoples be” (49:10); Joseph is “a fruitful vine.” The prophecy was later read as pointing to David and the Messiah from Judah’s tribe. 49:28: “All these are the twelve tribes of Israel.”"
    },
    quote: { ref: "49:10",
      zh: "圭必不離猶大，杖必不離他兩腳之間",
      en: "The scepter will not depart from Judah, nor the ruler’s staff from between his feet" },
    keyVerses: ["49:1", "49:3", "49:5", "49:8", "49:9", "49:10", "49:22", "49:24", "49:28"],
    intro: {
      zh: "「雅各叫了他的兒子們來，說：你們都來聚集，我好把你們日後必遇的事告訴你們。」（49:1）49 章是整卷創世記最古老、最難譯的詩歌之一，許多詞語意義不確定。49:10 的「細羅」有不同讀法（地名、人名「賜平安者」，或「他所屬的那一位」）。49:5-7 對西緬與利未的責備，指向 34 章的事（示劍的屠殺）。",
      en: "“Jacob called to his sons, and said: ‘Gather yourselves together, that I may tell you that which will happen to you in the days to come’” (49:1). Ch. 49 is among the oldest and hardest poems in Genesis to translate, with many words uncertain. “Shiloh” in 49:10 is read differently (a place, a person “the one who brings peace,” or “he to whom it belongs”). The rebuke of Simeon and Levi in 49:5–7 points back to ch. 34 (the massacre at Shechem)."
    },
    tip: {
      zh: "49 章是創世記最古老、最難譯的詩歌之一；49:10 的「細羅」有不同讀法；49:5-7 對西緬與利未的責備，指向 34 章的事。",
      en: "Ch. 49 is among the oldest and hardest poems in Genesis to translate; “Shiloh” in 49:10 is read differently; the rebuke of Simeon and Levi in 49:5–7 points back to ch. 34."
    },
    related: ["judah", "joseph", "ephraim_and_manasseh", "jacob"]
  },

  // ── 031 ──────────────────────────────────────────────────────────────────
  {
    id: "ephraim_and_manasseh", book: "genesis", no: 31, kind: "person", type: "love", rarity: 3,
    zh: "以法蓮與瑪拿西", en: "Ephraim and Manasseh",
    tag: { zh: "願神使你如以法蓮、瑪拿西一樣", en: "God Make You as Ephraim and as Manasseh" },
    role: { zh: "約瑟的兩個兒子，兩個支派（41:50-52；48）", en: "Joseph’s two sons, two tribes (41:50–52; ch. 48)" },
    ch: [41, 48],
    passages: ["41:50-52", "48:1-22"],
    moves: [
      { zh: "按在以法蓮的頭上", en: "His Right Hand on Ephraim", ref: "48:14",
        dzh: "以色列伸出右手來，按在以法蓮的頭上，又剪搭過左手來，按在瑪拿西的頭上。",
        den: "Israel stretched out his right hand, and laid it on Ephraim’s head, who was the younger, and his left hand on Manasseh’s head" },
      { zh: "我知道，我兒，我知道", en: "I Know, My Son, I Know", ref: "48:19",
        dzh: "我知道，我兒，我知道。他也必成為一族，也必昌大。",
        den: "I know, my son, I know. He also will become a people, and he also will be great." }
    ],
    traits: [
      { k: "strength", zh: "雅各把他們當作自己的兒子，與流便、西緬同列（48:5）", en: "Jacob adopts them as his own, ranking them with Reuben and Simeon (48:5)" },
      { k: "weakness", zh: "約瑟想糾正父親的手，被父親拒絕（48:17-19）", en: "Joseph tries to correct his father’s hands and is refused (48:17–19)" }
    ],
    lesson: {
      zh: "約瑟在埃及生了兩個兒子：「瑪拿西」（使我忘記），「以法蓮」（使我昌盛）（41:51-52）。雅各臨終時，把他們收為己子（48:5）。約瑟把長子瑪拿西帶到父親的右手邊；雅各卻伸出右手，按在次子以法蓮的頭上，剪搭著手。約瑟不喜悅，要挪開，雅各說：「我知道，我兒，我知道」（48:19）。這是創世記不斷出現的主題：神不照人的次序，常常揀選那「次子」。到今日，猶太人在安息日為兒子祝福，說：「願神使你如以法蓮、瑪拿西一樣」（48:20）。",
      en: "In Egypt Joseph has two sons: Manasseh (“making forget”) and Ephraim (“fruitful”) (41:51–52). As Jacob is dying he adopts them as his own (48:5). Joseph places the firstborn Manasseh at his father’s right hand; but Jacob crosses his hands, laying his right on the younger Ephraim’s head. Joseph is displeased and tries to move them; Jacob says, “I know, my son, I know” (48:19). It is a recurring theme in Genesis: God does not follow human order and often chooses the younger. To this day Jewish parents bless their sons on the Sabbath with “God make you as Ephraim and as Manasseh” (48:20)."
    },
    quote: { ref: "48:20",
      zh: "願神使你如以法蓮、瑪拿西一樣",
      en: "God make you as Ephraim and as Manasseh" },
    keyVerses: ["41:51", "41:52", "48:5", "48:14", "48:15", "48:16", "48:17", "48:19", "48:20"],
    intro: {
      zh: "「當日就給他們祝福說：以色列人要指著你們祝福說：願神使你如以法蓮、瑪拿西一樣。」（48:20）以法蓮後來成為北國以色列的主要支派，先知書常用「以法蓮」指整個北國。雅各把他們收為己子，所以約瑟支派分成兩個支派，利未沒有分地，因此仍是十二個支派。「次子勝過長子」是創世記的重複主題（以撒與以實瑪利、雅各與以掃、猶大與流便、以法蓮與瑪拿西）。",
      en: "“He blessed them that day, saying, ‘In you will Israel bless, saying, “God make you as Ephraim and as Manasseh”’” (48:20). Ephraim later became the main tribe of the northern kingdom, and the prophets often use “Ephraim” for the whole north. Jacob’s adoption of them divided Joseph’s tribe into two, so there are still twelve tribes since Levi gets no land. “The younger over the elder” is a repeated theme in Genesis (Isaac and Ishmael, Jacob and Esau, Judah and Reuben, Ephraim and Manasseh)."
    },
    tip: {
      zh: "以法蓮後來成為北國以色列的主要支派，先知書常用「以法蓮」指整個北國；「次子勝過長子」是創世記的重複主題。",
      en: "Ephraim later became the main tribe of the northern kingdom, and the prophets often use “Ephraim” for the whole north; “the younger over the elder” is a repeated theme in Genesis."
    },
    related: ["joseph", "jacob", "twelve_sons_of_israel", "isaac"]
  }

);
