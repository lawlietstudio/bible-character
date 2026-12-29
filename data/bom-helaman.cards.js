// 摩爾門經人物卡 · 希拉曼書 (Helaman) — book info + cards.
// Verse text comes from data/bom-helaman.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// (希拉曼, 派賀藍, 凱虛庫門, 甘大安敦, 尼腓, 李海, 柯林德茂, 撒母耳 …).
// Flagged rather than decided: the book's linking of prosperity, pride and ruin; the secret combinations; and the signs
// foretold by Samuel.

window.BOOKS.push({
  id: "bom-helaman",
  zh: "希拉曼書", en: "Helaman", abbr: { zh: "希", en: "Hel" },
  order: 76, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Book of Helaman",
  enOnly: true, official: "hel",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 16,
  fan: ["build_on_the_rock_of_redeemer", "nephi_on_the_garden_tower", "samuel_the_lamanite"],
  summary: {
    zh: "希拉曼書記載約主前 52 年至主前 1 年。尼腓人的首席審判官之位引發爭奪與暗殺，甘大安敦的秘密結社興起。希拉曼的兒子尼腓和李海被囚時，火柱圍繞他們；許多拉曼人歸信，一時比尼腓人更正義。尼腓後來在花園高塔上禱告，揭露審判官被殺的秘密，又得印證的權柄，祈求以饑荒代替刀劍使人悔改。末段拉曼人撒母耳站在城牆上，預言基督降生和死亡的兆頭。全書反覆呈現驕傲、滅亡與悔改的循環。",
    en: "Helaman covers about 52 to 1 BC. A struggle over the judgment seat brings murder and the rise of Gadianton’s secret band. Helaman’s sons Nephi and Lehi are imprisoned and ringed with fire; many Lamanites are converted and for a while are more righteous than the Nephites. Nephi prays on a garden tower, exposes a chief judge’s murder, receives sealing power and asks for famine rather than sword to turn the people. At the end Samuel the Lamanite, on the city wall, foretells signs of Christ’s birth and death. The cycle of pride, ruin and repentance repeats."
  },
  outline: [
    { zh: "審判官之爭與暗殺", en: "A contest and an assassination" },
    { zh: "甘大安敦興起", en: "Gadianton rises" },
    { zh: "移民與教會增長；驕傲滋生", en: "Migration, growth and pride" },
    { zh: "尼腓人失地與悔改", en: "Loss and humbling" },
    { zh: "尼腓和李海在獄中", en: "Nephi and Lehi in prison" },
    { zh: "拉曼人勝過尼腓人的義", en: "Lamanites outshine the Nephites" },
    { zh: "尼腓在塔上禱告", en: "Nephi prays on the tower" },
    { zh: "尼腓對審判官說話", en: "Nephi rebukes the judges" },
    { zh: "揭露兇案", en: "A murder exposed" },
    { zh: "印證的權柄", en: "Power to seal" },
    { zh: "饑荒與悔改", en: "Famine and repentance" },
    { zh: "摩爾門論人心", en: "Mormon on the human heart" },
    { zh: "撒母耳講道", en: "Samuel preaches" },
    { zh: "基督降生與死亡的兆頭", en: "Signs of Christ’s birth and death" },
    { zh: "撒母耳警告與盼望", en: "Warnings and hope" },
    { zh: "城牆上的箭矢", en: "Arrows at the wall" }
  ],
  notes: {
    zh: "小提示：希拉曼書沿用「年份」記事，從士師時代第 40 年到第 90 年。書中多次出現「甘大安敦的秘密結社」，是後文的重要線索。撒母耳的預言在 3 尼腓記的開頭應驗。第 12 章是摩爾門插入的感嘆。本站照書中敘述介紹，不評定其歷史性。",
    en: "Good to know: Helaman dates events by years of the judges, from the fortieth to the ninetieth. Gadianton’s secret band recurs and matters later. Samuel’s prophecies are fulfilled at the start of 3 Nephi. Chapter 12 is Mormon’s own reflection. This site tells the story as the book does and does not judge its history."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "contest_for_the_judgment_seat", book: "bom-helaman", no: 1, kind: "person", type: "scheme", rarity: 2,
    zh: "審判官之爭", en: "The Contest for the Judgment Seat",
    tag: { zh: "派賀藍被刺", en: "Pahoran Murdered" },
    role: { zh: "派賀藍眾子爭位引發的暗殺（1 章）", en: "A succession quarrel ends in murder (ch. 1)" },
    ch: [1],
    passages: ["1:1-13"],
    moves: [
      { zh: "嚴重分歧", en: "A Serious Difficulty", ref: "1:1",
        dzh: "尼腓人中間開始有嚴重的爭執。",
        den: "there began to be a serious difficulty among the people of the Nephites." },
      { zh: "凱虛庫門行刺", en: "Kishkumen Strikes", ref: "1:9",
        dzh: "他們派凱虛庫門到審判席前，趁派賀藍坐著時刺殺了他。",
        den: "they sent forth one Kishkumen, even to the judgment-seat of Pahoran, and murdered Pahoran as he sat upon the judgment-seat." }
    ],
    traits: [
      { k: "weakness", zh: "為爭權不惜流血", en: "Ready to shed blood for office" },
      { k: "identity", zh: "士師時代第 40 年", en: "The fortieth year of the judges" }
    ],
    lesson: {
      zh: "派賀藍死後，三個兒子爭審判官之位。按民意選出派賀藍（小派賀藍），另一方的支持者卻派殺手行刺。爭權一旦超過原則，公共制度就會被暗殺侵蝕。一個社會的和平，要看失敗的一方是否接受結果。",
      en: "After Pahoran dies, three sons contend for the judgment seat. The people choose one, and a rival’s supporters send an assassin. When ambition outruns principle, public institutions are eaten away by murder. A society’s peace depends on whether the losing side accepts the outcome."
    },
    quote: { ref: "1:2",
      zh: "誰應坐上審判席，引起了嚴重爭執",
      en: "there began to be a serious contention concerning who should have the judgment-seat" },
    keyVerses: ["1:1", "1:2", "1:9", "1:11"],
    intro: {
      zh: "全書從一場政治暗殺開始（1:9）。",
      en: "The book opens with a political murder (1:9)."
    },
    tip: {
      zh: "留意這事件如何引出甘大安敦。",
      en: "Watch how it leads to Gadianton."
    },
    related: ["gadiantons_secret_band", "helaman_the_younger"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "gadiantons_secret_band", book: "bom-helaman", no: 2, kind: "person", type: "scheme", rarity: 3,
    zh: "甘大安敦的秘密結社", en: "Gadianton’s Secret Band",
    tag: { zh: "能言善道的首領", en: "Expert in Many Words" },
    role: { zh: "凱虛庫門黨羽的領袖（2 章）", en: "Leader of Kishkumen’s band (ch. 2)" },
    ch: [2, 6],
    passages: ["2:2-14", "6:18-30"],
    moves: [
      { zh: "能言善道", en: "Silver Tongue", ref: "2:4",
        dzh: "甘大安敦很會說話，也很懂得暗中殺人搶掠的手法。",
        den: "Gadianton, who was exceedingly expert in many words, and also in his craft" },
      { zh: "導致傾覆", en: "Road to Ruin", ref: "2:13",
        dzh: "這甘大安敦果然使尼腓民幾乎全然滅亡。",
        den: "this Gadianton did prove the overthrow, yea, almost the entire destruction of the people of Nephi." }
    ],
    traits: [
      { k: "weakness", zh: "以秘密誓言和利益結黨", en: "Binds followers by secret oaths and gain" },
      { k: "identity", zh: "希拉曼書反覆出現的威脅", en: "A recurring threat in the book" }
    ],
    lesson: {
      zh: "甘大安敦的力量在言辭和秘密。6 章說這些誓言不是來自聖物紀錄，而是由那引誘始祖的同一位放在人心裡。腐敗常藏在小圈子裡，用利益和沉默維繫。透明和誠實是對抗它的方法。",
      en: "Gadianton’s power is talk and secrecy. Chapter 6 says the oaths did not come from the sacred records but were put into his heart by the same being who enticed our first parents. Corruption hides in closed circles held by profit and silence; openness and honesty resist it."
    },
    quote: { ref: "6:29",
      zh: "仍要進行黑暗和秘密謀殺的工作",
      en: "to still carry on the work of darkness, and of secret murder" },
    keyVerses: ["2:4", "2:13", "6:26", "6:29"],
    intro: {
      zh: "一個言辭圓滑的首領（2:4）。",
      en: "A smooth-talking leader (2:4)."
    },
    tip: {
      zh: "對照約翰福音 8:44。",
      en: "Compare John 8:44."
    },
    related: ["contest_for_the_judgment_seat", "servant_who_saved_helaman"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "servant_who_saved_helaman", book: "bom-helaman", no: 3, kind: "person", type: "wisdom", rarity: 2,
    zh: "希拉曼的僕人", en: "Helaman’s Servant",
    tag: { zh: "識破陰謀", en: "Uncovering the Plot" },
    role: { zh: "機警護主的人（2 章）", en: "A watchful man who saved his master (ch. 2)" },
    ch: [2],
    passages: ["2:6-9"],
    moves: [
      { zh: "套出真相", en: "Drawing Out the Truth", ref: "2:8",
        dzh: "僕人得知凱虛庫門的心意，明白他要行兇。",
        den: "when the servant of Helaman had known all the heart of Kishkumen" },
      { zh: "一擊制止", en: "Stopped", ref: "2:9",
        dzh: "僕人在往審判席的路上刺死了凱虛庫門。",
        den: "the servant of Helaman, as they were going forth unto the judgment-seat, did stab Kishkumen even to the heart" }
    ],
    traits: [
      { k: "strength", zh: "機警而果斷", en: "Alert and decisive" },
      { k: "identity", zh: "名字沒有記下的忠僕", en: "An unnamed loyal servant" }
    ],
    lesson: {
      zh: "凱虛庫門又想行刺希拉曼，一名僕人夜裡出外打聽，以同黨暗號套出計劃，阻止了他。忠心的小人物可以改變大事。注意：這是故事裡的自衛行動，不是叫人用暴力解決紛爭。",
      en: "Kishkumen plots to kill Helaman; a servant out at night learns of it by the band’s own sign and stops him. A faithful nobody can change great events. Note this is defence within the story, not a model for settling quarrels by force."
    },
    quote: { ref: "2:9",
      zh: "他跑去把一切告訴希拉曼",
      en: "And he ran and told Helaman all the things which he had seen, and heard, and done." },
    keyVerses: ["2:6", "2:8", "2:9"],
    intro: {
      zh: "一個沒有名字的英雄（2:6-9）。",
      en: "A nameless hero (2:6–9)."
    },
    tip: {
      zh: "發現危險時，及時告訴可信的人。",
      en: "When you see danger, tell someone trustworthy."
    },
    related: ["gadiantons_secret_band", "helaman_the_younger"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "helaman_the_younger", book: "bom-helaman", no: 4, kind: "person", type: "faith", rarity: 3,
    zh: "希拉曼（審判官）", en: "Helaman the Judge",
    tag: { zh: "公正治理", en: "Judging Uprightly" },
    role: { zh: "繼任首席審判官（2–3 章）", en: "The new chief judge (chs. 2–3)" },
    ch: [2, 3],
    passages: ["3:20-37"],
    moves: [
      { zh: "公正審判", en: "Just Rule", ref: "3:20",
        dzh: "希拉曼公正地坐在審判席上，遵守神的律法。",
        den: "Helaman did fill the judgment-seat with justice and equity" },
      { zh: "握住神的話", en: "Lay Hold on the Word", ref: "3:29",
        dzh: "凡願意的，都可以握住活潑有功效的神的話。",
        den: "whosoever will may lay hold upon the word of God, which is quick and powerful" }
    ],
    traits: [
      { k: "strength", zh: "在繁榮中仍持守公義", en: "Upright amid prosperity" },
      { k: "identity", zh: "尼腓和李海的父親", en: "Father of Nephi and Lehi" }
    ],
    lesson: {
      zh: "希拉曼治理期間人民增多，也有大量移往北方。摩爾門在這裡插入一段：神的話像利劍，引人走窄路，越過悲苦的深淵。治國與靈修並行：領袖的品格影響百姓。",
      en: "In Helaman’s time the people multiply and many move north. Mormon inserts: the word of God is quick and powerful and leads the man of Christ along a strait and narrow course across the gulf of misery. Governing and spiritual life go together; a leader’s character shapes a people."
    },
    quote: { ref: "3:29",
      zh: "引領基督的人走上狹窄的道路",
      en: "lead the man of Christ in a strait and narrow course" },
    keyVerses: ["3:20", "3:29", "3:30", "3:37"],
    intro: {
      zh: "公正的審判官（3:20）。",
      en: "A just judge (3:20)."
    },
    tip: {
      zh: "對照尼腓一書 8 章鐵桿的異象。",
      en: "Compare the iron rod of 1 Nephi 8."
    },
    related: ["servant_who_saved_helaman", "humble_amid_persecution"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "humble_amid_persecution", book: "bom-helaman", no: 5, kind: "person", type: "love", rarity: 3,
    zh: "謙卑的信徒", en: "The Humble Believers",
    tag: { zh: "禁食禱告，心得潔淨", en: "Fasting and Sanctified Hearts" },
    role: { zh: "在驕傲風氣中持守的少數（3 章）", en: "The faithful few amid rising pride (ch. 3)" },
    ch: [3],
    passages: ["3:33-37"],
    moves: [
      { zh: "禁食禱告", en: "Fast and Pray", ref: "3:35",
        dzh: "他們常常禁食禱告，在謙卑中越發堅強，在基督的信心上越發堅定。",
        den: "they did fast and pray oft, and did wax stronger and stronger in their humility, and firmer and firmer in the faith of Christ" },
      { zh: "心歸向神", en: "Yielding the Heart", ref: "3:35",
        dzh: "他們把心交給神，因而成聖。",
        den: "which sanctification cometh because of their yielding their hearts unto God." }
    ],
    traits: [
      { k: "strength", zh: "受迫害仍喜樂", en: "Joyful even when persecuted" },
      { k: "identity", zh: "教會中謙卑的部分人", en: "The humble part of the church" }
    ],
    lesson: {
      zh: "教會中有人驕傲，逼迫貧苦和謙卑的人。謙卑者沒有反擊，而是禁食禱告，靈魂充滿喜樂。成聖來自把心交給神。在團體裡，謙卑比聲量更持久。",
      en: "Pride grows in the church and the proud persecute the humble, who answer not with blows but with fasting and prayer and are filled with joy. Sanctification comes from yielding the heart. In a community humility outlasts noise."
    },
    quote: { ref: "3:35",
      zh: "靈魂充滿喜樂和安慰",
      en: "unto the filling their souls with joy and consolation" },
    keyVerses: ["3:33", "3:34", "3:35", "3:36"],
    intro: {
      zh: "逆境中的敬虔（3:35）。",
      en: "Devotion under pressure (3:35)."
    },
    tip: {
      zh: "對照雅各書 4:10。",
      en: "Compare James 4:10."
    },
    related: ["helaman_the_younger", "pride_and_loss_of_lands"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "pride_and_loss_of_lands", book: "bom-helaman", no: 6, kind: "other", type: "wisdom", rarity: 3,
    zh: "驕傲與失地", en: "Pride and Lost Lands",
    tag: { zh: "倚靠自己的力量", en: "Left in Their Own Strength" },
    role: { zh: "尼腓人失去大半土地（4 章）", en: "The Nephites lose most of their lands (ch. 4)" },
    ch: [4],
    passages: ["4:11-26"],
    moves: [
      { zh: "自誇的代價", en: "Left to Themselves", ref: "4:13",
        dzh: "因自誇力量，他們被任憑靠自己，便不興旺。",
        den: "they were left in their own strength; therefore they did not prosper" },
      { zh: "聖靈退去", en: "The Spirit Withdraws", ref: "4:24",
        dzh: "主的靈不住在不聖潔的殿中。",
        den: "the Spirit of the Lord doth not dwell in unholy temples" }
    ],
    traits: [
      { k: "weakness", zh: "富足後驕傲欺貧", en: "Rich, proud and hard on the poor" },
      { k: "identity", zh: "因摩羅乃式的勸勉回轉", en: "Turned back by the prophets’ preaching" }
    ],
    lesson: {
      zh: "尼腓人被拉曼人逼退，因為自大和不義。摩爾門的解釋是：他們只剩自己的力量。尼腓、李海和摩羅乃哈（Moronihah）勸他們悔改，才收復一些。靠自己到盡頭時，是回轉的機會。",
      en: "The Nephites are driven back because of boasting and wickedness; Mormon says they were left to their own strength. Nephi, Lehi and Moronihah preach repentance and some land is regained. Running out of one’s own strength can be the moment to turn."
    },
    quote: { ref: "4:23",
      zh: "教會開始衰微",
      en: "the church had begun to dwindle" },
    keyVerses: ["4:12", "4:13", "4:23", "4:24"],
    intro: {
      zh: "驕傲帶來失落（4:13）。",
      en: "Pride brings loss (4:13)."
    },
    tip: {
      zh: "對照箴言 16:18。",
      en: "Compare Proverbs 16:18."
    },
    related: ["humble_amid_persecution", "mormons_lament_on_pride"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "build_on_the_rock_of_redeemer", book: "bom-helaman", no: 7, kind: "other", type: "faith", rarity: 6,
    zh: "以救贖主為磐石", en: "Built on the Rock",
    tag: { zh: "風暴不能拖你下去", en: "No Storm Can Drag You Down" },
    role: { zh: "父親希拉曼的叮嚀（5:12）", en: "Helaman’s charge to his sons (5:12)" },
    ch: [5],
    passages: ["5:4-13"],
    moves: [
      { zh: "記念磐石", en: "Remember the Rock", ref: "5:12",
        dzh: "要記住：必須以我們的救贖主——神子基督——為根基。",
        den: "it is upon the rock of our Redeemer, who is Christ, the Son of God, that ye must build your foundation" },
      { zh: "穩固根基", en: "A Sure Foundation", ref: "5:12",
        dzh: "這是穩固的根基，在上面建造的人不會跌倒。",
        den: "which is a sure foundation, a foundation whereon if men build they cannot fall." }
    ],
    traits: [
      { k: "strength", zh: "反覆說「記住，記住」", en: "“Remember, remember”" },
      { k: "identity", zh: "兩子名尼腓和李海，以紀念祖先", en: "Sons named to remember their fathers" }
    ],
    lesson: {
      zh: "希拉曼給兩個兒子取祖先的名字，叫他們記得。勸告的中心是根基：暴風冰雹打來，建在磐石上的人不被拖入悲苦深淵。這與耶穌登山寶訓末段的兩種房屋相呼應（太 7:24-27）。問自己：我遇風暴時靠甚麼？",
      en: "Helaman named his sons after their forebears so they would remember. The heart of his charge is foundation: when the devil’s hail and storm beat, those on the rock are not dragged into misery. It echoes Jesus’ two houses (Matt 7:24–27). Ask: what do I stand on when storms come?"
    },
    quote: { ref: "5:12",
      zh: "以我們的救贖主基督為根基",
      en: "upon the rock of our Redeemer, who is Christ" },
    keyVerses: ["5:6", "5:9", "5:12", "5:13"],
    intro: {
      zh: "書中最常被引用的一節（5:12）。",
      en: "The book’s most quoted verse (5:12)."
    },
    tip: {
      zh: "對照馬太福音 7:24-27。",
      en: "Compare Matthew 7:24–27."
    },
    related: ["nephi_and_lehi_in_prison", "helaman_the_younger"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "nephi_and_lehi_in_prison", book: "bom-helaman", no: 8, kind: "person", type: "heaven", rarity: 5,
    zh: "尼腓與李海", en: "Nephi and Lehi",
    tag: { zh: "火柱環繞", en: "Encircled with Fire" },
    role: { zh: "在獄中的傳道兄弟（5 章）", en: "Two preaching brothers in prison (ch. 5)" },
    ch: [5],
    passages: ["5:21-50"],
    moves: [
      { zh: "微聲入心", en: "A Still Voice", ref: "5:30",
        dzh: "那不是雷聲，也不是喧嚷，而是極溫和的微聲，像耳語，直透靈魂。",
        den: "it was a still voice of perfect mildness, as if it had been a whisper, and it did pierce even to the very soul" },
      { zh: "火柱圍繞", en: "Pillar of Fire", ref: "5:43",
        dzh: "黑雲散去，他們看見自己被火柱環繞。",
        den: "they saw that they were encircled about, yea every soul, by a pillar of fire." }
    ],
    traits: [
      { k: "strength", zh: "平安地忍受囚禁", en: "Peaceful under imprisonment" },
      { k: "identity", zh: "因他們，許多拉曼人歸信", en: "Through them many Lamanites believe" }
    ],
    lesson: {
      zh: "兄弟被拉曼人囚禁數日。牆壁震動、黑雲籠罩，一個溫和的聲音三次呼喚；人們呼求悔改，雲散火柱繞身，天開，天使降臨。約三百人目睹，之後許多人歸信。神的聲音不一定大聲，但能入心。",
      en: "The brothers lie in a Lamanite prison for days. Walls shake, a dark cloud falls and a mild voice speaks three times; the captors cry to repent, the cloud lifts, fire surrounds them and angels minister. About three hundred see it and many believe. God’s voice need not be loud to pierce."
    },
    quote: { ref: "5:47",
      zh: "願你們平安，平安",
      en: "Peace, peace be unto you, because of your faith in my Well Beloved" },
    keyVerses: ["5:23", "5:30", "5:43", "5:47", "5:48"],
    intro: {
      zh: "監獄裡的天開（5:48）。",
      en: "Heaven opens in a prison (5:48)."
    },
    tip: {
      zh: "對照列王紀上 19:12 微小的聲音。",
      en: "Compare the small voice of 1 Kings 19:12."
    },
    related: ["build_on_the_rock_of_redeemer", "lamanites_turn_to_righteousness"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "lamanites_turn_to_righteousness", book: "bom-helaman", no: 9, kind: "person", type: "love", rarity: 4,
    zh: "歸信的拉曼人", en: "The Converted Lamanites",
    tag: { zh: "比尼腓人更正義", en: "More Righteous than the Nephites" },
    role: { zh: "角色大反轉（6 章）", en: "A great reversal (ch. 6)" },
    ch: [6],
    passages: ["6:1-41"],
    moves: [
      { zh: "互相往來", en: "Peace Restored", ref: "6:8",
        dzh: "拉曼人與尼腓人可以自由往來、交易獲利。",
        den: "the Lamanites did also go whithersoever they would" },
      { zh: "清除匪黨", en: "Band Destroyed", ref: "6:37",
        dzh: "拉曼人向匪黨中較惡的人傳道，使這幫在他們中間完全消滅。",
        den: "they did preach the word of God among the more wicked part of them, insomuch that this band of robbers was utterly destroyed from among the Lamanites." }
    ],
    traits: [
      { k: "strength", zh: "以傳道而非刀劍對付邪惡", en: "Meet wickedness with preaching" },
      { k: "identity", zh: "打破「我們與他們」的成見", en: "Overturns “us and them”" }
    ],
    lesson: {
      zh: "昔日的敵人歸信，甚至在義上超過尼腓人。他們對匪黨採取傳道的方式，而尼腓人卻支持匪黨。不要把人定型：今天的反對者明天可能走在你前面。",
      en: "Former enemies believe and even outshine the Nephites. They deal with robbers by preaching while the Nephites come to support them. Do not fix people in place: yesterday’s foe may walk ahead of you."
    },
    quote: { ref: "6:37",
      zh: "在他們中間傳神的話",
      en: "they did preach the word of God among the more wicked part of them" },
    keyVerses: ["6:1", "6:4", "6:17", "6:37"],
    intro: {
      zh: "敵我大逆轉（6:1）。",
      en: "The tables turn (6:1)."
    },
    tip: {
      zh: "對照約拿書尼尼微的悔改。",
      en: "Compare Nineveh in Jonah."
    },
    related: ["nephi_and_lehi_in_prison", "gadiantons_secret_band"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "nephi_on_the_garden_tower", book: "bom-helaman", no: 10, kind: "person", type: "vision", rarity: 5,
    zh: "花園塔上的尼腓", en: "Nephi on the Tower",
    tag: { zh: "路旁的禱告", en: "A Prayer by the Highway" },
    role: { zh: "尼腓的公開哀嘆（7–8 章）", en: "Nephi’s public lament (chs. 7–8)" },
    ch: [7, 8],
    passages: ["7:1-29", "8:11-28"],
    moves: [
      { zh: "思念往昔", en: "Longing for Old Days", ref: "7:7",
        dzh: "唉！但願我生在先祖尼腓初到之時。",
        den: "Oh, that I could have had my days in the days when my father Nephi first came out of the land of Jerusalem" },
      { zh: "要悔改", en: "Repent", ref: "7:28",
        dzh: "你們若不悔改，就必滅亡。",
        den: "except ye repent ye shall perish" }
    ],
    traits: [
      { k: "strength", zh: "敢當面指出審判官的罪", en: "Fearless before corrupt judges" },
      { k: "weakness", zh: "深深的無力和憂傷", en: "Heavy with grief" }
    ],
    lesson: {
      zh: "尼腓回到故鄉，看見貪污和結黨，在塔上向天傾訴，引來群眾。他引用摩西舉起銅蛇的例子：看著神子而信的人可活。批評時帶著眼淚，比帶著得意更有分量。",
      en: "Returning home Nephi sees bribery and the band in power and pours out his sorrow from his tower, drawing a crowd. He cites the brazen serpent: whoever looks on the Son of God in faith may live. Rebuke with tears weighs more than rebuke with triumph."
    },
    quote: { ref: "8:15",
      zh: "凡以信仰望神子的，必得生",
      en: "as many as should look upon the Son of God with faith, having a contrite spirit, might live" },
    keyVerses: ["7:7", "7:10", "7:28", "8:14", "8:15"],
    intro: {
      zh: "塔上的祈禱（7:10）。",
      en: "Prayer from the tower (7:10)."
    },
    tip: {
      zh: "對照民數記 21:8-9 與約翰福音 3:14。",
      en: "Compare Numbers 21 and John 3:14."
    },
    related: ["the_murder_of_the_chief_judge", "power_to_seal"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "the_murder_of_the_chief_judge", book: "bom-helaman", no: 11, kind: "person", type: "wisdom", rarity: 3,
    zh: "揭穿兇案", en: "A Murder Exposed",
    tag: { zh: "先知指證真兇", en: "The Prophet Names the Killer" },
    role: { zh: "審判官被弟弟所殺（9 章）", en: "A judge slain by his brother (ch. 9)" },
    ch: [8, 9],
    passages: ["8:27-28", "9:1-41"],
    moves: [
      { zh: "指出兇手", en: "Naming the Guilty", ref: "9:35",
        dzh: "他會向你們認罪，不再否認自己做了這兇殺。",
        den: "then shall he confess unto you, and deny no more that he has done this murder." },
      { zh: "清白得證", en: "Vindicated", ref: "9:36",
        dzh: "到時你們便知道我是誠實人，是神差來的。",
        den: "then shall ye know that I am an honest man, and that I am sent unto you from God." }
    ],
    traits: [
      { k: "strength", zh: "面對誣陷仍鎮定", en: "Calm when accused" },
      { k: "weakness", zh: "人寧願不信奇事也不悔改", en: "People prefer doubt to repentance" }
    ],
    lesson: {
      zh: "尼腓說審判官已被殺，派去的五人發現屬實，反被當成兇手；尼腓指出兇手的弟弟和血跡。事情查明後，仍有許多人爭論他是否先知。證據未必改變頑固的心。",
      en: "Nephi says the chief judge lies murdered; five runners find it so and are themselves suspected. Nephi names the brother and the bloodstained cloak. Even when proved, people argue over whether he is a prophet. Evidence does not soften a set heart."
    },
    quote: { ref: "8:28",
      zh: "他們都屬於你們的秘密幫派",
      en: "they both belong to your secret band" },
    keyVerses: ["8:27", "8:28", "9:35", "9:36"],
    intro: {
      zh: "一樁懸案（9 章）。",
      en: "A locked case (ch. 9)."
    },
    tip: {
      zh: "對照撒母耳記下 12 章拿單指王。",
      en: "Compare Nathan and David."
    },
    related: ["nephi_on_the_garden_tower", "gadiantons_secret_band"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "power_to_seal", book: "bom-helaman", no: 12, kind: "person", type: "power", rarity: 4,
    zh: "印證的權柄", en: "The Sealing Power",
    tag: { zh: "不懈怠的宣講", en: "Unwearying Preaching" },
    role: { zh: "尼腓受託權柄（10 章）", en: "Nephi entrusted with power (ch. 10)" },
    ch: [10],
    passages: ["10:2-12"],
    moves: [
      { zh: "蒙稱許", en: "Commended", ref: "10:4",
        dzh: "尼腓啊，你做的事是有福的，因你不懈地宣講我的話。",
        den: "Blessed art thou, Nephi, for those things which thou hast done" },
      { zh: "地上天上", en: "Bound on Earth and Heaven", ref: "10:7",
        dzh: "凡你在地上印證的，在天上也要印證。",
        den: "whatsoever ye shall seal on earth shall be sealed in heaven" }
    ],
    traits: [
      { k: "strength", zh: "不求自己性命，只求神旨意", en: "Seeks God’s will, not his own life" },
      { k: "identity", zh: "類似彼得得鑰匙（太 16:19）", en: "Recalls Peter’s keys (Matt 16:19)" }
    ],
    lesson: {
      zh: "尼腓回家途中聽見聲音。他因不倦宣講和不求己命而蒙祝福，得權柄「所求的都不違背神旨意」。權柄與順服相連：能力越大，越要合乎神心。",
      en: "On his way home Nephi hears a voice: for unwearying preaching and not seeking his own life he is blessed and given power, asking nothing contrary to God’s will. Power is tied to obedience: the more one has, the more it must follow his heart."
    },
    quote: { ref: "10:5",
      zh: "使你在言語和行為上有大能",
      en: "I will make thee mighty in word and in deed" },
    keyVerses: ["10:4", "10:5", "10:7"],
    intro: {
      zh: "忠心得託付（10:4-7）。",
      en: "Faithfulness entrusted (10:4–7)."
    },
    tip: {
      zh: "對照馬太福音 16:19。",
      en: "Compare Matthew 16:19."
    },
    related: ["famine_to_turn_hearts", "nephi_on_the_garden_tower"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "famine_to_turn_hearts", book: "bom-helaman", no: 13, kind: "other", type: "harvest", rarity: 3,
    zh: "以饑荒代刀劍", en: "Famine Instead of Sword",
    tag: { zh: "求雨停再降", en: "Rain Withheld and Restored" },
    role: { zh: "尼腓為悔改禱告（11 章）", en: "Nephi prays for repentance (ch. 11)" },
    ch: [11],
    passages: ["11:1-23"],
    moves: [
      { zh: "求不以劍滅", en: "Not by the Sword", ref: "11:4",
        dzh: "主啊，不要讓人民死於刀劍，寧可降饑荒，使他們想起你。",
        den: "do not suffer that this people shall be destroyed by the sword; but O Lord, rather let there be a famine in the land" },
      { zh: "雨水復返", en: "Rain Returns", ref: "11:17",
        dzh: "主轉消怒氣，使雨降下，地按時出果。",
        den: "the Lord did turn away his anger from the people, and caused that rain should fall upon the earth" }
    ],
    traits: [
      { k: "strength", zh: "寧取較輕的管教救人", en: "Seeks a gentler discipline to save" },
      { k: "weakness", zh: "人一安逸又再犯", en: "Ease brings relapse" }
    ],
    lesson: {
      zh: "內戰時尼腓求以饑荒代替刀劍。三年後民悔改、匪黨暫滅，雨水重臨。然而不久又分裂。書寫出歷史的循環，也承認代禱的力量。",
      en: "Amid civil war Nephi asks for famine rather than sword. After years of hunger the people repent, the band is swept away for a time and rain returns, and soon strife returns too. The book shows the cycle and the weight of intercession."
    },
    quote: { ref: "11:4",
      zh: "使他們想起主他們的神",
      en: "to stir them up in remembrance of the Lord their God" },
    keyVerses: ["11:4", "11:5", "11:17"],
    intro: {
      zh: "一個危險的祈求（11:4）。",
      en: "A costly prayer (11:4)."
    },
    tip: {
      zh: "對照列王紀上 17 章以利亞。",
      en: "Compare Elijah in 1 Kings 17."
    },
    related: ["power_to_seal", "mormons_lament_on_pride"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "mormons_lament_on_pride", book: "bom-helaman", no: 14, kind: "other", type: "wisdom", rarity: 4,
    zh: "摩爾門論人心", en: "Mormon on the Human Heart",
    tag: { zh: "安逸中忘記神", en: "Forgetting God in Ease" },
    role: { zh: "編者的插話（12 章）", en: "The editor’s reflection (ch. 12)" },
    ch: [12],
    passages: ["12:1-26"],
    moves: [
      { zh: "興盛時硬心", en: "Hard in Prosperity", ref: "12:2",
        dzh: "正當神使人興旺時，人偏在那時硬心、忘記祂。",
        den: "then is the time that they do harden their hearts, and do forget the Lord their God" },
      { zh: "人何等微小", en: "Nothingness", ref: "12:7",
        dzh: "人是何等虛空，甚至不及地上的塵土。",
        den: "how great is the nothingness of the children of men; yea, even they are less than the dust of the earth." }
    ],
    traits: [
      { k: "weakness", zh: "人性善忘、易變", en: "Forgetful and fickle" },
      { k: "identity", zh: "直接向讀者說話", en: "Speaks to the reader directly" }
    ],
    lesson: {
      zh: "摩爾門停下敘事嘆道：塵土聽神的命令，人卻不聽。苦難管教使人記起神。順境是最考驗信心的時候。今天的富足可以讓你感恩，也可以讓你忘記。",
      en: "Mormon pauses the story: the very dust obeys God, but people do not. Affliction makes them remember. Prosperity is the sharpest test. Your plenty today can make you thankful or forgetful."
    },
    quote: { ref: "12:3",
      zh: "若非主以許多苦難管教他的百姓",
      en: "except the Lord doth chasten his people with many afflictions" },
    keyVerses: ["12:1", "12:2", "12:3", "12:7"],
    intro: {
      zh: "書中最直接的勸勉（12 章）。",
      en: "The bluntest reflection in the book (ch. 12)."
    },
    tip: {
      zh: "對照申命記 8:11-14。",
      en: "Compare Deuteronomy 8:11–14."
    },
    related: ["famine_to_turn_hearts", "pride_and_loss_of_lands"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "samuel_the_lamanite", book: "bom-helaman", no: 15, kind: "person", type: "faith", rarity: 5,
    zh: "拉曼人撒母耳", en: "Samuel the Lamanite",
    tag: { zh: "曠野外族的先知", en: "A Prophet from the Outside" },
    role: { zh: "向尼腓人宣告悔改（13–15 章）", en: "Calls the Nephites to repent (chs. 13–15)" },
    ch: [13, 14, 15],
    passages: ["13:1-39", "15:1-17"],
    moves: [
      { zh: "城外來人", en: "From Outside", ref: "13:2",
        dzh: "有位拉曼人撒母耳到柴雷罕拉傳悔改。",
        den: "there was one Samuel, a Lamanite, came into the land of Zarahemla, and began to preach unto the people." },
      { zh: "拖延的危機", en: "Too Late", ref: "13:38",
        dzh: "你們蒙受試煉的日子已過，拖延了得救的日子。",
        den: "your days of probation are past; ye have procrastinated the day of your salvation until it is everlastingly too late" }
    ],
    traits: [
      { k: "strength", zh: "被逐後仍回頭傳道", en: "Returns after being cast out" },
      { k: "identity", zh: "少數以拉曼人身分成為先知", en: "A Lamanite prophet to the Nephites" }
    ],
    lesson: {
      zh: "撒母耳被趕出城，卻蒙神吩咐回去。他爬上城牆宣告，指出尼腓人把快樂寄在罪上。原本被輕看的人有時才是傳真理者。別因出身拒絕好話。",
      en: "Cast out, Samuel is told to go back and climbs the wall. He says the Nephites sought happiness in wrongdoing, which cannot be. Those we look down on may carry the truth; do not refuse it because of who says it."
    },
    quote: { ref: "13:38",
      zh: "你們在行惡中尋求快樂",
      en: "ye have sought for happiness in doing iniquity" },
    keyVerses: ["13:2", "13:8", "13:38", "15:7"],
    intro: {
      zh: "城牆上的外族先知（13:2）。",
      en: "An outsider prophet on the wall (13:2)."
    },
    tip: {
      zh: "對照阿摩司從猶大到北國。",
      en: "Compare Amos going north from Judah."
    },
    related: ["signs_of_the_coming", "samuel_on_the_wall"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "signs_of_the_coming", book: "bom-helaman", no: 16, kind: "other", type: "heaven", rarity: 5,
    zh: "降生與死亡的兆頭", en: "Signs of His Coming",
    tag: { zh: "無夜之夜與新星", en: "A Night without Dark" },
    role: { zh: "撒母耳的預言（14 章）", en: "Samuel’s prophecy (ch. 14)" },
    ch: [14],
    passages: ["14:1-31"],
    moves: [
      { zh: "五年之後", en: "Five Years", ref: "14:2",
        dzh: "再過五年，神子要來救贖一切信他名的人。",
        den: "five years more cometh, and behold, then cometh the Son of God to redeem all those who shall believe on his name." },
      { zh: "新星升起", en: "A New Star", ref: "14:5",
        dzh: "必有一顆從未見過的新星出現。",
        den: "there shall a new star arise, such an one as ye never have beheld" }
    ],
    traits: [
      { k: "identity", zh: "降生兆頭是整夜如晝", en: "Birth sign: no darkness at night" },
      { k: "identity", zh: "死亡兆頭是三日黑暗", en: "Death sign: three days of darkness" }
    ],
    lesson: {
      zh: "撒母耳給出可驗證的時間與兆頭。3 尼腓記敘述它們應驗。兆頭的目的是讓人信而悔改，不是獵奇。14:30-31 強調人有自由選擇善惡。",
      en: "Samuel gives a timetable and signs, which 3 Nephi reports fulfilled. Their purpose is faith and repentance, not spectacle. 14:30–31 stresses that people are free to choose good or evil."
    },
    quote: { ref: "14:30",
      zh: "你們是自由的，可以自己行事",
      en: "ye are free; ye are permitted to act for yourselves" },
    keyVerses: ["14:2", "14:3", "14:5", "14:20", "14:30"],
    intro: {
      zh: "黑夜如晝的預告（14:3）。",
      en: "A night like day foretold (14:3)."
    },
    tip: {
      zh: "對照馬太福音 2 章的星。",
      en: "Compare the star of Matthew 2."
    },
    related: ["samuel_the_lamanite", "samuel_on_the_wall"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "samuel_on_the_wall", book: "bom-helaman", no: 17, kind: "person", type: "faith", rarity: 4,
    zh: "城牆上的箭雨", en: "Arrows at the Wall",
    tag: { zh: "石箭打不中", en: "They Could Not Hit Him" },
    role: { zh: "撒母耳受攻擊仍得保全（16 章）", en: "Samuel attacked yet preserved (ch. 16)" },
    ch: [16],
    passages: ["16:1-8"],
    moves: [
      { zh: "主靈護衛", en: "Kept by the Spirit", ref: "16:2",
        dzh: "主的靈與他同在，石箭都打不中他。",
        den: "the Spirit of the Lord was with him, insomuch that they could not hit him with their stones neither with their arrows." },
      { zh: "下令捉拿", en: "Seize Him", ref: "16:6",
        dzh: "他們向首領呼喊：抓住他捆起來！",
        den: "they cried unto their captains, saying: Take this fellow and bind him" }
    ],
    traits: [
      { k: "strength", zh: "身處危險仍說完話", en: "Finishes his message under fire" },
      { k: "identity", zh: "有人因此去找尼腓受洗", en: "Some go to Nephi to be baptized" }
    ],
    lesson: {
      zh: "聽了信的人尋找尼腓受洗；不信的人投石放箭，打不中就說他有鬼。撒母耳下牆逃回本地，此後不見。同一信息，有人信，有人怒。回應在人。",
      en: "Believers seek out Nephi for baptism; unbelievers hurl stones and arrows and, failing, say he has a devil. Samuel leaps down, returns home and is not heard of again. One message, faith and fury: the response is ours."
    },
    quote: { ref: "16:2",
      zh: "主的靈與他同在",
      en: "the Spirit of the Lord was with him" },
    keyVerses: ["16:1", "16:2", "16:6", "16:7"],
    intro: {
      zh: "箭雨中的宣告（16:2）。",
      en: "Preaching through a hail of arrows (16:2)."
    },
    tip: {
      zh: "對照使徒行傳 7 章司提反。",
      en: "Compare Stephen in Acts 7."
    },
    related: ["samuel_the_lamanite", "signs_of_the_coming"]
  }
);
