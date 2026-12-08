// 聖經人物卡 · 提多書 (Titus) — book info + cards.
// Verse text comes from data/titus.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/titus.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Gal 2:3; 2 Cor 7-8; 1 Tim 3; Rom 13; Eph 5-6; Col 3; Acts 18-19; Eph 6:21) appear in prose only.
// Flagged rather than decided: authorship of the Pastoral Letters and Paul's time in Crete, elders and overseers (1:5-7),
// the Cretan saying (1:12), the household teaching and slavery (2:1-10), "our great God and Savior" (2:13), "the washing of
// regeneration" (3:5), "good works" as trade or deeds (3:8, 14), and "reject" a factious man (3:10).

window.BOOKS.push({
  id: "titus",
  zh: "提多書", en: "Titus", abbr: { zh: "多", en: "Titus" },
  order: 56, section: { zh: "書信", en: "Epistles" },
  chapters: 3,
  fan: ["grace_has_appeared", "kindness_of_god_appeared", "paul_to_titus"],
  summary: {
    zh: "提多書是保羅寫給同工提多的短信。提多被留在克里特，要「將那沒有辦完的事都辦整齊了，又……在各城設立長老」（1:5）。信中說了長老的資格（1:6-9），對付那些不服約束、為利傳錯誤教訓的人（1:10-16），教導不同年齡、身份的人如何以生活「尊榮我們救主神的道」（2:1-10）。兩處是全信的高峰：「神救眾人的恩典已經顯明出來」（2:11-14），和「神我們救主的恩慈和他向人所施的慈愛顯明的時候，他便救了我們」（3:4-7）。全信反覆強調：信心與善行不可分（3:8）。",
    en: "Titus is a short letter from Paul to his co-worker Titus, left in Crete to “set in order the things that were lacking, and appoint elders in every city” (1:5). It lists the qualifications for elders (1:6–9), deals with unruly men teaching error for gain (1:10–16), and teaches people of different ages and positions to “adorn the doctrine of God our Savior” by their lives (2:1–10). Two passages are its peaks: “the grace of God has appeared, bringing salvation to all men” (2:11–14), and “when the kindness of God our Savior and his love toward mankind appeared, he saved us” (3:4–7). The letter repeatedly insists that faith and good works belong together (3:8)."
  },
  outline: [
    { zh: "提多在克里特；長老的資格；不服約束的人", en: "Titus in Crete; qualifications of elders; the unruly" },
    { zh: "合乎純正道理的教導；神救眾人的恩典已經顯明", en: "Teaching that fits sound doctrine; the grace of God has appeared" },
    { zh: "順服與溫柔；神的恩慈顯明，救了我們；專心行善；問安", en: "Subjection and gentleness; God’s kindness appeared and saved us; devotion to good works; greetings" }
  ],
  notes: {
    zh: "小提示：提多書與提摩太前、後書合稱「教牧書信」。傳統認為是保羅所寫；許多學者因詞彙、文體而質疑。這裡按經文自稱的作者呈現（1:1）。保羅到過克里特並留下提多（1:5），這件事與使徒行傳不容易對上（使徒行傳 27 章的船只經過克里特），所以需要設想保羅在使徒行傳之後仍有旅行。提多也出現在加拉太書 2:3 和哥林多後書 7-8 章。",
    en: "Good to know: Titus belongs with 1–2 Timothy as the Pastoral Letters. Tradition holds Paul wrote them; many scholars question this because of vocabulary and style. This follows the author the text names (1:1). Paul’s visit to Crete leaving Titus (1:5) does not fit easily into Acts (the ship of Acts 27 only passes Crete), so it requires travels after Acts. Titus also appears in Galatians 2:3 and 2 Corinthians 7–8."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "paul_to_titus", book: "titus", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "寫信給提多的保羅", en: "Paul Writing to Titus",
    tag: { zh: "那無謊言的神在萬古之先所應許的永生", en: "Eternal Life Promised by a God Who Cannot Lie" },
    role: { zh: "神的僕人，耶穌基督的使徒", en: "A servant of God and apostle of Jesus Christ" },
    ch: [1, 3],
    passages: ["1:1-4", "3:15"],
    moves: [
      { zh: "憑著選民的信心", en: "According to the Faith of God’s Chosen", ref: "1:1",
        dzh: "神的僕人，耶穌基督的使徒保羅，憑著神選民的信心與敬虔真理的知識，",
        den: "Paul, a servant of God, and an apostle of Jesus Christ, according to the faith of God’s chosen ones, and the knowledge of the truth which is according to godliness," },
      { zh: "那無謊言的神", en: "God, Who Can’t Lie", ref: "1:2",
        dzh: "盼望那無謊言的神在萬古之先所應許的永生，",
        den: "In hope of eternal life, which God, who can’t lie, promised before time began;" }
    ],
    traits: [
      { k: "strength", zh: "用「救主」稱神與基督六次（1:3、4；2:10、13；3:4、6）", en: "Calls God and Christ “Savior” six times (1:3, 4; 2:10, 13; 3:4, 6)" },
      { k: "identity", zh: "「神的僕人」與「使徒」並列（1:1）", en: "“Servant of God” and “apostle” together (1:1)" }
    ],
    lesson: {
      zh: "這封信的開頭很長，把使徒的職分放在一個大的框架裡：神的選民的信心，與「合乎敬虔的真理」的知識，都指向一個盼望：永生，是那無謊言的神在萬古之先所應許的（1:1-2）。然後說到時候到了，這道藉著傳揚顯明出來，交託給保羅。整封信的實務（長老、教導、善行）都是從這個盼望出發。",
      en: "The long opening puts the apostle’s office in a large frame: the faith of God’s chosen and knowledge of the truth “according to godliness” point to one hope: eternal life, promised before time began by the God who cannot lie (1:1–2). Then, in due time, the word was revealed through the message entrusted to Paul. All the letter’s practical matters (elders, teaching, good works) start from this hope."
    },
    quote: { ref: "1:2",
      zh: "那無謊言的神在萬古之先所應許的永生",
      en: "eternal life, which God, who can’t lie, promised before time began" },
    keyVerses: ["1:1", "1:2", "1:3", "1:4", "2:13", "3:4", "3:15"],
    intro: {
      zh: "「神的僕人，耶穌基督的使徒保羅，憑著神選民的信心與敬虔真理的知識，盼望那無謊言的神在萬古之先所應許的永生。」（1:1-2）「救主」一詞在這封短信裡出現六次，有時指神，有時指基督（1:3、4；2:10、13；3:4、6）。保羅到過克里特並留下提多（1:5），這件事與使徒行傳不容易對上。教牧書信的作者，學者有不同看法。",
      en: "“Paul, a servant of God, and an apostle of Jesus Christ, according to the faith of God’s chosen ones, and the knowledge of the truth which is according to godliness, in hope of eternal life, which God, who can’t lie, promised before time began” (1:1–2). “Savior” appears six times in this short letter, sometimes of God, sometimes of Christ (1:3, 4; 2:10, 13; 3:4, 6). Paul’s visit to Crete leaving Titus (1:5) does not fit easily into Acts. The authorship of the Pastoral Letters scholars see differently."
    },
    tip: {
      zh: "教牧書信的作者是否保羅，學者有不同看法；保羅何時到克里特，經文沒有說明，與使徒行傳的行程不容易對上。",
      en: "Whether Paul wrote the Pastoral Letters scholars see differently; when Paul visited Crete the text does not say, and it does not fit easily with Acts."
    },
    related: ["titus_in_crete", "grace_has_appeared", "kindness_of_god_appeared", "devoted_to_good_works"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "titus_in_crete", book: "titus", no: 2, kind: "person", type: "power", rarity: 4,
    zh: "提多", en: "Titus",
    tag: { zh: "我留你在克里特，是要你將那沒有辦完的事都辦整齊了", en: "I Left You in Crete to Set in Order What Was Lacking" },
    role: { zh: "保羅信任的同工（1:4-5）", en: "A co-worker Paul trusted (1:4–5)" },
    ch: [1, 3],
    names: ["提多"], enNames: ["Titus"],
    moves: [
      { zh: "我真兒子", en: "My True Child", ref: "1:4",
        dzh: "現在寫信給提多，就是照著我們共信之道作我真兒子的。",
        den: "To Titus, my true child according to a common faith: Grace, mercy, and peace from God the Father and the Lord Jesus Christ our Savior." },
      { zh: "到尼哥坡里來見我", en: "Come to Me at Nicopolis", ref: "3:12",
        dzh: "我打發亞提馬或是推基古到你那裡去的時候，你要趕緊往尼哥坡里去見我，因為我已經定意在那裡過冬。",
        den: "When I send Artemas to you, or Tychicus, be diligent to come to me to Nicopolis, for I have determined to winter there." }
    ],
    traits: [
      { k: "strength", zh: "被託付「將那沒有辦完的事都辦整齊了」（1:5）", en: "Entrusted to “set in order the things that were lacking” (1:5)" },
      { k: "weakness", zh: "克里特的環境複雜：假教師與本地的惡名（1:10-13）", en: "A difficult setting in Crete: false teachers and a bad local reputation (1:10–13)" }
    ],
    lesson: {
      zh: "提多是一位希臘人同工（參加拉太書 2:3，保羅沒有勉強他受割禮），也曾為保羅處理哥林多教會的難題，帶去眼淚的信，並帶回好消息（參哥林多後書 7-8 章）。這次保羅把他留在克里特，要他把教會整頓好，設立長老，並對付假教師。保羅對他的信任很高，也在信的最後請他到尼哥坡里來見他（3:12）。",
      en: "Titus was a Greek co-worker (compare Galatians 2:3, where Paul did not compel him to be circumcised), who also handled difficulties with the Corinthian church for Paul, carrying the tearful letter and bringing back good news (compare 2 Corinthians 7–8). This time Paul left him in Crete to put the church in order, appoint elders and deal with false teachers. Paul trusts him deeply and at the end asks him to come to Nicopolis (3:12)."
    },
    quote: { ref: "1:5",
      zh: "我從前留你在克里特，是要你將那沒有辦完的事都辦整齊了",
      en: "I left you in Crete for this reason, that you would set in order the things that were lacking" },
    keyVerses: ["1:4", "1:5", "2:15", "3:12", "3:15"],
    intro: {
      zh: "「我從前留你在克里特，是要你將那沒有辦完的事都辦整齊了，又照我所吩咐你的，在各城設立長老。」（1:5）2:15 說「不可叫人輕看你」，與對提摩太的話相似（提前 4:12）。「尼哥坡里」（3:12）是名叫這個名字的幾個城之一，確切是哪一個不確定。",
      en: "“I left you in Crete for this reason, that you would set in order the things that were lacking, and appoint elders in every city, as I directed you” (1:5). 2:15, “Let no man despise you,” is like what is said to Timothy (1 Timothy 4:12). “Nicopolis” (3:12) is one of several cities of that name, and which one is uncertain."
    },
    tip: {
      zh: "提多在克里特的事工，與使徒行傳的行程如何對上，經文沒有說明；「尼哥坡里」是幾個同名城市之一，確切是哪一個不確定。",
      en: "How Titus’s work in Crete fits the itinerary of Acts the text does not say; “Nicopolis” is one of several cities of that name, and which is uncertain."
    },
    related: ["paul_to_titus", "elders_for_every_city", "unruly_teachers_of_crete", "friends_on_the_road"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "elders_for_every_city", book: "titus", no: 3, kind: "other", type: "wisdom", rarity: 3,
    zh: "在各城設立長老", en: "Elders in Every City",
    tag: { zh: "監督既是神的管家，必須無可指責", en: "The Overseer, as God’s Steward, Must Be Blameless" },
    role: { zh: "領袖的資格（1:5-9）", en: "Qualifications for leaders (1:5–9)" },
    ch: [1],
    passages: ["1:5-9"],
    moves: [
      { zh: "在各城設立長老", en: "Appoint Elders", ref: "1:5",
        dzh: "又照我所吩咐你的，在各城設立長老。",
        den: "And appoint elders in every city, as I directed you;" },
      { zh: "神的管家", en: "God’s Steward", ref: "1:7",
        dzh: "監督既是神的管家，必須無可指責，不任性，不暴躁，不因酒滋事，不打人，不貪無義之財；",
        den: "For the overseer must be blameless, as God’s steward; not self-pleasing, not easily angered, not given to wine, not violent, not greedy for dishonest gain;" }
    ],
    traits: [
      { k: "strength", zh: "「樂意接待遠人，好善，莊重，公平，聖潔自持」（1:8）", en: "“Given to hospitality, a lover of good, sober minded, fair, holy, self-controlled” (1:8)" },
      { k: "weakness", zh: "兒女「放蕩不服約束」，會使人不能被設立（1:6）", en: "Children “of loose or unruly behavior” would disqualify (1:6)" }
    ],
    lesson: {
      zh: "名單上的資格，和提摩太前書 3 章相似，多半是品格：無可指責、不任性、不暴躁、不因酒滋事、不貪財，反而是樂意接待、好善、公平、自持。唯一的「技能」是對教導的忠誠：「堅守所教真實的道理，就能將純正的教訓勸化人，又能把爭辯的人駁倒了」（1:9）。「神的管家」說明這是受託，不是地位。",
      en: "The qualifications resemble 1 Timothy 3 and are mostly character: blameless, not self-pleasing, not easily angered, not given to wine, not greedy; rather hospitable, a lover of good, fair, self-controlled. The one “skill” is fidelity to teaching: “holding to the faithful word… able to exhort in the sound doctrine, and to convict those who contradict” (1:9). “God’s steward” says this is a trust, not a rank."
    },
    quote: { ref: "1:9",
      zh: "就能將純正的教訓勸化人，又能把爭辯的人駁倒了",
      en: "that he may be able to exhort in the sound doctrine, and to convict those who contradict him" },
    keyVerses: ["1:5", "1:6", "1:7", "1:8", "1:9"],
    intro: {
      zh: "「若有無可指責的人，只作一個婦人的丈夫，兒女也是信主的，沒有人告他們是放蕩不服約束的，就可以設立。」（1:6）1:5 說「長老」，1:7 說「監督」，似乎指同一個職分（1:7 用「因為」連接）。「兒女也是信主的」，原文「忠信」，可指信主，也可指品行忠實，有不同讀法。",
      en: "“If anyone is blameless, the husband of one wife, having children who believe, who are not accused of loose or unruly behavior” (1:6). 1:5 says “elders,” 1:7 says “overseer,” apparently the same office (1:7 is joined by “for”). “Children who believe,” the Greek “faithful,” can mean believers or trustworthy in conduct, read differently."
    },
    tip: {
      zh: "「長老」（1:5）與「監督」（1:7）在這裡似乎指同一個職分，也有學者讀為不同的職分；「兒女也是信主的」指已信主，或品行忠實，有不同讀法；「只作一個婦人的丈夫」見提摩太前書 3:2 的說明。",
      en: "“Elder” (1:5) and “overseer” (1:7) seem to be the same office here, though some read them as different; “children who believe” as believing or faithful in conduct is read differently; “husband of one wife” see the note at 1 Timothy 3:2."
    },
    related: ["titus_in_crete", "unruly_teachers_of_crete", "teaching_that_adorns", "paul_to_titus"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "unruly_teachers_of_crete", book: "titus", no: 4, kind: "other", type: "scheme", rarity: 3,
    zh: "不服約束的人", en: "The Unruly",
    tag: { zh: "他們說是認識神，行事卻和他相背", en: "They Profess to Know God, but by Their Deeds They Deny Him" },
    role: { zh: "克里特的假教師（1:10-16）", en: "False teachers in Crete (1:10–16)" },
    ch: [1],
    passages: ["1:10-16"],
    moves: [
      { zh: "口總要堵住", en: "Their Mouths Must Be Stopped", ref: "1:10-11",
        dzh: "因為有許多人不服約束，說虛空話欺哄人；那奉割禮的更是這樣。這些人的口總要堵住。",
        den: "For there are also many unruly men, vain talkers and deceivers, especially those of the circumcision, whose mouths must be stopped;" },
      { zh: "行事和神相背", en: "Deeds That Deny Him", ref: "1:16",
        dzh: "他們說是認識神，行事卻和他相背；本是可憎惡的，是悖逆的，在各樣善事上是可廢棄的。",
        den: "They profess that they know God, but by their deeds they deny him, being abominable, disobedient, and unfit for any good work." }
    ],
    traits: [
      { k: "strength", zh: "「在潔淨的人，凡物都潔淨」（1:15）", en: "“To the pure, all things are pure” (1:15)" },
      { k: "weakness", zh: "他們「因貪不義之財，……敗壞人的全家」（1:11）", en: "They “overthrow whole houses… for dishonest gain’s sake” (1:11)" }
    ],
    lesson: {
      zh: "問題不是意見不同，而是不服約束、說虛空話欺哄人，又為利而教導（1:10-11）。他們的記號是說是認識神，行事卻與他相背（1:16）。提多要「嚴嚴地責備」，目的是使他們「在真道上純全無疵」（1:13）。保羅引用一句克里特人自己的話（1:12），這是對一種人的描寫，不是讓人貶低一個民族的理由。",
      en: "The problem is not differing opinions but being unruly, deceiving with empty talk, and teaching for gain (1:10–11). Their mark: they profess to know God but by their deeds deny him (1:16). Titus is to “reprove them sharply,” the aim being that they “may be sound in the faith” (1:13). Paul quotes a saying from the Cretans themselves (1:12), a description of a type, not grounds for belittling a people."
    },
    quote: { ref: "1:16",
      zh: "他們說是認識神，行事卻和他相背",
      en: "They profess that they know God, but by their deeds they deny him" },
    keyVerses: ["1:10", "1:11", "1:12", "1:13", "1:14", "1:15", "1:16"],
    intro: {
      zh: "「有克里特人中的一個本地先知說：『克里特人常說謊話，乃是惡獸，又饞又懶。』」（1:12）這句話一般認為出自克里特詩人（傳統上認為是埃庇米尼得斯）。保羅說「這個見證是真的」。1:10「那奉割禮的」與 1:14「猶太人荒渺的言語」指誰，經文沒有說明。",
      en: "“One of them, a prophet of their own, said, ‘Cretans are always liars, evil beasts, and idle gluttons’” (1:12). This is generally thought to come from a Cretan poet (traditionally Epimenides). Paul says “This testimony is true.” Who “those of the circumcision” (1:10) and “Jewish fables” (1:14) are the text does not say."
    },
    tip: {
      zh: "1:12 引用的是克里特詩人的話，是對一個民族的刻板說法；保羅說「這個見證是真的」，是針對那一類人，並不是可以用來貶低任何民族的依據；「那奉割禮的」「猶太人荒渺的言語」指誰，經文沒有說明。",
      en: "1:12 quotes a Cretan poet, a stereotype of a people; Paul’s “this testimony is true” is aimed at that type of person and is not grounds for belittling any people; who “those of the circumcision” and “Jewish fables” refer to the text does not say."
    },
    related: ["elders_for_every_city", "titus_in_crete", "devoted_to_good_works", "teaching_that_adorns"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "teaching_that_adorns", book: "titus", no: 5, kind: "other", type: "love", rarity: 3,
    zh: "合乎純正道理的教導", en: "Teaching That Adorns the Doctrine",
    tag: { zh: "以致凡事尊榮我們救主神的道", en: "That They May Adorn the Doctrine of God Our Savior" },
    role: { zh: "各種人的生活（2:1-10）", en: "Life for every kind of person (2:1–10)" },
    ch: [2],
    passages: ["2:1-10"],
    moves: [
      { zh: "合乎純正的道理", en: "What Fits Sound Doctrine", ref: "2:1",
        dzh: "但你所講的總要合乎那純正的道理。",
        den: "But say the things which fit sound doctrine," },
      { zh: "顯出善行的榜樣", en: "An Example of Good Works", ref: "2:7-8",
        dzh: "你自己凡事要顯出善行的榜樣；在教訓上要正直、端莊，言語純全，無可指責",
        den: "In all things showing yourself an example of good works; in your teaching showing integrity, seriousness, and soundness of speech that can’t be condemned;" }
    ],
    traits: [
      { k: "strength", zh: "目的是叫反對的人「自覺羞愧」，沒有可說的壞話（2:8）", en: "The aim is that the opponent “may be ashamed, having no evil thing to say” (2:8)" },
      { k: "identity", zh: "老年人、老年婦人、少年婦人、少年人、僕人，都有具體的勸勉", en: "Specific counsel for older men, older women, younger women, younger men and servants" }
    ],
    lesson: {
      zh: "純正的道理不只是講得對，也要活得出來。保羅要提多對每一種人說不同的話：老年人要有節制、端莊；老年婦人用善道教訓人，指教少年婦人；少年人要謹守；僕人要誠實忠誠。理由很實際：「免得神的道理被毀謗」（2:5），並使人「凡事尊榮我們救主神的道」（2:10）。生活本身就是教訓的裝飾。",
      en: "Sound doctrine is not only said correctly but lived. Paul has Titus speak differently to each kind of person: older men temperate and sensible; older women teaching what is good and training the young women; younger men sober; servants honest and faithful. The reason is practical: “that God’s word may not be blasphemed” (2:5), and that they “adorn the doctrine of God our Savior in all things” (2:10). Life itself is the doctrine’s ornament."
    },
    quote: { ref: "2:10",
      zh: "以致凡事尊榮我們救主",
      en: "adorn the doctrine of God, our Savior, in all things" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:7", "2:8", "2:9", "2:10"],
    intro: {
      zh: "「但你所講的總要合乎那純正的道理。」（2:1）2:2-10 依次對老年人、老年婦人、少年婦人、少年人、提多自己、僕人說話。2:5 的「料理家務」和 2:5、9-10 的「順服」，與以弗所書 5–6 章、歌羅西書 3 章同屬「家庭倫理」，也同樣需要放在當時的處境中理解。「僕人」原文是奴隸。",
      en: "“But say the things which fit sound doctrine” (2:1). 2:2–10 speaks in turn to older men, older women, younger women, younger men, Titus himself, and servants. “Workers at home” and “subjection” in 2:5 and 2:9–10 belong with the household teaching of Ephesians 5–6 and Colossians 3, and need likewise to be understood in their setting. “Servants” is the Greek for slaves."
    },
    tip: {
      zh: "2:3-5 對婦人與 2:9-10 對僕人的話，與以弗所書 5–6 章、歌羅西書 3 章同屬家庭倫理，需要放在當時的處境中理解；「僕人」原文是奴隸，這些話對奴隸制度本身沒有直接評論，後世的讀法是需要誠實面對的歷史。",
      en: "The words to women (2:3–5) and servants (2:9–10) belong with the household teaching of Ephesians 5–6 and Colossians 3 and need their setting; “servants” is the Greek for slaves, and the text makes no direct comment on slavery itself, with later readings a history to face honestly."
    },
    related: ["elders_for_every_city", "grace_has_appeared", "unruly_teachers_of_crete", "devoted_to_good_works"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "grace_has_appeared", book: "titus", no: 6, kind: "other", type: "heaven", rarity: 5,
    zh: "神救眾人的恩典已經顯明出來", en: "The Grace of God Has Appeared",
    tag: { zh: "等候所盼望的福", en: "Looking for the Blessed Hope" },
    role: { zh: "恩典的教訓（2:11-15）", en: "The teaching of grace (2:11–15)" },
    ch: [2],
    passages: ["2:11-15"],
    moves: [
      { zh: "恩典已經顯明", en: "Grace Has Appeared", ref: "2:11-12",
        dzh: "因為神救眾人的恩典已經顯明出來，教訓我們除去不敬虔的心和世俗的情慾，在今世自守、公義、敬虔度日，",
        den: "The grace of God has appeared, bringing salvation to all men, instructing us to deny ungodliness and worldly lusts and live soberly, righteously and godly now;" },
      { zh: "他為我們捨了自己", en: "He Gave Himself for Us", ref: "2:14",
        dzh: "他為我們捨了自己，要贖我們脫離一切罪惡，又潔淨我們，特作自己的子民，熱心為善。",
        den: "Who gave himself for us, that he might redeem us from all iniquity, and purify for himself a people for his own possession, zealous for good works." }
    ],
    traits: [
      { k: "strength", zh: "「等候所盼望的福」（2:13）", en: "“Looking for the blessed hope” (2:13)" },
      { k: "identity", zh: "「至大的神和我們救主耶穌基督」（2:13）", en: "“Our great God and Savior, Jesus Christ” (2:13)" }
    ],
    lesson: {
      zh: "「恩典」在這裡不只是赦免，也是教師：它「教訓我們」除去不敬虔和世俗的情慾，在今世自守、公義、敬虔度日（2:11-12）。生活的方向是向前看：「等候所盼望的福」，就是基督榮耀的顯現（2:13）。這一切的根據是十字架：「他為我們捨了自己，要贖我們脫離一切罪惡，又潔淨我們，特作自己的子民，熱心為善」（2:14）。",
      en: "Here grace is not only pardon but a teacher: it “instructs us” to deny ungodliness and worldly lusts and live soberly, righteously and godly in this age (2:11–12). The direction of life is forward: “looking for the blessed hope,” the appearing of Christ’s glory (2:13). The ground of all this is the cross: “who gave himself for us, that he might redeem us from all iniquity, and purify for himself a people for his own possession, zealous for good works” (2:14)."
    },
    quote: { ref: "2:14",
      zh: "他為我們捨了自己，要贖我們脫離一切罪惡，又潔淨我們，特作自己的子民",
      en: "who gave himself for us, that he might redeem us from all iniquity, and purify for himself a people for his own possession" },
    keyVerses: ["2:11", "2:12", "2:13", "2:14", "2:15"],
    intro: {
      zh: "「因為神救眾人的恩典已經顯明出來。」（2:11）「顯明」（epiphany）一詞，也用於基督的再來（2:13）。2:13 的「至大的神和我們救主耶穌基督」可讀為一位（耶穌基督是至大的神和救主），或兩位，和合本附注「或譯：神─我們救主」；多數學者讀為指一位。這節常被引用為基督神性的經文。",
      en: "“For the grace of God has appeared, bringing salvation to all men” (2:11). “Appeared” (epiphany) is also used for Christ’s coming again (2:13). “Our great God and Savior, Jesus Christ” (2:13) can be read as one person (Jesus Christ is the great God and Savior) or two, and the 和合本 margin gives “God, our Savior”; most scholars read it as one. The verse is often cited for Christ’s deity."
    },
    tip: {
      zh: "2:13「至大的神和我們救主耶穌基督」可讀為一位或兩位（和合本附注），多數學者讀為指一位；2:11「眾人」的範圍，見提摩太前書 2:4 的說明。",
      en: "“Our great God and Savior Jesus Christ” (2:13) can be read as one person or two (the 和合本 margin), most scholars taking it as one; the extent of “all men” (2:11) see the note at 1 Timothy 2:4."
    },
    related: ["teaching_that_adorns", "kindness_of_god_appeared", "paul_to_titus", "devoted_to_good_works"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "kindness_of_god_appeared", book: "titus", no: 7, kind: "other", type: "faith", rarity: 5,
    zh: "神的恩慈顯明，他便救了我們", en: "When the Kindness of God Appeared",
    tag: { zh: "並不是因我們自己所行的義，乃是照他的憐憫", en: "Not by Works of Righteousness, but According to His Mercy" },
    role: { zh: "從前與如今（3:1-8）", en: "Once and now (3:1–8)" },
    ch: [3],
    passages: ["3:1-8"],
    moves: [
      { zh: "照他的憐憫", en: "According to His Mercy", ref: "3:5",
        dzh: "他便救了我們；並不是因我們自己所行的義，乃是照他的憐憫，藉著重生的洗和聖靈的更新。",
        den: "Not by works of righteousness which we did ourselves, but according to his mercy, he saved us through the washing of regeneration and renewing by the Holy Spirit," },
      { zh: "向眾人大顯溫柔", en: "Showing Gentleness to All", ref: "3:2",
        dzh: "不要毀謗，不要爭競，總要和平，向眾人大顯溫柔。",
        den: "To speak evil of no one, not to be contentious, to be gentle, showing all humility toward all men." }
    ],
    traits: [
      { k: "strength", zh: "「因他的恩得稱為義，……成為後嗣」（3:7）", en: "“Justified by his grace… made heirs” (3:7)" },
      { k: "weakness", zh: "我們從前也是「無知、悖逆、受迷惑」（3:3）", en: "We were once “foolish, disobedient, deceived” (3:3)" }
    ],
    lesson: {
      zh: "提多要提醒他們順服掌權的、預備行善、不毀謗、大顯溫柔（3:1-2）。理由不是教訓，而是記憶：「我們從前也是無知、悖逆、受迷惑」（3:3）。然後是轉折：「但到了神我們救主的恩慈和他向人所施的慈愛顯明的時候，他便救了我們」（3:4-5）——不是因為行為，乃是照他的憐憫，藉著重生的洗和聖靈的更新；聖靈是「厚厚澆灌」的（3:6）。結果是得稱為義，成為後嗣（3:7）。",
      en: "Titus is to remind them to submit to rulers, be ready for good, speak evil of none, show gentleness (3:1–2). The reason is not instruction but memory: “we were also once foolish, disobedient, deceived” (3:3). Then the turn: “But when the kindness of God our Savior and his love toward mankind appeared, he saved us” (3:4–5) — not by works but according to his mercy, through the washing of regeneration and renewing by the Holy Spirit, whom he “poured out on us richly” (3:6). The result: justified, made heirs (3:7)."
    },
    quote: { ref: "3:5",
      zh: "並不是因我們自己所行的義，乃是照他的憐憫",
      en: "not by works of righteousness which we did ourselves, but according to his mercy, he saved us" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6", "3:7", "3:8"],
    intro: {
      zh: "「你要提醒眾人，叫他們順服作官的、掌權的，遵他的命，預備行各樣的善事。」（3:1）3:3-7 常被視為早期教會的詩歌或信條，3:8 的「這話是可信的」可以視為它的結尾。3:5 的「重生的洗」指水禮、聖靈的重生，或兩者，各傳統有不同理解。3:1 與羅馬書 13:1-7 相近。",
      en: "“Remind them to be in subjection to rulers and to authorities, to be obedient, to be ready for every good work” (3:1). 3:3–7 is often seen as an early hymn or creed, with “This saying is faithful” (3:8) as its end. “The washing of regeneration” (3:5) as water baptism, the Spirit’s rebirth or both traditions understand differently. 3:1 is close to Romans 13:1–7."
    },
    tip: {
      zh: "3:5「重生的洗」指水禮、聖靈的重生，或兩者，各傳統有不同理解；3:3-7 常被視為早期教會的詩歌或信條；3:1「順服作官的」與羅馬書 13:1-7 相近。",
      en: "“The washing of regeneration” (3:5) as water baptism, the Spirit’s rebirth or both traditions understand differently; 3:3–7 is often seen as an early hymn or creed; 3:1 is close to Romans 13:1–7."
    },
    related: ["grace_has_appeared", "devoted_to_good_works", "paul_to_titus", "teaching_that_adorns"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "devoted_to_good_works", book: "titus", no: 8, kind: "other", type: "harvest", rarity: 3,
    zh: "留心做正經事業", en: "Devoted to Good Works",
    tag: { zh: "我們的人要學習行善，預備所需用的", en: "Let Our People Learn to Maintain Good Works" },
    role: { zh: "信與行並重（3:8-11、14）", en: "Faith and works together (3:8–11, 14)" },
    ch: [3],
    passages: ["3:8-11", "3:14"],
    moves: [
      { zh: "留心做正經事業", en: "Careful to Maintain Good Works", ref: "3:8",
        dzh: "使那些已信神的人留心做正經事業。這都是美事，並且與人有益。",
        den: "So that those who have believed God may be careful to maintain good works. These things are good and profitable to men;" },
      { zh: "警戒過一兩次", en: "After a First and Second Warning", ref: "3:10",
        dzh: "分門結黨的人，警戒過一兩次，就要棄絕他。",
        den: "Avoid a factious man after a first and second warning," }
    ],
    traits: [
      { k: "strength", zh: "「免得不結果子」（3:14）", en: "“That they may not be unfruitful” (3:14)" },
      { k: "weakness", zh: "「無知的辯論和家譜的空談」是虛妄無益的（3:9）", en: "“Foolish questionings, genealogies, strife” are unprofitable and vain (3:9)" }
    ],
    lesson: {
      zh: "信的最後一課，與開頭相呼應：相信的人要「留心做正經事業」（3:8），「學習正經事業，預備所需用的，免得不結果子」（3:14）。同樣重要的是避免無益的爭辯（3:9）：對分門結黨的人，警戒過一兩次，就要棄絕他（3:10）。信與行不是兩件事：信神的人，用善行把信顯出來。",
      en: "The letter’s last lesson echoes its beginning: those who believe should “be careful to maintain good works” (3:8), and “learn to maintain good works for necessary uses, that they may not be unfruitful” (3:14). Equally important is avoiding useless quarrels (3:9): a factious man, after a first and second warning, is to be avoided (3:10). Faith and works are not two things: those who believe God show it by good works."
    },
    quote: { ref: "3:8",
      zh: "使那些已信神的人留心做正經事業",
      en: "those who have believed God may be careful to maintain good works" },
    keyVerses: ["3:8", "3:9", "3:10", "3:11", "3:14"],
    intro: {
      zh: "「這話是可信的。我也願你把這些事切切實實地講明，使那些已信神的人留心做正經事業。」（3:8）「正經事業」，和合本附注「或譯：行善」，原文可指善行，也可指正當的職業，兩種讀法都有。3:10「棄絕」分門結黨的人，指逐出教會，或只是不與之往來，各傳統做法不同。",
      en: "“This saying is faithful, and concerning these things I desire that you affirm confidently, so that those who have believed God may be careful to maintain good works” (3:8). “Good works” (the 和合本 note: “or to do good”) can mean good deeds or honest occupations, both read. “Avoid” (3:10) a factious man as excommunication or simply not associating is practiced differently across traditions."
    },
    tip: {
      zh: "「正經事業」（3:8、14）可譯為「行善」（和合本附注），也可譯為「正當的職業」，兩種讀法都有；3:10「棄絕」分門結黨的人，指逐出教會，或只是不與之往來，各傳統做法不同。",
      en: "“Good works” (3:8, 14) can be “doing good” (the 和合本 margin) or “honest occupations,” both read; “avoid” a factious man (3:10) as excommunication or merely not associating is practiced differently."
    },
    related: ["kindness_of_god_appeared", "unruly_teachers_of_crete", "friends_on_the_road", "grace_has_appeared"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "friends_on_the_road", book: "titus", no: 9, kind: "person", type: "love", rarity: 3,
    zh: "在路上的同伴", en: "Friends on the Road",
    tag: { zh: "叫他們沒有缺乏", en: "That Nothing May Be Lacking for Them" },
    role: { zh: "同工與問安（3:12-15）", en: "Co-workers and greetings (3:12–15)" },
    ch: [3],
    names: ["亞提馬", "推基古", "西納", "亞波羅"], enNames: ["Artemas", "Tychicus", "Zenas", "Apollos"],
    moves: [
      { zh: "給西納和亞波羅送行", en: "Send Zenas and Apollos", ref: "3:13",
        dzh: "你要趕緊給律師西納和亞波羅送行，叫他們沒有缺乏。",
        den: "Send Zenas, the lawyer, and Apollos on their journey speedily, that nothing may be lacking for them." },
      { zh: "同我在一處的人都問你安", en: "All Who Are with Me Greet You", ref: "3:15",
        dzh: "同我在一處的人都問你安。請代問那些因有信心愛我們的人安。願恩惠常與你們眾人同在！",
        den: "All who are with me greet you. Greet those who love us in faith. Grace be with you all." }
    ],
    traits: [
      { k: "strength", zh: "要使旅行的同工「沒有缺乏」（3:13）：接待是事工的一部分", en: "Traveling workers are to lack nothing (3:13): hospitality is part of the work" },
      { k: "identity", zh: "亞波羅也見於使徒行傳 18–19 章與哥林多前書；推基古見以弗所書 6:21", en: "Apollos also in Acts 18–19 and 1 Corinthians; Tychicus in Ephesians 6:21" }
    ],
    lesson: {
      zh: "信的結尾是一些旅行的安排：派亞提馬或推基古來，提多就往尼哥坡里去見保羅；西納和亞波羅正要上路，提多要「趕緊給他們送行，叫他們沒有缺乏」（3:12-13）。早期教會的傳揚，是靠這樣一個互相供給的網絡：有人走，有人接待，有人預備路費。最後的話是：「請代問那些因有信心愛我們的人安。」",
      en: "The letter ends with travel arrangements: when Artemas or Tychicus is sent, Titus is to come to Paul at Nicopolis; Zenas and Apollos are about to set out, and Titus is to “send them on speedily, that nothing may be lacking for them” (3:12–13). The early church’s mission ran on such a network of mutual provision: some travel, some host, some prepare supplies. The last words: “Greet those who love us in faith.”"
    },
    quote: { ref: "3:13",
      zh: "你要趕緊給律師西納和亞波羅送行，叫他們沒有缺乏",
      en: "Send Zenas, the lawyer, and Apollos on their journey speedily, that nothing may be lacking for them" },
    keyVerses: ["3:12", "3:13", "3:14", "3:15"],
    intro: {
      zh: "「我打發亞提馬或是推基古到你那裡去的時候，你要趕緊往尼哥坡里去見我。」（3:12）「律師西納」是精通猶太律法的人，還是羅馬法律的專家，經文沒有說明。亞波羅是亞歷山大的猶太人，口才好（徒 18:24）。亞提馬只在這裡出現。",
      en: "“When I send Artemas to you, or Tychicus, be diligent to come to me to Nicopolis” (3:12). Whether “Zenas the lawyer” was an expert in Jewish law or Roman law the text does not say. Apollos was a Jew from Alexandria, eloquent (Acts 18:24). Artemas appears only here."
    },
    tip: {
      zh: "「律師西納」是精通猶太律法的人，還是羅馬法律的專家，經文沒有說明；「亞提馬」只在這裡出現；這次旅行的路線與保羅在使徒行傳之後的處境，經文沒有交代。",
      en: "Whether “Zenas the lawyer” was an expert in Jewish or Roman law the text does not say; “Artemas” appears only here; the route of this journey and Paul’s situation after Acts are not given."
    },
    related: ["titus_in_crete", "devoted_to_good_works", "paul_to_titus", "kindness_of_god_appeared"]
  }

);
