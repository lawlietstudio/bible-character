// 摩爾門經人物卡 · 以挪士書 (Enos) — book info + cards.
// Verse text comes from data/bom-enos.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage.
// Flagged rather than decided: the book's Nephite-side description of the Lamanites (1:20), and "faith in Christ, whom thou hast
// never before heard nor seen" (1:8) — a Christ named centuries before his birth.

window.BOOKS.push({
  id: "bom-enos",
  zh: "以挪士書", en: "Enos", abbr: { zh: "以", en: "Enos" },
  order: 70, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Enos",
  enOnly: true, official: "enos",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 1,
  fan: ["enos_son_of_jacob", "sins_forgiven", "preserve_the_records"],
  summary: {
    zh: "以挪士書只有一章，是雅各的兒子以挪士的紀錄。他說，他去森林打獵，想起父親常說的永生與聖徒的喜樂，這些話沉入他心裡，他就跪下向創造主禱告，整天整夜地「掙扎」，直到有聲音對他說：「以挪士，你的罪赦免了」（1:5）。得到赦免之後，他先為尼腓人祈禱，後來又為拉曼人祈禱，並求神保存紀錄，使它有一天能到拉曼人手中。他在書的末尾，說自己已經一百七十九歲，將要「去我安息的地方，就是與我的救贖主同在」（1:27）。",
    en: "Enos is one chapter, the record of Jacob’s son Enos. He says he went hunting in the forest, remembered what his father had often said about eternal life and the joy of the saints, and that those words sank into his heart; he knelt before his Maker and “wrestled” in prayer all day and into the night until a voice said, “Enos, thy sins are forgiven thee” (1:5). Forgiven, he first prays for the Nephites, then for the Lamanites, and asks God to preserve the records so that someday they will come to the Lamanites. At the end, aged a hundred and seventy-nine years, he says he will soon “go to the place of my rest, which is with my Redeemer” (1:27)."
  },
  outline: [
    { zh: "以挪士的掙扎；罪蒙赦免；為尼腓人與拉曼人祈求；保存紀錄；告別", en: "Enos’s wrestle; sins forgiven; prayer for the Nephites and the Lamanites; the records preserved; farewell" }
  ],
  notes: {
    zh: "小提示：以挪士書只有 27 節，卻是摩爾門經中最著名的「禱告」故事之一，常被用來說明「靈裡的掙扎」。書中對拉曼人的描述（1:20）是尼腓人一方的敘述，帶有偏見的色彩，需要小心讀；全書的另一方面是，以挪士為拉曼人祈禱，並求神保存紀錄，使拉曼人日後得到。",
    en: "Good to know: Enos has only 27 verses yet is one of the best-known prayer stories in the Book of Mormon, often used to describe “wrestling in spirit.” The book’s description of the Lamanites (1:20) is from the Nephite side and carries the color of prejudice, so read it carefully; the other side of the book is that Enos prays for the Lamanites and asks that the records be preserved so the Lamanites may one day receive them."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "enos_son_of_jacob", book: "bom-enos", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "雅各的兒子以挪士", en: "Enos, Son of Jacob",
    tag: { zh: "父親的話沉入我心裡", en: "My Father’s Words Sunk Deep into My Heart" },
    role: { zh: "禱告的人，記錄的守護者（以挪士書）", en: "The man who prayed, keeper of the record (the Book of Enos)" },
    ch: [1],
    passages: ["1:1-3", "1:19", "1:25-27"],
    moves: [
      { zh: "父親教導我", en: "My Father Taught Me", ref: "1:1",
        dzh: "我以挪士知道我父親是個公正的人，因為他用他的語言，也用主的栽培與勸戒教導我。",
        den: "I, Enos, knowing my father that he was a just man—for he taught me in his language, and also in the nurture and admonition of the Lord" },
      { zh: "在人民中說預言", en: "Prophesying Among the People", ref: "1:19",
        dzh: "我以挪士在尼腓人中間行走，預言將來的事，見證我所聽見和看見的。",
        den: "I, Enos, went about among the people of Nephi, prophesying of things to come, and testifying of the things which I had heard and seen." }
    ],
    traits: [
      { k: "strength", zh: "把父親的話放在心裡，並親自去求問（1:3-4）", en: "Kept his father’s words in his heart and went to ask for himself (1:3–4)" },
      { k: "weakness", zh: "他自己說，他有過「罪」與「罪咎」，需要被赦免（1:2、6）", en: "By his own account he had “sins” and “guilt” and needed forgiveness (1:2, 6)" }
    ],
    lesson: {
      zh: "以挪士是雅各的兒子，他的故事從一個很平常的日子開始：他進入森林打獵。就在那時，「我常聽我父親說起永生與聖徒的喜樂，這些話沉入我心裡」（1:3）。他的父親教他的是話語與主的栽培；他自己則要走一遍自己的路：「我要告訴你們，我在神面前經歷的掙扎，在我罪被赦免之前」（1:2）。他的一生很長，書的結尾，他說已經一百七十九年（1:25）。這一卷書很短，卻是關於一個父親的話，如何在孩子身上結果的小見證。",
      en: "Enos is Jacob’s son, and his story begins on a very ordinary day: he goes hunting in the forest. Then “the words which I had often heard my father speak concerning eternal life, and the joy of the saints, sunk deep into my heart” (1:3). His father taught him words and the Lord’s nurture; he must walk his own road: “I will tell you of the wrestle which I had before God, before I received a remission of my sins” (1:2). His life is long; at the book’s end he says a hundred and seventy-nine years have passed (1:25). The book is short, yet a small witness to how a father’s words bear fruit in a child."
    },
    quote: { ref: "1:3",
      zh: "我常聽我父親說起永生與聖徒的喜樂，這些話沉入我心裡",
      en: "the words which I had often heard my father speak concerning eternal life, and the joy of the saints" },
    keyVerses: ["1:1", "1:2", "1:3", "1:19", "1:25", "1:26"],
    intro: {
      zh: "「我常聽我父親說起永生與聖徒的喜樂，這些話沉入我心裡。」（1:3）以挪士是雅各書結尾時接過頁片的人（雅各書 7:27）。他的名字與創世記 5 章的以挪士（亞當的孫子）同音，但是不同的人。",
      en: "“The words which I had often heard my father speak concerning eternal life, and the joy of the saints, sunk deep into my heart” (1:3). Enos is the one who takes the plates at the end of Jacob (Jacob 7:27). His name sounds like Genesis 5’s Enos (Adam’s grandson), but he is a different person."
    },
    tip: {
      zh: "以挪士是雅各書結尾時接過頁片的人；他的名字與創世記 5 章的以挪士（亞當的孫子）同音，但是不同的人。",
      en: "Enos is the one who takes the plates at the end of Jacob; his name sounds like Genesis 5’s Enos (Adam’s grandson), but he is a different person."
    },
    related: ["mighty_prayer", "sins_forgiven", "preserve_the_records", "rest_with_my_redeemer"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "mighty_prayer", book: "bom-enos", no: 2, kind: "other", type: "power", rarity: 4,
    zh: "整日整夜的禱告", en: "Mighty Prayer",
    tag: { zh: "我的靈魂飢餓", en: "And My Soul Hungered" },
    role: { zh: "森林中的掙扎（1:2-4）", en: "The wrestle in the forest (1:2–4)" },
    ch: [1],
    passages: ["1:2-4"],
    moves: [
      { zh: "在神面前的掙扎", en: "The Wrestle Before God", ref: "1:2",
        dzh: "我要告訴你們，我在神面前經歷的掙扎，在我罪被赦免之前。",
        den: "I will tell you of the wrestle which I had before God, before I received a remission of my sins." },
      { zh: "整日整夜", en: "All the Day Long", ref: "1:4",
        dzh: "我整天向祂呼求；夜晚來了，我還是高聲呼求。",
        den: "all the day long did I cry unto him; yea, and when the night came I did still raise my voice" }
    ],
    traits: [
      { k: "strength", zh: "他的禱告不是一句話，而是一整天的堅持（1:4）", en: "His prayer is not one sentence but a whole day’s persistence (1:4)" },
      { k: "weakness", zh: "他自己說這是一場「掙扎」，禱告並不輕鬆（1:2）", en: "He calls it a “wrestle”; prayer was not easy (1:2)" }
    ],
    lesson: {
      zh: "以挪士用了一個很有力的詞：掙扎（wrestle）。他在森林中，因為想起父親的話，「我的靈魂飢餓，我就跪在我的創造者面前，為我自己的靈魂，用大力的禱告與懇求向祂呼求」（1:4），「整天向祂呼求；夜晚來了，我還是高聲呼求，直到聲音能傳到諸天」。這幅圖畫與創世記 32 章雅各在雅博渡口的摔跤有可比之處，也與詩篇的許多呼求相近。書中沒有說這樣的禱告是每個人必須的方式；它說的是一個人，在極度渴求的時刻，沒有放棄。",
      en: "Enos uses a strong word: wrestle. In the forest, remembering his father’s words, “my soul hungered; and I kneeled down before my Maker, and I cried unto him in mighty prayer and supplication for mine own soul; and all the day long did I cry unto him; yea, and when the night came I did still raise my voice high that it reached the heavens” (1:4). The picture is comparable to Jacob’s wrestling at the Jabbok in Genesis 32 and to many cries in the Psalms. The book does not say everyone must pray this way; it tells of one man who, in a moment of intense need, did not give up."
    },
    quote: { ref: "1:4",
      zh: "我跪在我的創造者面前，用大力的禱告與懇求，為我自己的靈魂向祂呼求",
      en: "I kneeled down before my Maker, and I cried unto him in mighty prayer and supplication for mine own soul" },
    keyVerses: ["1:2", "1:3", "1:4"],
    intro: {
      zh: "「我跪在我的創造者面前，用大力的禱告與懇求，為我自己的靈魂向祂呼求。」（1:4）這個故事常被信徒當作「誠心禱告」的典範，也有人指出，這是一個特別的時刻，不是每次禱告的標準。「掙扎」的比喻與創世記 32 章、羅馬書 15:30 相近。",
      en: "“I kneeled down before my Maker, and I cried unto him in mighty prayer and supplication for mine own soul” (1:4). Believers often hold this story up as a model of earnest prayer; others note it is a special moment, not the standard for every prayer. The “wrestle” image is close to Genesis 32 and Romans 15:30."
    },
    tip: {
      zh: "這個故事常被信徒當作「誠心禱告」的典範，也有人指出這是一個特別的時刻，不是每次禱告的標準；「掙扎」的比喻與創世記 32 章、羅馬書 15:30 相近。",
      en: "Believers often hold this story up as a model of earnest prayer, while others note it is a special moment; the “wrestle” image is close to Genesis 32 and Romans 15:30."
    },
    related: ["enos_son_of_jacob", "sins_forgiven", "prayer_for_his_brethren", "preserve_the_records"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "sins_forgiven", book: "bom-enos", no: 3, kind: "other", type: "love", rarity: 5,
    zh: "你的罪赦免了", en: "Thy Sins Are Forgiven",
    tag: { zh: "因為你對基督的信心", en: "Because of Thy Faith in Christ" },
    role: { zh: "聲音臨到以挪士（1:5-8）", en: "The voice comes to Enos (1:5–8)" },
    ch: [1],
    passages: ["1:5-8"],
    moves: [
      { zh: "我知道神不能說謊", en: "God Could Not Lie", ref: "1:6",
        dzh: "我以挪士知道神不能說謊；所以我的罪咎就被掃除了。",
        den: "I, Enos, knew that God could not lie; wherefore, my guilt was swept away." },
      { zh: "因為你的信心", en: "Thy Faith Hath Made Thee Whole", ref: "1:8",
        dzh: "祂說：因為你對基督的信心，你從來沒有聽過、也沒有見過祂；你的信心使你得痊癒。",
        den: "Because of thy faith in Christ, whom thou hast never before heard nor seen." }
    ],
    traits: [
      { k: "strength", zh: "他立刻知道：「我的罪咎被掃除了」（1:6）", en: "He knows at once: “my guilt was swept away” (1:6)" },
      { k: "weakness", zh: "這一段是以挪士的個人經歷，書中沒有說明所有人都會同樣經歷", en: "This is Enos’s personal experience; the book does not say all will experience it the same way" }
    ],
    lesson: {
      zh: "整天整夜的禱告之後，有一個聲音臨到以挪士：「以挪士，你的罪赦免了，你必蒙福」（1:5）。他的反應很簡單：「我以挪士知道神不能說謊；所以我的罪咎就被掃除了」（1:6）。他問：「主啊，這是怎麼成就的？」回答是：「因為你對基督的信心……你的信心使你得痊癒」（1:7-8）。這個回答很值得注意：在基督降生許多世紀以前，書中的人已經把赦罪與基督連在一起。這是摩爾門經對「信基督」的一個核心主張：基督的救恩，對降生以前的人也有效。",
      en: "After the day-and-night prayer a voice comes to Enos: “Enos, thy sins are forgiven thee, and thou shalt be blessed” (1:5). His response is plain: “I, Enos, knew that God could not lie; wherefore, my guilt was swept away” (1:6). He asks, “Lord, how is it done?” and the answer is, “Because of thy faith in Christ … thy faith hath made thee whole” (1:7–8). The answer is notable: centuries before Christ’s birth, people in the book already link forgiveness to Christ. It is a core claim of the Book of Mormon about faith in Christ: his salvation is also effective for those before his birth."
    },
    quote: { ref: "1:5",
      zh: "以挪士，你的罪赦免了，你必蒙福",
      en: "Enos, thy sins are forgiven thee, and thou shalt be blessed" },
    keyVerses: ["1:5", "1:6", "1:7", "1:8"],
    intro: {
      zh: "「以挪士，你的罪赦免了，你必蒙福。」（1:5）1:8 的「你對基督的信心，你從來沒有聽過、也沒有見過祂」，是書中降生前的人信基督的例子之一；其他基督教傳統也有類似的說法（希伯來書 11 章中的舊約信徒）。「你的信心使你得痊癒」與耶穌在福音書中的話相近（馬可福音 5:34）。",
      en: "“Enos, thy sins are forgiven thee, and thou shalt be blessed” (1:5). “Thy faith in Christ, whom thou hast never before heard nor seen” (1:8) is one of the book’s examples of pre-birth believers in Christ; other Christian traditions have a similar idea (the Old Testament believers of Hebrews 11). “Thy faith hath made thee whole” is close to Jesus’s words in the Gospels (Mark 5:34)."
    },
    tip: {
      zh: "1:8 是書中降生前的人信基督的例子之一，其他基督教傳統也有類似的說法（希伯來書 11 章）；「你的信心使你得痊癒」與馬可福音 5:34 相近。",
      en: "1:8 is one of the book’s examples of pre-birth believers in Christ, and other Christian traditions have a similar idea (Hebrews 11); “thy faith hath made thee whole” is close to Mark 5:34."
    },
    related: ["mighty_prayer", "enos_son_of_jacob", "prayer_for_his_brethren", "rest_with_my_redeemer"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "prayer_for_his_brethren", book: "bom-enos", no: 4, kind: "other", type: "love", rarity: 4,
    zh: "為弟兄們祈求", en: "Prayer for His Brethren",
    tag: { zh: "我把整個靈魂傾倒給神", en: "I Did Pour Out My Whole Soul unto God" },
    role: { zh: "從自己到別人（1:9-12）", en: "From himself to others (1:9–12)" },
    ch: [1],
    passages: ["1:9-12"],
    moves: [
      { zh: "為尼腓人祈求", en: "For the Nephites", ref: "1:9",
        dzh: "我聽見這些話之後，開始為我的弟兄尼腓人的福祉有了渴望；我就為他們把整個靈魂傾倒給神。",
        den: "I began to feel a desire for the welfare of my brethren, the Nephites; wherefore, I did pour out my whole soul unto God for them." },
      { zh: "照你的渴望賜給你", en: "I Will Grant Unto Thee According to Thy Desires", ref: "1:12",
        dzh: "我禱告並殷勤勞苦之後，主對我說：我要照你的渴望賜給你，因為你的信心。",
        den: "the Lord said unto me: I will grant unto thee according to thy desires, because of thy faith." }
    ],
    traits: [
      { k: "strength", zh: "得到赦免之後，他的第一個念頭是別人（1:9）", en: "Once forgiven, his first thought is of others (1:9)" },
      { k: "weakness", zh: "他說自己為人民「多次長久的掙扎」，仍看不到轉變（1:14；1:20）", en: "He describes “many long strugglings” for people, yet sees no change (1:14; 1:20)" }
    ],
    lesson: {
      zh: "以挪士得到赦免後，有了一個新的渴望：「我開始為我的弟兄尼腓人的福祉有了渴望；我就為他們把整個靈魂傾倒給神」（1:9）。主回應說，祂要照著他們遵守誡命的勤勉來探望他們（1:10）；他的信心就更堅定了，又為拉曼人「多次長久地掙扎」祈禱（1:11）。主對他說：「我要照你的渴望賜給你，因為你的信心」（1:12）。這是一個很清楚的順序：先是自己的赦免，然後是同族人，最後是對方的人，甚至是敵人。",
      en: "Once forgiven, Enos has a new desire: “I began to feel a desire for the welfare of my brethren, the Nephites; wherefore, I did pour out my whole soul unto God for them” (1:9). The Lord answers that he will visit them according to their diligence in keeping the commandments (1:10); Enos’s faith becomes unshaken, and he prays “with many long strugglings” for the Lamanites too (1:11). The Lord says, “I will grant unto thee according to thy desires, because of thy faith” (1:12). It is a clear order: first one’s own forgiveness, then one’s own people, then the other side, even enemies."
    },
    quote: { ref: "1:9",
      zh: "我開始為我的弟兄尼腓人的福祉有了渴望",
      en: "I began to feel a desire for the welfare of my brethren, the Nephites" },
    keyVerses: ["1:9", "1:10", "1:11", "1:12"],
    intro: {
      zh: "「我開始為我的弟兄尼腓人的福祉有了渴望。」（1:9）這一段與聖經中摩西為百姓代求（出埃及記 32:11-14）與保羅為同胞的心願（羅馬書 9:1-3）相近。「照你的渴望賜給你」（1:12）的前提是「因為你的信心」。",
      en: "“I began to feel a desire for the welfare of my brethren, the Nephites” (1:9). The passage is close to Moses interceding for the people (Exodus 32:11–14) and Paul’s desire for his own people (Romans 9:1–3). “I will grant unto thee according to thy desires” (1:12) is conditioned on “because of thy faith.”"
    },
    tip: {
      zh: "這一段與摩西為百姓代求（出埃及記 32:11-14）與保羅為同胞的心願（羅馬書 9:1-3）相近；「照你的渴望賜給你」的前提是「因為你的信心」。",
      en: "The passage is close to Moses interceding (Exodus 32:11–14) and Paul’s desire for his own people (Romans 9:1–3); “according to thy desires” is conditioned on “because of thy faith.”"
    },
    related: ["sins_forgiven", "preserve_the_records", "enos_son_of_jacob", "mighty_prayer"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "preserve_the_records", book: "bom-enos", no: 5, kind: "other", type: "wisdom", rarity: 4,
    zh: "保存紀錄", en: "Preserve the Records",
    tag: { zh: "祂與我立約，要在祂的時候把紀錄帶給拉曼人", en: "He Covenanted with Me That He Would Bring Them Forth unto the Lamanites" },
    role: { zh: "為拉曼人與紀錄祈求（1:13-18）", en: "Praying for the Lamanites and the records (1:13–18)" },
    ch: [1],
    passages: ["1:13-18"],
    moves: [
      { zh: "憑著信心求，必得著", en: "Whatsoever Ye Shall Ask in Faith", ref: "1:15",
        dzh: "祂曾對我說：凡你們憑著信心求、相信會因基督的名而得著的，你們必得著。",
        den: "he had said unto me: Whatsoever thing ye shall ask in faith, believing that ye shall receive in the name of Christ" },
      { zh: "我的靈魂得安息", en: "My Soul Did Rest", ref: "1:17",
        dzh: "我以挪士知道這必照祂所立的約成就；我的靈魂就得安息。",
        den: "I, Enos, knew it would be according to the covenant which he had made; wherefore my soul did rest." }
    ],
    traits: [
      { k: "strength", zh: "為對方的民族，求保存他們可能以為是敵人所要毀滅的紀錄（1:14-16）", en: "Prays for the preservation of records the other people swore to destroy (1:14–16)" },
      { k: "weakness", zh: "書中描述拉曼人的語氣帶著偏見（1:20）", en: "The book’s description of the Lamanites carries prejudice (1:20)" }
    ],
    lesson: {
      zh: "以挪士知道拉曼人「發誓，若有可能，要毀滅我們的紀錄，和我們與祖宗的傳統」（1:14）。他向主求：無論尼腓人將來如何，「求主神保存我們的紀錄」，使它們有一天能到拉曼人手中（1:13-16）。主對他說：「凡你們憑著信心求、相信會因基督的名而得著的，你們必得著」（1:15）；主與他立約，「要在祂自己的時候把紀錄帶給拉曼人」（1:16）。以挪士「知道這必照祂所立的約成就；我的靈魂就得安息」（1:17）。這是整個摩爾門經的一個主要線索：紀錄最終是為了拉曼人。需注意，書中對拉曼人的描述（1:20）帶有尼腓人一方的偏見。",
      en: "Enos knows the Lamanites “swore in their wrath that, if it were possible, they would destroy our records and us, and also all the traditions of our fathers” (1:14). He asks the Lord: whatever happens to the Nephites, “preserve our records,” so they may someday come to the Lamanites (1:13–16). The Lord says, “Whatsoever thing ye shall ask in faith, believing that ye shall receive in the name of Christ, ye shall receive it” (1:15) and covenants with him that he would “bring them forth unto the Lamanites in his own due time” (1:16). Enos “knew it would be according to the covenant which he had made; wherefore my soul did rest” (1:17). This is a main thread of the whole book: the record is ultimately for the Lamanites. Note the book’s description of the Lamanites (1:20) carries Nephite-side prejudice."
    },
    quote: { ref: "1:16",
      zh: "祂與我立約，要在祂自己的時候把紀錄帶給拉曼人",
      en: "he covenanted with me that he would bring them forth unto the Lamanites in his own due time" },
    keyVerses: ["1:13", "1:14", "1:15", "1:16", "1:17", "1:18"],
    intro: {
      zh: "「祂與我立約，要在祂自己的時候把紀錄帶給拉曼人。」（1:16）「紀錄將帶給拉曼人」是摩爾門經自己的標題頁與全書的目的之一（見標題頁「寫給拉曼人」）。1:20 對拉曼人的描述，是尼腓人一方的敘述，帶有偏見，不能直接讀為對任何現實族群的評斷。",
      en: "“He covenanted with me that he would bring them forth unto the Lamanites in his own due time” (1:16). That the record would go to the Lamanites is one of the book’s own purposes (its title page says it is “written to the Lamanites”). 1:20’s description of the Lamanites is from the Nephite side with prejudice and cannot be read directly as a judgment on any real-world group."
    },
    tip: {
      zh: "「紀錄將帶給拉曼人」是摩爾門經標題頁與全書的目的之一；1:20 對拉曼人的描述是尼腓人一方的敘述，帶有偏見，不能直接讀為對任何現實族群的評斷。",
      en: "That the record would go to the Lamanites is one of the book’s purposes (title page); 1:20’s description is from the Nephite side with prejudice and cannot be read as a judgment on any real-world group."
    },
    related: ["prayer_for_his_brethren", "sins_forgiven", "enos_son_of_jacob", "rest_with_my_redeemer"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "rest_with_my_redeemer", book: "bom-enos", no: 6, kind: "other", type: "heaven", rarity: 3,
    zh: "與我的救贖主同在的安息", en: "Rest with My Redeemer",
    tag: { zh: "我知道我在祂裡面必得安息", en: "I Know That in Him I Shall Rest" },
    role: { zh: "晚年的見證（1:25-27）", en: "A late-life testimony (1:25–27)" },
    ch: [1],
    passages: ["1:25-27"],
    moves: [
      { zh: "一百七十九年", en: "A Hundred and Seventy-Nine Years", ref: "1:25",
        dzh: "我開始老了，從我們的父親李海離開耶路撒冷，已經過了一百七十九年。",
        den: "I began to be old, and an hundred and seventy and nine years had passed away from the time that our father Lehi left Jerusalem." },
      { zh: "去我安息的地方", en: "The Place of My Rest", ref: "1:27",
        dzh: "我不久就要去我安息的地方，就是與我的救贖主同在；因為我知道，我在祂裡面必得安息。",
        den: "I soon go to the place of my rest, which is with my Redeemer; for I know that in him I shall rest." }
    ],
    traits: [
      { k: "strength", zh: "他的結尾是盼望，而不是恐懼（1:27）", en: "His ending is hope, not fear (1:27)" },
      { k: "weakness", zh: "他也預見自己人民的苦難與戰爭（1:23-24）", en: "He also foresees his people’s hardship and wars (1:23–24)" }
    ],
    lesson: {
      zh: "以挪士書的結尾很平靜。他說，他的一生都在「宣講並說預言」，說的話是「按著基督裡的真理」（1:26）；他說：「我不久就要去我安息的地方，就是與我的救贖主同在；因為我知道，我在祂裡面必得安息」（1:27）。他還說，他喜樂地盼望那一天：他的「必死的要穿上不死」，他要站在祂面前，「歡喜地看見祂的面」（1:27）。這是一個老人的見證：從年輕時森林中的掙扎，走到晚年的安息。",
      en: "The ending of Enos is calm. He says he spent his life preaching and prophesying, “according to the truth which is in Christ” (1:26); “I soon go to the place of my rest, which is with my Redeemer; for I know that in him I shall rest” (1:27). He adds that he rejoices in the day “when my mortal shall put on immortality, and shall stand before him; then shall I see his face with pleasure” (1:27). It is an old man’s testimony: from the wrestle in the forest in youth to rest in old age."
    },
    quote: { ref: "1:27",
      zh: "我不久就要去我安息的地方，就是與我的救贖主同在",
      en: "I soon go to the place of my rest, which is with my Redeemer; for I know that in him I shall rest" },
    keyVerses: ["1:25", "1:26", "1:27"],
    intro: {
      zh: "「我不久就要去我安息的地方，就是與我的救贖主同在。」（1:27）以挪士書接著由他的兒子雅龍接手記錄（雅龍書）。這一節與聖經中保羅的晚年見證（提摩太後書 4:6-8）有相近的語氣。",
      en: "“I soon go to the place of my rest, which is with my Redeemer” (1:27). The record is next taken up by his son Jarom (the Book of Jarom). This verse has a tone close to Paul’s late-life testimony in 2 Timothy 4:6–8."
    },
    tip: {
      zh: "以挪士書接著由他的兒子雅龍接手記錄；這一節與保羅的晚年見證（提摩太後書 4:6-8）有相近的語氣。",
      en: "The record is next taken up by his son Jarom; this verse has a tone close to Paul’s late-life testimony (2 Timothy 4:6–8)."
    },
    related: ["enos_son_of_jacob", "sins_forgiven", "preserve_the_records", "prayer_for_his_brethren"]
  }

);
