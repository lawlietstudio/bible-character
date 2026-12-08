// 聖經人物卡 · 雅各書 (James) — book info + cards.
// Verse text comes from data/james.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/james.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Gal 1:19; Acts 15; Rom 3:28; Gal 2:16; 1 Cor 2:14; Gal 5:22-23; Matt 5:33-37; Job; 1 Kgs 17-18) appear in prose only.
// Flagged rather than decided: which James wrote it, date and the Paul/James question on faith and works (2:14-26), the "law
// of freedom" (1:25), "synagogue" (2:2), the "wheel of life" and "Gehenna" (3:6), the "spirit that yearns jealously" (4:5),
// the rich and the righteous one (5:1-6), the anointing and healing (5:14-16), and "cover a multitude of sins" (5:20).

window.BOOKS.push({
  id: "james",
  zh: "雅各書", en: "James", abbr: { zh: "雅", en: "Jas" },
  order: 59, section: { zh: "書信", en: "Epistles" },
  chapters: 5,
  fan: ["count_it_all_joy", "faith_without_works", "prayer_of_the_righteous"],
  summary: {
    zh: "雅各書是寫給「散住十二個支派之人」的一封實用的書信，語氣像舊約的智慧文學和先知的勸誡，也常讓人想起耶穌的山上寶訓。主題是：信心要活出來。試煉要以為喜樂，因為它生出忍耐（1 章）；不要按外貌待人（2:1-13）；信心若沒有行為就是死的（2:14-26）；舌頭雖小，卻能點著大火（3 章）；與世俗為友就是與神為敵，要順服神，要自卑（4 章）；對欺壓工人的富人的警告，對受苦者的勸勉：忍耐、禱告、彼此代求（5 章）。",
    en: "James is a practical letter to “the twelve tribes which are in the Dispersion,” in tone like Old Testament wisdom literature and the prophets’ exhortations, and often recalling Jesus’s Sermon on the Mount. Its theme: faith must be lived out. Count trials joy since they produce endurance (ch 1); show no partiality (2:1–13); faith without works is dead (2:14–26); the tongue, small, can set a great fire (ch 3); friendship with the world is enmity with God, so submit and humble yourselves (ch 4); a warning to rich who defraud workers and encouragement to the suffering: patience, prayer, mutual intercession (ch 5)."
  },
  outline: [
    { zh: "百般的試煉；缺少智慧要求；神不試探人；行道不單是聽道；清潔的虔誠", en: "Various trials; ask for wisdom; God tempts no one; doers, not only hearers; pure religion" },
    { zh: "不可按外貌待人；至尊的律法；信心沒有行為是死的；亞伯拉罕與喇合", en: "No partiality; the royal law; faith without works is dead; Abraham and Rahab" },
    { zh: "舌頭；從上頭來的智慧", en: "The tongue; the wisdom from above" },
    { zh: "爭戰的由來；與世俗為友；要自卑；主若願意", en: "The source of fighting; friendship with the world; humble yourselves; if the Lord wills" },
    { zh: "對富人的警告；要忍耐；不可起誓；為病人禱告；使人回轉", en: "A warning to the rich; be patient; do not swear; prayer for the sick; turning back the wanderer" }
  ],
  notes: {
    zh: "小提示：作者「雅各」是誰，信中沒有說明。傳統認為是主的兄弟雅各（加 1:19；徒 15 章，耶路撒冷教會的領袖）；也有學者主張另有其人，或是後來以他的名所寫。信的寫作日期（主後 40-60 年代，或更晚）也有不同看法。2:14-26 與保羅所說「因信稱義」的關係，是這封信最常被討論的問題。",
    en: "Good to know: which James wrote the letter it does not say. Tradition holds James the Lord’s brother, leader of the Jerusalem church (Gal 1:19; Acts 15); some scholars propose someone else or a later work in his name. The date (AD 40s–60s or later) is also debated. How 2:14–26 relates to Paul’s “justified by faith” is the most-discussed question in the letter."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "james_servant", book: "james", no: 1, kind: "person", type: "wisdom", rarity: 6,
    zh: "神和主耶穌基督的僕人雅各", en: "James, a Servant of God and of the Lord Jesus Christ",
    tag: { zh: "寫給散住在各處的信", en: "A Letter to the Scattered" },
    role: { zh: "耶路撒冷的領袖（傳統）", en: "A leader in Jerusalem (tradition)" },
    ch: [1, 5],
    passages: ["1:1", "5:19-20"],
    moves: [
      { zh: "神和主耶穌基督的僕人", en: "A Servant of God and of the Lord Jesus Christ", ref: "1:1",
        dzh: "作神和主耶穌基督僕人的雅各請散住十二個支派之人的安。",
        den: "James, a servant of God and of the Lord Jesus Christ, to the twelve tribes which are in the Dispersion: Greetings." },
      { zh: "快快地聽，慢慢地說", en: "Swift to Hear, Slow to Speak", ref: "1:19",
        dzh: "但你們各人要快快地聽，慢慢地說，慢慢地動怒，",
        den: "Let every man be swift to hear, slow to speak, and slow to anger;" }
    ],
    traits: [
      { k: "strength", zh: "稱自己是「僕人」，沒有提他是主的兄弟（1:1）", en: "Calls himself “servant,” without mentioning being the Lord’s brother (1:1)" },
      { k: "identity", zh: "寫給「散住十二個支派之人」（1:1）", en: "Writes to “the twelve tribes which are in the Dispersion” (1:1)" }
    ],
    lesson: {
      zh: "這封信的開頭只有一句：僕人雅各，寫給散住各處的人。沒有提「主的兄弟」的身份，只說「神和主耶穌基督的僕人」。接著是一連串極具體的勸勉，口氣像一位牧者在說話：喜樂、智慧、行道、不偏心、說話小心、忍耐、禱告。信的結尾沒有問安，而是一個願景：有人失迷了，就使他回轉。",
      en: "The letter opens with one sentence: servant James, to the scattered. It does not mention being “the Lord’s brother,” only “a servant of God and of the Lord Jesus Christ.” Then a string of very concrete exhortations, in a pastor’s voice: joy, wisdom, doing the word, no partiality, careful speech, patience, prayer. The letter ends not with greetings but with a vision: if someone wanders, turn him back."
    },
    quote: { ref: "1:1",
      zh: "作神和主耶穌基督僕人的雅各",
      en: "James, a servant of God and of the Lord Jesus Christ" },
    keyVerses: ["1:1", "1:19", "1:22", "2:14", "3:2", "5:16", "5:19", "5:20"],
    intro: {
      zh: "「作神和主耶穌基督僕人的雅各請散住十二個支派之人的安。」（1:1）作者是哪位雅各，信中沒有說明。傳統認為是主的兄弟雅各（加拉太書 1:19；使徒行傳 15 章），也有學者另有主張。「散住」（Dispersion）指離開巴勒斯坦散居各地的猶太人（包括猶太基督徒）。信中用的希臘文十分流暢，用詞與耶穌的教訓（尤其是山上寶訓）有許多呼應。",
      en: "“James, a servant of God and of the Lord Jesus Christ, to the twelve tribes which are in the Dispersion: Greetings” (1:1). Which James is not stated. Tradition holds James the Lord’s brother (Galatians 1:19; Acts 15), while some scholars propose others. “Dispersion” means Jews (including Jewish Christians) scattered outside Palestine. The Greek is very fluent, and its wording echoes Jesus’s teaching, especially the Sermon on the Mount."
    },
    tip: {
      zh: "作者是哪位雅各（主的兄弟、另一位雅各，或以他的名所寫），信中沒有說明；寫作年代（主後 40-60 年代，或更晚）也有不同看法。",
      en: "Which James (the Lord’s brother, another James, or a work in his name) the letter does not say; the date (AD 40s–60s or later) is also debated."
    },
    related: ["count_it_all_joy", "doers_of_the_word", "faith_without_works", "prayer_of_the_righteous"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "count_it_all_joy", book: "james", no: 2, kind: "other", type: "faith", rarity: 5,
    zh: "落在百般試煉中，都要以為大喜樂", en: "Count It All Joy",
    tag: { zh: "因為知道你們的信心經過試驗，就生忍耐", en: "The Testing of Your Faith Produces Endurance" },
    role: { zh: "試煉與智慧（1:2-12）", en: "Trials and wisdom (1:2–12)" },
    ch: [1],
    passages: ["1:2-12"],
    moves: [
      { zh: "以為大喜樂", en: "Count It All Joy", ref: "1:2-3",
        dzh: "我的弟兄們，你們落在百般試煉中，都要以為大喜樂；因為知道你們的信心經過試驗，就生忍耐。",
        den: "Count it all joy, my brothers, when you fall into various temptations, knowing that the testing of your faith produces endurance." },
      { zh: "缺少智慧就求", en: "Ask for Wisdom", ref: "1:5",
        dzh: "你們中間若有缺少智慧的，應當求那厚賜與眾人、也不斥責人的神，主就必賜給他。",
        den: "But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach; and it will be given to him." }
    ],
    traits: [
      { k: "strength", zh: "「求那厚賜與眾人、也不斥責人的神」（1:5）", en: "“Ask of God, who gives to all liberally and without reproach” (1:5)" },
      { k: "weakness", zh: "「心懷二意的人，在他一切所行的路上都沒有定見」（1:8）", en: "“A double-minded man, unstable in all his ways” (1:8)" }
    ],
    lesson: {
      zh: "雅各從喜樂開始，不是因為試煉是好的，而是因為它的結果：信心經過試驗，就生忍耐；忍耐成功，使人成全、完備（1:3-4）。缺少智慧，就向神求，他厚賜，也不斥責（1:5）；只要不疑惑。處境升降的人，都有該誇的：卑微的升高，富足的降卑（1:9-10）。忍受試探的人有福，必得生命的冠冕（1:12）。",
      en: "James begins with joy, not because trials are good but because of their result: tested faith produces endurance, and endurance completes a person (1:3–4). If anyone lacks wisdom, ask God, who gives generously and without reproach (1:5); only without doubting. Those in different circumstances each have something to glory in: the lowly in being raised, the rich in being humbled (1:9–10). The one who endures is blessed and will receive the crown of life (1:12)."
    },
    quote: { ref: "1:12",
      zh: "忍受試探的人是有福的，因為他經過試驗以後，必得生命的冠冕",
      en: "Blessed is the man who endures temptation, for when he has been approved, he will receive the crown of life" },
    keyVerses: ["1:2", "1:3", "1:4", "1:5", "1:6", "1:8", "1:9", "1:10", "1:12"],
    intro: {
      zh: "「我的弟兄們，你們落在百般試煉中，都要以為大喜樂。」（1:2）「試煉」與 1:13-15 的「試探」，在原文是同一個字（peirasmos），可指外在的考驗，也可指內在的引誘；雅各在這兩段裡說的是同一個詞的兩面。1:9-11 說卑微的弟兄與富足的人，都要看自己在神面前的地位。",
      en: "“Count it all joy, my brothers, when you fall into various temptations” (1:2). “Trials” and the “temptation” of 1:13–15 are the same Greek word (peirasmos), which can mean outer testing or inner enticement; James speaks of two sides of the same word. 1:9–11 says both the lowly brother and the rich should view their position before God."
    },
    tip: {
      zh: "「試煉」（1:2）與「試探」（1:13）在原文是同一個字，可指外在的考驗，也可指內在的引誘，需要按上下文分辨；1:9-11 的「卑微的弟兄」與「富足的」是在信徒之中的兩種人。",
      en: "“Trials” (1:2) and “temptation” (1:13) are the same Greek word, meaning outer testing or inner enticement, to be told apart by context; the “lowly brother” and “rich” of 1:9–11 are two kinds of believers."
    },
    related: ["james_servant", "temptation_not_from_god", "doers_of_the_word", "patient_like_the_farmer"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "temptation_not_from_god", book: "james", no: 3, kind: "other", type: "scheme", rarity: 3,
    zh: "各人被試探，乃是被自己的私慾牽引", en: "Drawn Away by One’s Own Desire",
    tag: { zh: "各樣美善的恩賜都是從上頭來的", en: "Every Good Gift Is from Above" },
    role: { zh: "試探的由來（1:13-18）", en: "The source of temptation (1:13–18)" },
    ch: [1],
    passages: ["1:13-18"],
    moves: [
      { zh: "私慾生出罪，罪生出死", en: "Desire Conceives, Sin Bears Death", ref: "1:14-15",
        dzh: "但各人被試探，乃是被自己的私慾牽引誘惑的。私慾既懷了胎，就生出罪來；罪既長成，就生出死來。",
        den: "Each one is tempted when drawn away by his own lust, and enticed. Then lust, when it has conceived, bears sin; and sin, when full grown, produces death." },
      { zh: "眾光之父", en: "The Father of Lights", ref: "1:17",
        dzh: "各樣美善的恩賜和各樣全備的賞賜都是從上頭來的，從眾光之父那裡降下來的；",
        den: "Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom can be no variation, nor turning shadow." }
    ],
    traits: [
      { k: "strength", zh: "「他按自己的旨意，用真道生了我們」（1:18）", en: "“Of his own will he gave birth to us by the word of truth” (1:18)" },
      { k: "weakness", zh: "「不要說：我是被神試探」（1:13）", en: "“Let no man say… ‘I am tempted by God’” (1:13)" }
    ],
    lesson: {
      zh: "有人把自己的失敗歸給神。雅各說：神不能被惡試探，他也不試探人（1:13）。試探的來源在人心裡：私慾牽引，私慾懷胎，生出罪來，罪長成，生出死來（1:14-15）。與此相反，從神那裡來的都是美善：「各樣美善的恩賜和各樣全備的賞賜都是從上頭來的」，神是眾光之父，在他沒有改變，也沒有轉動的影兒（1:17）。",
      en: "Some blame God for their failure. James says: God can’t be tempted by evil, and tempts no one (1:13). The source of temptation is within: desire draws, desire conceives, bears sin, and sin full grown produces death (1:14–15). In contrast, what comes from God is all good: “Every good gift and every perfect gift is from above,” from the Father of lights, with whom there is no variation or turning shadow (1:17)."
    },
    quote: { ref: "1:17",
      zh: "各樣美善的恩賜和各樣全備的賞賜都是從上頭來的",
      en: "Every good gift and every perfect gift is from above" },
    keyVerses: ["1:13", "1:14", "1:15", "1:16", "1:17", "1:18"],
    intro: {
      zh: "「人被試探，不可說：『我是被神試探』；因為神不能被惡試探，他也不試探人。」（1:13）1:17 的「眾光之父」指神是日月星辰的創造者；「轉動的影兒」是天體運行造成的陰影，神沒有。1:18 的「初熟的果子」指信徒是神新造的開始。",
      en: "“Let no man say when he is tempted, ‘I am tempted by God,’ for God can’t be tempted by evil, and he himself tempts no one” (1:13). “The Father of lights” (1:17) means God is creator of sun, moon and stars; “turning shadow” is the shadow cast by moving heavenly bodies, which God lacks. The “first fruits” of 1:18 are believers as the beginning of God’s new creation."
    },
    tip: {
      zh: "「眾光之父」指神是日月星辰的創造者；「轉動的影兒」說的是天體運行造成的陰影，神沒有；「初熟的果子」（1:18）指信徒是神新造的開始。",
      en: "“Father of lights” means God as creator of the heavenly lights; “turning shadow” is the shadow from moving heavenly bodies, which God lacks; “first fruits” (1:18) means believers as the beginning of God’s new creation."
    },
    related: ["count_it_all_joy", "doers_of_the_word", "friendship_with_the_world", "james_servant"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "doers_of_the_word", book: "james", no: 4, kind: "other", type: "power", rarity: 5,
    zh: "要行道，不要單單聽道", en: "Doers of the Word",
    tag: { zh: "清潔沒有玷污的虔誠", en: "Pure and Undefiled Religion" },
    role: { zh: "聽與行（1:19-27）", en: "Hearing and doing (1:19–27)" },
    ch: [1],
    passages: ["1:19-27"],
    moves: [
      { zh: "要行道，不要單單聽道", en: "Doers, Not Only Hearers", ref: "1:22",
        dzh: "只是你們要行道，不要單單聽道，自己欺哄自己。",
        den: "But be doers of the word, and not only hearers, deluding your own selves." },
      { zh: "清潔沒有玷污的虔誠", en: "Pure and Undefiled Religion", ref: "1:27",
        dzh: "在神我們的父面前，那清潔沒有玷污的虔誠，就是看顧在患難中的孤兒寡婦，並且保守自己不沾染世俗。",
        den: "Pure religion and undefiled before our God and Father is this: to visit the fatherless and widows in their affliction, and to keep oneself unstained by the world." }
    ],
    traits: [
      { k: "strength", zh: "「要快快地聽，慢慢地說，慢慢地動怒」（1:19）", en: "“Swift to hear, slow to speak, and slow to anger” (1:19)" },
      { k: "weakness", zh: "「人的怒氣並不成就神的義」（1:20）", en: "“The anger of man doesn’t produce the righteousness of God” (1:20)" }
    ],
    lesson: {
      zh: "雅各用一面鏡子說明：只聽不行的人，像一個看過鏡子就走開、隨即忘了自己相貌的人（1:23-24）；詳細察看「使人自由的律法」並且實行的，必然得福（1:25）。真正的虔誠不是說得漂亮，而是勒住舌頭（1:26），和具體的行動：看顧在患難中的孤兒寡婦，並且保守自己不沾染世俗（1:27）。",
      en: "James uses a mirror: the one who hears and does not do is like a man who looks at his face and walks away, immediately forgetting (1:23–24); the one who looks into “the perfect law of freedom” and continues doing it will be blessed (1:25). True religion is not fine speech but bridling the tongue (1:26) and concrete action: visiting orphans and widows in affliction, and keeping oneself unstained by the world (1:27)."
    },
    quote: { ref: "1:22",
      zh: "你們要行道，不要單單聽道，自己欺哄自己",
      en: "be doers of the word, and not only hearers" },
    keyVerses: ["1:19", "1:20", "1:21", "1:22", "1:23", "1:24", "1:25", "1:26", "1:27"],
    intro: {
      zh: "「你們要行道，不要單單聽道，自己欺哄自己。」（1:22）1:21 提到「那所栽種的道，就是能救你們靈魂的道」。1:25 的「使人自由之律法」指甚麼（福音、摩西律法的完成，或愛的律法），雅各沒有說明（參 2:8 的「至尊的律法」）。「虔誠」（threskeia）原指宗教的外在行動。",
      en: "“But be doers of the word, and not only hearers, deluding your own selves” (1:22). 1:21 speaks of “the implanted word, which is able to save your souls.” What “the perfect law of freedom” (1:25) is (the gospel, the fulfilled law of Moses, or the law of love) James does not explain (compare “the royal law” in 2:8). “Religion” (threskeia) originally means outward religious practice."
    },
    tip: {
      zh: "1:25 的「使人自由之律法」指福音、摩西律法的完成，或愛的律法，雅各沒有說明（參 2:8）；1:27 的「虔誠」（threskeia）指宗教的外在行動。",
      en: "“The perfect law of freedom” (1:25) as the gospel, the fulfilled Mosaic law or the law of love James does not explain (compare 2:8); “religion” (1:27, threskeia) means outward religious practice."
    },
    related: ["james_servant", "no_partiality", "faith_without_works", "taming_the_tongue"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "no_partiality", book: "james", no: 5, kind: "other", type: "love", rarity: 4,
    zh: "不可按著外貌待人", en: "No Partiality",
    tag: { zh: "憐憫原是向審判誇勝", en: "Mercy Triumphs over Judgment" },
    role: { zh: "戴金戒指的人與窮人（2:1-13）", en: "The man with the gold ring and the poor man (2:1–13)" },
    ch: [2],
    passages: ["2:1-13"],
    moves: [
      { zh: "偏心待人", en: "Partiality", ref: "2:4",
        dzh: "這豈不是你們偏心待人，用惡意斷定人嗎？",
        den: "Haven’t you shown partiality among yourselves, and become judges with evil thoughts?" },
      { zh: "憐憫向審判誇勝", en: "Mercy Triumphs over Judgment", ref: "2:13",
        dzh: "因為那不憐憫人的，也要受無憐憫的審判；憐憫原是向審判誇勝。",
        den: "For judgment is without mercy to him who has shown no mercy. Mercy triumphs over judgment." }
    ],
    traits: [
      { k: "strength", zh: "「要愛人如己」是「至尊的律法」（2:8）", en: "“You shall love your neighbor as yourself” is “the royal law” (2:8)" },
      { k: "weakness", zh: "「你們反倒羞辱貧窮人」（2:6）", en: "“You have dishonored the poor man” (2:6)" }
    ],
    lesson: {
      zh: "雅各描繪一個很具體的場景：聚會中進來一位戴金戒指、穿華美衣服的人，和一位穿骯髒衣服的窮人；人們請前者坐好位，叫後者站著或坐在腳凳下（2:2-3）。這不是小事：這是偏心，是犯罪（2:9）。神揀選了世上的貧窮人叫他們在信上富足（2:5）；至尊的律法是愛人如己（2:8）。最後：「憐憫原是向審判誇勝。」",
      en: "James paints a concrete scene: into the assembly comes a man with a gold ring and fine clothes, and a poor man in filthy clothes; the first is given a good seat, the second told to stand or sit by a footstool (2:2–3). This is not small: it is partiality, and sin (2:9). God chose the poor of this world to be rich in faith (2:5); the royal law is love your neighbor as yourself (2:8). Finally: “Mercy triumphs over judgment.”"
    },
    quote: { ref: "2:5",
      zh: "神豈不是揀選了世上的貧窮人，叫他們在信上富足",
      en: "Didn’t God choose those who are poor in this world to be rich in faith" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:8", "2:9", "2:10", "2:12", "2:13"],
    intro: {
      zh: "「我的弟兄們，你們信奉我們榮耀的主耶穌基督，便不可按著外貌待人。」（2:1）2:2 的「會堂」（sunagoge）在新約中很少用來稱基督徒的聚會，反映這封信的猶太基督徒背景。2:10「犯了眾條」是說律法是一個整體，不是說所有的罪一樣重。2:8 引用利未記 19:18。",
      en: "“My brothers, don’t hold the faith of our Lord Jesus Christ of glory with partiality” (2:1). “Synagogue” (sunagoge, 2:2) is rarely used for Christian gatherings in the New Testament, reflecting the letter’s Jewish-Christian background. “Guilty of all” (2:10) means the law is a unity, not that all sins weigh the same. 2:8 quotes Leviticus 19:18."
    },
    tip: {
      zh: "2:2「會堂」在新約很少用來稱基督徒的聚會，反映這封信的猶太基督徒背景；2:10「犯了眾條」是說律法是一個整體，不是說所有的罪一樣重。",
      en: "“Synagogue” (2:2) is rarely used of Christian meetings in the New Testament, reflecting the letter’s Jewish-Christian background; “guilty of all” (2:10) says the law is a unity, not that all sins are equal."
    },
    related: ["doers_of_the_word", "faith_without_works", "riches_cry_out", "james_servant"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "faith_without_works", book: "james", no: 6, kind: "other", type: "faith", rarity: 5,
    zh: "信心若沒有行為就是死的", en: "Faith Without Works Is Dead",
    tag: { zh: "身體沒有靈魂是死的，信心沒有行為也是死的", en: "As the Body Apart from the Spirit Is Dead" },
    role: { zh: "活的信心（2:14-26）", en: "A living faith (2:14–26)" },
    ch: [2],
    passages: ["2:14-26"],
    moves: [
      { zh: "信心若沒有行為就是死的", en: "Faith Without Works Is Dead", ref: "2:17",
        dzh: "這樣，信心若沒有行為就是死的。",
        den: "Even so faith, if it has no works, is dead in itself." },
      { zh: "信心因著行為得成全", en: "Faith Perfected by Works", ref: "2:22",
        dzh: "可見，信心是與他的行為並行，而且信心因著行為才得成全。",
        den: "You see that faith worked with his works, and by works faith was perfected;" }
    ],
    traits: [
      { k: "strength", zh: "兩個例子：亞伯拉罕（2:21-23）與喇合（2:25）", en: "Two examples: Abraham (2:21–23) and Rahab (2:25)" },
      { k: "weakness", zh: "「鬼魔也信，卻是戰驚」（2:19）", en: "“The demons also believe, and shudder” (2:19)" }
    ],
    lesson: {
      zh: "雅各的例子很實際：弟兄或姊妹赤身露體、缺了日用的飲食，你說「平平安安地去吧！願你們穿得暖，吃得飽」，卻不給他們身體所需用的，有甚麼益處呢？（2:15-16）信心若沒有行為，就是死的（2:17）。他說鬼魔也相信神只有一位，卻是戰驚（2:19）。亞伯拉罕獻以撒、喇合接待使者，都是信心與行動並行的例子。「身體沒有靈魂是死的，信心沒有行為也是死的」（2:26）。",
      en: "James’s example is practical: a brother or sister is naked and lacks daily food, and you say “Go in peace, be warmed and filled,” without giving what the body needs, what good is it? (2:15–16). Faith without works is dead (2:17). Even demons believe that God is one, and shudder (2:19). Abraham offering Isaac and Rahab receiving the messengers are examples of faith acting. “As the body apart from the spirit is dead, even so faith apart from works is dead” (2:26)."
    },
    quote: { ref: "2:26",
      zh: "身體沒有靈魂是死的，信心沒有行為也是死的",
      en: "as the body apart from the spirit is dead, even so faith apart from works is dead" },
    keyVerses: ["2:14", "2:15", "2:16", "2:17", "2:18", "2:19", "2:21", "2:22", "2:23", "2:24", "2:25", "2:26"],
    intro: {
      zh: "「我的弟兄們，若有人說自己有信心，卻沒有行為，有甚麼益處呢？這信心能救他嗎？」（2:14）2:24：「人稱義是因著行為，不是單因著信。」這與保羅說的「人稱義是因信，不在乎行律法」（羅馬書 3:28；加拉太書 2:16）看來衝突。常見的解釋有：雅各與保羅用「稱義」「信心」「行為」的意思不同；雅各針對的是空洞的信心，保羅針對的是律法的行為（作為得救的條件）。",
      en: "“What good is it, my brothers, if a man says he has faith, but has no works? Can faith save him?” (2:14). 2:24: “by works, a man is justified, and not only by faith.” This seems to conflict with Paul’s “justified by faith apart from works of the law” (Romans 3:28; Galatians 2:16). Common explanations: James and Paul use “justified,” “faith” and “works” in different senses; James targets empty faith, Paul the works of the law (as a condition of salvation)."
    },
    tip: {
      zh: "2:24 與保羅的「因信稱義」（羅馬書 3:28；加拉太書 2:16）看來衝突：常見的解釋是兩人用「稱義」「信心」「行為」的意思不同（雅各說空洞的信心，保羅說律法的行為作為條件），也有學者認為雅各針對的是對保羅的誤解；路德曾稱本書為「稻草書信」，各傳統的處理不同。",
      en: "2:24 seems to conflict with Paul’s “justified by faith” (Romans 3:28; Galatians 2:16): the common explanation is that they use “justified,” “faith” and “works” differently (James on empty faith, Paul on law-works as a condition), some think James aims at a misunderstanding of Paul; Luther once called the book an “epistle of straw,” and traditions handle it differently."
    },
    related: ["doers_of_the_word", "no_partiality", "taming_the_tongue", "prayer_of_the_righteous"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "taming_the_tongue", book: "james", no: 7, kind: "other", type: "scheme", rarity: 4,
    zh: "舌頭就是火", en: "The Tongue Is a Fire",
    tag: { zh: "頌讚和咒詛從一個口裡出來", en: "Blessing and Cursing from the Same Mouth" },
    role: { zh: "言語的力量（3:1-12）", en: "The power of speech (3:1–12)" },
    ch: [3],
    passages: ["3:1-12"],
    moves: [
      { zh: "最小的火能點著最大的樹林", en: "A Small Fire, a Great Forest", ref: "3:5",
        dzh: "這樣，舌頭在百體裡也是最小的，卻能說大話。看哪，最小的火能點著最大的樹林。",
        den: "So the tongue is also a little member, and boasts great things. See how a small fire can spread to a large forest!" },
      { zh: "頌讚和咒詛", en: "Blessing and Cursing", ref: "3:9-10",
        dzh: "我們用舌頭頌讚那為主、為父的，又用舌頭咒詛那照著神形像被造的人。頌讚和咒詛從一個口裡出來！",
        den: "With it we bless our God and Father, and with it we curse men, who are made in the image of God. Out of the same mouth comes blessing and cursing." }
    ],
    traits: [
      { k: "strength", zh: "「若有人在話語上沒有過失，他就是完全人」（3:2）", en: "“If anyone doesn’t stumble in word, the same is a perfect man” (3:2)" },
      { k: "weakness", zh: "「惟獨舌頭沒有人能制伏」（3:8）", en: "“Nobody can tame the tongue” (3:8)" }
    ],
    lesson: {
      zh: "雅各用三個小東西控制大東西的圖像：馬嘴裡的嚼環、船的小舵、一點火星（3:3-5）。舌頭也是這樣：最小的肢體，卻能說大話，能污穢全身，能點著大火（3:5-6）。人能制伏各類的走獸飛禽，卻沒有人能制伏舌頭（3:7-8）。最可怕的是矛盾：用同一個舌頭頌讚神，又咒詛照著神形像被造的人（3:9-10）。他說：「這是不應當的。」",
      en: "James uses three small things controlling great ones: the bit in a horse’s mouth, a ship’s rudder, a spark (3:3–5). The tongue is the same: the smallest member, yet it boasts great things, defiles the whole body, sets a great fire (3:5–6). Humans have tamed every kind of animal, but no one can tame the tongue (3:7–8). The most terrible is the contradiction: with the same tongue blessing God and cursing people made in his image (3:9–10). He says: “these things ought not to be so.”"
    },
    quote: { ref: "3:6",
      zh: "舌頭就是火",
      en: "the tongue is a fire" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6", "3:7", "3:8", "3:9", "3:10", "3:11", "3:12"],
    intro: {
      zh: "「我的弟兄們，不要多人作師傅，因為曉得我們要受更重的判斷。」（3:1）3:6 的「地獄」原文是 Gehenna（欣嫩子谷），新約中論到審判時用的詞；「生命的輪子」（trochos tes geneseos）一詞意思不確定，多數讀為人生的過程。3:11-12 以泉源、無花果樹、葡萄樹說明，同一個來源不能結出相反的果子。",
      en: "“Let not many of you be teachers, my brothers, knowing that we will receive heavier judgment” (3:1). “Hell” in 3:6 is Gehenna (the Valley of Hinnom), a New Testament word used of judgment; “the course of nature” (trochos tes geneseos, literally “wheel of becoming”) has an uncertain sense, mostly read as the course of life. 3:11–12 uses spring, fig tree and vine to show the same source cannot yield opposite fruit."
    },
    tip: {
      zh: "3:6「生命的輪子」（trochos tes geneseos）一詞意思不確定，多數讀為人生的過程；「地獄」原文是 Gehenna（欣嫩子谷）；3:1 說作師傅的受更重的判斷，是對教導者的警告。",
      en: "“The course of nature” (3:6, trochos tes geneseos) has an uncertain sense, mostly read as the course of life; “hell” is Gehenna (the Valley of Hinnom); 3:1’s heavier judgment on teachers is a warning to those who teach."
    },
    related: ["doers_of_the_word", "wisdom_from_above", "if_the_lord_wills", "faith_without_works"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "wisdom_from_above", book: "james", no: 8, kind: "other", type: "wisdom", rarity: 4,
    zh: "從上頭來的智慧", en: "The Wisdom from Above",
    tag: { zh: "使人和平的，是用和平所栽種的義果", en: "The Fruit of Righteousness Is Sown in Peace" },
    role: { zh: "兩種智慧（3:13-18）", en: "Two kinds of wisdom (3:13–18)" },
    ch: [3],
    passages: ["3:13-18"],
    moves: [
      { zh: "智慧的溫柔", en: "Gentleness of Wisdom", ref: "3:13",
        dzh: "你們中間誰是有智慧有見識的呢？他就當在智慧的溫柔上顯出他的善行來。",
        den: "Who is wise and understanding among you? Let him show by his good conduct that his deeds are done in gentleness of wisdom." },
      { zh: "從上頭來的智慧", en: "The Wisdom from Above", ref: "3:17",
        dzh: "惟獨從上頭來的智慧，先是清潔，後是和平，溫良柔順，滿有憐憫，多結善果，沒有偏見，沒有假冒。",
        den: "But the wisdom that is from above is first pure, then peaceful, gentle, reasonable, full of mercy and good fruits, without partiality, and without hypocrisy." }
    ],
    traits: [
      { k: "strength", zh: "「多結善果，沒有偏見，沒有假冒」（3:17）", en: "“Full of mercy and good fruits, without partiality, and without hypocrisy” (3:17)" },
      { k: "weakness", zh: "「苦毒的嫉妒和紛爭」（3:14）", en: "“Bitter jealousy and selfish ambition” (3:14)" }
    ],
    lesson: {
      zh: "雅各問：誰是有智慧有見識的？他的答案不是看誰知識多，而是看誰的行為溫柔（3:13）。有兩種智慧：屬地的、屬情慾的、屬鬼魔的，生出嫉妒、紛爭、擾亂和各樣的壞事（3:14-16）；從上頭來的，先是清潔，後是和平，溫良柔順，滿有憐憫，多結善果，沒有偏見，沒有假冒（3:17）。使人和平的，是用和平栽種義果（3:18）。",
      en: "James asks: who is wise and understanding? His answer is not who knows most but whose conduct is gentle (3:13). There are two wisdoms: earthly, sensual, demonic, producing jealousy, selfish ambition, confusion and every evil deed (3:14–16); and from above, first pure, then peaceful, gentle, reasonable, full of mercy and good fruits, without partiality and hypocrisy (3:17). Peacemakers sow the fruit of righteousness in peace (3:18)."
    },
    quote: { ref: "3:17",
      zh: "惟獨從上頭來的智慧，先是清潔，後是和平，溫良柔順，滿有憐憫",
      en: "the wisdom that is from above is first pure, then peaceful, gentle, reasonable, full of mercy and good fruits" },
    keyVerses: ["3:13", "3:14", "3:15", "3:16", "3:17", "3:18"],
    intro: {
      zh: "「你們中間誰是有智慧有見識的呢？他就當在智慧的溫柔上顯出他的善行來。」（3:13）3:15 的「屬情慾的」與哥林多前書 2:14 的「屬血氣的」是同一個字根（psychikos）。3:17 的七個特質，常與加拉太書 5:22-23 的聖靈的果子對照。",
      en: "“Who is wise and understanding among you? Let him show by his good conduct that his deeds are done in gentleness of wisdom” (3:13). “Sensual” in 3:15 shares the root (psychikos) with “natural” in 1 Corinthians 2:14. The qualities of 3:17 are often compared with the fruit of the Spirit in Galatians 5:22–23."
    },
    tip: {
      zh: "3:15「屬情慾的」與哥林多前書 2:14「屬血氣的」同一字根（psychikos）；3:17 的特質常與加拉太書 5:22-23 的聖靈的果子對照。",
      en: "“Sensual” (3:15) shares the root psychikos with “natural” in 1 Corinthians 2:14; the qualities of 3:17 are often compared with the fruit of the Spirit in Galatians 5:22–23."
    },
    related: ["taming_the_tongue", "friendship_with_the_world", "doers_of_the_word", "temptation_not_from_god"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "friendship_with_the_world", book: "james", no: 9, kind: "other", type: "power", rarity: 4,
    zh: "與世俗為友就是與神為敵", en: "Friendship with the World",
    tag: { zh: "你們親近神，神就必親近你們", en: "Draw Near to God, and He Will Draw Near to You" },
    role: { zh: "爭戰的由來（4:1-10）", en: "The source of fighting (4:1–10)" },
    ch: [4],
    passages: ["4:1-10"],
    moves: [
      { zh: "與世俗為友就是與神為敵", en: "Friendship with the World", ref: "4:4",
        dzh: "豈不知與世俗為友就是與神為敵嗎？所以凡想要與世俗為友的，就是與神為敵了。",
        den: "Don’t you know that friendship with the world is hostility toward God? Whoever therefore wants to be a friend of the world makes himself an enemy of God." },
      { zh: "神阻擋驕傲的人", en: "God Resists the Proud", ref: "4:6-7",
        dzh: "神阻擋驕傲的人，賜恩給謙卑的人。故此，你們要順服神。務要抵擋魔鬼，魔鬼就必離開你們逃跑了。",
        den: "“God resists the proud, but gives grace to the humble.” Be subject therefore to God. Resist the devil, and he will flee from you." }
    ],
    traits: [
      { k: "strength", zh: "「務要在主面前自卑，主就必叫你們升高」（4:10）", en: "“Humble yourselves in the sight of the Lord, and he will exalt you” (4:10)" },
      { k: "weakness", zh: "「你們求也得不著，是因為你們妄求」（4:3）", en: "“You ask, and don’t receive, because you ask with wrong motives” (4:3)" }
    ],
    lesson: {
      zh: "雅各問：爭戰鬥毆從哪裡來？不是從百體中戰鬥的私慾來的嗎？（4:1）你們貪戀卻得不著，因為你們不求；求也得不著，因為你們妄求，要浪費在宴樂中（4:2-3）。與世俗為友就是與神為敵（4:4）。答案是一連串的動詞：順服神、抵擋魔鬼、親近神、潔淨手、清潔心、愁苦悲哀，在主面前自卑（4:7-10）。因為「神阻擋驕傲的人，賜恩給謙卑的人」（4:6）。",
      en: "James asks: where do wars and fightings come from? Not from the pleasures that war in your members? (4:1). You lust and don’t have; you don’t have because you don’t ask; you ask and don’t receive because you ask to spend it on pleasures (4:2–3). Friendship with the world is hostility toward God (4:4). The answer is a string of verbs: submit to God, resist the devil, draw near to God, cleanse hands, purify hearts, mourn, humble yourselves (4:7–10). For “God resists the proud, but gives grace to the humble” (4:6)."
    },
    quote: { ref: "4:8",
      zh: "你們親近神，神就必親近你們",
      en: "Draw near to God, and he will draw near to you" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:5", "4:6", "4:7", "4:8", "4:9", "4:10"],
    intro: {
      zh: "「你們中間的爭戰鬥毆是從哪裡來的呢？」（4:1）4:4「你們這些淫亂的人」（原文是「淫婦」）是舊約用淫亂形容對神不忠的圖像。4:5「神所賜、住在我們裡面的靈，是戀愛至於嫉妒嗎？」這句的意思與出處不確定（聖靈，或神所賜給人的靈）。4:6 引用箴言 3:34。",
      en: "“Where do wars and fightings among you come from?” (4:1). “You adulterers and adulteresses” (4:4) uses the Old Testament image of adultery for unfaithfulness to God. 4:5, “The Spirit who lives in us yearns jealously,” has an uncertain meaning and source (the Holy Spirit, or the spirit God gave humanity). 4:6 quotes Proverbs 3:34."
    },
    tip: {
      zh: "4:5 的引文與主詞不確定（聖靈，或神所賜給人的靈；經上沒有一節完全相同的話）；4:4 的「淫婦」是舊約用淫亂說明對神不忠的圖像。",
      en: "The quotation and subject of 4:5 are uncertain (the Holy Spirit or the spirit God gave humanity; no single verse says exactly this); “adulteresses” (4:4) uses the Old Testament image of adultery for unfaithfulness to God."
    },
    related: ["temptation_not_from_god", "wisdom_from_above", "if_the_lord_wills", "count_it_all_joy"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "if_the_lord_wills", book: "james", no: 10, kind: "other", type: "wisdom", rarity: 3,
    zh: "主若願意", en: "If the Lord Wills",
    tag: { zh: "你們原來是一片雲霧，出現少時就不見了", en: "You Are a Vapor That Appears for a Little Time" },
    role: { zh: "論斷與計畫（4:11-17）", en: "Judging and planning (4:11–17)" },
    ch: [4],
    passages: ["4:11-17"],
    moves: [
      { zh: "一片雲霧", en: "A Vapor", ref: "4:14",
        dzh: "其實明天如何，你們還不知道。你們的生命是甚麼呢？你們原來是一片雲霧，出現少時就不見了。",
        den: "You don’t know what tomorrow will bring. For what is your life? You are a vapor that appears for a little time, and then vanishes away." },
      { zh: "主若願意", en: "If the Lord Wills", ref: "4:15",
        dzh: "你們只當說：「主若願意，我們就可以活著，也可以做這事，或做那事。」",
        den: "For you ought to say, “If the Lord wills, we will both live, and do this or that.”" }
    ],
    traits: [
      { k: "strength", zh: "「主若願意」（4:15）", en: "“If the Lord wills” (4:15)" },
      { k: "weakness", zh: "「現今你們竟以張狂誇口」（4:16）", en: "“Now you glory in your boasting” (4:16)" }
    ],
    lesson: {
      zh: "兩個題目連在一起：不要彼此批評，因為論斷弟兄就是把自己放在律法之上，而設立律法的只有一位（4:11-12）；不要自誇地計畫，今天明天去某城住一年做買賣，而你們的生命是一片雲霧（4:13-14）。不是說不能計畫，而是說：計畫時要加上「主若願意」（4:15）。最後一句的原則：「人若知道行善，卻不去行，這就是他的罪了。」（4:17）",
      en: "Two topics connected: do not speak against one another, because judging a brother puts oneself above the law, and there is only one lawgiver (4:11–12); do not plan boastfully “today or tomorrow let’s go into this city, spend a year there, trade, and make a profit,” when your life is a vapor (4:13–14). Not that planning is wrong, but add “If the Lord wills” (4:15). A last principle: “To him who knows to do good, and doesn’t do it, to him it is sin” (4:17)."
    },
    quote: { ref: "4:17",
      zh: "人若知道行善，卻不去行，這就是他的罪了",
      en: "To him therefore who knows to do good, and doesn’t do it, to him it is sin" },
    keyVerses: ["4:11", "4:12", "4:13", "4:14", "4:15", "4:16", "4:17"],
    intro: {
      zh: "「弟兄們，你們不可彼此批評。」（4:11）4:12「設立律法和判斷人的，只有一位，就是那能救人也能滅人的。你是誰，竟敢論斷別人呢？」4:14 的「雲霧」（atmis）也可譯為「煙」「蒸氣」。4:17 常被稱為「不作為的罪」。",
      en: "“Don’t speak against one another, brothers” (4:11). 4:12: “Only one is the lawgiver, who is able to save and to destroy. But who are you to judge another?” “Vapor” (atmis, 4:14) can also be “smoke” or “steam.” 4:17 is often called the sin of omission."
    },
    tip: {
      zh: "「雲霧」（atmis）也可譯為「煙」「蒸氣」；4:11-12「批評弟兄就是批評律法」的邏輯，是說論斷人等於把自己放在律法之上，而律法的設立者只有一位。",
      en: "“Vapor” (atmis) can also be “smoke” or “steam”; the logic of 4:11–12 (“speaks against the law”) is that judging a brother puts oneself above the law, whose lawgiver is only one."
    },
    related: ["friendship_with_the_world", "riches_cry_out", "taming_the_tongue", "patient_like_the_farmer"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "riches_cry_out", book: "james", no: 11, kind: "other", type: "scheme", rarity: 3,
    zh: "工人的工錢有聲音呼叫", en: "The Wages Cry Out",
    tag: { zh: "你們的金銀都長了銹", en: "Your Gold and Silver Are Corroded" },
    role: { zh: "對富人的警告（5:1-6）", en: "A warning to the rich (5:1–6)" },
    ch: [5],
    passages: ["5:1-6"],
    moves: [
      { zh: "金銀都長了銹", en: "Gold and Silver Corroded", ref: "5:3",
        dzh: "你們的金銀都長了銹；那銹要證明你們的不是，又要吃你們的肉，如同火燒。",
        den: "Your gold and your silver are corroded, and their corrosion will be for a testimony against you, and will eat your flesh like fire." },
      { zh: "工錢有聲音呼叫", en: "The Wages Cry Out", ref: "5:4",
        dzh: "工人給你們收割莊稼，你們虧欠他們的工錢，這工錢有聲音呼叫，並且那收割之人的冤聲已經入了萬軍之主的耳了。",
        den: "The wages of the laborers who mowed your fields, which you kept back by fraud, cry out; the cries of those who reaped have entered the ears of the Lord of Sabaoth." }
    ],
    traits: [
      { k: "strength", zh: "萬軍之主聽見了工人的冤聲（5:4）", en: "The Lord of Sabaoth has heard the laborers’ cries (5:4)" },
      { k: "weakness", zh: "「你們在世上享美福，好宴樂」（5:5）", en: "“You have lived in luxury on the earth, and taken your pleasure” (5:5)" }
    ],
    lesson: {
      zh: "這段的口氣像舊約的先知：「嗐！你們這些富足人哪，應當哭泣、號咷。」被責備的不是富有本身，而是三件事：囤積（財物壞了，金銀長了銹，5:2-3）、拖欠工人的工錢（5:4），和奢侈的生活（5:5）。受害者「有聲音呼叫」，上達萬軍之主的耳中。最後說，他們定了義人的罪，把他殺害，他也不抵擋（5:6）。",
      en: "The tone is that of an Old Testament prophet: “Come now, you rich, weep and howl.” What is rebuked is not wealth itself but three things: hoarding (riches corrupted, gold and silver corroded, 5:2–3), withholding laborers’ wages (5:4), and luxury (5:5). The victims “cry out,” reaching the ears of the Lord of Sabaoth. Finally they condemned and murdered the righteous one, who does not resist (5:6)."
    },
    quote: { ref: "5:4",
      zh: "工人給你們收割莊稼，你們虧欠他們的工錢，這工錢有聲音呼叫",
      en: "the wages of the laborers who mowed your fields, which you have kept back by fraud, cry out" },
    keyVerses: ["5:1", "5:2", "5:3", "5:4", "5:5", "5:6"],
    intro: {
      zh: "「嗐！你們這些富足人哪，應當哭泣、號咷，因為將有苦難臨到你們身上。」（5:1）5:3「你們在這末世只知積攢錢財」。5:4 的「萬軍之主」（Lord of Sabaoth）是舊約對神的稱呼。5:6 的「義人」指某一個人（有人聯想到耶穌），還是泛指被壓迫的義人，有不同讀法。",
      en: "“Come now, you rich, weep and howl for your miseries that are coming on you” (5:1). 5:3: “You have laid up your treasure in the last days.” “The Lord of Sabaoth” (5:4) is the Old Testament title for God. “The righteous one” (5:6) as a particular person (some think of Jesus) or the oppressed righteous generally is read differently."
    },
    tip: {
      zh: "5:6 的「義人」指某一個人（有人聯想到耶穌），還是泛指被壓迫的義人，有不同讀法；這段警告的對象是教會中的富人，還是教外的富人，也有不同看法。",
      en: "“The righteous one” (5:6) as one person (some think of Jesus) or the oppressed righteous generally is read differently; whether the warning is aimed at rich within the church or outside it is also debated."
    },
    related: ["no_partiality", "if_the_lord_wills", "patient_like_the_farmer", "count_it_all_joy"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "patient_like_the_farmer", book: "james", no: 12, kind: "other", type: "harvest", rarity: 4,
    zh: "要忍耐，直到主來", en: "Be Patient Until the Coming of the Lord",
    tag: { zh: "農夫忍耐等候地裡寶貴的出產", en: "The Farmer Waits for the Precious Fruit of the Earth" },
    role: { zh: "忍耐的榜樣（5:7-12）", en: "Examples of patience (5:7–12)" },
    ch: [5],
    passages: ["5:7-12"],
    moves: [
      { zh: "農夫忍耐等候", en: "The Patient Farmer", ref: "5:7",
        dzh: "弟兄們哪，你們要忍耐，直到主來。看哪，農夫忍耐等候地裡寶貴的出產，直到得了秋雨春雨。",
        den: "Be patient, brothers, until the coming of the Lord. The farmer waits for the precious fruit of the earth, being patient until it receives the early and late rain." },
      { zh: "約伯的忍耐", en: "The Perseverance of Job", ref: "5:11",
        dzh: "那先前忍耐的人，我們稱他們是有福的。你們聽見過約伯的忍耐，也知道主給他的結局，明顯主是滿心憐憫，大有慈悲。",
        den: "We call them blessed who endured. You have heard of the perseverance of Job, and seen the Lord’s outcome, how the Lord is full of compassion and mercy." }
    ],
    traits: [
      { k: "strength", zh: "把先知當作「能受苦能忍耐的榜樣」（5:10）", en: "The prophets as “an example of suffering and of perseverance” (5:10)" },
      { k: "weakness", zh: "「不要彼此埋怨」（5:9）", en: "“Don’t grumble against one another” (5:9)" }
    ],
    lesson: {
      zh: "對受壓迫的人，雅各的勸勉是忍耐，而不是報復：要忍耐，直到主來，像農夫等候秋雨春雨（5:7）。要堅固心，因為「主來的日子近了」（5:8）；不要彼此埋怨，因為審判的主站在門前了（5:9）。榜樣是先知，和約伯：他們忍耐，主給了結局，顯出他「滿心憐憫，大有慈悲」（5:10-11）。最後一個具體的勸勉：不要起誓，是就說是，不是就說不是（5:12）。",
      en: "To the oppressed, James’s exhortation is patience, not retaliation: be patient until the Lord comes, like a farmer waiting for the early and late rain (5:7). Establish hearts, “for the coming of the Lord is at hand” (5:8); do not grumble against one another, since the judge stands at the door (5:9). The examples are the prophets and Job: they endured, and the Lord’s outcome showed he is “full of compassion and mercy” (5:10–11). A last concrete word: don’t swear; let your “yes” be “yes” and “no,” “no” (5:12)."
    },
    quote: { ref: "5:8",
      zh: "你們也當忍耐，堅固你們的心，因為主來的日子近了",
      en: "You also be patient. Establish your hearts, for the coming of the Lord is at hand" },
    keyVerses: ["5:7", "5:8", "5:9", "5:10", "5:11", "5:12"],
    intro: {
      zh: "「弟兄們哪，你們要忍耐，直到主來。」（5:7）「秋雨春雨」是巴勒斯坦農耕的兩季雨水。5:11 的「約伯的忍耐」：約伯記中的約伯有許多抱怨與控訴，這裡的「忍耐」（hypomone）是堅持，不是沉默。5:12 的「不可起誓」與耶穌在馬太福音 5:33-37 的教導相近。",
      en: "“Be patient therefore, brothers, until the coming of the Lord” (5:7). “Early and late rain” are the two rainy seasons of Palestinian farming. “The perseverance of Job” (5:11): the Job of the book has many complaints and protests, and “perseverance” (hypomone) here means holding on, not silence. “Don’t swear” (5:12) is close to Jesus’s teaching in Matthew 5:33–37."
    },
    tip: {
      zh: "「約伯的忍耐」（5:11）中的「忍耐」（hypomone）是堅持，不是沉默；「主給他的結局」可指約伯記 42 章的恢復，也可指主的目的；5:12「不可起誓」與馬太福音 5:33-37 相近。",
      en: "“Perseverance” (hypomone) in “the perseverance of Job” (5:11) is holding on, not silence; “the outcome of the Lord” can mean the restoration of Job 42 or the Lord’s purpose; 5:12 is close to Matthew 5:33–37."
    },
    related: ["riches_cry_out", "count_it_all_joy", "prayer_of_the_righteous", "if_the_lord_wills"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "prayer_of_the_righteous", book: "james", no: 13, kind: "other", type: "heaven", rarity: 5,
    zh: "義人祈禱所發的力量", en: "The Prayer of a Righteous Person",
    tag: { zh: "以利亞與我們是一樣性情的人", en: "Elijah Was a Man with a Nature Like Ours" },
    role: { zh: "禱告與使人回轉（5:13-20）", en: "Prayer and turning back the wanderer (5:13–20)" },
    ch: [5],
    passages: ["5:13-20"],
    moves: [
      { zh: "請教會的長老來", en: "Call for the Elders", ref: "5:14",
        dzh: "你們中間有病了的呢，他就該請教會的長老來；他們可以奉主的名用油抹他，為他禱告。",
        den: "Is any among you sick? Let him call for the elders of the assembly, and let them pray over him, anointing him with oil in the name of the Lord," },
      { zh: "彼此認罪，互相代求", en: "Confess and Pray for One Another", ref: "5:16",
        dzh: "所以你們要彼此認罪，互相代求，使你們可以得醫治。義人祈禱所發的力量是大有功效的。",
        den: "Confess your offenses to one another, and pray for one another, that you may be healed. The insistent prayer of a righteous person is powerfully effective." }
    ],
    traits: [
      { k: "strength", zh: "以利亞「與我們是一樣性情的人」，卻懇切禱告（5:17）", en: "Elijah, “a man with a nature like ours,” prayed earnestly (5:17)" },
      { k: "identity", zh: "使失迷的人回轉，「便是救一個靈魂不死」（5:20）", en: "Turning a wanderer back “will save a soul from death” (5:20)" }
    ],
    lesson: {
      zh: "雅各以禱告作結：受苦的，就該禱告；喜樂的，就該歌頌；有病的，就請教會的長老來，用油抹他，為他禱告（5:13-14）。要彼此認罪，互相代求（5:16）。榜樣是以利亞：他也是一個和我們一樣性情的人，懇切禱告，就三年零六個月不下雨，再禱告，天就降雨（5:17-18）。信的最後一句，不是結論而是託付：如果有人失迷了真道，有人使他回轉，這人就是救了一個靈魂不死（5:19-20）。",
      en: "James ends with prayer: the suffering should pray; the cheerful should sing; the sick should call the elders, who anoint with oil and pray (5:13–14). Confess to one another and pray for one another (5:16). The example is Elijah, a man with a nature like ours, who prayed earnestly and it did not rain for three and a half years, then prayed again and the sky gave rain (5:17–18). The last line is not a conclusion but a charge: if someone wanders from the truth and another turns him back, he saves a soul from death (5:19–20)."
    },
    quote: { ref: "5:16",
      zh: "義人祈禱所發的力量是大有功效的",
      en: "The insistent prayer of a righteous person is powerfully effective" },
    keyVerses: ["5:13", "5:14", "5:15", "5:16", "5:17", "5:18", "5:19", "5:20"],
    intro: {
      zh: "「你們中間有受苦的呢，他就該禱告；有喜樂的呢，他就該歌頌。」（5:13）5:14-15 的「用油抹他」是醫藥的用途、象徵性的祝聖，或兩者；「救」「叫他起來」是指身體的醫治、屬靈的復原，或兩者，各傳統（如天主教的「病人傅油」、更正教的醫治事奉）有不同理解。5:20「遮蓋許多的罪」是遮蓋回轉者的罪，或回轉者的罪，有不同讀法。以利亞的故事見列王紀上 17-18 章。",
      en: "“Is any among you suffering? Let him pray. Is any cheerful? Let him sing praises” (5:13). The anointing with oil (5:14–15) as medicine, symbolic consecration, or both, and the “healing” and “raising up” as physical healing, spiritual restoration or both, traditions (such as the Catholic anointing of the sick and Protestant healing ministries) understand differently. “Cover a multitude of sins” (5:20) as covering the sins of the one turned back or the turner’s own is read differently. Elijah’s story is in 1 Kings 17–18."
    },
    tip: {
      zh: "5:14-15 的「用油抹他」與「救」「叫他起來」，是指身體的醫治、屬靈的復原，或兩者，各傳統有不同理解；5:20「遮蓋許多的罪」是遮蓋誰的罪，也有不同讀法。",
      en: "The anointing and “save/raise up” of 5:14–15 as physical healing, spiritual restoration or both traditions understand differently; whose sins are covered in 5:20 is also read differently."
    },
    related: ["patient_like_the_farmer", "james_servant", "faith_without_works", "friendship_with_the_world"]
  }

);
