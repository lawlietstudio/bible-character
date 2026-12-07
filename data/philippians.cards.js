// 聖經人物卡 · 腓立比書 (Philippians) — book info + cards.
// Verse text comes from data/philippians.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/philippians.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Acts 16; 1 Cor 15; 2 Cor 5; Gal 2:16; Isa 45:23) appear in prose only.
// Flagged rather than decided: where Paul was imprisoned, whether the letter is one letter or several (the shift at 3:1-2),
// the order of 1:16-17 (differs between 和合本 and WEB), "I desire to depart" (1:23), the Christ hymn (2:6-11),
// "work out your salvation" (2:12-13), the "dogs" and "false circumcision" (3:2), "faith in Christ" vs "the faithfulness
// of Christ" (3:9), "perfect" in 3:12 and 3:15, the "true partner" (4:3), and the promise of 4:19.

window.BOOKS.push({
  id: "philippians",
  zh: "腓立比書", en: "Philippians", abbr: { zh: "腓", en: "Phil" },
  order: 50, section: { zh: "書信", en: "Epistles" },
  chapters: 4,
  fan: ["christ_emptied_himself", "rejoice_always", "press_on_to_the_goal"],
  summary: {
    zh: "腓立比書是保羅在捆鎖之中寫給腓立比教會的信，是他的書信中最溫暖、也最常說「喜樂」的一封。腓立比教會曾差以巴弗提帶著餽送去看他（2:25；4:18），保羅藉這封信感謝他們（4:10-18），也報告自己的景況：捆鎖反而叫福音興旺（1:12-14），「我活著就是基督，我死了就有益處」（1:21）。信的中心是基督「虛己」的詩歌（2:5-11），作為教會謙卑合一的榜樣；然後是以認識基督為至寶（3:7-11）、向著標竿直跑（3:12-14），以及「應當一無掛慮」（4:6）和知足的祕訣（4:11-13）。",
    en: "Philippians is Paul’s letter from chains to the church at Philippi, the warmest of his letters and the one that most often says “rejoice.” The Philippians had sent Epaphroditus with a gift (2:25; 4:18), and Paul thanks them (4:10–18) and reports on himself: his chains have turned out to the progress of the gospel (1:12–14), “to me to live is Christ, and to die is gain” (1:21). At its center is the hymn of Christ emptying himself (2:5–11), set as the model for humility and unity; then counting everything loss for knowing Christ (3:7–11), pressing on toward the goal (3:12–14), and “in nothing be anxious” (4:6) with the secret of contentment (4:11–13)."
  },
  outline: [
    { zh: "感謝與代求；捆鎖叫福音興旺；活著就是基督；行事與福音相稱", en: "Thanks and prayer; chains advance the gospel; to live is Christ; a life worthy of the gospel" },
    { zh: "基督耶穌的心；虛己與升為至高；做成得救的工夫；提摩太與以巴弗提", en: "The mind of Christ; self-emptying and exaltation; working out salvation; Timothy and Epaphroditus" },
    { zh: "以認識基督為至寶；向著標竿直跑；天上的國民", en: "Knowing Christ as the greatest gain; pressing toward the goal; citizens of heaven" },
    { zh: "友阿爹與循都基；常常喜樂，一無掛慮；知足的祕訣；問安", en: "Euodia and Syntyche; rejoice always, be anxious for nothing; the secret of contentment; greetings" }
  ],
  notes: {
    zh: "小提示：保羅寫這信時被囚在哪裡，經文沒有明說：「御營全軍」（1:13）和「該撒家裡的人」（4:22）多半讀為羅馬，也有人主張以弗所或凱撒利亞。信是否原為一封，或由幾封合成（特別是 3:1-2 語氣的轉變），也有不同看法。腓立比是羅馬的殖民城市，這與信中「作公民」的用語（1:27；3:20）有關，是常見的觀察。",
    en: "Good to know: where Paul was imprisoned the text does not say: “the palace guard” (1:13) and “Caesar’s household” (4:22) are mostly read as Rome, but Ephesus or Caesarea have been proposed. Whether it was one letter or several joined (especially the shift of tone at 3:1–2) is also debated. Philippi was a Roman colony, and its “citizen” language (1:27; 3:20) is often linked to that."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "paul_to_philippi", book: "philippians", no: 1, kind: "person", type: "love", rarity: 6,
    zh: "從捆鎖中寫信的保羅", en: "Paul Writing from Chains",
    tag: { zh: "一封感謝與喜樂的信", en: "A Letter of Thanks and Joy" },
    role: { zh: "腓立比教會的創立者", en: "Founder of the Philippian church" },
    ch: [1, 4],
    passages: ["1:1-8", "4:21-23"],
    moves: [
      { zh: "歡歡喜喜地祈求", en: "Praying with Joy", ref: "1:3-4",
        dzh: "我每逢想念你們，就感謝我的神；每逢為你們眾人祈求的時候，常是歡歡喜喜地祈求。",
        den: "I thank my God whenever I remember you, always in every request of mine on behalf of you all, making my requests with joy," },
      { zh: "必成全這工", en: "He Will Complete It", ref: "1:6",
        dzh: "我深信那在你們心裡動了善工的，必成全這工，直到耶穌基督的日子。",
        den: "Being confident of this very thing, that he who began a good work in you will complete it until the day of Jesus Christ." }
    ],
    traits: [
      { k: "strength", zh: "在捆鎖之中仍不斷說「喜樂」（1:4；2:18；3:1；4:4）", en: "In chains he keeps saying “rejoice” (1:4; 2:18; 3:1; 4:4)" },
      { k: "weakness", zh: "受捆鎖，不知結局如何（2:23）", en: "In bonds, not knowing how it will end (2:23)" }
    ],
    lesson: {
      zh: "這是一封從監牢寄出的感謝信。腓立比教會從頭一天就「同心合意地興旺福音」（1:5），在保羅最艱難的時候又供給他（4:15-16）；保羅的回應不是請求，而是感謝、報告、勸勉和代求。他的信心不是對自己的，而是對神：「那在你們心裡動了善工的，必成全這工」（1:6）。",
      en: "This is a thank-you letter sent from prison. From the first day the Philippians were “partners in furtherance of the Good News” (1:5) and supplied Paul in his hardest times (4:15–16); his response is not a request but thanks, report, exhortation and prayer. His confidence is not in himself but in God: “he who began a good work in you will complete it” (1:6)."
    },
    quote: { ref: "1:6",
      zh: "我深信那在你們心裡動了善工的，必成全這工，直到耶穌基督的日子",
      en: "he who began a good work in you will complete it until the day of Jesus Christ" },
    keyVerses: ["1:1", "1:3", "1:4", "1:5", "1:6", "1:7", "1:8", "4:21", "4:22", "4:23"],
    intro: {
      zh: "「基督耶穌的僕人保羅和提摩太寫信給凡住腓立比、在基督耶穌裡的眾聖徒，和諸位監督，諸位執事。」（1:1）這是少見的一個問安：特別提到「監督」和「執事」。腓立比教會是保羅在第二次旅行時在馬其頓建立的（徒 16 章）。保羅被囚在哪裡，經文沒有說明（1:13；4:22 多讀為羅馬）。",
      en: "“Paul and Timothy, servants of Jesus Christ; to all the saints in Christ Jesus who are at Philippi, with the overseers and servants” (1:1). It is a rare greeting in naming “overseers and servants.” The Philippian church was founded on Paul’s second journey in Macedonia (Acts 16). Where Paul was imprisoned the text does not say (1:13 and 4:22 are mostly read as Rome)."
    },
    tip: {
      zh: "保羅被囚的地點（羅馬、以弗所或凱撒利亞）經文沒有明說；信是否原為一封，也有不同看法（3:1-2 的語氣轉變）。",
      en: "The place of imprisonment (Rome, Ephesus or Caesarea) is not stated; whether it was one letter is also debated (the tone shift at 3:1–2)."
    },
    related: ["gospel_in_chains", "christ_emptied_himself", "rejoice_always", "content_in_all_things"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "gospel_in_chains", book: "philippians", no: 2, kind: "other", type: "power", rarity: 4,
    zh: "捆鎖叫福音興旺", en: "Chains That Advance the Gospel",
    tag: { zh: "無論怎樣，基督究竟被傳開了", en: "Whatever the Motive, Christ Is Proclaimed" },
    role: { zh: "保羅的景況（1:12-18）", en: "Paul’s circumstances (1:12–18)" },
    ch: [1],
    passages: ["1:12-18"],
    moves: [
      { zh: "福音興旺", en: "The Progress of the Good News", ref: "1:12",
        dzh: "弟兄們，我願意你們知道，我所遭遇的事更是叫福音興旺，",
        den: "Now I desire to have you know, brothers, that the things which happened to me have turned out rather to the progress of the Good News;" },
      { zh: "基督被傳開了", en: "Christ Is Proclaimed", ref: "1:18",
        dzh: "這有何妨呢？或是假意，或是真心，無論怎樣，基督究竟被傳開了。為此，我就歡喜，並且還要歡喜；",
        den: "What does it matter? Only that in every way, whether in pretense or in truth, Christ is proclaimed. I rejoice in this, yes, and will rejoice." }
    ],
    traits: [
      { k: "strength", zh: "「御營全軍」都知道他受捆鎖是為基督（1:13）", en: "“The whole palace guard” knows his bonds are in Christ (1:13)" },
      { k: "weakness", zh: "有人傳基督出於嫉妒紛爭，「要加增我捆鎖的苦楚」（1:15-17）", en: "Some preach Christ from envy and strife, thinking to “add affliction to my chains” (1:15–17)" }
    ],
    lesson: {
      zh: "保羅對自己的處境有另一種讀法：捆鎖不是福音的阻礙，反而成為途徑——御營全軍都聽見了，弟兄們因此更放膽傳道（1:13-14）。連那些出於嫉妒的傳道人，也在把基督傳開。保羅沒有說動機無所謂，但他說：「無論怎樣，基督究竟被傳開了。為此，我就歡喜。」",
      en: "Paul reads his situation differently: his chains are not an obstacle to the gospel but a channel — the whole palace guard has heard, and the brothers are bolder (1:13–14). Even those who preach from envy are spreading Christ’s name. Paul does not say motives do not matter, but he says: “in every way, whether in pretense or in truth, Christ is proclaimed. I rejoice in this.”"
    },
    quote: { ref: "1:18",
      zh: "無論怎樣，基督究竟被傳開了",
      en: "whether in pretense or in truth, Christ is proclaimed" },
    keyVerses: ["1:12", "1:13", "1:14", "1:15", "1:16", "1:17", "1:18"],
    intro: {
      zh: "「以致我受的捆鎖在御營全軍和其餘的人中，已經顯明是為基督的緣故。」（1:13）1:15-17 說有兩種傳基督的人：出於嫉妒、結黨的，和出於愛心的。「御營全軍」（praetorium）可指羅馬的近衛軍，也可指總督府的衛隊，各有不同讀法。1:16 與 1:17 兩節的次序，和合本與一些抄本和英文譯本不同，內容相同。",
      en: "“So that it became evident to the whole palace guard, and to all the rest, that my bonds are in Christ” (1:13). 1:15–17 describes two kinds of preachers: those out of envy and rivalry and those out of love. “Palace guard” (praetorium) can mean the Roman imperial guard or the governor’s guard, as read differently. The order of 1:16 and 1:17 differs between the 和合本 and some manuscripts and English versions, with the same content."
    },
    tip: {
      zh: "1:16-17 的次序，和合本先說「出於愛心」的，WEB 等英文譯本先說「出於結黨」的，是古抄本的差異；「御營全軍」指羅馬近衛軍或總督府的衛隊，也有不同讀法。",
      en: "The order of 1:16–17: the 和合本 puts “out of love” first while WEB and others put “selfish ambition” first, a manuscript difference; “palace guard” as the imperial guard or a governor’s guard is also read differently."
    },
    related: ["paul_to_philippi", "to_live_is_christ", "worthy_of_the_gospel", "content_in_all_things"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "to_live_is_christ", book: "philippians", no: 3, kind: "other", type: "heaven", rarity: 5,
    zh: "活著就是基督", en: "To Live Is Christ",
    tag: { zh: "我死了就有益處", en: "To Die Is Gain" },
    role: { zh: "生與死之間（1:19-26）", en: "Between life and death (1:19–26)" },
    ch: [1],
    passages: ["1:19-26"],
    moves: [
      { zh: "活著就是基督", en: "To Live Is Christ", ref: "1:21",
        dzh: "因我活著就是基督，我死了就有益處。",
        den: "For to me to live is Christ, and to die is gain." },
      { zh: "兩難之間", en: "Caught Between the Two", ref: "1:23-24",
        dzh: "我正在兩難之間，情願離世與基督同在，因為這是好得無比的。然而，我在肉身活著，為你們更是要緊的。",
        den: "I am in a dilemma between the two, having the desire to depart and be with Christ, which is far better; yet to remain in the flesh is more needful for your sake." }
    ],
    traits: [
      { k: "strength", zh: "「無論是生是死，總叫基督在我身上照常顯大」（1:20）", en: "“Christ will be magnified in my body, whether by life, or by death” (1:20)" },
      { k: "weakness", zh: "「我就不知道該挑選甚麼」（1:22）", en: "“I don’t know what I will choose” (1:22)" }
    ],
    lesson: {
      zh: "保羅可能被判死刑，他的答案不是求平安，而是一句話：「我活著就是基督，我死了就有益處。」生，是繼續與基督、與教會同行；死，是「與基督同在，好得無比」。他最後選擇的標準不是自己的願望，而是別人的需要：「我在肉身活著，為你們更是要緊的」（1:24）。",
      en: "Paul may face a death sentence, and his answer is not a plea for safety but one line: “to me to live is Christ, and to die is gain.” To live is to go on with Christ and the church; to die is “to be with Christ, which is far better.” His choice is guided not by his desire but by others’ need: “to remain in the flesh is more needful for your sake” (1:24)."
    },
    quote: { ref: "1:21",
      zh: "因我活著就是基督，我死了就有益處",
      en: "For to me to live is Christ, and to die is gain" },
    keyVerses: ["1:19", "1:20", "1:21", "1:22", "1:23", "1:24", "1:25", "1:26"],
    intro: {
      zh: "「因為我知道，這事藉著你們的祈禱和耶穌基督之靈的幫助，終必叫我得救。」（1:19）這裡的「得救」是釋放、還是最終的救恩，有不同讀法。1:20 說他盼望「沒有一事叫我羞愧」。1:25 他說自己「知道仍要住在世間」，但那是信心的確信，而非預知。",
      en: "“For I know that this will turn out to my salvation, through your prayers and the supply of the Spirit of Jesus Christ” (1:19). “Salvation” here is read as release or as ultimate salvation. 1:20 says he hopes to be “in no way disappointed.” In 1:25 he says “I know that I will remain,” a confidence of faith rather than foreknowledge."
    },
    tip: {
      zh: "1:23「離世與基督同在」說到死後的狀態，與哥林多後書 5:6-8 相近；死後與復活之間的狀態，各傳統有不同的說明。1:19 的「得救」指釋放，或最終的救恩，也有不同讀法。",
      en: "“To depart and be with Christ” (1:23) speaks of the state after death, close to 2 Corinthians 5:6–8; the state between death and resurrection traditions explain differently. “Salvation” in 1:19 as release or final salvation is also read differently."
    },
    related: ["gospel_in_chains", "worthy_of_the_gospel", "gain_loss_in_christ", "citizens_of_heaven"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "worthy_of_the_gospel", book: "philippians", no: 4, kind: "other", type: "faith", rarity: 3,
    zh: "與基督的福音相稱", en: "A Life Worthy of the Gospel",
    tag: { zh: "站立得穩，為所信的福音齊心努力", en: "Standing Firm, Striving Side by Side" },
    role: { zh: "教會的行事為人（1:27-30）", en: "The church’s way of life (1:27–30)" },
    ch: [1],
    passages: ["1:27-30"],
    moves: [
      { zh: "與福音相稱", en: "Worthy of the Good News", ref: "1:27",
        dzh: "只要你們行事為人與基督的福音相稱，",
        den: "Only let your way of life be worthy of the Good News of Christ," },
      { zh: "不但信，並要為他受苦", en: "Not Only to Believe, but to Suffer", ref: "1:29",
        dzh: "因為你們蒙恩，不但得以信服基督，並要為他受苦。",
        den: "Because it has been granted to you on behalf of Christ, not only to believe in him, but also to suffer on his behalf," }
    ],
    traits: [
      { k: "strength", zh: "「同有一個心志」（1:27）", en: "“In one spirit, with one soul” (1:27)" },
      { k: "weakness", zh: "敵人是真實的：要「凡事不怕敵人的驚嚇」（1:28）", en: "The opponents are real: “in nothing frightened by the adversaries” (1:28)" }
    ],
    lesson: {
      zh: "「行事為人」在原文是「作公民」的意思：腓立比是羅馬的殖民城市，市民以自己的公民身份為榮。保羅要他們以基督福音的公民身份活出來：同心，站穩，齊心努力，不怕敵人。信不只是一件「得到」的事，也包括「受苦」（1:29），因為他們與保羅有「同樣的爭戰」（1:30）。",
      en: "“Way of life” in the Greek carries the sense of “living as citizens”: Philippi was a Roman colony, and its citizens were proud of their status. Paul wants them to live out citizenship in the gospel of Christ: one mind, standing firm, striving together, unafraid of opponents. Faith is not only something received but includes suffering (1:29), as they share “the same conflict” as Paul (1:30)."
    },
    quote: { ref: "1:27",
      zh: "站立得穩，為所信的福音齊心努力",
      en: "you stand firm in one spirit, with one soul striving for the faith of the Good News" },
    keyVerses: ["1:27", "1:28", "1:29", "1:30"],
    intro: {
      zh: "「只要你們行事為人與基督的福音相稱，叫我或來見你們，或不在你們那裡，可以聽見你們的景況，知道你們同有一個心志，站立得穩，為所信的福音齊心努力。」（1:27）1:28 說敵人的驚嚇，對他們是滅亡的證據，對信徒是得救的證據。1:29-30 說受苦也是「蒙恩」的一部分。腓立比教會所面對的敵人是甚麼，信中沒有說明。",
      en: "“Only let your way of life be worthy of the Good News of Christ, that, whether I come and see you or am absent, I may hear of your state, that you stand firm in one spirit, with one soul striving for the faith of the Good News” (1:27). 1:28 says the adversaries’ intimidation is for them a sign of destruction, for believers a sign of salvation. 1:29–30 says suffering too is part of what has been “granted.” Who the Philippians’ opponents were the letter does not say."
    },
    tip: {
      zh: "1:29「蒙恩……要為他受苦」，受苦也是「恩賜」（與「得以信服」同一個動詞），這句話如何理解，各傳統有不同的強調；腓立比教會面對的是官方的逼迫，還是社會的壓力，經文沒有說。",
      en: "In 1:29 suffering too is “granted” (the same verb as for believing); how this is understood traditions emphasize differently; whether the Philippians faced official persecution or social pressure the text does not say."
    },
    related: ["gospel_in_chains", "christ_emptied_himself", "citizens_of_heaven", "euodia_and_syntyche"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "christ_emptied_himself", book: "philippians", no: 5, kind: "other", type: "heaven", rarity: 5,
    zh: "基督耶穌的心", en: "The Mind of Christ",
    tag: { zh: "虛己，取了奴僕的形像", en: "He Emptied Himself, Taking the Form of a Servant" },
    role: { zh: "基督的詩歌（2:1-11）", en: "The hymn of Christ (2:1–11)" },
    ch: [2],
    passages: ["2:1-11"],
    moves: [
      { zh: "虛己，取了奴僕的形像", en: "Emptied Himself", ref: "2:6-7",
        dzh: "他本有神的形像，不以自己與神同等為強奪的；反倒虛己，取了奴僕的形像，成為人的樣式；",
        den: "Existing in the form of God, he didn’t consider equality with God a thing to be grasped, but emptied himself, taking the form of a servant." },
      { zh: "耶穌基督為主", en: "Jesus Christ Is Lord", ref: "2:10-11",
        dzh: "叫一切在天上的、地上的，和地底下的，因耶穌的名無不屈膝，無不口稱「耶穌基督為主」，使榮耀歸與父神。",
        den: "That at the name of Jesus every knee should bow, and every tongue confess that Jesus Christ is Lord, to the glory of God the Father." }
    ],
    traits: [
      { k: "strength", zh: "先下降到十字架，然後被神升為至高（2:8-9）", en: "First down to the cross, then exalted by God (2:8–9)" },
      { k: "identity", zh: "2:6-11 常被視為早期教會的詩歌", en: "2:6–11 is often seen as an early church hymn" }
    ],
    lesson: {
      zh: "保羅先勸他們合一與謙卑：「各人看別人比自己強」，不單顧自己的事（2:3-4）；然後說「你們當以基督耶穌的心為心」（2:5）。詩歌的形狀是先降後升：神的形像→奴僕→死在十字架上→被升為至高→萬膝跪拜。基督的路是教會的榜樣：謙卑不是失敗，而是榮耀的路。",
      en: "Paul first urges unity and humility: “each counting others better than himself,” not looking only to his own things (2:3–4); then “Have this in your mind, which was also in Christ Jesus” (2:5). The hymn has a descend-then-ascend shape: form of God → servant → death on a cross → exalted → every knee bows. Christ’s way is the church’s example: humility is not defeat but the path of glory."
    },
    quote: { ref: "2:8",
      zh: "就自己卑微，存心順服，以至於死，且死在十字架上",
      en: "he humbled himself, becoming obedient to death, yes, the death of the cross" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:7", "2:8", "2:9", "2:10", "2:11"],
    intro: {
      zh: "「所以，在基督裡若有甚麼勸勉，愛心有甚麼安慰，聖靈有甚麼交通，心中有甚麼慈悲憐憫，你們就要意念相同，愛心相同。」（2:1-2）2:9 說「神將他升為至高，又賜給他那超乎萬名之上的名」；2:10-11 呼應以賽亞書 45:23：萬膝要向神跪拜。這首詩在新約神學上最受討論：「神的形像」「強奪」「虛己」是甚麼意思。",
      en: "“If therefore there is any exhortation in Christ, if any consolation of love, if any fellowship of the Spirit, if any tender mercies and compassion, make my joy full, by being like-minded, having the same love” (2:1–2). 2:9 says “God also highly exalted him, and gave to him the name which is above every name”; 2:10–11 echoes Isaiah 45:23: every knee shall bow to God. This hymn is among the most discussed in the New Testament: what “form of God,” “grasped” and “emptied himself” mean."
    },
    tip: {
      zh: "2:6-11 的詩歌有許多不同讀法：「神的形像」「強奪」「虛己」（kenosis）的意思，基督在這裡是作為神、還是作為人（亞當對比）的榜樣，詩是保羅所作還是引用，各傳統有不同看法。",
      en: "The hymn of 2:6–11 is read in many ways: the meaning of “form of God,” “grasped” and “emptied himself” (kenosis), whether Christ is the example as God or as the human (Adam contrast), and whether Paul wrote or quoted it, traditions differ."
    },
    related: ["worthy_of_the_gospel", "work_out_salvation", "gain_loss_in_christ", "timothy"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "work_out_salvation", book: "philippians", no: 6, kind: "other", type: "power", rarity: 4,
    zh: "做成你們得救的工夫", en: "Work Out Your Salvation",
    tag: { zh: "神在你們心裡運行，為要成就他的美意", en: "God Works in You, for His Good Pleasure" },
    role: { zh: "明光照耀（2:12-18）", en: "Shining as lights (2:12–18)" },
    ch: [2],
    passages: ["2:12-18"],
    moves: [
      { zh: "神在你們心裡運行", en: "God Works in You", ref: "2:12-13",
        dzh: "就當恐懼戰兢做成你們得救的工夫。因為你們立志行事都是神在你們心裡運行，為要成就他的美意。",
        den: "Work out your own salvation with fear and trembling. For it is God who works in you both to will and to work, for his good pleasure." },
      { zh: "好像明光照耀", en: "Lights in the World", ref: "2:15-16",
        dzh: "在這彎曲悖謬的世代作神無瑕疵的兒女。你們顯在這世代中，好像明光照耀，將生命的道表明出來",
        den: "Children of God without defect in the middle of a crooked and perverse generation, among whom you are seen as lights in the world, holding up the word of life;" }
    ],
    traits: [
      { k: "strength", zh: "「凡所行的，都不要發怨言，起爭論」（2:14）", en: "“Do all things without murmurings and disputes” (2:14)" },
      { k: "identity", zh: "「我若被澆奠在其上，也是喜樂」（2:17）", en: "“If I am poured out on the sacrifice… I rejoice” (2:17)" }
    ],
    lesson: {
      zh: "「做成」不是「做來得到」：他們已經得救，要把它活出來、做到底；但「立志行事都是神在你們心裡運行」（2:13）。人的作為與神的作為不是二選一。結果是在彎曲的世代中如星光照耀，把生命的道舉起來。保羅說自己就算被「澆奠」（像酒澆在祭物上）也是喜樂，並請他們與他一同喜樂（2:17-18）。",
      en: "“Work out” is not “work for”: they are already saved and are to live it out; yet “it is God who works in you both to will and to work” (2:13). Human and divine action are not either/or. The result is shining like stars in a crooked generation, holding up the word of life. Paul says even if he is “poured out” (like wine on a sacrifice) he rejoices, and asks them to rejoice with him (2:17–18)."
    },
    quote: { ref: "2:13",
      zh: "你們立志行事都是神在你們心裡運行，為要成就他的美意",
      en: "it is God who works in you both to will and to work, for his good pleasure" },
    keyVerses: ["2:12", "2:13", "2:14", "2:15", "2:16", "2:17", "2:18"],
    intro: {
      zh: "「這樣看來，我親愛的弟兄，你們既是常順服的，不但我在你們那裡，就是我如今不在你們那裡，更是順服的，就當恐懼戰兢做成你們得救的工夫。」（2:12）2:15-16 的「明光照耀」可譯為「像星星一樣」。2:17 的「澆奠」是舊約祭祀把酒澆在祭物上的圖像，可能暗指保羅可能殉道，也可能只是指他的勞苦。",
      en: "“So then, my beloved, even as you have always obeyed, not only in my presence, but now much more in my absence, work out your own salvation with fear and trembling” (2:12). “Lights” in 2:15 can also be rendered “stars.” “Poured out” (2:17) is the image of wine poured on a sacrifice in Old Testament offerings, possibly hinting at martyrdom or just his labor."
    },
    tip: {
      zh: "2:12「做成你們得救的工夫」與 2:13「神在你們心裡運行」如何相連，各傳統有不同強調；「澆奠」（2:17）可能指殉道，也可能只指他的勞苦，注釋書有不同看法。",
      en: "How “work out your salvation” (2:12) and “God works in you” (2:13) fit traditions stress differently; “poured out” (2:17) as martyrdom or merely his labor commentaries see differently."
    },
    related: ["christ_emptied_himself", "press_on_to_the_goal", "timothy", "rejoice_always"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "timothy", book: "philippians", no: 7, kind: "person", type: "love", rarity: 3,
    zh: "提摩太", en: "Timothy",
    tag: { zh: "待我像兒子待父親一樣", en: "As a Child Serves a Father" },
    role: { zh: "保羅的同工（2:19-24）", en: "Paul’s co-worker (2:19–24)" },
    ch: [1, 2],
    names: ["提摩太"], enNames: ["Timothy"],
    moves: [
      { zh: "沒有別人與我同心", en: "No One Else Like-Minded", ref: "2:20",
        dzh: "因為我沒有別人與我同心，實在掛念你們的事。",
        den: "For I have no one else like-minded, who will truly care about you." },
      { zh: "像兒子待父親", en: "Like a Son with a Father", ref: "2:22",
        dzh: "但你們知道提摩太的明證；他興旺福音，與我同勞，待我像兒子待父親一樣。",
        den: "But you know the proof of him, that, as a child serves a father, so he served with me in furtherance of the Good News." }
    ],
    traits: [
      { k: "strength", zh: "真心掛念教會的事（2:20）", en: "Genuinely cares about the church’s affairs (2:20)" },
      { k: "identity", zh: "與保羅同署名（1:1），也是帖撒羅尼迦書、哥林多後書的共同署名人", en: "Co-named with Paul (1:1), as in 1 Thessalonians and 2 Corinthians" }
    ],
    lesson: {
      zh: "保羅在這裡寫的推薦語很重：「我沒有別人與我同心，實在掛念你們的事」，因為「別人都求自己的事，並不求耶穌基督的事」（2:20-21）。提摩太的「明證」是長期的服事：他像兒子與父親一同勞苦。保羅用他來代替自己，是他對教會的愛的延伸（2:19）。",
      en: "Paul’s recommendation is strong: “I have no one else like-minded, who will truly care about you,” because “they all seek their own, not the things of Jesus Christ” (2:20–21). Timothy’s “proof” is long service: he labored with Paul like a son with a father. Sending him in his stead extends Paul’s own love for the church (2:19)."
    },
    quote: { ref: "2:22",
      zh: "他興旺福音，與我同勞，待我像兒子待父親一樣",
      en: "as a child serves a father, so he served with me in furtherance of the Good News" },
    keyVerses: ["1:1", "2:19", "2:20", "2:21", "2:22", "2:23", "2:24"],
    intro: {
      zh: "「我靠主耶穌指望快打發提摩太去見你們，叫我知道你們的事，心裡就得著安慰。」（2:19）保羅說的是「指望」，等他看清楚自己的案子怎樣了結，就立刻打發（2:23）。2:21 的「別人都求自己的事」指誰，經文沒有說明。信中提摩太與保羅共同署名（1:1）。",
      en: "“But I hope in the Lord Jesus to send Timothy to you soon, that I also may be cheered up when I know how you are doing” (2:19). Paul speaks of “hope”: he will send him at once as soon as he sees how his case will go (2:23). Who “they all” of 2:21 are the text does not say. Timothy is co-named with Paul in 1:1."
    },
    tip: {
      zh: "2:21「別人都求自己的事」指誰，經文沒有說明；保羅是否真的差了提摩太，信中只說是「盼望」（2:19、23）。",
      en: "Who “they all seek their own” (2:21) refers to the text does not say; whether Paul actually sent Timothy the letter says only as a “hope” (2:19, 23)."
    },
    related: ["epaphroditus", "paul_to_philippi", "work_out_salvation", "euodia_and_syntyche"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "epaphroditus", book: "philippians", no: 8, kind: "person", type: "faith", rarity: 3,
    zh: "以巴弗提", en: "Epaphroditus",
    tag: { zh: "他為做基督的工夫，幾乎至死", en: "He Came Near to Death for the Work of Christ" },
    role: { zh: "腓立比教會的使者（2:25-30）", en: "The Philippians’ messenger (2:25–30)" },
    ch: [2, 4],
    names: ["以巴弗提"], enNames: ["Epaphroditus"],
    moves: [
      { zh: "同工，同當兵", en: "Fellow Worker, Fellow Soldier", ref: "2:25",
        dzh: "他是我的兄弟，與我一同做工，一同當兵，是你們所差遣的，也是供給我需用的。",
        den: "Epaphroditus, my brother, fellow worker, fellow soldier, and your apostle and servant of my need;" },
      { zh: "神憐恤他", en: "God Had Mercy on Him", ref: "2:27",
        dzh: "他實在是病了，幾乎要死；然而神憐恤他，不但憐恤他，也憐恤我，免得我憂上加憂。",
        den: "For indeed he was sick, nearly to death, but God had mercy on him; and not on him only, but on me also, that I might not have sorrow on sorrow." }
    ],
    traits: [
      { k: "strength", zh: "帶著腓立比人的餽送去見保羅（4:18）", en: "Brought the Philippians’ gift to Paul (4:18)" },
      { k: "weakness", zh: "病到幾乎要死；他因為腓立比人聽見他病了而難過（2:26-27）", en: "Sick nearly to death; troubled because they heard he was ill (2:26–27)" }
    ],
    lesson: {
      zh: "以巴弗提是腓立比人差來服事保羅的人（2:25），帶來餽送（4:18）；在途中或到後病重，幾乎死去。保羅沒有掩飾這個軟弱，而是感謝神的憐憫，並把他送回去，吩咐他們「要在主裡歡歡樂樂地接待他，而且要尊重這樣的人」（2:29）。",
      en: "Epaphroditus was sent by the Philippians to serve Paul (2:25), bringing their gift (4:18); on the way or after arriving he fell gravely ill, nearly to death. Paul does not hide this weakness but thanks God for his mercy and sends him back, asking them to “receive him therefore in the Lord with all joy, and hold such in honor” (2:29)."
    },
    quote: { ref: "2:30",
      zh: "他為做基督的工夫，幾乎至死，不顧性命",
      en: "for the work of Christ he came near to death, risking his life" },
    keyVerses: ["2:25", "2:26", "2:27", "2:28", "2:29", "2:30", "4:18"],
    intro: {
      zh: "「然而，我想必須打發以巴弗提到你們那裡去。他是我的兄弟，與我一同做工，一同當兵。」（2:25）「你們所差遣的」原文是 apostolos（差人、使者）；這裡不是指使徒的職分。以巴弗提的病因和細節，經文沒有說明。他就是 4:18 裡帶餽送來的人。",
      en: "“But I counted it necessary to send to you Epaphroditus, my brother, fellow worker, fellow soldier” (2:25). “Your apostle” is apostolos (messenger, delegate), not the office of apostle here. The cause and details of his illness the text does not give. He is the one who brought the gift of 4:18."
    },
    tip: {
      zh: "「你們所差遣的」原文是 apostolos（差人），這裡指教會的使者，不是使徒的職分；他生病的原因，經文沒有說。",
      en: "“Your apostle” is apostolos (a delegate), meaning the church’s messenger here, not the office of apostle; the cause of his illness the text does not say."
    },
    related: ["timothy", "content_in_all_things", "paul_to_philippi", "gain_loss_in_christ"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "gain_loss_in_christ", book: "philippians", no: 9, kind: "other", type: "faith", rarity: 5,
    zh: "以認識基督為至寶", en: "Counting All Things as Loss",
    tag: { zh: "使我認識基督，曉得他復活的大能", en: "That I May Know Him and the Power of His Resurrection" },
    role: { zh: "保羅的履歷與盼望（3:1-11）", en: "Paul’s résumé and hope (3:1–11)" },
    ch: [3],
    passages: ["3:1-11"],
    moves: [
      { zh: "當作有損的", en: "Counted as Loss", ref: "3:7",
        dzh: "只是我先前以為與我有益的，我現在因基督都當作有損的。",
        den: "However, I consider those things that were gain to me as a loss for Christ." },
      { zh: "認識基督", en: "To Know Him", ref: "3:10",
        dzh: "使我認識基督，曉得他復活的大能，並且曉得和他一同受苦，效法他的死，",
        den: "That I may know him, and the power of his resurrection, and the fellowship of his sufferings, becoming conformed to his death;" }
    ],
    traits: [
      { k: "strength", zh: "「有信基督的義，就是因信神而來的義」（3:9）", en: "“The righteousness which is from God by faith” (3:9)" },
      { k: "identity", zh: "「便雅憫支派的人，是希伯來人所生的希伯來人」（3:5）", en: "“Of the tribe of Benjamin, a Hebrew of Hebrews” (3:5)" }
    ],
    lesson: {
      zh: "保羅先列出他的履歷：第八天受割禮、以色列族、便雅憫支派、希伯來人、法利賽人、熱心逼迫教會、律法上的義無可指摘（3:5-6）。然後說這些「都當作有損的」，因為「認識我主基督耶穌為至寶」（3:7-8）。他要的是「有信基督的義」（3:9），和「認識基督，曉得他復活的大能，並且曉得和他一同受苦」（3:10）。",
      en: "Paul first lists his résumé: circumcised the eighth day, of Israel, Benjamin, a Hebrew of Hebrews, a Pharisee, a zealous persecutor of the church, blameless in the law’s righteousness (3:5–6). Then he counts them “a loss” for “the excellency of the knowledge of Christ Jesus, my Lord” (3:7–8). What he wants is “the righteousness which is through faith in Christ” (3:9) and “to know him, and the power of his resurrection, and the fellowship of his sufferings” (3:10)."
    },
    quote: { ref: "3:8",
      zh: "我也將萬事當作有損的，因我以認識我主基督耶穌為至寶",
      en: "I count all things to be a loss for the excellency of the knowledge of Christ Jesus, my Lord" },
    keyVerses: ["3:2", "3:3", "3:4", "3:5", "3:6", "3:7", "3:8", "3:9", "3:10", "3:11"],
    intro: {
      zh: "「弟兄們，我還有話說，你們要靠主喜樂。」（3:1）3:2 語氣突然轉為嚴厲：「應當防備犬類，防備作惡的，防備妄自行割的。」3:3 說「真受割禮的，乃是我們這以神的靈敬拜」的人。3:8 的「糞土」原文是 skubala，是一個粗俗的字。3:11「或者我也得以從死裡復活」的「或者」，多數注釋書不讀為懷疑，而是謙卑。",
      en: "“Finally, my brothers, rejoice in the Lord” (3:1). 3:2 turns suddenly sharp: “Beware of the dogs, beware of the evil workers, beware of the false circumcision.” 3:3 says “we are the circumcision, who worship God in the Spirit.” “Refuse” in 3:8 is skubala, a coarse word. The “if by any means” of 3:11 most commentaries read not as doubt but as humility."
    },
    tip: {
      zh: "3:2「犬類」「妄自行割的」指誰，經文沒有指名，一般讀為要求外邦信徒受割禮的人（參加拉太書）；3:9「信基督的義」也可譯為「基督的信實」，與加拉太書 2:16 有相同的爭論；3:2 的語氣轉變，也是有人認為信由幾封合成的理由之一。",
      en: "Who the “dogs” and “false circumcision” of 3:2 are the text does not name, generally read as those requiring Gentile believers to be circumcised (compare Galatians); “faith in Christ” (3:9) can also be “the faithfulness of Christ,” the same debate as Galatians 2:16; the tone shift at 3:2 is also one reason some think the letter is composite."
    },
    related: ["press_on_to_the_goal", "christ_emptied_himself", "citizens_of_heaven", "to_live_is_christ"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "press_on_to_the_goal", book: "philippians", no: 10, kind: "other", type: "power", rarity: 4,
    zh: "向著標竿直跑", en: "Press On Toward the Goal",
    tag: { zh: "忘記背後，努力面前的", en: "Forgetting What Is Behind, Stretching Forward" },
    role: { zh: "還在路上（3:12-16）", en: "Still on the way (3:12–16)" },
    ch: [3],
    passages: ["3:12-16"],
    moves: [
      { zh: "忘記背後，努力面前的", en: "Forgetting What Is Behind", ref: "3:13",
        dzh: "我只有一件事，就是忘記背後，努力面前的，",
        den: "But one thing I do. Forgetting the things which are behind, and stretching forward to the things which are before," },
      { zh: "向著標竿直跑", en: "Toward the Goal", ref: "3:14",
        dzh: "向著標竿直跑，要得神在基督耶穌裡從上面召我來得的獎賞。",
        den: "I press on toward the goal for the prize of the high calling of God in Christ Jesus." }
    ],
    traits: [
      { k: "strength", zh: "「我乃是竭力追求，……基督耶穌所以得著我的」（3:12）", en: "“I press on, that I may take hold of that for which also I was taken hold of by Christ Jesus” (3:12)" },
      { k: "weakness", zh: "「這不是說我已經得著了，已經完全了」（3:12）", en: "“Not that I have already obtained, or am already made perfect” (3:12)" }
    ],
    lesson: {
      zh: "在 3:7-11 說了他的「認識基督」之後，保羅立刻承認自己還在路上：「這不是說我已經得著了，已經完全了」（3:12）。他的動力是「基督耶穌所以得著我的」：他追求，是因為先被基督抓住了。「忘記背後，努力面前」，像運動員向著標竿直跑。",
      en: "Right after speaking of knowing Christ (3:7–11), Paul admits he is still on the way: “Not that I have already obtained, or am already made perfect” (3:12). His motive is that “Christ Jesus took hold of me”: he presses on because he was first grasped by Christ. “Forgetting what is behind, stretching forward,” like an athlete running for the finish."
    },
    quote: { ref: "3:14",
      zh: "向著標竿直跑，要得神在基督耶穌裡從上面召我來得的獎賞",
      en: "I press on toward the goal for the prize of the high calling of God in Christ Jesus" },
    keyVerses: ["3:12", "3:13", "3:14", "3:15", "3:16"],
    intro: {
      zh: "「這不是說我已經得著了，已經完全了；我乃是竭力追求，或者可以得著基督耶穌所以得著我的。」（3:12）3:13 的「忘記背後」是指甚麼，有不同讀法：過去的成就、過去的失敗，或是前面所列的履歷。3:15 又說「凡是完全人總要存這樣的心」，與 3:12 的「還沒有完全」用的是同一字根。",
      en: "“Not that I have already obtained, or am already made perfect; but I press on, that I may take hold of that for which also I was taken hold of by Christ Jesus” (3:12). What “forgetting the things behind” (3:13) means is read variously: past achievements, past failures, or the résumé just listed. 3:15 says “as many as are perfect, think this way,” using the same root as the “made perfect” of 3:12."
    },
    tip: {
      zh: "3:12 說「還沒有完全」，3:15 又說「凡是完全人」，原文是同一字根（完全、成熟）；意思是真正成熟的人，知道自己還在路上。",
      en: "3:12 says “not made perfect” and 3:15 “as many as are perfect,” the same Greek root (perfect, mature); the mature person knows he is still on the way."
    },
    related: ["gain_loss_in_christ", "citizens_of_heaven", "work_out_salvation", "content_in_all_things"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "citizens_of_heaven", book: "philippians", no: 11, kind: "other", type: "heaven", rarity: 3,
    zh: "天上的國民", en: "Citizens of Heaven",
    tag: { zh: "並且等候救主從天上降臨", en: "And We Wait for a Savior from Heaven" },
    role: { zh: "兩種生活（3:17-21）", en: "Two ways of life (3:17–21)" },
    ch: [3],
    passages: ["3:17-21"],
    moves: [
      { zh: "天上的國民", en: "Our Citizenship Is in Heaven", ref: "3:20",
        dzh: "我們卻是天上的國民，並且等候救主，就是主耶穌基督從天上降臨。",
        den: "For our citizenship is in heaven, from where we also wait for a Savior, the Lord Jesus Christ;" },
      { zh: "改變形狀", en: "A Body Transformed", ref: "3:21",
        dzh: "他要按著那能叫萬有歸服自己的大能，將我們這卑賤的身體改變形狀，和他自己榮耀的身體相似。",
        den: "Who will change the body of our humiliation to be conformed to the body of his glory, by the power that subjects all things to himself." }
    ],
    traits: [
      { k: "strength", zh: "「你們要一同效法我」（3:17）", en: "“Be imitators together of me” (3:17)" },
      { k: "weakness", zh: "「有許多人行事是基督十字架的仇敵」，保羅流淚說（3:18）", en: "“Many walk as the enemies of the cross of Christ,” Paul says weeping (3:18)" }
    ],
    lesson: {
      zh: "腓立比是羅馬殖民地，市民以羅馬公民身份為榮；保羅卻說，信徒的公民身份在天上。這決定了他們看待世界的方式：有人「專以地上的事為念」，「他們的神就是自己的肚腹」（3:19）；信徒卻在等候救主，那時「卑賤的身體」要被改變，和他榮耀的身體相似（3:21）。",
      en: "Philippi was a Roman colony whose citizens were proud of their Roman citizenship; Paul says believers’ citizenship is in heaven. This shapes how they view the world: some “think about earthly things,” whose “god is the belly” (3:19); believers wait for a Savior who will change “the body of our humiliation” to be like his glorious body (3:21)."
    },
    quote: { ref: "3:20",
      zh: "我們卻是天上的國民，並且等候救主",
      en: "our citizenship is in heaven, from where we also wait for a Savior" },
    keyVerses: ["3:17", "3:18", "3:19", "3:20", "3:21"],
    intro: {
      zh: "「弟兄們，你們要一同效法我，也當留意看那些照我們榜樣行的人。」（3:17）3:18-19 說到「基督十字架的仇敵」：他們的結局是沉淪，神是自己的肚腹，以羞辱為榮耀，專以地上的事為念。3:20-21 是對比：我們是天上的國民。3:21 的身體改變，與哥林多前書 15:51-53 相呼應。",
      en: "“Brothers, be imitators together of me, and note those who walk this way” (3:17). 3:18–19 speaks of “the enemies of the cross of Christ”: their end is destruction, their god the belly, their glory in shame, minds on earthly things. 3:20–21 is the contrast: our citizenship is in heaven. The transformation of the body in 3:21 echoes 1 Corinthians 15:51–53."
    },
    tip: {
      zh: "「基督十字架的仇敵」是指誰（猶太主義者、放縱的人，或兩者）經文沒有指名；「天上的國民」是否特別呼應腓立比的羅馬殖民地背景，是常見的觀察，不是經文明說的。",
      en: "Who “the enemies of the cross” are (Judaizers, the self-indulgent, or both) the text does not name; whether “citizens of heaven” specifically echoes Philippi’s status as a Roman colony is a common observation, not stated in the text."
    },
    related: ["press_on_to_the_goal", "worthy_of_the_gospel", "to_live_is_christ", "rejoice_always"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "euodia_and_syntyche", book: "philippians", no: 12, kind: "person", type: "love", rarity: 3,
    zh: "友阿爹和循都基", en: "Euodia and Syntyche",
    tag: { zh: "要在主裡同心", en: "To Think the Same Way in the Lord" },
    role: { zh: "兩位同工（4:1-3）", en: "Two women co-workers (4:1–3)" },
    ch: [4],
    names: ["友阿爹", "循都基"], enNames: ["Euodia", "Syntyche"],
    moves: [
      { zh: "要在主裡同心", en: "Think the Same Way", ref: "4:2",
        dzh: "我勸友阿爹和循都基，要在主裡同心。",
        den: "I exhort Euodia, and I exhort Syntyche, to think the same way in the Lord." },
      { zh: "曾與我一同勞苦", en: "They Labored with Me", ref: "4:3",
        dzh: "幫助這兩個女人，因為她們在福音上曾與我一同勞苦；還有革利免，並其餘和我一同做工的，他們的名字都在生命冊上。",
        den: "Help these women, for they labored with me in the Good News, with Clement also, and the rest of my fellow workers, whose names are in the book of life." }
    ],
    traits: [
      { k: "strength", zh: "保羅分別各勸一次，沒有偏袒任何一方（4:2）", en: "Paul exhorts each by name, taking neither side (4:2)" },
      { k: "weakness", zh: "她們之間不和的原因，經文沒有說", en: "The cause of their disagreement the text does not say" }
    ],
    lesson: {
      zh: "在一封要在全教會面前宣讀的信裡，保羅點了兩位女同工的名，勸她們同心。他沒有指責，也沒有偏袒：「我勸友阿爹，我也勸循都基」。他提醒她們曾經「在福音上與我一同勞苦」，名字也「都在生命冊上」；又請一位「真實同負一軛的」幫助她們。教會的不和，是用愛與記憶來處理的。",
      en: "In a letter to be read before the whole church, Paul names two women co-workers and urges them to agree. He neither blames nor takes sides: “I exhort Euodia, and I exhort Syntyche.” He reminds them they “labored with me in the Good News” and that their names are “in the book of life,” and asks a “true partner” to help them. Disagreement in the church is handled with love and memory."
    },
    quote: { ref: "4:3",
      zh: "她們在福音上曾與我一同勞苦",
      en: "they labored with me in the Good News" },
    keyVerses: ["4:1", "4:2", "4:3"],
    intro: {
      zh: "「我勸友阿爹和循都基，要在主裡同心。我也求你這真實同負一軛的，幫助這兩個女人。」（4:2-3）「真實同負一軛的」是誰：有人讀為專有名字（Syzygus），有人推測是以巴弗提或提摩太，也可能是泛指。「革利免」是另一位同工，與後來羅馬的革利免是否同一人，經文沒有說。「生命冊」是舊約與新約常見的圖像（出 32:32；啟 3:5）。",
      en: "“I exhort Euodia, and I exhort Syntyche, to think the same way in the Lord. Yes, I beg you also, true partner, help these women” (4:2–3). Who “true partner” is: some read a proper name (Syzygus), others guess Epaphroditus or Timothy, or it may be general. “Clement” is another co-worker; whether he is the later Clement of Rome the text does not say. “The book of life” is a common image in the Old and New Testaments (Exodus 32:32; Revelation 3:5)."
    },
    tip: {
      zh: "「真實同負一軛的」是專有名字、還是某位特定的人、或泛指，經文沒有說明；友阿爹與循都基爭執的原因，也沒有說。",
      en: "Whether “true partner” is a proper name, a specific person or general the text does not say; nor the cause of the quarrel between Euodia and Syntyche."
    },
    related: ["paul_to_philippi", "worthy_of_the_gospel", "rejoice_always", "timothy"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "rejoice_always", book: "philippians", no: 13, kind: "other", type: "heaven", rarity: 5,
    zh: "靠主常常喜樂", en: "Rejoice in the Lord Always",
    tag: { zh: "應當一無掛慮", en: "In Nothing Be Anxious" },
    role: { zh: "喜樂與平安（4:4-9）", en: "Joy and peace (4:4–9)" },
    ch: [4],
    passages: ["4:4-9"],
    moves: [
      { zh: "常常喜樂", en: "Rejoice Always", ref: "4:4",
        dzh: "你們要靠主常常喜樂。我再說，你們要喜樂。",
        den: "Rejoice in the Lord always! Again I will say, “Rejoice!”" },
      { zh: "一無掛慮", en: "In Nothing Be Anxious", ref: "4:6",
        dzh: "應當一無掛慮，只要凡事藉著禱告、祈求，和感謝，將你們所要的告訴神。",
        den: "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God." }
    ],
    traits: [
      { k: "strength", zh: "「主已經近了」（4:5）", en: "“The Lord is at hand” (4:5)" },
      { k: "identity", zh: "寫信的人自己在捆鎖之中（1:7）", en: "The writer himself is in bonds (1:7)" }
    ],
    lesson: {
      zh: "「喜樂」在這裡是一個命令，而且有根據：「靠主」。它不是天性，也不是環境。接著是對掛慮的處方：不是「不要想」，而是把一切藉著禱告、祈求和感謝告訴神；結果是「神所賜、出人意外的平安」，像守衛一樣「保守你們的心懷意念」（4:7）。然後是思想的方向：真實的、可敬的、公義的、清潔的、可愛的（4:8）。",
      en: "“Rejoice” here is a command with a basis: “in the Lord.” It is not temperament or circumstance. Then a remedy for anxiety: not “stop thinking,” but bring everything to God in prayer, petition and thanksgiving; the result is “the peace of God, which surpasses all understanding,” standing guard over “your hearts and your thoughts” (4:7). Then the direction of thought: whatever is true, honorable, just, pure, lovely (4:8)."
    },
    quote: { ref: "4:7",
      zh: "神所賜、出人意外的平安必在基督耶穌裡保守你們的心懷意念",
      en: "the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus" },
    keyVerses: ["4:4", "4:5", "4:6", "4:7", "4:8", "4:9"],
    intro: {
      zh: "「你們要靠主常常喜樂。我再說，你們要喜樂。」（4:4）這句話出自一個在監牢裡的人。4:5：「當叫眾人知道你們謙讓的心。主已經近了。」「近了」是時間上的近（再來），或空間上的近（同在），有不同讀法。4:8 的美德清單與當時希臘倫理常用的詞彙相近，保羅把它們放進「在主裡」的框架。4:9 說「賜平安的神就必與你們同在」。",
      en: "“Rejoice in the Lord always! Again I will say, ‘Rejoice!’” (4:4). The words come from a man in prison. 4:5: “Let your gentleness be known to all men. The Lord is at hand.” “At hand” is read as near in time (his coming) or near in presence. The virtues of 4:8 resemble vocabulary common in Greek ethics, which Paul places within the frame of “in the Lord.” 4:9 says “the God of peace will be with you.”"
    },
    tip: {
      zh: "4:5「主已經近了」指時間上的近（再來），或空間上的近（同在），各傳統有不同讀法；4:8 的美德清單與當時希臘倫理用語相近，保羅把它們放在「在主裡」的框架中。",
      en: "“The Lord is at hand” (4:5) as near in time (his return) or in presence traditions read differently; the virtue list of 4:8 resembles Greek ethical vocabulary, which Paul sets within “in the Lord.”"
    },
    related: ["paul_to_philippi", "content_in_all_things", "euodia_and_syntyche", "christ_emptied_himself"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "content_in_all_things", book: "philippians", no: 14, kind: "other", type: "harvest", rarity: 4,
    zh: "知足的祕訣", en: "The Secret of Contentment",
    tag: { zh: "我靠著那加給我力量的，凡事都能做", en: "I Can Do All Things Through Christ Who Strengthens Me" },
    role: { zh: "感謝餽送（4:10-20）", en: "Thanks for the gift (4:10–20)" },
    ch: [4],
    passages: ["4:10-20"],
    moves: [
      { zh: "隨事隨在，都得了祕訣", en: "The Secret in Every Circumstance", ref: "4:12",
        dzh: "我知道怎樣處卑賤，也知道怎樣處豐富；或飽足，或飢餓；或有餘，或缺乏，隨事隨在，我都得了祕訣。",
        den: "I know how to be humbled, and how to abound. In everything I have learned the secret both to be filled and to be hungry, to abound and to be in need." },
      { zh: "那加給我力量的", en: "Through Christ Who Strengthens Me", ref: "4:13",
        dzh: "我靠著那加給我力量的，凡事都能做。",
        den: "I can do all things through Christ, who strengthens me." }
    ],
    traits: [
      { k: "strength", zh: "「我已經學會了」，知足是學來的（4:11）", en: "“I have learned”: contentment is learned (4:11)" },
      { k: "weakness", zh: "他說「你們和我同受患難原是美事」（4:14）", en: "He says “you did well that you shared in my affliction” (4:14)" }
    ],
    lesson: {
      zh: "這段是在感謝腓立比人的餽送：保羅說他不是因缺乏才說這話（4:11），知足是他學會的功課——無論處卑賤或處豐富，飽足或飢餓。「凡事都能做」的上下文，是在各樣景況中都能有力量，不是說一切願望都能達成。他也沒有輕看他們的供給：那是「極美的香氣」，為神所喜悅的祭物（4:18）。",
      en: "This passage thanks the Philippians for their gift: Paul says he does not speak out of need (4:11); contentment is a lesson he has learned, in humble or abundant circumstances, full or hungry. “I can do all things” is in the context of having strength in every circumstance, not that every desire will be achieved. He also does not make light of their gift: a “sweet-smelling fragrance, an acceptable and well-pleasing sacrifice to God” (4:18)."
    },
    quote: { ref: "4:11",
      zh: "我無論在甚麼景況都可以知足，這是我已經學會了",
      en: "I have learned in whatever state I am, to be content in it" },
    keyVerses: ["4:10", "4:11", "4:12", "4:13", "4:14", "4:15", "4:16", "4:17", "4:18", "4:19", "4:20"],
    intro: {
      zh: "「我靠主大大地喜樂，因為你們思念我的心如今又發生。」（4:10）4:15-16 提起腓立比人在他剛離開馬其頓時，就一次兩次地供給他。4:18：「我已經充足，因我從以巴弗提受了你們的餽送。」4:19：「我的神必照他榮耀的豐富，在基督耶穌裡，使你們一切所需用的都充足。」這是對剛剛供給保羅的人說的應許。",
      en: "“But I rejoice in the Lord greatly, that now at length you have revived your thought for me” (4:10). 4:15–16 recalls that when he left Macedonia the Philippians sent to his need once and again. 4:18: “I am filled, having received from Epaphroditus the things that came from you.” 4:19: “My God will supply every need of yours according to his riches in glory in Christ Jesus,” a promise to those who had just supplied Paul."
    },
    tip: {
      zh: "4:13「凡事都能做」的上下文是「無論在甚麼景況都可以知足」（4:11-12）；4:19 的應許，是對剛剛供給保羅的腓立比人說的。",
      en: "“All things” in 4:13 is set in “whatever state I am, to be content” (4:11–12); the promise of 4:19 is spoken to the Philippians who had just supplied Paul."
    },
    related: ["rejoice_always", "epaphroditus", "paul_to_philippi", "press_on_to_the_goal"]
  }

);
