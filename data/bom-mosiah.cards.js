// 摩爾門經人物卡 · 摩賽亞書 (Mosiah) — book info + cards.
// Verse text comes from data/bom-mosiah.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// (摩賽亞, 便雅憫, 曾倪夫, 林海, 艾蒙, 挪亞, 阿賓納代, 阿爾瑪, 艾繆倫 …).
// Flagged rather than decided: Abinadi's Christology (15:1–5) vs. other Christian traditions, the "natural man" (3:19) and
// grace/works language (2:21; 4:11), the "two stones" translation (8:13; 28:13–16), and the elevation of the voice of the people (29).

window.BOOKS.push({
  id: "bom-mosiah",
  zh: "摩賽亞書", en: "Mosiah", abbr: { zh: "摩賽", en: "Mosiah" },
  order: 74, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Mosiah",
  enOnly: true, official: "mosiah",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 29,
  fan: ["abinadi", "king_benjamins_address", "alma_the_elder"],
  summary: {
    zh: "摩賽亞書接在摩爾門語之後，從便雅憫王的講道開始：他向全國人民說，「當你們服事同胞的時候，你們不過是在服事你們的神」（2:17），並說「自然人」要藉著基督的贖罪成為聖徒（3:19）；人民悔改，立約成為「基督的兒女」（5:7）。接著是兩條平行的故事線：摩賽亞派艾蒙去尋找曾倪夫的人民，發現他們在林海王領導下受拉曼人奴役（第 7–8 章，與第 9–22 章回溯他們的歷史）；其中，先知阿賓納代向邪惡的挪亞王和祭司們作見證，被燒死，但他的話使年輕的祭司阿爾瑪信服（第 11–17 章）。阿爾瑪在摩爾門水域建立教會（第 18 章），他的人民也在奴役中「重擔變輕」（第 24 章）。書的後半，小阿爾瑪與摩賽亞諸子被天使攔阻而悔改，諸子去向拉曼人傳教（第 27–28 章）；摩賽亞廢除王權，改設士師（第 29 章）。",
    en: "Mosiah follows Words of Mormon and opens with king Benjamin’s address to the whole nation: “when ye are in the service of your fellow beings ye are only in the service of your God” (2:17), and the “natural man” becomes a saint through Christ’s atonement (3:19); the people repent and covenant to become “the children of Christ” (5:7). Two parallel storylines follow: Mosiah sends Ammon to find Zeniff’s people, discovering them under king Limhi in bondage to the Lamanites (chs. 7–8, with chs. 9–22 recounting their history); among them the prophet Abinadi bears witness to the wicked king Noah and his priests and is burned, but his words convince a young priest, Alma (chs. 11–17). Alma founds a church at the waters of Mormon (ch. 18), and his people in bondage have their “burdens made light” (ch. 24). In the book’s second half the younger Alma and the sons of Mosiah are stopped by an angel and repent, and the sons go to preach to the Lamanites (chs. 27–28); Mosiah ends the monarchy and sets up judges (ch. 29)."
  },
  outline: [
    { zh: "便雅憫王教導兒子；立摩賽亞為王", en: "Benjamin teaches his sons; Mosiah chosen king" },
    { zh: "便雅憫王的講道：服事同胞就是服事神", en: "Benjamin’s address: serving fellow beings is serving God" },
    { zh: "天使的信息：基督將降臨；自然人", en: "The angel’s message: Christ will come; the natural man" },
    { zh: "人民悔改；不要轉身不顧貧窮的人", en: "The people repent; do not turn the beggar away" },
    { zh: "人民立約，成為基督的兒女", en: "The people covenant and are called the children of Christ" },
    { zh: "摩賽亞受立為王；便雅憫去世", en: "Mosiah is made king; Benjamin dies" },
    { zh: "艾蒙發現林海王與他的人民", en: "Ammon finds king Limhi and his people" },
    { zh: "二十四片；先見的恩賜", en: "The twenty-four plates; the gift of a seer" },
    { zh: "曾倪夫的紀錄：回到李海尼腓地", en: "Zeniff’s record: returning to the land of Lehi-Nephi" },
    { zh: "曾倪夫的人民與拉曼人", en: "Zeniff’s people and the Lamanites" },
    { zh: "挪亞王的邪惡；阿賓納代的預言", en: "King Noah’s wickedness; Abinadi’s prophecy" },
    { zh: "阿賓納代被帶到祭司面前", en: "Abinadi before the priests" },
    { zh: "阿賓納代論誡命與律法", en: "Abinadi on the commandments and the law" },
    { zh: "阿賓納代引用以賽亞書 53 章", en: "Abinadi quotes Isaiah 53" },
    { zh: "阿賓納代論基督與救贖", en: "Abinadi on Christ and redemption" },
    { zh: "阿賓納代論復活與審判", en: "Abinadi on resurrection and judgment" },
    { zh: "阿賓納代殉道；阿爾瑪逃走", en: "Abinadi’s martyrdom; Alma flees" },
    { zh: "阿爾瑪在摩爾門水域立約施洗", en: "Alma’s covenant and baptism at the waters of Mormon" },
    { zh: "挪亞王之死；林海繼位", en: "Noah’s death; Limhi reigns" },
    { zh: "祭司與拉曼女子；拉曼人入侵", en: "The priests and the Lamanite daughters; the Lamanite attack" },
    { zh: "林海的人民受奴役；探尋", en: "Limhi’s people in bondage; the search" },
    { zh: "林海的人民逃脫", en: "Limhi’s people escape" },
    { zh: "阿爾瑪的人民在希蘭地；艾繆倫", en: "Alma’s people in Helam; Amulon" },
    { zh: "阿爾瑪的人民在奴役中，重擔變輕，逃脫", en: "Alma’s people in bondage: burdens made light, and deliverance" },
    { zh: "兩群人在柴雷罕拉會合", en: "The two groups reach Zarahemla" },
    { zh: "教會中的問題；主教導阿爾瑪", en: "Troubles in the church; the Lord teaches Alma" },
    { zh: "小阿爾瑪與摩賽亞諸子遇見天使", en: "The younger Alma and the sons of Mosiah see an angel" },
    { zh: "摩賽亞諸子去傳道；摩賽亞翻譯雅列人的紀錄", en: "The sons of Mosiah go to preach; Mosiah translates the Jaredite record" },
    { zh: "摩賽亞廢除王權，設立士師", en: "Mosiah ends the monarchy and sets up judges" }
  ],
  notes: {
    zh: "小提示：摩賽亞書的時間線有點特別：第 1–6 章（便雅憫）之後，第 7–8 章寫艾蒙發現林海的人民，然後第 9–22 章回溯那一群人的歷史（曾倪夫、挪亞、阿賓納代、林海），第 23–24 章回溯阿爾瑪的人民，再到第 25 章兩群人會合。如果一開始覺得混亂，可以記住：第 9–22 與第 23–24 章，是「過去的事」。阿賓納代對基督的教導（15:1-5），與許多基督教傳統的三位一體語言有些不同，各傳統有不同的讀法。",
    en: "Good to know: Mosiah’s timeline is unusual: after chs. 1–6 (Benjamin), chs. 7–8 show Ammon finding Limhi’s people, then chs. 9–22 flash back to that group’s history (Zeniff, Noah, Abinadi, Limhi), chs. 23–24 flash back to Alma’s people, and ch. 25 brings both groups together. If it seems confusing at first, remember chs. 9–22 and 23–24 are “past events.” Abinadi’s teaching on Christ (15:1–5) differs somewhat from the Trinitarian language of many Christian traditions and is read differently."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "abinadi", book: "bom-mosiah", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "先知阿賓納代", en: "Abinadi",
    tag: { zh: "他寧可死，也不否認神的誡命", en: "He Would Not Deny the Commandments of God" },
    role: { zh: "向邪惡的王與祭司作見證的先知（11–17 章）", en: "The prophet who testified to a wicked king and his priests (chs. 11–17)" },
    ch: [11, 12, 13, 14, 15, 16, 17],
    passages: ["11:20-29", "12:1-8", "13:1-9", "17:1-20"],
    moves: [
      { zh: "他化裝來到人民中間", en: "He Came Among Them in Disguise", ref: "12:1",
        dzh: "過了兩年，阿賓納代化裝來到他們中間，他們不認得他，他就開始向他們預言。",
        den: "after the space of two years that Abinadi came among them in disguise, that they knew him not, and began to prophesy among them" },
      { zh: "他用死證明他的話", en: "Sealing the Truth of His Words by His Death", ref: "17:20",
        dzh: "阿賓納代倒下，被火燒死；因為他不肯否認神的誡命，用他的死印證了他話語的真實。",
        den: "he fell, having suffered death by fire; yea, having been put to death because he would not deny the commandments of God" }
    ],
    traits: [
      { k: "strength", zh: "在王與祭司面前毫不退縮，把整份律法與基督講明白（12–16 章）", en: "Unafraid before king and priests, setting out the law and Christ plainly (chs. 12–16)" },
      { k: "weakness", zh: "他孤身一人；人民起初並不聽他，把他交給王（11:26-28；17:12）", en: "He stands alone; the people at first do not listen and hand him to the king (11:26–28; 17:12)" }
    ],
    lesson: {
      zh: "阿賓納代是摩爾門經中的一位悲劇先知。他第一次出現，警告諾亞王的人民：若不悔改，就會被奴役（11:20-25），王要殺他，他逃走了。兩年後，他化裝再來，被抓起來，帶到王與祭司面前審問。他沒有退縮，反而向他們逐條指出：他們自稱遵守摩西的律法，卻不理解它（12–13 章）；他引用以賽亞書 53 章，講述基督的受苦與救贖（14–15 章）。祭司們控告他侮辱王，諾亞把他交出去處死，他被火燒死，臨終預言殺他的人也要被燒死（17:12-20）。他死了，但年輕的祭司阿爾瑪「相信他所說的話」，把話記了下來（17:2-4）。阿賓納代的故事是一個提醒：一個人的見證，不一定在當時結果，卻可以通過另一個人傳下去。",
      en: "Abinadi is a tragic prophet in the Book of Mormon. He first appears warning king Noah’s people that unless they repent they will be brought into bondage (11:20–25), and the king seeks to kill him, but he escapes. Two years later he returns in disguise, is seized and brought before the king and priests. He does not shrink back; he points out point by point that they claim to keep the law of Moses yet do not understand it (chs. 12–13); he quotes Isaiah 53 and speaks of Christ’s suffering and redemption (chs. 14–15). The priests accuse him of reviling the king, Noah has him put to death, he is burned, and as he dies he prophesies that his killers will also be burned (17:12–20). He dies, but the young priest Alma “believed the words which Abinadi had spoken” and writes them down (17:2–4). Abinadi’s story is a reminder that one person’s witness may not bear fruit then but can be passed on through another."
    },
    quote: { ref: "17:20",
      zh: "他不肯否認神的誡命，用他的死印證了他話語的真實",
      en: "he would not deny the commandments of God, having sealed the truth of his words by his death" },
    keyVerses: ["11:20", "12:1", "12:30", "13:11", "14:6", "15:1", "17:2", "17:12", "17:20"],
    intro: {
      zh: "「他不肯否認神的誡命，用他的死印證了他話語的真實。」（17:20）阿賓納代對基督的教導（15:1-5：「神自己要降臨在人間，救贖祂的人民」，「是父，也是子」），與許多基督教傳統的三位一體語言有些不同，各傳統有不同的讀法（有人讀為「樣態論」，也有人讀為語言上的同一性）。阿賓納代引用的以賽亞書 53 章（14 章）與十誡（12:34-36；13:12-24），也見於聖經。",
      en: "“He would not deny the commandments of God, having sealed the truth of his words by his death” (17:20). Abinadi’s teaching on Christ (15:1–5: “God himself shall come down among the children of men, and shall redeem his people,” “the Father, and the Son”) differs somewhat from the Trinitarian language of many Christian traditions and is read differently (some as modalism, others as a unity of language). The Isaiah 53 he quotes (ch. 14) and the Ten Commandments (12:34–36; 13:12–24) also appear in the Bible."
    },
    tip: {
      zh: "阿賓納代對基督的教導（15:1-5）與許多基督教傳統的三位一體語言有些不同，各傳統有不同的讀法；他引用的以賽亞書 53 章與十誡，也見於聖經。",
      en: "Abinadi’s teaching on Christ (15:1–5) differs somewhat from the Trinitarian language of many Christian traditions and is read differently; the Isaiah 53 and Ten Commandments he quotes are also in the Bible."
    },
    related: ["king_noah", "alma_the_elder", "waters_of_mormon", "zeniff_over_zealous"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "king_benjamins_address", book: "bom-mosiah", no: 2, kind: "other", type: "love", rarity: 5,
    zh: "便雅憫王的講道", en: "King Benjamin’s Address",
    tag: { zh: "服事你們的同胞，就是服事你們的神", en: "In the Service of Your Fellow Beings … in the Service of Your God" },
    role: { zh: "全書最著名的講章之一（2–5 章）", en: "One of the book’s best-known sermons (chs. 2–5)" },
    ch: [2, 3, 4, 5],
    passages: ["2:9-19", "3:1-8", "4:11-27", "5:1-15"],
    moves: [
      { zh: "服事同胞就是服事神", en: "In the Service of Your Fellow Beings", ref: "2:17",
        dzh: "我告訴你們這些事，使你們學得智慧：當你們服事同胞時，你們不過是在服事你們的神。",
        den: "I tell you these things that ye may learn wisdom; that ye may learn that when ye are in the service of your fellow beings ye are only in the service of your God." },
      { zh: "想想遵守誡命之人的福氣", en: "The Blessed and Happy State of Those That Keep the Commandments", ref: "2:41",
        dzh: "我也願你們想想那些遵守神誡命之人，蒙福又喜樂的光景；因為他們在今世與來世，凡事蒙福。",
        den: "I would desire that ye should consider on the blessed and happy state of those that keep the commandments of God." }
    ],
    traits: [
      { k: "strength", zh: "身為王，他自己也親手勞作，沒有向人民徵稅養活自己（2:12-14）", en: "As king he worked with his own hands rather than taxing the people (2:12–14)" },
      { k: "weakness", zh: "他承認：「我也不過是個普通人」，需要神的憐憫（2:10-11）", en: "He admits: “I am also of the dust,” and needs God’s mercy (2:10–11)" }
    ],
    lesson: {
      zh: "便雅憫王年老，把全國的人聚集到聖殿前，搭起一座高臺，說了一篇全書最著名的講章。他先說了自己：他並沒有要人民的金銀，也沒有把人關進監牢，他自己親手勞作，不加重人民的擔子（2:12-14）。然後，他說出那句常被引用的話：「我告訴你們這些事，使你們學得智慧：當你們服事同胞時，你們不過是在服事你們的神」（2:17）。他說了一位天使的信息，宣告基督將降臨（3 章），勸人不要轉身不顧貧窮的人（4 章）。最後，人民都喊著說，他們的心已有「大大的改變」，願意立約，被稱為「基督的兒女」（5 章）。整篇講章，從王的謙卑開始，以人民的悔改結束。",
      en: "Aged king Benjamin gathers the whole nation before the temple, a tower is built, and he gives the book’s best-known sermon. He starts with himself: he has not sought the people’s gold and silver, nor put anyone in prison, and has worked with his own hands so as not to burden them (2:12–14). Then comes the line often quoted: “I tell you these things that ye may learn wisdom; that ye may learn that when ye are in the service of your fellow beings ye are only in the service of your God” (2:17). He relays an angel’s message that Christ will come (ch. 3), urges people not to turn the beggar away (ch. 4), and in the end the people all cry that a “mighty change” has come in their hearts and covenant to be called “the children of Christ” (ch. 5). The whole sermon begins with the king’s humility and ends with the people’s repentance."
    },
    quote: { ref: "2:17",
      zh: "當你們服事同胞時，你們不過是在服事你們的神",
      en: "when ye are in the service of your fellow beings ye are only in the service of your God" },
    keyVerses: ["2:11", "2:12", "2:17", "2:41", "3:19", "4:19", "4:26", "5:2", "5:7"],
    intro: {
      zh: "「當你們服事同胞時，你們不過是在服事你們的神。」（2:17）這句話與耶穌在馬太福音 25:40（「你們對我這最小的一個弟兄所做的，就是對我做的」）相近。講章中「立約」「承受基督的名」的主題，後來在摩爾門經中不斷出現。2:21 與 4:11 的恩典與行為並提，是其他基督教傳統與末世聖徒教會常討論的語言。",
      en: "“When ye are in the service of your fellow beings ye are only in the service of your God” (2:17). The line is close to Jesus’s word in Matthew 25:40 (“inasmuch as ye did it unto one of the least of these my brethren, ye did it unto me”). The themes of covenant and taking Christ’s name recur throughout the Book of Mormon. The pairing of grace and works in 2:21 and 4:11 is language often discussed between other Christian traditions and Latter-day Saints."
    },
    tip: {
      zh: "這句話與馬太福音 25:40 相近；講章中「立約」「承受基督的名」的主題在摩爾門經中不斷出現；2:21 與 4:11 的恩典與行為並提，是常被討論的語言。",
      en: "The line is close to Matthew 25:40; the themes of covenant and taking Christ’s name recur in the book; the pairing of grace and works in 2:21 and 4:11 is language often discussed."
    },
    related: ["natural_man_and_mighty_change", "are_we_not_all_beggars", "mosiah_ends_the_kings", "alma_the_elder"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "natural_man_and_mighty_change", book: "bom-mosiah", no: 3, kind: "other", type: "heaven", rarity: 4,
    zh: "自然人與大大的改變", en: "The Natural Man and the Mighty Change",
    tag: { zh: "成為像小孩一樣", en: "And Becometh as a Child" },
    role: { zh: "便雅憫王講章的核心（3:19；5:2）", en: "The core of Benjamin’s sermon (3:19; 5:2)" },
    ch: [3, 5],
    passages: ["3:16-19", "5:1-8"],
    moves: [
      { zh: "脫去自然人", en: "Putteth Off the Natural Man", ref: "3:19",
        dzh: "除非他順從聖靈的引誘，脫去自然人，藉著主基督的贖罪成為聖徒，像孩子一樣。",
        den: "unless he yields to the enticings of the Holy Spirit, and putteth off the natural man and becometh a saint through the atonement of Christ the Lord" },
      { zh: "心裡大大的改變", en: "A Mighty Change in Our Hearts", ref: "5:2",
        dzh: "我們相信你所說的一切；全能主的靈使我們心裡起了大大的改變。",
        den: "the Spirit of the Lord Omnipotent, which has wrought a mighty change in us, or in our hearts" }
    ],
    traits: [
      { k: "strength", zh: "改變是由「聖靈」與「基督的贖罪」帶來，不是靠自己的努力（3:19）", en: "The change comes from “the Holy Spirit” and “the atonement of Christ,” not our own effort (3:19)" },
      { k: "weakness", zh: "「自然人是神的仇敵」這句話聽起來嚴厲，需要放在整段話中讀（3:19）", en: "“The natural man is an enemy to God” sounds harsh and needs the whole passage (3:19)" }
    ],
    lesson: {
      zh: "便雅憫王說：「自然人是神的仇敵，從亞當墜落以來就是，直到永遠，除非他順從聖靈的引誘，脫去自然人，藉著主基督的贖罪成為聖徒，並且變得像孩子一樣，順服、溫柔、謙卑、忍耐、滿有愛心，願意順從主認為合適加在他身上的一切，就像孩子順從他的父親一樣」（3:19）。這節話的重點不是「人性本惡」，而是需要被改變：改變的力量在於聖靈和贖罪，改變的樣子是像孩子一樣。聽完講道的人民說，他們心裡起了「大大的改變」，不再有作惡的傾向（5:2）。這與新約中「重生」的語言相近（約翰福音 3:3-7；哥林多後書 5:17）。",
      en: "Benjamin says: “For the natural man is an enemy to God, and has been from the fall of Adam, and will be, forever and ever, unless he yields to the enticings of the Holy Spirit, and putteth off the natural man and becometh a saint through the atonement of Christ the Lord, and becometh as a child, submissive, meek, humble, patient, full of love, willing to submit to all things which the Lord seeth fit to inflict upon him, even as a child doth submit to his father” (3:19). The point is not “human nature is evil” but the need to be changed: the power of change is the Spirit and the atonement, and the shape of change is becoming like a child. Hearing the sermon, the people say a “mighty change” has come in their hearts, with no more disposition to do evil (5:2). It is close to the New Testament’s language of new birth (John 3:3–7; 2 Corinthians 5:17)."
    },
    quote: { ref: "3:19",
      zh: "自然人是神的仇敵，從亞當墜落以來就是",
      en: "the natural man is an enemy to God, and has been from the fall of Adam" },
    keyVerses: ["3:16", "3:17", "3:18", "3:19", "5:2", "5:5", "5:7"],
    intro: {
      zh: "「自然人是神的仇敵，從亞當墜落以來就是。」（3:19）這節常被引用，但完整的句子是在說「改變的可能」；它與哥林多前書 2:14（「屬血氣的人不領會神聖靈的事」）有相近之處。「大大的改變」（mighty change）是摩爾門經論悔改與重生的關鍵詞（亦見阿爾瑪書 5 章）。",
      en: "“The natural man is an enemy to God, and has been from the fall of Adam” (3:19). The verse is often quoted, but the full sentence is about the possibility of change; it is somewhat close to 1 Corinthians 2:14 (“the natural man receiveth not the things of the Spirit of God”). “Mighty change” is a key phrase for repentance and new birth in the book (see also Alma 5)."
    },
    tip: {
      zh: "這節常被引用，但完整的句子是在說「改變的可能」；它與哥林多前書 2:14 相近；「大大的改變」是摩爾門經論悔改與重生的關鍵詞（亦見阿爾瑪書 5 章）。",
      en: "The verse is often quoted, but the full sentence is about the possibility of change; it is somewhat close to 1 Corinthians 2:14; “mighty change” is a key phrase for repentance and new birth (see also Alma 5)."
    },
    related: ["king_benjamins_address", "are_we_not_all_beggars", "alma_the_younger_and_the_angel", "waters_of_mormon"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "are_we_not_all_beggars", book: "bom-mosiah", no: 4, kind: "other", type: "love", rarity: 4,
    zh: "我們不都是乞丐嗎？", en: "Are We Not All Beggars?",
    tag: { zh: "要把你們的財物分給窮人", en: "Impart of Your Substance to the Poor" },
    role: { zh: "對貧窮的人（4:16-26）", en: "Toward the poor (4:16–26)" },
    ch: [4],
    passages: ["4:16-26"],
    moves: [
      { zh: "我們不都是乞丐嗎？", en: "Are We Not All Beggars?", ref: "4:19",
        dzh: "看哪，我們不都是乞丐嗎？我們不都依賴同一位神，賜給我們一切我們所有的嗎？",
        den: "are we not all beggars? Do we not all depend upon the same Being, even God, for all the substance which we have" },
      { zh: "把你們的財物分給窮人", en: "Impart of Your Substance to the Poor", ref: "4:26",
        dzh: "為了使你們日復一日保有罪的赦免，我願你們把財物分給窮人，各人按他所有的。",
        den: "I would that ye should impart of your substance to the poor" }
    ],
    traits: [
      { k: "strength", zh: "從「我們也是乞丐」的謙卑出發來談施予（4:19）", en: "Starts giving from the humility of “we too are beggars” (4:19)" },
      { k: "weakness", zh: "他也預見人會問「窮人是自己招來的」，並回應這種想法（4:16-18）", en: "He anticipates the objection “the poor brought it on themselves” and answers it (4:16–18)" }
    ],
    lesson: {
      zh: "便雅憫王講到施予的時候，先想到最常見的藉口：「那個人是自己招來的，我不管」（4:17）。他回答：「看哪，我們不都是乞丐嗎？我們不都依賴同一位神，賜給我們一切所有，包括食物、衣服、金銀、各樣的財富嗎？」（4:19）我們每天向神乞求，而神每天憐憫我們，所以我們不能向求助的人關上心門。他說，為了「日復一日保有罪的赦免」，要把財物分給窮人，各人按他所有的：給飢餓的人吃，給赤身的人穿，給病人看顧（4:26）。他也提醒：不要過度，量力而為，「要有智慧與次序」（4:27）。這是一段與雅各書 2:15-16、約翰一書 3:17 相近的教導。",
      en: "When Benjamin comes to giving, he first thinks of the commonest excuse: “that man brought it on himself, I do not care” (4:17). He answers: “are we not all beggars? Do we not all depend upon the same Being, even God, for all the substance which we have, for both food and raiment, and for gold, and for silver, and for all the riches which we have of every kind?” (4:19). We beg God daily and he shows us mercy daily, so we cannot close our hearts to those who ask. He says, for the sake of “retaining a remission of your sins from day to day,” give of your substance to the poor, each according to what he has: feed the hungry, clothe the naked, care for the sick (4:26). He also reminds: do not overdo, act within your strength, “in wisdom and order” (4:27). It is teaching close to James 2:15–16 and 1 John 3:17."
    },
    quote: { ref: "4:19",
      zh: "我們不都是乞丐嗎？我們不都依賴同一位神，賜給我們一切我們所有的嗎",
      en: "are we not all beggars? Do we not all depend upon the same Being, even God, for all the substance which we have" },
    keyVerses: ["4:16", "4:17", "4:18", "4:19", "4:21", "4:26", "4:27"],
    intro: {
      zh: "「我們不都是乞丐嗎？」（4:19）這一段講的是施予：先要看見自己的需要。4:27 的「不要過度……要有智慧與次序」，常被用來說明施予也需要節制。這段話與雅各書 2:15-16 的教導有相近之處。",
      en: "“Are we not all beggars?” (4:19). The passage is about giving: first see your own need. “Do not run faster than you have strength … in wisdom and order” (4:27) is often used to show giving also needs moderation. The passage has some resemblance to James 2:15–16."
    },
    tip: {
      zh: "這一段講的是施予：先要看見自己的需要；4:27 的「要有智慧與次序」常被用來說明施予也需要節制；與雅各書 2:15-16 相近。",
      en: "The passage is about giving: first see your own need; 4:27’s “wisdom and order” is often used to show giving needs moderation; resembles James 2:15–16."
    },
    related: ["king_benjamins_address", "natural_man_and_mighty_change", "burdens_made_light", "mosiah_ends_the_kings"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "zeniff_over_zealous", book: "bom-mosiah", no: 5, kind: "person", type: "scheme", rarity: 3,
    zh: "曾倪夫", en: "Zeniff",
    tag: { zh: "我太熱心要承受我們祖先的地", en: "I Being Over-Zealous to Inherit the Land of Our Fathers" },
    role: { zh: "回到李海尼腓地的領袖（9–10 章）", en: "The leader who returned to the land of Lehi-Nephi (chs. 9–10)" },
    ch: [9, 10, 11],
    passages: ["9:1-3", "10:1-5", "11:1-2"],
    moves: [
      { zh: "太熱心", en: "Over-Zealous", ref: "9:3",
        dzh: "我太熱心要承受我們祖先的地，就召集了願意上去的人，再次出發進入曠野。",
        den: "I being over-zealous to inherit the land of our fathers, collected as many as were desirous to go up to possess the land" },
      { zh: "把王位交給諾亞", en: "He Conferred the Kingdom upon Noah", ref: "11:1",
        dzh: "曾倪夫把王位傳給兒子挪亞；挪亞接位統治，卻沒有走他父親的路。",
        den: "Zeniff conferred the kingdom upon Noah, one of his sons; therefore Noah began to reign in his stead; and he did not walk in the ways of his father." }
    ],
    traits: [
      { k: "strength", zh: "他誠實回顧自己的過失：「我太熱心」（9:3）", en: "He honestly reviews his own failing: “over-zealous” (9:3)" },
      { k: "weakness", zh: "他的熱心也使人民陷入饑荒與戰爭（9:3；9:11-12）", en: "His zeal also led his people into famine and war (9:3; 9:11–12)" }
    ],
    lesson: {
      zh: "曾倪夫是尼腓人的一位領袖，原本被派去探查拉曼人的地，卻看見其中的好處，「我太熱心要承受我們祖先的地」（9:3），就召集一群人，要再回去。他們一路上「被饑荒和嚴重的苦難擊打」（9:3），回到李海尼腓地之後，又與拉曼人起了戰爭。他的紀錄很誠實：他說自己的熱心，使人民受了苦。他年老時，把王位傳給兒子挪亞，「挪亞沒有走他父親的路」（11:1），因此，一個原本善意的事業，到了下一代，成了墮落的開端。這是個關於熱心、世代傳承與失敗的故事。",
      en: "Zeniff was a Nephite leader first sent to spy out the Lamanite land, who saw its good and “being over-zealous to inherit the land of our fathers” (9:3) gathered a company to return. They were “smitten with famine and sore afflictions” on the way (9:3), and after reaching the land of Lehi-Nephi they went to war with the Lamanites. His record is honest: he says his zeal brought his people suffering. When old he conferred the kingdom on his son Noah, who “did not walk in the ways of his father” (11:1), so a well-meant enterprise became the start of decline in the next generation. It is a story about zeal, inheritance and failure."
    },
    quote: { ref: "9:3",
      zh: "我太熱心要承受我們祖先的地",
      en: "I being over-zealous to inherit the land of our fathers" },
    keyVerses: ["9:1", "9:3", "9:5", "10:1", "11:1"],
    intro: {
      zh: "「我太熱心要承受我們祖先的地。」（9:3）曾倪夫的紀錄（9–10 章）是第一人稱的，是書中少數出現的「自白」。他的名字在中文官方譯本中寫作「曾倪夫」。他的子孫的故事，即挪亞、林海，一直延續到阿爾瑪書。",
      en: "“I being over-zealous to inherit the land of our fathers” (9:3). Zeniff’s record (chs. 9–10) is first-person, one of the book’s few “confessions.” His descendants’ story (Noah, Limhi) continues through to Alma."
    },
    tip: {
      zh: "曾倪夫的紀錄（9–10 章）是第一人稱的，是書中少數的「自白」；他的子孫（挪亞、林海）的故事一直延續到阿爾瑪書。",
      en: "Zeniff’s record (chs. 9–10) is first-person, one of the book’s few “confessions”; his descendants’ story (Noah, Limhi) continues into Alma."
    },
    related: ["king_noah", "abinadi", "ammon_finds_limhi", "alma_the_elder"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "king_noah", book: "bom-mosiah", no: 6, kind: "person", type: "beast", rarity: 3,
    zh: "挪亞王", en: "King Noah",
    tag: { zh: "人民為了養活罪惡而勞苦", en: "The People Labored Exceedingly to Support Iniquity" },
    role: { zh: "邪惡的王（11–19 章）", en: "The wicked king (chs. 11–19)" },
    ch: [11, 12, 17, 19],
    passages: ["11:1-15", "12:1-8", "17:1-20", "19:1-20"],
    moves: [
      { zh: "他沒有走他父親的路", en: "He Did Not Walk in the Ways of His Father", ref: "11:1",
        dzh: "曾倪夫把王位傳給兒子挪亞；挪亞接位，卻沒有走他父親的路。",
        den: "Zeniff conferred the kingdom upon Noah, one of his sons; therefore Noah began to reign in his stead; and he did not walk in the ways of his father." },
      { zh: "他把先知交出去處死", en: "He Delivered Him Up That He Might Be Slain", ref: "17:12",
        dzh: "祭司們大聲控告阿賓納代侮辱了王；王就怒氣大發，把他交出去處死。",
        den: "the priests … began to accuse him, saying: He has reviled the king. Therefore the king … delivered him up that he might be slain." }
    ],
    traits: [
      { k: "strength", zh: "他有權力與財富，也有祭司集團支持（11:4-6）", en: "He has power, wealth and the support of a priestly circle (11:4–6)" },
      { k: "weakness", zh: "他把稅收用於奢華與荒淫，並殺了先知（11:6；17:12）", en: "He spends taxes on luxury and licentiousness and kills the prophet (11:6; 17:12)" }
    ],
    lesson: {
      zh: "挪亞王是曾倪夫的兒子，他繼位之後「沒有走他父親的路」（11:1）。他加重人民的稅賦，「為了維持他們的懶惰、偶像崇拜與淫亂」，並建造宏偉的宮殿與高塔（11:3-13）。書中說：「人民為了維持罪惡而勞苦」（11:6）。當阿賓納代警告他，他想殺他；兩年後，在祭司們的控告下，他把阿賓納代交出去處死（17:12）。他自己最後的結局，正如阿賓納代的預言：被自己的人民燒死（19:20）。這是一個關於權力與腐敗如何互相餵養的故事：王需要祭司，祭司需要王。",
      en: "Noah, son of Zeniff, “did not walk in the ways of his father” (11:1). He raised the people’s taxes “to support his laziness, … idolatry, … whoredoms,” and built grand palaces and towers (11:3–13). The book says, “the people labor exceedingly to support iniquity” (11:6). When Abinadi warned him, he sought to kill him; two years later, with the priests’ accusations, he delivered Abinadi up to be put to death (17:12). His own end, as Abinadi prophesied, was to be burned by his own people (19:20). It is a story of how power and corruption feed each other: the king needs the priests and the priests need the king."
    },
    quote: { ref: "11:6",
      zh: "人民為了養活他們的懶惰、偶像崇拜與淫亂，勞苦不已",
      en: "they were supported in their laziness, and in their idolatry, and in their whoredoms, by the taxes which king Noah had put" },
    keyVerses: ["11:1", "11:3", "11:6", "11:14", "17:12", "19:20"],
    intro: {
      zh: "「人民為了養活他們的懶惰、偶像崇拜與淫亂，勞苦不已。」（11:6）挪亞王的名字與創世記的挪亞同名，但是不同的人。他的故事在書中被當作王政腐敗的警示，後來摩賽亞廢除王權（29 章）時也引用了這個教訓（29:18-23）。",
      en: "“They were supported in their laziness, and in their idolatry, and in their whoredoms, by the taxes which king Noah had put upon his people” (11:6). Noah shares a name with Genesis’s Noah but is a different person. His story serves in the book as a warning of corrupt monarchy, and Mosiah cites this lesson when he ends the monarchy (ch. 29; 29:18–23)."
    },
    tip: {
      zh: "挪亞王與創世記的挪亞同名，但是不同的人；他的故事被當作王政腐敗的警示，摩賽亞廢除王權時也引用這個教訓（29:18-23）。",
      en: "King Noah shares a name with Genesis’s Noah but is a different person; his story is a warning of corrupt monarchy, which Mosiah cites when ending the monarchy (29:18–23)."
    },
    related: ["abinadi", "zeniff_over_zealous", "alma_the_elder", "mosiah_ends_the_kings"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "alma_the_elder", book: "bom-mosiah", no: 7, kind: "person", type: "faith", rarity: 5,
    zh: "老阿爾瑪", en: "Alma the Elder",
    tag: { zh: "他相信阿賓納代所說的話", en: "He Believed the Words Which Abinadi Had Spoken" },
    role: { zh: "祭司，教會的創立者（17–18；23–25 章）", en: "The priest and founder of the church (chs. 17–18; 23–25)" },
    ch: [17, 18, 23, 24, 25],
    passages: ["17:2-4", "18:1-4", "18:17-35", "24:8-25"],
    moves: [
      { zh: "他相信先知的話", en: "He Believed the Words", ref: "17:2",
        dzh: "他們中間有一位年輕人叫阿爾瑪，是尼腓的後裔；他相信阿賓納代所說的話。",
        den: "there was one among them whose name was Alma, he also being a descendant of Nephi. And he was a young man, and he believed the words which Abinadi had spoken" },
      { zh: "他們的重擔變輕了", en: "The Burdens Were Made Light", ref: "24:15",
        dzh: "加在阿爾瑪和他弟兄身上的重擔被減輕了；主加給他們力量，使他們輕鬆地承擔重擔。",
        den: "the burdens which were laid upon Alma and his brethren were made light; yea, the Lord did strengthen them that they could bear up their burdens with ease" }
    ],
    traits: [
      { k: "strength", zh: "他在王與祭司面前，是第一個站出來的（17:2）", en: "He was the first to stand up before the king and priests (17:2)" },
      { k: "weakness", zh: "他自己曾是邪惡王的祭司，必須逃亡、躲藏（17:3-4；18:1）", en: "He himself had been a priest of the wicked king and had to flee and hide (17:3–4; 18:1)" }
    ],
    lesson: {
      zh: "老阿爾瑪原是諾亞王的祭司，一個年輕人，他在審判阿賓納代時，是第一個相信他的人。他為先知求情，被王趕出去，躲藏起來，並「把阿賓納代所說的話都記了下來」（17:3-4）。他暗中教導，摩爾門水域的人民聽到並相信，他為他們施洗，建立了教會（18 章）。後來他們被拉曼人奴役，他的人民在受苦中禱告，主「減輕了他們的重擔」（24 章），帶他們脫離。他在一生中放棄了王位，只作大祭司（23:6-7），並說「沒有人應該被稱為王」。他的故事，是一個從宮廷祭司變成流亡教會領袖的轉變：一場審判，改變了他一生。",
      en: "The elder Alma was a young priest of king Noah, and at Abinadi’s trial he was the first to believe him. He pleaded for the prophet, was driven out and hid, and “wrote all the words which Abinadi had spoken” (17:3–4). He taught in secret; the people at the waters of Mormon heard and believed, and he baptized them and founded the church (ch. 18). Later, enslaved by the Lamanites, his people prayed in their suffering and the Lord “eased the burdens” (ch. 24) and delivered them. In his life he refused to be king, serving only as high priest (23:6–7). His story is a change from court priest to exiled church leader: one trial altered his whole life."
    },
    quote: { ref: "17:2",
      zh: "他是個年輕人，他相信阿賓納代所說的話",
      en: "he was a young man, and he believed the words which Abinadi had spoken" },
    keyVerses: ["17:2", "17:3", "17:4", "18:1", "18:8", "18:17", "23:6", "24:14", "24:15", "25:14"],
    intro: {
      zh: "「他是個年輕人，他相信阿賓納代所說的話。」（17:2）老阿爾瑪的兒子，是下一本書阿爾瑪書的主角，稱為「小阿爾瑪」。他們父子的名字都叫阿爾瑪，所以有「老阿爾瑪」與「小阿爾瑪」之分。「阿爾瑪」這名字在聖經中另有同音名字（但不同）。",
      en: "“He was a young man, and he believed the words which Abinadi had spoken” (17:2). The elder Alma’s son, called the younger Alma, is the main figure of the next book, Alma. Father and son share the name, hence “the elder” and “the younger.”"
    },
    tip: {
      zh: "老阿爾瑪的兒子小阿爾瑪是下一本書阿爾瑪書的主角；父子同名，所以有「老」「小」之分。",
      en: "The elder Alma’s son, the younger Alma, is the main figure of the next book, Alma; father and son share the name, hence “the elder” and “the younger.”"
    },
    related: ["abinadi", "waters_of_mormon", "burdens_made_light", "alma_the_younger_and_the_angel"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "waters_of_mormon", book: "bom-mosiah", no: 8, kind: "other", type: "love", rarity: 5,
    zh: "摩爾門水域", en: "The Waters of Mormon",
    tag: { zh: "彼此分擔重擔，使重擔變輕", en: "Willing to Bear One Another’s Burdens, That They May Be Light" },
    role: { zh: "洗禮與立約（18:7-17）", en: "Baptism and covenant (18:7–17)" },
    ch: [18],
    passages: ["18:7-17"],
    moves: [
      { zh: "彼此分擔重擔", en: "Bear One Another’s Burdens", ref: "18:8",
        dzh: "你們既渴望進入神的羊圈，被稱為祂的子民，並願意彼此分擔重擔，使重擔變輕。",
        den: "as ye are desirous to come into the fold of God, and to be called his people, and are willing to bear one another’s burdens, that they may be light" },
      { zh: "與哀哭的人同哀哭", en: "Mourn with Those That Mourn", ref: "18:9",
        dzh: "並願意與哀哭的人同哀哭，安慰需要安慰的人，並在任何時候、任何事上、任何地方，作神的見證。",
        den: "willing to mourn with those that mourn; yea, and comfort those that stand in need of comfort, and to stand as witnesses of God at all times and in all things" }
    ],
    traits: [
      { k: "strength", zh: "洗禮的條件是具體的愛：分擔、同哀、安慰（18:8-9）", en: "The terms of baptism are concrete love: bearing, mourning, comforting (18:8–9)" },
      { k: "weakness", zh: "他們必須在王的耳目之外，暗中聚集（18:1、5）", en: "They must gather in secret, out of the king’s sight (18:1, 5)" }
    ],
    lesson: {
      zh: "阿爾瑪暗中離開宮廷，來到一處隱蔽的地方，叫「摩爾門」，那裡有一個水泉，旁邊有一片樹林，人民聚集聽他傳講（18:4-7）。他說的洗禮的條件，是一幅很具體的圖畫：「你們既渴望進入神的羊圈，被稱為祂的子民，並願意彼此分擔重擔，使重擔變輕；願意與哀哭的人同哀哭，安慰需要安慰的人，並在任何時候、任何事上、任何地方，作神的見證，直到死」（18:8-9）。然後問：「這既是你們心裡的渴望，你們有甚麼理由，不奉主的名受洗呢？」（18:10）人民拍手歡呼，說這是他們的渴望（18:11）。「摩爾門水域」成為後來書中一個溫柔的象徵，書名「摩爾門經」的「摩爾門」，也與這個地方有關（尼腓三書 5:12）。",
      en: "Alma leaves the court in secret and comes to a hidden place called Mormon, with a spring of water and a forest where the people gather to hear him (18:4–7). The terms he sets for baptism are a concrete picture: “as ye are desirous to come into the fold of God, and to be called his people, and are willing to bear one another’s burdens, that they may be light; yea, and are willing to mourn with those that mourn; yea, and comfort those that stand in need of comfort, and to stand as witnesses of God at all times and in all things, and in all places … even until death” (18:8–9). Then he asks, “what have you against being baptized in the name of the Lord?” (18:10). The people clap their hands and say this is their desire (18:11). “The waters of Mormon” becomes a gentle symbol in the book, and the “Mormon” of the book’s title is linked with this place (3 Nephi 5:12)."
    },
    quote: { ref: "18:8",
      zh: "願意彼此分擔重擔，使重擔變輕",
      en: "willing to bear one another’s burdens, that they may be light" },
    keyVerses: ["18:7", "18:8", "18:9", "18:10", "18:11", "18:16", "18:17"],
    intro: {
      zh: "「願意彼此分擔重擔，使重擔變輕。」（18:8）這段話與加拉太書 6:2（「你們各人的重擔要互相擔當」）與羅馬書 12:15（「與哭泣的人同哭」）相近。末世聖徒教會的聖約洗禮儀式，常引用 18:8-10。摩爾門水域的位置，書中沒有說明。",
      en: "“Willing to bear one another’s burdens, that they may be light” (18:8). The passage is close to Galatians 6:2 (“bear one another’s burdens”) and Romans 12:15 (“weep with those who weep”). The Latter-day Saint baptismal covenant often quotes 18:8–10. The location of the waters of Mormon the book does not say."
    },
    tip: {
      zh: "這段話與加拉太書 6:2、羅馬書 12:15 相近；末世聖徒教會的洗禮聖約常引用 18:8-10；摩爾門水域的位置書中沒有說明。",
      en: "The passage is close to Galatians 6:2 and Romans 12:15; the Latter-day Saint baptismal covenant often quotes 18:8–10; the location is not given."
    },
    related: ["alma_the_elder", "abinadi", "burdens_made_light", "natural_man_and_mighty_change"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "ammon_finds_limhi", book: "bom-mosiah", no: 9, kind: "person", type: "power", rarity: 3,
    zh: "艾蒙找到林海", en: "Ammon Finds Limhi",
    tag: { zh: "我要大膽地說", en: "I Will Endeavor to Speak with Boldness" },
    role: { zh: "派去尋找曾倪夫人民的探險隊領隊（7–8 章）", en: "The leader of the expedition to find Zeniff’s people (chs. 7–8)" },
    ch: [7, 8],
    passages: ["7:6-16", "8:1-5"],
    moves: [
      { zh: "我要大膽地說", en: "I Will Endeavor to Speak with Boldness", ref: "7:12",
        dzh: "艾蒙獲准說話，就向王鞠躬，說：我今天感謝神，我還活著，並蒙准說話；我要大膽地說。",
        den: "O king, I am very thankful before God this day that I am yet alive, and am permitted to speak; and I will endeavor to speak with boldness" },
      { zh: "有一個人能翻譯紀錄", en: "A Man That Can Translate the Records", ref: "8:13",
        dzh: "我可以確實告訴王，有一個人能翻譯這些紀錄；他有東西可以看，並翻譯一切古代的紀錄。",
        den: "I can assuredly tell thee, O king, of a man that can translate the records; for he has wherewith that he can look, and translate all records that are of ancient date" }
    ],
    traits: [
      { k: "strength", zh: "被抓、被囚禁，仍「大膽地說」，並帶來了好消息（7:12）", en: "Seized and imprisoned, he still speaks “with boldness” and brings good news (7:12)" },
      { k: "weakness", zh: "他們一行人起初被當作敵人，關進了監牢（7:10-11）", en: "At first the party is treated as enemies and thrown into prison (7:10–11)" }
    ],
    lesson: {
      zh: "摩賽亞想知道曾倪夫的人民如何，派了十六個人，由艾蒙領隊，往李海尼腓地去（7:1-6）。他們被林海王的人抓住，關進監牢兩天（7:7-11）。王親自審問，艾蒙說：「我今天感謝神，我還活著，並蒙准說話；我要大膽地說」（7:12）。林海王認出他們是同族人，非常歡喜（7:13-14）；他講述自己人民的困境：受拉曼人奴役，並且「有一位先知被殺」（7:26-28）。艾蒙提到有一位能翻譯古代紀錄的人（8:13），他們談論了先見的恩賜。這是一個「兩群人重逢」的故事，也開啟了接下來的救援。",
      en: "Mosiah wants to know how Zeniff’s people are, and sends sixteen men led by Ammon to the land of Lehi-Nephi (7:1–6). They are seized by king Limhi’s men and imprisoned two days (7:7–11). The king questions them himself, and Ammon says, “I am very thankful before God this day that I am yet alive, and am permitted to speak; and I will endeavor to speak with boldness” (7:12). Limhi recognizes them as kin and rejoices (7:13–14); he tells of his people’s plight: bondage to the Lamanites, and that a prophet was killed (7:26–28). Ammon mentions a man who can translate ancient records (8:13), and they discuss the gift of seers. It is a story of two groups reuniting and opens the rescue that follows."
    },
    quote: { ref: "7:12",
      zh: "我今天感謝神，我還活著，並蒙准說話",
      en: "I am very thankful before God this day that I am yet alive, and am permitted to speak" },
    keyVerses: ["7:6", "7:11", "7:12", "7:13", "7:26", "8:13"],
    intro: {
      zh: "「我今天感謝神，我還活著，並蒙准說話。」（7:12）這個艾蒙是摩賽亞的探險隊領隊，與阿爾瑪書中的艾蒙（摩賽亞的兒子）不是同一個人，但同名；書中說這個艾蒙是「柴雷罕拉人」（7:3）。",
      en: "“I am very thankful before God this day that I am yet alive, and am permitted to speak” (7:12). This Ammon, leader of Mosiah’s expedition, is not the same as the Ammon of Alma (Mosiah’s son) though they share a name; the book calls this Ammon “a Zarahemla man” (7:3)."
    },
    tip: {
      zh: "這個艾蒙與阿爾瑪書中的艾蒙（摩賽亞的兒子）同名但不是同一個人；書中說他是「柴雷罕拉人」（7:3）。",
      en: "This Ammon shares a name with the Ammon of Alma (Mosiah’s son) but is not the same person; the book calls him “a Zarahemla man” (7:3)."
    },
    related: ["a_seer_is_greater_than_a_prophet", "zeniff_over_zealous", "king_noah", "abinadi"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "a_seer_is_greater_than_a_prophet", book: "bom-mosiah", no: 10, kind: "other", type: "vision", rarity: 3,
    zh: "先見比先知更大", en: "A Seer Is Greater Than a Prophet",
    tag: { zh: "那個人有東西可以看，能翻譯古代的紀錄", en: "He Has Wherewith That He Can Look and Translate Ancient Records" },
    role: { zh: "二十四片與先見（8:13-19）", en: "The twenty-four plates and the seer (8:13–19)" },
    ch: [8],
    passages: ["8:13-19"],
    moves: [
      { zh: "翻譯古代紀錄的人", en: "A Man That Can Translate the Records", ref: "8:13",
        dzh: "我可以確實告訴王，有一個人能翻譯這些紀錄，那是神的恩賜，這東西叫「翻譯器」。",
        den: "I can assuredly tell thee, O king, of a man that can translate the records; for he has wherewith that he can look, and translate all records that are of ancient date" },
      { zh: "先見比先知更大", en: "A Seer Is Greater Than a Prophet", ref: "8:15",
        dzh: "王說，先見比先知更大。",
        den: "And the king said that a seer is greater than a prophet." }
    ],
    traits: [
      { k: "strength", zh: "這個「翻譯」是被描述為「神的恩賜」（8:13）", en: "The “translation” is described as “a gift from God” (8:13)" },
      { k: "weakness", zh: "「翻譯器」的細節，經文只有簡短說明，後來的詮釋各異", en: "The text gives only a brief note on the “interpreters,” and later readings vary" }
    ],
    lesson: {
      zh: "林海王有一件事一直放在心上：他的人民找到過二十四片古代的金屬片，上面刻著不知名的文字，沒有人能讀。艾蒙說，他們的王摩賽亞能翻譯：他有「可以看的東西」，是神給的恩賜，叫「翻譯器」（8:13）。林海王回答：「先見比先知更大」（8:15）；艾蒙補充說，先見是「先知與啟示者」，能知道過去、未來的事（8:16-17）。這個故事，是後來摩賽亞翻譯以帖書（28:11-17）的鋪陳，也與約瑟·斯密翻譯摩爾門經的故事相近，末世聖徒教會的信徒常把兩者連在一起讀。教會外的讀者則多把這看作書中對自身翻譯方式的描述。",
      en: "King Limhi has something heavy on his mind: his people found twenty-four ancient metal plates engraved in an unknown script that no one can read. Ammon says their king Mosiah can translate: he has “wherewith that he can look,” a gift from God, called “interpreters” (8:13). Limhi answers, “a seer is greater than a prophet” (8:15); Ammon adds that a seer is “a revelator and a prophet,” who can know things past and to come (8:16–17). The story leads up to Mosiah’s translation of Ether (28:11–17) and is close to the story of Joseph Smith’s translation of the Book of Mormon, which Latter-day Saints often read together. Readers outside the Church mostly see it as the book’s description of its own translation."
    },
    quote: { ref: "8:15",
      zh: "先見比先知更大",
      en: "a seer is greater than a prophet" },
    keyVerses: ["8:9", "8:11", "8:13", "8:15", "8:16", "8:17", "8:19"],
    intro: {
      zh: "「先見比先知更大。」（8:15）「翻譯器」（interpreters）這個詞在 8:13、28:13-14，與以帖書 3:23-28 出現；是兩塊透明的石頭，用來翻譯。末世聖徒教會的信徒把它與烏陵和土明（出埃及記 28:30）連在一起。二十四片的內容（雅列人的紀錄，就是以帖書）在 8–9 章與以帖書中說明。",
      en: "“A seer is greater than a prophet” (8:15). The “interpreters” appear in 8:13, 28:13–14 and Ether 3:23–28; two clear stones used for translating. Latter-day Saints link them with the Urim and Thummim (Exodus 28:30). The contents of the twenty-four plates (the Jaredite record, which is the Book of Ether) are explained in chs. 8–9 and in Ether."
    },
    tip: {
      zh: "「翻譯器」出現在 8:13、28:13-14 與以帖書 3:23-28，末世聖徒教會的信徒把它與烏陵和土明（出埃及記 28:30）連在一起；二十四片的內容是以帖書。",
      en: "The “interpreters” appear in 8:13, 28:13–14 and Ether 3:23–28, and Latter-day Saints link them with the Urim and Thummim (Exodus 28:30); the twenty-four plates are the Book of Ether."
    },
    related: ["ammon_finds_limhi", "sons_of_mosiah", "king_benjamins_address", "mosiah_ends_the_kings"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "burdens_made_light", book: "bom-mosiah", no: 11, kind: "other", type: "harvest", rarity: 4,
    zh: "重擔變輕", en: "Burdens Made Light",
    tag: { zh: "我要減輕你們肩上的重擔", en: "I Will Also Ease the Burdens Which Are Put upon Your Shoulders" },
    role: { zh: "阿爾瑪的人民在奴役中（24 章）", en: "Alma’s people in bondage (ch. 24)" },
    ch: [24],
    passages: ["24:8-25"],
    moves: [
      { zh: "我也要減輕重擔", en: "I Will Ease the Burdens", ref: "24:14",
        dzh: "我也要減輕加在你們肩上的重擔，使你們在奴役中，連背上也感覺不到。",
        den: "I will also ease the burdens which are put upon your shoulders, that even you cannot feel them upon your backs, even while you are in bondage" },
      { zh: "重擔變輕", en: "The Burdens Were Made Light", ref: "24:15",
        dzh: "加在阿爾瑪和他弟兄身上的重擔被減輕了；主加給他們力量，使他們輕鬆地承擔重擔。",
        den: "the burdens which were laid upon Alma and his brethren were made light; yea, the Lord did strengthen them that they could bear up their burdens with ease" }
    ],
    traits: [
      { k: "strength", zh: "他們被禁止禱告，仍在心裡禱告，主「知道他們心裡的」（24:11-12）", en: "Forbidden to pray aloud, they pray in their hearts and the Lord “knew the thoughts of their hearts” (24:11–12)" },
      { k: "weakness", zh: "他們仍是奴隸；主沒有立刻解放他們，而是先減輕重擔（24:14-15）", en: "They are still slaves; the Lord first lightens the burden rather than at once freeing them (24:14–15)" }
    ],
    lesson: {
      zh: "艾繆倫是挪亞王的祭司之首，如今成了拉曼人的官員，他迫害阿爾瑪的人民，並宣布：誰向神禱告，就要被處死（24:8-11）。他們就在心裡禱告，主「知道他們心裡的思想」，對他們說：「你們要抬起頭，歡喜，因為我知道你們與我立的約；我要與我的人民立約，使他們從奴役中得釋放」（24:13）。接著是這句話：「我也要減輕加在你們肩上的重擔，使你們在奴役中，連背上也感覺不到」（24:14）。重擔沒有立刻消失，但是「變輕了」；主「加給他們力量，使他們輕鬆地承擔」，他們「歡喜且耐心地順服」（24:15）。後來，在一個深夜，他們被帶出奴役（24:16-25）。這個故事描述了一種恩典：不是拿走重擔，而是使人能背得起。",
      en: "Amulon, chief of Noah’s priests, is now an official under the Lamanites; he persecutes Alma’s people and decrees that anyone who prays to God shall be put to death (24:8–11). They pray in their hearts, and the Lord “knew the thoughts of their hearts” and says, “Lift up your heads and be of good comfort, for I know of the covenant which ye have made unto me; and I will covenant with my people and deliver them out of bondage” (24:13). Then this line: “I will also ease the burdens which are put upon your shoulders, that even you cannot feel them upon your backs, even while you are in bondage” (24:14). The burden does not vanish at once but is “made light”; the Lord “did strengthen them that they could bear up their burdens with ease,” and they submitted “cheerfully and with patience” (24:15). Later, in the night, they are led out of bondage (24:16–25). The story describes one kind of grace: not taking the burden away but making it bearable."
    },
    quote: { ref: "24:15",
      zh: "主加給他們力量，使他們輕鬆地承擔重擔",
      en: "the Lord did strengthen them that they could bear up their burdens with ease" },
    keyVerses: ["24:8", "24:11", "24:12", "24:13", "24:14", "24:15", "24:16", "24:25"],
    intro: {
      zh: "「主加給他們力量，使他們輕鬆地承擔重擔。」（24:15）這個故事常被信徒當作祈禱得到安慰的例子；它與耶穌在馬太福音 11:28-30（「我的擔子是輕省的」）與哥林多後書 12:9（「我的恩典夠你用」）有相近之處。艾繆倫在書中也是阿賓納代預言的應驗對象之一。",
      en: "“The Lord did strengthen them that they could bear up their burdens with ease” (24:15). Believers often take this story as an example of comfort through prayer; it has some resemblance to Jesus’s words in Matthew 11:28–30 (“my burden is light”) and 2 Corinthians 12:9 (“my grace is sufficient for you”). Amulon is also one of the fulfillments of Abinadi’s prophecy in the book."
    },
    tip: {
      zh: "這個故事與馬太福音 11:28-30、哥林多後書 12:9 有相近之處；艾繆倫也是阿賓納代預言的應驗對象之一。",
      en: "The story resembles Matthew 11:28–30 and 2 Corinthians 12:9; Amulon is also one of the fulfillments of Abinadi’s prophecy."
    },
    related: ["alma_the_elder", "waters_of_mormon", "are_we_not_all_beggars", "abinadi"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "alma_the_younger_and_the_angel", book: "bom-mosiah", no: 12, kind: "person", type: "power", rarity: 5,
    zh: "小阿爾瑪與天使", en: "Alma the Younger and the Angel",
    tag: { zh: "全人類都必須重生", en: "All Mankind Must Be Born Again" },
    role: { zh: "從反對教會到悔改（27 章）", en: "From opposing the church to repentance (ch. 27)" },
    ch: [27],
    passages: ["27:8-37"],
    moves: [
      { zh: "天使顯現，如雷的聲音", en: "The Angel Spake as with a Voice of Thunder", ref: "27:11",
        dzh: "他們四處反叛神的時候，主的天使顯現了；他從雲中降下，聲音如雷，使他們腳下的地震動。",
        den: "the angel of the Lord appeared unto them; and he descended as it were in a cloud; and he spake as it were with a voice of thunder" },
      { zh: "全人類都必須重生", en: "All Mankind … Must Be Born Again", ref: "27:25",
        dzh: "主說：不要驚奇，全人類、男女、一切國家、族類、方言與民族，都必須重生。",
        den: "Marvel not that all mankind, yea, men and women, all nations, kindreds, tongues and people, must be born again; yea, born of God" }
    ],
    traits: [
      { k: "strength", zh: "他的悔改極其徹底，後來成為全書的核心人物（27:23-31）", en: "His repentance is thorough and he becomes a central figure of the book (27:23–31)" },
      { k: "weakness", zh: "他先前「想要毀壞教會」，也使許多人偏離（27:8-10）", en: "He had sought “to destroy the church” and led many astray (27:8–10)" }
    ],
    lesson: {
      zh: "小阿爾瑪是老阿爾瑪的兒子，他和摩賽亞的四個兒子，一起去「毀壞教會，使主的子民走偏」（27:8-10）。在路上，一位天使顯現，聲音如雷，使地震動，天使質問：「阿爾瑪，你為甚麼逼迫神的教會？」（27:13）。阿爾瑪倒在地上，不能說話，不能動，三天三夜（27:19）。他醒來，說出一句話：「我已悔改我的罪；我已被主救贖；看哪，我是由靈而生的」（27:24）。他說：「全人類，男男女女，所有的國家、族類、方言與民族，都必須重生；是的，要由神而生，從他們屬肉體和墮落的狀態，改變為公義的狀態」（27:25）。從此，他放棄原來的路，去傳講好信息。",
      en: "The younger Alma, the elder Alma’s son, with the four sons of Mosiah, set out “to destroy the church, and to lead astray the people of the Lord” (27:8–10). On the road an angel appears, speaking as with thunder so that the earth shakes, and asks, “Alma, why persecutest thou the church of God?” (27:13). Alma falls to the ground, unable to speak or move for three days and nights (27:19). He wakes and says, “I have repented of my sins, and have been redeemed of the Lord; behold I am born of the Spirit” (27:24). He says, “all mankind, yea, men and women, all nations, kindreds, tongues and people, must be born again; yea, born of God, changed from their carnal and fallen state, to a state of righteousness” (27:25). From then on he gives up his old path and goes to proclaim the good news."
    },
    quote: { ref: "27:25",
      zh: "全人類、男女、一切國家、族類、方言與民族，都必須重生",
      en: "all mankind, yea, men and women, all nations, kindreds, tongues and people, must be born again; yea, born of God" },
    keyVerses: ["27:8", "27:10", "27:11", "27:13", "27:19", "27:24", "27:25", "27:28"],
    intro: {
      zh: "「全人類、男女、一切國家、族類、方言與民族，都必須重生。」（27:25）這個故事與保羅在大馬士革路上的經歷（使徒行傳 9 章）相近：一個迫害者，被一個異象攔住，成為傳道者。「重生」與約翰福音 3:3-7 相近。阿爾瑪是下一卷書阿爾瑪書的主角。",
      en: "“All mankind, yea, men and women, all nations, kindreds, tongues and people, must be born again; yea, born of God” (27:25). The story resembles Paul’s experience on the Damascus road (Acts 9): a persecutor stopped by a vision and made a preacher. “Born again” is close to John 3:3–7. Alma is the main figure of the next book, Alma."
    },
    tip: {
      zh: "這個故事與保羅在大馬士革路上的經歷（使徒行傳 9 章）相近；「重生」與約翰福音 3:3-7 相近；阿爾瑪是下一卷書的主角。",
      en: "The story resembles Paul on the Damascus road (Acts 9); “born again” is close to John 3:3–7; Alma is the main figure of the next book."
    },
    related: ["sons_of_mosiah", "natural_man_and_mighty_change", "alma_the_elder", "mosiah_ends_the_kings"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "sons_of_mosiah", book: "bom-mosiah", no: 13, kind: "other", type: "love", rarity: 4,
    zh: "摩賽亞的兒子們", en: "The Sons of Mosiah",
    tag: { zh: "他們不忍心有任何一個人的靈魂滅亡", en: "They Could Not Bear That Any Human Soul Should Perish" },
    role: { zh: "放棄王位，去向拉曼人傳教（28 章）", en: "They give up the kingdom to preach to the Lamanites (ch. 28)" },
    ch: [28],
    passages: ["28:1-9", "28:11-20"],
    moves: [
      { zh: "要向每一個人宣告救恩", en: "That Salvation Should Be Declared to Every Creature", ref: "28:3",
        dzh: "他們渴望把救恩傳給每一個受造的人，因為他們不忍心有任何一個靈魂滅亡。",
        den: "they were desirous that salvation should be declared to every creature, for they could not bear that any human soul should perish" },
      { zh: "摩賽亞翻譯雅列人的紀錄", en: "Mosiah Translates the Record", ref: "28:11",
        dzh: "他把刻在銅頁片上的紀錄、尼腓的頁片，以及他按神的吩咐保存的一切東西，都取出來。",
        den: "he took the records which were engraven on the plates of brass, and also the plates of Nephi, and all the things which he had kept and preserved" }
    ],
    traits: [
      { k: "strength", zh: "放下王位與安逸，要去向曾經的敵人傳福音（28:1-3）", en: "Give up the throne and ease to preach to former enemies (28:1–3)" },
      { k: "weakness", zh: "他們曾經是教會的迫害者（27:10）", en: "They had been the church’s persecutors (27:10)" }
    ],
    lesson: {
      zh: "摩賽亞的四個兒子（艾蒙、亞倫、奧姆納、海姆乃）在悔改之後，有了一個奇特的渴望：去向拉曼人傳福音。他們過去是迫害者，如今「不忍心有任何一個人的靈魂滅亡；是的，連『有人要承受無盡的痛苦』的想法，都使他們戰慄發抖」（28:3）。他們請求父親放他們走，並放棄了王位的繼承（28:10）。主對摩賽亞說，要讓他們去，並應許保護他們（28:6-7）。他們帶著極大的決心前往拉曼人的地，這一趟傳道的故事，成為阿爾瑪書的重要部分。同一章，摩賽亞用「翻譯器」翻譯了二十四片，就是以帖書（28:11-17）。這章為摩賽亞書的結尾，也預備了阿爾瑪書。",
      en: "After repenting, the four sons of Mosiah (Ammon, Aaron, Omner and Himni) have a surprising desire: to preach to the Lamanites. They had been persecutors, and now “they could not bear that any human soul should perish; yea, even the very thoughts that any soul should endure endless torment did cause them to quake and tremble” (28:3). They ask their father to let them go, and give up the succession to the throne (28:10). The Lord tells Mosiah to let them go and promises to protect them (28:6–7). They go with great resolve to the land of the Lamanites, and the story of this mission becomes a large part of Alma. In the same chapter Mosiah translates the twenty-four plates with the “interpreters,” which is the Book of Ether (28:11–17). The chapter closes Mosiah and prepares for Alma."
    },
    quote: { ref: "28:3",
      zh: "他們不忍心有任何一個人的靈魂滅亡",
      en: "they could not bear that any human soul should perish" },
    keyVerses: ["28:1", "28:2", "28:3", "28:5", "28:6", "28:10", "28:11", "28:17"],
    intro: {
      zh: "「他們不忍心有任何一個人的靈魂滅亡。」（28:3）四個兒子的名字，艾蒙、亞倫、奧姆納、海姆乃，與先前提過的艾蒙（7 章）同名但不同人。他們的傳道經歷，在阿爾瑪書 17–26 章詳述。「無盡的痛苦」（endless torment）一語，在末世聖徒教會的教義中，與其他基督教傳統對永遠審判的看法有不同的說明。",
      en: "“They could not bear that any human soul should perish” (28:3). The sons’ names (Ammon, Aaron, Omner, Himni); the Ammon here shares a name with the earlier one (ch. 7) but is a different man. Their mission is told in detail in Alma 17–26. “Endless torment” is explained differently in Latter-day Saint doctrine from other Christian traditions’ views of eternal judgment."
    },
    tip: {
      zh: "四個兒子的名字是艾蒙、亞倫、奧姆納、海姆乃，艾蒙與 7 章的艾蒙同名但不同人；他們的傳道經歷在阿爾瑪書 17–26 章詳述。",
      en: "The four sons are Ammon, Aaron, Omner and Himni, and this Ammon is a different man from the one in ch. 7; their mission is told in Alma 17–26."
    },
    related: ["alma_the_younger_and_the_angel", "mosiah_ends_the_kings", "a_seer_is_greater_than_a_prophet", "alma_the_elder"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "mosiah_ends_the_kings", book: "bom-mosiah", no: 14, kind: "other", type: "wisdom", rarity: 4,
    zh: "摩賽亞廢除王權", en: "Mosiah Ends the Monarchy",
    tag: { zh: "人民的聲音很少選擇不正的事", en: "It Is Not Common That the Voice of the People Desireth Anything Contrary to That Which Is Right" },
    role: { zh: "從王政到士師（29 章）", en: "From kings to judges (ch. 29)" },
    ch: [29],
    passages: ["29:25-39"],
    moves: [
      { zh: "人民的聲音很少選擇不正的事", en: "The Voice of the People", ref: "29:26",
        dzh: "人民的聲音很少想要違反正義的事；但是人民中較少的一部分，常常想要不正的事。",
        den: "it is not common that the voice of the people desireth anything contrary to that which is right" },
      { zh: "每個人都有平等的機會", en: "Every Man Should Have an Equal Chance", ref: "29:38",
        dzh: "他們放棄了立王的渴望，只熱切希望每個人都有平等的機會；每個人都願意為自己的罪負責。",
        den: "they relinquished their desires for a king, and became exceedingly anxious that every man should have an equal chance throughout all the land" }
    ],
    traits: [
      { k: "strength", zh: "自願放棄權力，並制定法律：「按人民的聲音」處理事務（29:25-26）", en: "Voluntarily gives up power and legislates that business be done “by the voice of the people” (29:25–26)" },
      { k: "weakness", zh: "他也警告：若人民選擇不義，審判就要來（29:27）", en: "He also warns: if the people choose iniquity, judgment will come (29:27)" }
    ],
    lesson: {
      zh: "摩賽亞年老，兒子們都不要王位。他提出一個辦法：廢除王權，改設士師，並說出一個原則：「人民的聲音很少想要違反正義的事；但是人民中較少的一部分，常常想要不正的事。所以你們要遵守，並把它立為你們的法律：以人民的聲音來處理你們的事務」（29:26）。他同時警告：「若有一天，人民的聲音選擇罪惡，那時神的審判就會臨到你們」（29:27）。他舉出挪亞王的例子，說明不義的王「使人民犯罪」（29:18-23）。人民接受了，「放棄立王的渴望，熱切希望每個人都有平等的機會；每個人都願意為自己的罪負責」（29:38）。這是摩爾門經中，關於公民治理最重要的一章。",
      en: "Old Mosiah finds none of his sons wants the throne. He proposes ending the monarchy and appointing judges, and states a principle: “it is not common that the voice of the people desireth anything contrary to that which is right; but it is common for the lesser part of the people to desire that which is not right; therefore this shall ye observe and make it your law—to do your business by the voice of the people” (29:26). He also warns: “if the time comes that the voice of the people doth choose iniquity, then is the time that the judgments of God will come upon you” (29:27). He cites king Noah’s example of a wicked king who “caused his people to commit sin” (29:18–23). The people accept, “they relinquished their desires for a king, and became exceedingly anxious that every man should have an equal chance throughout all the land; yea, and every man expressed a willingness to answer for his own sins” (29:38). It is the book’s most important chapter on civic government."
    },
    quote: { ref: "29:26",
      zh: "人民的聲音很少想要違反正義的事",
      en: "it is not common that the voice of the people desireth anything contrary to that which is right" },
    keyVerses: ["29:13", "29:16", "29:25", "29:26", "29:27", "29:36", "29:38"],
    intro: {
      zh: "「人民的聲音很少想要違反正義的事。」（29:26）這是摩爾門經論公民治理的經典章節，常被引用在公民責任與民主的討論中。聖經中的立王，與撒母耳記上 8 章（以色列人要求立王，撒母耳警告）有對照之處。這一章的結尾，是摩賽亞書的結束，也是士師時代（阿爾瑪書）的開始。",
      en: "“It is not common that the voice of the people desireth anything contrary to that which is right” (29:26). This is the book’s classic chapter on civic government, often cited in discussions of civic duty and democracy. The Bible’s kingship story contrasts with 1 Samuel 8 (Israel asks for a king; Samuel warns). The chapter ends Mosiah and begins the era of the judges (Alma)."
    },
    tip: {
      zh: "這是摩爾門經論公民治理的經典章節；與撒母耳記上 8 章（以色列人要求立王）有對照之處；這一章的結尾是摩賽亞書的結束，也是士師時代（阿爾瑪書）的開始。",
      en: "This is the book’s classic chapter on civic government; it contrasts with 1 Samuel 8; the chapter ends Mosiah and begins the era of the judges (Alma)."
    },
    related: ["king_noah", "king_benjamins_address", "sons_of_mosiah", "alma_the_younger_and_the_angel"]
  }

);
