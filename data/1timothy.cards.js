// 聖經人物卡 · 提摩太前書 (1 Timothy) — book info + cards.
// Verse text comes from data/1timothy.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/1timothy.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Acts 16, 19-20; Titus 1; 2 Tim; 1 Cor 7, 12-14; Eph 6; Rom 16:1) appear in prose only.
// Flagged rather than decided: authorship of the Pastoral Letters, the vice list (1:9-10), "all people" (2:4), the hardest text
// (2:11-15: authentein, "saved through childbearing"), "husband of one wife" and the women of 3:11, overseers/elders/servants,
// the textual variant at 3:16, "later times" (4:1), "double honor" (5:17), the widows' list, "root of all kinds of evil" (6:10),
// slavery (6:1-2), and "falsely called knowledge" (6:20).

window.BOOKS.push({
  id: "1timothy",
  zh: "提摩太前書", en: "1 Timothy", abbr: { zh: "提前", en: "1 Tim" },
  order: 54, section: { zh: "書信", en: "Epistles" },
  chapters: 6,
  fan: ["chief_of_sinners", "example_to_believers", "godliness_with_contentment"],
  summary: {
    zh: "提摩太前書是保羅寫給年輕同工提摩太的一封實務書信。提摩太被留在以弗所，要阻止那些傳異教的人，也要使教會有秩序（1:3；3:14-15）。信中的主題有：命令的總歸是愛（1:5）；保羅自己是蒙憐憫的罪魁（1:15）；為萬人禱告（2:1-4）；監督與執事的資格（3 章）；神所造的物都是好的（4:4）；作信徒的榜樣（4:12）；教會裡不同的人：長輩、寡婦、長老（5 章）；敬虔加上知足（6:6）；以及對富足人的囑咐（6:17-19）。",
    en: "1 Timothy is a practical letter from Paul to his younger co-worker Timothy, left in Ephesus to stop those teaching a different doctrine and to set the church in order (1:3; 3:14–15). Its themes include: the goal of the command is love (1:5); Paul himself a sinner shown mercy (1:15); prayer for all people (2:1–4); qualifications for overseers and servants (ch 3); everything God created is good (4:4); being an example to believers (4:12); different people in the church: older, widows, elders (ch 5); godliness with contentment (6:6); and a charge to the rich (6:17–19)."
  },
  outline: [
    { zh: "命令的總歸就是愛；保羅蒙憐憫；打那美好的仗", en: "The goal of the command is love; Paul shown mercy; fight the good fight" },
    { zh: "為萬人禱告；一位中保；敬拜中的男人與女人", en: "Prayer for all; one mediator; men and women in worship" },
    { zh: "監督與執事的資格；敬虔的奧祕", en: "Qualifications of overseers and servants; the mystery of godliness" },
    { zh: "後來的時候；神所造的都是好的；作信徒的榜樣", en: "Later times; everything created is good; an example to believers" },
    { zh: "如何對待老年人、少年人；寡婦；長老", en: "How to treat the old and the young; widows; elders" },
    { zh: "敬虔加上知足；屬神的人要逃避與追求；囑咐富足的人", en: "Godliness with contentment; the man of God flees and pursues; a charge to the rich" }
  ],
  notes: {
    zh: "小提示：提摩太前書、提摩太後書和提多書合稱「教牧書信」。傳統認為是保羅所寫（他在使徒行傳之後獲釋，再有旅行與被囚）；許多學者因為詞彙、文體、教會組織與保羅早期書信不同而質疑，主張是保羅的門徒以他的名所寫，或由秘書執筆。這裡按經文自稱的作者呈現（1:1）。2:11-15 是新約最有爭論的段落之一，這裡只說明不同的讀法，不選邊。",
    en: "Good to know: 1–2 Timothy and Titus are called the Pastoral Letters. Tradition holds Paul wrote them (with a release after Acts and further travels and imprisonment); many scholars question this because of vocabulary, style and church structure differing from the earlier letters, proposing a disciple wrote in his name or a secretary composed them. This follows the author the text names (1:1). 2:11–15 is among the most debated passages in the New Testament; the card describes the different readings without choosing."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "paul_to_timothy", book: "1timothy", no: 1, kind: "person", type: "wisdom", rarity: 6,
    zh: "寫信給提摩太的保羅", en: "Paul Writing to Timothy",
    tag: { zh: "因信主作我真兒子的提摩太", en: "Timothy, My True Child in Faith" },
    role: { zh: "年長的使徒", en: "The older apostle" },
    ch: [1, 6],
    passages: ["1:1-2", "1:18", "6:20-21"],
    moves: [
      { zh: "我的真兒子", en: "My True Child in Faith", ref: "1:2",
        dzh: "寫信給那因信主作我真兒子的提摩太。願恩惠、憐憫、平安從父神和我們主基督耶穌歸與你！",
        den: "To Timothy, my true child in faith: Grace, mercy, and peace, from God our Father and Christ Jesus our Lord." },
      { zh: "保守所託付你的", en: "Guard What Is Entrusted", ref: "6:20",
        dzh: "提摩太啊，你要保守所託付你的，躲避世俗的虛談和那敵真道、似是而非的學問。",
        den: "Timothy, guard that which is committed to you, turning away from the empty chatter and oppositions of what is falsely called knowledge;" }
    ],
    traits: [
      { k: "strength", zh: "留下提摩太在以弗所，要他「打那美好的仗」（1:3、18）", en: "Leaves Timothy in Ephesus to “wage the good warfare” (1:3, 18)" },
      { k: "weakness", zh: "提摩太年輕，容易被小看（4:12）", en: "Timothy is young and may be despised (4:12)" }
    ],
    lesson: {
      zh: "這是一位年長的使徒寫給年輕同工的信。提摩太被留在以弗所，要處理傳異教的人，也要使教會的生活有秩序（1:3；3:14-15）。信的內容很實際：誰可以作領袖、怎樣對待寡婦、怎樣看待金錢，但全信的根基是 1:5：「命令的總歸就是愛。」最後一句是：「保守所託付你的」（6:20）。",
      en: "This is an older apostle writing to a younger co-worker. Timothy was left in Ephesus to deal with those teaching a different doctrine and to put the church’s life in order (1:3; 3:14–15). The content is very practical: who may lead, how to treat widows, how to view money; but the foundation is 1:5: “the goal of this command is love.” The last charge is “guard that which is committed to you” (6:20)."
    },
    quote: { ref: "6:20",
      zh: "提摩太啊，你要保守所託付你的",
      en: "Timothy, guard that which is committed to you" },
    keyVerses: ["1:1", "1:2", "1:3", "1:5", "1:18", "3:14", "3:15", "4:12", "6:20", "6:21"],
    intro: {
      zh: "「奉我們救主神和我們的盼望基督耶穌之命，作基督耶穌使徒的保羅，寫信給那因信主作我真兒子的提摩太。」（1:1-2）「我往馬其頓去的時候，曾勸你仍住在以弗所。」（1:3）這個行程與使徒行傳不容易對上，所以傳統認為保羅在使徒行傳結束後獲釋，又有旅行；也有學者因此質疑這封信的作者。這封信與提摩太後書、提多書合稱「教牧書信」。",
      en: "“Paul, an apostle of Christ Jesus according to the commandment of God our Savior and the Lord Jesus Christ our hope, to Timothy, my true child in faith” (1:1–2). “As I urged you when I was going into Macedonia, stay at Ephesus” (1:3). This itinerary does not fit easily into Acts, so tradition holds Paul was released after Acts and traveled again; some scholars question the authorship for this reason. With 2 Timothy and Titus it forms the “Pastoral Letters.”"
    },
    tip: {
      zh: "教牧書信的作者是否保羅，學者有不同看法：傳統認為是（他在使徒行傳之後再旅行與被囚）；許多學者因詞彙、文體與教會組織而質疑。這裡按經文自稱的作者呈現。",
      en: "Whether Paul wrote the Pastoral Letters scholars see differently: tradition says yes (with travels and imprisonment after Acts); many question it because of vocabulary, style and church structure. This follows the author the text names."
    },
    related: ["command_is_love", "chief_of_sinners", "example_to_believers", "fight_the_good_fight"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "command_is_love", book: "1timothy", no: 2, kind: "other", type: "love", rarity: 3,
    zh: "命令的總歸就是愛", en: "The Goal of the Command Is Love",
    tag: { zh: "律法原是好的，只要人用得合宜", en: "The Law Is Good, If Used Lawfully" },
    role: { zh: "留在以弗所的任務（1:3-11）", en: "The task left in Ephesus (1:3–11)" },
    ch: [1],
    passages: ["1:3-11"],
    moves: [
      { zh: "不可傳異教", en: "Not to Teach a Different Doctrine", ref: "1:3",
        dzh: "我往馬其頓去的時候，曾勸你仍住在以弗所，好囑咐那幾個人不可傳異教，",
        den: "As I urged you when I was going into Macedonia, stay at Ephesus that you might command certain men not to teach a different doctrine," },
      { zh: "命令的總歸就是愛", en: "The Goal Is Love", ref: "1:5",
        dzh: "但命令的總歸就是愛；這愛是從清潔的心和無虧的良心，無偽的信心生出來的。",
        den: "But the goal of this command is love, out of a pure heart and a good conscience and sincere faith;" }
    ],
    traits: [
      { k: "strength", zh: "「律法原是好的，只要人用得合宜」（1:8）", en: "“The law is good, if a person uses it lawfully” (1:8)" },
      { k: "weakness", zh: "有人「想要作教法師，卻不明白自己所講說的」（1:7）", en: "Some desire “to be teachers of the law, though they understand neither what they say…” (1:7)" }
    ],
    lesson: {
      zh: "提摩太留在以弗所，是要對付一些人：他們聽從「荒渺無憑的話語和無窮的家譜」（1:4），爭辯不休，卻「不明白自己所講說的」（1:7）。保羅的標準是：教導的目的是愛，而愛來自清潔的心、無虧的良心和無偽的信心（1:5）。律法本身是好的，用得合宜就好（1:8）；問題在誤用。",
      en: "Timothy stays in Ephesus to deal with some who follow “myths and endless genealogies” (1:4), arguing endlessly but not understanding what they say (1:7). Paul’s standard: the goal of teaching is love, which comes from a pure heart, a good conscience and sincere faith (1:5). The law itself is good, if used lawfully (1:8); the problem is misuse."
    },
    quote: { ref: "1:5",
      zh: "命令的總歸就是愛；這愛是從清潔的心和無虧的良心，無偽的信心生出來的",
      en: "the goal of this command is love, out of a pure heart and a good conscience and sincere faith" },
    keyVerses: ["1:3", "1:4", "1:5", "1:6", "1:7", "1:8", "1:9", "1:10", "1:11"],
    intro: {
      zh: "「我往馬其頓去的時候，曾勸你仍住在以弗所，好囑咐那幾個人不可傳異教。」（1:3）「荒渺無憑的話語和無窮的家譜」具體指甚麼，經文沒有說明：可能是對舊約家譜的誇大詮釋，也可能是某種早期的靈智思想。1:9-10 列出律法所針對的人，其中有些詞的翻譯，現代有許多討論。",
      en: "“As I urged you when I was going into Macedonia, stay at Ephesus that you might command certain men not to teach a different doctrine” (1:3). What “myths and endless genealogies” were the text does not say: perhaps inflated readings of Old Testament genealogies, or an early Gnostic-like speculation. 1:9–10 lists those the law is aimed at, and the translation of some terms is widely discussed today."
    },
    tip: {
      zh: "1:9-10 惡行名單中的某些詞（如「親男色的」「搶人口的」）的翻譯與意思，現代有許多討論；「荒渺無憑的話語和無窮的家譜」具體指甚麼，經文沒有說明。",
      en: "Some terms in the vice list of 1:9–10 (such as the one rendered “homosexuals” and “slave-traders”) are widely discussed in translation and meaning; what “myths and endless genealogies” were the text does not say."
    },
    related: ["paul_to_timothy", "chief_of_sinners", "mystery_of_godliness", "fight_the_good_fight"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "chief_of_sinners", book: "1timothy", no: 3, kind: "person", type: "faith", rarity: 5,
    zh: "罪人中的罪魁", en: "The Foremost of Sinners",
    tag: { zh: "基督耶穌降世，為要拯救罪人", en: "Christ Jesus Came into the World to Save Sinners" },
    role: { zh: "保羅的見證（1:12-17）", en: "Paul’s testimony (1:12–17)" },
    ch: [1],
    passages: ["1:12-17"],
    moves: [
      { zh: "降世拯救罪人", en: "Came to Save Sinners", ref: "1:15",
        dzh: "「基督耶穌降世，為要拯救罪人。」這話是可信的，是十分可佩服的。在罪人中我是個罪魁。",
        den: "The saying is faithful and worthy of all acceptance, that Christ Jesus came into the world to save sinners; of whom I am chief." },
      { zh: "我蒙了憐憫", en: "I Obtained Mercy", ref: "1:16",
        dzh: "然而，我蒙了憐憫，是因耶穌基督要在我這罪魁身上顯明他一切的忍耐，給後來信他得永生的人作榜樣。",
        den: "I obtained mercy, that in me first, Jesus Christ might display all his patience, for an example of those who were going to believe in him for eternal life." }
    ],
    traits: [
      { k: "strength", zh: "「他以我有忠心，派我服事他」（1:12）", en: "“He counted me faithful, appointing me to service” (1:12)" },
      { k: "weakness", zh: "「我從前是褻瀆神的，逼迫人的，侮慢人的」（1:13）", en: "“I was before a blasphemer, a persecutor, and insolent” (1:13)" }
    ],
    lesson: {
      zh: "保羅在給年輕同工的信裡先說自己的故事：從前是褻瀆神的、逼迫人的、侮慢人的；然而蒙了憐憫（1:13），「我主的恩是格外豐盛」（1:14）。他引了一句早期教會的話：「基督耶穌降世，為要拯救罪人」，然後說：「在罪人中我是個罪魁。」他蒙憐憫的目的，是叫耶穌顯明他的忍耐，給後來的人作榜樣（1:16）。故事的結尾是頌讚（1:17）。",
      en: "In a letter to a younger co-worker Paul first tells his own story: once a blasphemer, persecutor and insolent man; yet he obtained mercy (1:13), and “the grace of our Lord abounded exceedingly” (1:14). He cites a saying of the early church, “Christ Jesus came into the world to save sinners,” then says “of whom I am chief.” He was shown mercy so that Jesus might display his patience as an example for those who would come (1:16). The story ends in praise (1:17)."
    },
    quote: { ref: "1:15",
      zh: "基督耶穌降世，為要拯救罪人",
      en: "Christ Jesus came into the world to save sinners" },
    keyVerses: ["1:12", "1:13", "1:14", "1:15", "1:16", "1:17"],
    intro: {
      zh: "「我感謝那給我力量的我們主基督耶穌，因他以我有忠心，派我服事他。」（1:12）1:13 說他蒙憐憫，是「因我是不信不明白的時候而做的」。1:15 的「這話是可信的」，是教牧書信裡五次「可信的話」中的第一次（參 3:1；4:9；提後 2:11；多 3:8）。1:17 是對「永世的君王、不能朽壞、不能看見、獨一的神」的頌讚。",
      en: "“And I thank him who enabled me, Christ Jesus our Lord, because he counted me faithful, appointing me to service” (1:12). 1:13 says he obtained mercy “because I did it ignorantly in unbelief.” “The saying is faithful” (1:15) is the first of several “faithful sayings” in the Pastoral Letters (compare 3:1; 4:9; 2 Tim 2:11; Titus 3:8). 1:17 is a doxology to “the King eternal, immortal, invisible, God who alone is wise.”"
    },
    tip: {
      zh: "「罪魁」（原文 protos，「首位」）可指「最壞的」，也可指「第一個」被顯示忍耐的榜樣；1:13「因我是不信不明白的時候而做的」並不是說他無罪，保羅仍說「我是罪魁」。",
      en: "“Chief” (protos, “first”) can mean the worst or the first example of Christ’s patience; “because I did it ignorantly in unbelief” (1:13) does not say he was without guilt — Paul still says “of whom I am chief.”"
    },
    related: ["paul_to_timothy", "command_is_love", "prayer_for_all", "fight_the_good_fight"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "prayer_for_all", book: "1timothy", no: 4, kind: "other", type: "love", rarity: 4,
    zh: "為萬人懇求禱告", en: "Prayer for All People",
    tag: { zh: "他願意萬人得救，明白真道", en: "Who Desires All People to Be Saved" },
    role: { zh: "教會的第一件事（2:1-7）", en: "The church’s first priority (2:1–7)" },
    ch: [2],
    passages: ["2:1-7"],
    moves: [
      { zh: "為萬人，為君王", en: "For All, Including Kings", ref: "2:1-2",
        dzh: "我勸你，第一要為萬人懇求、禱告、代求、祝謝；為君王和一切在位的，也該如此",
        den: "I exhort therefore, first of all, that petitions, prayers, intercessions, and givings of thanks, be made for all men: for kings and all who are in high places;" },
      { zh: "一位中保", en: "One Mediator", ref: "2:5-6",
        dzh: "因為只有一位神，在神和人中間，只有一位中保，乃是降世為人的基督耶穌；他捨自己作萬人的贖價",
        den: "For there is one God, and one mediator between God and men, the man Christ Jesus, who gave himself as a ransom for all;" }
    ],
    traits: [
      { k: "strength", zh: "為了「可以敬虔、端正、平安無事地度日」（2:2）", en: "So that “we may lead a tranquil and quiet life in all godliness and reverence” (2:2)" },
      { k: "identity", zh: "保羅是「作外邦人的師傅」（2:7）", en: "Paul as “a teacher of the Gentiles in faith and truth” (2:7)" }
    ],
    lesson: {
      zh: "「第一」要做的是為人禱告，而且是為「萬人」，連「君王和一切在位的」也包括在內，在當時他們是不信的皇帝與官員。理由是神的心意：「他願意萬人得救，明白真道」（2:4）；而且只有一位神，一位中保，他「捨自己作萬人的贖價」（2:5-6）。教會的禱告，要有神那樣寬的眼界。",
      en: "“First of all” is prayer, for “all men,” including “kings and all who are in high places,” in that day unbelieving emperors and officials. The reason is God’s heart: “who desires all people to be saved and come to full knowledge of the truth” (2:4); and there is one God and one mediator, who “gave himself as a ransom for all” (2:5–6). The church’s prayer should have a vision as wide as God’s."
    },
    quote: { ref: "2:4",
      zh: "他願意萬人得救，明白真道",
      en: "who desires all people to be saved and come to full knowledge of the truth" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:7"],
    intro: {
      zh: "「我勸你，第一要為萬人懇求、禱告、代求、祝謝。」（2:1）四個詞（懇求、禱告、代求、祝謝）各有側重，合起來是禱告的全貌。2:5 的「一位中保」呼應 1:17 的「獨一的神」。2:6 的「贖價」與馬可福音 10:45 的用語相近。",
      en: "“I exhort therefore, first of all, that petitions, prayers, intercessions, and givings of thanks, be made for all men” (2:1). The four terms (petitions, prayers, intercessions, thanksgivings) each have their emphasis and together give the full picture of prayer. “One mediator” (2:5) echoes “God who alone” in 1:17. “Ransom” (2:6) is close to the wording of Mark 10:45."
    },
    tip: {
      zh: "2:4「願意萬人得救」中「萬人」的範圍，各傳統有不同解釋（如加爾文宗讀為「各類的人」，阿民念宗讀為「每一個人」）。",
      en: "How far “all people” (2:4) extends traditions explain differently (Calvinists often read “all kinds of people,” Arminians “every person”)."
    },
    related: ["chief_of_sinners", "women_in_worship", "overseers_and_servants", "mystery_of_godliness"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "women_in_worship", book: "1timothy", no: 5, kind: "other", type: "wisdom", rarity: 3,
    zh: "敬拜中的男人與女人", en: "Men and Women in Worship",
    tag: { zh: "女人要沉靜學道", en: "Let a Woman Learn in Quietness" },
    role: { zh: "新約最有爭論的段落之一（2:8-15）", en: "One of the most debated passages (2:8–15)" },
    ch: [2],
    passages: ["2:8-15"],
    moves: [
      { zh: "舉起聖潔的手禱告", en: "Lifting Up Holy Hands", ref: "2:8",
        dzh: "我願男人無忿怒，無爭論，舉起聖潔的手，隨處禱告；",
        den: "I desire therefore that the men in every place pray, lifting up holy hands without anger and doubting." },
      { zh: "女人要沉靜學道", en: "Let a Woman Learn", ref: "2:11",
        dzh: "女人要沉靜學道，一味地順服。",
        den: "Let a woman learn in quietness with full submission." }
    ],
    traits: [
      { k: "strength", zh: "女人也被要求「學道」（2:11），在當時是重要的肯定", en: "Women are told to “learn” (2:11), a significant affirmation then" },
      { k: "weakness", zh: "2:12 是整個新約最有爭論的經文之一", en: "2:12 is among the most debated verses in the whole New Testament" }
    ],
    lesson: {
      zh: "這段話對男人說（無忿怒、無爭論地禱告），也對女人說（以善行為妝飾，沉靜學道）。最困難的是 2:12-15：「我不許女人講道，也不許她轄管男人」，並引用亞當與夏娃。歷來有兩大類讀法：一是普遍的準則，一是針對以弗所當時處境（假教師與被欺騙的人，參 5:13；提後 3:6-7）的指示。這張卡呈現經文，說明讀法的分歧，不選邊。",
      en: "This passage speaks to men (pray without anger or doubting) and to women (adorn with good works, learn in quietness). The hardest part is 2:12–15: “I don’t permit a woman to teach, nor to exercise authority over a man,” appealing to Adam and Eve. There are two broad kinds of reading: a universal rule, or an instruction for the specific Ephesian situation (false teachers and the deceived; compare 5:13; 2 Tim 3:6–7). This card presents the text and describes the division of readings without choosing."
    },
    quote: { ref: "2:10",
      zh: "只要有善行，這才與自稱是敬神的女人相宜",
      en: "which becomes women professing godliness" },
    keyVerses: ["2:8", "2:9", "2:10", "2:11", "2:12", "2:13", "2:14", "2:15"],
    intro: {
      zh: "「我願男人無忿怒，無爭論，舉起聖潔的手，隨處禱告。」（2:8）2:9-10 論到女人的妝飾；2:11-12 說女人要沉靜學道，「我不許女人講道，也不許她轄管男人」；2:13-14 提到亞當與夏娃；2:15 說女人「必在生產上得救」。這些話對今天教會如何落實，是當代最大的爭論之一。",
      en: "“I desire therefore that the men in every place pray, lifting up holy hands without anger and doubting” (2:8). 2:9–10 speaks of women’s adornment; 2:11–12 says a woman should learn in quietness, “I don’t permit a woman to teach, nor to exercise authority over a man”; 2:13–14 mentions Adam and Eve; 2:15 says she “will be saved through her childbearing.” How these words are applied in churches today is among the largest contemporary debates."
    },
    tip: {
      zh: "2:12「我不許女人講道，也不許她轄管男人」，是普遍的準則，還是針對以弗所處境，各傳統有不同看法；「轄管」（authentein）在新約只出現這一次，意思也有不同讀法；2:15「在生產上得救」有多種解釋（平安度過生產、藉著彌賽亞的降生、在家庭的職分中得救等）。這張卡不選邊。",
      en: "Whether 2:12 is a universal rule or addressed to the Ephesian situation traditions see differently; “exercise authority” (authentein) occurs only here in the New Testament and is read in different ways; “saved through childbearing” (2:15) has many explanations (safe delivery, through the Messiah’s birth, saved in the domestic calling, and others). This card does not pick."
    },
    related: ["prayer_for_all", "overseers_and_servants", "family_in_the_church", "mystery_of_godliness"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "overseers_and_servants", book: "1timothy", no: 6, kind: "other", type: "wisdom", rarity: 4,
    zh: "監督與執事", en: "Overseers and Servants",
    tag: { zh: "人若想要得監督的職分，就是羨慕善工", en: "If a Man Seeks the Office of an Overseer, He Desires a Good Work" },
    role: { zh: "領袖的資格（3:1-13）", en: "Qualifications for leaders (3:1–13)" },
    ch: [3],
    passages: ["3:1-13"],
    moves: [
      { zh: "羨慕善工", en: "Desiring a Good Work", ref: "3:1",
        dzh: "「人若想要得監督的職分，就是羨慕善工。」這話是可信的。",
        den: "This is a faithful saying: if a man seeks the office of an overseer, he desires a good work." },
      { zh: "好好管理自己的家", en: "Ruling His Own House Well", ref: "3:4-5",
        dzh: "好好管理自己的家，使兒女凡事端莊順服。人若不知道管理自己的家，焉能照管神的教會呢？",
        den: "One who rules his own house well… (if a man doesn’t know how to rule his own house, how will he take care of the assembly of God?)" }
    ],
    traits: [
      { k: "strength", zh: "要「在教外有好名聲」（3:7）", en: "Must “have good testimony from those who are outside” (3:7)" },
      { k: "weakness", zh: "「初入教的不可作監督，恐怕他自高自大」（3:6）", en: "“Not a new convert, lest being puffed up…” (3:6)" }
    ],
    lesson: {
      zh: "名單上的資格，多數是品格，而不是才幹：無可指責、有節制、端正、樂意接待遠人、不因酒滋事、不貪財、溫和、善於教導（3:2-3）；也包括家庭（3:4-5）、信主的年日（3:6）和外面的名聲（3:7）。執事也是一樣：端莊、不一口兩舌、存清潔的良心、先受試驗（3:8-10）。",
      en: "Most qualifications on the list are character, not skill: without reproach, temperate, sensible, modest, hospitable, not a drinker or violent or greedy, gentle, able to teach (3:2–3); also household (3:4–5), length of faith (3:6) and reputation outside (3:7). Servants likewise: reverent, not double-tongued, holding the faith with a pure conscience, tested first (3:8–10)."
    },
    quote: { ref: "3:2",
      zh: "作監督的，必須無可指責",
      en: "The overseer therefore must be without reproach" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6", "3:7", "3:8", "3:10", "3:12", "3:13"],
    intro: {
      zh: "「人若想要得監督的職分，就是羨慕善工。」這話是可信的。（3:1）3:2「只作一個婦人的丈夫」，意思有不同讀法。3:11 的「女執事（原文是女人）」指執事的妻子，還是女執事（如羅馬書 16:1 的非比），各傳統有不同看法。「監督」「長老」「執事」是否為不同職分，在這封信中也有不同讀法（參 5:17）。",
      en: "“This is a faithful saying: if a man seeks the office of an overseer, he desires a good work” (3:1). “The husband of one wife” (3:2) is read in different ways. “Their wives” (3:11, literally “women”) as servants’ wives or women servants (such as Phoebe in Romans 16:1) traditions see differently. Whether “overseer,” “elder” and “servant” are distinct offices is also read differently in this letter (compare 5:17)."
    },
    tip: {
      zh: "3:2「只作一個婦人的丈夫」有不同讀法（不可多妻、不可再婚，或夫妻專一）；3:11 的「女執事」是女執事或執事的妻子，各傳統有不同看法；「監督」與「長老」是否同一職分，也有不同讀法。",
      en: "“Husband of one wife” (3:2) as no polygamy, no remarriage or marital faithfulness is read differently; “women” (3:11) as women servants or servants’ wives traditions see differently; whether “overseer” and “elder” are the same office is also read differently."
    },
    related: ["women_in_worship", "mystery_of_godliness", "family_in_the_church", "paul_to_timothy"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "mystery_of_godliness", book: "1timothy", no: 7, kind: "other", type: "heaven", rarity: 4,
    zh: "敬虔的奧祕", en: "The Mystery of Godliness",
    tag: { zh: "永生神的教會，真理的柱石和根基", en: "The Pillar and Ground of the Truth" },
    role: { zh: "神家中的行事（3:14-16）", en: "Conduct in God’s house (3:14–16)" },
    ch: [3],
    passages: ["3:14-16"],
    moves: [
      { zh: "真理的柱石和根基", en: "Pillar and Ground of the Truth", ref: "3:15",
        dzh: "這家就是永生神的教會，真理的柱石和根基。",
        den: "Which is the assembly of the living God, the pillar and ground of the truth." },
      { zh: "神在肉身顯現", en: "God Was Revealed in the Flesh", ref: "3:16",
        dzh: "大哉，敬虔的奧祕，無人不以為然！就是神在肉身顯現，被聖靈稱義，被天使看見，被傳於外邦，被世人信服，被接在榮耀裡。",
        den: "God was revealed in the flesh, justified in the spirit, seen by angels, preached among the nations, believed on in the world, and received up in glory." }
    ],
    traits: [
      { k: "strength", zh: "教會是「真理的柱石和根基」（3:15）", en: "The church is “the pillar and ground of the truth” (3:15)" },
      { k: "identity", zh: "3:16 常被視為早期教會的詩歌", en: "3:16 is often seen as an early church hymn" }
    ],
    lesson: {
      zh: "保羅寫這些事，為要讓提摩太「知道在神的家中當怎樣行」（3:15）。他稱教會為「永生神的教會，真理的柱石和根基」。然後以一首簡短的詩歌，把「敬虔的奧祕」說盡：神在肉身顯現，被聖靈稱義，被天使看見，被傳於外邦，被世人信服，被接在榮耀裡。行為的標準，在於這位基督。",
      en: "Paul writes these things so Timothy may know “how men ought to behave themselves in God’s house” (3:15). He calls the church “the assembly of the living God, the pillar and ground of the truth.” Then a short hymn sums up “the mystery of godliness”: God revealed in the flesh, justified in the spirit, seen by angels, preached among the nations, believed on in the world, received up in glory. The standard for conduct is this Christ."
    },
    quote: { ref: "3:16",
      zh: "神在肉身顯現，被聖靈稱義",
      en: "God was revealed in the flesh, justified in the spirit" },
    keyVerses: ["3:14", "3:15", "3:16"],
    intro: {
      zh: "「我指望快到你那裡去，所以先將這些事寫給你。倘若我耽延日久，你也可以知道在神的家中當怎樣行。」（3:14-15）3:16 的六句詩，常被讀為兩節各三行。「神在肉身顯現」在古抄本中有不同的寫法：有的是「神」（theos），有的是「那一位」（hos）或「他」，和合本採「神」。",
      en: "“These things I write to you, hoping to come to you shortly; but if I wait long, that you may know how men ought to behave themselves in God’s house” (3:14–15). The six lines of 3:16 are often read as two stanzas of three. “God was revealed in the flesh” has different readings in ancient manuscripts: “God” (theos), “who” (hos) or “he,” and the 和合本 follows “God.”"
    },
    tip: {
      zh: "3:16「神在肉身顯現」，古抄本有「神」「那一位」「他」的不同寫法（theos / hos / ho），和合本採「神」；詩的六行結構，也有不同的分段讀法。",
      en: "“God was revealed in the flesh” (3:16) has different manuscript readings (theos / hos / ho), the 和合本 following “God”; the six-line structure is also divided differently."
    },
    related: ["overseers_and_servants", "command_is_love", "prayer_for_all", "paul_to_timothy"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "created_good", book: "1timothy", no: 8, kind: "other", type: "harvest", rarity: 3,
    zh: "神所造的物都是好的", en: "Everything God Created Is Good",
    tag: { zh: "若感謝著領受，就沒有一樣可棄的", en: "Nothing Is to Be Rejected, If Received with Thanksgiving" },
    role: { zh: "後來的時候（4:1-5）", en: "In later times (4:1–5)" },
    ch: [4],
    passages: ["4:1-5"],
    moves: [
      { zh: "禁止嫁娶，禁戒食物", en: "Forbidding Marriage and Foods", ref: "4:3",
        dzh: "他們禁止嫁娶，又禁戒食物，就是神所造、叫那信而明白真道的人感謝著領受的。",
        den: "Forbidding marriage and commanding to abstain from foods which God created to be received with thanksgiving by those who believe and know the truth." },
      { zh: "凡神所造的都是好的", en: "Every Creature of God Is Good", ref: "4:4",
        dzh: "凡神所造的物都是好的，若感謝著領受，就沒有一樣可棄的，",
        den: "For every creature of God is good, and nothing is to be rejected, if it is received with thanksgiving." }
    ],
    traits: [
      { k: "strength", zh: "「都因神的道和人的祈求成為聖潔了」（4:5）", en: "“It is sanctified through the word of God and prayer” (4:5)" },
      { k: "weakness", zh: "「良心如同被熱鐵烙慣了一般」（4:2）", en: "“Branded in their own conscience as with a hot iron” (4:2)" }
    ],
    lesson: {
      zh: "聖靈「明說」，後來的時候有人離棄真道，聽從誘人的道理（4:1）。他們的記號之一是禁止嫁娶和禁戒食物。保羅的回答是創造的神學：凡神所造的物都是好的，若感謝著領受，就沒有一樣可棄的，並且被神的道和禱告成為聖潔（4:4-5）。把婚姻和食物當作不潔，等於是看輕創造者。",
      en: "The Spirit “says expressly” that in later times some will fall away, following seducing teachings (4:1). One mark is forbidding marriage and abstaining from foods. Paul’s answer is a theology of creation: everything God created is good, nothing is to be rejected if received with thanks, and it is sanctified by God’s word and prayer (4:4–5). To treat marriage and food as unclean is to despise the Creator."
    },
    quote: { ref: "4:4",
      zh: "凡神所造的物都是好的，若感謝著領受，就沒有一樣可棄的",
      en: "every creature of God is good, and nothing is to be rejected, if it is received with thanksgiving" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:5"],
    intro: {
      zh: "「聖靈明說，在後來的時候，必有人離棄真道，聽從那引誘人的邪靈和鬼魔的道理。」（4:1）「後來的時候」指甚麼時候，「鬼魔的道理」具體指甚麼，經文沒有說明，可能是已在以弗所出現的某種禁慾主義教導。4:3 的「禁戒食物」，和合本附注「或譯：叫人戒葷」。",
      en: "“But the Spirit says expressly that in later times some will fall away from the faith, paying attention to seducing spirits and doctrines of demons” (4:1). What “later times” and “doctrines of demons” mean the text does not say, perhaps an ascetic teaching already present in Ephesus. “Abstain from foods” (4:3) the 和合本 margin renders “abstain from meat.”"
    },
    tip: {
      zh: "「後來的時候」與「鬼魔的道理」指甚麼，經文沒有說明；這段並不否定守齋或獨身（保羅在林前 7 章也稱獨身為恩賜），反對的是把它們當作強制的、屬靈高低的標準。",
      en: "What “later times” and “doctrines of demons” mean the text does not say; this does not reject fasting or celibacy (Paul calls singleness a gift in 1 Corinthians 7), but opposes making them compulsory measures of spirituality."
    },
    related: ["example_to_believers", "command_is_love", "godliness_with_contentment", "family_in_the_church"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "example_to_believers", book: "1timothy", no: 9, kind: "person", type: "power", rarity: 5,
    zh: "不可叫人小看你年輕", en: "Let No One Despise Your Youth",
    tag: { zh: "在敬虔上操練自己", en: "Exercise Yourself Toward Godliness" },
    role: { zh: "提摩太的榜樣與恩賜（4:6-16）", en: "Timothy’s example and gift (4:6–16)" },
    ch: [1, 4, 6],
    names: ["提摩太"], enNames: ["Timothy"],
    moves: [
      { zh: "作信徒的榜樣", en: "An Example to Believers", ref: "4:12",
        dzh: "不可叫人小看你年輕，總要在言語、行為、愛心、信心、清潔上，都作信徒的榜樣。",
        den: "Let no man despise your youth; but be an example to those who believe, in word, in your way of life, in love, in spirit, in faith, and in purity." },
      { zh: "在敬虔上操練自己", en: "Exercise Yourself Toward Godliness", ref: "4:7",
        dzh: "只是要棄絕那世俗的言語和老婦荒渺的話，在敬虔上操練自己。",
        den: "But refuse profane and old wives’ fables. Exercise yourself toward godliness." }
    ],
    traits: [
      { k: "strength", zh: "「不要輕忽所得的恩賜」（4:14）", en: "“Don’t neglect the gift that is in you” (4:14)" },
      { k: "weakness", zh: "年輕，可能被人小看（4:12）", en: "Young, and may be despised (4:12)" }
    ],
    lesson: {
      zh: "提摩太年輕，保羅沒有叫他想辦法讓人敬重他的年紀，而是叫他在五件事上作榜樣：言語、行為、愛心、信心、清潔（4:12）。他要殷勤宣讀、勸勉、教導（4:13），不輕忽恩賜（4:14），在敬虔上操練：「操練身體，益處還少；惟獨敬虔，凡事都有益處」（4:8）。最後：「你要謹慎自己和自己的教訓」（4:16）：生命與教導，兩者並重。",
      en: "Timothy is young, and Paul does not tell him to demand respect for his age but to be an example in five things: word, way of life, love, spirit (faith), purity (4:12). He is to be diligent in reading, exhortation and teaching (4:13), not neglect his gift (4:14), and train in godliness: “bodily exercise has some value, but godliness has value in all things” (4:8). Finally “pay attention to yourself, and to your teaching” (4:16): life and teaching together."
    },
    quote: { ref: "4:12",
      zh: "總要在言語、行為、愛心、信心、清潔上，都作信徒的榜樣",
      en: "be an example to those who believe, in word, in your way of life, in love, in spirit, in faith, and in purity" },
    keyVerses: ["4:6", "4:7", "4:8", "4:10", "4:12", "4:13", "4:14", "4:15", "4:16"],
    intro: {
      zh: "「你若將這些事提醒弟兄們，便是基督耶穌的好執事。」（4:6）4:10 說他們「勞苦努力」，因為指望在乎「永生的神；他是萬人的救主，更是信徒的救主」。4:13「宣讀」是指在聚會中公開讀經。4:14「藉著預言、在眾長老按手的時候賜給你」，與提摩太後書 1:6 的「我按手」如何對上，有不同看法。",
      en: "“If you instruct the brothers of these things, you will be a good servant of Christ Jesus” (4:6). 4:10 says they “labor and suffer reproach” because their trust is in “the living God, who is the Savior of all men, especially of those who believe.” “Reading” (4:13) is the public reading of Scripture in the assembly. How 4:14, “with the laying on of the hands of the elders,” fits 2 Timothy 1:6, “through the laying on of my hands,” is read differently."
    },
    tip: {
      zh: "4:14「眾長老按手」與提摩太後書 1:6 的「我按手」如何對得上，有不同看法；4:16「能救自己，又能救聽你的人」，是說救恩的持守與傳遞，各傳統有不同強調。",
      en: "How “the elders’ laying on of hands” (4:14) fits “my hands” in 2 Timothy 1:6 is read differently; “save both yourself and those who hear you” (4:16) traditions emphasize differently as perseverance and transmission of salvation."
    },
    related: ["paul_to_timothy", "created_good", "fight_the_good_fight", "family_in_the_church"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "family_in_the_church", book: "1timothy", no: 10, kind: "other", type: "love", rarity: 4,
    zh: "教會如同一家人", en: "The Church as a Family",
    tag: { zh: "勸他如同父親，勸少年人如同弟兄", en: "Exhort Him as a Father, the Younger as Brothers" },
    role: { zh: "老年人、寡婦、長老（第 5 章）", en: "The old, widows, elders (ch 5)" },
    ch: [5],
    passages: ["5:1-25"],
    moves: [
      { zh: "如同父親、弟兄、母親、姊妹", en: "As Father, Brothers, Mothers, Sisters", ref: "5:1-2",
        dzh: "不可嚴責老年人，只要勸他如同父親；勸少年人如同弟兄；勸老年婦女如同母親；勸少年婦女如同姊妹；總要清清潔潔的。",
        den: "Don’t rebuke an older man, but exhort him as a father; the younger men as brothers; the elder women as mothers; the younger as sisters, in all purity." },
      { zh: "要看顧自己家裡的人", en: "Provide for His Own Household", ref: "5:8",
        dzh: "人若不看顧親屬，就是背了真道，比不信的人還不好，不看顧自己家裡的人，更是如此。",
        den: "But if anyone doesn’t provide for his own, and especially his own household, he has denied the faith, and is worse than an unbeliever." }
    ],
    traits: [
      { k: "strength", zh: "控告長老，「非有兩三個見證就不要收」（5:19）", en: "An accusation against an elder only “at the word of two or three witnesses” (5:19)" },
      { k: "weakness", zh: "年輕寡婦的規定，反映當時的處境（5:11-15）", en: "The rules about younger widows reflect their particular situation (5:11–15)" }
    ],
    lesson: {
      zh: "第 5 章的圖像是「家」：對老年人，要像對父親，不嚴責；對少年人像兄弟，對婦女像母親與姊妹，「總要清清潔潔的」（5:1-2）。寡婦中真無倚靠的要被尊敬和供給，但家人先負起責任（5:4、8、16）；長老中善於管理的，「當以為配受加倍的敬奉」，勞苦傳道的更當如此，因為「工人得工價是應當的」（5:17-18）。對犯罪的，不可偏心；按手不可急促（5:21-22）。",
      en: "The picture of chapter 5 is “family”: treat an older man as a father, don’t rebuke him; younger men as brothers; women as mothers and sisters, “in all purity” (5:1–2). Widows truly alone are to be honored and supported, but family first takes responsibility (5:4, 8, 16); elders who rule well are “worthy of double honor,” especially those laboring in the word, because “the laborer is worthy of his wages” (5:17–18). No partiality toward those who sin; lay hands hastily on no one (5:21–22)."
    },
    quote: { ref: "5:17",
      zh: "那善於管理教會的長老，當以為配受加倍的敬奉",
      en: "Let the elders who rule well be counted worthy of double honor" },
    keyVerses: ["5:1", "5:2", "5:3", "5:4", "5:8", "5:16", "5:17", "5:18", "5:19", "5:21", "5:22", "5:23"],
    intro: {
      zh: "「不可嚴責老年人，只要勸他如同父親。」（5:1）5:3-16 論到寡婦：真為寡婦的、有兒孫的、年輕的。5:17-18 引用申命記 25:4（牛在場上踹穀）與路加福音 10:7（工人得工價）。5:23 對提摩太說：「再不要照常喝水，可以稍微用點酒。」這是一個對他健康的個人建議。",
      en: "“Don’t rebuke an older man, but exhort him as a father” (5:1). 5:3–16 deals with widows: those truly alone, those with descendants, the young. 5:17–18 quotes Deuteronomy 25:4 (the ox treading grain) and Luke 10:7 (the laborer’s wages). 5:23 says to Timothy, “Be no longer a drinker of water only, but use a little wine for your stomach’s sake,” a personal health suggestion."
    },
    tip: {
      zh: "5:9-16 的「寡婦」名冊，是領救濟的名單，還是一種有職事的團體，學者有不同看法；5:17「加倍的敬奉」是加倍的尊敬還是加倍的酬勞，也有不同讀法；5:23 的「稍微用點酒」是對提摩太健康的個人建議。",
      en: "Whether the widows’ list (5:9–16) was a roll for relief or a group with a ministry scholars see differently; “double honor” (5:17) as double respect or double pay is also read differently; “a little wine” (5:23) is a personal health suggestion to Timothy."
    },
    related: ["overseers_and_servants", "example_to_believers", "women_in_worship", "godliness_with_contentment"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "godliness_with_contentment", book: "1timothy", no: 11, kind: "other", type: "harvest", rarity: 5,
    zh: "敬虔加上知足的心便是大利", en: "Godliness with Contentment",
    tag: { zh: "貪財是萬惡之根", en: "The Love of Money Is a Root of All Kinds of Evil" },
    role: { zh: "真假教師的分別（6:1-10）", en: "True and false teachers (6:1–10)" },
    ch: [6],
    passages: ["6:1-10"],
    moves: [
      { zh: "敬虔加上知足", en: "Godliness with Contentment", ref: "6:6-8",
        dzh: "然而，敬虔加上知足的心便是大利了；因為我們沒有帶甚麼到世上來，也不能帶甚麼去。只要有衣有食，就當知足。",
        den: "But godliness with contentment is great gain. We brought nothing into the world… But having food and clothing, we will be content with that." },
      { zh: "貪財是萬惡之根", en: "A Root of All Kinds of Evil", ref: "6:10",
        dzh: "貪財是萬惡之根。有人貪戀錢財，就被引誘離了真道，用許多愁苦把自己刺透了。",
        den: "For the love of money is a root of all kinds of evil. Some have been led astray from the faith in their greed, and have pierced themselves through with many sorrows." }
    ],
    traits: [
      { k: "strength", zh: "「我們沒有帶甚麼到世上來，也不能帶甚麼去」（6:7）", en: "“We brought nothing into the world, and we certainly can’t carry anything out” (6:7)" },
      { k: "weakness", zh: "有人「以敬虔為得利的門路」（6:5）", en: "Some “suppose that godliness is a means of gain” (6:5)" }
    ],
    lesson: {
      zh: "保羅對比兩種人：假教師「以敬虔為得利的門路」（6:5），和真正的敬虔加上知足的人。真的富足是：有衣有食，就當知足（6:8）。想要發財的人，落在試探、網羅和許多有害的私慾裡（6:9）。「貪財是萬惡之根」：是貪愛錢財，不是錢本身；而且說的是「一條根」（a root），不是「唯一的根」。",
      en: "Paul contrasts two kinds: false teachers who “suppose that godliness is a means of gain” (6:5), and those with true godliness and contentment. Real wealth: with food and clothing, be content (6:8). Those determined to be rich fall into temptation, a snare and harmful lusts (6:9). “The love of money is a root of all kinds of evil”: it is the love of money, not money itself, and “a root,” not “the only root.”"
    },
    quote: { ref: "6:10",
      zh: "貪財是萬惡之根",
      en: "the love of money is a root of all kinds of evil" },
    keyVerses: ["6:1", "6:3", "6:4", "6:5", "6:6", "6:7", "6:8", "6:9", "6:10"],
    intro: {
      zh: "「凡在軛下作僕人的，當以自己主人配受十分的恭敬，免得神的名和道理被人褻瀆。」（6:1）接著是對異教者的描寫（6:3-5）：自高自大、專好爭辯、生出嫉妒紛爭。6:6 的「知足」是希臘哲學也常用的詞，保羅把它放進對上帝的敬虔之中。6:10 說有人貪戀錢財，就「用許多愁苦把自己刺透了」。",
      en: "“Let as many as are bondservants under the yoke count their own masters worthy of all honor, that the name of God and the doctrine not be blasphemed” (6:1). Then a description of the false teacher (6:3–5): conceited, obsessed with arguments, producing envy and strife. “Contentment” (6:6) is a word common in Greek philosophy, which Paul places within godliness toward God. 6:10 says some “have pierced themselves through with many sorrows.”"
    },
    tip: {
      zh: "6:10 是「貪財是萬惡之根」（一條根），不是「錢是萬惡之根」；6:1-2 的「在軛下作僕人的」是奴隸（參以弗所書 6:5-9 的說明），這些話對奴隸制度本身沒有直接評論，後世的讀法是需要誠實面對的歷史。",
      en: "6:10 is “the love of money is a root of all kinds of evil,” not “money is the root”; “bondservants under the yoke” (6:1–2) are slaves (see the note on Ephesians 6:5–9), the text making no direct comment on slavery itself, and later readings are a history to face honestly."
    },
    related: ["rich_in_good_works", "fight_the_good_fight", "family_in_the_church", "created_good"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "fight_the_good_fight", book: "1timothy", no: 12, kind: "person", type: "power", rarity: 5,
    zh: "屬神的人，要打那美好的仗", en: "Man of God, Fight the Good Fight",
    tag: { zh: "持定永生", en: "Take Hold of Eternal Life" },
    role: { zh: "給提摩太的託付（6:11-16）", en: "The charge to Timothy (6:11–16)" },
    ch: [1, 6],
    names: ["提摩太"], enNames: ["Timothy"],
    moves: [
      { zh: "逃避這些事，追求公義", en: "Flee These Things, Pursue Righteousness", ref: "6:11",
        dzh: "但你這屬神的人要逃避這些事，追求公義、敬虔、信心、愛心、忍耐、溫柔。",
        den: "But you, man of God, flee these things, and follow after righteousness, godliness, faith, love, perseverance, and gentleness." },
      { zh: "打那美好的仗", en: "Fight the Good Fight", ref: "6:12",
        dzh: "你要為真道打那美好的仗，持定永生。你為此被召，也在許多見證人面前，已經作了那美好的見證。",
        den: "Fight the good fight of faith. Take hold of the eternal life to which you were called, and you confessed the good confession in the sight of many witnesses." }
    ],
    traits: [
      { k: "strength", zh: "「已經作了那美好的見證」（6:12）", en: "“Confessed the good confession in the sight of many witnesses” (6:12)" },
      { k: "identity", zh: "「屬神的人」（6:11）", en: "“Man of God” (6:11)" }
    ],
    lesson: {
      zh: "「屬神的人」是舊約對摩西、先知的稱呼。保羅對提摩太的託付有三個動作：逃避（貪財與爭辯，6:4-10）、追求（公義、敬虔、信心、愛心、忍耐、溫柔，6:11）、爭戰（為真道打那美好的仗，持定永生，6:12）。他要守這命令，直到主顯現（6:14）。結尾是對那位「萬王之王、萬主之主」的頌讚（6:15-16）。",
      en: "“Man of God” is an Old Testament title for Moses and the prophets. Paul’s charge to Timothy has three actions: flee (love of money and quarrels, 6:4–10), pursue (righteousness, godliness, faith, love, perseverance, gentleness, 6:11), and fight (the good fight of faith, taking hold of eternal life, 6:12). He is to keep the commandment until the Lord’s appearing (6:14). It ends with praise to “the King of kings, and Lord of lords” (6:15–16)."
    },
    quote: { ref: "6:12",
      zh: "你要為真道打那美好的仗，持定永生",
      en: "Fight the good fight of faith. Take hold of the eternal life to which you were called" },
    keyVerses: ["6:11", "6:12", "6:13", "6:14", "6:15", "6:16"],
    intro: {
      zh: "「但你這屬神的人要逃避這些事，追求公義、敬虔、信心、愛心、忍耐、溫柔。」（6:11）6:12 的「在許多見證人面前」作了美好的見證，指提摩太的受洗、按立，或一般的信仰告白，經文沒有說明。6:13 提到「向本丟．彼拉多作過那美好見證的基督耶穌」，呼應早期信經中提到彼拉多的傳統。6:16 說神「住在人不能靠近的光裡」。",
      en: "“But you, man of God, flee these things, and follow after righteousness, godliness, faith, love, perseverance, and gentleness” (6:11). What “in the sight of many witnesses” in 6:12 refers to (Timothy’s baptism, ordination or a general confession) the text does not say. 6:13’s “Christ Jesus, who before Pontius Pilate testified the good confession” echoes the early creeds’ mention of Pilate. 6:16 says God dwells “in unapproachable light.”"
    },
    tip: {
      zh: "6:12「在許多見證人面前作了美好的見證」指提摩太的受洗、按立，或一般的信仰告白，經文沒有說明；6:13 提到彼拉多，與早期信經的用法相呼應。",
      en: "“Before many witnesses” (6:12) as Timothy’s baptism, ordination or a general confession the text does not say; the mention of Pilate in 6:13 echoes the early creeds."
    },
    related: ["paul_to_timothy", "example_to_believers", "godliness_with_contentment", "rich_in_good_works"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "rich_in_good_works", book: "1timothy", no: 13, kind: "other", type: "harvest", rarity: 3,
    zh: "囑咐富足的人", en: "A Charge to the Rich",
    tag: { zh: "在好事上富足，甘心施捨", en: "Rich in Good Works, Ready to Share" },
    role: { zh: "信末的囑咐（6:17-19）", en: "A final charge (6:17–19)" },
    ch: [6],
    passages: ["6:17-19"],
    moves: [
      { zh: "倚靠那厚賜百物的神", en: "Trust in the Living God", ref: "6:17",
        dzh: "你要囑咐那些今世富足的人，不要自高，也不要倚靠無定的錢財；只要倚靠那厚賜百物給我們享受的神。",
        den: "Charge the rich not to be haughty, nor to set their hope on uncertain riches, but on the living God, who richly provides us with everything to enjoy;" },
      { zh: "在好事上富足", en: "Rich in Good Works", ref: "6:18",
        dzh: "又要囑咐他們行善，在好事上富足，甘心施捨，樂意供給人，",
        den: "That they do good, that they be rich in good works, that they be ready to distribute, willing to share;" }
    ],
    traits: [
      { k: "strength", zh: "「為自己積成美好的根基，預備將來」（6:19）", en: "“Laying up in store for themselves a good foundation against the time to come” (6:19)" },
      { k: "weakness", zh: "不要「倚靠無定的錢財」（6:17）", en: "Not to “set their hope on the uncertainty of riches” (6:17)" }
    ],
    lesson: {
      zh: "這封信論金錢的話，不只是警告，也有一段對富足的人的囑咐：不要自高，不要倚靠無定的錢財，只要倚靠那「厚賜百物給我們享受的神」（6:17）。神賜百物是給人享受的；富足的出路是「行善，在好事上富足，甘心施捨」（6:18）。這樣是為自己「積成美好的根基」，持定那真正的生命（6:19）。",
      en: "The letter’s words on money are not only warnings but include a charge to the rich: do not be haughty, do not set hope on uncertain riches, but on “the living God, who richly provides us with everything to enjoy” (6:17). God gives all things for enjoyment; the way for the rich is to “do good, be rich in good works, be ready to distribute, willing to share” (6:18). This lays up “a good foundation,” to take hold of the life that is truly life (6:19)."
    },
    quote: { ref: "6:18",
      zh: "要囑咐他們行善，在好事上富足，甘心施捨，樂意供給",
      en: "that they be rich in good works, that they be ready to distribute, willing to share" },
    keyVerses: ["6:17", "6:18", "6:19", "6:20", "6:21"],
    intro: {
      zh: "「你要囑咐那些今世富足的人，不要自高，也不要倚靠無定的錢財。」（6:17）這裡承認教會裡有富人，也沒有要他們放棄一切，而是要他們把財富用在行善上。6:20 是全信的最後勸勉：「保守所託付你的」，躲避「似是而非的學問」（原文 gnosis，知識）。",
      en: "“Charge those who are rich in this present world that they not be haughty, nor have their hope set on the uncertainty of riches” (6:17). It acknowledges the rich in the church and does not tell them to give up everything, but to use wealth for doing good. 6:20 is the last exhortation of the letter: “guard that which is committed to you,” avoiding “what is falsely called knowledge” (Greek gnosis)."
    },
    tip: {
      zh: "6:20「似是而非的學問」原文是 gnosis（知識），常被聯想到後來的靈智主義，但這封信寫作時是否已是那種體系，學者有不同看法。",
      en: "“What is falsely called knowledge” (6:20) is gnosis, often linked to later Gnosticism, though whether it was already such a system when the letter was written scholars see differently."
    },
    related: ["godliness_with_contentment", "fight_the_good_fight", "paul_to_timothy", "family_in_the_church"]
  }

);
