// 聖經人物卡 · 約伯記 (Job) — book info + cards.
// Verse text comes from data/job.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/job.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Genesis; Ezekiel 14; James 5) appear in prose only.
// Flagged rather than decided: the date and author; the identity of Behemoth and Leviathan; the hard text of 19:26–27 and
// what “my Redeemer” means; and whether Elihu’s speeches belong to the original book.

window.BOOKS.push({
  id: "job",
  zh: "約伯記", en: "Job", abbr: { zh: "伯", en: "Job" },
  chapters: 42,
  order: 18, section: { zh: "詩歌智慧書", en: "Wisdom & Poetry" },
  fan: ["my_redeemer_lives", "out_of_the_whirlwind", "where_shall_wisdom_be_found"],
  summary: {
    zh: "約伯記問一個千古難題：義人為甚麼受苦？完全正直的約伯在一天內失去兒女和家產，又渾身生瘡（1–2 章）。三個朋友來安慰，起初默然，後來堅持苦難必因有罪；約伯一面否認，一面向神控訴，又在絕望中說出盼望：「我的救贖主活著」（3–27 章）。第 28 章歌頌智慧，接著約伯起誓自清（29–31 章），年輕的以利戶插話（32–37 章）。最後神從旋風中回答，不解釋原因，卻讓約伯看見創造的浩大（38–41 章）。約伯說「現在親眼看見你」，神責備朋友、堅立約伯（42 章）。",
    en: "Job asks the old, hard question: why do the righteous suffer? A blameless man loses children and wealth in a day and is covered in sores (chs. 1–2). Three friends come to comfort, sit silent, then insist that suffering must come from sin; Job denies it, protests to God and from despair voices hope: “my Redeemer lives” (chs. 3–27). Chapter 28 praises wisdom, Job swears his innocence (chs. 29–31) and the young Elihu speaks (chs. 32–37). At last God answers from the whirlwind, not explaining but showing the vastness of creation (chs. 38–41). Job says, “now my eye sees you”; God rebukes the friends and restores Job (ch. 42)."
  },
  outline: [
    { zh: "約伯受試煉", en: "Job is tested" },
    { zh: "身染毒瘡；朋友來到", en: "Sickness; the friends arrive" },
    { zh: "約伯咒詛生日", en: "Job curses his birthday" },
    { zh: "以利法第一次發言", en: "Eliphaz speaks" },
    { zh: "受管教的人有福", en: "Blessed is the one disciplined" },
    { zh: "約伯回應：但願一死", en: "Job longs for death" },
    { zh: "人生像服役", en: "Life like forced service" },
    { zh: "比勒達第一次發言", en: "Bildad speaks" },
    { zh: "人怎能在神前稱義", en: "How can one be right with God?" },
    { zh: "向神申訴", en: "Job pleads with God" },
    { zh: "瑣法第一次發言", en: "Zophar speaks" },
    { zh: "嘲諷朋友的智慧", en: "Job mocks their wisdom" },
    { zh: "我仍要在他面前辯明", en: "I will still argue my case" },
    { zh: "人死了能再活嗎？", en: "If a man dies, shall he live?" },
    { zh: "以利法第二次發言", en: "Eliphaz again" },
    { zh: "在天有我的見證", en: "My witness is in heaven" },
    { zh: "盼望在哪裡", en: "Where is my hope?" },
    { zh: "比勒達第二次發言", en: "Bildad again" },
    { zh: "我的救贖主活著", en: "My Redeemer lives" },
    { zh: "瑣法第二次發言", en: "Zophar again" },
    { zh: "惡人為何亨通", en: "Why do the wicked prosper?" },
    { zh: "以利法第三次指控", en: "Eliphaz accuses" },
    { zh: "惟願能找到神", en: "Oh that I could find him" },
    { zh: "惡行為何不受追討", en: "Why is there no reckoning?" },
    { zh: "比勒達：人算甚麼", en: "Bildad: what is man?" },
    { zh: "神的大能", en: "The power of God" },
    { zh: "約伯持守正直", en: "Job holds to integrity" },
    { zh: "智慧何處尋", en: "Where is wisdom found?" },
    { zh: "往日的光景", en: "The former days" },
    { zh: "如今的羞辱", en: "Present disgrace" },
    { zh: "約伯起誓自清", en: "Job’s oath of innocence" },
    { zh: "以利戶開口", en: "Elihu speaks up" },
    { zh: "神藉苦難說話", en: "God speaks through pain" },
    { zh: "神不行惡", en: "God does no wrong" },
    { zh: "人的義惡於神何益", en: "What is your goodness to God?" },
    { zh: "苦難中的教導", en: "Teaching in affliction" },
    { zh: "雷雨中的威嚴", en: "Majesty in the storm" },
    { zh: "耶和華從旋風中回答", en: "Yahweh answers from the storm" },
    { zh: "野地的生靈", en: "The wild creatures" },
    { zh: "約伯摀口；河馬", en: "Job silenced; Behemoth" },
    { zh: "鱷魚（力威亞探）", en: "Leviathan" },
    { zh: "約伯懊悔與復興", en: "Job repents and is restored" }
  ],
  notes: {
    zh: "小提示：約伯記的作者和年代不詳，故事背景像先祖時代，地點烏斯不在以色列。全書大部分是詩體對話。神最後的回答沒有解釋第一章的「天上會議」，約伯始終不知道。朋友說的話有時在別處也成立（如 4:8），神卻說他們議論祂「不如」約伯正確（42:7）——所以引用其中一句時要看是誰說的。雅各書 5:11 稱讚約伯的忍耐。河馬和鱷魚可能是真實動物，也帶有混沌的象徵。",
    en: "Good to know: the author and date of Job are unknown; the setting feels patriarchal and the land of Uz lies outside Israel. Most of the book is poetry. God’s final answer never tells Job about the heavenly council of chapter 1. The friends sometimes say things true elsewhere (4:8), yet God says they have not spoken rightly, as Job has (42:7), so check who is speaking before quoting. James 5:11 praises Job’s endurance. Behemoth and Leviathan may be real animals with overtones of chaos."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "job_of_uz", book: "job", no: 1, kind: "person", type: "faith", rarity: 4,
    zh: "約伯", en: "Job",
    tag: { zh: "完全正直", en: "Blameless and Upright" },
    role: { zh: "烏斯地敬畏神的人（1:1–5）", en: "A God-fearing man of the land of Uz (1:1–5)" },
    ch: [1],
    passages: ["1:1-5"],
    moves: [
      { zh: "遠離惡事", en: "Turning From Evil", ref: "1:1",
        dzh: "那人完全正直，敬畏神，遠離惡事。",
        den: "That man was blameless and upright, and one who feared God, and turned away from evil." },
      { zh: "為兒女獻祭", en: "Praying for His Children", ref: "1:5",
        dzh: "他清早起來，按著他們眾人的數目獻燔祭",
        den: "rose up early in the morning, and offered burnt offerings according to the number of them all." }
    ],
    traits: [
      { k: "strength", zh: "連兒女心裡的過犯也放在心上（1:5）", en: "Cares even for hidden sins of his children (1:5)" },
      { k: "identity", zh: "以西結書提他與挪亞、但以理並列（結 14:14）", en: "Ezekiel names him with Noah and Daniel (Ezek 14:14)" }
    ],
    lesson: {
      zh: "故事開始時，約伯有七子三女、大批牲畜，是「東方人中就為至大」（1:3）。他完全正直，敬畏神。兒女宴樂完後，他早起獻祭，恐怕他們心中棄掉神。這裡說「完全」不是無罪，而是心志專一、表裡一致。作者先肯定他的義，使後面的苦難無法用「他做錯了甚麼」來解釋。",
      en: "As the story opens Job has seven sons, three daughters and great herds, “the greatest of all the children of the east” (1:3). Blameless and fearing God, he rises early after his children’s feasts to offer sacrifices in case they cursed God in their hearts. “Blameless” means wholehearted and consistent, not sinless. By affirming his goodness first, the writer rules out explaining what follows by some fault of his."
    },
    quote: { ref: "1:1",
      zh: "完全正直，敬畏神，遠離惡事",
      en: "blameless and upright, and one who feared God" },
    keyVerses: ["1:1", "1:2", "1:3", "1:5", "1:8"],
    intro: {
      zh: "「烏斯地有一個人名叫約伯。」（1:1）一個好人，一切順利。",
      en: "“There was a man in the land of Uz, whose name was Job” (1:1): a good man, all going well."
    },
    tip: {
      zh: "記住 1:1，全書的辯論都以它為前提。",
      en: "Keep 1:1 in mind through every speech."
    },
    related: ["does_job_fear_god_for_nothing", "yahweh_gave_and_has_taken_away"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "does_job_fear_god_for_nothing", book: "job", no: 2, kind: "heavenly", type: "scheme", rarity: 3,
    zh: "撒但的質疑", en: "The Accuser’s Question",
    tag: { zh: "豈是無故呢", en: "Does He Serve for Nothing?" },
    role: { zh: "天上會議中控告約伯的那一位（1:6–12；2:1–7）", en: "The accuser in the heavenly council (1:6–12; 2:1–7)" },
    ch: [1, 2],
    passages: ["1:6-12", "2:1-7"],
    moves: [
      { zh: "質疑動機", en: "Questioning Motives", ref: "1:9",
        dzh: "約伯敬畏神，豈是無故呢？",
        den: "Does Job fear God for nothing?" },
      { zh: "劃定界線", en: "A Limit Is Set", ref: "1:12",
        dzh: "只是不可伸手加害於他。",
        den: "Only on himself don’t stretch out your hand." }
    ],
    traits: [
      { k: "weakness", zh: "認定一切敬虔都是交換", en: "Assumes all piety is a trade" },
      { k: "identity", zh: "受神的許可才能行動（1:12；2:6）", en: "Can act only within God’s permission (1:12; 2:6)" }
    ],
    lesson: {
      zh: "撒但（意為「控告者」）提出的不是「約伯是否虔誠」，而是「他為甚麼虔誠」：你圍護他，他當然敬畏你。如果福分沒了呢？神容許試驗，但劃下界限。整卷書其實在回答這個問題：人能不能單單因神是神而信祂？讀者知道天上這幕，約伯卻不知道。這讓我們在別人受苦時要格外謙卑。",
      en: "The satan, “the accuser,” asks not whether Job is devout but why: you hedge him in, so of course he fears you. What if the blessings go? God permits the test but sets limits. The whole book answers this: can a person trust God simply because God is God? Readers know this scene; Job never does. It calls for humility when others suffer."
    },
    quote: { ref: "1:9",
      zh: "約伯敬畏神，豈是無故呢",
      en: "Does Job fear God for nothing?" },
    keyVerses: ["1:6", "1:8", "1:9", "1:10", "1:11", "1:12"],
    intro: {
      zh: "一個問題開啟全書（1:9）。",
      en: "One question opens the book (1:9)."
    },
    tip: {
      zh: "對照撒迦利亞書 3:1-2 的控告者。",
      en: "Compare the accuser in Zechariah 3:1–2."
    },
    related: ["job_of_uz", "yahweh_gave_and_has_taken_away"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "yahweh_gave_and_has_taken_away", book: "job", no: 3, kind: "other", type: "faith", rarity: 5,
    zh: "賞賜與收取", en: "The Lord Gave and Took Away",
    tag: { zh: "赤身出母胎", en: "Naked I Came" },
    role: { zh: "一日之內失去一切（1:13–22）", en: "Losing everything in one day (1:13–22)" },
    ch: [1],
    passages: ["1:13-22"],
    moves: [
      { zh: "俯伏敬拜", en: "He Worshiped", ref: "1:20",
        dzh: "撕裂外袍，剃了頭，伏在地上下拜",
        den: "tore his robe, and shaved his head, and fell down on the ground, and worshiped." },
      { zh: "仍然稱頌", en: "Still Blessing", ref: "1:21",
        dzh: "賞賜的是耶和華，收取的也是耶和華。",
        den: "Yahweh gave, and Yahweh has taken away." }
    ],
    traits: [
      { k: "strength", zh: "悲傷與敬拜同時出現", en: "Grief and worship together" },
      { k: "identity", zh: "「約伯並不犯罪」（1:22）", en: "“Job did not sin” (1:22)" }
    ],
    lesson: {
      zh: "四個報信人接連而來：牲畜被擄、僕人被殺、天火焚羊、狂風壓死兒女。約伯撕衣剃頭，是真實的哀傷；他也伏地敬拜，說赤身來、赤身去，耶和華的名應當稱頌。這句話常在喪禮上被念；但別急著要受苦的人立刻說出它。約伯之後也有憤怒和質問。信心允許先哀哭。",
      en: "Four messengers come one after another: herds seized, servants slain, sheep burned, children crushed by a great wind. Job tears his robe and shaves his head, real mourning, then bows and worships: naked I came and naked I return; blessed be Yahweh’s name. The words are often read at funerals, but do not hurry a sufferer to say them. Later Job rages and questions; faith allows grief first."
    },
    quote: { ref: "1:21",
      zh: "耶和華的名是應當稱頌的",
      en: "Blessed be Yahweh’s name." },
    keyVerses: ["1:14", "1:16", "1:19", "1:20", "1:21", "1:22"],
    intro: {
      zh: "最黑暗的一天（1:13-19），然後他下拜。",
      en: "The darkest day (1:13–19), and then he worships."
    },
    tip: {
      zh: "對照傳道書 5:15。",
      en: "Compare Ecclesiastes 5:15."
    },
    related: ["does_job_fear_god_for_nothing", "jobs_wife", "seven_days_of_silence"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "jobs_wife", book: "job", no: 4, kind: "person", type: "love", rarity: 2,
    zh: "約伯的妻子", en: "Job’s Wife",
    tag: { zh: "棄掉神死了吧", en: "Curse God and Die" },
    role: { zh: "同樣失去兒女的母親（2:7–10）", en: "A mother who also lost her children (2:7–10)" },
    ch: [2],
    passages: ["2:7-10"],
    moves: [
      { zh: "灰心的話", en: "A Despairing Word", ref: "2:9",
        dzh: "你仍然持守你的純正嗎？",
        den: "Do you still maintain your integrity?" },
      { zh: "得福與受禍", en: "Good and Evil", ref: "2:10",
        dzh: "難道我們從神手裡得福，不也受禍嗎？",
        den: "Shall we receive good at the hand of God, and shall we not receive evil?" }
    ],
    traits: [
      { k: "weakness", zh: "在痛苦中勸丈夫放棄", en: "In pain urges him to give up" },
      { k: "identity", zh: "她也失去了十個兒女", en: "She too lost ten children" }
    ],
    lesson: {
      zh: "約伯身上長滿毒瘡，坐在爐灰中刮瘡。妻子說：你還持守？棄掉神死了吧。傳統常責備她；但她同樣喪子、看著丈夫受苦，她的話是絕望的話。約伯說她「像愚頑的婦人一樣」，又用「我們」包括她：我們得福也受禍。別人的崩潰需要同情，也需要有人穩住。",
      en: "Covered in sores Job sits in the ashes scraping them. His wife says: still holding on? Curse God and die. Tradition often blames her, yet she lost her children too and watches her husband suffer; these are words of despair. Job says she talks like a foolish woman, but includes her in “we”: we receive good and evil. Another’s collapse calls for compassion, and for someone to stay steady."
    },
    quote: { ref: "2:10",
      zh: "難道我們從神手裡得福，不也受禍嗎",
      en: "Shall we receive good at the hand of God, and shall we not receive evil?" },
    keyVerses: ["2:7", "2:8", "2:9", "2:10"],
    intro: {
      zh: "一對喪子的夫妻（2:9-10）。",
      en: "A bereaved couple (2:9–10)."
    },
    tip: {
      zh: "她在 42 章的復興中雖未再提名，家庭重建。",
      en: "She is not named again, yet the family is rebuilt in ch. 42."
    },
    related: ["yahweh_gave_and_has_taken_away", "seven_days_of_silence"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "seven_days_of_silence", book: "job", no: 5, kind: "other", type: "love", rarity: 4,
    zh: "七天的沉默", en: "Seven Days of Silence",
    tag: { zh: "一句話也不說", en: "Not a Word Spoken" },
    role: { zh: "三個朋友起初最好的安慰（2:11–13）", en: "The friends’ best comfort, at the start (2:11–13)" },
    ch: [2],
    passages: ["2:11-13"],
    moves: [
      { zh: "撒塵哀哭", en: "Dust and Tears", ref: "2:12",
        dzh: "各人撕裂外袍，把塵土向天揚起來，落在自己的頭上。",
        den: "they each tore his robe, and sprinkled dust on their heads toward the sky." },
      { zh: "默然同坐", en: "Sitting in Silence", ref: "2:13",
        dzh: "一個人也不向他說句話",
        den: "no one spoke a word to him, for they saw that his grief was very great." }
    ],
    traits: [
      { k: "strength", zh: "遠道而來，陪坐七天七夜", en: "They travel far and sit seven days and nights" },
      { k: "weakness", zh: "開口之後卻傷了他", en: "Once they speak, they wound him" }
    ],
    lesson: {
      zh: "以利法、比勒達、瑣法約定同來安慰。見他面目全非，放聲大哭，撕衣揚塵，同他坐在地上七天七夜不說話，因痛苦極大。這是全書最好的一幕陪伴。等到他們開始解釋苦難，就變成指責。有時最好的幫助是在場而不解釋。",
      en: "Eliphaz, Bildad and Zophar agree to come and comfort him. Seeing him unrecognisable they weep aloud, tear their robes, throw dust and sit with him seven days and nights without a word, so great is his grief. It is the book’s finest moment of company. When they begin to explain, comfort turns into blame. Sometimes the best help is presence without explanation."
    },
    quote: { ref: "2:13",
      zh: "他們就同他七天七夜坐在地上",
      en: "they sat down with him on the ground seven days and seven nights" },
    keyVerses: ["2:11", "2:12", "2:13"],
    intro: {
      zh: "有時愛是沉默地坐下（2:13）。",
      en: "Sometimes love simply sits down (2:13)."
    },
    tip: {
      zh: "猶太喪禮有「坐七」的習俗。",
      en: "Jewish mourning keeps a seven-day sitting."
    },
    related: ["eliphaz_the_temanite", "bildad_the_shuhite", "zophar_the_naamathite"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "cursing_the_day_of_birth", book: "job", no: 6, kind: "other", type: "vision", rarity: 3,
    zh: "咒詛生日", en: "Cursing the Day",
    tag: { zh: "願那日滅沒", en: "Let That Day Perish" },
    role: { zh: "沉默打破後的第一聲呼喊（3 章）", en: "The first cry after the silence (ch. 3)" },
    ch: [3],
    passages: ["3:1-26"],
    moves: [
      { zh: "開口咒詛", en: "Opening His Mouth", ref: "3:1",
        dzh: "約伯開口咒詛自己的生日",
        den: "Job opened his mouth, and cursed the day of his birth." },
      { zh: "願日滅沒", en: "Let the Day Die", ref: "3:3",
        dzh: "願我生的那日和說懷了男胎的那夜都滅沒。",
        den: "“Let the day perish in which I was born" }
    ],
    traits: [
      { k: "strength", zh: "誠實說出絕望，不裝作平安", en: "Speaks despair honestly, not pretending" },
      { k: "identity", zh: "咒詛生日，卻沒有咒詛神", en: "Curses his birthday, not God" }
    ],
    lesson: {
      zh: "七天之後，約伯先開口。他不向神發誓愛不愛，而是咒詛自己的生日，但願從未出生，或出母胎就死。聖經把這樣黑暗的話保留下來。信仰裡可以有低谷、有「我不想活」的呼喊。今日若有人有類似的念頭，請不要獨自承受，找身邊的人或專業幫助。",
      en: "After seven days Job speaks first. He curses not God but the day of his birth, wishing he had never been born or had died at birth. Scripture keeps such dark words. Faith can have low places and cries of “I do not want to live.” If someone today feels that way, they should not carry it alone but turn to people nearby or professional help."
    },
    quote: { ref: "3:3",
      zh: "願我生的那日和說懷了男胎的那夜都滅沒",
      en: "Let the day perish in which I was born" },
    keyVerses: ["3:1", "3:3", "3:11", "3:20", "3:26"],
    intro: {
      zh: "全書第一首哀歌（3 章）。",
      en: "The book’s first lament (ch. 3)."
    },
    tip: {
      zh: "對照耶利米書 20:14-18。",
      en: "Compare Jeremiah 20:14–18."
    },
    related: ["seven_days_of_silence", "eliphaz_the_temanite"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "eliphaz_the_temanite", book: "job", no: 7, kind: "person", type: "wisdom", rarity: 2,
    zh: "提幔人以利法", en: "Eliphaz the Temanite",
    tag: { zh: "種甚麼收甚麼", en: "You Reap What You Sow" },
    role: { zh: "朋友中最先發言的長者（4–5、15、22 章）", en: "The eldest voice, first to speak (chs. 4–5, 15, 22)" },
    ch: [4, 5, 15, 22],
    passages: ["4:1-9", "4:17-21", "22:1-11"],
    moves: [
      { zh: "無辜者不亡？", en: "Who Perished Innocent?", ref: "4:7",
        dzh: "無辜的人有誰滅亡？正直的人在何處剪除？",
        den: "whoever perished, being innocent? Or where were the upright cut off?" },
      { zh: "收割自己種的", en: "Reaping the Crop", ref: "4:8",
        dzh: "耕罪孽、種毒害的人都照樣收割。",
        den: "those who plow iniquity, and sow trouble, reap the same." }
    ],
    traits: [
      { k: "weakness", zh: "把原則當公式，套在約伯身上", en: "Turns a principle into a formula for Job" },
      { k: "weakness", zh: "到第三輪直指他剝削窮人，毫無證據（22 章）", en: "By round three accuses him of oppression without proof (ch. 22)" }
    ],
    lesson: {
      zh: "以利法起初溫和，引用異象：必死的人豈能比神公義。他相信報應：善有善報、惡有惡報。這話有部分道理（箴言也如此說），可是用在約伯身上就錯了。越辯越急，最後憑空指控他苛待窮人。正確的教義說錯了對象，也可以傷人。",
      en: "Eliphaz begins gently, telling of a night vision: can a mortal be more just than God? He believes in retribution: good brings good, evil brings evil. It holds partly (Proverbs says so too) but is wrong applied to Job. As the debate heats he accuses Job, without evidence, of mistreating the poor. Sound doctrine aimed at the wrong person can wound."
    },
    quote: { ref: "4:17",
      zh: "人豈能比造他的主潔淨嗎",
      en: "Shall a man be more pure than his Maker?" },
    keyVerses: ["4:7", "4:8", "4:17", "5:17", "15:14", "22:5"],
    intro: {
      zh: "「按我所見。」（4:8）經驗之談，卻沒有看見全貌。",
      en: "“According to what I have seen” (4:8): experience, but not the whole picture."
    },
    tip: {
      zh: "42:7 神特別對以利法說話。",
      en: "God addresses Eliphaz by name in 42:7."
    },
    related: ["bildad_the_shuhite", "zophar_the_naamathite", "restored_twofold"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "bildad_the_shuhite", book: "job", no: 8, kind: "person", type: "wisdom", rarity: 2,
    zh: "書亞人比勒達", en: "Bildad the Shuhite",
    tag: { zh: "考問前代", en: "Ask the Former Age" },
    role: { zh: "訴諸祖先傳統的朋友（8、18、25 章）", en: "The friend who appeals to tradition (chs. 8, 18, 25)" },
    ch: [8, 18, 25],
    passages: ["8:1-10", "18:1-21", "25:1-6"],
    moves: [
      { zh: "只要清潔", en: "If You Were Pure", ref: "8:6",
        dzh: "你若清潔正直，他必定為你起來",
        den: "If you were pure and upright, surely now he would awaken for you" },
      { zh: "問問前人", en: "Ask the Ancestors", ref: "8:8",
        dzh: "請你考問前代",
        den: "“Please inquire of past generations." }
    ],
    traits: [
      { k: "weakness", zh: "暗示兒女因罪而死（8:4）", en: "Implies his children died for sin (8:4)" },
      { k: "identity", zh: "以傳統智慧為依據", en: "Grounds himself in tradition" }
    ],
    lesson: {
      zh: "比勒達說神不偏屈公義；你兒女得罪祂，祂就任他們受報（8:3-4），你若清潔，祂必使你興旺。他叫約伯考問祖宗。傳統有智慧，但拿來對付喪子之痛極其冷酷。第二、三次發言更短更尖銳，最後只說人如蟲。",
      en: "Bildad says God does not pervert justice; if your children sinned, he gave them over (8:3–4); if you were pure he would make you prosper, and ask the fathers. Tradition holds wisdom, but aimed at a bereaved father it is cruel. His later speeches grow shorter and sharper, ending with man as a worm."
    },
    quote: { ref: "8:7",
      zh: "你起初雖然微小，終久必甚發達",
      en: "Though your beginning was small, yet your latter end would greatly increase." },
    keyVerses: ["8:3", "8:4", "8:6", "8:7", "8:8", "25:4"],
    intro: {
      zh: "有時對的句子出自錯的人（8:7）。",
      en: "A true-sounding sentence in the wrong mouth (8:7)."
    },
    tip: {
      zh: "8:7 常被單獨引用，請看上下文。",
      en: "8:7 is often quoted alone; read it in context."
    },
    related: ["eliphaz_the_temanite", "zophar_the_naamathite"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "zophar_the_naamathite", book: "job", no: 9, kind: "person", type: "wisdom", rarity: 2,
    zh: "拿瑪人瑣法", en: "Zophar the Naamathite",
    tag: { zh: "你豈能測透全能者", en: "Can You Probe the Almighty?" },
    role: { zh: "最直接嚴厲的朋友（11、20 章）", en: "The bluntest of the friends (chs. 11, 20)" },
    ch: [11, 20],
    passages: ["11:1-20", "20:1-29"],
    moves: [
      { zh: "神深不可測", en: "Unsearchable", ref: "11:7",
        dzh: "你考察就能測透神嗎？",
        den: "“Can you fathom the mystery of God?" },
      { zh: "除掉罪孽", en: "Put Sin Away", ref: "11:14",
        dzh: "你手裡若有罪孽，就當遠遠地除掉",
        den: "If iniquity is in your hand, put it far away." }
    ],
    traits: [
      { k: "weakness", zh: "說神罰他還輕了（11:6）", en: "Says God punishes less than deserved (11:6)" },
      { k: "identity", zh: "只發言兩次", en: "Speaks only twice" }
    ],
    lesson: {
      zh: "瑣法斥責約伯多言，說神追討的比他罪孽應得的還少（11:6），勸他除掉罪惡便可仰臉（11:13-15）。他對神的奧祕說得很美，卻用它來堵住受苦者的口。人可以一面承認神不可測，一面又自以為知道祂為何使人受苦，這是矛盾。",
      en: "Zophar rebukes Job’s many words, says God exacts less than his guilt deserves (11:6) and that if he puts sin away he may lift his face (11:13–15). He speaks finely of God’s mystery yet uses it to silence a sufferer. One can confess God unsearchable while presuming to know why he lets another suffer: a contradiction."
    },
    quote: { ref: "11:7",
      zh: "你豈能盡情測透全能者嗎",
      en: "can you probe the limits of the Almighty?" },
    keyVerses: ["11:6", "11:7", "11:13", "11:14", "20:5"],
    intro: {
      zh: "高深的神學，冷硬的態度（11:7）。",
      en: "Lofty theology, hard manner (11:7)."
    },
    tip: {
      zh: "第三輪對話裡瑣法沒有出現。",
      en: "Zophar is silent in the third round."
    },
    related: ["eliphaz_the_temanite", "bildad_the_shuhite"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "no_umpire_between_us", book: "job", no: 10, kind: "other", type: "faith", rarity: 4,
    zh: "渴望中保", en: "Longing for an Umpire",
    tag: { zh: "在天有我的見證", en: "My Witness Is on High" },
    role: { zh: "從「沒有中人」到「在上有中保」（9、16 章）", en: "From no umpire to a witness on high (chs. 9, 16)" },
    ch: [9, 16],
    passages: ["9:32-35", "16:18-22"],
    moves: [
      { zh: "沒有聽訟的人", en: "No Umpire", ref: "9:33",
        dzh: "我們中間沒有聽訟的人可以向我們兩造按手。",
        den: "There is no umpire between us, that might lay his hand on us both." },
      { zh: "在上有中保", en: "A Witness Above", ref: "16:19",
        dzh: "現今，在天有我的見證，在上有我的中保。",
        den: "my witness is in heaven. He who vouches for me is on high." }
    ],
    traits: [
      { k: "strength", zh: "絕望中仍向神流淚（16:20）", en: "Still pours tears out to God (16:20)" },
      { k: "identity", zh: "基督徒常聯想到耶穌為中保", en: "Christians often hear a foreshadow of Christ" }
    ],
    lesson: {
      zh: "約伯覺得與神打官司太不對等：祂不是人，沒有中間人按手調停（9:32-33）。幾章後卻說：在天有我的見證，在上有替我作保的（16:19）。他向神控訴神，又指望神自己作他的辯護。信心在矛盾中生長。新約說有一位中保（提前 2:5）。",
      en: "Job feels a lawsuit with God is uneven: God is no man, and no one can lay a hand on both (9:32–33). Chapters later he says his witness is in heaven and one vouches for him on high (16:19). He appeals to God against God and hopes God will be his defender. Faith grows through contradiction. The New Testament speaks of one mediator (1 Tim 2:5)."
    },
    quote: { ref: "16:19",
      zh: "在天有我的見證",
      en: "my witness is in heaven" },
    keyVerses: ["9:32", "9:33", "16:19", "16:20", "16:21"],
    intro: {
      zh: "一邊控訴，一邊盼望（16:19-20）。",
      en: "Accusing and hoping at once (16:19–20)."
    },
    tip: {
      zh: "把 9:33 與 16:19 放在一起讀。",
      en: "Read 9:33 and 16:19 side by side."
    },
    related: ["my_redeemer_lives", "come_out_like_gold"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "my_redeemer_lives", book: "job", no: 11, kind: "other", type: "faith", rarity: 6,
    zh: "我的救贖主活著", en: "My Redeemer Lives",
    tag: { zh: "末了必站立在地上", en: "He Will Stand at the Last" },
    role: { zh: "絕望深處的一聲確信（19:25–27）", en: "A cry of certainty from the depths (19:25–27)" },
    ch: [19],
    passages: ["19:21-27"],
    moves: [
      { zh: "末後站立", en: "Standing at the End", ref: "19:25",
        dzh: "我知道我的救贖主活著，末了必站立在地上。",
        den: "I know that my Redeemer lives. In the end, he will stand upon the earth." },
      { zh: "親眼得見", en: "I Shall See", ref: "19:26",
        dzh: "我必在肉體之外得見神。",
        den: "then in my flesh shall I see God" }
    ],
    traits: [
      { k: "strength", zh: "在朋友都棄他時仍有確信（19:19、25）", en: "Certain even as friends desert him (19:19, 25)" },
      { k: "identity", zh: "「救贖主」原指為親屬出頭的至親", en: "A “redeemer” is the kinsman who stands up for you" }
    ],
    lesson: {
      zh: "約伯說親友離棄他、皮包骨，求朋友可憐（19:19-21）。然後忽然：我知道我的救贖主活著！這位為他伸冤的「至親」（參利 25:25；得 4 章），末了必站立。「肉體之外」或「在肉體中」的譯法有爭議；基督徒常讀作復活盼望。無論如何，這是一個失去一切的人相信：事情的最後一句話不是苦難。",
      en: "Friends and family have left him, he is skin and bone, and he begs pity (19:19–21). Then suddenly: I know that my Redeemer lives! The kinsman-defender (see Lev 25:25; Ruth 4) will stand at the last. Whether 19:26 means “without” or “from” my flesh is debated, and Christians often read a resurrection hope. Either way, a man who has lost everything trusts that suffering does not have the last word."
    },
    quote: { ref: "19:25",
      zh: "我知道我的救贖主活著",
      en: "I know that my Redeemer lives." },
    keyVerses: ["19:19", "19:23", "19:25", "19:26", "19:27"],
    intro: {
      zh: "全書最亮的一句（19:25）。",
      en: "The brightest line in the book (19:25)."
    },
    tip: {
      zh: "韓德爾《彌賽亞》引用此句。",
      en: "Handel’s Messiah sets this verse."
    },
    related: ["no_umpire_between_us", "now_my_eye_sees_you"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "come_out_like_gold", book: "job", no: 12, kind: "other", type: "faith", rarity: 4,
    zh: "煉後如金", en: "Come Out Like Gold",
    tag: { zh: "他知道我的路", en: "He Knows My Way" },
    role: { zh: "找不著神，仍相信神知道（23 章）", en: "Cannot find God, yet trusts God knows (ch. 23)" },
    ch: [23],
    passages: ["23:1-17"],
    moves: [
      { zh: "尋不著", en: "If Only I Could Find Him", ref: "23:3",
        dzh: "惟願我能知道在哪裡可以尋見神，能到他的臺前",
        den: "Oh that I knew where I might find him! That I might come even to his seat!" },
      { zh: "試煉如金", en: "Tried as Gold", ref: "23:10",
        dzh: "他試煉我之後，我必如精金。",
        den: "When he has tried me, I shall come out like gold." }
    ],
    traits: [
      { k: "strength", zh: "找不到神，卻確信神看得見", en: "Cannot see God, but is sure God sees him" },
      { k: "weakness", zh: "心裡也懼怕（23:15-16）", en: "Still afraid (23:15–16)" }
    ],
    lesson: {
      zh: "約伯往東往西都找不到神（23:8-9），卻說：然而祂知道我所行的路，試煉我之後，我必如精金。他自己也不全明白，下一句又說自己害怕。信心不必消除恐懼。熔爐比喻常見於聖經（箴 17:3）。重點是被認識，而不是明白一切。",
      en: "Job goes east and west and cannot find God (23:8–9), yet: but he knows the way I take; when he has tried me I shall come out like gold. He does not understand it all, and soon admits fear. Faith need not abolish fear. The furnace image runs through Scripture (Prov 17:3). The point is being known rather than knowing everything."
    },
    quote: { ref: "23:10",
      zh: "然而他知道我所行的路",
      en: "But he knows the way that I take." },
    keyVerses: ["23:3", "23:8", "23:9", "23:10", "23:15"],
    intro: {
      zh: "黑暗中仍說「他知道」（23:10）。",
      en: "In the dark he still says, “he knows” (23:10)."
    },
    tip: {
      zh: "對照彼得前書 1:6-7。",
      en: "Compare 1 Peter 1:6–7."
    },
    related: ["my_redeemer_lives", "no_umpire_between_us"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "where_shall_wisdom_be_found", book: "job", no: 13, kind: "other", type: "wisdom", rarity: 5,
    zh: "智慧何處尋", en: "Where Is Wisdom?",
    tag: { zh: "敬畏主就是智慧", en: "The Fear of the Lord" },
    role: { zh: "一首插在辯論中的智慧詩（28 章）", en: "A wisdom poem set within the debate (ch. 28)" },
    ch: [28],
    passages: ["28:1-28"],
    moves: [
      { zh: "哪裡可尋", en: "Where Can It Be Found?", ref: "28:12",
        dzh: "智慧有何處可尋？聰明之處在哪裡呢？",
        den: "where shall wisdom be found? Where is the place of understanding?" },
      { zh: "敬畏主", en: "Fear the Lord", ref: "28:28",
        dzh: "敬畏主就是智慧；遠離惡便是聰明。",
        den: "the fear of the Lord, that is wisdom. To depart from evil is understanding." }
    ],
    traits: [
      { k: "strength", zh: "用採礦的圖畫：人能挖出金銀，挖不出智慧", en: "Mining images: we dig up gold but not wisdom" },
      { k: "identity", zh: "只有神知道它的道路（28:23）", en: "Only God knows its way (28:23)" }
    ],
    lesson: {
      zh: "詩人描寫人在地下開礦、鑿穿磐石，甚麼寶藏都能找到；可是智慧無法用金子買到，深淵和海都說「不在我內」。神知道它的所在，因祂察看天下。祂對人說：敬畏主就是智慧，遠離惡便是聰明。辯論各方都自以為懂苦難；這首詩提醒：人的智慧有限，出發點是敬畏。",
      en: "The poet pictures miners tunnelling through rock and finding every treasure, yet wisdom cannot be bought with gold, and the deep and sea say “it is not in me.” God knows its place, for he sees under all heaven, and he says to humans: the fear of the Lord is wisdom, and turning from evil is understanding. All sides claim to understand suffering; the poem reminds us our wisdom is limited and begins in reverence."
    },
    quote: { ref: "28:23",
      zh: "神明白智慧的道路",
      en: "God understands its way" },
    keyVerses: ["28:1", "28:12", "28:13", "28:23", "28:28"],
    intro: {
      zh: "人挖得出金，挖不出智慧（28:12）。",
      en: "We mine gold but not wisdom (28:12)."
    },
    tip: {
      zh: "對照箴言 8 章。",
      en: "Compare Proverbs 8."
    },
    related: ["elihu_the_young_voice", "out_of_the_whirlwind"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "let_the_almighty_answer", book: "job", no: 14, kind: "other", type: "power", rarity: 3,
    zh: "起誓自清", en: "The Oath of Innocence",
    tag: { zh: "願全能者回答我", en: "Let the Almighty Answer" },
    role: { zh: "約伯最後的長篇辯護（31 章）", en: "Job’s last and longest defence (ch. 31)" },
    ch: [31],
    passages: ["31:1-40"],
    moves: [
      { zh: "與眼立約", en: "A Covenant With My Eyes", ref: "31:1",
        dzh: "我與眼睛立約，怎能戀戀瞻望處女呢？",
        den: "“I made a covenant with my eyes, how then should I look lustfully at a young woman?" },
      { zh: "求全能者回答", en: "Answer Me", ref: "31:35",
        dzh: "惟願有一位肯聽我！",
        den: "oh that I had one to hear me!" }
    ],
    traits: [
      { k: "strength", zh: "列出內心、公義、憐貧的高標準", en: "A high standard of heart, justice and care for the poor" },
      { k: "weakness", zh: "也隱含要求神交代", en: "Also demands that God account to him" }
    ],
    lesson: {
      zh: "約伯用一連串「若我……就讓……」起誓：沒有貪色、欺騙、苛待僕婢、不理孤寡、倚靠財富、幸災樂禍。這是舊約裡很高的道德描寫，連心思都包括。最後他說：這是我的簽押，願全能者回答我！他把案子遞到神面前。自義的聲音與誠實的勇氣交織在一起。",
      en: "Job swears a string of “if I … then let …” oaths: no lust, deceit, mistreating servants, neglecting widow and orphan, trusting wealth or gloating over enemies. It is one of the Old Testament’s highest moral portraits, reaching into thought. “Here is my signature; let the Almighty answer me!” He files his case with God, self-vindication and honest courage mingled."
    },
    quote: { ref: "31:35",
      zh: "願全能者回答我",
      en: "Let the Almighty answer me!" },
    keyVerses: ["31:1", "31:16", "31:17", "31:24", "31:35", "31:40"],
    intro: {
      zh: "一份簽了名的訴狀（31:35）。",
      en: "A signed petition (31:35)."
    },
    tip: {
      zh: "「約伯的話說完了」（31:40）。",
      en: "“The words of Job are ended” (31:40)."
    },
    related: ["out_of_the_whirlwind", "elihu_the_young_voice"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "elihu_the_young_voice", book: "job", no: 15, kind: "person", type: "wisdom", rarity: 3,
    zh: "以利戶", en: "Elihu",
    tag: { zh: "年輕人忍不住開口", en: "The Young Man Speaks" },
    role: { zh: "等長者說完才發言的年輕人（32–37 章）", en: "A young man who waited for his elders (chs. 32–37)" },
    ch: [32, 33, 34, 35, 36, 37],
    names: ["以利戶"],
    moves: [
      { zh: "靈使人明白", en: "Breath Gives Insight", ref: "32:8",
        dzh: "但在人裡面有靈；全能者的氣使人有聰明。",
        den: "the breath of the Almighty gives them understanding." },
      { zh: "神不作惡", en: "God Does No Wrong", ref: "34:10",
        dzh: "神斷不致行惡；全能者斷不致作孽。",
        den: "far be it from God, that he should do wickedness" }
    ],
    traits: [
      { k: "strength", zh: "指出神也藉苦難教導、提醒人（33、36 章）", en: "Says suffering may teach and warn (chs. 33, 36)" },
      { k: "weakness", zh: "自信滿滿，語氣有時傲慢", en: "Very sure of himself, at times proud" }
    ],
    lesson: {
      zh: "以利戶氣憤約伯自以為義，又氣憤三友找不到回答。他說神藉異夢和痛苦喚醒人，目的是挽回靈魂（33:14-30）。他的話比三友多一層盼望，但仍推斷約伯有錯。神最後沒有提到他，解經者評價不一。有些人接近真理，卻仍未說中。",
      en: "Elihu is angry that Job justified himself and the friends found no answer. He says God uses dreams and pain to wake people and save their souls (33:14–30). His words add more hope than the friends’, yet still assume Job erred. God never mentions him afterwards, and interpreters weigh him differently. One can come near the truth and still miss."
    },
    quote: { ref: "32:8",
      zh: "全能者的氣使人有聰明",
      en: "the breath of the Almighty gives them understanding" },
    keyVerses: ["32:2", "32:8", "33:14", "34:10", "36:15", "37:23"],
    intro: {
      zh: "「我年輕，你們老邁。」（32:6）",
      en: "“I am young and you are very old” (32:6)."
    },
    tip: {
      zh: "36–37 章描寫雷雨，像神出場前的序曲。",
      en: "The storm in chs. 36–37 heralds God’s speech."
    },
    related: ["out_of_the_whirlwind", "where_shall_wisdom_be_found"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "out_of_the_whirlwind", book: "job", no: 16, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "旋風中的聲音", en: "Out of the Whirlwind",
    tag: { zh: "你在哪裡呢", en: "Where Were You?" },
    role: { zh: "神以一連串問題回答（38–39 章）", en: "God answers with a stream of questions (chs. 38–39)" },
    ch: [38, 39],
    passages: ["38:1-41", "39:1-30"],
    moves: [
      { zh: "你在哪裡", en: "Where Were You?", ref: "38:4",
        dzh: "我立大地根基的時候，你在哪裡呢？",
        den: "“Where were you when I laid the foundations of the earth?" },
      { zh: "晨星歌唱", en: "Morning Stars Sing", ref: "38:7",
        dzh: "那時，晨星一同歌唱；神的眾子也都歡呼。",
        den: "when the morning stars sang together, and all the sons of God shouted for joy?" }
    ],
    traits: [
      { k: "identity", zh: "神終於說話——約伯最渴望的", en: "God speaks at last, as Job longed" },
      { k: "strength", zh: "從星宿到野山羊、鷹，祂都顧念", en: "Cares from stars to mountain goats and eagles" }
    ],
    lesson: {
      zh: "神不解釋試驗，不為自己辯護，只問：大地的根基、海的界限、雪庫、星座、野驢、鷹，你知道嗎？這些問題讓約伯看見世界遠比他的官司大，且神在其中細心照管，連無人之地的雨也記得（38:26）。祂不是壓倒約伯，而是向他顯現、與他說話。有時比答案更需要的，是那位說話的神。",
      en: "God neither explains the test nor defends himself. He asks: the earth’s foundations, the sea’s bounds, the storehouses of snow, the constellations, wild donkey and eagle, do you know? The world is far bigger than Job’s case, and God tends it carefully, even rain on land where no one lives (38:26). He does not crush Job but appears and speaks. Sometimes more than an answer we need the one who speaks."
    },
    quote: { ref: "38:4",
      zh: "我立大地根基的時候，你在哪裡呢",
      en: "Where were you when I laid the foundations of the earth?" },
    keyVerses: ["38:1", "38:2", "38:4", "38:7", "38:41", "39:27"],
    intro: {
      zh: "風暴中傳來問題（38:1）。",
      en: "Questions come out of the storm (38:1)."
    },
    tip: {
      zh: "慢慢讀 38–39 章，像看一場自然紀錄片。",
      en: "Read chs. 38–39 slowly, like a tour of creation."
    },
    related: ["behemoth_and_leviathan", "now_my_eye_sees_you", "let_the_almighty_answer"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "behemoth_and_leviathan", book: "job", no: 17, kind: "other", type: "beast", rarity: 5,
    zh: "河馬與鱷魚", en: "Behemoth and Leviathan",
    tag: { zh: "我造你也造牠", en: "Made as Well as You" },
    role: { zh: "人無法馴服的兩隻巨獸（40–41 章）", en: "Two beasts no one can tame (chs. 40–41)" },
    ch: [40, 41],
    passages: ["40:15-24", "41:1-34"],
    moves: [
      { zh: "吃草如牛", en: "Grass Like an Ox", ref: "40:15",
        dzh: "你且觀看河馬；我造你也造牠。",
        den: "“See now, behemoth, which I made as well as you." },
      { zh: "能釣牠嗎", en: "Can You Catch It?", ref: "41:1",
        dzh: "你能用魚鉤釣上鱷魚嗎？",
        den: "“Can you draw out Leviathan with a fish hook" }
    ],
    traits: [
      { k: "strength", zh: "力量強大，人不能制伏", en: "Mighty beyond human control" },
      { k: "identity", zh: "可能是河馬和鱷魚，也象徵混沌", en: "Perhaps hippo and crocodile, also images of chaos" }
    ],
    lesson: {
      zh: "神請約伯看貝希摩斯（和合本譯「河馬」）和力威亞探（譯「鱷魚」）。它們力大無比，人抓不住、馴不了。學者對它們的身分看法不同。重點是：連最可怕的力量都在神手中；人管不了的，祂管得了。面對失控的苦難，這是一種安慰。",
      en: "God asks Job to look at Behemoth (the Chinese Union Version renders it “hippo”) and Leviathan (“crocodile”). Enormously strong, they cannot be caught or tamed. Scholars differ on what they are. The point: even the most fearsome powers are in God’s hand; what we cannot control, he can. In the face of chaotic suffering that is a comfort."
    },
    quote: { ref: "40:15",
      zh: "我造你也造牠",
      en: "which I made as well as you" },
    keyVerses: ["40:15", "40:19", "41:1", "41:10", "41:11", "41:34"],
    intro: {
      zh: "神指著巨獸給約伯看（40:15）。",
      en: "God points at the great beasts (40:15)."
    },
    tip: {
      zh: "詩篇 104:26 也提力威亞探。",
      en: "Psalm 104:26 also names Leviathan."
    },
    related: ["out_of_the_whirlwind", "now_my_eye_sees_you"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "now_my_eye_sees_you", book: "job", no: 18, kind: "other", type: "vision", rarity: 5,
    zh: "親眼看見你", en: "Now My Eye Sees You",
    tag: { zh: "從風聞到看見", en: "From Hearing to Seeing" },
    role: { zh: "約伯摀口、謙卑回應（40:3–5；42:1–6）", en: "Job covers his mouth and responds humbly (40:3–5; 42:1–6)" },
    ch: [40, 42],
    passages: ["40:3-5", "42:1-6"],
    moves: [
      { zh: "摀口無言", en: "Hand on Mouth", ref: "40:4",
        dzh: "我是卑賤的！我用甚麼回答你呢？",
        den: "“Behold, I am of small account. What shall I answer you?" },
      { zh: "從聽到看見", en: "Ears to Eyes", ref: "42:5",
        dzh: "我從前風聞有你，現在親眼看見你。",
        den: "I had heard of you by the hearing of the ear, but now my eye sees you." }
    ],
    traits: [
      { k: "strength", zh: "在還未得回任何東西時就歸服", en: "Yields before anything is restored" },
      { k: "identity", zh: "懊悔的不是朋友所指的罪", en: "Repents, but not of the friends’ charges" }
    ],
    lesson: {
      zh: "約伯沒有得到解釋，卻說我從前風聞有你，現在親眼看見你，因此厭惡自己（或：收回我的話），在塵土中懊悔（42:5-6）。這裡的「懊悔」不等於承認朋友所控的罪，更像是承認自己說了不明白的事（42:3）。與神相遇比解釋更能安頓人。",
      en: "Job receives no explanation, yet says: I had heard of you, but now my eye sees you, so I abhor myself (or take back my words) and repent in dust and ashes (42:5–6). This repentance is not an admission of the friends’ charges; it is more that he spoke of what he did not understand (42:3). Meeting God settles him more than explanation could."
    },
    quote: { ref: "42:5",
      zh: "現在親眼看見你",
      en: "now my eye sees you" },
    keyVerses: ["40:4", "42:2", "42:3", "42:5", "42:6"],
    intro: {
      zh: "問題沒有被回答，人卻被遇見（42:5）。",
      en: "The question goes unanswered, yet the man is met (42:5)."
    },
    tip: {
      zh: "對照以賽亞書 6:5。",
      en: "Compare Isaiah 6:5."
    },
    related: ["out_of_the_whirlwind", "restored_twofold", "my_redeemer_lives"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "restored_twofold", book: "job", no: 19, kind: "other", type: "harvest", rarity: 4,
    zh: "加倍的賜福", en: "Restored Twofold",
    tag: { zh: "為朋友祈禱之後", en: "After Praying for Friends" },
    role: { zh: "神責備朋友、堅立約伯（42:7–17）", en: "God rebukes the friends and restores Job (42:7–17)" },
    ch: [42],
    passages: ["42:7-17"],
    moves: [
      { zh: "朋友說錯了", en: "The Friends Were Wrong", ref: "42:7",
        dzh: "因為你們議論我不如我的僕人約伯說的是。",
        den: "you have not spoken of me the thing that is right, as my servant Job has." },
      { zh: "加倍賜給", en: "Twice as Much", ref: "42:10",
        dzh: "耶和華賜給他的比他從前所有的加倍。",
        den: "Yahweh gave Job twice as much as he had before." }
    ],
    traits: [
      { k: "strength", zh: "為傷害自己的人代求（42:8、10）", en: "Prays for those who hurt him (42:8, 10)" },
      { k: "identity", zh: "女兒與兒子一同承產（42:15）", en: "Daughters inherit beside sons (42:15)" }
    ],
    lesson: {
      zh: "神說朋友議論祂不如約伯正確，叫他們獻祭，由約伯代求。約伯為朋友禱告時，神使他從苦境轉回，加倍賜福。親友前來安慰、各送禮物。他又有七子三女，活到一百四十歲。復興不抹去喪子之痛；失去的兒女仍是失去。結局不是「受苦必得回報」的公式，而是神的恩典。",
      en: "God says the friends have not spoken rightly of him as Job did, and tells them to sacrifice while Job prays for them. As Job prays for his friends God turns his fortunes and gives twice as much. Family come to comfort him with gifts. He has seven sons and three daughters again and lives a hundred and forty years. Restoration does not erase the loss; the children who died remain lost. The ending is grace, not a formula that suffering always pays."
    },
    quote: { ref: "42:12",
      zh: "耶和華後來賜福給約伯比先前更多",
      en: "Yahweh blessed the latter end of Job more than his beginning." },
    keyVerses: ["42:7", "42:8", "42:10", "42:11", "42:12", "42:17"],
    intro: {
      zh: "禱告中朋友得赦，約伯得復（42:10）。",
      en: "In prayer the friends are pardoned and Job restored (42:10)."
    },
    tip: {
      zh: "雅各書 5:11 論約伯的忍耐。",
      en: "James 5:11 speaks of Job’s endurance."
    },
    related: ["now_my_eye_sees_you", "job_of_uz", "eliphaz_the_temanite"]
  }
);
