// 聖經人物卡 · 傳道書 (Ecclesiastes) — book info + cards.
// Verse text comes from data/ecclesiastes.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/ecclesiastes.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (1 Kings; Job; Proverbs; the New Testament) appear in prose only.
// Flagged rather than decided: whether the Preacher is Solomon; how to translate “hevel” (vanity, breath, vapour); and how
// the closing verses relate to the rest of the book.

window.BOOKS.push({
  id: "ecclesiastes",
  zh: "傳道書", en: "Ecclesiastes", abbr: { zh: "傳", en: "Eccl" },
  chapters: 12,
  order: 21, section: { zh: "詩歌智慧書", en: "Wisdom & Poetry" },
  fan: ["vanity_of_vanities", "a_season_for_everything", "fear_god_and_keep_his_commandments"],
  summary: {
    zh: "傳道書裡的「傳道者」以王的身分，檢視人生的勞碌、享樂、智慧、財富和死亡，發現一切都像「虛空」——希伯來文 hevel 意為呼吸、煙霧，短暫而抓不住。他沒有否定喜樂：吃喝、勞碌中享福、和所愛的人同在，都是神的恩賜。他承認自己看不透神的作為，勸人趁年少記念造物主，結語是：敬畏神，謹守祂的誡命（12:13）。",
    en: "The “Preacher” of Ecclesiastes, speaking as a king, examines toil, pleasure, wisdom, wealth and death and finds it all “vanity” (Hebrew hevel: breath or vapour, brief and ungraspable). He does not deny joy: eating, drinking, pleasure in work and life with loved ones are God’s gifts. He admits he cannot fathom God’s work, urges the young to remember their Creator, and ends: fear God and keep his commandments (12:13)."
  },
  outline: [
    { zh: "虛空的虛空；日光之下無新事", en: "Vanity; nothing new under the sun" },
    { zh: "試驗享樂與成就", en: "Testing pleasure and achievement" },
    { zh: "凡事都有定期", en: "A time for everything" },
    { zh: "欺壓、勞碌與同伴", en: "Oppression, toil and companions" },
    { zh: "敬畏與知足", en: "Reverence and contentment" },
    { zh: "有財卻不能享用", en: "Riches one cannot enjoy" },
    { zh: "哀傷勝於宴樂", en: "Mourning and feasting" },
    { zh: "王權與人的有限", en: "Kings and human limits" },
    { zh: "人人同一結局", en: "One fate for all" },
    { zh: "愚昧的禍害", en: "The harm of folly" },
    { zh: "撒在水面；年少歡樂", en: "Cast bread on water; youth" },
    { zh: "記念造你的主", en: "Remember your Creator" }
  ],
  notes: {
    zh: "小提示：傳道者常「日光之下」觀察，是從地上的角度看人生。多數學者認為作者未必是所羅門，卻借用了王的口吻。書中看似矛盾的話（如死比生好、活狗勝過死獅）是誠實的觀察，不是最後的教條。讀到 12:13-14 時，別忘了前面的喜樂勸勉。新約在羅馬書 8:20 提到受造界服在虛空之下。",
    en: "Good to know: the Preacher often observes “under the sun,” from an earthbound view. Many scholars doubt Solomon wrote it, though it takes a king’s voice. Seeming contradictions (death better than life; a living dog beats a dead lion) are honest observations, not final doctrine. Reading 12:13–14, keep the calls to joy in mind. Romans 8:20 speaks of creation subjected to futility."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "vanity_of_vanities", book: "ecclesiastes", no: 1, kind: "other", type: "wisdom", rarity: 6,
    zh: "虛空的虛空", en: "Vanity of Vanities",
    tag: { zh: "像一口氣", en: "Like a Breath" },
    role: { zh: "全書的開場與迴響（1:1–11；12:8）", en: "The book’s opening cry and echo (1:1–11; 12:8)" },
    ch: [1],
    passages: ["1:1-11"],
    moves: [
      { zh: "凡事虛空", en: "All Is Breath", ref: "1:2",
        dzh: "虛空的虛空，虛空的虛空，凡事都是虛空。",
        den: "Vanity of vanities, all is vanity." },
      { zh: "日光之下", en: "Under the Sun", ref: "1:9",
        dzh: "日光之下並無新事。",
        den: "there is no new thing under the sun." }
    ],
    traits: [
      { k: "identity", zh: "“Hevel” 原意是呼吸、霧氣", en: "Hevel means breath or mist" },
      { k: "strength", zh: "敢說出許多人藏在心裡的感覺", en: "Voices what many only feel" }
    ],
    lesson: {
      zh: "太陽升起落下，風轉來轉去，河流入海海不滿；一代走了一代來。「虛空」不一定是「毫無意義」，更像煙霧，抓不住、留不住。承認這一點，才不會把人生建在抓不住的事上。",
      en: "Sun rises and sets, wind circles, rivers run to a sea never full, generations come and go. “Vanity” is less “meaningless” than vapour you cannot grasp or keep. Admitting it keeps us from building life on what will not stay."
    },
    quote: { ref: "1:2",
      zh: "虛空的虛空，虛空的虛空",
      en: "Vanity of vanities, all is vanity." },
    keyVerses: ["1:2", "1:4", "1:8", "1:9"],
    intro: {
      zh: "一聲長嘆開場（1:2）。",
      en: "It opens with a long sigh (1:2)."
    },
    tip: {
      zh: "想想一件你以為會永遠的東西。",
      en: "Name something you thought would last forever."
    },
    related: ["the_great_experiment", "fear_god_and_keep_his_commandments"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "the_great_experiment", book: "ecclesiastes", no: 2, kind: "person", type: "scheme", rarity: 4,
    zh: "傳道者的試驗", en: "The Preacher’s Experiment",
    tag: { zh: "勞碌與成就都嘗遍", en: "Tried Everything" },
    role: { zh: "以王的身分試盡各樣快樂（1:12–2:26）", en: "A king tests every pleasure (1:12–2:26)" },
    ch: [1, 2],
    passages: ["1:12-18", "2:1-26"],
    moves: [
      { zh: "智慧多愁煩", en: "Wisdom and Grief", ref: "1:18",
        dzh: "因為多有智慧，就多有愁煩",
        den: "For in much wisdom is much grief" },
      { zh: "手上所成皆空", en: "Work Reviewed", ref: "2:11",
        dzh: "誰知都是虛空，都是捕風",
        den: "all was vanity and a chasing after wind" }
    ],
    traits: [
      { k: "strength", zh: "親身驗證，不空談", en: "Tests by experience, not theory" },
      { k: "weakness", zh: "成就再大也填不滿", en: "Achievement never fills the gap" }
    ],
    lesson: {
      zh: "他建房屋、種葡萄園、積金銀、聚歌者，甚麼都有，回頭一看仍像捕風。更無奈的是辛苦所得要留給別人。出路在 2:24：吃喝勞碌中的享受是神手裡的禮物，而非靠掠奪的成就。",
      en: "He built houses, planted vineyards, heaped silver and gathered singers, had it all and still found it wind-chasing, and worse, left to someone else. The way out in 2:24: enjoying food and work is a gift from God’s hand, not a trophy."
    },
    quote: { ref: "2:24",
      zh: "我看這也是出於神的手",
      en: "it is from the hand of God" },
    keyVerses: ["1:14", "1:18", "2:11", "2:24", "2:26"],
    intro: {
      zh: "他試過了，然後告訴你結果（2:11）。",
      en: "He tried it and reports back (2:11)."
    },
    tip: {
      zh: "對照列王紀上 10 章所羅門的富貴。",
      en: "Compare Solomon’s wealth, 1 Kings 10."
    },
    related: ["vanity_of_vanities", "eat_your_bread_with_joy", "the_love_of_silver"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "a_season_for_everything", book: "ecclesiastes", no: 3, kind: "other", type: "harvest", rarity: 5,
    zh: "凡事有定期", en: "A Season for Everything",
    tag: { zh: "生有時，死有時", en: "A Time to Be Born" },
    role: { zh: "詩體的時間清單（3:1–8）", en: "A poem of times (3:1–8)" },
    ch: [3],
    passages: ["3:1-8"],
    moves: [
      { zh: "定期", en: "Appointed Times", ref: "3:1",
        dzh: "凡事都有定期，天下萬務都有定時。",
        den: "For everything there is a season" },
      { zh: "栽與拔", en: "Plant and Pluck", ref: "3:2",
        dzh: "生有時，死有時；栽種有時，拔出所栽種的也有時",
        den: "a time to be born, and a time to die; a time to plant, and a time to pluck up" }
    ],
    traits: [
      { k: "strength", zh: "十四對相反的時刻", en: "Fourteen pairs of opposites" },
      { k: "identity", zh: "流行歌曲《轉！轉！轉！》的歌詞", en: "Lyrics of “Turn! Turn! Turn!”" }
    ],
    lesson: {
      zh: "哭有時笑有時，撕裂有時縫補有時。人不能控制季節，但可以認出現在是甚麼時候。悲傷不必趕快結束，喜樂也可以放心享受。",
      en: "A time to weep and laugh, to tear and mend. We cannot command the seasons but can know which one we are in. Grief need not be rushed, and joy may be enjoyed."
    },
    quote: { ref: "3:1",
      zh: "凡事都有定期",
      en: "For everything there is a season" },
    keyVerses: ["3:1", "3:2", "3:4", "3:7", "3:8"],
    intro: {
      zh: "生命像四季（3:1）。",
      en: "Life has seasons (3:1)."
    },
    tip: {
      zh: "你現在在哪一個「時」？",
      en: "Which “time” are you in?"
    },
    related: ["eternity_in_their_hearts", "remember_your_creator"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "eternity_in_their_hearts", book: "ecclesiastes", no: 4, kind: "other", type: "vision", rarity: 5,
    zh: "永生在人心", en: "Eternity in the Heart",
    tag: { zh: "各按其時美好", en: "Beautiful in Its Time" },
    role: { zh: "渴望永恆，卻看不透（3:9–15）", en: "Longing for forever, unable to see it (3:9–15)" },
    ch: [3],
    passages: ["3:9-15"],
    moves: [
      { zh: "永恆置心", en: "Eternity Set Within", ref: "3:11",
        dzh: "又將永生",
        den: "He has also set eternity in their hearts" },
      { zh: "神的恩賜", en: "Gift of God", ref: "3:13",
        dzh: "在他一切勞碌中享福，這也是神的恩賜。",
        den: "enjoy good in all his labor, is the gift of God." }
    ],
    traits: [
      { k: "identity", zh: "人既有限又渴望永恆", en: "Finite yet longing for forever" },
      { k: "strength", zh: "因看不透而懂得敬畏", en: "Mystery leads to reverence" }
    ],
    lesson: {
      zh: "人心裡有一種對永恆的渴望，卻看不清神整幅畫。這使人困惑，也指向比眼前更大的事。在不知道全局時，可以行善、吃喝、享受勞碌的果子。",
      en: "We carry a longing for eternity yet cannot see God’s whole picture. That perplexes and also points beyond what is in front of us. Not knowing the whole, we can do good, eat and enjoy the fruit of work."
    },
    quote: { ref: "3:11",
      zh: "神造萬物，各按其時成為美好",
      en: "He has made everything beautiful in its time." },
    keyVerses: ["3:11", "3:12", "3:13", "3:14"],
    intro: {
      zh: "心裡有永遠（3:11）。",
      en: "Forever written inside (3:11)."
    },
    tip: {
      zh: "對照羅馬書 8:20-23。",
      en: "Compare Romans 8:20–23."
    },
    related: ["a_season_for_everything", "cannot_find_out_the_work"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "two_are_better_than_one", book: "ecclesiastes", no: 5, kind: "other", type: "love", rarity: 4,
    zh: "兩個人好過一個", en: "Two Are Better Than One",
    tag: { zh: "三股繩不易斷", en: "A Threefold Cord" },
    role: { zh: "孤單勞碌的解藥（4:7–12）", en: "An answer to lonely toil (4:7–12)" },
    ch: [4],
    passages: ["4:4-12"],
    moves: [
      { zh: "一把安寧", en: "One Handful", ref: "4:6",
        dzh: "滿了一把，得享安靜",
        den: "Better is a handful, with quietness" },
      { zh: "扶起同伴", en: "Lift One Another", ref: "4:10",
        dzh: "若是跌倒，這人可以扶起他的同伴",
        den: "For if they fall, the one will lift up his fellow" }
    ],
    traits: [
      { k: "strength", zh: "婚姻和友誼的經典經文", en: "A favourite for friendship and marriage" },
      { k: "weakness", zh: "為嫉妒而勞碌毫無益處", en: "Toil from rivalry profits nothing" }
    ],
    lesson: {
      zh: "有人孤身一人，勞碌不停，眼目不知足。傳道者說兩個人勝過一個：跌倒有人扶、冷了有溫暖、受敵能同擋。別為了成功犧牲同伴。",
      en: "A man with no one toils endlessly, never satisfied. Two are better: one lifts the other, they keep warm and stand together. Do not sacrifice companions to success."
    },
    quote: { ref: "4:12",
      zh: "三股合成的繩子不容易折斷",
      en: "a threefold cord is not quickly broken" },
    keyVerses: ["4:6", "4:9", "4:10", "4:11", "4:12"],
    intro: {
      zh: "你跌倒時，有人拉你一把（4:10）。",
      en: "Someone to lift you (4:10)."
    },
    tip: {
      zh: "聯絡一位孤單的朋友。",
      en: "Reach out to someone alone."
    },
    related: ["eat_your_bread_with_joy", "the_love_of_silver"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "guard_your_steps", book: "ecclesiastes", no: 6, kind: "other", type: "faith", rarity: 3,
    zh: "謹慎腳步", en: "Guard Your Steps",
    tag: { zh: "言語要寡少", en: "Let Your Words Be Few" },
    role: { zh: "到神面前的態度（5:1–7）", en: "How to come before God (5:1–7)" },
    ch: [5],
    passages: ["5:1-7"],
    moves: [
      { zh: "近前聆聽", en: "Draw Near to Listen", ref: "5:1",
        dzh: "因為近前聽，勝過愚昧人獻祭",
        den: "to draw near to listen is better than to give the sacrifice of fools" },
      { zh: "寡言", en: "Few Words", ref: "5:2",
        dzh: "因為神在天上，你在地下，所以你的言語要寡少。",
        den: "for God is in heaven, and you on earth. Therefore let your words be few." }
    ],
    traits: [
      { k: "strength", zh: "看重聆聽多於表演", en: "Values listening over performance" },
      { k: "identity", zh: "許願要還（5:4）", en: "Keep your vows (5:4)" }
    ],
    lesson: {
      zh: "敬拜不是炫耀口才。神在天上，我們在地下；安靜聆聽，不要冒失許願。一旦許願就要履行。今天禱告時不妨先安靜。",
      en: "Worship is not a show of words. God is in heaven and we on earth: listen quietly, vow carefully and keep vows made. Try beginning prayer today with silence."
    },
    quote: { ref: "5:2",
      zh: "不可冒失開口",
      en: "Don’t be rash with your mouth" },
    keyVerses: ["5:1", "5:2", "5:4", "5:7"],
    intro: {
      zh: "先聽再說（5:1）。",
      en: "Listen first (5:1)."
    },
    tip: {
      zh: "對照馬太福音 6:7。",
      en: "Compare Matthew 6:7."
    },
    related: ["fear_god_and_keep_his_commandments", "cannot_find_out_the_work"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "the_love_of_silver", book: "ecclesiastes", no: 7, kind: "other", type: "scheme", rarity: 3,
    zh: "貪愛銀子", en: "The Love of Silver",
    tag: { zh: "永遠不知足", en: "Never Satisfied" },
    role: { zh: "財富的虛空（5:8–6:12）", en: "The emptiness of riches (5:8–6:12)" },
    ch: [5, 6],
    passages: ["5:8-20", "6:1-9"],
    moves: [
      { zh: "愛銀不足", en: "Silver’s Trap", ref: "5:10",
        dzh: "貪愛銀子的，不因得銀子知足",
        den: "He who loves silver shall not be satisfied with silver" },
      { zh: "恩賜享用", en: "Gift of Enjoyment", ref: "5:19",
        dzh: "在他勞碌中喜樂，這乃是神的恩賜。",
        den: "to rejoice in his labor—this is the gift of God." }
    ],
    traits: [
      { k: "weakness", zh: "財多消耗者也多（5:11）", en: "More goods, more consumers (5:11)" },
      { k: "strength", zh: "知足本身是恩賜", en: "Contentment itself is a gift" }
    ],
    lesson: {
      zh: "錢能買很多，卻買不到滿足；守財的人夜裡睡不著。能享受所擁有的，本身是神的禮物。知足不是不進取，而是不讓錢作主。",
      en: "Money buys much but not satisfaction, and the hoarder cannot sleep. Being able to enjoy what one has is itself God’s gift. Contentment is not lack of drive; it is not letting money rule."
    },
    quote: { ref: "5:10",
      zh: "這也是虛空",
      en: "this also is vanity" },
    keyVerses: ["5:10", "5:12", "5:15", "5:19", "6:7"],
    intro: {
      zh: "多少才夠？（5:10）",
      en: "How much is enough? (5:10)"
    },
    tip: {
      zh: "對照提摩太前書 6:6-10。",
      en: "Compare 1 Timothy 6:6–10."
    },
    related: ["the_great_experiment", "eat_your_bread_with_joy"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "house_of_mourning", book: "ecclesiastes", no: 8, kind: "other", type: "wisdom", rarity: 3,
    zh: "喪家的功課", en: "The House of Mourning",
    tag: { zh: "死是眾人的結局", en: "The End of All" },
    role: { zh: "看起來逆耳的智慧（7 章）", en: "Hard-sounding wisdom (ch. 7)" },
    ch: [7],
    passages: ["7:1-14"],
    moves: [
      { zh: "往喪家去", en: "To the Mourners", ref: "7:2",
        dzh: "往遭喪的家去，強如往宴樂的家去",
        den: "It is better to go to the house of mourning than to go to the house of feasting" },
      { zh: "順逆並列", en: "Both Days", ref: "7:14",
        dzh: "遇亨通的日子你當喜樂；遭患難的日子你當思想",
        den: "In the day of prosperity be joyful, and in the day of adversity consider" }
    ],
    traits: [
      { k: "strength", zh: "直面死亡使人清醒", en: "Facing death sobers us" },
      { k: "identity", zh: "世上沒有無罪的義人（7:20）", en: "No one is without sin (7:20)" }
    ],
    lesson: {
      zh: "喜宴讓人忘記，喪禮讓人思想。順境和逆境都是神安排，使人不能自誇能預知。接受兩者，是成熟。",
      en: "Feasts let us forget, funerals make us think. Good days and bad are both set side by side so no one can boast of foreseeing. Receiving both is maturity."
    },
    quote: { ref: "7:20",
      zh: "時常行善而不犯罪的義人，世上實在沒有",
      en: "Surely there is not a righteous man on earth" },
    keyVerses: ["7:2", "7:8", "7:14", "7:20"],
    intro: {
      zh: "從眼淚裡學習（7:3）。",
      en: "Learning from tears (7:3)."
    },
    tip: {
      zh: "陪伴哀傷的人是智慧。",
      en: "Sitting with the grieving is wise."
    },
    related: ["a_season_for_everything", "one_fate_for_all"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "cannot_find_out_the_work", book: "ecclesiastes", no: 9, kind: "other", type: "heaven", rarity: 3,
    zh: "測不透的作為", en: "Beyond Finding Out",
    tag: { zh: "智者也查不出", en: "Even the Wise Cannot" },
    role: { zh: "人的知識的界限（8 章）", en: "The limits of knowing (ch. 8)" },
    ch: [8, 11],
    passages: ["8:14-17", "11:5"],
    moves: [
      { zh: "查不出來", en: "Unsearchable", ref: "8:17",
        dzh: "知道人查不出日光之下所做的事",
        den: "man can’t find out the work that is done under the sun" },
      { zh: "風與胎中骨", en: "Wind and Womb", ref: "11:5",
        dzh: "行萬事之神的作為，你更不得知道。",
        den: "even so you don’t know the work of God who does all." }
    ],
    traits: [
      { k: "identity", zh: "誠實承認不知道", en: "Honest about not knowing" },
      { k: "strength", zh: "不知道仍能行動（11:6）", en: "Acts even without knowing (11:6)" }
    ],
    lesson: {
      zh: "惡人得善報、義人受惡報——傳道者無法解釋。他不假裝懂得，卻仍勸人快樂、撒種。謙卑讓人放心做今天能做的事。",
      en: "The wicked may get what the righteous deserve and vice versa; he cannot explain it, and does not pretend to, yet still urges joy and sowing. Humility frees us to do today’s work."
    },
    quote: { ref: "8:17",
      zh: "就是智慧人雖想知道，也是查不出來",
      en: "Yes even though a wise man thinks he can comprehend it, he won’t be able to find it." },
    keyVerses: ["8:14", "8:17", "11:5", "11:6"],
    intro: {
      zh: "人有看不到的部分（8:17）。",
      en: "There is what we cannot see (8:17)."
    },
    tip: {
      zh: "對照約伯記 38 章。",
      en: "Compare Job 38."
    },
    related: ["eternity_in_their_hearts", "cast_your_bread_on_the_waters"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "one_fate_for_all", book: "ecclesiastes", no: 10, kind: "other", type: "beast", rarity: 3,
    zh: "活狗勝死獅", en: "A Living Dog",
    tag: { zh: "活著就有指望", en: "Where There Is Life" },
    role: { zh: "面對死亡的誠實觀察（9:1–10）", en: "A frank look at death (9:1–10)" },
    ch: [9],
    passages: ["9:1-10"],
    moves: [
      { zh: "活著有指望", en: "Still Hope", ref: "9:4",
        dzh: "因為活著的狗比死了的獅子更強。",
        den: "for a living dog is better than a dead lion." },
      { zh: "快樂吃喝", en: "Eat with Joy", ref: "9:7",
        dzh: "你只管去歡歡喜喜吃你的飯",
        den: "eat your bread with joy" }
    ],
    traits: [
      { k: "identity", zh: "「日光之下」的觀察，有待後光", en: "Under-the-sun view; later light comes" },
      { k: "strength", zh: "因有限而珍惜今天", en: "Mortality makes today precious" }
    ],
    lesson: {
      zh: "義人與惡人都會死，古時獅子受敬、狗受輕視，可是活狗仍有指望。所以好好吃喝、與所愛的妻子快活、盡力做事。新約帶來更清楚的復活盼望。",
      en: "Righteous and wicked alike die. The lion was honoured and the dog despised, yet the living dog still has hope. So eat, drink, enjoy your spouse and work with all your might. The New Testament brings a clearer resurrection hope."
    },
    quote: { ref: "9:4",
      zh: "與一切活人相連的，那人還有指望",
      en: "to him who is joined with all the living there is hope" },
    keyVerses: ["9:2", "9:4", "9:7", "9:9", "9:10"],
    intro: {
      zh: "死亡一視同仁（9:2-3）。",
      en: "Death treats all alike (9:2–3)."
    },
    tip: {
      zh: "「凡你手所當做的事要盡力去做」（9:10）。",
      en: "Note 9:10: work with all your might."
    },
    related: ["eat_your_bread_with_joy", "house_of_mourning"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "the_poor_wise_man", book: "ecclesiastes", no: 11, kind: "person", type: "wisdom", rarity: 2,
    zh: "被遺忘的智者", en: "The Forgotten Wise Man",
    tag: { zh: "救城卻無人記念", en: "Saved a City, Forgotten" },
    role: { zh: "一個小故事（9:13–18）", en: "A short parable (9:13–18)" },
    ch: [9],
    passages: ["9:11-18"],
    moves: [
      { zh: "時機", en: "Time and Chance", ref: "9:11",
        dzh: "快跑的未必能贏；力戰的未必得勝",
        den: "the race is not to the swift, nor the battle to the strong" },
      { zh: "貧士救城", en: "The Poor Sage", ref: "9:15",
        dzh: "他用智慧救了那城，卻沒有人記念那窮人。",
        den: "he by his wisdom delivered the city; yet no man remembered that same poor man." }
    ],
    traits: [
      { k: "weakness", zh: "人常看輕貧窮人的智慧", en: "The poor’s wisdom gets ignored" },
      { k: "strength", zh: "智慧勝過兵器", en: "Wisdom outdoes weapons" }
    ],
    lesson: {
      zh: "快跑的未必贏，付出未必有回報。智者救了城卻被遺忘。智慧的價值不取決於掌聲。",
      en: "The swift may not win and effort may not pay. The wise man saved a city and was forgotten. Wisdom’s worth does not depend on applause."
    },
    quote: { ref: "9:11",
      zh: "快跑的未必能贏",
      en: "the race is not to the swift" },
    keyVerses: ["9:11", "9:14", "9:15", "9:16", "9:18"],
    intro: {
      zh: "沒人記得的英雄（9:15）。",
      en: "A hero nobody recalls (9:15)."
    },
    tip: {
      zh: "想想身邊默默出力的人。",
      en: "Thank someone who works unseen."
    },
    related: ["cannot_find_out_the_work", "one_fate_for_all"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "eat_your_bread_with_joy", book: "ecclesiastes", no: 12, kind: "other", type: "harvest", rarity: 4,
    zh: "歡喜吃飯", en: "Eat Your Bread with Joy",
    tag: { zh: "日常是禮物", en: "Daily Life Is a Gift" },
    role: { zh: "全書一再重複的勸勉（2:24；3:13；9:7）", en: "The refrain of joy (2:24; 3:13; 9:7)" },
    ch: [2, 9],
    passages: ["2:24-26", "9:7-10"],
    moves: [
      { zh: "享福於勞碌", en: "Good in Labour", ref: "2:24",
        dzh: "人莫強如吃喝，且在勞碌中享福",
        den: "There is nothing better for a man than that he should eat and drink" },
      { zh: "神已悅納", en: "Already Accepted", ref: "9:7",
        dzh: "因為神已經悅納你的作為。",
        den: "for God has already accepted your works." }
    ],
    traits: [
      { k: "strength", zh: "把平凡看作恩典", en: "Sees the ordinary as grace" },
      { k: "identity", zh: "不是縱慾，是感恩", en: "Gratitude, not indulgence" }
    ],
    lesson: {
      zh: "面對看不透的世界，傳道者沒有絕望，而是指向餐桌：吃飯、喝酒、與伴侶相伴、做手中的工。喜樂是恩賜，不是逃避。今晚好好吃一頓，感謝神。",
      en: "Facing an unfathomable world the Preacher does not despair but points to the table: food, drink, a companion and the work at hand. Joy is a gift, not escape. Enjoy supper tonight and give thanks."
    },
    quote: { ref: "9:7",
      zh: "心中快樂喝你的酒",
      en: "drink your wine with a merry heart" },
    keyVerses: ["2:24", "3:13", "5:18", "9:7", "9:9"],
    intro: {
      zh: "最簡單的幸福（2:24）。",
      en: "The simplest happiness (2:24)."
    },
    tip: {
      zh: "寫下今天三件小確幸。",
      en: "List three small joys today."
    },
    related: ["the_great_experiment", "two_are_better_than_one", "cast_your_bread_on_the_waters"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "cast_your_bread_on_the_waters", book: "ecclesiastes", no: 13, kind: "other", type: "harvest", rarity: 3,
    zh: "撒糧水面", en: "Bread on the Waters",
    tag: { zh: "日久必得著", en: "After Many Days" },
    role: { zh: "不確定中仍慷慨行動（11:1–6）", en: "Generous action amid uncertainty (11:1–6)" },
    ch: [11],
    passages: ["11:1-6"],
    moves: [
      { zh: "撒出去", en: "Cast It Out", ref: "11:1",
        dzh: "當將你的糧食撒在水面，因為日久必能得著。",
        den: "Cast your bread on the waters; for you shall find it after many days." }
    ],
    traits: [
      { k: "strength", zh: "不等完美時機才行動（11:4）", en: "Doesn’t wait for perfect weather (11:4)" },
      { k: "identity", zh: "可解作施捨或投資", en: "Read as charity or enterprise" }
    ],
    lesson: {
      zh: "看風的必不撒種，望雲的必不收割。你不知道哪一顆會發芽，就多撒一些。慷慨和勇氣比完美計劃更重要。",
      en: "One who watches the wind will not sow, one who eyes clouds will not reap. You do not know which seed will grow, so sow widely. Generosity and nerve matter more than a perfect plan."
    },
    quote: { ref: "11:1",
      zh: "當將你的糧食撒在水面",
      en: "Cast your bread on the waters" },
    keyVerses: ["11:1", "11:2", "11:4", "11:6"],
    intro: {
      zh: "不確定也要撒種（11:6）。",
      en: "Sow despite uncertainty (11:6)."
    },
    tip: {
      zh: "今天做一件不求回報的事。",
      en: "Do a kindness with no return."
    },
    related: ["cannot_find_out_the_work", "eat_your_bread_with_joy"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "remember_your_creator", book: "ecclesiastes", no: 14, kind: "other", type: "faith", rarity: 5,
    zh: "記念造你的主", en: "Remember Your Creator",
    tag: { zh: "趁著年幼", en: "In Your Youth" },
    role: { zh: "青春與衰老的詩（11:7–12:7）", en: "A poem of youth and old age (11:7–12:7)" },
    ch: [11, 12],
    passages: ["11:7-10", "12:1-8"],
    moves: [
      { zh: "年少歡樂", en: "Joy in Youth", ref: "11:9",
        dzh: "少年人哪，你在幼年時當快樂。",
        den: "Rejoice, young man, in your youth" },
      { zh: "記念主", en: "Remember", ref: "12:1",
        dzh: "當記念造你的主。",
        den: "Remember also your Creator in the days of your youth" }
    ],
    traits: [
      { k: "strength", zh: "用詩意描寫衰老的身體", en: "Pictures old age in poetry" },
      { k: "identity", zh: "塵土歸地，靈歸神", en: "Dust to earth, spirit to God" }
    ],
    lesson: {
      zh: "窗戶暗淡、磨石聲低、銀鍊折斷——衰老和死亡的圖畫。所以趁年少快樂、趁力壯記念神。快樂和敬畏不相衝突；神也審問我們怎樣快樂。",
      en: "Windows dim, the grinding fades, the silver cord snaps: pictures of age and death. So rejoice while young and remember God while strong. Joy and reverence do not clash; God will also ask how we rejoiced."
    },
    quote: { ref: "12:7",
      zh: "塵土仍歸於地，靈仍歸於賜靈的神",
      en: "the dust returns to the earth as it was, and the spirit returns to God who gave it." },
    keyVerses: ["11:9", "12:1", "12:6", "12:7"],
    intro: {
      zh: "人生的黃昏前（12:1）。",
      en: "Before life’s evening (12:1)."
    },
    tip: {
      zh: "向長輩請教一件事。",
      en: "Ask an elder about their life."
    },
    related: ["a_season_for_everything", "fear_god_and_keep_his_commandments"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "fear_god_and_keep_his_commandments", book: "ecclesiastes", no: 15, kind: "other", type: "power", rarity: 4,
    zh: "敬畏神守誡命", en: "Fear God and Keep His Commands",
    tag: { zh: "總意就是", en: "The End of the Matter" },
    role: { zh: "全書的結語（12:9–14）", en: "The book’s epilogue (12:9–14)" },
    ch: [12],
    passages: ["12:9-14"],
    moves: [
      { zh: "書多身倦", en: "Too Many Books", ref: "12:12",
        dzh: "著書多，沒有窮盡；讀書多，身體疲倦。",
        den: "of making many books there is no end; and much study is a weariness of the flesh." },
      { zh: "總意", en: "The Sum", ref: "12:13",
        dzh: "敬畏神，謹守他的誡命，這是人所當盡的本分",
        den: "Fear God, and keep his commandments; for this is the whole duty of man." }
    ],
    traits: [
      { k: "identity", zh: "後記以第三人稱評價傳道者", en: "An epilogue that speaks of the Preacher" },
      { k: "strength", zh: "把一切疑問交給公義的審判者", en: "Leaves questions with a just judge" }
    ],
    lesson: {
      zh: "讀完一切虛空與疑問，結語沒有給出解釋，而給出方向：敬畏神。神必審問一切隱藏的事，所以沒有甚麼是白費的。這使人活得認真，也活得放心。",
      en: "After all the vanity and doubt, the end gives not an explanation but a direction: fear God. God will judge every hidden thing, so nothing is wasted. It lets us live seriously and at ease."
    },
    quote: { ref: "12:13",
      zh: "敬畏神，謹守他的誡命",
      en: "Fear God, and keep his commandments" },
    keyVerses: ["12:9", "12:11", "12:12", "12:13", "12:14"],
    intro: {
      zh: "話說到最後（12:13）。",
      en: "The last word (12:13)."
    },
    tip: {
      zh: "對照箴言 1:7。",
      en: "Compare Proverbs 1:7."
    },
    related: ["vanity_of_vanities", "remember_your_creator", "guard_your_steps"]
  }
);
