// 聖經人物卡 · 腓利門書 (Philemon) — book info + cards.
// Verse text comes from data/philemon.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/philemon.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Col 4:7-9, 17; Eph 6:21) appear in prose only.
// Flagged rather than decided: whether Onesimus was a runaway slave (the text does not say so), what "no longer a slave" means
// (release, or a change of relationship), whether "beyond what I say" (v. 21) hints at freeing him, who Apphia and Archippus were,
// where Paul was imprisoned, and how the letter has been read in the history of slavery.

window.BOOKS.push({
  id: "philemon",
  zh: "腓利門書", en: "Philemon", abbr: { zh: "門", en: "Phlm" },
  order: 57, section: { zh: "書信", en: "Epistles" },
  chapters: 1,
  fan: ["onesimus_my_child", "charge_it_to_my_account", "paul_to_philemon"],
  summary: {
    zh: "腓利門書是保羅在獄中寫給腓利門的一封私人書信，也是新約中最短的書信之一。腓利門是一位有愛心的信徒，家裡有一個教會（1-2 節）。信的事由是阿尼西母：他從前「與你沒有益處」，如今「與你我都有益處」（11 節）；保羅在獄中使他成為信徒，如今打發他回去。保羅沒有用使徒的權柄命令，而是「憑著愛心求你」（8-9 節）：請你收納他，「不再是奴僕，乃是高過奴僕，是親愛的兄弟」（16 節）；若他欠你甚麼，「都歸在我的帳上」（18 節）。",
    en: "Philemon is a short personal letter from Paul in prison to Philemon, one of the shortest in the New Testament. Philemon is a loving believer in whose house a church meets (vv. 1–2). The matter is Onesimus: once “useless” to Philemon, now “useful to you and to me” (v. 11); Paul made him a believer in prison and now sends him back. Paul does not command with apostolic authority but “for love’s sake I rather beg” (vv. 8–9): receive him, “no longer as a slave, but more than a slave, a beloved brother” (v. 16); if he owes anything, “put that to my account” (v. 18)."
  },
  outline: [
    { zh: "問安與感謝；為阿尼西母求腓利門；收納他如同收納我；信心與問安", en: "Greeting and thanks; the plea for Onesimus; receive him as me; confidence and greetings" }
  ],
  notes: {
    zh: "小提示：腓利門書幾乎沒有學者質疑它的作者是保羅。阿尼西母是否是逃跑的奴隸，信中並沒有明說（傳統這樣讀）；「不再是奴僕」是指身份（釋放）還是關係的改變，保羅沒有說清楚。這封信曾被不同的人用來為奴隸制度辯護，也曾被反奴隸制的人引用，這是需要誠實面對的歷史。阿尼西母也出現在歌羅西書 4:9，與腓利門同在歌羅西。",
    en: "Good to know: almost no scholar doubts that Paul wrote Philemon. Whether Onesimus was a runaway slave the letter does not state (tradition reads it so); whether “no longer a slave” means release or a change of relationship Paul does not make clear. The letter has been used both to defend slavery and by opponents of slavery, a history to face honestly. Onesimus also appears in Colossians 4:9, and Philemon was at Colossae."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "paul_to_philemon", book: "philemon", no: 1, kind: "person", type: "love", rarity: 6,
    zh: "寫信給腓利門的保羅", en: "Paul Writing to Philemon",
    tag: { zh: "寧可憑著愛心求你", en: "For Love’s Sake I Rather Beg" },
    role: { zh: "為基督被囚的保羅", en: "Paul, a prisoner of Christ Jesus" },
    ch: [1],
    passages: ["1:1-3", "1:8-9", "1:19"],
    moves: [
      { zh: "寧可憑著愛心求你", en: "I Rather Beg", ref: "1:9",
        dzh: "然而像我這有年紀的保羅，現在又是為基督耶穌被囚的，寧可憑著愛心求你，",
        den: "Yet for love’s sake I rather beg, being such a one as Paul, the aged, but also a prisoner of Jesus Christ." },
      { zh: "親筆寫的：我必償還", en: "In My Own Hand: I Will Repay", ref: "1:19",
        dzh: "我必償還，這是我保羅親筆寫的。",
        den: "I, Paul, write this with my own hand: I will repay it" }
    ],
    traits: [
      { k: "strength", zh: "他能放膽吩咐，卻選擇用愛心請求（1:8-9）", en: "He could command boldly but chooses to appeal in love (1:8–9)" },
      { k: "weakness", zh: "「有年紀」，又是囚犯（1:9）", en: "Aged, and a prisoner (1:9)" }
    ],
    lesson: {
      zh: "這是保羅書信中最個人的一封，但它也不是只寫給一個人：收信人包括腓利門、亞腓亞、亞基布，和「在你家的教會」（1-2 節），所以這封信會在教會裡被讀出來。保羅有權柄可以吩咐（8 節），他卻說：「寧可憑著愛心求你」（9 節）。他知道真正的善行必須是出於甘心，不是出於勉強（14 節）。",
      en: "This is the most personal of Paul’s letters, yet it is not written to one person alone: the recipients include Philemon, Apphia, Archippus and “the assembly in your house” (vv. 1–2), so it will be read in the church. Paul has authority to command (v. 8), yet says “for love’s sake I rather beg” (v. 9). He knows true goodness must be voluntary, not compelled (v. 14)."
    },
    quote: { ref: "1:9",
      zh: "寧可憑著愛心求你",
      en: "for love’s sake I rather beg" },
    keyVerses: ["1:1", "1:2", "1:8", "1:9", "1:10", "1:14", "1:19", "1:21"],
    intro: {
      zh: "「為基督耶穌被囚的保羅，同兄弟提摩太寫信給我們所親愛的同工腓利門。」（1:1）保羅在哪裡被囚，經文沒有說明（羅馬、以弗所或凱撒利亞）。阿尼西母也出現在歌羅西書 4:9，說他是「你們那裡的人」，所以腓利門在歌羅西。作者是保羅，是新約書信中最少被質疑的。",
      en: "“Paul, a prisoner of Christ Jesus, and Timothy our brother, to Philemon, our beloved fellow worker” (1:1). Where Paul was imprisoned the text does not say (Rome, Ephesus or Caesarea). Onesimus also appears in Colossians 4:9 as “one of you,” so Philemon was at Colossae. That Paul is the author is among the least questioned in the New Testament letters."
    },
    tip: {
      zh: "保羅被囚的地點（羅馬、以弗所或凱撒利亞）經文沒有說明；這封信的作者是保羅，幾乎沒有學者質疑。",
      en: "Where Paul was imprisoned (Rome, Ephesus or Caesarea) the text does not say; almost no scholar doubts that Paul wrote this letter."
    },
    related: ["philemon_beloved_coworker", "onesimus_my_child", "charge_it_to_my_account", "prepare_a_guest_room"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "philemon_beloved_coworker", book: "philemon", no: 2, kind: "person", type: "love", rarity: 4,
    zh: "腓利門", en: "Philemon",
    tag: { zh: "眾聖徒的心從你得了暢快", en: "The Hearts of the Saints Have Been Refreshed Through You" },
    role: { zh: "我們所親愛的同工（1:1-7）", en: "Our beloved fellow worker (1:1–7)" },
    ch: [1],
    names: ["腓利門", "亞腓亞", "亞基布"], enNames: ["Philemon", "Apphia", "Archippus"],
    moves: [
      { zh: "你的愛心和信心", en: "Your Love and Faith", ref: "1:5",
        dzh: "因聽說你的愛心並你向主耶穌和眾聖徒的信心。",
        den: "Hearing of your love, and of the faith which you have toward the Lord Jesus, and toward all the saints;" },
      { zh: "眾聖徒得了暢快", en: "The Saints Refreshed", ref: "1:7",
        dzh: "兄弟啊，我為你的愛心，大有快樂，大得安慰，因眾聖徒的心從你得了暢快。",
        den: "For we have much joy and comfort in your love, because the hearts of the saints have been refreshed through you, brother." }
    ],
    traits: [
      { k: "strength", zh: "家裡有一個教會（1:2）", en: "A church meets in his house (1:2)" },
      { k: "identity", zh: "「我們所親愛的同工」（1:1）", en: "“Our beloved fellow worker” (1:1)" }
    ],
    lesson: {
      zh: "保羅對腓利門的第一句話是感謝：聽說你的愛心並你向主耶穌和眾聖徒的信心（1:4-5）。他的家是一個教會的聚會處（1:2），他使眾聖徒的心得了暢快（1:7）。保羅把請求建立在這個名聲上：有這樣愛心的人，會怎樣對待阿尼西母？同一封信裡也提到亞腓亞和亞基布，亞基布被稱為「與我們同當兵的」。",
      en: "Paul’s first words to Philemon are thanks: hearing of his love and of the faith he has toward the Lord Jesus and all the saints (1:4–5). His house is a church’s meeting place (1:2), and he refreshed the hearts of the saints (1:7). Paul builds his request on that reputation: how will a man of such love treat Onesimus? The letter also names Apphia and Archippus, the latter “our fellow soldier.”"
    },
    quote: { ref: "1:7",
      zh: "眾聖徒的心從你得了暢快",
      en: "the hearts of the saints have been refreshed through you" },
    keyVerses: ["1:1", "1:2", "1:4", "1:5", "1:6", "1:7"],
    intro: {
      zh: "「我禱告的時候提到你，常為你感謝我的神；因聽說你的愛心並你向主耶穌和眾聖徒的信心。」（1:4-5）1:2 的「亞腓亞」和「亞基布」，常被推測為腓利門的妻子和兒子，但經文沒有說明。亞基布也出現在歌羅西書 4:17。",
      en: "“I thank my God always, making mention of you in my prayers, hearing of your love, and of the faith which you have toward the Lord Jesus, and toward all the saints” (1:4–5). “Apphia” and “Archippus” in 1:2 are often guessed to be Philemon’s wife and son, but the text does not say. Archippus also appears in Colossians 4:17."
    },
    tip: {
      zh: "亞腓亞是否是腓利門的妻子，亞基布是否是他的兒子，經文沒有說明，是常見的推測；亞基布也出現在歌羅西書 4:17。",
      en: "Whether Apphia was Philemon’s wife and Archippus his son the text does not say, a common guess; Archippus also appears in Colossians 4:17."
    },
    related: ["paul_to_philemon", "onesimus_my_child", "charge_it_to_my_account", "prepare_a_guest_room"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "onesimus_my_child", book: "philemon", no: 3, kind: "person", type: "faith", rarity: 5,
    zh: "阿尼西母", en: "Onesimus",
    tag: { zh: "不再是奴僕，乃是高過奴僕，是親愛的兄弟", en: "No Longer a Slave, but a Beloved Brother" },
    role: { zh: "腓利門家的奴隸（1:10-16）", en: "A slave of Philemon’s household (1:10–16)" },
    ch: [1],
    names: ["阿尼西母"], enNames: ["Onesimus"],
    moves: [
      { zh: "在捆鎖中所生的兒子", en: "My Child in My Chains", ref: "1:10",
        dzh: "就是為我在捆鎖中所生的兒子阿尼西母（就是有益處的意思）求你。",
        den: "I beg you for my child, whom I have become the father of in my chains, Onesimus," },
      { zh: "親愛的兄弟", en: "A Beloved Brother", ref: "1:16",
        dzh: "不再是奴僕，乃是高過奴僕，是親愛的兄弟。",
        den: "No longer as a slave, but more than a slave, a beloved brother," }
    ],
    traits: [
      { k: "strength", zh: "「從前與你沒有益處，但如今與你我都有益處」（1:11）：名字的雙關", en: "“Once useless to you, but now useful to you and to me” (1:11): a play on his name" },
      { k: "weakness", zh: "他欠腓利門的債（1:18）", en: "What he owes Philemon (1:18)" }
    ],
    lesson: {
      zh: "「阿尼西母」的意思是「有益處的」。保羅說他從前與腓利門沒有益處，如今與你我都有益處（1:11）。他是保羅在捆鎖中「所生的兒子」，保羅打發他回去，他是「我心上的人」（1:12）。保羅說他暫時離開腓利門，是「叫你永遠得著他」（1:15），並且「不再是奴僕，乃是高過奴僕，是親愛的兄弟」（1:16）。",
      en: "“Onesimus” means “useful.” Paul says he was useless to Philemon before, but now is useful to both (1:11). He is Paul’s “child… in my chains,” and Paul sends him back, “my own heart” (1:12). Paul says he was separated from Philemon for a while “that you would have him forever” (1:15), “no longer as a slave, but more than a slave, a beloved brother” (1:16)."
    },
    quote: { ref: "1:16",
      zh: "不再是奴僕，乃是高過奴僕，是親愛的兄弟",
      en: "no longer as a slave, but more than a slave, a beloved brother" },
    keyVerses: ["1:10", "1:11", "1:12", "1:13", "1:14", "1:15", "1:16", "1:18"],
    intro: {
      zh: "「就是為我在捆鎖中所生的兒子阿尼西母（就是有益處的意思）求你。他從前與你沒有益處，但如今與你我都有益處。」（1:10-11）傳統把阿尼西母讀為從腓利門逃走的奴隸，這封信沒有明說。歌羅西書 4:9 說他是「你們那裡的人」，與推基古同去。",
      en: "“I beg you for my child, whom I have become the father of in my chains, Onesimus, who once was useless to you, but now is useful to you and to me” (1:10–11). Tradition reads Onesimus as a slave who ran from Philemon; the letter does not say so. Colossians 4:9 says he is “one of you,” traveling with Tychicus."
    },
    tip: {
      zh: "阿尼西母是否是逃跑的奴隸，信中沒有明說（傳統這樣讀；也有學者主張他是來找保羅替他向主人說情，或由主人差來）；「不再是奴僕」是指身份的改變（釋放），還是關係的改變（在主裡是弟兄），保羅沒有說清楚；這封信曾被用來為奴隸制度辯護，也曾被反奴隸制的人引用，是需要誠實面對的歷史。",
      en: "Whether Onesimus was a runaway slave the letter does not state (tradition says so; some propose he came to Paul to intercede with his master, or was sent by him); whether “no longer a slave” means release or a change of relationship Paul does not make clear; the letter has been used to defend slavery and by opponents of slavery, a history to face honestly."
    },
    related: ["paul_to_philemon", "charge_it_to_my_account", "philemon_beloved_coworker", "prepare_a_guest_room"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "charge_it_to_my_account", book: "philemon", no: 4, kind: "other", type: "love", rarity: 5,
    zh: "都歸在我的帳上", en: "Put That to My Account",
    tag: { zh: "你若以我為同伴，就收納他，如同收納我一樣", en: "Receive Him as You Would Receive Me" },
    role: { zh: "保羅的擔保（1:17-19）", en: "Paul’s guarantee (1:17–19)" },
    ch: [1],
    passages: ["1:17-19"],
    moves: [
      { zh: "收納他如同收納我", en: "Receive Him as Me", ref: "1:17",
        dzh: "你若以我為同伴，就收納他，如同收納我一樣。",
        den: "If then you count me a partner, receive him as you would receive me." },
      { zh: "歸在我的帳上", en: "Put It to My Account", ref: "1:18",
        dzh: "他若虧負你，或欠你甚麼，都歸在我的帳上；",
        den: "But if he has wronged you at all, or owes you anything, put that to my account." }
    ],
    traits: [
      { k: "strength", zh: "親筆寫下「我必償還」（1:19）", en: "Writes in his own hand “I will repay” (1:19)" },
      { k: "identity", zh: "「連你自己也是虧欠於我」（1:19）：溫和的提醒", en: "“You owe to me even your own self” (1:19): a gentle reminder" }
    ],
    lesson: {
      zh: "保羅在這幾節做的，是站在阿尼西母的位置上：「收納他，如同收納我一樣」；「他若虧負你，或欠你甚麼，都歸在我的帳上」；「我必償還，這是我保羅親筆寫的」。這是一個擔保，也是一張簽了名的欠條。保羅又溫和地補了一句：連你自己的得救，也是欠我的。許多讀者把「歸在我的帳上」看作福音的縮影（基督替我們償還），這是常見的神學引申。",
      en: "In these verses Paul stands in Onesimus’s place: “receive him as you would receive me”; “if he has wronged you at all, or owes you anything, put that to my account”; “I, Paul, write this with my own hand: I will repay it.” It is a guarantee, a signed IOU. Paul adds gently that Philemon owes him even his own self. Many readers see “put that to my account” as a miniature of the gospel (Christ repaying for us), a common theological extension."
    },
    quote: { ref: "1:18",
      zh: "他若虧負你，或欠你甚麼，都歸在我的帳上",
      en: "if he has wronged you at all, or owes you anything, put that to my account" },
    keyVerses: ["1:17", "1:18", "1:19", "1:20"],
    intro: {
      zh: "「你若以我為同伴，就收納他，如同收納我一樣。」（1:17）「同伴」（koinonos）是夥伴、共同分享的人。1:19「我必償還，這是我保羅親筆寫的」，是在信上簽名的記號。保羅是否真的償還，這封信沒有後續。",
      en: "“If then you count me a partner, receive him as you would receive me” (1:17). “Partner” (koinonos) is one who shares in common. 1:19, “I, Paul, write this with my own hand: I will repay it,” is a signature-like pledge. Whether Paul actually repaid, the letter does not say."
    },
    tip: {
      zh: "許多讀者把「歸在我的帳上」看作福音的縮影（基督替我們償還債），這是常見的神學引申，不是保羅在這裡的明說；保羅是否真的償還，信中沒有後續。",
      en: "Many readers see “put it to my account” as a miniature of the gospel (Christ paying our debt), a common theological extension and not Paul’s explicit statement; whether he actually repaid the letter does not say."
    },
    related: ["onesimus_my_child", "paul_to_philemon", "prepare_a_guest_room", "philemon_beloved_coworker"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "prepare_a_guest_room", book: "philemon", no: 5, kind: "other", type: "harvest", rarity: 3,
    zh: "給我預備住處", en: "Prepare a Guest Room",
    tag: { zh: "知道你所要行的必過於我所說的", en: "You Will Do Even Beyond What I Say" },
    role: { zh: "信末的信心與問安（1:20-25）", en: "Confidence and greetings at the end (1:20–25)" },
    ch: [1],
    passages: ["1:20-25"],
    moves: [
      { zh: "使我的心得暢快", en: "Refresh My Heart", ref: "1:20",
        dzh: "兄弟啊，望你使我在主裡因你得快樂，並望你使我的心在基督裡得暢快。",
        den: "Yes, brother, let me have joy from you in the Lord. Refresh my heart in the Lord." },
      { zh: "給我預備住處", en: "Prepare a Guest Room", ref: "1:22",
        dzh: "此外你還要給我預備住處；因為我盼望藉著你們的禱告，必蒙恩到你們那裡去。",
        den: "Also, prepare a guest room for me, for I hope that through your prayers I will be restored to you." }
    ],
    traits: [
      { k: "strength", zh: "「深信你必順服」（1:21）：把信任放在對方身上", en: "“Having confidence in your obedience” (1:21): puts trust in the other" },
      { k: "weakness", zh: "他只是「盼望」被釋放，結果並不確定（1:22）", en: "He only “hopes” to be restored, the outcome uncertain (1:22)" }
    ],
    lesson: {
      zh: "信的結尾是信任：「我寫信給你，深信你必順服，知道你所要行的必過於我所說的」（1:21）。這句話可能只是一般性的信任，也可能暗示更多，但保羅沒有明說他要腓利門怎麼做。接著他說要「預備住處」，因為他盼望很快去拜訪：這是一個溫和的提醒，也是一個溫和的見證。最後是五位同工的問安，與歌羅西書 4:10-14 的人相同。",
      en: "The letter ends in trust: “Having confidence in your obedience, I write to you, knowing that you will do even beyond what I say” (v. 21). This may be general trust or may hint at more, but Paul does not say what he wants Philemon to do. Then he says “prepare a guest room,” since he hopes to visit: a gentle reminder and a gentle witness. Finally greetings from five co-workers, the same as in Colossians 4:10–14."
    },
    quote: { ref: "1:21",
      zh: "知道你所要行的必過於我所說的",
      en: "you will do even beyond what I say" },
    keyVerses: ["1:20", "1:21", "1:22", "1:23", "1:24", "1:25"],
    intro: {
      zh: "「兄弟啊，望你使我在主裡因你得快樂，並望你使我的心在基督裡得暢快。」（1:20）1:21「必過於我所說的」，是否暗示釋放阿尼西母，或讓他回到保羅身邊，經文沒有說明。1:23-24 的問安者：以巴弗（「與我同坐監的」）、馬可、亞里達古、底馬、路加，與歌羅西書 4:10-14 的名單大致相同。",
      en: "“Yes, brother, let me have joy from you in the Lord. Refresh my heart in the Lord” (1:20). Whether 1:21, “even beyond what I say,” hints at freeing Onesimus or having him return to Paul the text does not say. The greeters of 1:23–24 — Epaphras (“my fellow prisoner”), Mark, Aristarchus, Demas, Luke — largely match the list in Colossians 4:10–14."
    },
    tip: {
      zh: "「必過於我所說的」（1:21）是否暗示釋放阿尼西母，或讓他回到保羅身邊，經文沒有說明；這封信寫成之後的結果，聖經沒有記載。",
      en: "Whether “even beyond what I say” (1:21) hints at freeing Onesimus or returning him to Paul the text does not say; the outcome after the letter is not recorded in Scripture."
    },
    related: ["charge_it_to_my_account", "paul_to_philemon", "onesimus_my_child", "philemon_beloved_coworker"]
  }

);
