// 摩爾門經人物卡 · 摩爾門書 (Mormon) — book info + cards.
// Verse text comes from data/bom-mormon.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// where the site knows it; less familiar names are rendered by sound with the English in parentheses.
// Flagged rather than decided: the war of extinction and its heavy descriptions (kept brief and without gore); the
// judgments the book attributes to God; and Moroni’s warnings to a later age.

window.BOOKS.push({
  id: "bom-mormon",
  zh: "摩爾門書", en: "Mormon", abbr: { zh: "摩", en: "Morm" },
  order: 79, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of the Prophet Mormon",
  enOnly: true, official: "morm",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 9,
  fan: ["mormons_lament_over_the_fallen", "moroni_left_alone", "god_of_miracles_today"],
  summary: {
    zh: "摩爾門書記載約主後 320 年至 400 年。少年摩爾門受託保管聖典，十六歲統領軍隊。他目睹民族在戰爭中走向覆滅，曾拒絕領軍，後又出於愛而回來。在古摩拉山最後一戰後，他哀嘆族人拒絕耶穌。最後兩章由兒子摩羅乃續寫，孤身一人向後世讀者說話，提醒神蹟和信心的神並沒有改變。全書沉重，卻以呼召與盼望收尾。",
    en: "Mormon covers about AD 320 to 400. The boy Mormon is charged with the records and leads an army at sixteen; he watches his people’s war toward ruin, once refuses to command, then returns out of love. After the last battle at Cumorah he laments that they rejected Jesus. His son Moroni finishes the last two chapters alone, telling later readers that the God of miracles has not changed. It is a heavy book that ends with a call and hope."
  },
  outline: [
    { zh: "少年摩爾門受託", en: "The boy Mormon is chosen" },
    { zh: "年少統帥", en: "A young commander" },
    { zh: "悔改的呼召與拒絕領軍", en: "Call to repent; refusal to lead" },
    { zh: "惡罰惡", en: "The wicked punish the wicked" },
    { zh: "再次領軍與寫記錄", en: "Returning to lead and writing" },
    { zh: "古摩拉的最後一戰", en: "The last battle at Cumorah" },
    { zh: "向餘民的話", en: "A word to the remnant" },
    { zh: "摩羅乃獨存", en: "Moroni alone" },
    { zh: "神蹟的神", en: "A God of miracles" }
  ],
  notes: {
    zh: "小提示：摩爾門書描述一個民族的滅亡，內容沉重，本站不渲染暴力。第 8–9 章由摩爾門之子摩羅乃續寫。故事接續在以帖記和摩羅乃書。本站照書中敘述介紹，不評定其歷史性。",
    en: "Good to know: Mormon tells a people’s destruction; it is heavy, and this site does not dwell on violence. Chapters 8–9 are written by Mormon’s son Moroni. The story continues in Ether and Moroni. This site tells it as the book does and does not judge its history."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "young_mormon_and_ammaron", book: "bom-mormon", no: 1, kind: "person", type: "wisdom", rarity: 3,
    zh: "少年摩爾門", en: "The Boy Mormon",
    tag: { zh: "穩重又觀察敏銳", en: "Sober and Quick to Observe" },
    role: { zh: "被亞摩爾頓託付聖典的少年（1 章）", en: "A boy entrusted with the records (ch. 1)" },
    ch: [1],
    passages: ["1:1-19"],
    moves: [
      { zh: "被看中", en: "Chosen for His Steadiness", ref: "1:2",
        dzh: "亞摩爾頓見他是個穩重、敏於觀察的孩子。",
        den: "I perceive that thou art a sober child, and art quick to observe" },
      { zh: "嘗到恩典", en: "Tasting the Goodness", ref: "1:15",
        dzh: "十五歲時他蒙主眷顧，嘗到耶穌的良善。",
        den: "I was visited of the Lord, and tasted and knew of the goodness of Jesus." }
    ],
    traits: [
      { k: "strength", zh: "年紀小已肯承擔", en: "Takes responsibility young" },
      { k: "identity", zh: "本書的編輯與命名者", en: "Editor whose name the book bears" }
    ],
    lesson: {
      zh: "亞摩爾頓看見十歲孩子的特質，吩咐他二十四歲時取出聖典。摩爾門十五歲已被主臨訪。責任常在人成熟之前已被看見。你留意身邊年輕人的哪些好品格？",
      en: "Ammaron sees gifts in a ten-year-old and tells him to fetch the records at twenty-four; at fifteen Mormon is visited by the Lord. Callings are often seen before people are grown. What good do you notice in the young near you?"
    },
    quote: { ref: "1:15",
      zh: "我嘗到也知道耶穌的良善",
      en: "tasted and knew of the goodness of Jesus." },
    keyVerses: ["1:2", "1:4", "1:13", "1:15"],
    intro: {
      zh: "一個少年被看中（1:2）。",
      en: "A boy is noticed (1:2)."
    },
    tip: {
      zh: "對照撒母耳記上 3 章少年撒母耳。",
      en: "Compare the boy Samuel, 1 Samuel 3."
    },
    related: ["mormon_the_young_commander", "cry_repent_to_this_people"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "mormon_the_young_commander", book: "bom-mormon", no: 2, kind: "person", type: "power", rarity: 4,
    zh: "少年將軍摩爾門", en: "The Young Commander",
    tag: { zh: "身材魁梧，十六歲領軍", en: "Leading at Sixteen" },
    role: { zh: "尼腓軍的統帥（2 章）", en: "Captain of the Nephite armies (ch. 2)" },
    ch: [2],
    passages: ["2:1-29"],
    moves: [
      { zh: "受命領軍", en: "Appointed Leader", ref: "2:1",
        dzh: "我雖年輕卻身材高大，百姓就立我作軍隊首領。",
        den: "the people of Nephi appointed me that I should be their leader, or the leader of their armies." },
      { zh: "看破虛假之喜", en: "Sorrow without Repentance", ref: "2:13",
        dzh: "百姓的憂傷並不是悔改，他的喜樂落空。",
        den: "this my joy was vain, for their sorrowing was not unto repentance" }
    ],
    traits: [
      { k: "strength", zh: "清楚分辨憂愁與悔改", en: "Tells sorrow from repentance" },
      { k: "weakness", zh: "看著希望一再落空", en: "Watches hope fail repeatedly" }
    ],
    lesson: {
      zh: "有一段時間百姓哀哭，摩爾門以為是回轉；後來發現只是因不能在罪中快樂而傷心。後悔和悔改不同。問自己：我只是難受，還是願意改？",
      en: "The people weep and Mormon thinks they are turning, but it is only grief that sin no longer pays. Regret is not repentance. Ask: am I merely sorry, or willing to change?"
    },
    quote: { ref: "2:13",
      zh: "他們的憂傷並不引到悔改",
      en: "their sorrowing was not unto repentance" },
    keyVerses: ["2:1", "2:12", "2:13", "2:14"],
    intro: {
      zh: "少年的憂傷（2:13）。",
      en: "A young man’s sorrow (2:13)."
    },
    tip: {
      zh: "對照哥林多後書 7:10。",
      en: "Compare 2 Corinthians 7:10."
    },
    related: ["young_mormon_and_ammaron", "mormon_who_would_not_stop_loving"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "cry_repent_to_this_people", book: "bom-mormon", no: 3, kind: "other", type: "faith", rarity: 3,
    zh: "向民呼喊悔改", en: "Cry unto This People",
    tag: { zh: "十年預備", en: "Ten Years to Prepare" },
    role: { zh: "主吩咐摩爾門呼籲（3:2-3）", en: "The Lord bids him call them (3:2–3)" },
    ch: [3],
    passages: ["3:1-3"],
    moves: [
      { zh: "召呼悔改", en: "Repent and Be Spared", ref: "3:2",
        dzh: "向這百姓呼喊：悔改，到我這裡來受洗，重建教會，就可得存活。",
        den: "Repent ye, and come unto me, and be ye baptized, and build up again my church, and ye shall be spared." },
      { zh: "徒勞無功", en: "Heard in Vain", ref: "3:3",
        dzh: "我呼喊了，卻徒勞無功。",
        den: "I did cry unto this people, but it was in vain" }
    ],
    traits: [
      { k: "strength", zh: "即使不聽仍忠心傳", en: "Faithful when unheard" },
      { k: "identity", zh: "停戰年間的呼召", en: "A call during a truce" }
    ],
    lesson: {
      zh: "停戰的十年是悔改的窗口。摩爾門呼喊，人卻不聽。忠心的標準不是回應多少。安穩的時候正是回轉的時候。",
      en: "A ten-year truce is a window to repent; Mormon calls and they do not hear. Faithfulness is not measured by response. Quiet times are the time to turn."
    },
    quote: { ref: "3:2",
      zh: "悔改，到我這裡來",
      en: "Repent ye, and come unto me" },
    keyVerses: ["3:2", "3:3", "3:9"],
    intro: {
      zh: "最後的機會（3:2）。",
      en: "A last chance (3:2)."
    },
    tip: {
      zh: "對照約拿書 3 章。",
      en: "Compare Jonah 3."
    },
    related: ["mormon_who_would_not_stop_loving", "wicked_punish_the_wicked"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "mormon_who_would_not_stop_loving", book: "bom-mormon", no: 4, kind: "person", type: "love", rarity: 5,
    zh: "不忍放棄的摩爾門", en: "Mormon Who Loved Them",
    tag: { zh: "終日為民禱告", en: "Praying All Day Long" },
    role: { zh: "拒絕領軍卻不停代求（3 章）", en: "Refused to lead, never ceased to pray (ch. 3)" },
    ch: [3, 5],
    passages: ["3:9-16", "5:1-2"],
    moves: [
      { zh: "傾心禱告", en: "A Soul Poured Out", ref: "3:12",
        dzh: "我心中滿懷神的愛，終日傾倒靈魂為他們向神禱告。",
        den: "my soul had been poured out in prayer unto my God all the day long for them" },
      { zh: "拒絕復仇之戰", en: "He Refused", ref: "3:11",
        dzh: "因他們的惡，我堅決拒絕再作他們的首領。",
        den: "I, Mormon, did utterly refuse from this time forth to be a commander and a leader of this people" }
    ],
    traits: [
      { k: "strength", zh: "愛百姓卻不附和仇恨", en: "Loves them, will not bless revenge" },
      { k: "weakness", zh: "深知無信心的禱告無力", en: "Knows prayer without their faith" }
    ],
    lesson: {
      zh: "百姓立誓復仇，摩爾門退出，但心仍為他們禱告。愛一個人不等於支持他的每個決定。可以拒絕參與，仍然不放棄。",
      en: "When the people swear revenge Mormon steps down, yet keeps praying for them. To love is not to endorse every choice. One can refuse to join and still not give up."
    },
    quote: { ref: "3:12",
      zh: "我以心中神的愛，全心愛他們",
      en: "according to the love of God which was in me, with all my heart" },
    keyVerses: ["3:11", "3:12", "5:2"],
    intro: {
      zh: "書中最心碎的愛（3:12）。",
      en: "The most heartbroken love in the book (3:12)."
    },
    tip: {
      zh: "對照耶利米哀歌和羅馬書 9:1-3。",
      en: "Compare Lamentations and Romans 9:1–3."
    },
    related: ["mormon_the_young_commander", "mormons_lament_over_the_fallen"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "wicked_punish_the_wicked", book: "bom-mormon", no: 5, kind: "other", type: "scheme", rarity: 2,
    zh: "惡人罰惡人", en: "By the Wicked",
    tag: { zh: "流血激起流血", en: "Bloodshed Breeds Bloodshed" },
    role: { zh: "戰爭惡性循環（4 章）", en: "The vicious circle of war (ch. 4)" },
    ch: [4],
    passages: ["4:1-23"],
    moves: [
      { zh: "仇恨循環", en: "A Vicious Circle", ref: "4:5",
        dzh: "神的審判臨到惡人，往往是惡人懲罰惡人。",
        den: "it is by the wicked that the wicked are punished" },
      { zh: "節節敗退", en: "Swept Away", ref: "4:18",
        dzh: "從此尼腓人不再勝過拉曼人，像朝露在日頭前消散。",
        den: "began to be swept off by them even as a dew before the sun." }
    ],
    traits: [
      { k: "weakness", zh: "以暴易暴失去一切", en: "Lose all by answering violence with violence" },
      { k: "identity", zh: "摩爾門取走聖典以防毀滅", en: "Mormon takes the records to safety" }
    ],
    lesson: {
      zh: "仇恨只會招來仇恨，最後兩邊都受害。摩爾門在此時把聖典取走。衝突升級時，守護真正重要的東西。",
      en: "Hatred breeds hatred and both sides are harmed; at this point Mormon takes the records to safety. When conflict escalates, guard what matters."
    },
    quote: { ref: "4:5",
      zh: "惡人受惡人懲罰",
      en: "it is by the wicked that the wicked are punished" },
    keyVerses: ["4:5", "4:12", "4:18", "4:23"],
    intro: {
      zh: "一個自毀的循環（4:5）。",
      en: "A self-destroying cycle (4:5)."
    },
    tip: {
      zh: "對照馬太福音 26:52。",
      en: "Compare Matthew 26:52."
    },
    related: ["cry_repent_to_this_people", "mormon_hides_the_records"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "mormon_writes_for_the_remnant", book: "bom-mormon", no: 6, kind: "person", type: "wisdom", rarity: 3,
    zh: "寫給將來的人", en: "Writing for the Remnant",
    tag: { zh: "節錄記錄", en: "A Small Abridgment" },
    role: { zh: "摩爾門說明為何寫作（5 章）", en: "Why Mormon writes (ch. 5)" },
    ch: [5],
    passages: ["5:8-24"],
    moves: [
      { zh: "不多渲染", en: "Holding Back", ref: "5:8",
        dzh: "我不願擺出可怕的血腥場面去折磨人的靈魂。",
        den: "do not desire to harrow up the souls of men in casting before them such an awful scene of blood and carnage" },
      { zh: "為說服寫", en: "That They May Believe", ref: "5:14",
        dzh: "寫下這些，是要使人信服耶穌是基督、永生神子。",
        den: "that they may be persuaded that Jesus is the Christ, the Son of the living God" }
    ],
    traits: [
      { k: "strength", zh: "節制記述、顧念讀者", en: "Writes with care for readers" },
      { k: "identity", zh: "記錄是給後代的見證", en: "A witness for later generations" }
    ],
    lesson: {
      zh: "摩爾門刻意不把一切寫盡，怕讀者承受不住。好的記錄者既誠實又有分寸。講述痛苦時，目的是什麼？",
      en: "Mormon chooses not to write everything, lest readers be overwhelmed. A good recorder is honest and restrained. When you tell of pain, what is it for?"
    },
    quote: { ref: "5:14",
      zh: "使他們信服耶穌是基督",
      en: "that they may be persuaded that Jesus is the Christ" },
    keyVerses: ["5:8", "5:12", "5:14", "5:19"],
    intro: {
      zh: "一位編者的克制（5:8）。",
      en: "An editor’s restraint (5:8)."
    },
    tip: {
      zh: "對照約翰福音 20:30-31。",
      en: "Compare John 20:30–31."
    },
    related: ["mormon_who_would_not_stop_loving", "mormon_hides_the_records"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "mormon_hides_the_records", book: "bom-mormon", no: 7, kind: "other", type: "harvest", rarity: 4,
    zh: "古摩拉藏典", en: "The Records at Cumorah",
    tag: { zh: "最後的託付", en: "The Last Trust" },
    role: { zh: "決戰前藏起記錄（6 章）", en: "Records hidden before the last battle (ch. 6)" },
    ch: [6],
    passages: ["6:1-6"],
    moves: [
      { zh: "藏於山中", en: "Hid in the Hill", ref: "6:6",
        dzh: "我把受託的記錄藏在古摩拉山，只把幾頁片交給兒子摩羅乃。",
        den: "hid up in the hill Cumorah all the records which had been entrusted to me by the hand of the Lord" },
      { zh: "傳給摩羅乃", en: "Passed to Moroni", ref: "6:6",
        dzh: "剩下的幾頁片我交給了兒子摩羅乃。",
        den: "save it were these few plates which I gave unto my son Moroni." }
    ],
    traits: [
      { k: "strength", zh: "大亂中仍有條理", en: "Orderly amid ruin" },
      { k: "identity", zh: "與摩羅乃的父子傳承", en: "Father-to-son succession" }
    ],
    lesson: {
      zh: "知道最後一戰在即，摩爾門先安頓真理，再面對結局。緊要關頭，先做什麼透露了你看重甚麼。",
      en: "Knowing the end is near, Mormon secures the truth first. What you do first in a crisis shows what you value."
    },
    quote: { ref: "6:6",
      zh: "受主託付的一切記錄",
      en: "all the records which had been entrusted to me by the hand of the Lord" },
    keyVerses: ["6:1", "6:2", "6:6"],
    intro: {
      zh: "山中的藏寶（6:6）。",
      en: "A trust hidden in a hill (6:6)."
    },
    tip: {
      zh: "留意「古摩拉」這個地名。",
      en: "Note the name Cumorah."
    },
    related: ["mormon_writes_for_the_remnant", "mormons_lament_over_the_fallen"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "mormons_lament_over_the_fallen", book: "bom-mormon", no: 8, kind: "person", type: "love", rarity: 6,
    zh: "哀我同胞", en: "O Ye Fair Ones",
    tag: { zh: "祂曾張臂迎接你們", en: "Who Stood with Open Arms" },
    role: { zh: "戰後的哀歌（6 章）", en: "The elegy after the last battle (ch. 6)" },
    ch: [6],
    passages: ["6:16-22"],
    moves: [
      { zh: "怎能背離", en: "How Could You Depart", ref: "6:17",
        dzh: "俊美的子民啊，你們怎能離開主的道路、拒絕張開雙臂迎接你們的耶穌！",
        den: "O ye fair ones, how could ye have departed from the ways of the Lord!" },
      { zh: "公義與憐憫", en: "Justice and Mercy", ref: "6:22",
        dzh: "但父神知道你們的境況，按公義和憐憫待你們。",
        den: "he doeth with you according to his justice and mercy." }
    ],
    traits: [
      { k: "strength", zh: "哀而不恨", en: "Grieves without hatred" },
      { k: "identity", zh: "全書情感的高峰", en: "The emotional peak of the book" }
    ],
    lesson: {
      zh: "摩爾門沒有罵敵人，也沒有誇自己，只為同胞哭：耶穌曾張臂等你們。哀悼是一種愛。今天你為誰而禱告？",
      en: "Mormon curses no enemy and boasts of nothing; he weeps for his own: Jesus stood with open arms to receive you. Mourning is a form of love. For whom do you pray today?"
    },
    quote: { ref: "6:17",
      zh: "拒絕那張開雙臂迎接你們的耶穌",
      en: "how could ye have rejected that Jesus, who stood with open arms to receive you!" },
    keyVerses: ["6:17", "6:18", "6:19", "6:22"],
    intro: {
      zh: "卡牌中最沉重的一張（6:17）。",
      en: "The weightiest card (6:17)."
    },
    tip: {
      zh: "對照馬太福音 23:37。",
      en: "Compare Matthew 23:37."
    },
    related: ["mormon_who_would_not_stop_loving", "word_to_the_house_of_jacob"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "word_to_the_house_of_jacob", book: "bom-mormon", no: 9, kind: "other", type: "faith", rarity: 4,
    zh: "向雅各餘民的話", en: "To the Remnant",
    tag: { zh: "死亡的毒鉤被吞滅", en: "Sting of Death Swallowed Up" },
    role: { zh: "摩爾門最後的勸告（7 章）", en: "Mormon’s last counsel (ch. 7)" },
    ch: [7],
    passages: ["7:1-10"],
    moves: [
      { zh: "復活得勝", en: "Victory over the Grave", ref: "7:5",
        dzh: "祂藉父的大能復活，勝過墳墓，死亡的毒鉤也在祂裡面被吞滅。",
        den: "he hath gained the victory over the grave; and also in him is the sting of death swallowed up." },
      { zh: "信而受洗", en: "Believe and Be Baptized", ref: "7:10",
        dzh: "你們若信基督、受水與火與聖靈的洗，審判之日就蒙福。",
        den: "it shall be well with you in the day of judgment." }
    ],
    traits: [
      { k: "strength", zh: "死亡陰影下仍講復活", en: "Preaches resurrection under death’s shadow" },
      { k: "identity", zh: "寫給將來的子孫", en: "Written to descendants to come" }
    ],
    lesson: {
      zh: "末章轉向未來：認識祖先、悔改、信耶穌基督復活。摩爾門在全軍覆沒後，留下的仍是盼望。哀傷之後，可以說些什麼給後人？",
      en: "The last chapter turns forward: know your fathers, repent, believe the risen Christ. After total loss Mormon leaves hope. What would you hand on after grief?"
    },
    quote: { ref: "7:5",
      zh: "死亡的毒鉤在祂裡面被吞滅",
      en: "in him is the sting of death swallowed up" },
    keyVerses: ["7:2", "7:5", "7:8", "7:10"],
    intro: {
      zh: "絕境中的盼望（7:5）。",
      en: "Hope at the end (7:5)."
    },
    tip: {
      zh: "對照哥林多前書 15:54-55。",
      en: "Compare 1 Corinthians 15:54–55."
    },
    related: ["mormons_lament_over_the_fallen", "moroni_left_alone"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "moroni_left_alone", book: "bom-mormon", no: 10, kind: "person", type: "love", rarity: 5,
    zh: "獨存的摩羅乃", en: "Moroni Alone",
    tag: { zh: "寫下悲傷的故事", en: "The Sad Tale" },
    role: { zh: "完成父親的記錄（8 章）", en: "Finishing his father’s record (ch. 8)" },
    ch: [8],
    passages: ["8:1-13"],
    moves: [
      { zh: "續寫父志", en: "Finishing the Record", ref: "8:1",
        dzh: "我摩羅乃完成父親摩爾門的記錄，只有幾件事要寫。",
        den: "Behold I, Moroni, do finish the record of my father, Mormon." },
      { zh: "孑然一身", en: "I Remain Alone", ref: "8:3",
        dzh: "我獨自一人寫下族人覆亡的悲傷故事。",
        den: "I even remain alone to write the sad tale of the destruction of my people." }
    ],
    traits: [
      { k: "strength", zh: "孤獨中仍完成任務", en: "Completes the task in solitude" },
      { k: "weakness", zh: "無友無家，生死未知", en: "No friends, no home, his fate unknown" }
    ],
    lesson: {
      zh: "摩羅乃失去父親和族人，仍遵命寫完。孤獨不等於沒有使命。如果你感到孤單，仍可以把手上那件事做好。",
      en: "Moroni loses father and people yet finishes as commanded. Solitude does not mean no purpose. When alone, one can still finish the thing in hand."
    },
    quote: { ref: "8:3",
      zh: "我獨自一人留下",
      en: "I even remain alone to write the sad tale" },
    keyVerses: ["8:1", "8:3", "8:5"],
    intro: {
      zh: "最後的記錄者（8:3）。",
      en: "The last recorder (8:3)."
    },
    tip: {
      zh: "對照提摩太後書 4:16-17 保羅孤身。",
      en: "Compare Paul alone, 2 Timothy 4:16–17."
    },
    related: ["moroni_speaks_to_our_day", "word_to_the_house_of_jacob"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "moroni_speaks_to_our_day", book: "bom-mormon", no: 11, kind: "person", type: "vision", rarity: 4,
    zh: "向後世說話", en: "Speaking to a Later Day",
    tag: { zh: "如同你們在面前", en: "As If You Were Present" },
    role: { zh: "摩羅乃看見後代（8 章）", en: "Moroni addresses later readers (ch. 8)" },
    ch: [8],
    passages: ["8:25-41"],
    moves: [
      { zh: "看見你們", en: "I Speak unto You", ref: "8:35",
        dzh: "我向你們說話，像你們在面前；耶穌基督已把你們指示給我。",
        den: "I speak unto you as if ye were present, and yet ye are not." },
      { zh: "末世的污染", en: "Great Pollutions", ref: "8:31",
        dzh: "那日地上必有大污穢：兇殺、搶掠、虛謊、欺詐。",
        den: "it shall come in a day when there shall be great pollutions upon the face of the earth" }
    ],
    traits: [
      { k: "identity", zh: "直接向讀者喊話", en: "Speaks straight to the reader" },
      { k: "strength", zh: "責備出於關切", en: "Rebuke out of concern" }
    ],
    lesson: {
      zh: "摩羅乃責備驕傲、偏重財物、忽略窮人。把它當鏡子而不是指著別人的指頭。哪一句說中了你？",
      en: "Moroni rebukes pride, love of money and neglect of the poor. Read it as a mirror, not a finger pointed at others. Which line lands?"
    },
    quote: { ref: "8:35",
      zh: "我向你們說話，像你們就在面前",
      en: "I speak unto you as if ye were present" },
    keyVerses: ["8:31", "8:35", "8:37", "8:39"],
    intro: {
      zh: "跨越時代的對話（8:35）。",
      en: "A letter across time (8:35)."
    },
    tip: {
      zh: "對照雅各書 5:1-6。",
      en: "Compare James 5:1–6."
    },
    related: ["moroni_left_alone", "god_of_miracles_today"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "god_of_miracles_today", book: "bom-mormon", no: 12, kind: "other", type: "power", rarity: 5,
    zh: "奇事的神", en: "A God of Miracles",
    tag: { zh: "昨日今日永遠一樣", en: "Yesterday, Today and Forever" },
    role: { zh: "摩羅乃為神蹟辯護（9 章）", en: "Moroni defends miracles (ch. 9)" },
    ch: [9],
    passages: ["9:7-27"],
    moves: [
      { zh: "永不改變", en: "The Same Forever", ref: "9:9",
        dzh: "神昨日、今日、永遠一樣，沒有改變和轉動的影兒。",
        den: "God is the same yesterday, today, and forever" },
      { zh: "奇事的神", en: "He Changeth Not", ref: "9:19",
        dzh: "祂沒有改變，仍是行神蹟的神。",
        den: "he changeth not; if so he would cease to be God" }
    ],
    traits: [
      { k: "identity", zh: "回應「神蹟已停止」的說法", en: "Answers “miracles have ceased”" },
      { k: "strength", zh: "以信心為前提", en: "Ties wonders to faith" }
    ],
    lesson: {
      zh: "摩羅乃面對懷疑者：若神不變，怎會不再行奇事？他的結論是要帶著信心求。信心不是操控神，而是信任祂的性情。",
      en: "To those who say miracles are done, he answers: if God does not change, how? Ask in faith. Faith is not a lever on God but trust in his nature."
    },
    quote: { ref: "9:9",
      zh: "神昨日、今日、永遠一樣",
      en: "God is the same yesterday, today, and forever" },
    keyVerses: ["9:9", "9:19", "9:21"],
    intro: {
      zh: "對神蹟的一問（9:19）。",
      en: "A question about miracles (9:19)."
    },
    tip: {
      zh: "對照希伯來書 13:8。",
      en: "Compare Hebrews 13:8."
    },
    related: ["moroni_speaks_to_our_day", "believe_and_work_out_salvation"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "believe_and_work_out_salvation", book: "bom-mormon", no: 13, kind: "other", type: "faith", rarity: 3,
    zh: "不要疑惑", en: "Doubt Not",
    tag: { zh: "全心歸主", en: "With All Your Heart" },
    role: { zh: "本書最後的勸勉（9:27-37）", en: "The closing exhortation (9:27–37)" },
    ch: [9],
    passages: ["9:27-37"],
    moves: [
      { zh: "相信祈求", en: "Doubt Not but Believe", ref: "9:27",
        dzh: "不要疑惑，只要相信，全心歸向主。",
        den: "Doubt not, but be believing" },
      { zh: "不因不完全定罪", en: "Pardon Imperfection", ref: "9:31",
        dzh: "不要因我的不完全而定我罪，反要感謝神顯明我們的缺點。",
        den: "Condemn me not because of mine imperfection" }
    ],
    traits: [
      { k: "strength", zh: "坦承自己不完全", en: "Admits imperfection openly" },
      { k: "identity", zh: "戰戰兢兢作成救恩", en: "Work out salvation with fear and trembling" }
    ],
    lesson: {
      zh: "摩羅乃最後謙卑地請求：看見我的缺點，就學得更有智慧。承認不完全的作者反而可信。我們也可以這樣交出自己的工作。",
      en: "Moroni ends humbly: see our faults and be wiser than we were. An author who admits flaws is the more trustworthy. We can hand over our work the same way."
    },
    quote: { ref: "9:31",
      zh: "使你們能比我們更有智慧",
      en: "that ye may learn to be more wise than we have been." },
    keyVerses: ["9:27", "9:31", "9:37"],
    intro: {
      zh: "誠實的結尾（9:31）。",
      en: "An honest ending (9:31)."
    },
    tip: {
      zh: "對照腓立比書 2:12。",
      en: "Compare Philippians 2:12."
    },
    related: ["god_of_miracles_today", "moroni_left_alone"]
  }
);
