// 聖經人物卡 · 利未記 (Leviticus) — book info + cards.
// Verse text comes from data/leviticus.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/leviticus.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Gen 22; Deut 24:19–22; Isa 53; Jer 34; Ezek 44; Matt 5:38–48, 22:34–40; Mark 7:19; Luke 4:18–19, 10:25–37;
// Acts 10; Rom 3:25, 13:9; Gal 5:14; Heb 9–10; 1 Pet 1:15–16) appear in prose only.
// Flagged rather than decided: how the sacrifices "work" (substitution, ransom, purification, gift), what "Azazel" is,
// the meaning of "leprosy" (tsara'at), why some animals are unclean and whether the food laws still bind Christians,
// how to read the sexual laws of chs. 18 and 20 today (Christian traditions differ), the death penalties,
// "eye for eye" (a limit on revenge), and the slavery provisions of 25:44–46.

window.BOOKS.push({
  id: "leviticus",
  zh: "利未記", en: "Leviticus", abbr: { zh: "利", en: "Lev" },
  chapters: 27,
  order: 3, section: { zh: "律法書", en: "Law" },
  fan: ["day_of_atonement", "love_your_neighbor", "sabbath_year_and_jubilee"],
  summary: {
    zh: "利未記承接出埃及記結尾：耶和華的榮光已經充滿帳幕，現在要問的是：一個聖潔的神，怎樣與一群不潔的人同住？答案分三部分：第 1–10 章，獻祭的條例與祭司的任命，使人能靠近神；第 11–16 章，潔淨與不潔淨，高峰是第 16 章的贖罪日，一年一次，為全民潔淨聖所、除去罪過；第 17–27 章是「聖潔法典」，從飲食、家庭、社會、節期到禧年，要求百姓生活在神面前。反覆出現的句子是：「你們要聖潔，因為我耶和華─你們的神是聖潔的」（19:2）。書中有難讀的條例，但中心的問題始終是：如何與聖潔的神同在。",
    en: "Leviticus picks up where Exodus ends: Yahweh’s glory fills the tabernacle, and the question now is how a holy God can live among an unclean people. The answer comes in three parts: chapters 1–10, the sacrifices and the ordination of priests, which make approach to God possible; chapters 11–16, clean and unclean, climaxing in the Day of Atonement (ch. 16), once a year, cleansing the sanctuary and removing the nation’s sin; and chapters 17–27, the “Holiness Code,” covering food, family, society, feasts and the Jubilee, a way of life before God. The recurring line is “You shall be holy; for I, Yahweh your God, am holy” (19:2). Some laws are hard, but the central question is always how to live with a holy God."
  },
  outline: [
    { zh: "燔祭", en: "The burnt offering" },
    { zh: "素祭", en: "The grain offering" },
    { zh: "平安祭", en: "The peace offering" },
    { zh: "贖罪祭", en: "The sin offering" },
    { zh: "贖愆祭；認罪", en: "The guilt offering; confession" },
    { zh: "贖愆祭；祭司的條例", en: "More on guilt; the priests’ instructions" },
    { zh: "平安祭的條例；祭司的份", en: "Peace-offering rules; the priests’ portion" },
    { zh: "亞倫與他兒子被分別為聖", en: "Aaron and his sons consecrated" },
    { zh: "祭司開始供職；火從耶和華面前出來", en: "The priests begin; fire from Yahweh" },
    { zh: "拿答與亞比戶", en: "Nadab and Abihu" },
    { zh: "潔淨與不潔淨的動物", en: "Clean and unclean animals" },
    { zh: "產婦的潔淨", en: "Purification after childbirth" },
    { zh: "長大痲瘋的辨別", en: "Diagnosing skin disease" },
    { zh: "痲瘋的潔淨；房屋的黴", en: "Cleansing from skin disease; mildew in houses" },
    { zh: "身體流出的不潔", en: "Bodily discharges" },
    { zh: "贖罪日", en: "The Day of Atonement" },
    { zh: "血與屠宰的條例", en: "Blood and slaughter" },
    { zh: "禁止的性關係", en: "Forbidden unions" },
    { zh: "你們要聖潔；愛人如己", en: "Be holy; love your neighbor as yourself" },
    { zh: "犯罪的刑罰", en: "Penalties for sin" },
    { zh: "祭司的聖潔", en: "Holiness of the priests" },
    { zh: "聖物與祭牲的條件", en: "Holy things and acceptable offerings" },
    { zh: "耶和華的節期", en: "The feasts of Yahweh" },
    { zh: "燈與陳設餅；褻瀆聖名的人", en: "The lamp and bread; the blasphemer" },
    { zh: "安息年與禧年", en: "The sabbatical year and the Jubilee" },
    { zh: "祝福與咒詛", en: "Blessings and curses" },
    { zh: "許願與奉獻的贖價", en: "Vows and redemption values" }
  ],
  notes: {
    zh: "小提示：傳統認為利未記出於摩西。獻祭如何「運作」（代替、贖價、潔淨或禮物），基督徒與學者有不同理解；新約的希伯來書 9–10 章把它與基督的獻上自己相連。「痲瘋」（tsara’at）不一定是今日的痲瘋病，是多種皮膚與黴菌的病；食物的條例是否仍約束基督徒，見馬可福音 7:19 與使徒行傳 10 章。第 18、20 章的性條例今日如何應用，基督徒各傳統有不同的看法；25:44-46 的奴僕條文是難讀的經文。讀時要分辨「記載」與「認可」。",
    en: "Good to know: tradition holds Moses wrote Leviticus. How sacrifice “works” (substitution, ransom, purification, gift) Christians and scholars understand in different ways; Hebrews 9–10 connects it with Christ’s offering of himself. “Leprosy” (tsara’at) is not necessarily modern leprosy but a range of skin and mildew conditions; whether the food laws still bind Christians is taken up in Mark 7:19 and Acts 10. How the sexual laws of chs. 18 and 20 apply today Christian traditions read differently; 25:44–46 on servants is a hard text. Distinguish what is “recorded” from what is “approved.”"
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "burnt_offering", book: "leviticus", no: 1, kind: "other", type: "faith", rarity: 3,
    zh: "燔祭", en: "The Burnt Offering",
    tag: { zh: "按手在祭牲的頭上，為他贖罪", en: "Hand on the Head, to Make Atonement" },
    role: { zh: "全然獻給神的祭（1 章）", en: "The offering given wholly to God (ch. 1)" },
    ch: [1, 6, 7, 8, 9],
    passages: ["1:1-17"],
    moves: [
      { zh: "按手在頭上", en: "Hand on the Head", ref: "1:4",
        dzh: "他要按手在燔祭牲的頭上，燔祭便蒙悅納，為他贖罪。",
        den: "He shall lay his hand on the head of the burnt offering, and it shall be accepted for him to make atonement for him." },
      { zh: "全燒在壇上", en: "All on the Altar", ref: "1:9",
        dzh: "祭司就要把一切全燒在壇上，當作燔祭，獻與耶和華為馨香的火祭。",
        den: "The priest shall burn all of it on the altar, for a burnt offering, an offering made by fire, of a pleasant aroma to Yahweh." }
    ],
    traits: [
      { k: "strength", zh: "全然歸給神：整隻牲畜都燒在壇上（1:9）", en: "Wholly given: the entire animal goes up on the altar (1:9)" },
      { k: "identity", zh: "祭牲要「沒有殘疾」，獻祭的人按手在頭上（1:3-4）", en: "A male “without defect”; the worshiper lays a hand on its head (1:3–4)" }
    ],
    lesson: {
      zh: "利未記的第一個祭是燔祭。獻祭的人把一隻沒有殘疾的牛、羊或鴿子牽到會幕門口，按手在牠頭上，親手宰殺，祭司把血灑在壇的四周，再把全部焚燒在壇上，「為耶和華馨香的火祭」（1:9）。與別的祭不同，燔祭的肉沒有人吃，整隻歸給神。按手表示這隻牲畜與獻祭的人有關係，是「為他贖罪」（1:4）。燔祭每天早晚都要獻（出 29:38-42），是以色列敬拜的基石。",
      en: "The first offering in Leviticus is the burnt offering. The worshiper brings an unblemished bull, sheep or dove to the door of the Tent of Meeting, lays a hand on its head, slaughters it himself, and the priest throws the blood against the altar and burns the whole animal, “an offering made by fire, of a pleasant aroma to Yahweh” (1:9). Unlike other sacrifices, none of its meat is eaten; the whole thing goes to God. The laying on of a hand ties the animal to the worshiper, “to make atonement for him” (1:4). It is offered every morning and evening (Exod 29:38–42), the foundation of Israel’s worship."
    },
    quote: { ref: "1:4",
      zh: "他要按手在燔祭牲的頭上，燔祭便蒙悅納，為他贖罪",
      en: "He shall lay his hand on the head of the burnt offering" },
    keyVerses: ["1:2", "1:3", "1:4", "1:5", "1:9", "1:13", "1:17"],
    intro: {
      zh: "「燔祭便蒙悅納，為他贖罪。」（1:4）「贖罪」（kipper）的意思是蓋住、潔淨或贖價，神學上對獻祭如何運作有不同理解（代替、贖價、潔淨、禮物）。新約把基督的死與這些祭相連（弗 5:2；來 10:1-14）。",
      en: "“It shall be accepted for him to make atonement for him” (1:4). The Hebrew kipper means cover, cleanse or ransom, and theologians understand how sacrifice works in different ways (substitution, ransom, purification, gift). The New Testament links Christ’s death with these sacrifices (Eph 5:2; Heb 10:1–14)."
    },
    tip: {
      zh: "獻祭如何「運作」有不同理解（代替、贖價、潔淨、禮物）；新約把它與基督的死相連。",
      en: "How sacrifice “works” is understood in different ways (substitution, ransom, purification, gift); the New Testament links it with Christ’s death."
    },
    related: ["grain_and_peace_offerings", "sin_and_guilt_offerings", "ordination_of_the_priests", "day_of_atonement"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "grain_and_peace_offerings", book: "leviticus", no: 2, kind: "other", type: "harvest", rarity: 2,
    zh: "素祭與平安祭", en: "Grain & Peace Offerings",
    tag: { zh: "感謝、盟約與同桌吃飯", en: "Thanks, Covenant and a Shared Meal" },
    role: { zh: "感恩與團契的祭（2–3 章；7:11-21）", en: "Offerings of thanks and fellowship (chs. 2–3; 7:11–21)" },
    ch: [2, 3, 7],
    passages: ["2:1-16", "3:1-17", "7:11-21"],
    moves: [
      { zh: "細麵、油與乳香", en: "Flour, Oil and Frankincense", ref: "2:1",
        dzh: "他的供物要用細麵，澆上油，加上乳香。",
        den: "his offering shall be of fine flour. He shall pour oil on it, and put frankincense on it." },
      { zh: "平安祭", en: "The Peace Offering", ref: "3:1",
        dzh: "無論是公的是母的，必用沒有殘疾的獻在耶和華面前。",
        den: "whether male or female, he shall offer it without defect before Yahweh." }
    ],
    traits: [
      { k: "strength", zh: "素祭是感謝，平安祭是與神、與人同吃（7:15）", en: "The grain offering gives thanks; the peace offering is a meal shared (7:15)" },
      { k: "identity", zh: "不加酵、不加蜜，鹽是「神的約」的記號（2:11, 13）", en: "No leaven or honey; salt as a sign of “the covenant of your God” (2:11, 13)" }
    ],
    lesson: {
      zh: "素祭是五穀的供物：細麵、油、乳香，不加酵，要加鹽；一把燒在壇上，其餘歸祭司（2 章）。平安祭是獻祭者與家人、朋友、祭司一同分食的祭：脂油燒給神，胸與右腿歸祭司，其餘的肉獻祭的人與賓客同吃，感恩祭要當天吃完，一點不可留到早晨（7:15）。這個祭說明了：與神的關係不只有贖罪，也有歡慶、感謝與團契。",
      en: "The grain offering gives the produce of the field: fine flour, oil, frankincense, no leaven, always with salt; a handful burned on the altar, the rest for the priests (ch. 2). The peace offering is a shared meal: the fat burns for God, the breast and right thigh go to the priests, and the rest the worshiper eats with family and guests; a thanksgiving offering must be eaten the same day, with nothing left until morning (7:15). It shows that life with God is not only atonement but also celebration, thanks and fellowship."
    },
    quote: { ref: "7:15",
      zh: "為感謝獻平安祭牲的肉，要在獻的日子吃，一點不可留到早晨",
      en: "shall be eaten on the day of his offering. He shall not leave any of it until the morning" },
    keyVerses: ["2:1", "2:2", "2:13", "3:1", "3:2", "3:16", "7:11", "7:12", "7:15"],
    intro: {
      zh: "「平安祭」（shelamim）與「平安」「完整」同根，有人譯為「酬恩祭」「交際祭」；「素祭」（minchah）是「禮物」，後來泛指祭品。這些祭在後來的聖經中成為感恩與團契的象徵（詩 107:22；林前 10:18）。",
      en: "“Peace offering” (shelamim) shares a root with “peace” and “wholeness,” and is also rendered “fellowship” or “thanksgiving offering”; the “grain offering” (minchah) means “gift.” These offerings later symbolize thanks and communion (Ps 107:22; 1 Cor 10:18)."
    },
    tip: {
      zh: "「平安祭」的名稱有「酬恩」「交際」等不同譯法；素祭（minchah）本意是「禮物」。",
      en: "“Peace offering” is also rendered “fellowship” or “thanksgiving offering”; “grain offering” (minchah) means “gift.”"
    },
    related: ["burnt_offering", "sin_and_guilt_offerings", "ordination_of_the_priests", "the_feasts_of_yahweh"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "sin_and_guilt_offerings", book: "leviticus", no: 3, kind: "other", type: "faith", rarity: 3,
    zh: "贖罪祭與贖愆祭", en: "Sin & Guilt Offerings",
    tag: { zh: "他必蒙赦免", en: "He Will Be Forgiven" },
    role: { zh: "為無心之過與虧欠人的贖罪（4:1–6:7）", en: "Atonement for unintentional sin and for wrongs done (4:1–6:7)" },
    ch: [4, 5, 6],
    passages: ["4:1-35", "5:1-19", "6:1-7"],
    moves: [
      { zh: "祭司為他贖了", en: "The Priest Makes Atonement", ref: "4:26",
        dzh: "至於他的罪，祭司要為他贖了，他必蒙赦免。",
        den: "the priest shall make atonement for him concerning his sin, and he will be forgiven." },
      { zh: "先要認罪", en: "Confess First", ref: "5:5",
        dzh: "他有了罪的時候，就要承認所犯的罪。",
        den: "It shall be, when he is guilty of one of these, he shall confess that in which he has sinned" }
    ],
    traits: [
      { k: "strength", zh: "罪可以被赦免：認罪，獻祭，蒙赦免（5:5；4:26）", en: "Sin can be forgiven: confess, offer, be forgiven (5:5; 4:26)" },
      { k: "identity", zh: "為「無心」所犯的罪；虧欠人的，要加上五分之一賠還（6:5）", en: "For sin done “unintentionally”; wrongs against others repaid with a fifth added (6:5)" }
    ],
    lesson: {
      zh: "贖罪祭（4 章）針對「無心」所犯的罪，按身分分等：祭司、全會眾，要獻公牛；官長獻公山羊；平民獻母山羊或母羊。祭牲的血灑在不同的地方：越嚴重、越靠近至聖所。贖愆祭（5:14–6:7）針對虧欠神聖物，或對人的欺詐：除了獻祭，還要賠還，並加上五分之一（6:5）。這兩個祭的共同結語是：「祭司要為他贖罪，他必蒙赦免」（4:26）。聖經一方面很嚴肅看待罪，另一方面清楚說：有路可以回來。",
      en: "The sin offering (ch. 4) deals with unintentional sin and scales with rank: a bull for the priest or the whole congregation, a male goat for a leader, a female goat or lamb for an ordinary person. The blood is applied in different places: the graver the sin, the nearer the Most Holy Place. The guilt offering (5:14–6:7) addresses wrongs against holy things or against other people: besides the sacrifice there must be restitution, with a fifth added (6:5). Both end with the same promise: “the priest shall make atonement for him… and he will be forgiven” (4:26). The Bible takes sin seriously, and says plainly that there is a way back."
    },
    quote: { ref: "4:26",
      zh: "至於他的罪，祭司要為他贖了，他必蒙赦免",
      en: "the priest shall make atonement for him concerning his sin, and he will be forgiven" },
    keyVerses: ["4:2", "4:3", "4:20", "4:26", "4:31", "4:35", "5:5", "5:6", "5:15", "6:2", "6:5"],
    intro: {
      zh: "「他必蒙赦免。」（4:26）這些祭主要針對「無心」（誤犯）的罪；故意犯罪（「用手高舉」，民 15:30）的處理另有規定，贖罪日（16 章）則是處理一切的罪。詩篇 51 篇中大衛承認自己的罪，是祭牲不能單獨解決的心的問題。",
      en: "“He will be forgiven” (4:26). These offerings mainly cover unintentional sin; defiant sin (“with a high hand,” Num 15:30) is handled differently, and the Day of Atonement (ch. 16) addresses all sins. In Psalm 51 David confesses a sin that sacrifice alone cannot settle, a matter of the heart."
    },
    tip: {
      zh: "贖罪祭針對「無心」的罪；故意犯的罪另有處理（民數記 15:30），贖罪日處理一切的罪。",
      en: "The sin offering covers unintentional sin; high-handed sin is handled separately (Num 15:30), and the Day of Atonement covers all."
    },
    related: ["burnt_offering", "day_of_atonement", "grain_and_peace_offerings", "the_scapegoat"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "ordination_of_the_priests", book: "leviticus", no: 4, kind: "other", type: "wisdom", rarity: 3,
    zh: "祭司的任命", en: "Ordination of the Priests",
    tag: { zh: "火從耶和華面前出來", en: "Fire Came Out from before Yahweh" },
    role: { zh: "亞倫與他兒子被分別為聖（8–9 章）", en: "Aaron and his sons set apart (chs. 8–9)" },
    ch: [8, 9],
    passages: ["8:1-36", "9:1-24"],
    moves: [
      { zh: "洗身穿衣", en: "Washed and Clothed", ref: "8:6",
        dzh: "摩西帶了亞倫和他兒子來，用水洗了他們。",
        den: "Moses brought Aaron and his sons, and washed them with water." },
      { zh: "火燒盡燔祭", en: "Fire Consumes the Offering", ref: "9:24",
        dzh: "有火從耶和華面前出來，在壇上燒盡燔祭和脂油。",
        den: "Fire came out from before Yahweh, and consumed the burnt offering and the fat upon the altar." }
    ],
    traits: [
      { k: "strength", zh: "七天的分別為聖，一切都照著神所吩咐的（8:36）", en: "Seven days of consecration, all as Yahweh commanded (8:36)" },
      { k: "identity", zh: "亞倫與他的子孫作祭司（8:12-13）", en: "Aaron and his sons are the priests (8:12–13)" }
    ],
    lesson: {
      zh: "出埃及記 28–29 章的吩咐，在利未記 8 章成為事實。摩西把亞倫和他兒子帶到會幕門口，用水洗了他們，給亞倫穿上聖衣，用膏油膏他，又獻上贖罪祭、燔祭與承接聖職的祭，把血抹在他們的右耳垂、右手大拇指和右腳大拇指上（8:23-24）。他們在會幕門口等了七天。第八天，亞倫開始獻祭，為百姓祝福，「耶和華的榮光就向眾民顯現。有火從耶和華面前出來，在壇上燒盡燔祭和脂油；眾民一見，就都歡呼，俯伏在地」（9:23-24）。",
      en: "The instructions of Exodus 28–29 are carried out in Leviticus 8. Moses brings Aaron and his sons to the door of the Tent of Meeting, washes them, clothes Aaron in the holy garments, anoints him with oil, and offers the sin offering, burnt offering and ordination offering, putting blood on their right earlobes, right thumbs and right big toes (8:23–24). They wait at the door seven days. On the eighth day Aaron begins offering and blesses the people, “and Yahweh’s glory appeared to all the people. Fire came out from before Yahweh, and consumed the burnt offering and the fat upon the altar. When all the people saw it, they shouted, and fell on their faces” (9:23–24)."
    },
    quote: { ref: "9:24",
      zh: "有火從耶和華面前出來，在壇上燒盡燔祭和脂油",
      en: "Fire came out from before Yahweh, and consumed the burnt offering and the fat upon the altar" },
    keyVerses: ["8:6", "8:7", "8:8", "8:12", "8:23", "8:33", "8:35", "9:1", "9:22", "9:23", "9:24"],
    intro: {
      zh: "「摩西、亞倫進入會幕，又出來為百姓祝福，耶和華的榮光就向眾民顯現。」（9:23）烏陵與土明（8:8）是放在胸牌內、用來求問神旨意的物件，確實的形狀與用法不清楚。祭司的職任在新約的希伯來書 7–10 章被與基督的大祭司職任對照。",
      en: "“Moses and Aaron went into the Tent of Meeting, and came out, and blessed the people: and Yahweh’s glory appeared to all the people” (9:23). The Urim and Thummim (8:8), kept in the breastplate to seek God’s will, are objects whose exact form and use are unclear. Hebrews 7–10 compares this priesthood with Christ’s."
    },
    tip: {
      zh: "烏陵與土明的形狀與用法不清楚；希伯來書 7–10 章把祭司職任與基督的大祭司職任對照。",
      en: "The form and use of the Urim and Thummim is unclear; Hebrews 7–10 compares this priesthood with Christ’s."
    },
    related: ["nadab_and_abihu", "burnt_offering", "day_of_atonement", "grain_and_peace_offerings"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "nadab_and_abihu", book: "leviticus", no: 5, kind: "person", type: "power", rarity: 3,
    zh: "拿答與亞比戶", en: "Nadab & Abihu",
    tag: { zh: "獻上了耶和華沒有吩咐的凡火", en: "They Offered Fire He Had Not Commanded" },
    role: { zh: "亞倫的兩個兒子（10 章）", en: "Aaron’s two sons (ch. 10)" },
    ch: [10],
    names: ["拿答", "亞比戶"],
    moves: [
      { zh: "獻上凡火", en: "Strange Fire", ref: "10:1",
        dzh: "各拿自己的香爐，盛上火，加上香，在耶和華面前獻上凡火。",
        den: "each took his censer, and put fire in it, and laid incense on it, and offered strange fire before Yahweh, which he had not commanded them." },
      { zh: "亞倫默默不言", en: "Aaron Was Silent", ref: "10:3",
        dzh: "我在親近我的人中要顯為聖；在眾民面前，我要得榮耀。亞倫就默默不言。",
        den: "I will show myself holy to those who come near me, and before all the people I will be glorified.” Aaron held his peace." }
    ],
    traits: [
      { k: "strength", zh: "身為祭司的兒子，近到神的面前（10:1）", en: "As priests’ sons, they stood near God (10:1)" },
      { k: "weakness", zh: "照自己的意思獻上「沒有吩咐的火」（10:1）", en: "Offered “fire which he had not commanded” in their own way (10:1)" }
    ],
    lesson: {
      zh: "利未記 9 章，火從神面前出來，燒盡燔祭，百姓歡呼；利未記 10 章，火又從神面前出來，卻是把亞倫的兩個兒子拿答與亞比戶燒滅。他們「獻上凡火，是耶和華沒有吩咐他們的」（10:1）。摩西對亞倫說：「我在親近我的人中要顯為聖；在眾民面前，我要得榮耀」（10:3）。「亞倫就默默不言。」這個故事很難讀，經文只說：他們做了神沒有吩咐的事，在聖的地方輕忽了神的聖潔。後面的吩咐（10:9）暗示他們可能喝了酒，經文沒有明說。",
      en: "In Leviticus 9 fire comes out from Yahweh and consumes the offering, and the people shout for joy; in Leviticus 10 fire comes out again and consumes Aaron’s sons Nadab and Abihu, who “offered strange fire before Yahweh, which he had not commanded them” (10:1). Moses says to Aaron, “I will show myself holy to those who come near me, and before all the people I will be glorified” (10:3). “Aaron held his peace.” The story is hard; the text says only that they did what God had not commanded and treated the holy place lightly. The command that follows (10:9) hints that they may have been drinking, though the text doesn’t say so."
    },
    quote: { ref: "10:3",
      zh: "我在親近我的人中要顯為聖；在眾民面前，我要得榮耀",
      en: "I will show myself holy to those who come near me, and before all the people I will be glorified" },
    keyVerses: ["10:1", "10:2", "10:3", "10:6", "10:8", "10:9", "10:10", "10:11"],
    intro: {
      zh: "「獻上凡火，是耶和華沒有吩咐他們的。」（10:1）「凡火」的確切意思（不照規定的火炭、時間，或是別的）、他們為什麼受這樣的審判，學者有許多不同的解釋；10:9 的禁酒令讓有些人認為他們喝醉了。這段經文提醒人：親近聖潔的神不是理所當然的事。",
      en: "“Offered strange fire before Yahweh, which he had not commanded them” (10:1). What exactly the “strange fire” was (wrong coals, wrong time, or something else) and why the judgment was so severe scholars explain in many ways; the ban on wine in 10:9 leads some to think they were drunk. The passage reminds readers that approaching a holy God is not to be taken for granted."
    },
    tip: {
      zh: "「凡火」的確切意思與審判這麼重的原因有不同解釋；10:9 的禁酒令讓有人認為他們喝了酒。",
      en: "The exact meaning of “strange fire” and the severity of the judgment are explained in different ways; 10:9 leads some to think they were drinking."
    },
    related: ["ordination_of_the_priests", "be_holy", "day_of_atonement", "burnt_offering"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "clean_and_unclean", book: "leviticus", no: 6, kind: "other", type: "wisdom", rarity: 3,
    zh: "潔淨與不潔淨", en: "Clean & Unclean",
    tag: { zh: "不潔淨了！不潔淨了！", en: "“Unclean! Unclean!”" },
    role: { zh: "飲食、疾病與身體的條例（11–15 章）", en: "Laws on food, disease and the body (chs. 11–15)" },
    ch: [11, 12, 13, 14, 15],
    passages: ["11:1-47", "13:1-59", "14:1-32", "15:1-33"],
    moves: [
      { zh: "你們要成為聖潔", en: "Be Holy", ref: "11:45",
        dzh: "我是把你們從埃及地領出來的耶和華，要作你們的神；所以你們要聖潔。",
        den: "For I am Yahweh who brought you up out of the land of Egypt, to be your God. You shall therefore be holy, for I am holy." },
      { zh: "獨居營外", en: "Outside the Camp", ref: "13:46",
        dzh: "災病在他身上的日子，他便是不潔淨；他就要獨居營外。",
        den: "He is unclean. He shall dwell alone. Outside of the camp shall be his dwelling." }
    ],
    traits: [
      { k: "strength", zh: "把「日常生活」都放在神面前（11:44-45）", en: "Brings everyday life before God (11:44–45)" },
      { k: "weakness", zh: "患病的人被隔離，要獨居營外（13:46）", en: "Those with disease are isolated outside the camp (13:46)" }
    ],
    lesson: {
      zh: "利未記 11–15 章把生活分為「潔淨」與「不潔淨」：哪些動物可以吃（11 章）、產後（12 章）、長大痲瘋與黴（13–14 章）、身體的流出物（15 章）。「不潔淨」不等於「有罪」：生孩子、埋葬死人也會使人不潔，但不是罪；它的意思是：暫時不能靠近聖所。長大痲瘋的病人要撕裂衣服、蒙著上唇喊叫「不潔淨了！」，獨居營外，直到痊癒、獻祭得潔淨（13:45-46；14 章）。這些條例的原因，學者有許多看法：衛生、象徵、與外邦人的分別，或是對生與死的區分。",
      en: "Leviticus 11–15 sort life into “clean” and “unclean”: which animals may be eaten (ch. 11), childbirth (ch. 12), skin disease and mildew (chs. 13–14), bodily discharges (ch. 15). “Unclean” does not mean “sinful”: childbirth and burying the dead also make one unclean, but they are not sins; it means being temporarily unable to approach the sanctuary. A person with a serious skin disease tears his clothes, covers his lip, cries “Unclean!” and lives outside the camp until healed and cleansed by offering (13:45–46; ch. 14). Why these laws? Scholars suggest hygiene, symbolism, separation from the nations, or a contrast of life and death."
    },
    quote: { ref: "11:45",
      zh: "所以你們要聖潔，因為我是聖潔的",
      en: "You shall therefore be holy, for I am holy" },
    keyVerses: ["11:2", "11:44", "11:45", "12:2", "13:2", "13:45", "13:46", "14:2", "15:31"],
    intro: {
      zh: "「所以你們要聖潔，因為我是聖潔的。」（11:45）「痲瘋」（tsara’at）不一定是今日的痲瘋病。食物的條例是否仍約束基督徒：馬可福音 7:19（「這樣就是說各樣的食物都是潔淨的」）與使徒行傳 10 章（彼得的異象）是新約的討論，基督徒有不同的理解。",
      en: "“You shall therefore be holy, for I am holy” (11:45). “Leprosy” (tsara’at) is not necessarily modern leprosy. Whether the food laws still bind Christians is taken up in Mark 7:19 (“declaring all foods clean”) and Acts 10 (Peter’s vision), and Christians understand it in different ways."
    },
    tip: {
      zh: "「痲瘋」不一定是今日的痲瘋病；食物條例是否仍約束基督徒，見馬可福音 7:19、使徒行傳 10 章。",
      en: "“Leprosy” isn’t necessarily modern leprosy; for whether the food laws still bind Christians see Mark 7:19 and Acts 10."
    },
    related: ["be_holy", "day_of_atonement", "ordination_of_the_priests", "life_is_in_the_blood"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "day_of_atonement", book: "leviticus", no: 7, kind: "other", type: "faith", rarity: 6,
    zh: "贖罪日", en: "The Day of Atonement",
    tag: { zh: "在這日要為你們贖罪，使你們潔淨", en: "On This Day Atonement Shall Be Made for You" },
    role: { zh: "一年一次，大祭司進入至聖所（16 章）", en: "Once a year, the high priest enters the Most Holy Place (ch. 16)" },
    ch: [16, 23],
    passages: ["16:1-34", "23:26-32"],
    moves: [
      { zh: "兩隻羊拈鬮", en: "Lots for Two Goats", ref: "16:8",
        dzh: "為那兩隻羊拈鬮，一鬮歸與耶和華，一鬮歸與阿撒瀉勒。",
        den: "Aaron shall cast lots for the two goats; one lot for Yahweh, and the other lot for the scapegoat." },
      { zh: "你們要得以潔淨", en: "You Shall Be Clean", ref: "16:30",
        dzh: "因在這日要為你們贖罪，使你們潔淨。",
        den: "for on this day shall atonement be made for you, to cleanse you; from all your sins you shall be clean before Yahweh." }
    ],
    traits: [
      { k: "strength", zh: "一次潔淨聖所、祭司與全會眾（16:16-19, 30）", en: "Cleanses the sanctuary, the priests and the whole assembly at once (16:16–19, 30)" },
      { k: "identity", zh: "全年唯一進至聖所的日子（16:2；23:27）", en: "The one day a year the Most Holy Place is entered (16:2; 23:27)" }
    ],
    lesson: {
      zh: "每年七月初十，大祭司要先為自己和家獻贖罪祭，才能帶著香和血進入至聖所，把血灑在施恩座上（16:11-15）。接著為兩隻公山羊拈鬮：一隻獻給耶和華為贖罪祭，一隻「歸與阿撒瀉勒」（16:8），亞倫要按手在牠頭上，承認以色列人一切的罪，打發人送到曠野去（16:21-22）。這一天，百姓要「刻苦己心」，甚麼工都不可做（16:29-31）。「因在這日要為你們贖罪，使你們潔淨；你們要在耶和華面前得以潔淨，脫盡一切的罪愆」（16:30）。希伯來書 9–10 章把基督看為真正進入天上至聖所的大祭司。",
      en: "On the tenth day of the seventh month the high priest first offers a sin offering for himself and his house, then enters the Most Holy Place with incense and blood and sprinkles the blood on the mercy seat (16:11–15). Next lots are cast over two male goats: one is offered to Yahweh as a sin offering, the other is “for Azazel” (16:8); Aaron lays his hands on its head, confesses all the iniquities of Israel and sends it away into the wilderness (16:21–22). On that day the people “afflict” themselves and do no work (16:29–31). “On this day shall atonement be made for you, to cleanse you; from all your sins you shall be clean before Yahweh” (16:30). Hebrews 9–10 sees Christ as the high priest who entered the true sanctuary in heaven."
    },
    quote: { ref: "16:30",
      zh: "因在這日要為你們贖罪，使你們潔淨",
      en: "for on this day shall atonement be made for you, to cleanse you" },
    keyVerses: ["16:2", "16:8", "16:11", "16:15", "16:16", "16:21", "16:22", "16:29", "16:30", "23:27", "23:28"],
    intro: {
      zh: "「在這日要為你們贖罪，使你們潔淨。」（16:30）猶太教稱這日為 Yom Kippur，是一年最神聖的日子，至今仍守。贖罪日如何與基督的工作相連，希伯來書 9–10 章是主要的經文；基督徒對基督之死的理解（代替、勝利、道德影響等）有不同的重點。",
      en: "“On this day shall atonement be made for you, to cleanse you” (16:30). Judaism calls it Yom Kippur, the holiest day of the year, still observed. How it relates to Christ’s work is set out chiefly in Hebrews 9–10; Christians stress different understandings of the cross (substitution, victory, moral influence and more)."
    },
    tip: {
      zh: "猶太教至今守贖罪日（Yom Kippur）；希伯來書 9–10 章把贖罪日與基督的工作相連。",
      en: "Judaism still keeps Yom Kippur; Hebrews 9–10 connects the day with Christ’s work."
    },
    related: ["the_scapegoat", "sin_and_guilt_offerings", "life_is_in_the_blood", "the_feasts_of_yahweh"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "the_scapegoat", book: "leviticus", no: 8, kind: "other", type: "beast", rarity: 4,
    zh: "代罪羊", en: "The Scapegoat",
    tag: { zh: "這羊要擔當他們一切的罪孽", en: "The Goat Shall Carry All Their Iniquities" },
    role: { zh: "被送到曠野的活羊（16:20-22）", en: "The live goat sent into the wilderness (16:20–22)" },
    ch: [16],
    passages: ["16:7-10", "16:20-22", "16:26"],
    moves: [
      { zh: "按手認罪", en: "Hands and Confession", ref: "16:21",
        dzh: "兩手按在羊頭上，承認以色列人諸般的罪孽過犯。",
        den: "Aaron shall lay both his hands on the head of the live goat, and confess over him all the iniquities of the children of Israel" },
      { zh: "帶到無人之地", en: "To a Solitary Land", ref: "16:22",
        dzh: "這羊要擔當他們一切的罪孽，帶到無人之地。",
        den: "The goat shall carry all their iniquities on himself to a solitary land, and he shall release the goat in the wilderness." }
    ],
    traits: [
      { k: "strength", zh: "把罪「帶走」，使其離開群體（16:22）", en: "Carries sin away from the community (16:22)" },
      { k: "identity", zh: "與前一隻（流血的羊）一對：一隻潔淨聖所，一隻除去罪（16:15-22）", en: "Paired with the sacrificed goat: one cleanses the sanctuary, one removes sin (16:15–22)" }
    ],
    lesson: {
      zh: "贖罪日的第二隻羊沒有被宰殺。祭司按手在牠頭上，承認全會眾的罪，再由專人把牠牽到曠野，放在無人之地（16:21-22）。這是舊約最鮮明的一個「帶走」罪的畫面：罪不只是被赦免，還要被移開，離開營地。英語「scapegoat」（代罪羊）一詞即出於此。「阿撒瀉勒」（Azazel）是什麼，學者有不同看法：地名（曠野的懸崖）、一個曠野的鬼魔，或是「被送走的羊」的名稱。",
      en: "The second goat on the Day of Atonement is not slaughtered. The priest lays his hands on its head, confesses the sins of the whole assembly, and a man leads it away and releases it in a solitary land in the wilderness (16:21–22). It is the Old Testament’s most vivid picture of sin being carried away, not only forgiven but removed from the camp. The English word “scapegoat” comes from here. What “Azazel” is scholars read differently: a place (a cliff in the wilderness), a wilderness demon, or a name for the goat that is “sent away.”"
    },
    quote: { ref: "16:22",
      zh: "這羊要擔當他們一切的罪孽，帶到無人之地",
      en: "The goat shall carry all their iniquities on himself to a solitary land" },
    keyVerses: ["16:7", "16:8", "16:10", "16:20", "16:21", "16:22", "16:26"],
    intro: {
      zh: "「阿撒瀉勒」（16:8）是什麼，有地名、鬼魔與「被送走的羊」等不同看法。詩篇 103:12 說：「東離西有多遠，他叫我們的過犯離我們也有多遠」，與這個「帶走」的圖像相呼應。",
      en: "What “Azazel” (16:8) is is read as a place, a demon, or “the goat sent away.” Psalm 103:12 (“as far as the east is from the west, so far has he removed our transgressions from us”) echoes the picture of sin being carried away."
    },
    tip: {
      zh: "「阿撒瀉勒」是地名、鬼魔，還是「被送走的羊」，有不同看法。",
      en: "“Azazel” is read as a place, a demon, or “the goat sent away.”"
    },
    related: ["day_of_atonement", "sin_and_guilt_offerings", "life_is_in_the_blood", "burnt_offering"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "life_is_in_the_blood", book: "leviticus", no: 9, kind: "other", type: "faith", rarity: 4,
    zh: "生命在血中", en: "Life Is in the Blood",
    tag: { zh: "因血裡有生命，所以能贖罪", en: "It Is the Blood That Makes Atonement by Reason of the Life" },
    role: { zh: "血與贖罪（17:10-14）", en: "Blood and atonement (17:10–14)" },
    ch: [17],
    passages: ["17:1-16"],
    moves: [
      { zh: "不可吃血", en: "Do Not Eat Blood", ref: "17:10",
        dzh: "凡以色列家的人，或是寄居在他們中間的外人，若吃甚麼血，我必向那吃血的人變臉。",
        den: "Whatever man there is of the house of Israel, or of the strangers who live as foreigners among them, who eats any kind of blood, I will set my face against that soul" },
      { zh: "血裡有生命", en: "The Life Is in the Blood", ref: "17:11",
        dzh: "因為活物的生命是在血中。我把這血賜給你們，可以在壇上為你們的生命贖罪。",
        den: "For the life of the flesh is in the blood; and I have given it to you on the altar to make atonement for your souls" }
    ],
    traits: [
      { k: "strength", zh: "把血看為神所賜、用來贖罪的生命（17:11）", en: "Treats blood as life given by God for atonement (17:11)" },
      { k: "identity", zh: "與創世記 9:4 的「不可吃血」呼應", en: "Echoes the ban on eating blood in Genesis 9:4" }
    ],
    lesson: {
      zh: "利未記 17 章是聖潔法典的開端，教導以色列人：動物的血不可吃，要帶到會幕，由祭司灑在壇上。理由是：「因為活物的生命是在血中。我把這血賜給你們，可以在壇上為你們的生命贖罪；因血裡有生命，所以能贖罪」（17:11）。血代表生命，生命屬於神；所以血被用作贖罪，不只是「血」，而是「生命的獻上」。新約認為基督的血（來 9:22；彼前 1:18-19）是這個圖像的應驗；使徒行傳 15:20 把「不可吃血」重申給外邦信徒。",
      en: "Leviticus 17 opens the Holiness Code with a rule: do not eat animal blood; bring it to the sanctuary and let the priest throw it on the altar. The reason: “For the life of the flesh is in the blood; and I have given it to you on the altar to make atonement for your souls: for it is the blood that makes atonement by reason of the life” (17:11). Blood stands for life, and life belongs to God; so blood is used in atonement, not as mere blood but as life given up. The New Testament sees Christ’s blood (Heb 9:22; 1 Pet 1:18–19) as the fulfillment of this picture; Acts 15:20 repeats the ban on blood to Gentile believers."
    },
    quote: { ref: "17:11",
      zh: "因為活物的生命是在血中",
      en: "For the life of the flesh is in the blood" },
    keyVerses: ["17:4", "17:10", "17:11", "17:12", "17:14"],
    intro: {
      zh: "「因血裡有生命，所以能贖罪。」（17:11）獻祭的「血」如何與基督的死相連，基督徒神學有不同的重點（代替、潔淨、勝利）。使徒行傳 15:20 的「禁戒血」在今日如何應用，各傳統有不同的看法。",
      en: "“It is the blood that makes atonement by reason of the life” (17:11). How sacrificial blood relates to Christ’s death Christian theology stresses in different ways (substitution, cleansing, victory). How Acts 15:20’s ban on blood applies today traditions read differently."
    },
    tip: {
      zh: "血與贖罪的關係在神學上有不同的重點；使徒行傳 15:20 的「禁戒血」今日如何應用有不同看法。",
      en: "The relation of blood to atonement is stressed differently in theology; how Acts 15:20’s ban on blood applies today is read differently."
    },
    related: ["day_of_atonement", "burnt_offering", "the_scapegoat", "be_holy"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "be_holy", book: "leviticus", no: 10, kind: "other", type: "wisdom", rarity: 4,
    zh: "你們要聖潔", en: "Be Holy",
    tag: { zh: "因為我─耶和華─是聖的", en: "For I, Yahweh, Am Holy" },
    role: { zh: "聖潔法典的中心（19–22 章）", en: "The heart of the Holiness Code (chs. 19–22)" },
    ch: [11, 19, 20],
    passages: ["19:1-4", "20:22-26"],
    moves: [
      { zh: "我是聖潔的", en: "I Am Holy", ref: "19:2",
        dzh: "你們要聖潔，因為我耶和華─你們的神是聖潔的。",
        den: "You shall be holy; for I, Yahweh your God, am holy." },
      { zh: "與萬民有分別", en: "Set Apart", ref: "20:26",
        dzh: "你們要歸我為聖，因為我─耶和華是聖的，並叫你們與萬民有分別。",
        den: "You shall be holy to me; for I, Yahweh, am holy, and have set you apart from the peoples, that you should be mine." }
    ],
    traits: [
      { k: "strength", zh: "聖潔是像神：「因為我是聖潔的」（19:2）", en: "Holiness is likeness to God: “for I am holy” (19:2)" },
      { k: "identity", zh: "「分別為聖」，是為了「歸我」，不是為了高人一等（20:26）", en: "“Set apart” to belong to God, not to be better than others (20:26)" }
    ],
    lesson: {
      zh: "「聖潔」（qadosh）的基本意思是「分別出來」。神是聖潔的，所以屬他的人也要聖潔；聖潔不是不犯錯，而是生活的每一部分都歸給神。19 章以「你們要聖潔，因為我耶和華─你們的神是聖潔的」開始，接著談的是孝敬父母、安息日、對窮人的照顧、公平的買賣、不偏袒、不報仇等等，而不只是祭司與祭壇。第 20 章記載違反的刑罰。彼得前書 1:15-16 把這句話引用給教會。",
      en: "“Holy” (qadosh) basically means “set apart.” God is holy, so his people are to be holy; holiness is not sinlessness but giving every part of life to God. Chapter 19 begins “You shall be holy; for I, Yahweh your God, am holy,” and goes on to honoring parents, the Sabbath, care for the poor, fair dealing, impartiality, not taking revenge, and more, not just priests and altars. Chapter 20 lists penalties. 1 Peter 1:15–16 quotes the phrase to the church."
    },
    quote: { ref: "19:2",
      zh: "你們要聖潔，因為我耶和華─你們的神是聖潔的",
      en: "You shall be holy; for I, Yahweh your God, am holy" },
    keyVerses: ["11:44", "11:45", "19:2", "19:3", "19:9", "19:15", "19:18", "20:7", "20:8", "20:26"],
    intro: {
      zh: "「你們要聖潔，因為我耶和華─你們的神是聖潔的。」（19:2）第 18 與 20 章的性條例今日如何應用、許多死刑條文的意義，基督徒各傳統有不同的看法；讀時要分辨「記載」與「認可」，並留意新約對這些條例的重新理解（如徒 15 章）。",
      en: "“You shall be holy; for I, Yahweh your God, am holy” (19:2). How the sexual laws of chs. 18 and 20 apply today, and what the many death penalties mean, Christian traditions read differently; distinguish “recorded” from “approved,” and note how the New Testament re-reads these laws (for example Acts 15)."
    },
    tip: {
      zh: "第 18、20 章的條例今日如何應用，基督徒各傳統有不同看法；新約（如使徒行傳 15 章）對舊約條例有重新理解。",
      en: "How chs. 18 and 20 apply today Christian traditions read differently; the New Testament (for example Acts 15) re-reads Old Testament laws."
    },
    related: ["love_your_neighbor", "clean_and_unclean", "nadab_and_abihu", "sabbath_year_and_jubilee"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "love_your_neighbor", book: "leviticus", no: 11, kind: "other", type: "love", rarity: 5,
    zh: "愛人如己", en: "Love Your Neighbor",
    tag: { zh: "你要愛人如己", en: "You Shall Love Your Neighbor as Yourself" },
    role: { zh: "愛鄰舍與愛外人（19:9-18, 33-34）", en: "Love of neighbor and of the foreigner (19:9–18, 33–34)" },
    ch: [19],
    passages: ["19:9-18", "19:33-34"],
    moves: [
      { zh: "留給窮人", en: "Leave It for the Poor", ref: "19:10",
        dzh: "不可摘盡葡萄園的果子；要留給窮人和寄居的。我是耶和華─你們的神。",
        den: "You shall leave them for the poor and for the foreigner. I am Yahweh your God." },
      { zh: "愛人如己", en: "As Yourself", ref: "19:18",
        dzh: "不可報仇，也不可埋怨你本國的子民，卻要愛人如己。我是耶和華。",
        den: "You shall not take vengeance, nor bear any grudge against the children of your people; but you shall love your neighbor as yourself. I am Yahweh." }
    ],
    traits: [
      { k: "strength", zh: "愛是具體的：留穀穗、不欺壓、公平審判（19:9-15）", en: "Love is concrete: gleanings, no oppression, fair judgment (19:9–15)" },
      { k: "identity", zh: "愛延伸到外人：「愛他如己，因為你們在埃及地也作過寄居的」（19:34）", en: "Love extends to the foreigner: “love him as yourself; for you lived as foreigners in Egypt” (19:34)" }
    ],
    lesson: {
      zh: "19 章不只是在講禮儀，而是在講日常的愛：收割時不要割盡田角，留給窮人和寄居的（19:9-10）；不可偷盜、欺騙、壓榨工人；不可咒罵聾子，在瞎子面前放絆腳石（19:14）；審判時不偏袒窮人，也不看重大人物（19:15）；不可心裡恨弟兄，不可報仇，不可埋怨，「卻要愛人如己」（19:17-18）。對外人也一樣：「要看他如本地人一樣，並要愛他如己，因為你們在埃及地也作過寄居的」（19:34）。耶穌把這節與申命記 6:5 並列為全部律法的總綱（太 22:37-40），也用好撒瑪利亞人說明「誰是我的鄰舍」（路 10:25-37）。",
      en: "Chapter 19 is not about ritual but about everyday love: don’t reap your field to its edges, leave gleanings for the poor and the foreigner (19:9–10); don’t steal, deceive or hold back a laborer’s wages; don’t curse the deaf or put a stumbling block before the blind (19:14); judge neither partial to the poor nor deferential to the great (19:15); don’t hate your brother in your heart, take vengeance or bear a grudge, “but you shall love your neighbor as yourself” (19:17–18). The foreigner too: “as the native-born… you shall love him as yourself; for you lived as foreigners in the land of Egypt” (19:34). Jesus pairs this verse with Deuteronomy 6:5 as the summary of the whole law (Matt 22:37–40) and tells the good Samaritan story to answer “who is my neighbor?” (Luke 10:25–37)."
    },
    quote: { ref: "19:18",
      zh: "卻要愛人如己",
      en: "but you shall love your neighbor as yourself" },
    keyVerses: ["19:9", "19:10", "19:13", "19:14", "19:15", "19:17", "19:18", "19:33", "19:34"],
    intro: {
      zh: "「卻要愛人如己。我是耶和華。」（19:18）保羅說，「愛人如己」總括了全部律法（羅 13:9；加 5:14）。「鄰舍」在 19:18 指本國的子民，19:34 把愛延伸到外人；耶穌在路加福音 10 章的故事把範圍擴大到敵人。",
      en: "“But you shall love your neighbor as yourself. I am Yahweh” (19:18). Paul says it sums up the whole law (Rom 13:9; Gal 5:14). “Neighbor” in 19:18 means a fellow countryman, 19:34 extends love to the foreigner, and Jesus’ story in Luke 10 widens it to include the enemy."
    },
    tip: {
      zh: "19:18 的「鄰舍」指同胞，19:34 延伸到外人；耶穌在路加福音 10 章把範圍再擴大。",
      en: "“Neighbor” in 19:18 means a countryman, 19:34 reaches the foreigner, and Jesus widens it in Luke 10."
    },
    related: ["be_holy", "sabbath_year_and_jubilee", "the_feasts_of_yahweh", "eye_for_eye_and_the_blasphemer"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "the_feasts_of_yahweh", book: "leviticus", no: 12, kind: "other", type: "harvest", rarity: 4,
    zh: "耶和華的節期", en: "The Feasts of Yahweh",
    tag: { zh: "這是向耶和華守的安息日", en: "A Sabbath to Yahweh in All Your Dwellings" },
    role: { zh: "安息日與七個節期（23 章）", en: "The Sabbath and seven feasts (ch. 23)" },
    ch: [23],
    passages: ["23:1-44"],
    moves: [
      { zh: "安息日", en: "The Sabbath", ref: "23:3",
        dzh: "六日要做工，第七日是聖安息日，當有聖會；你們甚麼工都不可做。",
        den: "Six days shall work be done, but on the seventh day is a Sabbath of solemn rest, a holy convocation; you shall do no kind of work." },
      { zh: "住棚節", en: "Living in Shelters", ref: "23:43",
        dzh: "好叫你們世世代代知道，我領以色列人出埃及地的時候曾使他們住在棚裡。",
        den: "that your generations may know that I made the children of Israel to dwell in temporary shelters, when I brought them out of the land of Egypt." }
    ],
    traits: [
      { k: "strength", zh: "用節期把一年的時間與拯救的歷史連起來（23:5, 43）", en: "Ties the year’s calendar to the story of rescue (23:5, 43)" },
      { k: "identity", zh: "逾越節、無酵節、初熟節、七七節、吹角節、贖罪日、住棚節", en: "Passover, Unleavened Bread, Firstfruits, Weeks, Trumpets, Atonement, Booths" }
    ],
    lesson: {
      zh: "利未記 23 章把以色列的一年分成節期：每週的安息日（23:3）；正月的逾越節與無酵節（23:5-8）；初熟的大麥（23:9-14）；五旬節（七七節）（23:15-22）；七月的吹角節（23:23-25）、贖罪日（23:26-32）與住棚節（23:33-43）。每個節期都連到出埃及與收成：「好叫你們世世代代知道，我領以色列人出埃及地的時候曾使他們住在棚裡」（23:43）。節期把時間聖化，也把個人的記憶連到民族的記憶。耶穌與使徒都守這些節期，五旬節（徒 2 章）與逾越節（約 19 章）是新約的重要背景。",
      en: "Leviticus 23 divides Israel’s year into feasts: the weekly Sabbath (23:3); in the first month Passover and Unleavened Bread (23:5–8); the firstfruits of barley (23:9–14); the Feast of Weeks (Pentecost) (23:15–22); and in the seventh month the Feast of Trumpets (23:23–25), the Day of Atonement (23:26–32) and the Feast of Booths (23:33–43). Each ties to the exodus and the harvest: “that your generations may know that I made the children of Israel to dwell in temporary shelters, when I brought them out of the land of Egypt” (23:43). The feasts make time holy and connect personal memory to the nation’s. Jesus and the apostles kept them; Pentecost (Acts 2) and Passover (John 19) are key New Testament backdrops."
    },
    quote: { ref: "23:43",
      zh: "好叫你們世世代代知道，我領以色列人出埃及地的時候曾使他們住在棚裡",
      en: "that your generations may know that I made the children of Israel to dwell in temporary shelters" },
    keyVerses: ["23:2", "23:3", "23:5", "23:6", "23:15", "23:22", "23:24", "23:27", "23:34", "23:42", "23:43"],
    intro: {
      zh: "「這些是耶和華的節期，你們要宣告為聖會。」（23:4）猶太人至今仍守這些節期；基督徒怎樣看待節期（如西 2:16-17）有不同的看法。五旬節（徒 2 章）在猶太曆法中是七七節。",
      en: "“These are the appointed feasts of Yahweh, even holy convocations, which you shall proclaim” (23:4). Jews still keep them; how Christians relate to the festivals (for example Col 2:16–17) is seen in different ways. Pentecost (Acts 2) is the Jewish Feast of Weeks."
    },
    tip: {
      zh: "基督徒如何看待舊約節期（如歌羅西書 2:16-17）有不同看法；五旬節就是七七節。",
      en: "How Christians relate to the Old Testament festivals (for example Col 2:16–17) is seen in different ways; Pentecost is the Feast of Weeks."
    },
    related: ["day_of_atonement", "sabbath_year_and_jubilee", "grain_and_peace_offerings", "love_your_neighbor"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "eye_for_eye_and_the_blasphemer", book: "leviticus", no: 13, kind: "other", type: "scheme", rarity: 3,
    zh: "以眼還眼", en: "Eye for Eye",
    tag: { zh: "寄居的與本地人，同歸一例", en: "One Law for the Foreigner and the Native-Born" },
    role: { zh: "褻瀆聖名者與同態復仇法（24:10-23）", en: "The blasphemer and the law of equal retribution (24:10–23)" },
    ch: [24],
    passages: ["24:10-23"],
    moves: [
      { zh: "褻瀆聖名", en: "He Blasphemed the Name", ref: "24:11",
        dzh: "這以色列婦人的兒子褻瀆了聖名，並且咒詛，就有人把他送到摩西那裡。",
        den: "The son of the Israelite woman blasphemed the Name, and cursed; and they brought him to Moses." },
      { zh: "同歸一例", en: "One Law for All", ref: "24:22",
        dzh: "不管是寄居的是本地人，同歸一例。我是耶和華─你們的神。",
        den: "You shall have one kind of law for the foreigner as well as the native-born; for I am Yahweh your God." }
    ],
    traits: [
      { k: "strength", zh: "法律面前一視同仁，外人與本地人同受（24:22）", en: "Equal before the law, foreigner and native alike (24:22)" },
      { k: "weakness", zh: "難讀的經文：褻瀆聖名的死刑（24:14, 16, 23）", en: "A hard text: the death penalty for blasphemy (24:14, 16, 23)" }
    ],
    lesson: {
      zh: "有一個母親是以色列人、父親是埃及人的人，在營中與人爭鬥時褻瀆聖名，被送到摩西那裡，收在監裡，等候耶和華的指示（24:10-12）。耶和華吩咐：把他帶到營外，眾人按手在他頭上，用石頭打死（24:14）。接著，經文列出一些原則：「以傷還傷，以眼還眼，以牙還牙」（24:20），「不管是寄居的是本地人，同歸一例」（24:22）。「以眼還眼」的原意是限制報復：傷害多少，賠償多少，不能多（參出 21:24）。耶穌在登山寶訓提到這條，並把它推進到「不要與惡人作對」（太 5:38-39）。",
      en: "A man whose mother is an Israelite and whose father is an Egyptian blasphemes the Name in a fight in the camp. He is held in custody until Yahweh’s will is declared (24:10–12). Yahweh orders that he be taken outside the camp, that all who heard lay their hands on his head, and that he be stoned (24:14). Then comes a set of principles: “fracture for fracture, eye for eye, tooth for tooth” (24:20), and “You shall have one kind of law for the foreigner as well as the native-born” (24:22). “Eye for eye” originally limits revenge: the penalty is to match the injury, no more (cf. Exod 21:24). Jesus quotes it in the Sermon on the Mount and takes it further: “Don’t resist him who is evil” (Matt 5:38–39)."
    },
    quote: { ref: "24:22",
      zh: "不管是寄居的是本地人，同歸一例",
      en: "You shall have one kind of law for the foreigner as well as the native-born" },
    keyVerses: ["24:10", "24:11", "24:14", "24:16", "24:19", "24:20", "24:21", "24:22", "24:23"],
    intro: {
      zh: "「以傷還傷，以眼還眼，以牙還牙。」（24:20）「同態復仇」（lex talionis）在古代近東是限制報復的原則，在以色列的實際審判中，傷害常以賠償處理。褻瀆聖名的死刑，在今日如何看待，基督徒有不同的看法；讀時要分辨「記載」與「認可」。",
      en: "“Fracture for fracture, eye for eye, tooth for tooth” (24:20). The lex talionis limited revenge in the ancient Near East, and in Israel’s practice injuries were often settled by compensation. How to regard the death penalty for blasphemy today Christians see differently; distinguish “recorded” from “approved.”"
    },
    tip: {
      zh: "「以眼還眼」本意是限制報復；褻瀆聖名的死刑，基督徒有不同的看法。",
      en: "“Eye for eye” was meant to limit revenge; Christians see the blasphemy penalty differently."
    },
    related: ["love_your_neighbor", "the_feasts_of_yahweh", "be_holy", "sabbath_year_and_jubilee"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "sabbath_year_and_jubilee", book: "leviticus", no: 14, kind: "other", type: "harvest", rarity: 5,
    zh: "安息年與禧年", en: "Sabbath Year & Jubilee",
    tag: { zh: "在遍地給一切的居民宣告自由", en: "Proclaim Liberty Throughout the Land" },
    role: { zh: "地的安息與債務、土地的歸還（25 章）", en: "Rest for the land, release of debt, return of property (ch. 25)" },
    ch: [25],
    passages: ["25:1-55"],
    moves: [
      { zh: "禧年", en: "The Jubilee", ref: "25:10",
        dzh: "第五十年，你們要當作聖年，在遍地給一切的居民宣告自由。",
        den: "You shall make the fiftieth year holy, and proclaim liberty throughout the land to all its inhabitants." },
      { zh: "地是我的", en: "The Land Is Mine", ref: "25:23",
        dzh: "地不可永賣，因為地是我的；你們在我面前是客旅，是寄居的。",
        den: "The land shall not be sold in perpetuity, for the land is mine; for you are strangers and live as foreigners with me." }
    ],
    traits: [
      { k: "strength", zh: "每七年地得安息，每五十年土地與自由歸還（25:4, 10）", en: "Rest for the land every seventh year; land and freedom restored in the fiftieth (25:4, 10)" },
      { k: "identity", zh: "人是土地的「客旅」，神才是地主（25:23）", en: "People are “strangers” on land that is really God’s (25:23)" }
    ],
    lesson: {
      zh: "每七年，地要守安息，不可耕種（25:4）；每七個七年之後的第五十年，是禧年，吹角宣告自由：賣了的祖業歸回本家，作奴僕的得釋放（25:10）。理由是：「地不可永賣，因為地是我的；你們在我面前是客旅，是寄居的」（25:23）。這個制度防止財富永久集中在少數人手中，使每個家庭有機會重新開始。路加福音 4:18-19 中，耶穌在拿撒勒會堂宣讀以賽亞書時，用的就是「禧年」的語言：「報告被擄的得釋放…報告神悅納人的禧年。」歷史上，以色列是否真的施行過禧年，學者有不同看法。",
      en: "Every seventh year the land keeps a Sabbath and is not sown (25:4); in the fiftieth year, after seven times seven, comes the Jubilee: a trumpet proclaims liberty, ancestral land returns to the family, and slaves go free (25:10). The reason: “The land shall not be sold in perpetuity, for the land is mine; for you are strangers and live as foreigners with me” (25:23). The system prevents wealth from becoming permanently concentrated and gives every family a chance to start over. In Luke 4:18–19 Jesus uses Jubilee language when he reads Isaiah in the synagogue at Nazareth: “to proclaim release to the captives… the acceptable year of the Lord.” Whether Israel ever actually practiced the Jubilee is debated."
    },
    quote: { ref: "25:10",
      zh: "在遍地給一切的居民宣告自由",
      en: "proclaim liberty throughout the land to all its inhabitants" },
    keyVerses: ["25:2", "25:4", "25:8", "25:10", "25:23", "25:35", "25:38", "25:42", "25:55"],
    intro: {
      zh: "「這年必為你們的禧年，各人要歸自己的產業，各歸本家。」（25:10）「禧年」（yovel）來自羊角（吹的號角）。25:44-46 容許從外族買奴僕，是舊約中難讀的經文，基督徒要與新約對人的看法（加 3:28；門書）一同閱讀；25 章也有對同胞債務奴僕的保護（25:39-43）。",
      en: "“It shall be a jubilee to you; and each of you shall return to his own property” (25:10). “Jubilee” (yovel) comes from the ram’s horn trumpet. 25:44–46 permits buying slaves from other nations, a hard text to be read alongside the New Testament’s view of people (Gal 3:28; Philemon); ch. 25 also protects fellow Israelites in debt-bondage (25:39–43)."
    },
    tip: {
      zh: "25:44-46 允許從外族買奴僕，是難讀的經文，要與新約對人的看法一同閱讀；禧年是否真的施行過，有不同看法。",
      en: "25:44–46 is a hard text on slaves from other nations, to be read with the New Testament; whether the Jubilee was ever practiced is debated."
    },
    related: ["love_your_neighbor", "the_feasts_of_yahweh", "be_holy", "blessings_and_curses"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "blessings_and_curses", book: "leviticus", no: 15, kind: "other", type: "power", rarity: 4,
    zh: "祝福與咒詛", en: "Blessings & Curses",
    tag: { zh: "我要在你們中間行走", en: "I Will Walk Among You" },
    role: { zh: "守約與背約的後果（26 章）", en: "The results of keeping and breaking the covenant (ch. 26)" },
    ch: [26],
    passages: ["26:1-46"],
    moves: [
      { zh: "我要在你們中間行走", en: "I Will Walk Among You", ref: "26:12",
        dzh: "我要在你們中間行走；我要作你們的神，你們要作我的子民。",
        den: "I will walk among you, and will be your God, and you will be my people." },
      { zh: "我就要記念我的約", en: "I Will Remember the Covenant", ref: "26:42",
        dzh: "我就要記念我與雅各所立的約，與以撒所立的約，與亞伯拉罕所立的約。",
        den: "then I will remember my covenant with Jacob; and also my covenant with Isaac, and also my covenant with Abraham; and I will remember the land." }
    ],
    traits: [
      { k: "strength", zh: "祝福的頂點：神與人同行（26:12）", en: "The peak of blessing: God walking among his people (26:12)" },
      { k: "weakness", zh: "背約的後果越來越重，一直到被擄（26:14-39）", en: "Consequences of unfaithfulness escalate to exile (26:14–39)" }
    ],
    lesson: {
      zh: "利未記的結尾（26 章）是一個約的結語：「你們若遵行我的律例，謹守我的誡命」（26:3），神就賜下時雨、豐收、和平，「我要在你們中間行走；我要作你們的神，你們要作我的子民」（26:12）。若不聽從，後果分幾個階段加重：疾病、饑荒、敵人、被擄（26:14-39）。但這一章不是以咒詛結束的：「他們要承認自己的罪…我就要記念我與雅各所立的約」（26:40-42）。即使在被擄的敵人之地，只要悔改，神仍然記念他的約。這是舊約先知預言（耶 31；結 36）的基礎。",
      en: "The end of Leviticus (ch. 26) is the conclusion of a covenant: “If you walk in my statutes, and keep my commandments,” God promises rain, harvest and peace, and “I will walk among you, and will be your God, and you will be my people” (26:3, 12). If they do not obey, consequences escalate in stages: disease, famine, enemies, exile (26:14–39). But the chapter does not end with curses: “If they confess their iniquity… then I will remember my covenant with Jacob” (26:40–42). Even in exile, if they repent, God still remembers his covenant. It is the ground of the prophets’ hope (Jer 31; Ezek 36)."
    },
    quote: { ref: "26:12",
      zh: "我要在你們中間行走；我要作你們的神，你們要作我的子民",
      en: "I will walk among you, and will be your God, and you will be my people" },
    keyVerses: ["26:3", "26:4", "26:6", "26:12", "26:13", "26:14", "26:33", "26:40", "26:41", "26:42", "26:45"],
    intro: {
      zh: "「我要在你們中間行走。」（26:12）申命記 28 章有類似但更長的祝福與咒詛。被擄的預言（26:33）後來應驗；先知們也用這章的語言來解釋被擄（王下 17；耶 25；但 9）。這些「若…就…」的承諾如何應用在個人的生命（約伯記顯示並非一概如此），基督徒有不同的看法。",
      en: "“I will walk among you” (26:12). Deuteronomy 28 has a longer, similar set of blessings and curses. The warning of exile (26:33) later comes to pass, and the prophets use this chapter’s language to explain it (2 Kings 17; Jer 25; Dan 9). How these “if… then…” promises apply to individual lives (Job shows it is not always so) Christians see differently."
    },
    tip: {
      zh: "這些「若…就…」的承諾如何應用在個人（約伯記顯示並非一概如此），有不同看法；申命記 28 章有類似的祝福與咒詛。",
      en: "How these “if… then…” promises apply to individuals (Job shows it’s not always so) is seen differently; Deuteronomy 28 has a similar set."
    },
    related: ["sabbath_year_and_jubilee", "be_holy", "day_of_atonement", "the_feasts_of_yahweh"]
  }

);
