// 摩爾門經人物卡 · 摩羅乃書 (Moroni) — book info + cards.
// Verse text comes from data/bom-moroni.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// where the site knows it; less familiar names are rendered by sound with the English in parentheses.
// Flagged rather than decided: the teaching that little children need no baptism (ch. 8); the invitation to ask God whether
// these things are true (10:3-5); and the book's harsh account of its last days (ch. 9, kept brief and without gore).

window.BOOKS.push({
  id: "bom-moroni",
  zh: "摩羅乃書", en: "Moroni", abbr: { zh: "摩羅", en: "Moro" },
  order: 81, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Moroni",
  enOnly: true, official: "moro",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 10,
  fan: ["charity_never_fails", "ask_with_a_sincere_heart", "moroni_wanders_alone"],
  summary: {
    zh: "摩羅乃書是全摩爾門經的最後一卷。摩羅乃孤身流亡，不肯否認基督，寫下教會的儀式（按立、聖餐、洗禮、聚會），記錄父親摩爾門關於信、望、愛的講道和書信，又引述父親談幼兒無需受洗。最後他呼籲讀者以真誠的心向神查問，承認各樣恩賜，歸向基督得以完全，然後告別。",
    en: "Moroni is the last book. Fleeing alone and refusing to deny Christ, Moroni records the church’s practices (ordaining, the sacrament, baptism, meetings), preserves his father’s sermon on faith, hope and charity and his letters, including one against baptizing little children, then urges the reader to ask God with a sincere heart, to own every gift, to come unto Christ and be perfected, and says farewell."
  },
  outline: [
    { zh: "流亡中的書寫", en: "Writing in flight" },
    { zh: "賜聖靈", en: "Giving the Spirit" },
    { zh: "按立", en: "Ordination" },
    { zh: "聖餐：餅", en: "The bread" },
    { zh: "聖餐：酒", en: "The wine" },
    { zh: "受洗與聚會", en: "Baptism and meetings" },
    { zh: "信望愛講道", en: "Faith, hope and charity" },
    { zh: "論幼兒受洗", en: "On little children" },
    { zh: "末日書信", en: "A letter in dark days" },
    { zh: "最後勸勉與告別", en: "Last exhortation" }
  ],
  notes: {
    zh: "小提示：摩羅乃書很短但被常引用：第 7 章（愛），第 10 章（求問真理與恩賜）。第 8 章反對幼兒受洗，與不少教會傳統不同；本站只如實介紹。本站照書中敘述介紹，不評定其歷史性或教義。",
    en: "Good to know: Moroni is short but often quoted, especially chapter 7 (charity) and chapter 10 (asking for truth, spiritual gifts). Chapter 8 rejects infant baptism, unlike many churches; this site reports it as written and does not rule on its history or doctrine."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "moroni_wanders_alone", book: "bom-moroni", no: 1, kind: "person", type: "faith", rarity: 5,
    zh: "流亡的摩羅乃", en: "Moroni in Flight",
    tag: { zh: "不肯否認基督", en: "I Will Not Deny" },
    role: { zh: "最後的記錄者（1 章）", en: "The last of the record keepers (ch. 1)" },
    ch: [1],
    passages: ["1:1-4"],
    moves: [
      { zh: "堅持不認否", en: "I Will Not Deny", ref: "1:3",
        dzh: "我摩羅乃不否認基督，所以到處流浪保住性命。",
        den: "I, Moroni, will not deny the Christ" },
      { zh: "流離自保", en: "Wandering", ref: "1:3",
        dzh: "我盡可能四處漂泊。",
        den: "I wander whithersoever I can for the safety of mine own life." }
    ],
    traits: [
      { k: "strength", zh: "在追殺中守住信仰", en: "Keeps faith while hunted" },
      { k: "identity", zh: "摩爾門的兒子", en: "Mormon’s son" }
    ],
    lesson: {
      zh: "原以為不再寫了，卻又多寫幾件事，盼望對後人有益。在危險裡，他仍想著讀者。信念不只是口號，是在逼迫下的一個選擇。",
      en: "He had not meant to write more, yet adds what may help others. Hunted, he still thinks of the reader. Conviction is a choice made under pressure, not a slogan."
    },
    quote: { ref: "1:3",
      zh: "我摩羅乃絕不否認基督",
      en: "I, Moroni, will not deny the Christ" },
    keyVerses: ["1:2", "1:3", "1:4"],
    intro: {
      zh: "最後一卷的作者（1:3）。",
      en: "The author of the last book (1:3)."
    },
    tip: {
      zh: "對照馬太福音 10:32-33。",
      en: "Compare Matthew 10:32–33."
    },
    related: ["last_farewell", "ask_with_a_sincere_heart"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "bread_and_wine_prayers", book: "bom-moroni", no: 2, kind: "other", type: "love", rarity: 3,
    zh: "聖餐禱文", en: "Prayers over Bread and Wine",
    tag: { zh: "常常記念他", en: "Always Remember Him" },
    role: { zh: "餅與酒的祝福（4–5 章）", en: "The blessing of bread and wine (chs. 4–5)" },
    ch: [4, 5],
    passages: ["4:1-3", "5:1-2"],
    moves: [
      { zh: "祝聖餅", en: "Bless the Bread", ref: "4:3",
        dzh: "求祝福這餅，使領受的人記念子的身體，常常記念他。",
        den: "that they may eat in remembrance of the body of thy Son" },
      { zh: "祝聖杯", en: "Bless the Cup", ref: "5:2",
        dzh: "求祝福這酒，使喝的人記念為他們流出的血。",
        den: "that they may do it in remembrance of the blood of thy Son, which was shed for them" }
    ],
    traits: [
      { k: "identity", zh: "跪下以基督之名禱告", en: "Kneel and pray in Christ’s name" },
      { k: "strength", zh: "立願常守誡命", en: "A promise to keep the commandments" }
    ],
    lesson: {
      zh: "禱文簡潔：記念、承擔他的名、守誡命、有聖靈同在。固定的禱詞提醒我們常回到中心。",
      en: "The prayers are plain: remember, take his name, keep his commandments, have his Spirit. Fixed words bring us back to the centre."
    },
    quote: { ref: "4:3",
      zh: "他們願意承擔子的名，常常記念他",
      en: "willing to take upon them the name of thy Son, and always remember him" },
    keyVerses: ["4:2", "4:3", "5:2"],
    intro: {
      zh: "兩篇保存完整的禱文（4–5 章）。",
      en: "Two whole prayers preserved (chs. 4–5)."
    },
    tip: {
      zh: "對照哥林多前書 11:23-26。",
      en: "Compare 1 Corinthians 11:23–26."
    },
    related: ["baptized_and_nourished", "moroni_wanders_alone"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "baptized_and_nourished", book: "bom-moroni", no: 3, kind: "other", type: "harvest", rarity: 3,
    zh: "受洗與餵養", en: "Baptized and Nourished",
    tag: { zh: "按聖靈聚會", en: "Meeting Oft" },
    role: { zh: "初代教會的生活（6 章）", en: "Church life (ch. 6)" },
    ch: [6],
    passages: ["6:1-9"],
    moves: [
      { zh: "破碎痛悔", en: "A Broken Heart", ref: "6:2",
        dzh: "只有帶著破碎痛悔心靈、真心認罪的人才可受洗。",
        den: "save they came forth with a broken heart and a contrite spirit" },
      { zh: "常常相聚", en: "Meet Often", ref: "6:6",
        dzh: "他們常聚集領受餅酒，記念主耶穌。",
        den: "they did meet together oft to partake of bread and wine, in remembrance of the Lord Jesus." }
    ],
    traits: [
      { k: "strength", zh: "彼此記名、用神的話養育", en: "Members named and nourished by the word" },
      { k: "identity", zh: "聚會由聖靈帶領", en: "Meetings led by the Spirit" }
    ],
    lesson: {
      zh: "受洗後不是放任自流：記名、用神的話餵養、常聚會。信仰需要一個照顧人的群體。",
      en: "Baptism is not the end: names are kept, people are nourished by the word and meet often. Faith needs a community that looks after its members."
    },
    quote: { ref: "6:4",
      zh: "用神的良言餵養他們，使他們走在正路上",
      en: "remembered and nourished by the good word of God, to keep them in the right way" },
    keyVerses: ["6:2", "6:4", "6:6"],
    intro: {
      zh: "一幅簡樸的教會圖畫（6 章）。",
      en: "A plain picture of church life (ch. 6)."
    },
    tip: {
      zh: "對照希伯來書 10:24-25。",
      en: "Compare Hebrews 10:24–25."
    },
    related: ["bread_and_wine_prayers", "judging_good_from_evil"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "judging_good_from_evil", book: "bom-moroni", no: 4, kind: "other", type: "wisdom", rarity: 4,
    zh: "分辨善惡", en: "Judging Good from Evil",
    tag: { zh: "基督的靈在各人心中", en: "The Spirit of Christ in All" },
    role: { zh: "摩爾門講道的判準（7:4-19）", en: "Mormon’s test (7:4–19)" },
    ch: [7],
    passages: ["7:4-19"],
    moves: [
      { zh: "看其心意", en: "Real Intent", ref: "7:6",
        dzh: "心懷邪惡的人獻禮禱告，若不出於真心，一無益處。",
        den: "except he shall do it with real intent it profiteth him nothing." },
      { zh: "引人向善", en: "Invites to Good", ref: "7:13",
        dzh: "凡勸人行善、愛神、事奉祂的，都是出於神。",
        den: "every thing which inviteth and enticeth to do good, and to love God, and to serve him, is inspired of God." }
    ],
    traits: [
      { k: "strength", zh: "良知給人人分辨力", en: "Conscience given to everyone" },
      { k: "identity", zh: "以結果和動機判斷", en: "Judges by motive and fruit" }
    ],
    lesson: {
      zh: "判斷的方法很實用：它引你行善、信基督嗎？若是，就出於神。用這尺度去看今天影響你的聲音。",
      en: "The test is practical: does it lead you to do good and believe in Christ? Then it is of God. Measure the voices around you by it."
    },
    quote: { ref: "7:16",
      zh: "基督的靈賜給每個人，使人分辨善惡",
      en: "the Spirit of Christ is given to every man, that he may know good from evil" },
    keyVerses: ["7:6", "7:13", "7:16", "7:19"],
    intro: {
      zh: "分辨的智慧（7:16）。",
      en: "Wisdom to discern (7:16)."
    },
    tip: {
      zh: "對照馬太福音 7:16-20。",
      en: "Compare Matthew 7:16–20."
    },
    related: ["faith_hope_and_charity", "baptized_and_nourished"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "faith_hope_and_charity", book: "bom-moroni", no: 5, kind: "other", type: "faith", rarity: 4,
    zh: "信與望", en: "Faith and Hope",
    tag: { zh: "抓住每樣美善", en: "Lay Hold on Good" },
    role: { zh: "摩爾門論信心與盼望（7:20-44）", en: "Mormon on faith and hope (7:20–44)" },
    ch: [7],
    passages: ["7:20-44"],
    moves: [
      { zh: "憑信抓住", en: "Lay Hold by Faith", ref: "7:25",
        dzh: "人藉著信心，抓住每樣美善之事。",
        den: "by faith, they did lay hold upon every good thing" },
      { zh: "復活的盼望", en: "Hope of Life", ref: "7:41",
        dzh: "你們當藉基督的贖罪與復活大能，盼望得永生。",
        den: "ye shall have hope through the atonement of Christ and the power of his resurrection" }
    ],
    traits: [
      { k: "strength", zh: "信、望、愛三者相連", en: "Faith, hope, charity linked" },
      { k: "identity", zh: "由父親口述、兒子記下", en: "A father’s words, kept by his son" }
    ],
    lesson: {
      zh: "信、望、愛是一條鏈：有信就有盼望，有盼望就生愛。缺一就站不穩。哪一環現在最弱？",
      en: "Faith, hope and charity form one chain; lose a link and the rest wobbles. Which is weakest in you now?"
    },
    quote: { ref: "7:33",
      zh: "你們若信我，就有能力行一切在我裡面合宜的事",
      en: "If ye will have faith in me ye shall have power to do whatsoever thing is expedient in me." },
    keyVerses: ["7:25", "7:33", "7:40", "7:41"],
    intro: {
      zh: "三美德的講道（7 章）。",
      en: "A sermon on three virtues (ch. 7)."
    },
    tip: {
      zh: "對照哥林多前書 13:13。",
      en: "Compare 1 Corinthians 13:13."
    },
    related: ["charity_never_fails", "judging_good_from_evil"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "charity_never_fails", book: "bom-moroni", no: 6, kind: "other", type: "love", rarity: 6,
    zh: "愛永不止息", en: "Charity Never Faileth",
    tag: { zh: "基督純全的愛", en: "The Pure Love of Christ" },
    role: { zh: "論愛的高峰（7:45-48）", en: "The summit on love (7:45–48)" },
    ch: [7],
    passages: ["7:45-48"],
    moves: [
      { zh: "恆久忍耐", en: "Suffers Long", ref: "7:45",
        dzh: "愛是恆久忍耐，又有恩慈；不嫉妒，不自大，不求自己益處。",
        den: "charity suffereth long, and is kind, and envieth not, and is not puffed up" },
      { zh: "全心祈求", en: "Pray for It", ref: "7:48",
        dzh: "要全心向父禱告，使你們被這愛充滿。",
        den: "pray unto the Father with all the energy of heart, that ye may be filled with this love" }
    ],
    traits: [
      { k: "strength", zh: "愛是可以求來的禮物", en: "Love can be asked for" },
      { k: "identity", zh: "近似哥林多前書 13 章", en: "Closely echoes 1 Corinthians 13" }
    ],
    lesson: {
      zh: "愛是基督純全的愛，不是一陣情緒。它可以向神祈求，而不只是靠自己擠出來。今天想對誰更有耐心？",
      en: "Charity is the pure love of Christ, not a passing mood; it can be asked for, not only squeezed out of oneself. To whom would you be more patient today?"
    },
    quote: { ref: "7:47",
      zh: "愛是基督純全的愛，永遠長存",
      en: "charity is the pure love of Christ, and it endureth forever" },
    keyVerses: ["7:45", "7:46", "7:47", "7:48"],
    intro: {
      zh: "全書最美的段落之一（7:47）。",
      en: "One of the loveliest passages (7:47)."
    },
    tip: {
      zh: "對照哥林多前書 13 章。",
      en: "Read beside 1 Corinthians 13."
    },
    related: ["faith_hope_and_charity", "little_children_alive_in_christ"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "little_children_alive_in_christ", book: "bom-moroni", no: 7, kind: "other", type: "love", rarity: 4,
    zh: "幼兒在基督裡活著", en: "Little Children Alive in Christ",
    tag: { zh: "不需受洗", en: "No Baptism Needed" },
    role: { zh: "摩爾門給兒子的信（8 章）", en: "Mormon’s letter to his son (ch. 8)" },
    ch: [8],
    passages: ["8:4-26"],
    moves: [
      { zh: "小孩無需受洗", en: "They Are Whole", ref: "8:8",
        dzh: "小孩是健全的，因他們不能犯罪。",
        den: "little children are whole, for they are not capable of committing sin" },
      { zh: "神不偏待", en: "God Is Not Partial", ref: "8:12",
        dzh: "小孩在基督裡活著；否則神就是偏待人的神。",
        den: "little children are alive in Christ, even from the foundation of the world" }
    ],
    traits: [
      { k: "strength", zh: "以神的公平立論", en: "Argues from God’s fairness" },
      { k: "identity", zh: "與許多教會的嬰兒洗禮不同", en: "Differs from infant baptism" }
    ],
    lesson: {
      zh: "這信主張悔改受洗針對能犯罪的人，孩子本被愛。無論傳統如何，孩子在神面前的價值不容輕看。",
      en: "The letter holds that baptism is for those able to sin and that children are already loved. Whatever one’s tradition, their worth before God is not to be slighted."
    },
    quote: { ref: "8:17",
      zh: "我以完全的愛愛小孩子",
      en: "I love little children with a perfect love" },
    keyVerses: ["8:8", "8:12", "8:17"],
    intro: {
      zh: "一封爭議性的教導信（8 章）。",
      en: "A letter on a disputed question (ch. 8)."
    },
    tip: {
      zh: "對照馬太福音 19:14。",
      en: "Compare Matthew 19:14."
    },
    related: ["charity_never_fails", "letter_from_dark_days"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "letter_from_dark_days", book: "bom-moroni", no: 8, kind: "other", type: "power", rarity: 2,
    zh: "黑暗日子的書信", en: "A Letter from Dark Days",
    tag: { zh: "不要被重擔壓垮", en: "Let Christ Lift You" },
    role: { zh: "父親寫給兒子（9 章）", en: "A father writes to his son (ch. 9)" },
    ch: [9],
    passages: ["9:3-26"],
    moves: [
      { zh: "愛已喪失", en: "Love Is Gone", ref: "9:5",
        dzh: "他們彼此失去了愛，嗜血和仇恨不止。",
        den: "they have lost their love, one towards another" },
      { zh: "讓基督扶起", en: "Be Lifted Up", ref: "9:25",
        dzh: "願所寫的不使你憂傷至死，反願基督扶起你。",
        den: "may not the things which I have written grieve thee, to weigh thee down unto death; but may Christ lift thee up" }
    ],
    traits: [
      { k: "strength", zh: "在絕望中鼓勵兒子", en: "Heartens his son in despair" },
      { k: "weakness", zh: "族人心地麻木", en: "A people grown numb" }
    ],
    lesson: {
      zh: "信中所見很慘，父親卻不讓兒子沉下去：讓基督扶起你。面對壞消息，別讓它把你壓到底。",
      en: "What the father sees is grim, but he will not let his son sink: may Christ lift you up. Faced with bad news, do not let it weigh you all the way down."
    },
    quote: { ref: "9:25",
      zh: "願基督扶起你",
      en: "may Christ lift thee up" },
    keyVerses: ["9:5", "9:6", "9:25", "9:26"],
    intro: {
      zh: "父子之間最後的家書（9 章）。",
      en: "The last family letter (ch. 9)."
    },
    tip: {
      zh: "對照詩篇 55:22。",
      en: "Compare Psalm 55:22."
    },
    related: ["little_children_alive_in_christ", "ask_with_a_sincere_heart"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "ask_with_a_sincere_heart", book: "bom-moroni", no: 9, kind: "other", type: "vision", rarity: 5,
    zh: "真誠的詢問", en: "Ask with Real Intent",
    tag: { zh: "求神顯明真理", en: "He Will Manifest the Truth" },
    role: { zh: "摩羅乃給讀者的邀請（10:3-5）", en: "Moroni’s invitation to readers (10:3–5)" },
    ch: [10],
    passages: ["10:3-5"],
    moves: [
      { zh: "記念憐憫", en: "Remember Mercy", ref: "10:3",
        dzh: "讀這些事時，要記念主從亞當以來對世人何等憐憫，在心裡思想。",
        den: "remember how merciful the Lord hath been unto the children of men" },
      { zh: "奉名求問", en: "Ask God", ref: "10:4",
        dzh: "以真誠的心、真實的意願、信基督向父求問這些事是否不真。",
        den: "ask with a sincere heart, with real intent, having faith in Christ" }
    ],
    traits: [
      { k: "strength", zh: "鼓勵讀者親自尋求", en: "Sends readers to seek for themselves" },
      { k: "identity", zh: "摩爾門經最知名的邀請", en: "The book’s best-known invitation" }
    ],
    lesson: {
      zh: "摩羅乃的方法是：讀、思想、誠心求問。本站不替任何人下結論；但「誠心、真意」這態度，對任何追求真理的人都值得學習。",
      en: "Read, ponder, and ask sincerely: that is Moroni’s way. This site draws no conclusion for anyone, but sincerity and real intent are worth learning for any seeker."
    },
    quote: { ref: "10:5",
      zh: "藉聖靈的能力，你們可以知道一切事的真理",
      en: "by the power of the Holy Ghost ye may know the truth of all things." },
    keyVerses: ["10:3", "10:4", "10:5"],
    intro: {
      zh: "傳道常引用的三節（10:3-5）。",
      en: "Three verses often quoted (10:3–5)."
    },
    tip: {
      zh: "對照雅各書 1:5 向神求智慧。",
      en: "Compare James 1:5."
    },
    related: ["every_good_gift", "moroni_wanders_alone"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "every_good_gift", book: "bom-moroni", no: 10, kind: "other", type: "power", rarity: 4,
    zh: "各樣的恩賜", en: "Every Good Gift",
    tag: { zh: "都從基督而來", en: "All Cometh of Christ" },
    role: { zh: "論屬靈恩賜（10:8-23）", en: "On the gifts of the Spirit (10:8–23)" },
    ch: [10],
    passages: ["10:8-23"],
    moves: [
      { zh: "不可否認恩賜", en: "Deny Not", ref: "10:8",
        dzh: "不要否認神的恩賜，恩賜很多，都由同一位神賜下。",
        den: "that ye deny not the gifts of God, for they are many" },
      { zh: "美善皆來自祂", en: "Every Good Gift", ref: "10:18",
        dzh: "要記得，各樣美好的恩賜都從基督而來。",
        den: "remember that every good gift cometh of Christ." }
    ],
    traits: [
      { k: "identity", zh: "呼應哥林多前書 12 章", en: "Echoes 1 Corinthians 12" },
      { k: "strength", zh: "以信、望、愛為條件", en: "Gifts rest on faith, hope, charity" }
    ],
    lesson: {
      zh: "恩賜是為使人得益處，不是炫耀。沒有愛，什麼都不成。看看你有什麼，可以怎樣讓人得益。",
      en: "Gifts are given to profit others, not to show off; without charity nothing counts. Look at yours and ask whom they serve."
    },
    quote: { ref: "10:21",
      zh: "除非有愛，絕不能在神的國得救",
      en: "except ye have charity ye can in nowise be saved in the kingdom of God" },
    keyVerses: ["10:8", "10:18", "10:20", "10:21"],
    intro: {
      zh: "恩賜清單（10 章）。",
      en: "A list of gifts (ch. 10)."
    },
    tip: {
      zh: "對照哥林多前書 12:4-11。",
      en: "Compare 1 Corinthians 12:4–11."
    },
    related: ["ask_with_a_sincere_heart", "last_farewell"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "last_farewell", book: "bom-moroni", no: 11, kind: "person", type: "heaven", rarity: 5,
    zh: "歸向基督・告別", en: "Come unto Christ, Farewell",
    tag: { zh: "在基督裡得完全", en: "Perfected in Him" },
    role: { zh: "全書最後的幾節（10:30-34）", en: "The closing verses (10:30–34)" },
    ch: [10],
    passages: ["10:27-34"],
    moves: [
      { zh: "歸向他", en: "Come unto Christ", ref: "10:32",
        dzh: "歸向基督，在他裡面得以完全；捨棄一切不敬虔。",
        den: "come unto Christ, and be perfected in him, and deny yourselves of all ungodliness" },
      { zh: "告別讀者", en: "I Bid Farewell", ref: "10:34",
        dzh: "我向眾人告別，不久便在神的樂園安息。",
        den: "I bid unto all, farewell. I soon go to rest in the paradise of God" }
    ],
    traits: [
      { k: "strength", zh: "以盼望代替悲歎作結", en: "Ends with hope, not lament" },
      { k: "identity", zh: "摩爾門經的最後一句話", en: "The last words of the book" }
    ],
    lesson: {
      zh: "「在基督裡得完全」不是靠自己修煉完美，而是靠恩典。孤獨的摩羅乃最後說：再會，我們將相見。結局可以帶著盼望。",
      en: "Being perfected in him is by grace, not self-polishing. Alone as he is, Moroni says farewell and expects to meet again. An ending can carry hope."
    },
    quote: { ref: "10:32",
      zh: "歸向基督，在他裡面得以完全",
      en: "come unto Christ, and be perfected in him" },
    keyVerses: ["10:27", "10:32", "10:33", "10:34"],
    intro: {
      zh: "全書的句點（10:34）。",
      en: "The final line (10:34)."
    },
    tip: {
      zh: "對照啟示錄 22:20-21。",
      en: "Compare Revelation 22:20–21."
    },
    related: ["moroni_wanders_alone", "every_good_gift"]
  }
);
