// 聖經人物卡 · 歷代志下 (2 Chronicles) — book info + cards.
// Verse text comes from data/2chronicles.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/2chronicles.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (1 Kings; 2 Kings; Ezra 1; Matt 23:35; Luke 10) appear in prose only.
// Flagged rather than decided: the large army numbers (13:3, 13:17, 14:9); Elijah’s letter and the order of events (21:12);
// Ahaziah’s age (22:2 beside 2 Kings 8:26); Manasseh’s repentance, told only here; whether the Zechariah of 24:20 is the one
// in Matt 23:35; and the date and author of the book.

window.BOOKS.push({
  id: "2chronicles",
  zh: "歷代志下", en: "2 Chronicles", abbr: { zh: "代下", en: "2Ch" },
  chapters: 36,
  order: 14, section: { zh: "歷史書", en: "History" },
  fan: ["if_my_people_humble_themselves", "the_battle_is_gods", "manasseh_prays_in_chains"],
  summary: {
    zh: "歷代志下接續上卷，從所羅門作王寫到耶路撒冷陷落，最後以波斯王古列准許百姓歸回作結。前九章是所羅門：他求智慧（1 章），建造聖殿（2–4 章），約櫃入殿、雲彩充滿（5 章），獻殿禱告，火從天降，神應許垂聽自卑悔改的百姓（6–7 章）。國家分裂後，作者幾乎只寫南國猶大的王（10–36 章），以一條主線評價他們：是否尋求耶和華。亞撒、約沙法、希西家、約西亞多有復興；烏西雅因驕傲長大痲瘋；瑪拿西被擄後悔改。最後百姓藐視先知，聖殿被焚，但古列的詔書讓故事留下盼望。",
    en: "2 Chronicles runs from Solomon’s reign to the fall of Jerusalem and ends with the Persian king Cyrus letting the people go home. Chapters 1–9 are Solomon: he asks for wisdom (ch. 1), builds the temple (chs. 2–4), the ark is brought in and the cloud fills the house (ch. 5), he prays, fire falls, and God promises to hear a humbled, repentant people (chs. 6–7). After the kingdom divides, the writer follows almost only Judah’s kings (chs. 10–36), judged by one question: did they seek Yahweh? Asa, Jehoshaphat, Hezekiah and Josiah bring renewal; Uzziah’s pride ends in leprosy; Manasseh repents in captivity. At last the people mock the prophets and the temple burns, yet Cyrus’s decree leaves the story open to hope."
  },
  outline: [
    { zh: "所羅門求智慧", en: "Solomon asks for wisdom" },
    { zh: "預備建造聖殿", en: "Preparing to build" },
    { zh: "聖殿動工", en: "The temple begun" },
    { zh: "聖殿的器具", en: "The temple furnishings" },
    { zh: "約櫃入殿，雲彩充滿", en: "The ark brought in; the cloud" },
    { zh: "所羅門獻殿的禱告", en: "Solomon’s dedication prayer" },
    { zh: "火從天降；神的回應", en: "Fire from heaven; God answers" },
    { zh: "所羅門的其他工程", en: "Solomon’s other works" },
    { zh: "示巴女王；所羅門離世", en: "The queen of Sheba; Solomon dies" },
    { zh: "國家分裂", en: "The kingdom divides" },
    { zh: "利未人歸向猶大", en: "Levites come over to Judah" },
    { zh: "埃及王示撒入侵", en: "Shishak invades" },
    { zh: "亞比雅戰耶羅波安", en: "Abijah against Jeroboam" },
    { zh: "亞撒得勝", en: "Asa’s victory" },
    { zh: "亞撒的改革", en: "Asa’s reforms" },
    { zh: "亞撒倚靠亞蘭", en: "Asa relies on Syria" },
    { zh: "約沙法教導律法", en: "Jehoshaphat has the law taught" },
    { zh: "米該雅與亞哈之死", en: "Micaiah and Ahab’s death" },
    { zh: "約沙法設立審判官", en: "Judges appointed" },
    { zh: "歌唱者走在軍前", en: "Singers go before the army" },
    { zh: "約蘭與以利亞的信", en: "Jehoram and Elijah’s letter" },
    { zh: "亞哈謝與亞他利雅", en: "Ahaziah and Athaliah" },
    { zh: "耶何耶大立約阿施", en: "Jehoiada crowns Joash" },
    { zh: "約阿施修殿與背道", en: "Joash repairs, then falls away" },
    { zh: "亞瑪謝的勝與敗", en: "Amaziah’s rise and fall" },
    { zh: "烏西雅的驕傲", en: "Uzziah’s pride" },
    { zh: "約坦", en: "Jotham" },
    { zh: "亞哈斯與先知俄德", en: "Ahaz and the prophet Oded" },
    { zh: "希西家潔淨聖殿", en: "Hezekiah cleanses the temple" },
    { zh: "希西家的逾越節", en: "Hezekiah’s Passover" },
    { zh: "奉獻與祭司班次", en: "Gifts and priestly divisions" },
    { zh: "西拿基立與希西家的病", en: "Sennacherib; Hezekiah’s illness" },
    { zh: "瑪拿西悔改；亞們", en: "Manasseh repents; Amon" },
    { zh: "約西亞與律法書", en: "Josiah and the book of the law" },
    { zh: "約西亞的逾越節與離世", en: "Josiah’s Passover and death" },
    { zh: "耶路撒冷陷落；古列下詔", en: "Jerusalem falls; Cyrus’s decree" }
  ],
  notes: {
    zh: "小提示：歷代志下與列王紀很多平行，但選材不同：它集中寫猶大王和聖殿，北國只在與猶大相交時出現。作者重複一個模式：尋求神就亨通，離棄就受管教，可是悔改仍有路（如 7:14、33:12-13）。不要把它當成簡單公式——聖經別處（如約伯記）提醒義人也會受苦。有些軍隊數字極大（13:3、14:9），學者有不同解釋。瑪拿西的悔改只見於歷代志。希伯來聖經的排序中，歷代志放在最後，所以全部舊約以「可以上去」作結（36:23）。",
    en: "Good to know: 2 Chronicles often parallels Kings but selects differently: it keeps to Judah’s kings and the temple, and the northern kingdom appears only where it touches Judah. It repeats a pattern: seek God and prosper, forsake him and be disciplined, yet repentance stays open (7:14; 33:12–13). Do not turn it into a simple formula; other books, such as Job, remind us the righteous also suffer. Some army figures are very large (13:3; 14:9), and scholars explain them differently. Manasseh’s repentance is told only here. In the Hebrew Bible’s order Chronicles comes last, so the Old Testament closes with “let him go up” (36:23)."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "give_me_wisdom_and_knowledge", book: "2chronicles", no: 1, kind: "other", type: "wisdom", rarity: 4,
    zh: "求智慧", en: "Give Me Wisdom",
    tag: { zh: "你願我賜你甚麼", en: "Ask What I Should Give" },
    role: { zh: "所羅門在基遍蒙神問他要甚麼（1 章）", en: "God asks Solomon at Gibeon what he wants (ch. 1)" },
    ch: [1],
    passages: ["1:2-13"],
    moves: [
      { zh: "神的提問", en: "God’s Question", ref: "1:7",
        dzh: "你願我賜你甚麼，你可以求。",
        den: "Ask for what you want me to give you." },
      { zh: "加倍的賞賜", en: "More Than He Asked", ref: "1:12",
        dzh: "我必賜你智慧聰明，也必賜你資財、豐富、尊榮。",
        den: "wisdom and knowledge is granted to you. I will give you riches, wealth, and honor" }
    ],
    traits: [
      { k: "strength", zh: "先想到百姓的需要，而不是自己的壽數和財富（1:10-11）", en: "Thinks of the people first, not long life or wealth (1:10–11)" },
      { k: "identity", zh: "承接大衛之約的兒子（1:8-9）", en: "The son who inherits David’s promise (1:8–9)" }
    ],
    lesson: {
      zh: "年輕的所羅門在基遍向神獻上千隻燔祭。當夜神顯現，讓他任意求。他記念神向大衛的慈愛，承認百姓多如塵沙，自己需要智慧聰明才能判斷他們（1:8-10）。神因他沒有求財富、仇敵性命或長壽，就賜他智慧，又加上財富尊榮（1:11-12）。禱告的重點在「這眾多的民」：智慧是為了服事。歷代志沒有記他後來的跌倒（王上 11 章），把他呈現為建殿的王。",
      en: "Young Solomon offers a thousand burnt offerings at Gibeon, and that night God appears and lets him ask anything. He remembers God’s kindness to David and admits the people are as many as dust, so he needs wisdom and knowledge to judge them (1:8–10). Because he did not ask for riches, his enemies’ lives or long life, God grants wisdom and adds wealth and honour (1:11–12). The heart of the prayer is “this great people”: wisdom is for service. Chronicles leaves out his later fall (1 Kings 11) and shows him as the temple builder."
    },
    quote: { ref: "1:10",
      zh: "求你賜我智慧聰明",
      en: "Now give me wisdom and knowledge" },
    keyVerses: ["1:7", "1:8", "1:9", "1:10", "1:11", "1:12"],
    intro: {
      zh: "「你願我賜你甚麼？」（1:7）一個王可以要任何東西，他要的是能服事百姓的心。",
      en: "“Ask for what you want me to give you” (1:7). A king could ask for anything; he asks for a heart able to serve."
    },
    tip: {
      zh: "平行經文：列王紀上 3 章。",
      en: "Parallel: 1 Kings 3."
    },
    related: ["house_on_mount_moriah", "prayer_toward_this_house"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "house_on_mount_moriah", book: "2chronicles", no: 2, kind: "other", type: "harvest", rarity: 3,
    zh: "摩利亞山上的殿", en: "The House on Moriah",
    tag: { zh: "天上的天也容不下", en: "Heaven Cannot Contain Him" },
    role: { zh: "所羅門預備並動工建殿（2–4 章）", en: "Solomon prepares and builds the temple (chs. 2–4)" },
    ch: [2, 3, 4],
    passages: ["2:1-10", "3:1-17", "4:1-22"],
    moves: [
      { zh: "我是誰", en: "Who Am I?", ref: "2:6",
        dzh: "天和天上的天，尚且不足他居住的，誰能為他建造殿宇呢？",
        den: "who is able to build him a house, since heaven and the heaven of heavens can’t contain him?" },
      { zh: "摩利亞山上動工", en: "Begun on Moriah", ref: "3:1",
        dzh: "在耶路撒冷、耶和華向他父大衛顯現的摩利亞山上",
        den: "Then Solomon began to build Yahweh’s house at Jerusalem on Mount Moriah" }
    ],
    traits: [
      { k: "strength", zh: "與推羅王戶蘭合作，召集巧匠（2 章）", en: "Works with Huram of Tyre and skilled craftsmen (ch. 2)" },
      { k: "identity", zh: "地點就是阿珥楠的禾場（3:1）", en: "The site is Ornan’s threshing floor (3:1)" }
    ],
    lesson: {
      zh: "所羅門向推羅王戶蘭要巧匠和木料，先說明這殿要為至大的神而建，又坦承沒有殿宇能容下他（2:5-6）。工程在摩利亞山上開始，就是大衛獻祭、瘟疫止住的禾場（3:1）。歷代志也讓讀者想起亞伯拉罕在摩利亞獻以撒（創 22 章）。殿的尺寸、金飾、基路伯、兩根銅柱（雅斤、波阿斯）和銅海一一記下（3–4 章）。造得精美，卻不是要把神關在裡面，而是讓百姓有地方向他呼求。",
      en: "Solomon asks Huram of Tyre for craftsmen and timber, explaining that the house is for the greatest God, while admitting no house can contain him (2:5–6). Work begins on Mount Moriah, the threshing floor where David sacrificed and the plague stopped (3:1); readers may also recall Abraham offering Isaac on Moriah (Gen 22). Measures, gold work, cherubim, the two pillars Jachin and Boaz and the bronze sea are recorded (chs. 3–4). Made beautiful, the house does not shut God in; it gives people a place to call on him."
    },
    quote: { ref: "2:6",
      zh: "誰能為他建造殿宇呢",
      en: "who is able to build him a house" },
    keyVerses: ["2:1", "2:5", "2:6", "3:1", "3:8", "4:1", "4:19"],
    intro: {
      zh: "「誰能為他建造殿宇？」（2:6）建造者先承認神的偉大。",
      en: "“Who is able to build him a house?” (2:6). The builder begins by owning God’s greatness."
    },
    tip: {
      zh: "平行經文：列王紀上 5–7 章。",
      en: "Parallel: 1 Kings 5–7."
    },
    related: ["give_me_wisdom_and_knowledge", "cloud_fills_the_house"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "cloud_fills_the_house", book: "2chronicles", no: 3, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "雲彩充滿聖殿", en: "The Cloud Fills the House",
    tag: { zh: "聲合為一", en: "As One Voice" },
    role: { zh: "約櫃入至聖所，榮光降臨（5 章）", en: "The ark enters the Most Holy Place and glory falls (ch. 5)" },
    ch: [5],
    passages: ["5:2-14"],
    moves: [
      { zh: "一聲讚美", en: "One Sound of Praise", ref: "5:13",
        dzh: "吹號的、歌唱的都一齊發聲，聲合為一，讚美感謝耶和華。",
        den: "when the trumpeters and singers were as one, to make one sound to be heard in praising and thanking Yahweh" },
      { zh: "榮光滿殿", en: "Glory Fills It", ref: "5:14",
        dzh: "耶和華的榮光充滿了神的殿。",
        den: "for Yahweh’s glory filled God’s house." }
    ],
    traits: [
      { k: "strength", zh: "一百二十位祭司吹號，歌唱者同聲（5:12-13）", en: "A hundred and twenty trumpeting priests with singers in unison (5:12–13)" },
      { k: "identity", zh: "約櫃裡只有摩西放的兩塊石版（5:10）", en: "The ark holds only Moses’ two tablets (5:10)" }
    ],
    lesson: {
      zh: "祭司把約櫃抬到至聖所，放在基路伯翅膀下。利未的歌唱者亞薩、希幔、耶杜頓穿細麻布，和吹號的祭司同聲讚美：「耶和華本為善，他的慈愛永遠長存！」就在這時，殿有雲充滿，祭司站立不住（5:11-14）。這像摩西時代榮光充滿會幕（出 40:34-35）。人能做的是預備、合一、讚美；臨在是神的主動。歷代志特別留意歌唱者，因為歸回時期的敬拜，詩班很重要。",
      en: "The priests set the ark in the Most Holy Place under the wings of the cherubim. The singers Asaph, Heman and Jeduthun in fine linen join the trumpeting priests with one voice: “For he is good; for his loving kindness endures forever!” At that moment a cloud fills the house and the priests cannot stand to minister (5:11–14), as glory filled the tabernacle in Moses’ day (Exod 40:34–35). People prepare, unite and praise; the presence is God’s own act. Chronicles lingers on the singers, whose choirs mattered in worship after the exile."
    },
    quote: { ref: "5:13",
      zh: "耶和華本為善，他的慈愛永遠長存",
      en: "For he is good; for his loving kindness endures forever!" },
    keyVerses: ["5:7", "5:10", "5:11", "5:12", "5:13", "5:14"],
    intro: {
      zh: "「聲合為一。」（5:13）眾聲成一聲的時候，雲彩充滿了殿。",
      en: "“To make one sound” (5:13): when many voices become one, the cloud fills the house."
    },
    tip: {
      zh: "對照出埃及記 40:34-35。",
      en: "Compare Exodus 40:34–35."
    },
    related: ["prayer_toward_this_house", "if_my_people_humble_themselves"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "prayer_toward_this_house", book: "2chronicles", no: 4, kind: "other", type: "faith", rarity: 4,
    zh: "向這殿禱告", en: "Prayer Toward This House",
    tag: { zh: "垂聽而赦免", en: "Hear and Forgive" },
    role: { zh: "所羅門為百姓和外邦人代求（6 章）", en: "Solomon intercedes for Israel and the foreigner (ch. 6)" },
    ch: [6],
    passages: ["6:12-42"],
    moves: [
      { zh: "神與世人同住？", en: "Will God Dwell Here?", ref: "6:18",
        dzh: "神果真與世人同住在地上嗎？",
        den: "But will God indeed dwell with men on the earth?" },
      { zh: "從天上垂聽", en: "Hear From Heaven", ref: "6:21",
        dzh: "求你從天上你的居所垂聽，垂聽而赦免。",
        den: "Yes, hear from your dwelling place, even from heaven; and when you hear, forgive." }
    ],
    traits: [
      { k: "strength", zh: "當眾跪下舉手，為各種災難代求（6:13）", en: "Kneels before all with lifted hands, praying for every trouble (6:13)" },
      { k: "identity", zh: "也為遠方來的外邦人求（6:32-33）", en: "Prays even for the foreigner from far away (6:32–33)" }
    ],
    lesson: {
      zh: "所羅門跪在銅台上，向天舉手。他先驚嘆：天上的天也容不下神，何況這殿（6:18）；然後為戰敗、乾旱、饑荒、被擄的百姓求：他們若轉向這地方禱告，求神垂聽赦免。他也為外邦人求，讓萬民認識神的名（6:32-33）。結尾引用詩篇 132 篇的話（6:41-42）。這禱告預想了被擄，對歸回的讀者特別切身：殿毀了又建，禱告的路仍在。",
      en: "Solomon kneels on a bronze platform and spreads his hands to heaven. He first marvels that the highest heaven cannot contain God, much less this house (6:18), then prays for a people defeated, parched, famished or exiled: if they turn and pray toward this place, hear and forgive. He also prays for the foreigner, so that all peoples know God’s name (6:32–33), and closes with words from Psalm 132 (6:41–42). The prayer foresees exile, so it spoke directly to readers who had returned: even after the temple fell and rose again, the way of prayer stayed open."
    },
    quote: { ref: "6:21",
      zh: "垂聽而赦免",
      en: "and when you hear, forgive" },
    keyVerses: ["6:13", "6:18", "6:21", "6:32", "6:36", "6:40", "6:41"],
    intro: {
      zh: "「垂聽而赦免。」（6:21）獻殿禱告的中心是赦免。",
      en: "“When you hear, forgive” (6:21): forgiveness is at the heart of the dedication prayer."
    },
    tip: {
      zh: "平行經文：列王紀上 8 章。",
      en: "Parallel: 1 Kings 8."
    },
    related: ["if_my_people_humble_themselves", "cloud_fills_the_house", "manasseh_prays_in_chains"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "if_my_people_humble_themselves", book: "2chronicles", no: 5, kind: "heavenly", type: "heaven", rarity: 6,
    zh: "我的子民若自卑", en: "If My People Humble Themselves",
    tag: { zh: "我必垂聽、赦免、醫治", en: "Hear, Forgive, Heal" },
    role: { zh: "火從天降，神回應獻殿禱告（7 章）", en: "Fire falls and God answers the prayer (ch. 7)" },
    ch: [7],
    passages: ["7:1-22"],
    moves: [
      { zh: "天上降火", en: "Fire From Heaven", ref: "7:1",
        dzh: "就有火從天上降下來，燒盡燔祭和別的祭。",
        den: "fire came down from heaven and consumed the burnt offering and the sacrifices" },
      { zh: "醫治那地", en: "Healing the Land", ref: "7:14",
        dzh: "我必從天上垂聽，赦免他們的罪，醫治他們的地。",
        den: "then I will hear from heaven, will forgive their sin, and will heal their land." }
    ],
    traits: [
      { k: "strength", zh: "應許明確：自卑、禱告、尋求、轉離惡行（7:14）", en: "A clear promise: humble, pray, seek, turn (7:14)" },
      { k: "identity", zh: "也有警告：離棄神，殿必被棄（7:19-22）", en: "With a warning: forsake him and the house will be cast off (7:19–22)" }
    ],
    lesson: {
      zh: "禱告一完，火從天降，榮光滿殿，眾人俯伏稱謝（7:1-3）。慶典過後，神在夜間向所羅門顯現。他提到閉天不雨、蝗蟲、瘟疫，然後應許：稱為我名下的子民若自卑、禱告、尋求我的面，轉離惡行，我必垂聽、赦免、醫治他們的地（7:13-14）。原初的對象是以色列和那地；後世信徒常借此禱告，但不宜當成自動生效的公式。同一段也警告背棄的後果。歷代志全書可說圍繞這節經文展開。",
      en: "When the prayer ends, fire falls, glory fills the house and the people bow and give thanks (7:1–3). After the feast God appears to Solomon by night. He speaks of shut skies, locusts and pestilence, then promises: if my people, called by my name, humble themselves, pray, seek my face and turn from wicked ways, I will hear, forgive and heal their land (7:13–14). Its first hearers were Israel and its land; later believers often pray it, but it is no automatic formula. The same speech warns what forsaking God brings. Much of Chronicles can be read as this verse worked out."
    },
    quote: { ref: "7:14",
      zh: "若是自卑、禱告，尋求我的面",
      en: "will humble themselves, pray, seek my face, and turn from their wicked ways" },
    keyVerses: ["7:1", "7:3", "7:12", "7:14", "7:15", "7:16", "7:19"],
    intro: {
      zh: "「醫治他們的地。」（7:14）歷代志下的心臟，是一條回家的路。",
      en: "“I will heal their land” (7:14): the heart of 2 Chronicles is a road home."
    },
    tip: {
      zh: "留意「自卑」在全書出現多少次（12:6；32:26；33:12；34:27）。",
      en: "Trace “humble” through the book (12:6; 32:26; 33:12; 34:27)."
    },
    related: ["prayer_toward_this_house", "manasseh_prays_in_chains", "shishak_comes_up"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "priests_come_to_judah", book: "2chronicles", no: 6, kind: "other", type: "faith", rarity: 2,
    zh: "歸向猶大的人", en: "Those Who Came Over",
    tag: { zh: "立定心意尋求", en: "Set Their Hearts to Seek" },
    role: { zh: "國家分裂後，祭司和利未人南遷（10–11 章）", en: "After the split, priests and Levites move south (chs. 10–11)" },
    ch: [10, 11],
    passages: ["11:13-17"],
    moves: [
      { zh: "撇下產業", en: "Leaving Their Land", ref: "11:14",
        dzh: "利未人撇下他們的郊野和產業，來到猶大與耶路撒冷",
        den: "the Levites left their suburbs and their possession, and came to Judah and Jerusalem" },
      { zh: "跟隨而來", en: "Others Follow", ref: "11:16",
        dzh: "凡立定心意尋求耶和華─以色列神的，都隨從利未人",
        den: "those who set their hearts to seek Yahweh, the God of Israel, came to Jerusalem" }
    ],
    traits: [
      { k: "strength", zh: "為敬拜付上家業的代價（11:14）", en: "Pay a real price to worship rightly (11:14)" },
      { k: "identity", zh: "使猶大強盛三年（11:17）", en: "They strengthen Judah for three years (11:17)" }
    ],
    lesson: {
      zh: "羅波安用嚴厲的話回應百姓，十個支派離開（10 章）。耶羅波安在北國自立祭司、設牛犢，拒絕利未人供職（11:14-15）。祭司和利未人便撇下郊野產業南下，各支派中立定心意尋求神的人也跟著來（11:16）。他們使猶大堅固了三年，因為這三年君民遵行大衛和所羅門的道（11:17）。信仰有時要人搬家、放下所有。故事也誠實：三年之後，情形又變了。",
      en: "Rehoboam answers the people harshly and ten tribes leave (ch. 10). In the north Jeroboam makes his own priests and calves and bars the Levites from serving (11:14–15). So priests and Levites leave their pastures and property and come south, and those in every tribe who set their hearts to seek God follow (11:16). They strengthen Judah for three years, the years the king and people walked in David’s and Solomon’s way (11:17). Faith sometimes means moving and leaving things behind. The text is honest too: after three years it changes."
    },
    quote: { ref: "11:16",
      zh: "凡立定心意尋求耶和華",
      en: "those who set their hearts to seek Yahweh" },
    keyVerses: ["11:13", "11:14", "11:15", "11:16", "11:17"],
    intro: {
      zh: "「立定心意尋求耶和華。」（11:16）信仰是立定的心意。",
      en: "“Set their hearts to seek Yahweh” (11:16): faith is a set of the heart."
    },
    tip: {
      zh: "平行經文：列王紀上 12 章。",
      en: "Parallel: 1 Kings 12."
    },
    related: ["shishak_comes_up", "passover_for_all_israel"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "shishak_comes_up", book: "2chronicles", no: 7, kind: "other", type: "power", rarity: 2,
    zh: "示撒來犯", en: "Shishak Invades",
    tag: { zh: "自卑就得拯救", en: "Humbled, Then Spared" },
    role: { zh: "羅波安離棄律法後的考驗（12 章）", en: "The test after Rehoboam leaves the law (ch. 12)" },
    ch: [12],
    passages: ["12:1-16"],
    moves: [
      { zh: "王與首領自卑", en: "King and Princes Bow", ref: "12:6",
        dzh: "王和以色列的眾首領都自卑說：「耶和華是公義的。」",
        den: "Then the princes of Israel and the king humbled themselves; and they said, “Yahweh is righteous.”" },
      { zh: "不全滅絕", en: "Not Destroyed", ref: "12:7",
        dzh: "他們既自卑，我必不滅絕他們",
        den: "They have humbled themselves. I will not destroy them" }
    ],
    traits: [
      { k: "weakness", zh: "國勢堅固就離棄律法（12:1）", en: "Once secure, he forsakes the law (12:1)" },
      { k: "strength", zh: "聽到先知的話肯自卑（12:6）", en: "Humbles himself at the prophet’s word (12:6)" }
    ],
    lesson: {
      zh: "羅波安王位穩固、強盛起來，就離棄耶和華的律法，全國跟著他（12:1）。埃及王示撒大軍上來（多數學者認為即法老舍順克一世）。先知示瑪雅傳話，王和首領自卑承認「耶和華是公義的」（12:6），神便不滅絕他們，但讓他們嚐到服事外邦王的滋味（12:8）。聖殿和王宮的寶物被奪，金盾牌換成銅盾牌（12:9-10）。悔改帶來拯救，卻未必免去所有後果。",
      en: "Once Rehoboam’s throne is secure and strong, he forsakes Yahweh’s law and all Israel with him (12:1). Shishak of Egypt comes up with a great army (most scholars identify him with Shoshenq I). At the prophet Shemaiah’s word the king and princes humble themselves, saying “Yahweh is righteous” (12:6), and God does not destroy them, but lets them taste serving a foreign king (12:8). The temple and palace treasures are carried off, and bronze shields replace the gold (12:9–10). Repentance brings rescue, though not escape from every consequence."
    },
    quote: { ref: "12:14",
      zh: "因他不立定心意尋求耶和華",
      en: "he didn’t set his heart to seek Yahweh" },
    keyVerses: ["12:1", "12:5", "12:6", "12:7", "12:8", "12:9", "12:14"],
    intro: {
      zh: "「他們既自卑。」（12:7）7:14 的應許第一次在列王身上應驗。",
      en: "“They have humbled themselves” (12:7): the promise of 7:14 first plays out."
    },
    tip: {
      zh: "平行經文：列王紀上 14:25-28。",
      en: "Parallel: 1 Kings 14:25–28."
    },
    related: ["priests_come_to_judah", "if_my_people_humble_themselves"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "abijah_on_mount_zemaraim", book: "2chronicles", no: 8, kind: "other", type: "power", rarity: 3,
    zh: "亞比雅的勝仗", en: "Abijah on Mount Zemaraim",
    tag: { zh: "因倚靠耶和華", en: "They Relied on Yahweh" },
    role: { zh: "以寡敵眾對抗耶羅波安（13 章）", en: "Outnumbered, he faces Jeroboam (ch. 13)" },
    ch: [13],
    passages: ["13:2-20"],
    moves: [
      { zh: "山上喊話", en: "A Speech on the Mount", ref: "13:12",
        dzh: "率領我們的是神",
        den: "God is with us at our head" },
      { zh: "呼求得勝", en: "Victory by Trust", ref: "13:18",
        dzh: "猶大人得勝，是因倚靠耶和華─他們列祖的神。",
        den: "the children of Judah prevailed, because they relied on Yahweh" }
    ],
    traits: [
      { k: "strength", zh: "前後受敵時呼求神（13:14）", en: "Cries to God when caught front and back (13:14)" },
      { k: "identity", zh: "列王紀對他評價較低（王上 15:3）", en: "Kings judges him more harshly (1 Kgs 15:3)" }
    ],
    lesson: {
      zh: "猶大四十萬人面對耶羅波安八十萬（13:3，數字極大）。亞比雅在洗瑪臉山上向北國喊話：神把國賜給大衛；我們有祭司和金燈臺，沒有離棄神（13:10-11）；不要與耶和華爭戰（13:12）。耶羅波安設伏前後夾攻，猶大人呼求、祭司吹號、眾人吶喊，北軍潰敗。作者的解釋只有一句：因他們倚靠耶和華（13:18）。列王紀記亞比雅的心不完全；聖經保留了兩面。",
      en: "Judah’s four hundred thousand face Jeroboam’s eight hundred thousand (13:3, very large figures). On Mount Zemaraim Abijah calls to the north: God gave the kingdom to David; we have the priests and the golden lampstand and have not forsaken him (13:10–11); do not fight against Yahweh (13:12). Jeroboam sets an ambush front and back, and Judah cries out, the priests blow trumpets, the men shout, and the northern army breaks. The author’s explanation is one line: they relied on Yahweh (13:18). Kings says Abijah’s heart was not whole; Scripture keeps both sides."
    },
    quote: { ref: "13:12",
      zh: "不要與耶和華─你們列祖的神爭戰",
      en: "don’t fight against Yahweh" },
    keyVerses: ["13:3", "13:10", "13:11", "13:12", "13:14", "13:15", "13:18"],
    intro: {
      zh: "「率領我們的是神。」（13:12）寡兵的底氣在於誰帶領。",
      en: "“God is with us at our head” (13:12): the few stand on who leads them."
    },
    tip: {
      zh: "平行經文：列王紀上 15:1-8。",
      en: "Parallel: 1 Kings 15:1–8."
    },
    related: ["asa_and_the_cushites", "the_battle_is_gods"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "asa_and_the_cushites", book: "2chronicles", no: 9, kind: "other", type: "faith", rarity: 4,
    zh: "亞撒呼求", en: "Asa Cries Out",
    tag: { zh: "惟有你能幫助", en: "No One but You Can Help" },
    role: { zh: "面對古實大軍禱告，繼而改革（14–15 章）", en: "Prays before a vast Cushite army, then reforms (chs. 14–15)" },
    ch: [14, 15],
    passages: ["14:9-15", "15:1-15"],
    moves: [
      { zh: "軟弱者的呼求", en: "A Plea From the Weak", ref: "14:11",
        dzh: "耶和華啊，惟有你能幫助軟弱的，勝過強盛的。",
        den: "Yahweh, there is no one besides you to help, between the mighty and him who has no strength." },
      { zh: "尋求必尋見", en: "Seek and Find", ref: "15:2",
        dzh: "你們若尋求他，就必尋見",
        den: "if you seek him, he will be found by you" }
    ],
    traits: [
      { k: "strength", zh: "聽先知亞撒利雅的話就廢除偶像、重修祭壇（15:8）", en: "On Azariah’s word he removes idols and repairs the altar (15:8)" },
      { k: "identity", zh: "全民起誓尋求神，四境平安（15:15）", en: "The people swear to seek God and have rest (15:15)" }
    ],
    lesson: {
      zh: "古實人謝拉率百萬大軍壓境（14:9），亞撒沒有誇自己的兵力，只說：「惟有你能幫助軟弱的……我們仰賴你」（14:11）。得勝後，先知亞撒利雅迎上來提醒：尋求他就尋見，離棄他他也離棄（15:2）。亞撒受鼓勵，除掉可憎之物，百姓起誓盡心盡意尋求神，神就被他們尋見（15:12、15）。勝仗之後的改革同樣重要：倚靠不只在危難時。",
      en: "Zerah the Cushite comes with a million men (14:9). Asa boasts of no army but says, “there is no one besides you to help… we rely on you” (14:11). After the victory the prophet Azariah meets him with a reminder: seek him and you will find him; forsake him and he forsakes you (15:2). Encouraged, Asa removes the abominations and the people swear to seek God with heart and soul, and he is found by them (15:12, 15). The reform after the victory matters too: trust is not only for emergencies."
    },
    quote: { ref: "14:11",
      zh: "惟有你能幫助軟弱的",
      en: "there is no one besides you to help" },
    keyVerses: ["14:2", "14:9", "14:11", "14:12", "15:2", "15:12", "15:15"],
    intro: {
      zh: "「我們仰賴你。」（14:11）亞撒早年的禱告是全書的典範之一。",
      en: "“We rely on you” (14:11): Asa’s early prayer is one of the book’s best."
    },
    tip: {
      zh: "先讀 14–15 章，再讀 16 章的轉變。",
      en: "Read chs. 14–15, then the turn in ch. 16."
    },
    related: ["hanani_rebukes_asa", "abijah_on_mount_zemaraim"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "hanani_rebukes_asa", book: "2chronicles", no: 10, kind: "other", type: "vision", rarity: 3,
    zh: "耶和華的眼目", en: "The Eyes of Yahweh",
    tag: { zh: "遍察全地", en: "Running Through the Earth" },
    role: { zh: "先見哈拿尼責備晚年的亞撒（16 章）", en: "The seer Hanani rebukes the older Asa (ch. 16)" },
    ch: [16],
    passages: ["16:1-14"],
    moves: [
      { zh: "心存誠實的人", en: "For the Wholehearted", ref: "16:9",
        dzh: "耶和華的眼目遍察全地，要顯大能幫助向他心存誠實的人。",
        den: "Yahweh’s eyes run back and forth throughout the whole earth, to show himself strong" },
      { zh: "只求醫生", en: "Only the Physicians", ref: "16:12",
        dzh: "病的時候沒有求耶和華，只求醫生。",
        den: "in his disease he didn’t seek Yahweh, but just the physicians." }
    ],
    traits: [
      { k: "weakness", zh: "用聖殿銀子買亞蘭王出兵（16:2-3）", en: "Buys Syria’s help with temple silver (16:2–3)" },
      { k: "weakness", zh: "惱怒先見，把他囚起來（16:10）", en: "Angry at the seer, he jails him (16:10)" }
    ],
    lesson: {
      zh: "亞撒晚年遇到北國進逼，不再求神，反而用聖殿和王宮的金銀收買亞蘭王。軍事上成功了，先見哈拿尼卻說：你仰賴亞蘭王，沒有仰賴耶和華；他的眼目遍察全地，要幫助向他心存誠實的人（16:7-9）。亞撒惱怒，把哈拿尼下監，又虐待一些百姓（16:10）。腳患重病時也只求醫生（16:12）。這節不是反對醫藥，而是指他完全不向神求。早年的信心不能代替今天的倚靠。",
      en: "In old age, pressed by the north, Asa no longer seeks God but buys the Syrian king with silver and gold from temple and palace. It works, yet the seer Hanani says: you relied on Syria, not Yahweh, whose eyes run through the whole earth to help the wholehearted (16:7–9). Angry, Asa jails Hanani and oppresses some people (16:10). Even with a severe disease in his feet he seeks only physicians (16:12). The verse is no rejection of medicine; the point is that he did not ask God at all. Yesterday’s faith does not replace today’s."
    },
    quote: { ref: "16:9",
      zh: "耶和華的眼目遍察全地",
      en: "Yahweh’s eyes run back and forth throughout the whole earth" },
    keyVerses: ["16:2", "16:7", "16:8", "16:9", "16:10", "16:12"],
    intro: {
      zh: "「耶和華的眼目遍察全地。」（16:9）一句令人安慰也令人省察的話。",
      en: "“Yahweh’s eyes run back and forth throughout the whole earth” (16:9): comfort and searching at once."
    },
    tip: {
      zh: "對照撒迦利亞書 4:10。",
      en: "Compare Zechariah 4:10."
    },
    related: ["asa_and_the_cushites", "jehoshaphat_sends_teachers"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "jehoshaphat_sends_teachers", book: "2chronicles", no: 11, kind: "other", type: "wisdom", rarity: 3,
    zh: "巡迴的教師", en: "Teachers in Every Town",
    tag: { zh: "判斷是為耶和華", en: "You Judge for Yahweh" },
    role: { zh: "約沙法差人教律法、設審判官（17、19 章）", en: "Jehoshaphat sends teachers and appoints judges (chs. 17, 19)" },
    ch: [17, 19],
    passages: ["17:7-10", "19:4-11"],
    moves: [
      { zh: "帶著律法書", en: "With the Book in Hand", ref: "17:9",
        dzh: "他們帶著耶和華的律法書，走遍猶大各城教訓百姓。",
        den: "They taught in Judah, having the book of Yahweh’s law with them." },
      { zh: "不偏不賄", en: "No Favor, No Bribe", ref: "19:7",
        dzh: "耶和華─我們的神沒有不義，不偏待人，也不受賄賂。",
        den: "there is no iniquity with Yahweh our God, nor respect of persons, nor taking of bribes." }
    ],
    traits: [
      { k: "strength", zh: "官員、利未人、祭司一同下鄉教導（17:7-9）", en: "Officials, Levites and priests teach together (17:7–9)" },
      { k: "identity", zh: "與耶戶責備之後的行動（19:2-4）", en: "Acts after the seer Jehu’s rebuke (19:2–4)" }
    ],
    lesson: {
      zh: "約沙法第三年差遣臣子、利未人、祭司帶著律法書走遍各城教訓百姓（17:7-9）。後來他因與亞哈聯盟被耶戶責備（19:2），就重整司法：在各城設審判官，叮囑他們：判斷不是為人，乃是為耶和華；要敬畏、忠心、不偏不賄（19:6-9）。教導和公義是復興的兩條腿：百姓知道律法，也看見它被公平執行。",
      en: "In his third year Jehoshaphat sends officials, Levites and priests with the book of the law through the towns of Judah to teach (17:7–9). Later, rebuked by the seer Jehu for allying with Ahab (19:2), he reorganises justice: judges in each city, charged that they judge not for man but for Yahweh, fearing God, faithful, with no favouritism or bribes (19:6–9). Teaching and justice are the two legs of renewal: the people learn the law and see it applied fairly."
    },
    quote: { ref: "19:6",
      zh: "你們判斷不是為人，乃是為耶和華",
      en: "you don’t judge for man, but for Yahweh" },
    keyVerses: ["17:7", "17:9", "17:10", "19:4", "19:6", "19:7", "19:9"],
    intro: {
      zh: "「乃是為耶和華。」（19:6）公職有一位更高的上司。",
      en: "“Not for man, but for Yahweh” (19:6): office answers to a higher court."
    },
    tip: {
      zh: "對照申命記 16:18-20。",
      en: "Compare Deuteronomy 16:18–20."
    },
    related: ["the_battle_is_gods", "hanani_rebukes_asa"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "the_battle_is_gods", book: "2chronicles", no: 12, kind: "other", type: "faith", rarity: 5,
    zh: "歌唱者走在軍前", en: "The Battle Is God’s",
    tag: { zh: "勝敗在乎神", en: "Not Yours, but God’s" },
    role: { zh: "約沙法面對聯軍，以讚美迎敵（20 章）", en: "Facing a coalition, Jehoshaphat meets it with praise (ch. 20)" },
    ch: [20],
    passages: ["20:1-30"],
    moves: [
      { zh: "單仰望你", en: "Our Eyes Are on You", ref: "20:12",
        dzh: "我們也不知道怎樣行，我們的眼目單仰望你。",
        den: "We don’t know what to do, but our eyes are on you." },
      { zh: "唱歌讚美", en: "Sing Before the Fight", ref: "20:22",
        dzh: "眾人方唱歌讚美的時候，耶和華就派伏兵擊殺",
        den: "When they began to sing and to praise, Yahweh set ambushers" }
    ],
    traits: [
      { k: "strength", zh: "懼怕時宣告禁食，男女老幼一同求問（20:3、13）", en: "Afraid, he fasts and gathers all, even children (20:3, 13)" },
      { k: "identity", zh: "把歌唱者放在軍隊前面（20:21）", en: "Puts singers ahead of soldiers (20:21)" }
    ],
    lesson: {
      zh: "摩押、亞捫聯軍來犯，約沙法懼怕，定意尋求神，全國禁食。他在殿中禱告：「我們無力抵擋……眼目單仰望你」（20:12）。利未人雅哈悉受靈感動：不要恐懼，勝敗不在乎你們，乃在乎神；站著看拯救（20:15、17）。次日歌唱的人走在軍前稱謝神。敵軍自相擊殺，猶大收取掠物三日，稱那地為「比拉迦」（稱頌）谷（20:25-26）。這不是打仗的公式，而是在無力時倚靠的見證。",
      en: "Moab and Ammon march against Judah. Jehoshaphat is alarmed, sets himself to seek God and calls a fast. In the temple he prays, “We have no might… our eyes are on you” (20:12). The Levite Jahaziel, moved by God’s Spirit, says: do not fear, the battle is not yours but God’s; stand still and see the deliverance (20:15, 17). Next day singers go out ahead praising God. The enemies turn on each other, Judah gathers spoil for three days and names the place the Valley of Beracah, “blessing” (20:25–26). Not a military formula but a witness of trust when strength runs out."
    },
    quote: { ref: "20:15",
      zh: "勝敗不在乎你們，乃在乎神",
      en: "for the battle is not yours, but God’s" },
    keyVerses: ["20:3", "20:12", "20:15", "20:17", "20:20", "20:21", "20:22"],
    intro: {
      zh: "「我們的眼目單仰望你。」（20:12）不知道怎樣做時的禱告。",
      en: "“Our eyes are on you” (20:12): a prayer for when we do not know what to do."
    },
    tip: {
      zh: "20:20 與以賽亞書 7:9 用詞呼應。",
      en: "20:20 echoes the wording of Isaiah 7:9."
    },
    related: ["jehoshaphat_sends_teachers", "asa_and_the_cushites", "abijah_on_mount_zemaraim"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "letter_from_elijah", book: "2chronicles", no: 13, kind: "other", type: "vision", rarity: 2,
    zh: "以利亞的信", en: "Elijah’s Letter",
    tag: { zh: "不行你父的道", en: "You Did Not Walk His Way" },
    role: { zh: "殺害兄弟的約蘭收到警告（21 章）", en: "Jehoram, who killed his brothers, is warned (ch. 21)" },
    ch: [21],
    passages: ["21:1-20"],
    moves: [
      { zh: "先知來信", en: "A Prophet Writes", ref: "21:12",
        dzh: "先知以利亞達信與約蘭說",
        den: "A letter came to him from Elijah the prophet" },
      { zh: "兄弟的血", en: "The Brothers He Killed", ref: "21:13",
        dzh: "又殺了你父家比你好的諸兄弟。",
        den: "and also have slain your brothers of your father’s house, who were better than yourself" }
    ],
    traits: [
      { k: "weakness", zh: "作王後殺盡兄弟（21:4）", en: "Kills his brothers once enthroned (21:4)" },
      { k: "identity", zh: "神因大衛之約仍不滅大衛家（21:7）", en: "For David’s covenant God keeps the line (21:7)" }
    ],
    lesson: {
      zh: "約沙法的兒子約蘭娶亞哈的女兒，一上位就殺了兄弟，帶猶大拜偶像。歷代志獨有一段：先知以利亞寄來一封信，指責他不行父親約沙法的道，預言災禍和重病（21:12-15）。以利亞的事工主要在北國，這信與他升天的先後，解經者看法不同。約蘭死時「無人思慕」（21:20）。即使如此，神仍因與大衛的約，沒有滅盡大衛家（21:7）。",
      en: "Jehoshaphat’s son Jehoram marries Ahab’s daughter, kills his brothers on taking power and leads Judah into idolatry. Chronicles alone records a letter from the prophet Elijah rebuking him for not walking in his father’s ways and foretelling disaster and disease (21:12–15). Elijah worked mostly in the north, and how this letter fits the time of his departure is debated. Jehoram dies “with no one’s regret” (21:20). Yet for the sake of the covenant with David, God does not destroy the house of David (21:7)."
    },
    quote: { ref: "21:12",
      zh: "因為你不行你父約沙法和猶大王亞撒的道",
      en: "Because you have not walked in the ways of Jehoshaphat your father" },
    keyVerses: ["21:4", "21:6", "21:7", "21:12", "21:15", "21:20"],
    intro: {
      zh: "一封信（21:12），是神仍願意警告的明證。",
      en: "A letter (21:12): proof God still bothers to warn."
    },
    tip: {
      zh: "平行經文：列王紀下 8:16-24。",
      en: "Parallel: 2 Kings 8:16–24."
    },
    related: ["jehoiada_the_priest", "jehoshaphat_sends_teachers"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "jehoiada_the_priest", book: "2chronicles", no: 14, kind: "person", type: "love", rarity: 3,
    zh: "耶何耶大", en: "Jehoiada",
    tag: { zh: "護王立約", en: "Guardian of the King" },
    role: { zh: "藏王、立王、引導王的祭司（22–24 章）", en: "The priest who hid, crowned and guided a king (chs. 22–24)" },
    ch: [22, 23, 24],
    names: ["耶何耶大"],
    moves: [
      { zh: "為王加冕", en: "Crowning the Child", ref: "23:11",
        dzh: "給他戴上冠冕，將律法書交給他，立他作王。",
        den: "put the crown on him, and gave him the testimony, and made him king." },
      { zh: "立約作神的民", en: "A Covenant for the People", ref: "23:16",
        dzh: "耶何耶大與眾民和王立約，都要作耶和華的民。",
        den: "Jehoiada made a covenant between himself, all the people, and the king, that they should be Yahweh’s people." }
    ],
    traits: [
      { k: "strength", zh: "與妻約示巴冒險藏王子六年（22:11-12）", en: "With his wife Jehoshabeath hides the prince six years (22:11–12)" },
      { k: "identity", zh: "享壽一百三十，葬在王陵（24:15-16）", en: "Lives 130 years and is buried among kings (24:15–16)" }
    ],
    lesson: {
      zh: "亞他利雅要滅盡王室，王女約示巴搶出嬰孩約阿施，她丈夫祭司耶何耶大把他藏在殿中六年（22:11-12）。第七年他聯合軍長與利未人，為王加冕，交給他律法書，又與民立約（23 章）。約阿施在他在世時行正事（24:2）。歷代志稱他「在以色列人中行善」，以王的待遇安葬（24:16）。一位忠心的導師能托住一個王；可是導師去世後，王的信仰是否自己站得住，是下一段的考驗。",
      en: "Athaliah means to wipe out the royal family, but the king’s daughter Jehoshabeath snatches the infant Joash, and her husband the priest Jehoiada hides him in the temple six years (22:11–12). In the seventh year he joins captains and Levites, crowns the boy, gives him the testimony and makes a covenant (ch. 23). While Jehoiada lived, Joash did right (24:2). Chronicles says he “had done good in Israel” and buries him with the kings (24:16). A faithful mentor can hold up a king; whether the king’s own faith will stand after him is the next test."
    },
    quote: { ref: "24:16",
      zh: "因為他在以色列人中行善",
      en: "because he had done good in Israel" },
    keyVerses: ["22:11", "23:1", "23:11", "23:16", "24:2", "24:14", "24:16"],
    intro: {
      zh: "「因為他在以色列人中行善。」（24:16）一生忠心的總結。",
      en: "“He had done good in Israel” (24:16): the summary of a faithful life."
    },
    tip: {
      zh: "平行經文：列王紀下 11–12 章。",
      en: "Parallel: 2 Kings 11–12."
    },
    related: ["zechariah_in_the_court", "letter_from_elijah"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "zechariah_in_the_court", book: "2chronicles", no: 15, kind: "person", type: "faith", rarity: 3,
    zh: "殿院中的撒迦利亞", en: "Zechariah in the Court",
    tag: { zh: "願耶和華鑒察", en: "May Yahweh See" },
    role: { zh: "耶何耶大之子，因直言被石頭打死（24 章）", en: "Jehoiada’s son, stoned for speaking out (ch. 24)" },
    ch: [24],
    passages: ["24:17-25"],
    moves: [
      { zh: "直言責備", en: "A Plain Word", ref: "24:20",
        dzh: "因為你們離棄耶和華，所以他也離棄你們。",
        den: "Because you have forsaken Yahweh, he has also forsaken you." },
      { zh: "忘恩的王", en: "A King Who Forgot", ref: "24:22",
        dzh: "約阿施王不想念撒迦利亞的父親耶何耶大向自己所施的恩，殺了他的兒子。",
        den: "Joash the king didn’t remember the kindness which Jehoiada his father had done to him, but killed his son." }
    ],
    traits: [
      { k: "strength", zh: "神的靈感動他，在民前直言（24:20）", en: "Moved by God’s Spirit, he speaks before the people (24:20)" },
      { k: "identity", zh: "死在聖殿院內（24:21）", en: "He dies in the temple court (24:21)" }
    ],
    lesson: {
      zh: "耶何耶大一死，約阿施聽從首領，離棄聖殿去拜偶像。神仍差先知警戒，他們不聽（24:17-19）。耶何耶大的兒子撒迦利亞站起來說：你們離棄耶和華，所以他也離棄你們（24:20）。王竟下令在殿院中用石頭打死他；他臨死說：「願耶和華鑒察伸冤！」（24:22）。一年後亞蘭軍來攻，王重傷後被臣僕所殺。常認為耶穌所說「撒迦利亞的血」指他（太 23:35），因歷代志排在希伯來聖經末尾。",
      en: "When Jehoiada dies, Joash heeds the princes, abandons the temple and serves idols. God still sends prophets, but they are not heard (24:17–19). Jehoiada’s son Zechariah stands up: you have forsaken Yahweh, so he has forsaken you (24:20). The king has him stoned in the temple court, and dying he says, “May Yahweh look at it, and repay it” (24:22). A year later Syria attacks and the wounded king is killed by his servants. Many take Jesus’ “blood of Zechariah” (Matt 23:35) to mean him, since Chronicles ends the Hebrew Bible."
    },
    quote: { ref: "24:22",
      zh: "願耶和華鑒察伸冤",
      en: "May Yahweh look at it, and repay it." },
    keyVerses: ["24:17", "24:18", "24:19", "24:20", "24:21", "24:22", "24:24"],
    intro: {
      zh: "「願耶和華鑒察。」（24:22）正直的話有時要付生命的代價。",
      en: "“May Yahweh look at it” (24:22): an honest word can cost a life."
    },
    tip: {
      zh: "對照路加福音 11:51。",
      en: "Compare Luke 11:51."
    },
    related: ["jehoiada_the_priest"]
  },

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "god_can_give_much_more", book: "2chronicles", no: 16, kind: "other", type: "harvest", rarity: 3,
    zh: "更多的賜給你", en: "Much More Than This",
    tag: { zh: "捨得下那一百他連得", en: "Let the Hundred Talents Go" },
    role: { zh: "亞瑪謝聽神人遣散雇傭兵（25 章）", en: "Amaziah sends hired soldiers home at a man of God’s word (ch. 25)" },
    ch: [25],
    passages: ["25:5-16"],
    moves: [
      { zh: "神能賜更多", en: "Able to Give More", ref: "25:9",
        dzh: "耶和華能把更多的賜給你。",
        den: "Yahweh is able to give you much more than this." },
      { zh: "帶回神像", en: "Bringing Home Idols", ref: "25:14",
        dzh: "就把西珥的神像帶回，立為自己的神",
        den: "he brought the gods of the children of Seir, and set them up to be his gods" }
    ],
    traits: [
      { k: "strength", zh: "聽勸遣散軍兵，寧蒙金錢損失（25:10）", en: "Accepts the loss and sends the army home (25:10)" },
      { k: "weakness", zh: "勝利後拜敗軍的神，拒聽先知（25:14-16）", en: "Then worships the beaten foe’s gods and silences a prophet (25:14–16)" }
    ],
    lesson: {
      zh: "亞瑪謝花一百他連得銀子雇了十萬北國勇士。神人勸他不可帶他們出征。王捨不得銀子：已付的怎麼辦？神人說：「耶和華能把更多的賜給你」（25:9）。他聽了，遣他們回去。這是放下沉沒成本的好例子。但得勝後他竟把西珥的神像立為自己的神，先知責備他反被喝止（25:14-16）。一次順服不保證下一次。最後他因驕傲挑戰北國而大敗（25:17-24）。",
      en: "Amaziah hires a hundred thousand fighters from the north for a hundred talents of silver. A man of God says not to take them. But what about the money already paid? “Yahweh is able to give you much more than this” (25:9). He listens and sends them home, a fine example of letting go of sunk costs. Yet after winning he sets up Seir’s gods as his own and silences the prophet who objects (25:14–16). One act of obedience does not guarantee the next. In pride he later challenges Israel and is badly beaten (25:17–24)."
    },
    quote: { ref: "25:9",
      zh: "耶和華能把更多的賜給你",
      en: "Yahweh is able to give you much more than this." },
    keyVerses: ["25:6", "25:7", "25:9", "25:10", "25:14", "25:16"],
    intro: {
      zh: "「那一百他連得怎麼辦？」（25:9）每個人都算過這種帳。",
      en: "“What shall we do for the hundred talents?” (25:9). Everyone has done this sum."
    },
    tip: {
      zh: "25 章的結局：見列王紀下 14 章。",
      en: "His end parallels 2 Kings 14."
    },
    related: ["uzziah_lifted_up_to_destruction", "hanani_rebukes_asa"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "uzziah_lifted_up_to_destruction", book: "2chronicles", no: 17, kind: "person", type: "scheme", rarity: 3,
    zh: "烏西雅", en: "Uzziah",
    tag: { zh: "強盛就心高氣傲", en: "Strong, Then Proud" },
    role: { zh: "擅入聖殿燒香的王（26 章）", en: "The king who went in to burn incense (ch. 26)" },
    ch: [26, 27],
    names: ["烏西雅"],
    moves: [
      { zh: "尋求則亨通", en: "Seeking, He Prospered", ref: "26:5",
        dzh: "他尋求耶和華，神就使他亨通。",
        den: "as long as he sought Yahweh, God made him prosper." },
      { zh: "心高氣傲", en: "A Lifted Heart", ref: "26:16",
        dzh: "他既強盛，就心高氣傲，以致行事邪僻",
        den: "But when he was strong, his heart was lifted up, so that he did corruptly" }
    ],
    traits: [
      { k: "strength", zh: "建城、務農、強軍，也「喜悅農事」（26:10）", en: "Builds, farms, arms Judah; he loves the soil (26:10)" },
      { k: "weakness", zh: "越過祭司的職分，發怒而長大痲瘋（26:16-19）", en: "Seizes the priest’s role, rages, and breaks out in leprosy (26:16–19)" }
    ],
    lesson: {
      zh: "烏西雅十六歲登基，作王五十二年。他尋求神的時候亨通，國力強盛，名聲遠傳。強盛之後心高氣傲，擅自進殿要在香壇上燒香。祭司亞撒利雅帶八十人阻止他，他發怒，額上忽然發出大痲瘋（26:16-19），此後隔離住在別宮，直到死。「大痲瘋」在聖經中泛指多種皮膚病。故事提醒：成功本身可以是考驗；權力也有界限。",
      en: "Uzziah is crowned at sixteen and reigns fifty-two years. While he sought God he prospered; Judah grew strong and his fame spread. Once strong, his heart was lifted up, and he went into the temple to burn incense. The priest Azariah with eighty others resisted him, and as he raged, leprosy broke out on his forehead (26:16–19). He lived apart until his death. “Leprosy” in the Bible covers several skin diseases. The lesson: success itself can be a test, and power has limits."
    },
    quote: { ref: "26:16",
      zh: "他既強盛，就心高氣傲",
      en: "when he was strong, his heart was lifted up" },
    keyVerses: ["26:4", "26:5", "26:10", "26:15", "26:16", "26:19", "26:21"],
    intro: {
      zh: "「他得了非常的幫助，甚是強盛。」（26:15）然後問題就來了。",
      en: "“He was marvelously helped until he was strong” (26:15). Then came the trouble."
    },
    tip: {
      zh: "以賽亞蒙召在烏西雅王崩的那年（賽 6:1）。",
      en: "Isaiah was called in the year Uzziah died (Isa 6:1)."
    },
    related: ["god_can_give_much_more", "oded_and_the_captives"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "oded_and_the_captives", book: "2chronicles", no: 18, kind: "person", type: "love", rarity: 4,
    zh: "俄德與被擄的人", en: "Oded and the Captives",
    tag: { zh: "送弟兄回家", en: "Sending Kin Home" },
    role: { zh: "北國先知勸軍隊釋放猶大俘虜（28 章）", en: "A northern prophet gets Judah’s captives freed (ch. 28)" },
    ch: [28],
    passages: ["28:8-15"],
    moves: [
      { zh: "釋放弟兄", en: "Release Your Kin", ref: "28:11",
        dzh: "要將擄來的弟兄釋放回去",
        den: "send back the captives that you have taken captive from your brothers" },
      { zh: "給衣給食", en: "Clothed and Fed", ref: "28:15",
        dzh: "其中有赤身的，就從所掠的財物中拿出衣服和鞋來，給他們穿，又給他們吃喝",
        den: "clothed all who were naked among them, dressed them, gave them sandals, and gave them something to eat and to drink" }
    ],
    traits: [
      { k: "strength", zh: "敢迎著得勝軍隊直言（28:9）", en: "Meets a victorious army head-on with the truth (28:9)" },
      { k: "identity", zh: "幾位首領響應，親自護送（28:12-15）", en: "Leading men respond and escort the captives (28:12–15)" }
    ],
    lesson: {
      zh: "亞哈斯時代，北國打敗猶大，擄走二十萬婦女兒女。先知俄德出城迎接軍隊：神因怒把他們交給你們，可是你們殺得太過，還想把他們作奴婢，你們自己不也有罪嗎（28:9-11）？幾位首領站出來，軍人把俘虜交出。他們給赤身的穿衣穿鞋、給吃喝、膏抹、讓軟弱的騎驢，送到耶利哥。這幅畫面常被拿來與好撒瑪利亞人比喻對照（路 10:25-37）。敵國之間仍可有憐憫。",
      en: "In Ahaz’s time Israel defeats Judah and carries off two hundred thousand women and children. The prophet Oded meets the army outside Samaria: God gave them into your hand in anger, but you slew them in a rage and now would make slaves of them; have you no sins of your own (28:9–11)? Some leaders stand with him, and the soldiers give up the captives. They clothe and shoe the naked, feed them, anoint them, put the weak on donkeys and bring them to Jericho. The picture is often compared with the good Samaritan (Luke 10:25–37). Mercy is possible even between enemies."
    },
    quote: { ref: "28:10",
      zh: "你們豈不也有得罪耶和華─你們神的事嗎",
      en: "Aren’t there even with you trespasses of your own" },
    keyVerses: ["28:8", "28:9", "28:10", "28:11", "28:14", "28:15"],
    intro: {
      zh: "勝利者被勸：把俘虜送回家（28:11）。",
      en: "The victors are told to send the captives home (28:11)."
    },
    tip: {
      zh: "對照路加福音 10:30-35：也是耶利哥路。",
      en: "Compare Luke 10:30–35, again on the Jericho road."
    },
    related: ["uzziah_lifted_up_to_destruction", "passover_for_all_israel"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "temple_doors_reopened", book: "2chronicles", no: 19, kind: "other", type: "faith", rarity: 4,
    zh: "重開殿門", en: "The Doors Reopened",
    tag: { zh: "潔淨聖殿", en: "Cleansing the House" },
    role: { zh: "希西家即位就修復敬拜（29 章）", en: "Hezekiah restores worship in his first month (ch. 29)" },
    ch: [29],
    passages: ["29:1-36"],
    moves: [
      { zh: "打開殿門", en: "Opening the Doors", ref: "29:3",
        dzh: "開了耶和華殿的門，重新修理。",
        den: "he opened the doors of Yahweh’s house, and repaired them." },
      { zh: "全民歡喜", en: "A Glad People", ref: "29:36",
        dzh: "希西家和眾民都喜樂，是因神為眾民所預備的。",
        den: "Hezekiah and all the people rejoiced, because of that which God had prepared for the people" }
    ],
    traits: [
      { k: "strength", zh: "第一年第一個月就行動（29:3）", en: "Acts in the first month of his first year (29:3)" },
      { k: "identity", zh: "以大衛和亞薩的詩歌敬拜（29:25-30）", en: "Worships with the songs of David and Asaph (29:25–30)" }
    ],
    lesson: {
      zh: "亞哈斯曾封鎖聖殿。希西家一登基就開門修理，召祭司利未人先潔淨自己，再潔淨神的殿（29:5）。污穢之物搬到汲淪溪邊，用了十六天（29:16-17）。然後獻祭、奏樂、俯伏敬拜。「這事辦的甚速，希西家和眾民都喜樂」（29:36）。復興常從最基本的地方開始：把門打開，把堆積的髒物清掉。",
      en: "Ahaz had shut the temple. As soon as Hezekiah reigns he opens and repairs its doors and tells the priests and Levites to sanctify themselves, then God’s house (29:5). The filth goes out to the Kidron brook, and the work takes sixteen days (29:16–17). Then come sacrifices, music and bowing. “The thing was done suddenly,” and Hezekiah and all the people rejoiced (29:36). Renewal often starts with basics: open the doors and clear out what has piled up."
    },
    quote: { ref: "29:5",
      zh: "現在你們要潔淨自己",
      en: "Now sanctify yourselves" },
    keyVerses: ["29:3", "29:5", "29:15", "29:16", "29:17", "29:30", "29:36"],
    intro: {
      zh: "「開了耶和華殿的門。」（29:3）一扇門打開，一個國家轉向。",
      en: "“He opened the doors” (29:3): one door opens and a nation turns."
    },
    tip: {
      zh: "平行經文：列王紀下 18:1-6（篇幅很短）。",
      en: "2 Kings 18:1–6 tells it very briefly."
    },
    related: ["passover_for_all_israel", "house_on_mount_moriah"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "passover_for_all_israel", book: "2chronicles", no: 20, kind: "other", type: "love", rarity: 4,
    zh: "全以色列的逾越節", en: "A Passover for All Israel",
    tag: { zh: "邀請北方的弟兄", en: "Inviting the North" },
    role: { zh: "希西家邀南北同守節（30–31 章）", en: "Hezekiah invites north and south to the feast (chs. 30–31)" },
    ch: [30, 31],
    passages: ["30:1-27"],
    moves: [
      { zh: "有恩典的神", en: "A Gracious God", ref: "30:9",
        dzh: "因為耶和華─你們的神有恩典、施憐憫。",
        den: "because Yahweh your God is gracious and merciful" },
      { zh: "久違的喜樂", en: "Joy Long Missed", ref: "30:26",
        dzh: "在耶路撒冷大有喜樂",
        den: "So there was great joy in Jerusalem" }
    ],
    traits: [
      { k: "strength", zh: "為未及自潔的人代求，神垂聽（30:18-20）", en: "Prays for those not yet clean, and is heard (30:18–20)" },
      { k: "identity", zh: "北方信使多被譏笑，仍有人來（30:10-11）", en: "Couriers are mocked in the north, yet some come (30:10–11)" }
    ],
    lesson: {
      zh: "希西家差驛卒遍傳全以色列：回轉吧，神有恩典、施憐憫（30:6-9）。許多人戲笑，亞設、瑪拿西、西布倫卻有人自卑前來（30:10-11）。有人按禮未潔淨就吃了逾越節羊羔，王為他們禱告：凡專心尋求神的，求神饒恕；神就垂聽（30:18-20）。節期延長七天，自所羅門以來沒有這樣的喜樂。這裡可見：心的尋求受到看重，卻沒有廢掉律法的嚴肅。",
      en: "Hezekiah sends couriers through all Israel: return, for God is gracious and merciful (30:6–9). Many laugh, yet some from Asher, Manasseh and Zebulun humble themselves and come (30:10–11). Some eat the Passover not yet ritually clean, and the king prays for all who set their hearts to seek God; God hears (30:18–20). The feast is extended seven days, with joy not seen since Solomon. The seeking heart counts for much, without the law losing its seriousness."
    },
    quote: { ref: "30:9",
      zh: "你們若轉向他，他必不轉臉不顧你們",
      en: "will not turn away his face from you, if you return to him" },
    keyVerses: ["30:1", "30:6", "30:9", "30:11", "30:20", "30:26", "30:27"],
    intro: {
      zh: "「他必不轉臉不顧你們。」（30:9）一封向分裂的弟兄發出的邀請。",
      en: "“He will not turn away his face from you” (30:9): an invitation to estranged kin."
    },
    tip: {
      zh: "逾越節的起源見出埃及記 12 章。",
      en: "For the Passover’s origin see Exodus 12."
    },
    related: ["temple_doors_reopened", "priests_come_to_judah", "josiah_seeks_god_young"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "manasseh_prays_in_chains", book: "2chronicles", no: 21, kind: "person", type: "faith", rarity: 5,
    zh: "鎖鍊中的瑪拿西", en: "Manasseh in Chains",
    tag: { zh: "極惡之後的回轉", en: "Return After the Worst" },
    role: { zh: "猶大最壞的王之一在被擄中悔改（33 章）", en: "One of Judah’s worst kings repents in exile (ch. 33)" },
    ch: [33],
    passages: ["33:10-20"],
    moves: [
      { zh: "急難中懇求", en: "Begging in Distress", ref: "33:12",
        dzh: "他在急難的時候，就懇求耶和華─他的神",
        den: "When he was in distress, he begged Yahweh his God" },
      { zh: "知道祂是神", en: "Knowing Who God Is", ref: "33:13",
        dzh: "瑪拿西這才知道惟獨耶和華是神。",
        den: "Then Manasseh knew that Yahweh was God." }
    ],
    traits: [
      { k: "weakness", zh: "設偶像於殿中，使兒女經火（33:6-7）", en: "Puts an idol in the temple and passes his children through fire (33:6–7)" },
      { k: "strength", zh: "歸回後清除偶像、重修祭壇（33:15-16）", en: "Restored, he clears the idols and rebuilds the altar (33:15–16)" }
    ],
    lesson: {
      zh: "瑪拿西作王五十五年，引百姓行惡，不聽警戒（33:9-10）。亞述將帥用鐃鉤鉤住他，用銅鍊鎖住帶到巴比倫。在急難中他極其自卑，神竟垂聽，讓他回國（33:12-13）。他除掉偶像，修壇獻祭。這段悔改只見於歷代志（列王紀下 21 章沒有記）；次經《瑪拿西禱言》即由此而生。對被擄的讀者，這是明確的信息：沒有人走得太遠，無法回頭。他的罪的後果，仍長久影響國家。",
      en: "Manasseh reigns fifty-five years, leading Judah into evil and ignoring warnings (33:9–10). Assyrian captains seize him with hooks, bind him in bronze and take him to Babylon. In distress he humbles himself greatly, and God hears and brings him back (33:12–13). He removes the idols and rebuilds the altar. This repentance is told only in Chronicles (2 Kings 21 omits it), and the apocryphal Prayer of Manasseh grew from it. For exiled readers the message was plain: no one is too far to turn back. The harm of his sins still shaped the nation long after."
    },
    quote: { ref: "33:12",
      zh: "在他列祖的神面前極其自卑",
      en: "humbled himself greatly before the God of his fathers" },
    keyVerses: ["33:9", "33:10", "33:11", "33:12", "33:13", "33:15", "33:16"],
    intro: {
      zh: "「他祈禱耶和華，耶和華就允准他的祈求。」（33:13）恩典沒有因為他太壞而停住。",
      en: "“He prayed to him; and he was entreated” (33:13): grace did not stop at his record."
    },
    tip: {
      zh: "與 7:14 對照讀。",
      en: "Read with 7:14."
    },
    related: ["if_my_people_humble_themselves", "josiah_seeks_god_young", "prayer_toward_this_house"]
  },

  // ── 022 ──────────────────────────────────────────────────────────────────
  {
    id: "josiah_seeks_god_young", book: "2chronicles", no: 22, kind: "person", type: "faith", rarity: 4,
    zh: "少年約西亞", en: "The Young Josiah",
    tag: { zh: "年幼就尋求神", en: "Seeking While Young" },
    role: { zh: "八歲登基的改革王（34–35 章）", en: "A reforming king crowned at eight (chs. 34–35)" },
    ch: [34, 35],
    passages: ["34:1-3", "34:19-28", "35:1-24"],
    moves: [
      { zh: "少年尋求", en: "While Yet Young", ref: "34:3",
        dzh: "他作王第八年，尚且年幼，就尋求他祖大衛的神。",
        den: "while he was yet young, he began to seek after the God of David his father" },
      { zh: "大逾越節", en: "A Great Passover", ref: "35:18",
        dzh: "自從先知撒母耳以來，在以色列中沒有守過這樣的逾越節",
        den: "There was no Passover like that kept in Israel from the days of Samuel the prophet" }
    ],
    traits: [
      { k: "strength", zh: "聽律法書就撕裂衣服、自卑（34:19、27）", en: "Hearing the law, he tears his clothes and humbles himself (34:19, 27)" },
      { k: "weakness", zh: "不聽勸阻出戰法老尼哥，傷重而死（35:22-24）", en: "Fights Neco against warning and is mortally wounded (35:22–24)" }
    ],
    lesson: {
      zh: "約西亞八歲作王，十六歲開始尋求大衛的神，二十歲清除偶像（34:3）。修殿時發現律法書，他聽了撕裂衣服，向女先知戶勒大求問；神因他心軟自卑，應許他不親眼看見災禍（34:27-28）。他守了空前的逾越節。可惜後來不聽警告出戰法老尼哥，在米吉多受傷而死，耶利米為他作哀歌（35:25）。年輕時的熱心可貴，晚年仍要聽勸。",
      en: "Josiah is king at eight, begins seeking David’s God at sixteen and purges idols at twenty (34:3). During temple repairs the book of the law is found; he tears his clothes and inquires of the prophet Huldah, and God, seeing his tender and humble heart, promises he will not see the disaster (34:27–28). He keeps a Passover without equal. Sadly he later ignores a warning, fights Pharaoh Neco and dies of wounds after Megiddo, and Jeremiah laments him (35:25). Early zeal is precious; late in life one must still listen."
    },
    quote: { ref: "34:27",
      zh: "你便心裡敬服，在我面前自卑",
      en: "because your heart was tender, and you humbled yourself before God" },
    keyVerses: ["34:2", "34:3", "34:19", "34:27", "35:18", "35:24", "35:25"],
    intro: {
      zh: "「尚且年幼，就尋求。」（34:3）尋求神不用等到長大。",
      en: "“While he was yet young, he began to seek” (34:3): no need to wait to grow up."
    },
    tip: {
      zh: "平行經文：列王紀下 22–23 章。",
      en: "Parallel: 2 Kings 22–23."
    },
    related: ["manasseh_prays_in_chains", "passover_for_all_israel", "let_him_go_up"]
  },

  // ── 023 ──────────────────────────────────────────────────────────────────
  {
    id: "let_him_go_up", book: "2chronicles", no: 23, kind: "other", type: "heaven", rarity: 4,
    zh: "可以上去", en: "Let Him Go Up",
    tag: { zh: "廢墟之後的詔書", en: "A Decree After the Ruin" },
    role: { zh: "耶路撒冷陷落與古列准許歸回（36 章）", en: "Jerusalem falls, and Cyrus lets the people return (ch. 36)" },
    ch: [36],
    passages: ["36:11-23"],
    moves: [
      { zh: "差遣使者", en: "Messengers Sent Early", ref: "36:15",
        dzh: "因為愛惜自己的民和他的居所，從早起來差遣使者去警戒他們。",
        den: "sent to them by his messengers, rising up early and sending, because he had compassion on his people" },
      { zh: "歸回的呼聲", en: "The Call Home", ref: "36:23",
        dzh: "你們中間凡作他子民的，可以上去",
        den: "Whoever there is among you of all his people, Yahweh his God be with him, and let him go up." }
    ],
    traits: [
      { k: "strength", zh: "神使外邦王成就他的話（36:22）", en: "God uses a foreign king to keep his word (36:22)" },
      { k: "weakness", zh: "百姓藐視先知，以致無法可救（36:16）", en: "The people mock the prophets until there is no remedy (36:16)" }
    ],
    lesson: {
      zh: "神一再差使者警戒，因為愛惜自己的民（36:15）；他們嘻笑、藐視，終至耶路撒冷陷落，殿被焚毀，百姓被擄。地得享安息，直滿七十年，應驗耶利米的話（36:21）。然後波斯王古列元年下詔：凡作他子民的可以上去，願耶和華他的神與他同在（36:22-23）。這與以斯拉記開頭相同。審判不是故事的終點；希伯來聖經在此停筆時，門是開著的。",
      en: "Again and again God sends messengers, out of compassion (36:15); they mock and despise them until Jerusalem falls, the temple burns and the people are carried off. The land keeps sabbath for seventy years, fulfilling Jeremiah’s word (36:21). Then in Cyrus’s first year comes a decree: whoever belongs to God’s people may go up, and may Yahweh be with them (36:22–23), words that open the book of Ezra too. Judgment is not the end of the story; when the Hebrew Bible closes here, the door stands open."
    },
    quote: { ref: "36:23",
      zh: "願耶和華─他的神與他同在",
      en: "Yahweh his God be with him, and let him go up." },
    keyVerses: ["36:14", "36:15", "36:16", "36:19", "36:21", "36:22", "36:23"],
    intro: {
      zh: "全書最後一個詞是「上去」（36:23）。",
      en: "The book’s last words: “let him go up” (36:23)."
    },
    tip: {
      zh: "接讀以斯拉記 1 章。",
      en: "Read on into Ezra 1."
    },
    related: ["josiah_seeks_god_young", "if_my_people_humble_themselves"]
  }
);
