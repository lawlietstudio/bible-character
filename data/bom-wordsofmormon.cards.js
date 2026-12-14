// 摩爾門經人物卡 · 摩爾門語 (Words of Mormon) — book info + cards.
// Verse text comes from data/bom-wordsofmormon.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// (摩爾門, 摩羅乃, 便雅憫, 亞瑪力依 …).
// Flagged rather than decided: "a wise purpose" (1:7) — Latter-day Saint tradition links it to the lost 116 manuscript pages
// (Doctrine and Covenants 3 and 10), which the text itself does not mention; and the description of Benjamin's reign (1:12–18).

window.BOOKS.push({
  id: "bom-wordsofmormon",
  zh: "摩爾門語", en: "Words of Mormon", abbr: { zh: "摩語", en: "W of M" },
  order: 73, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Words of Mormon",
  enOnly: true, official: "w-of-m",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 1,
  fan: ["mormon_the_abridger", "a_wise_purpose", "king_benjamin_the_holy_man"],
  summary: {
    zh: "摩爾門語是全書的一道「接縫」：摩爾門在把紀錄交給兒子摩羅乃的時候（約主後 385 年），回頭解釋他自己是怎樣編寫這本書的。他說，他已經看過幾乎全部尼腓人的滅亡，並且從尼腓大片節錄了這份紀錄；在查考時，他找到小片（從雅各到便雅憫王），因為其中有關於基督來臨的預言，他覺得「對我是寶貴的」，就把小片放在他的紀錄裡，「為了一個智慧的目的」（1:3-7）。接著，他用幾節說明便雅憫王如何在內憂外患中，與先知們一起重建了國家的和平（1:12-18）。",
    en: "Words of Mormon is a seam in the book: as Mormon hands the record to his son Moroni (about AD 385), he looks back and explains how he put it together. He says he has witnessed almost all the destruction of the Nephites and has abridged this record from the plates of Nephi; searching the records he found the small plates (from Jacob to king Benjamin) and, because they contain prophecies of Christ’s coming, found them “choice unto me” and included them “for a wise purpose” (1:3–7). He then uses a few verses to tell how king Benjamin, with the prophets, restored peace to a land troubled within and without (1:12–18)."
  },
  outline: [
    { zh: "摩爾門的說明；小片；便雅憫王重建和平", en: "Mormon’s explanation; the small plates; king Benjamin restores peace" }
  ],
  notes: {
    zh: "小提示：摩爾門語放在小片（尼腓一書至奧姆乃書）之後、摩賽亞書之前，是摩爾門寫給讀者的說明，不屬於小片。摩爾門說，他把小片放進紀錄「為了一個智慧的目的」（1:7）；末世聖徒教會的傳統，把這句話連到約瑟·斯密早期翻譯時失去的 116 頁手稿（教義和聖約第 3、10 篇），但經文本身沒有提到這件事。",
    en: "Good to know: Words of Mormon sits after the small plates (1 Nephi to Omni) and before Mosiah; it is Mormon’s explanation to the reader and not part of the small plates. Mormon says he put the small plates into the record “for a wise purpose” (1:7); Latter-day Saint tradition links this to the 116 manuscript pages lost in Joseph Smith’s early translation (Doctrine and Covenants 3 and 10), though the text itself does not mention it."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "mormon_the_abridger", book: "bom-wordsofmormon", no: 1, kind: "person", type: "wisdom", rarity: 6,
    zh: "編寫者摩爾門", en: "Mormon the Abridger",
    tag: { zh: "我已經看見我的人民幾乎全部被毀", en: "I Have Witnessed Almost All the Destruction of My People" },
    role: { zh: "全書的編者，摩羅乃的父親（1:1-9）", en: "The book’s editor and Moroni’s father (1:1–9)" },
    ch: [1],
    passages: ["1:1-2", "1:8-9"],
    moves: [
      { zh: "把紀錄交給兒子摩羅乃", en: "Delivering the Record to Moroni", ref: "1:1",
        dzh: "我摩爾門就要把我所作的紀錄交到我兒子摩羅乃手裡；我已經看見我的人民尼腓人幾乎全部被毀滅。",
        den: "I, Mormon, being about to deliver up the record which I have been making into the hands of my son Moroni" },
      { zh: "為弟兄祈求", en: "My Prayer Is Concerning My Brethren", ref: "1:8",
        dzh: "我向神的禱告，是為我的弟兄，願他們再次認識神，就是基督的救贖。",
        den: "my prayer to God is concerning my brethren, that they may once again come to the knowledge of God, yea, the redemption of Christ" }
    ],
    traits: [
      { k: "strength", zh: "親眼見證民族的終結，仍把紀錄交下去、仍為弟兄祈求（1:1、8）", en: "Witnesses his people’s end yet hands the record on and prays for his brethren (1:1, 8)" },
      { k: "weakness", zh: "他承認：「我不知道一切的事」（1:7）", en: "He admits: “I do not know all things” (1:7)" }
    ],
    lesson: {
      zh: "摩爾門語是全書最個人的一段。摩爾門在要把紀錄交給兒子摩羅乃的時候，說：「我已經看見我人民尼腓人幾乎全部被毀滅」（1:1）；他在基督降生之後好幾百年，把紀錄交給兒子，而且「我猜想他會看見我的人民完全被毀滅」（1:2）。他最大的願望是：「但願神使他能存活，使他能寫一點關於他們的事，也寫一點關於基督的事，也許有一天，對他們有益」（1:2）。他向神的禱告，「是為我的弟兄，願他們再次認識神，就是基督的救贖；願他們再次成為一個悅人的民族」（1:8）。這是一個父親，在民族的末日前，所留下的最後託付。",
      en: "Words of Mormon is the book’s most personal passage. As Mormon is about to hand the record to his son Moroni, he says, “I have witnessed almost all the destruction of my people, the Nephites” (1:1); it is “many hundred years after the coming of Christ” and “it supposeth me that he will witness the entire destruction of my people” (1:2). His greatest wish: “may God grant that he may survive them, that he may write somewhat concerning them, and somewhat concerning Christ, that perhaps some day it may profit them” (1:2). His prayer to God is “concerning my brethren, that they may once again come to the knowledge of God, yea, the redemption of Christ; that they may once again be a delightsome people” (1:8). It is a father’s last trust before his people’s end."
    },
    quote: { ref: "1:1",
      zh: "我已經看見我的人民尼腓人幾乎全部被毀滅",
      en: "I have witnessed almost all the destruction of my people, the Nephites" },
    keyVerses: ["1:1", "1:2", "1:7", "1:8", "1:9"],
    intro: {
      zh: "「我已經看見我的人民尼腓人幾乎全部被毀滅。」（1:1）書名「摩爾門經」就是以他命名。他是摩羅乃的父親，約主後四世紀的人；全書大部分是他節錄的（摩賽亞書至尼腓四書），後面還有他自己寫的摩爾門書。「悅人的民族」（delightsome people）一詞，在 1:8 與尼腓二書 5:21-24 都出現過，後者與膚色有關；這個詞的含義與歷史上的誤讀，近年在末世聖徒教會中被認真討論。",
      en: "“I have witnessed almost all the destruction of my people, the Nephites” (1:1). The book is named for him. He is Moroni’s father, a man of the fourth century AD; most of the book is his abridgment (Mosiah to 4 Nephi), followed by the Book of Mormon he wrote himself. “Delightsome people” appears both in 1:8 and 2 Nephi 5:21–24, the latter tied to skin color; the term’s meaning and its misreadings in history have been seriously discussed in recent years within the Latter-day Saint church."
    },
    tip: {
      zh: "書名「摩爾門經」以他命名；「悅人的民族」一詞與尼腓二書 5:21-24 有關，其含義與歷史上的誤讀，近年在末世聖徒教會中被認真討論。",
      en: "The book is named for him; “delightsome people” relates to 2 Nephi 5:21–24, and its meaning and historical misreadings have been seriously discussed within the Latter-day Saint church."
    },
    related: ["a_wise_purpose", "the_plates_handed_down", "king_benjamin_the_holy_man", "false_christs_and_prophets"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "a_wise_purpose", book: "bom-wordsofmormon", no: 2, kind: "other", type: "vision", rarity: 4,
    zh: "一個智慧的目的", en: "A Wise Purpose",
    tag: { zh: "我不知道一切的事，但主知道", en: "I Do Not Know All Things; but the Lord Knoweth" },
    role: { zh: "為何收入小片（1:3-7）", en: "Why the small plates are included (1:3–7)" },
    ch: [1],
    passages: ["1:3-7"],
    moves: [
      { zh: "我找到了這些頁片", en: "I Found These Plates", ref: "1:3",
        dzh: "我從尼腓的頁片節錄到便雅憫王，又在紀錄中找到小片，上面記載雅各到便雅憫王的先知，與許多尼腓的話。",
        den: "I found these plates, which contained this small account of the prophets, from Jacob down to the reign of this king Benjamin" },
      { zh: "為了智慧的目的", en: "For a Wise Purpose", ref: "1:7",
        dzh: "我這樣做是為了一個智慧的目的；我不知道一切的事，但主知道將要來的一切事。",
        den: "I do this for a wise purpose; for thus it whispereth me, according to the workings of the Spirit of the Lord which is in me." }
    ],
    traits: [
      { k: "strength", zh: "他承認自己的有限：「我不知道一切的事」，卻信靠主知道（1:7）", en: "He admits his limits, “I do not know all things,” yet trusts the Lord does (1:7)" },
      { k: "weakness", zh: "「智慧的目的」是什麼，經文本身沒有說明（1:7）", en: "What the “wise purpose” is the text itself does not say (1:7)" }
    ],
    lesson: {
      zh: "摩爾門解釋說，他從尼腓大片節錄到便雅憫王的時候，在手上的紀錄中，找到了小片：「上面有這些先知的簡短紀錄，從雅各到便雅憫王，也有許多尼腓的話」（1:3）。這些頁片「使我歡喜，因為其中有關於基督來臨的預言」（1:4）。他決定把它們與自己的紀錄放在一起，「因為它們對我是寶貴的」（1:6）。他說：「我這樣做是為了一個智慧的目的；我心中的主的靈這樣告訴我。我不知道一切的事，但主知道一切將要來的事；所以，祂在我裡面作工，要按著祂的旨意行」（1:7）。末世聖徒教會的傳統把這個「智慧的目的」，連到約瑟·斯密翻譯時遺失的一百一十六頁手稿，這是經文本身沒有提到的。",
      en: "Mormon explains that, as he abridged the plates of Nephi down to Benjamin’s reign, he searched the records in his hands and found the small plates, “this small account of the prophets, from Jacob down to the reign of this king Benjamin, and also many of the words of Nephi” (1:3). They pleased him “because of the prophecies of the coming of Christ” (1:4). He decides to put them with his own record, “for they are choice unto me” (1:6). He says, “I do this for a wise purpose; for thus it whispereth me, according to the workings of the Spirit of the Lord which is in me. And now, I do not know all things; but the Lord knoweth all things which are to come; wherefore, he worketh in me to do according to his will” (1:7). Latter-day Saint tradition links this “wise purpose” to the 116 manuscript pages lost in Joseph Smith’s translation, something the text itself does not mention."
    },
    quote: { ref: "1:7",
      zh: "我這樣做是為了一個智慧的目的；我心中的主的靈這樣告訴我",
      en: "I do this for a wise purpose; for thus it whispereth me, according to the workings of the Spirit of the Lord which is in me" },
    keyVerses: ["1:3", "1:4", "1:5", "1:6", "1:7"],
    intro: {
      zh: "「我這樣做是為了一個智慧的目的。」（1:7）末世聖徒教會的傳統（教義和聖約第 3、10 篇）把這句話連到 1828 年約瑟·斯密與馬丁·哈里斯遺失的 116 頁手稿；教會外的讀者則視為書中對自身編纂方式的一種解釋。經文本身只說：這是摩爾門受聖靈感動所作的決定。",
      en: "“I do this for a wise purpose” (1:7). Latter-day Saint tradition (Doctrine and Covenants 3 and 10) links this to the 116 manuscript pages lost in 1828 by Joseph Smith and Martin Harris; readers outside the Church see it as the book’s explanation of its own compilation. The text itself says only that this was Mormon’s decision, prompted by the Spirit."
    },
    tip: {
      zh: "末世聖徒教會的傳統把這句話連到 1828 年遺失的 116 頁手稿，教會外的讀者視為書中對自身編纂方式的解釋；經文本身只說這是摩爾門受聖靈感動所作的決定。",
      en: "Latter-day Saint tradition links this to the 116 pages lost in 1828, while readers outside the Church see it as the book’s explanation of its own compilation; the text itself says only it was Mormon’s decision, prompted by the Spirit."
    },
    related: ["mormon_the_abridger", "the_plates_handed_down", "king_benjamin_the_holy_man", "false_christs_and_prophets"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "the_plates_handed_down", book: "bom-wordsofmormon", no: 3, kind: "other", type: "faith", rarity: 3,
    zh: "代代相傳的頁片", en: "The Plates Handed Down",
    tag: { zh: "我向神禱告，願它們被保存", en: "I Pray to God That They May Be Preserved" },
    role: { zh: "從便雅憫到摩爾門（1:10-11）", en: "From Benjamin to Mormon (1:10–11)" },
    ch: [1],
    passages: ["1:10-11"],
    moves: [
      { zh: "放在一起保存", en: "Put with the Other Plates", ref: "1:10",
        dzh: "亞瑪力依把這些頁片交給便雅憫王之後，他把它們與其他頁片放在一起，那些頁片是代代相傳的。",
        den: "after Amaleki had delivered up these plates into the hands of king Benjamin, he took them and put them with the other plates" },
      { zh: "我向神禱告，願它們被保存", en: "I Pray to God That They May Be Preserved", ref: "1:11",
        dzh: "它們從便雅憫王一代代傳下，直到落到我手中；我摩爾門向神禱告，願它們從此被保存。",
        den: "And I, Mormon, pray to God that they may be preserved from this time henceforth." }
    ],
    traits: [
      { k: "strength", zh: "一份紀錄靠許多代人的手傳下來（1:10-11）", en: "A record survives through the hands of many generations (1:10–11)" },
      { k: "weakness", zh: "能否被保存，也要靠祈求，因為危險始終在（1:11）", en: "Whether it is preserved also depends on prayer, because danger is constant (1:11)" }
    ],
    lesson: {
      zh: "這一小段交代了頁片的流傳：亞瑪力依把小片交給便雅憫王之後，便雅憫把它們與其他頁片放在一起，「這些頁片是從王傳到王，一代傳一代，直到落在我手裡」（1:10-11）。摩爾門的反應很簡單：「我摩爾門向神禱告，願它們從此以後被保存」（1:11）。他接著說，他知道它們會被保存，因為「在這些頁片上，有給我的人民許多偉大的預言」（1:11）。一份紀錄，靠一代一代人的手傳下來；而最後一位交託的人，用禱告把它託付給神。",
      en: "This short passage accounts for the plates’ transmission: after Amaleki delivers the small plates to king Benjamin, Benjamin “put them with the other plates … which were handed down by the kings, from generation to generation until they have fallen into my hands” (1:10–11). Mormon’s response is simple: “And I, Mormon, pray to God that they may be preserved from this time henceforth” (1:11). He adds that he knows they will be preserved, because these plates carry great prophecies. A record survives through generations of hands; and the last to be entrusted places it in God’s hands by prayer."
    },
    quote: { ref: "1:11",
      zh: "我摩爾門向神禱告，願它們從此以後被保存",
      en: "I, Mormon, pray to God that they may be preserved from this time henceforth" },
    keyVerses: ["1:10", "1:11"],
    intro: {
      zh: "「我摩爾門向神禱告，願它們從此以後被保存。」（1:11）這一小段說明，摩爾門手上的頁片不只有一套：小片、大片，與其他的紀錄。「大片」「小片」的區別，與尼腓一書 9 章呼應。",
      en: "“I, Mormon, pray to God that they may be preserved from this time henceforth” (1:11). The passage shows that Mormon had more than one set of plates: small plates, large plates and other records. The large/small distinction echoes 1 Nephi 9."
    },
    tip: {
      zh: "這一小段說明摩爾門手上的頁片不只有一套；「大片」「小片」的區別與尼腓一書 9 章呼應。",
      en: "The passage shows Mormon had more than one set of plates; the large/small distinction echoes 1 Nephi 9."
    },
    related: ["a_wise_purpose", "mormon_the_abridger", "king_benjamin_the_holy_man", "false_christs_and_prophets"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "king_benjamin_the_holy_man", book: "bom-wordsofmormon", no: 4, kind: "person", type: "power", rarity: 4,
    zh: "聖潔的便雅憫王", en: "King Benjamin, a Holy Man",
    tag: { zh: "他用公義治理他的人民", en: "He Did Reign over His People in Righteousness" },
    role: { zh: "在內憂外患中重建和平（1:12-18）", en: "Restoring peace amid troubles within and without (1:12–18)" },
    ch: [1],
    passages: ["1:12-14", "1:17-18"],
    moves: [
      { zh: "他是個聖潔的人", en: "A Holy Man", ref: "1:17",
        dzh: "便雅憫王是個聖潔的人，他用公義治理他的人民；地上有許多聖潔的人，他們以能力和權柄傳講神的話。",
        den: "king Benjamin was a holy man, and he did reign over his people in righteousness; and there were many holy men in the land" },
      { zh: "再次建立和平", en: "He Did Once More Establish Peace", ref: "1:18",
        dzh: "便雅憫王與先知們用盡全身的力氣和整個靈魂，再一次在地上建立了和平。",
        den: "king Benjamin, by laboring with all the might of his body and the faculty of his whole soul, and also the prophets, did once more establish peace in the land." }
    ],
    traits: [
      { k: "strength", zh: "用「全身的力氣和整個靈魂」勞苦，與先知們同工（1:18）", en: "Labored “with all the might of his body and the faculty of his whole soul,” with the prophets (1:18)" },
      { k: "weakness", zh: "他的統治有「爭端」，並有拉曼人的入侵（1:12-13）", en: "His reign had “contentions” and a Lamanite invasion (1:12–13)" }
    ],
    lesson: {
      zh: "摩爾門用幾節描述便雅憫王：他的人民中間有爭端（1:12），拉曼人的軍隊從尼腓地下來攻擊，他召集軍隊抵擋，「在主的力量裡」殺了許多拉曼人，把他們趕出境外（1:13-14）。除了外患，還有內憂：假基督、假先知、假傳道人與教師，被「照他們的罪行」懲罰（1:15-16）。便雅憫「是個聖潔的人，他用公義治理他的人民」，地上有許多聖潔的人，傳講神的話「有能力、有權柄」，甚至「因為人民硬著頸項，就說話很嚴厲」（1:17）。便雅憫「與先知們一同，用盡全身的力氣和整個靈魂，再一次在地上建立了和平」（1:18）。這為下一卷摩賽亞書中他的偉大講章做了鋪陳。",
      en: "Mormon describes king Benjamin in a few verses: there were contentions among his people (1:12); the Lamanite armies came down from the land of Nephi, he gathered his armies, and “in the strength of the Lord” they slew many and drove them out (1:13–14). Beyond the outer threat there was the inner: false Christs, false prophets, false preachers and teachers, punished “according to their crimes” (1:15–16). Benjamin “was a holy man, and he did reign over his people in righteousness,” and there were many holy men who spoke the word of God “with power and with authority” and even “used much sharpness because of the stiffneckedness of the people” (1:17). Benjamin, “by laboring with all the might of his body and the faculty of his whole soul, and also the prophets, did once more establish peace in the land” (1:18). It sets the stage for his great address in the next book, Mosiah."
    },
    quote: { ref: "1:17",
      zh: "便雅憫王是個聖潔的人，他用公義治理他的人民",
      en: "king Benjamin was a holy man, and he did reign over his people in righteousness" },
    keyVerses: ["1:12", "1:13", "1:14", "1:17", "1:18"],
    intro: {
      zh: "「便雅憫王是個聖潔的人，他用公義治理他的人民。」（1:17）便雅憫王的故事在摩賽亞書 1–6 章展開，他的講章（摩賽亞書 2–5 章）是全書最著名的講章之一。他是摩賽亞一世的兒子，也是摩賽亞二世的父親。",
      en: "“King Benjamin was a holy man, and he did reign over his people in righteousness” (1:17). His story unfolds in Mosiah 1–6, and his address (Mosiah 2–5) is among the book’s best-known sermons. He is son of Mosiah I and father of Mosiah II."
    },
    tip: {
      zh: "便雅憫王的故事在摩賽亞書 1–6 章展開，他的講章是全書最著名的講章之一；他是摩賽亞一世的兒子，也是摩賽亞二世的父親。",
      en: "Benjamin’s story unfolds in Mosiah 1–6, and his address is among the book’s best-known sermons; he is son of Mosiah I and father of Mosiah II."
    },
    related: ["mormon_the_abridger", "false_christs_and_prophets", "the_plates_handed_down", "a_wise_purpose"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "false_christs_and_prophets", book: "bom-wordsofmormon", no: 5, kind: "other", type: "scheme", rarity: 3,
    zh: "假基督與假先知", en: "False Christs and False Prophets",
    tag: { zh: "他們的口被封住，並照罪行受罰", en: "Their Mouths Had Been Shut, and They Punished According to Their Crimes" },
    role: { zh: "便雅憫時代的內部混亂（1:15-16）", en: "The internal disorder of Benjamin’s time (1:15–16)" },
    ch: [1],
    passages: ["1:15-16"],
    moves: [
      { zh: "假基督", en: "False Christs", ref: "1:15",
        dzh: "有假基督出現，他們的口被封住，並照著他們的罪行受了懲罰。",
        den: "after there had been false Christs, and their mouths had been shut, and they punished according to their crimes" },
      { zh: "假先知、假傳道人", en: "False Prophets and Preachers", ref: "1:16",
        dzh: "又有假先知、假傳道人與假教師在人民中間，他們也都照罪行受了懲罰。",
        den: "after there had been false prophets, and false preachers and teachers among the people, and all these having been punished according to their crimes" }
    ],
    traits: [
      { k: "strength", zh: "社會有辨別與懲罰假教導的機制（1:15-16）", en: "Society had ways to discern and punish false teaching (1:15–16)" },
      { k: "weakness", zh: "「懲罰」怎麼進行，經文沒有說，而「口被封住」的說法令人不安", en: "How the punishment was carried out is not said, and “mouths shut” is uncomfortable" }
    ],
    lesson: {
      zh: "在便雅憫王的日子，除了拉曼人的入侵，還有內部的混亂：「假基督」出現，「他們的口被封住，並照著他們的罪行受了懲罰」（1:15）；接著還有「假先知、假傳道人與假教師」，也「都照著罪行受了懲罰」，並且有許多爭端，有許多人離開，去投奔拉曼人（1:16）。摩爾門用這個混亂的背景，說明為甚麼需要便雅憫王與眾先生的「用盡全身的力氣」（1:18）。這兩節也讓讀者看到：書中的社會對宗教權威有嚴格的看法，這是一個值得讀者自己思考、也可能有不同評價的地方。",
      en: "In Benjamin’s days besides the Lamanite invasion there was inner disorder: “false Christs” appeared, “their mouths had been shut, and they punished according to their crimes” (1:15); then “false prophets, and false preachers and teachers,” also “punished according to their crimes,” with much contention and many who left to join the Lamanites (1:16). Mormon uses this disorder as the background for why Benjamin and the prophets had to labor “with all the might of his body” (1:18). The two verses also show readers that the book’s society took a strict view of religious authority, a point readers may weigh for themselves and judge differently."
    },
    quote: { ref: "1:15",
      zh: "他們的口被封住，並照著他們的罪行受了懲罰",
      en: "there had been false Christs, and their mouths had been shut, and they punished according to their crimes" },
    keyVerses: ["1:15", "1:16"],
    intro: {
      zh: "「他們的口被封住，並照著他們的罪行受了懲罰。」（1:15）「假基督」的說法與馬太福音 24:24 相近。這兩節說到的「懲罰」，書中沒有說明是由誰執行、如何執行；後面的摩賽亞書、阿爾瑪書中，對宗教與法律的關係有更多討論。",
      en: "“Their mouths had been shut, and they punished according to their crimes” (1:15). “False Christs” is close to Matthew 24:24. The “punished” of these two verses is not explained as to who carried it out or how; later books (Mosiah, Alma) discuss the relation of religion and law more."
    },
    tip: {
      zh: "「假基督」的說法與馬太福音 24:24 相近；這兩節說到的「懲罰」，書中沒有說明由誰執行、如何執行；後面的摩賽亞書、阿爾瑪書有更多討論。",
      en: "“False Christs” is close to Matthew 24:24; the book does not say who carried out the “punished” or how; Mosiah and Alma discuss it more."
    },
    related: ["king_benjamin_the_holy_man", "mormon_the_abridger", "a_wise_purpose", "the_plates_handed_down"]
  }

);
