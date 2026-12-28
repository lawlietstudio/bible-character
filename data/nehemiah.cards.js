// 聖經人物卡 · 尼希米記 (Nehemiah) — book info + cards.
// Verse text comes from data/nehemiah.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/nehemiah.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Ezra; Deuteronomy 23; Malachi) appear in prose only.
// Flagged rather than decided: the date and order of Ezra and Nehemiah; Nehemiah’s harsh measures (13:25); the list
// totals in chapter 7; and the dissolving/forbidding of mixed marriages.

window.BOOKS.push({
  id: "nehemiah",
  zh: "尼希米記", en: "Nehemiah", abbr: { zh: "尼", en: "Ne" },
  chapters: 13,
  order: 16, section: { zh: "歷史書", en: "History" },
  fan: ["joy_of_yahweh_is_your_strength", "one_hand_builds", "law_read_at_the_water_gate"],
  summary: {
    zh: "尼希米記寫王的酒政尼希米回耶路撒冷重建城牆。聽到城牆拆毀、百姓受辱，他哭泣禁食禱告（1 章），向亞達薛西王請假（2 章），全城各家分段修造（3 章）。面對嘲笑、威脅和陰謀，他們一手做工一手拿兵器（4 章）；他又處理同胞之間的高利貸（5 章），拒絕敵人設局（6 章）。城牆五十二天完工（6:15）。之後以斯拉在水門前宣讀律法，百姓哭泣又歡喜（8 章），認罪立約（9–10 章），行城牆告成禮（12 章）。尼希米第二次回來，整頓聖殿、安息日和婚姻問題（13 章）。",
    en: "Nehemiah tells how the king’s cupbearer returns to rebuild Jerusalem’s wall. Hearing of the broken wall and the people’s shame, he weeps, fasts and prays (ch. 1), asks Artaxerxes for leave (ch. 2), and families build it section by section (ch. 3). Against mockery, threats and plots they work with one hand and hold a weapon with the other (ch. 4); he deals with usury among kin (ch. 5) and refuses the enemy’s traps (ch. 6). The wall is finished in fifty-two days (6:15). Then Ezra reads the law at the Water Gate, the people weep and rejoice (ch. 8), confess and covenant (chs. 9–10) and dedicate the wall (ch. 12). On a second visit Nehemiah reforms temple, Sabbath and marriages (ch. 13)."
  },
  outline: [
    { zh: "聽見壞消息，禱告", en: "Bad news and prayer" },
    { zh: "向王請求；夜巡城牆", en: "The king’s leave; the night ride" },
    { zh: "各家分段修造", en: "Builders section by section" },
    { zh: "譏笑、威脅與防備", en: "Mockery, threats and guards" },
    { zh: "高利貸與省長的榜樣", en: "Usury and the governor’s example" },
    { zh: "陰謀與城牆完工", en: "Plots; the wall finished" },
    { zh: "安置守門與歸回名單", en: "Guards and the returned list" },
    { zh: "宣讀律法；住棚節", en: "The law read; Booths" },
    { zh: "認罪禱告", en: "The great confession" },
    { zh: "簽約立誓", en: "The sealed covenant" },
    { zh: "住在聖城", en: "Settling in the holy city" },
    { zh: "祭司利未人；告成禮", en: "Priests and Levites; dedication" },
    { zh: "尼希米的整頓", en: "Nehemiah’s reforms" }
  ],
  notes: {
    zh: "小提示：以斯拉記和尼希米記原是一卷。尼希米在亞達薛西一世二十年（公元前 445 年）回耶路撒冷，做省長十二年（5:14），後來又回來（13:6-7）。本書很多內容是尼希米的第一人稱回憶錄。他雷厲風行，13:25 打人拔頭髮的舉動今天讀來很難接受；這是記述，不是叫人效法。讀時留意「記念我」這句反覆出現的短禱。",
    en: "Good to know: Ezra and Nehemiah were originally one book. Nehemiah comes to Jerusalem in Artaxerxes I’s twentieth year (445 BC), governs twelve years (5:14) and later returns (13:6–7). Much is his first-person memoir. He acts forcefully, and striking and pulling hair in 13:25 is hard to read today: it is narrated, not commended for imitation. Watch for his repeated short prayer, “Remember me.”"
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "nehemiah_weeps_and_prays", book: "nehemiah", no: 1, kind: "person", type: "faith", rarity: 4,
    zh: "尼希米", en: "Nehemiah",
    tag: { zh: "先哭，再禱告", en: "Weep, Then Pray" },
    role: { zh: "在波斯宮中的王的酒政（1 章）", en: "Cupbearer in the Persian court (ch. 1)" },
    ch: [1],
    passages: ["1:1-11"],
    moves: [
      { zh: "坐下哭泣", en: "Sitting in Tears", ref: "1:4",
        dzh: "就坐下哭泣，悲哀幾日",
        den: "I sat down and wept, and mourned several days" },
      { zh: "求王面前蒙恩", en: "Favor Before the King", ref: "1:11",
        dzh: "使你僕人現今亨通，在王面前蒙恩。",
        den: "please prosper your servant today, and grant him mercy in the sight of this man" }
    ],
    traits: [
      { k: "strength", zh: "關心遠方同胞的苦況（1:2-3）", en: "Cares for people far away (1:2–3)" },
      { k: "identity", zh: "「我與我父家都有罪了」（1:6）", en: "Includes himself: “I and my father’s house have sinned” (1:6)" }
    ],
    lesson: {
      zh: "身在書珊城宮中的尼希米問起耶路撒冷，聽到城牆拆毀、城門被焚。他沒有立刻行動，先哭泣、禁食、禱告（1:4）。禱告裡有稱頌、認罪、引用摩西的應許（申 30 章），最後求亨通。禱告持續了幾個月（基斯流月到尼散月）。真正的行動常從被一件事打動、並帶到神面前開始。",
      en: "In the palace at Susa Nehemiah asks about Jerusalem and hears the wall is broken and the gates burned. He does not rush to act; he weeps, fasts and prays (1:4). His prayer praises, confesses, quotes Moses’ promise (Deut 30) and ends asking for success. Months pass, from Kislev to Nisan. Real action often starts with being moved by something and bringing it to God."
    },
    quote: { ref: "1:4",
      zh: "在天上的神面前禁食祈禱",
      en: "I fasted and prayed before the God of heaven" },
    keyVerses: ["1:2", "1:3", "1:4", "1:6", "1:9", "1:11"],
    intro: {
      zh: "「坐下哭泣。」（1:4）一件事打動了他的心。",
      en: "“I sat down and wept” (1:4): one report breaks his heart."
    },
    tip: {
      zh: "禱告中引用申命記 30:1-5。",
      en: "His prayer draws on Deuteronomy 30:1–5."
    },
    related: ["cupbearer_before_the_king", "rise_up_and_build"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "cupbearer_before_the_king", book: "nehemiah", no: 2, kind: "other", type: "wisdom", rarity: 3,
    zh: "王面前的默禱", en: "A Prayer Before the King",
    tag: { zh: "先默禱，才回答", en: "Pray, Then Answer" },
    role: { zh: "尼希米向王請求差遣（2:1–10）", en: "Nehemiah asks to be sent (2:1–10)" },
    ch: [2],
    passages: ["2:1-10"],
    moves: [
      { zh: "箭頭禱告", en: "An Arrow Prayer", ref: "2:4",
        dzh: "於是我默禱天上的神。",
        den: "So I prayed to the God of heaven." },
      { zh: "王就允准", en: "The King Agrees", ref: "2:8",
        dzh: "王就允准我，因我神施恩的手幫助我。",
        den: "The king granted my requests, because of the good hand of my God on me." }
    ],
    traits: [
      { k: "strength", zh: "有禱告，也有具體清單：詔書、木料（2:7-8）", en: "Prays and also plans: letters, timber (2:7–8)" },
      { k: "identity", zh: "帶著軍隊護送（2:9）", en: "Travels with a military escort (2:9)" }
    ],
    lesson: {
      zh: "王問他為何愁容，他懼怕卻照實說。王問要甚麼，他先默禱天上的神，然後清楚地請求回猶大重建，並要通行詔書和木料（2:4-8）。短短一瞬的禱告，加上早已想好的計劃。神的手幫助，也用王的權柄。禱告和籌劃可以同時進行。",
      en: "Asked why he looks sad, he is afraid but answers truthfully. When the king asks what he wants, he prays silently, then asks clearly to go and rebuild, with letters of passage and timber (2:4–8). An instant of prayer meets a plan already thought through. God’s good hand works through royal authority. Prayer and planning go together."
    },
    quote: { ref: "2:4",
      zh: "我默禱天上的神",
      en: "I prayed to the God of heaven" },
    keyVerses: ["2:2", "2:3", "2:4", "2:5", "2:8", "2:9"],
    intro: {
      zh: "問與答之間，一句默禱（2:4）。",
      en: "Between question and answer, a silent prayer (2:4)."
    },
    tip: {
      zh: "波斯王面前愁容是冒險的。",
      en: "Looking sad before a Persian king was risky."
    },
    related: ["nehemiah_weeps_and_prays", "rise_up_and_build"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "rise_up_and_build", book: "nehemiah", no: 3, kind: "other", type: "vision", rarity: 4,
    zh: "起來建造", en: "Let Us Rise and Build",
    tag: { zh: "夜巡之後的呼召", en: "A Call After a Night Ride" },
    role: { zh: "暗中察看，然後號召百姓（2:11–20）", en: "A secret inspection, then a summons (2:11–20)" },
    ch: [2],
    passages: ["2:11-20"],
    moves: [
      { zh: "心裡的負擔", en: "Quietly in His Heart", ref: "2:12",
        dzh: "但神使我心裡要為耶路撒冷做甚麼事，我並沒有告訴人。",
        den: "I didn’t tell anyone what my God put into my heart to do for Jerusalem." },
      { zh: "起來建造", en: "Rise and Build", ref: "2:18",
        dzh: "他們就說：「我們起來建造吧！」",
        den: "They said, “Let’s rise up and build.”" }
    ],
    traits: [
      { k: "strength", zh: "先察看實況，再開口（2:13-15）", en: "Looks before he speaks (2:13–15)" },
      { k: "identity", zh: "參巴拉等人嗤笑（2:19）", en: "Sanballat and friends mock (2:19)" }
    ],
    lesson: {
      zh: "到耶路撒冷三天後，他夜間騎著一匹牲口察看城牆，連官長都不知道。看清楚了才召眾人：我們遭的難你們看見了，來建造（2:17）。他講神的手和王的話，百姓回應：起來建造吧！面對嘲笑，他回答：天上的神必使我們亨通。好的領導先做功課，再分享異象。",
      en: "Three days after arriving he rides out by night on one animal to view the wall, and not even the officials know. Only then does he gather them: you see our trouble; come, let us build (2:17). He tells of God’s hand and the king’s words, and they answer, “Let’s rise up and build.” To mockers he replies that the God of heaven will prosper them. Good leaders study first, then share the vision."
    },
    quote: { ref: "2:20",
      zh: "天上的神必使我們亨通",
      en: "The God of heaven will prosper us." },
    keyVerses: ["2:12", "2:13", "2:17", "2:18", "2:19", "2:20"],
    intro: {
      zh: "「我們起來建造吧！」（2:18）一句回應改變了城。",
      en: "“Let’s rise up and build” (2:18): a reply that changes a city."
    },
    tip: {
      zh: "地名：谷門、糞廠門、泉門（2:13-14）。",
      en: "Note the gates: Valley, Dung and Fountain (2:13–14)."
    },
    related: ["each_beside_his_house", "sanballat_mocks"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "each_beside_his_house", book: "nehemiah", no: 4, kind: "other", type: "harvest", rarity: 3,
    zh: "各在自己門前", en: "Each Beside His House",
    tag: { zh: "一段一段修", en: "Section by Section" },
    role: { zh: "祭司、匠人、婦女一起分段築牆（3 章）", en: "Priests, craftsmen and daughters build sections (ch. 3)" },
    ch: [3],
    passages: ["3:1-32"],
    moves: [
      { zh: "父女同工", en: "A Man and His Daughters", ref: "3:12",
        dzh: "沙龍和他的女兒們修造。",
        den: "he and his daughters, made repairs." },
      { zh: "各對自家", en: "Facing Home", ref: "3:28",
        dzh: "眾祭司各對自己的房屋修造。",
        den: "the priests made repairs, everyone across from his own house." }
    ],
    traits: [
      { k: "weakness", zh: "提哥亞的貴冑不肯出力（3:5）", en: "The Tekoite nobles won’t put their necks to it (3:5)" },
      { k: "strength", zh: "各行各業一起（3:8、31-32）", en: "Goldsmiths, perfumers, merchants join in (3:8, 31–32)" }
    ],
    lesson: {
      zh: "第 3 章像一張施工名單：大祭司建羊門，金匠、香料商、官長和他女兒們各負責一段。許多人修自己住處對面的牆，切身相關，做得用心。名單也記下不肯出力的貴冑。大工程常靠許多人各做一小段。神的工作不分祭司和匠人。",
      en: "Chapter 3 reads like a work roster: the high priest builds the Sheep Gate, and goldsmiths, perfumers, a district ruler and his daughters each take a length. Many repair the wall opposite their own homes, so it matters to them. It also records the nobles who would not help. Big works are done by many people each taking a short stretch; God’s work spans priest and craftsman."
    },
    quote: { ref: "3:28",
      zh: "各對自己的房屋修造",
      en: "everyone across from his own house" },
    keyVerses: ["3:1", "3:5", "3:8", "3:12", "3:28", "3:32"],
    intro: {
      zh: "「各對自己的房屋。」（3:28）從自己門前開始。",
      en: "“Across from his own house” (3:28): start on your own doorstep."
    },
    tip: {
      zh: "羊門起，繞城一圈回到羊門（3:1、32）。",
      en: "The circuit runs from the Sheep Gate round to the Sheep Gate (3:1, 32)."
    },
    related: ["rise_up_and_build", "one_hand_builds"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "sanballat_mocks", book: "nehemiah", no: 5, kind: "other", type: "scheme", rarity: 3,
    zh: "嗤笑與圍攻", en: "Mockery and Plots",
    tag: { zh: "狐狸上去也倒", en: "A Fox Could Knock It Down" },
    role: { zh: "參巴拉、多比雅的嘲諷與暗算（4:1–9）", en: "Sanballat and Tobiah jeer and plot (4:1–9)" },
    ch: [4],
    passages: ["4:1-12"],
    moves: [
      { zh: "狐狸的笑話", en: "The Fox Joke", ref: "4:3",
        dzh: "他們所修造的石牆，就是狐狸上去也必跐倒。",
        den: "What they are building, if a fox climbed up it, he would break down their stone wall." },
      { zh: "禱告和看守", en: "Pray and Watch", ref: "4:9",
        dzh: "我們禱告我們的神，又因他們的緣故，就派人看守",
        den: "we made our prayer to our God, and set a watch against them day and night" }
    ],
    traits: [
      { k: "strength", zh: "禱告和守望同時進行（4:9）", en: "Prayer and watchmen together (4:9)" },
      { k: "weakness", zh: "百姓也有氣力衰敗、想放棄的聲音（4:10）", en: "Builders grow tired and discouraged (4:10)" }
    ],
    lesson: {
      zh: "敵人先嘲笑：軟弱的猶大人能一天成功嗎？牆狐狸一上就倒。尼希米向神傾訴（4:4-5，是很直接的禱告），百姓照樣專心做工，牆升到一半。敵人改為暗算，猶大人則禱告加看守。內部也有洩氣的聲音。抵擋攔阻，需要祈求，也需要具體部署。",
      en: "First the enemy mocks: can feeble Jews finish in a day? A fox would topple their wall. Nehemiah pours it out to God in a blunt prayer (4:4–5), and the people keep working until the wall reaches half height. Then the enemy turns to plots, and Judah both prays and posts a watch. There is weariness within too. Facing opposition takes prayer and practical arrangement."
    },
    quote: { ref: "4:6",
      zh: "因為百姓專心做工",
      en: "for the people had a mind to work" },
    keyVerses: ["4:1", "4:2", "4:3", "4:6", "4:8", "4:9"],
    intro: {
      zh: "嘲笑之下，牆仍高起來（4:6）。",
      en: "Under mockery the wall still rises (4:6)."
    },
    tip: {
      zh: "4:4-5 的禱告很激烈，可與詩篇中的咒詛詩對照。",
      en: "4:4–5 is fierce; compare the imprecatory psalms."
    },
    related: ["one_hand_builds", "i_am_doing_a_great_work"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "one_hand_builds", book: "nehemiah", no: 6, kind: "other", type: "power", rarity: 5,
    zh: "一手做工一手持械", en: "One Hand Builds, One Holds",
    tag: { zh: "記念大而可畏的主", en: "Remember the Great Lord" },
    role: { zh: "邊做工邊防守（4:13–23）", en: "Building under arms (4:13–23)" },
    ch: [4],
    passages: ["4:13-23"],
    moves: [
      { zh: "不要怕", en: "Do Not Fear", ref: "4:14",
        dzh: "不要怕他們！當記念主是大而可畏的。",
        den: "Don’t be afraid of them! Remember the Lord, who is great and awesome" },
      { zh: "一手工一手刀", en: "Trowel and Sword", ref: "4:17",
        dzh: "都一手做工一手拿兵器。",
        den: "everyone with one of his hands did the work, and with the other held his weapon." }
    ],
    traits: [
      { k: "strength", zh: "角聲為號，一處有事各處支援（4:19-20）", en: "A trumpet call brings help to any spot (4:19–20)" },
      { k: "identity", zh: "日夜不解衣（4:23）", en: "Stay dressed day and night (4:23)" }
    ],
    lesson: {
      zh: "尼希米按宗族在城牆後佈防，然後提醒：不要怕，記念主大而可畏，為家人爭戰（4:14）。仇敵知道被識破，沒有來攻。此後一半人做工、一半人持械，扛抬的一手做工一手拿兵器，吹角的跟在他旁邊。「我們的神必為我們爭戰」（4:20）和人的防備並行。建造和守護，常是同一件事。",
      en: "Nehemiah posts families behind the wall and tells them not to be afraid but to remember the great and awesome Lord and fight for their families (4:14). Seeing their plot known, the enemy does not come. From then on half work and half stand armed, carriers hold a weapon in one hand, and the trumpeter stays by his side. “Our God will fight for us” (4:20) goes with human watchfulness. Building and guarding are often one task."
    },
    quote: { ref: "4:20",
      zh: "我們的神必為我們爭戰",
      en: "Our God will fight for us." },
    keyVerses: ["4:13", "4:14", "4:16", "4:17", "4:20", "4:23"],
    intro: {
      zh: "一手瓦刀，一手兵器（4:17）。",
      en: "Trowel in one hand, weapon in the other (4:17)."
    },
    tip: {
      zh: "司布真曾以《劍與鏝》命名他的刊物。",
      en: "Spurgeon named his magazine The Sword and the Trowel from this."
    },
    related: ["sanballat_mocks", "each_beside_his_house", "wall_in_fifty_two_days"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "stop_the_usury", book: "nehemiah", no: 7, kind: "other", type: "love", rarity: 4,
    zh: "停止取利", en: "Stop the Usury",
    tag: { zh: "把田地還給弟兄", en: "Give Back the Fields" },
    role: { zh: "窮人呼號，尼希米當面斥責貴冑（5:1–13）", en: "The poor cry out and the nobles are confronted (5:1–13)" },
    ch: [5],
    passages: ["5:1-13"],
    moves: [
      { zh: "當面斥責", en: "Confronting the Rich", ref: "5:7",
        dzh: "你們各人向弟兄取利！",
        den: "“You exact usury, everyone of his brother.”" },
      { zh: "應許歸還", en: "A Promise to Restore", ref: "5:12",
        dzh: "我們必歸還，不再向他們索要，必照你的話行。",
        den: "“We will restore them, and will require nothing of them.”" }
    ],
    traits: [
      { k: "strength", zh: "自己以身作則停止放貸取利（5:10）", en: "Stops lending at interest himself (5:10)" },
      { k: "identity", zh: "律法禁止向弟兄取利（出 22:25；利 25）", en: "The law forbade interest from kin (Exod 22:25; Lev 25)" }
    ],
    lesson: {
      zh: "築牆期間，百姓呼號：典了田地、賣兒女為奴才能吃飯。壓迫他們的是自己的同胞。尼希米「甚發怒」，先心裡籌劃，再當眾責備：你們行事不當敬畏神嗎（5:9）？他也承認自己放債，建議大家一起免利、歸還田產，又叫他們起誓。敬拜的重建若不包括對弟兄公平，便是空的。",
      en: "In the middle of the building the people cry out: they have mortgaged land and sold children into bondage to eat, and their oppressors are their own kin. Nehemiah is very angry, takes counsel with himself and rebukes publicly: should you not walk in the fear of God (5:9)? Admitting he lends too, he proposes that all drop interest and restore property, and makes them swear. A rebuilding that leaves out fairness to kin is hollow."
    },
    quote: { ref: "5:9",
      zh: "你們行事不當敬畏我們的神嗎",
      en: "Shouldn’t you walk in the fear of our God" },
    keyVerses: ["5:5", "5:7", "5:9", "5:11", "5:12", "5:13"],
    intro: {
      zh: "牆外有敵人，牆內也有壓迫（5:1）。",
      en: "Enemies without, oppression within (5:1)."
    },
    tip: {
      zh: "對照阿摩司書對欺壓窮人的責備。",
      en: "Compare Amos on oppression of the poor."
    },
    related: ["governor_without_pay", "one_hand_builds"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "governor_without_pay", book: "nehemiah", no: 8, kind: "other", type: "wisdom", rarity: 3,
    zh: "不吃俸祿的省長", en: "A Governor Without the Pay",
    tag: { zh: "因敬畏神不這樣行", en: "Because of the Fear of God" },
    role: { zh: "十二年不取省長的供應（5:14–19）", en: "Twelve years without the governor’s allowance (5:14–19)" },
    ch: [5],
    passages: ["5:14-19"],
    moves: [
      { zh: "敬畏神不效法", en: "Not Like the Others", ref: "5:15",
        dzh: "但我因敬畏神不這樣行。",
        den: "but I didn’t do so, because of the fear of God." },
      { zh: "不加重擔", en: "Lightening the Load", ref: "5:18",
        dzh: "我並不要省長的俸祿，因為百姓服役甚重。",
        den: "I didn’t demand the governor’s pay, because the bondage was heavy on this people." }
    ],
    traits: [
      { k: "strength", zh: "親自做工，不置田產（5:16）", en: "Works on the wall and buys no land (5:16)" },
      { k: "identity", zh: "一百五十人與他同桌（5:17）", en: "Feeds a hundred and fifty at his table (5:17)" }
    ],
    lesson: {
      zh: "從前的省長向百姓索取糧、酒、銀子，僕人又欺壓人。尼希米十二年沒有吃省長俸祿，恆心修牆、不置田地，還自掏腰包供人吃飯。原因兩個：敬畏神、百姓擔子太重。最後他求：「我的神啊，求你記念我」（5:19）。權利不一定要用盡；領袖可以為人放下。",
      en: "Former governors took bread, wine and silver, and their servants lorded over the people. For twelve years Nehemiah ate none of the governor’s allowance, kept at the wall, bought no land and fed people at his own cost, for two reasons: the fear of God and the heavy burden on the people. Then he prays, “Remember me, my God” (5:19). Rights need not be used to the full; leaders can lay them down."
    },
    quote: { ref: "5:19",
      zh: "我的神啊，求你記念我",
      en: "Remember to me, my God, for good" },
    keyVerses: ["5:14", "5:15", "5:16", "5:17", "5:18", "5:19"],
    intro: {
      zh: "「因敬畏神不這樣行。」（5:15）品格先於權利。",
      en: "“I didn’t do so, because of the fear of God” (5:15): character before entitlement."
    },
    tip: {
      zh: "對照哥林多前書 9 章保羅放下權利。",
      en: "Compare Paul laying down rights in 1 Corinthians 9."
    },
    related: ["stop_the_usury", "i_am_doing_a_great_work"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "i_am_doing_a_great_work", book: "nehemiah", no: 9, kind: "other", type: "faith", rarity: 5,
    zh: "我不能下去", en: "I Cannot Come Down",
    tag: { zh: "我現在辦理大工", en: "Doing a Great Work" },
    role: { zh: "拒絕敵人設局與假先知（6:1–14）", en: "Refusing traps and a false prophet (6:1–14)" },
    ch: [6],
    passages: ["6:1-14"],
    moves: [
      { zh: "不停工", en: "Not Stopping", ref: "6:3",
        dzh: "我現在辦理大工，不能下去。",
        den: "I am doing a great work, so that I can’t come down." },
      { zh: "豈要逃跑", en: "Should I Flee?", ref: "6:11",
        dzh: "像我這樣的人豈要逃跑呢？",
        den: "Should a man like me flee?" }
    ],
    traits: [
      { k: "strength", zh: "同一個答覆，四次不變（6:4）", en: "Gives the same answer four times (6:4)" },
      { k: "identity", zh: "識破被收買的預言（6:12-13）", en: "Sees through a hired prophecy (6:12–13)" }
    ],
    lesson: {
      zh: "敵人邀他到阿挪平原相會，想害他；他說在辦大工不能下去。第五次用公開的信造謠他要作王。他直指是捏造，並禱告求神堅固雙手。又有人勸他躲進聖殿，他知道那是被收買的話，不肯因懼怕而犯律法。分辨甚麼值得回應、甚麼要忽略，是一種智慧。專注本身是抵抗。",
      en: "His enemies invite him to meet on the plain of Ono, meaning harm; he answers that he is doing a great work and cannot come down. A fifth time they send an open letter spreading the rumour that he means to be king. He calls it invention and prays for strength. Someone urges him to hide in the temple; he sees it is bought talk and will not break the law out of fear. Knowing what deserves an answer is wisdom; focus itself resists."
    },
    quote: { ref: "6:9",
      zh: "神啊，求你堅固我的手",
      en: "But now, strengthen my hands." },
    keyVerses: ["6:3", "6:8", "6:9", "6:11", "6:12", "6:14"],
    intro: {
      zh: "「焉能停工下去呢？」（6:3）學會說「不」。",
      en: "“Why should the work cease?” (6:3): learning to say no."
    },
    tip: {
      zh: "非祭司不可進聖所（民 18:7），故 6:11 不肯進殿。",
      en: "Laymen could not enter the sanctuary (Num 18:7), hence 6:11."
    },
    related: ["sanballat_mocks", "wall_in_fifty_two_days"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "wall_in_fifty_two_days", book: "nehemiah", no: 10, kind: "other", type: "harvest", rarity: 4,
    zh: "五十二天完工", en: "Finished in Fifty-Two Days",
    tag: { zh: "出乎我們的神", en: "Done by Our God" },
    role: { zh: "城牆完成，敵人驚懼（6:15–19；7:1–4）", en: "The wall done and foes alarmed (6:15–19; 7:1–4)" },
    ch: [6, 7],
    passages: ["6:15-19", "7:1-4"],
    moves: [
      { zh: "以祿月完工", en: "Done in Elul", ref: "6:15",
        dzh: "以祿月二十五日，城牆修完了，共修了五十二天。",
        den: "So the wall was finished in the twenty-fifth day of Elul, in fifty-two days." },
      { zh: "敵人也看出", en: "Even Foes Could See", ref: "6:16",
        dzh: "因為見這工作完成是出乎我們的神。",
        den: "for they perceived that this work was done by our God." }
    ],
    traits: [
      { k: "weakness", zh: "貴冑仍與多比雅通信（6:17-19）", en: "Nobles still write to Tobiah (6:17–19)" },
      { k: "strength", zh: "派忠信敬畏神的人管城（7:2）", en: "Gives the city to faithful, God-fearing men (7:2)" }
    ],
    lesson: {
      zh: "荒廢百多年的城牆，五十二天修完。連周圍的敵人也懼怕，因看出這工作出乎神。內部仍有人與敵人聯姻通信，問題沒有立刻消失。尼希米安置守門、歌唱的、利未人，派弟兄哈拿尼和忠信的哈拿尼雅管理城。建成之後，看守和管理同樣重要。",
      en: "A wall long in ruins is finished in fifty-two days, and even the surrounding enemies lose confidence, seeing God’s hand. Within, some nobles still correspond with Tobiah, so troubles do not vanish. Nehemiah appoints gatekeepers, singers and Levites and puts his brother Hanani and the faithful Hananiah over the city. After building, keeping and governing matter as much."
    },
    quote: { ref: "6:16",
      zh: "是出乎我們的神",
      en: "this work was done by our God" },
    keyVerses: ["6:15", "6:16", "6:17", "7:1", "7:2", "7:4"],
    intro: {
      zh: "五十二天（6:15）：同心專一的果子。",
      en: "Fifty-two days (6:15): the fruit of united focus."
    },
    tip: {
      zh: "公元前 445 年以祿月完工。",
      en: "Finished in the month of Elul, 445 BC."
    },
    related: ["i_am_doing_a_great_work", "dedication_of_the_wall"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "law_read_at_the_water_gate", book: "nehemiah", no: 11, kind: "other", type: "wisdom", rarity: 5,
    zh: "水門前讀律法", en: "The Law at the Water Gate",
    tag: { zh: "講明意思", en: "Giving the Sense" },
    role: { zh: "以斯拉從清早讀到晌午（8:1–8）", en: "Ezra reads from dawn to noon (8:1–8)" },
    ch: [8],
    passages: ["8:1-8"],
    moves: [
      { zh: "半天聆聽", en: "A Morning of Listening", ref: "8:3",
        dzh: "從清早到晌午",
        den: "from early morning until midday" },
      { zh: "清楚講解", en: "Plain Explanation", ref: "8:8",
        dzh: "講明意思，使百姓明白所念的。",
        den: "they gave the sense, so that they understood the reading." }
    ],
    traits: [
      { k: "strength", zh: "利未人分組幫助人明白（8:7-8）", en: "Levites help people understand (8:7–8)" },
      { k: "identity", zh: "百姓主動要求（8:1）", en: "The people themselves ask for the reading (8:1)" }
    ],
    lesson: {
      zh: "百姓如同一人聚集，請以斯拉帶律法書來。他站在木台上展開書，眾人站起來、舉手應「阿們」。利未人念得清楚、講明意思，使百姓明白。男女和聽得懂的兒童都在場。神的話不只是被讀出，而是被聽懂；這是復興的核心。",
      en: "The people gather as one and ask Ezra to bring the law. Standing on a wooden platform he opens the book; all stand, raise hands and say “Amen.” The Levites read clearly and give the sense so that people understand. Men, women and all who could understand are there. God’s word is not only read out but understood: the heart of renewal."
    },
    quote: { ref: "8:8",
      zh: "使百姓明白所念的",
      en: "so that they understood the reading" },
    keyVerses: ["8:1", "8:2", "8:3", "8:5", "8:6", "8:8"],
    intro: {
      zh: "「眾民側耳而聽。」（8:3）",
      en: "“The ears of all the people were attentive” (8:3)."
    },
    tip: {
      zh: "猶太傳統視為會堂讀經的先河。",
      en: "Jewish tradition sees here the roots of synagogue reading."
    },
    related: ["joy_of_yahweh_is_your_strength", "booths_on_every_roof"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "joy_of_yahweh_is_your_strength", book: "nehemiah", no: 12, kind: "other", type: "love", rarity: 6,
    zh: "喜樂是力量", en: "Joy Is Your Strength",
    tag: { zh: "因靠耶和華的喜樂", en: "The Joy of Yahweh" },
    role: { zh: "哭泣的百姓被勸去慶祝與分享（8:9–12）", en: "Weeping people are sent to feast and share (8:9–12)" },
    ch: [8],
    passages: ["8:9-12"],
    moves: [
      { zh: "不要哭泣", en: "Don’t Mourn", ref: "8:9",
        dzh: "不要悲哀哭泣。",
        den: "Don’t mourn, nor weep." },
      { zh: "明白而歡喜", en: "Joy From Understanding", ref: "8:12",
        dzh: "大大快樂，因為他們明白所教訓他們的話。",
        den: "to celebrate, because they had understood the words that were declared to them." }
    ],
    traits: [
      { k: "strength", zh: "喜樂要分給沒有預備的人（8:10）", en: "Joy shares with those who have nothing ready (8:10)" },
      { k: "identity", zh: "哭泣出於真誠悔意（8:9）", en: "The tears come from real conviction (8:9)" }
    ],
    lesson: {
      zh: "百姓聽律法就哭，看見自己遠離神。尼希米、以斯拉和利未人說：今天是聖日，不要憂愁；去吃肥美的、喝甘甜的，分給沒有預備的，因為靠耶和華而得的喜樂是你們的力量（8:10）。喜樂不是否認罪，下章就有認罪；而是先記念神是誰。明白神的話帶來快樂，快樂又帶來分享。",
      en: "Hearing the law, the people weep at how far they have strayed. Nehemiah, Ezra and the Levites say: today is holy, do not grieve; eat the fat, drink the sweet and send portions to those with nothing, for the joy of Yahweh is your strength (8:10). Joy does not deny sin, since confession follows in the next chapter; it first remembers who God is. Understanding God’s word brings gladness, and gladness brings sharing."
    },
    quote: { ref: "8:10",
      zh: "靠耶和華而得的喜樂是你們的力量",
      en: "the joy of Yahweh is your strength" },
    keyVerses: ["8:9", "8:10", "8:11", "8:12"],
    intro: {
      zh: "哭聲中一句勸勉（8:10）：喜樂是力量。",
      en: "Amid tears, one word of counsel (8:10): joy is strength."
    },
    tip: {
      zh: "留意喜樂與分享緊連。",
      en: "Notice how joy and sharing belong together."
    },
    related: ["law_read_at_the_water_gate", "you_are_a_forgiving_god"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "booths_on_every_roof", book: "nehemiah", no: 13, kind: "other", type: "harvest", rarity: 2,
    zh: "屋頂上的棚", en: "Booths on the Roofs",
    tag: { zh: "久未如此", en: "Not Done Like This for Ages" },
    role: { zh: "照律法書重守住棚節（8:13–18）", en: "Keeping Booths again by the book (8:13–18)" },
    ch: [8],
    passages: ["8:13-18"],
    moves: [
      { zh: "各處搭棚", en: "Booths Everywhere", ref: "8:16",
        dzh: "各人在自己的房頂上，或院內",
        den: "everyone on the roof of his house, in their courts" },
      { zh: "大大喜樂", en: "Great Gladness", ref: "8:17",
        dzh: "於是眾人大大喜樂。",
        den: "There was very great gladness." }
    ],
    traits: [
      { k: "strength", zh: "聽了就照做（8:15-16）", en: "They hear and act at once (8:15–16)" },
      { k: "identity", zh: "紀念曠野住棚（利 23:42-43）", en: "Recalls the wilderness shelters (Lev 23:42–43)" }
    ],
    lesson: {
      zh: "次日族長們聚集細讀律法，發現七月要住棚。百姓立刻上山取樹枝，在屋頂、院內、聖殿院、寬闊處搭棚，住在裡面。從約書亞以後沒有這樣行過，眾人大大喜樂；以斯拉天天念律法書。聽了就做，順服帶來喜樂。",
      en: "Next day the family heads study further and find that in the seventh month they should live in booths. The people fetch branches and build shelters on roofs, in courts, temple courts and squares. It had not been done so since Joshua, and there is very great gladness; Ezra reads daily. Hearing and doing, obedience brings joy."
    },
    quote: { ref: "8:17",
      zh: "以色列人沒有這樣行",
      en: "the children of Israel had not done so" },
    keyVerses: ["8:13", "8:14", "8:16", "8:17", "8:18"],
    intro: {
      zh: "滿城綠棚（8:16）。",
      en: "A city full of green shelters (8:16)."
    },
    tip: {
      zh: "住棚節的規定見利未記 23:33-43。",
      en: "The rule is in Leviticus 23:33–43."
    },
    related: ["law_read_at_the_water_gate", "joy_of_yahweh_is_your_strength"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "you_are_a_forgiving_god", book: "nehemiah", no: 14, kind: "other", type: "faith", rarity: 4,
    zh: "樂意饒恕的神", en: "A God Ready to Pardon",
    tag: { zh: "有恩典有憐憫", en: "Gracious and Merciful" },
    role: { zh: "利未人回顧歷史的長禱（9 章）", en: "The Levites’ long prayer retelling history (ch. 9)" },
    ch: [9],
    passages: ["9:1-37"],
    moves: [
      { zh: "惟獨你", en: "You Alone", ref: "9:6",
        dzh: "你，惟獨你是耶和華！",
        den: "You are Yahweh, even you alone." },
      { zh: "不全然滅絕", en: "Not a Full End", ref: "9:31",
        dzh: "然而你大發憐憫，不全然滅絕他們",
        den: "Nevertheless in your manifold mercies you did not make a full end of them" }
    ],
    traits: [
      { k: "strength", zh: "從創造說到當下，看見神的一貫（9:6-37）", en: "Traces God’s faithfulness from creation to today (9:6–37)" },
      { k: "identity", zh: "以禁食麻衣認罪（9:1）", en: "Fasting in sackcloth (9:1)" }
    ],
    lesson: {
      zh: "百姓禁食穿麻衣，念律法四分之一天，認罪敬拜又四分之一天。長禱告從創造、亞伯拉罕、出埃及、西奈、曠野、進迦南一路講到被擄。一個旋律反覆出現：列祖硬頸，神仍憐憫。這使他們在「我們作了奴僕」的現實中（9:36），仍敢立約。回顧歷史能讓人謙卑又有盼望。",
      en: "The people fast in sackcloth, read the law for a quarter of the day and confess for another. The long prayer runs from creation, Abraham, the exodus, Sinai, the wilderness and Canaan to the exile. One refrain returns: the fathers stiffened their necks, yet God showed mercy. So even in “we are servants today” (9:36) they dare to make a covenant. Remembering history humbles and gives hope."
    },
    quote: { ref: "9:17",
      zh: "但你是樂意饒恕人，有恩典，有憐憫",
      en: "you are a God ready to pardon, gracious and merciful" },
    keyVerses: ["9:6", "9:7", "9:17", "9:31", "9:36"],
    intro: {
      zh: "「然而你大發憐憫。」（9:31）全禱告的支點。",
      en: "“Nevertheless in your manifold mercies” (9:31): the hinge of the prayer."
    },
    tip: {
      zh: "對照出埃及記 34:6。",
      en: "Compare Exodus 34:6."
    },
    related: ["the_sealed_covenant", "joy_of_yahweh_is_your_strength"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "the_sealed_covenant", book: "nehemiah", no: 15, kind: "other", type: "faith", rarity: 2,
    zh: "簽名的約", en: "The Sealed Covenant",
    tag: { zh: "不離棄神的殿", en: "We Will Not Forsake" },
    role: { zh: "首領、祭司、百姓立書面的約（9:38–10 章）", en: "Leaders and people put a covenant in writing (9:38–ch. 10)" },
    ch: [9, 10],
    passages: ["9:38", "10:28-39"],
    moves: [
      { zh: "寫在冊上", en: "Put in Writing", ref: "9:38",
        dzh: "我們立確實的約，寫在冊上。",
        den: "we make a sure covenant, and write it" },
      { zh: "遵行誡命", en: "To Keep the Law", ref: "10:29",
        dzh: "謹守遵行耶和華─我們主的一切誡命、典章、律例",
        den: "to observe and do all the commandments of Yahweh our Lord" }
    ],
    traits: [
      { k: "strength", zh: "承諾具體：婚姻、安息日、奉獻（10:30-39）", en: "Concrete pledges: marriage, Sabbath, offerings (10:30–39)" },
      { k: "identity", zh: "首領先簽名（10:1-27）", en: "Leaders sign first (10:1–27)" }
    ],
    lesson: {
      zh: "認罪之後，他們立約寫下來，首領簽名，百姓起誓。內容很具體：不與外邦通婚、守安息日和安息年、為聖殿納銀、獻柴和初熟之物、十分之一。末尾說「我們就不離棄我們神的殿」。好的決心需要變成具體行動，並讓人一起見證。後面第 13 章顯示，寫下的約也要持續守。",
      en: "After confession they write a covenant, the leaders sign and the people swear. The pledges are concrete: no intermarriage, Sabbath and sabbatical year, a temple tax, wood, firstfruits and tithes, ending “we will not forsake the house of our God.” Good resolve needs concrete acts and witnesses. Chapter 13 will show that a written covenant also needs keeping."
    },
    quote: { ref: "10:39",
      zh: "我們就不離棄我們神的殿",
      en: "We will not forsake the house of our God." },
    keyVerses: ["9:38", "10:28", "10:29", "10:30", "10:31", "10:39"],
    intro: {
      zh: "決心寫下來、簽下名（9:38）。",
      en: "Resolve written down and signed (9:38)."
    },
    tip: {
      zh: "留意第 13 章哪些承諾被打破。",
      en: "Watch which pledges are broken in ch. 13."
    },
    related: ["you_are_a_forgiving_god", "tobiahs_furniture_thrown_out"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "dedication_of_the_wall", book: "nehemiah", no: 16, kind: "other", type: "love", rarity: 3,
    zh: "城牆告成禮", en: "Dedication of the Wall",
    tag: { zh: "歡聲聽到遠處", en: "Heard Far Away" },
    role: { zh: "兩大隊繞城稱謝（11–12 章）", en: "Two choirs walk the wall in thanks (chs. 11–12)" },
    ch: [11, 12],
    passages: ["11:1-2", "12:27-43"],
    moves: [
      { zh: "兩隊繞城", en: "Two Companies", ref: "12:31",
        dzh: "使稱謝的人分為兩大隊",
        den: "appointed two great companies who gave thanks and went in procession" },
      { zh: "歡聲遠揚", en: "Joy Heard Far", ref: "12:43",
        dzh: "甚至耶路撒冷中的歡聲聽到遠處。",
        den: "so that the joy of Jerusalem was heard even far away." }
    ],
    traits: [
      { k: "strength", zh: "有人甘心搬進城居住（11:2）", en: "Some volunteer to live in the city (11:2)" },
      { k: "identity", zh: "連婦女和孩童也歡樂（12:43）", en: "Women and children rejoice too (12:43)" }
    ],
    lesson: {
      zh: "先是安置：抽籤十分之一住進聖城，甘心的人受祝福（11:1-2）。告成之日，利未人從各處被召來，歌唱奏樂；兩大隊在城牆上反向而行，在聖殿會合，獻大祭。那曾被譏「狐狸一上就倒」的牆，如今上面走著歌隊。歡聲傳得很遠。重建以感恩收結。",
      en: "First the settling: one in ten is chosen by lot to live in the holy city, and volunteers are blessed (11:1–2). At the dedication Levites are summoned from everywhere; two great choirs walk the wall in opposite directions, meet at the temple and offer great sacrifices. The wall mocked as fit for a fox now carries choirs, and the joy is heard far off. Rebuilding ends in thanksgiving."
    },
    quote: { ref: "12:43",
      zh: "神使他們大大歡樂",
      en: "for God had made them rejoice with great joy" },
    keyVerses: ["11:1", "11:2", "12:27", "12:31", "12:40", "12:43"],
    intro: {
      zh: "歌隊走在城牆上（12:31）。",
      en: "Choirs walking on the wall (12:31)."
    },
    tip: {
      zh: "對照以斯拉記 3:13 的歡聲。",
      en: "Compare the sound in Ezra 3:13."
    },
    related: ["wall_in_fifty_two_days", "joy_of_yahweh_is_your_strength"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "tobiahs_furniture_thrown_out", book: "nehemiah", no: 17, kind: "other", type: "power", rarity: 3,
    zh: "清出多比雅的家具", en: "Tobiah’s Things Thrown Out",
    tag: { zh: "為何離棄神的殿", en: "Why Forsake God’s House?" },
    role: { zh: "尼希米回來整頓聖殿（13:4–14）", en: "Back again, Nehemiah cleans up the temple (13:4–14)" },
    ch: [13],
    passages: ["13:4-14"],
    moves: [
      { zh: "拋出家具", en: "Out With It", ref: "13:8",
        dzh: "就把多比雅的一切家具從屋裡都拋出去",
        den: "Therefore I threw all Tobiah’s household stuff out of the room." },
      { zh: "質問官長", en: "Challenging the Officials", ref: "13:11",
        dzh: "為何離棄神的殿呢？",
        den: "“Why is God’s house forsaken?”" }
    ],
    traits: [
      { k: "strength", zh: "恢復利未人的供應（13:11-13）", en: "Restores the Levites’ portions (13:11–13)" },
      { k: "identity", zh: "短禱「求你記念我」（13:14）", en: "His short prayer, “Remember me” (13:14)" }
    ],
    lesson: {
      zh: "尼希米離開期間，祭司以利亞實讓敵人多比雅住進聖殿的庫房，利未人得不到供應，各回田地。回來後，他拋出家具、潔淨屋子、追究官長，恢復十分之一和庫官。立約後不過數年就鬆懈，可見守約需要持續。",
      en: "While Nehemiah is away the priest Eliashib gives the adversary Tobiah a storeroom in the temple, and the Levites, unfed, return to their fields. On coming back Nehemiah throws out the furniture, has the room cleansed, confronts the officials and restores tithes and treasurers. Within a few years of the covenant things slipped; keeping it takes perseverance."
    },
    quote: { ref: "13:14",
      zh: "求你因這事記念我",
      en: "Remember me, my God, concerning this" },
    keyVerses: ["13:4", "13:7", "13:8", "13:10", "13:11", "13:14"],
    intro: {
      zh: "「為何離棄神的殿呢？」（13:11）",
      en: "“Why is God’s house forsaken?” (13:11)."
    },
    tip: {
      zh: "瑪拉基書反映相似的鬆懈。",
      en: "Malachi reflects a similar slackness."
    },
    related: ["sabbath_gates_shut", "the_sealed_covenant"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "sabbath_gates_shut", book: "nehemiah", no: 18, kind: "other", type: "power", rarity: 2,
    zh: "安息日關城門", en: "Gates Shut for Sabbath",
    tag: { zh: "使安息日為聖", en: "Keeping the Day Holy" },
    role: { zh: "禁止安息日買賣，處理通婚（13:15–31）", en: "Stops Sabbath trading and deals with marriages (13:15–31)" },
    ch: [13],
    passages: ["13:15-31"],
    moves: [
      { zh: "黃昏關門", en: "Shut at Dusk", ref: "13:19",
        dzh: "我就吩咐人將門關鎖",
        den: "I commanded that the doors should be shut" },
      { zh: "利未人守門", en: "Levites at the Gate", ref: "13:22",
        dzh: "我吩咐利未人潔淨自己，來守城門，使安息日為聖。",
        den: "I commanded the Levites that they should purify themselves, and that they should come and keep the gates, to sanctify the Sabbath day." }
    ],
    traits: [
      { k: "strength", zh: "行動堅決，不容商人試探（13:21）", en: "Firm with traders who test the rule (13:21)" },
      { k: "weakness", zh: "打人拔髮的手段激烈（13:25）", en: "Harsh methods: blows and pulled hair (13:25)" }
    ],
    lesson: {
      zh: "有人安息日醡酒、搬貨、買賣。尼希米警戒官長，在安息日前關城門，派人看守，連在城外過夜的商人也趕走。他又斥責娶外邦女子的人，提到所羅門的失敗；手段相當激烈（13:25）。最後的禱告仍是「求你記念我，施恩與我」。全書不以大團圓收結，提醒信仰要一代一代地持守。",
      en: "Some tread winepresses, haul goods and trade on the Sabbath. Nehemiah rebukes the officials, shuts the gates before the Sabbath, posts guards and even drives away merchants camping outside. He rebukes those who married foreign women, citing Solomon’s fall, with harsh measures (13:25). His closing prayer is still “Remember me, my God, for good.” The book does not end neatly; it reminds us that faith must be held anew by each generation."
    },
    quote: { ref: "13:22",
      zh: "照你的大慈愛憐恤我",
      en: "spare me according to the greatness of your loving kindness" },
    keyVerses: ["13:15", "13:19", "13:22", "13:25", "13:30", "13:31"],
    intro: {
      zh: "全書以一句禱告收結（13:31）。",
      en: "The book closes with a prayer (13:31)."
    },
    tip: {
      zh: "讀 13:25 時，分清記述與效法。",
      en: "At 13:25, distinguish narrating from commending."
    },
    related: ["tobiahs_furniture_thrown_out", "the_sealed_covenant"]
  }
);
